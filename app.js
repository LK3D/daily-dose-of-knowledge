import { THEMEN, KATEGORIEN, IDEEN } from "./themen/liste.js";
import { $, $$ } from "./grafik.js";
import { DESIGNS, startseite, einpassen } from "./designs.js";

const app = document.getElementById("app");
const REPO = "https://github.com/LK3D/daily-dose-of-knowledge";
const pfeil = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>';

/* ---------- Gespeichertes ---------- */
const LEER = { kat: Object.keys(KATEGORIEN), aktuell: true, design: "blister", gelesen: {}, tage: {}, los: false };
let stand = { ...LEER };
try { stand = { ...LEER, ...JSON.parse(localStorage.getItem("daily-dose") || "{}") }; } catch { /* privates Fenster: geht auch ohne */ }
const sichern = () => { try { localStorage.setItem("daily-dose", JSON.stringify(stand)); } catch { /* dann eben nur für diese Sitzung */ } };

/* ---------- Tage und Themen ---------- */
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const probe = new URLSearchParams(location.search).get("tag"); // zum Testen: ?tag=2027-01-05
const heute = () => (/^\d{4}-\d\d-\d\d$/.test(probe || "") ? probe : iso(new Date()));
const datum = (t) => new Date(`${t}T12:00:00`);
const plus = (t, n) => { const d = datum(t); d.setDate(d.getDate() + n); return iso(d); };
const thema = (id) => THEMEN.find((t) => t.id === id);
const erlaubt = (t) => stand.kat.includes(t.kat) && (!t.aktuell || stand.aktuell);

// Jeder Tag bekommt ein Thema, das noch nicht dran war. Die Zuteilung bleibt den ganzen Tag gleich.
function vonHeute() {
  const h = heute(), fix = thema(stand.tage[h]);
  if (fix && (erlaubt(fix) || stand.gelesen[fix.id])) return fix;
  const topf = THEMEN.filter(erlaubt);
  if (!topf.length) return null;
  // Wann war was zuletzt dran? Sind alle durch, kommt das wieder, was am längsten her ist.
  const zuletzt = { ...stand.gelesen };
  for (const [t, id] of Object.entries(stand.tage)) if (t < h && !(zuletzt[id] > t)) zuletzt[id] = t;
  const t = topf.find((x) => !zuletzt[x.id]) || [...topf].sort((a, b) => zuletzt[a.id].localeCompare(zuletzt[b.id]))[0];
  stand.tage[h] = t.id;
  sichern();
  return t;
}
// Alle Themen der gewählten Bereiche mit Tag: zuerst die vergangenen, dann heute, dann die nächsten.
function plan() {
  const h = heute(), jetzt = vonHeute();
  if (!jetzt) return [];
  const da = new Set([jetzt.id]), liste = [];
  Object.entries(stand.tage).filter(([t, id]) => t < h && thema(id)).sort().reverse().forEach(([t, id]) => { if (!da.has(id)) { da.add(id); liste.unshift({ t: thema(id), tag: t }); } });
  liste.push({ t: jetzt, tag: h, heute: true });
  THEMEN.filter((t) => erlaubt(t) && !da.has(t.id)).forEach((t, i) => liste.push({ t, tag: plus(h, i + 1), spaeter: true }));
  return liste.map((x) => ({ ...x, gelesen: !!stand.gelesen[x.t.id] }));
}

/* ---------- Design ---------- */
function design() {
  const namen = Object.keys(DESIGNS);
  if (stand.design === "wechsel") return namen[Math.round(datum(heute()).getTime() / 864e5) % namen.length];
  return DESIGNS[stand.design] ? stand.design : "blister";
}
function anziehen() {
  const d = design();
  document.documentElement.dataset.design = d;
  $(document, 'meta[name="theme-color"]').content = DESIGNS[d].leiste;
}
function zeige(klasse, html, kat = "") {
  anziehen();
  app.className = klasse;
  app.dataset.kat = kat;
  app.innerHTML = html;
  scrollTo(0, 0);
}
const nenne = (t) => { document.title = t ? `${t} | Daily Dose of Knowledge` : "Daily Dose of Knowledge"; };

/* ---------- Startseite ---------- */
function start() {
  nenne("");
  const p = plan();
  if (!p.length) { location.hash = "#/auswahl"; return; }
  const jetzt = p.find((x) => x.heute);
  zeige("start", startseite(design(), { plan: p, jetzt, datum }), jetzt.t.kat);
  if (design() === "plakat") {
    const reihe = $(app, ".reihe"), ziel = $(app, ".plakat.heute");
    document.fonts.ready.then(() => { einpassen(app); reihe.scrollLeft = ziel.offsetLeft; });
  }
}

/* ---------- Ein Thema ---------- */
async function lesen(id) {
  const t = thema(id);
  if (!t) { location.hash = "#/"; return; }
  let m;
  try { m = (await import(`./themen/${id}.js`)).default; } catch {
    zeige("fehler", `<div class="schmal"><h1>Thema nicht geladen</h1><p>Wahrscheinlich fehlt gerade das Internet. Verbinde dich kurz und versuch es noch einmal.</p><a class="knopf" href="#/">Zur Startseite</a></div>`);
    return;
  }
  nenne(t.titel);
  const d = design(), blatt = DESIGNS[d].art === "blatt", n = m.schritte.length, p = plan();
  const istHeute = p.some((x) => x.heute && x.t.id === id);
  const naechstes = p.find((x) => !x.gelesen && x.t.id !== id && (x.heute || x.spaeter)) || p.find((x) => !x.gelesen && x.t.id !== id);
  zeige(`dosis ${blatt ? "blattweise" : "rolle"}`, `
    <header class="leiste"><a class="zurueck" href="#/" aria-label="Zurück zur Startseite">${pfeil}</a><span class="wo">${KATEGORIEN[t.kat]}</span><span class="stelle" aria-live="polite">${t.min} Min.</span></header>
    <main>
      <section class="seite titelblatt"><svg class="bild deckel" viewBox="0 0 200 200" aria-hidden="true">${t.deckel}</svg><div><h1>${t.titel}</h1><p class="einstieg">${m.einstieg}</p>${m.stand ? `<p class="standvon">Stand: ${m.stand}. Die Lage kann sich seither geändert haben.</p>` : ""}</div></section>
      ${m.schritte.map((s, i) => `<section class="seite schritt"><h2>${s.h}</h2><figure class="grafik" data-i="${i}"></figure><div class="text">${s.t.map((x) => `<p>${x}</p>`).join("")}</div></section>`).join("")}
      <section class="seite schluss"><div class="merk"><h2>Kurz gesagt</h2><p>${m.merk}</p></div>
        <div class="frage"><h2>${m.frage.f}</h2>${m.frage.a.map((a, i) => `<button type="button" data-i="${i}">${a}</button>`).join("")}<p class="aufloesung" aria-live="polite"></p></div></section>
      <section class="seite ende"><h2>${istHeute ? "Das war’s für heute" : "Fertig"}</h2>
        ${naechstes ? `<p>${istHeute ? "Morgen geht’s weiter mit:" : "Noch offen:"} <b>${naechstes.t.titel}</b></p>` : "<p>Du hast alle Themen aus deinen Bereichen gelesen.</p>"}
        <div class="knoepfe"><a class="knopf" href="#/">Zur Startseite</a>${naechstes ? `<a class="knopf zweit" href="#/thema/${naechstes.t.id}">${istHeute ? "Gleich weiterlesen" : "Weiterlesen"}</a>` : ""}</div>
        <div class="quellen"><h3>Quellen</h3><ul>${m.quellen.map(([q, u]) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener">${q}</a>` : q}</li>`).join("")}</ul></div></section>
    </main>
    ${blatt ? `<nav class="blaettern"><button type="button" class="vor">Zurück</button><button type="button" class="nach">Weiter</button></nav>` : ""}`, t.kat);
  $$(app, ".grafik").forEach((f, i) => m.schritte[i].g(f));

  const antworten = $$(app, ".frage button");
  antworten.forEach((k, i) => k.addEventListener("click", () => {
    antworten.forEach((x, j) => { x.disabled = true; if (j === m.frage.r) x.classList.add("richtig"); else if (j === i) x.classList.add("falsch"); });
    $(app, ".aufloesung").innerHTML = `<b>${i === m.frage.r ? "Stimmt." : "Nicht ganz."}</b> ${m.frage.w}`;
  }));
  // Gelesen ist ein Thema, sobald das Ende zu sehen war.
  const auge = new IntersectionObserver(([e]) => { if (e.isIntersecting) { stand.gelesen[id] ??= heute(); sichern(); auge.disconnect(); } });
  auge.observe($(app, ".ende h2"));
  if (blatt) blaettern(n); else {
    const balken = () => app.style.setProperty("--weit", Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
    addEventListener("scroll", balken, { passive: true }); aufraeumen = () => removeEventListener("scroll", balken); balken();
  }
  if (d === "plakat") document.fonts.ready.then(() => einpassen(app));
}
let aufraeumen = null;

function blaettern() {
  const seiten = $$(app, ".seite"), vor = $(app, ".vor"), nach = $(app, ".nach"), stelle = $(app, ".stelle");
  let i = 0;
  const geh = (j) => {
    if (j < 0) { location.hash = "#/"; return; }
    if (j >= seiten.length) return;
    i = j;
    seiten.forEach((s, k) => { s.hidden = k !== i; });
    vor.textContent = i ? "Zurück" : "Übersicht";
    nach.hidden = i === seiten.length - 1;
    nach.textContent = i === 0 ? "Anfangen" : "Weiter";
    stelle.textContent = `${i + 1}/${seiten.length}`;
    app.style.setProperty("--weit", i / (seiten.length - 1));
    scrollTo(0, 0);
    if (design() === "plakat") einpassen(app);
  };
  vor.addEventListener("click", () => geh(i - 1));
  nach.addEventListener("click", () => geh(i + 1));
  const taste = (e) => { if (e.target.matches?.("input,[role=button]")) return; if (e.key === "ArrowRight") geh(i + 1); if (e.key === "ArrowLeft" && i) geh(i - 1); };
  let sx = null, sy = 0;
  const main = $(app, "main");
  main.addEventListener("touchstart", (e) => { sx = e.target.closest("input,.tipp") ? null : e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  main.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) { if (dx < 0) geh(i + 1); else if (i) geh(i - 1); } }, { passive: true });
  addEventListener("keydown", taste);
  aufraeumen = () => removeEventListener("keydown", taste);
  geh(0);
}

/* ---------- Alle Themen ---------- */
function themen() {
  nenne("Alle Themen");
  const p = plan(), wann = Object.fromEntries(p.map((x) => [x.t.id, x]));
  const zeile = (t) => { const x = wann[t.id]; return `<li><a href="#/thema/${t.id}"><svg class="bild" viewBox="0 0 200 200" aria-hidden="true">${t.deckel}</svg><span><b>${t.titel}</b><small>${KATEGORIEN[t.kat]}${t.aktuell ? ", aktuell" : ""}</small></span><em>${stand.gelesen[t.id] ? "gelesen" : x?.heute ? "heute" : x ? datum(x.tag).toLocaleDateString("de-AT", { day: "numeric", month: "numeric" }) : ""}</em></a></li>`; };
  zeige("themen", `
    <header class="leiste"><a class="zurueck" href="#/" aria-label="Zurück zur Startseite">${pfeil}</a><span class="wo">Alle Themen</span></header>
    <main class="schmal"><h1>Alle Themen</h1><ul class="liste">${THEMEN.map(zeile).join("")}</ul>
      <h2>Was noch kommen kann</h2><p>${Object.values(IDEEN).flat().length} Ideen liegen schon bereit. Fehlt dir etwas, wünsch es dir.</p>
      <a class="knopf zweit" href="${REPO}/issues/new?title=${encodeURIComponent("Themenwunsch: ")}" target="_blank" rel="noopener">Thema wünschen</a>
      <div class="ideen">${Object.entries(IDEEN).map(([k, l]) => `<details><summary>${KATEGORIEN[k]}<span>${l.length}</span></summary><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul></details>`).join("")}</div>
    </main>`);
}

/* ---------- Bereiche und Design auswählen ---------- */
function auswahl() {
  nenne("Bereiche und Design");
  const neu = !stand.los, oben = scrollY;
  zeige("auswahl", `
    ${neu ? "" : `<header class="leiste"><a class="zurueck" href="#/" aria-label="Zurück zur Startseite">${pfeil}</a><span class="wo">Einstellungen</span></header>`}
    <main class="schmal">
      ${neu ? `<h1>Daily Dose of Knowledge</h1><p class="einstieg">Jeden Tag ein Thema, in höchstens fünf Minuten verstanden.</p>` : "<h1>Bereiche und Design</h1>"}
      <h2>Was interessiert dich?</h2>
      <div class="schnell"><button type="button" data-alle="1">Alle an</button><button type="button" data-alle="0">Alle aus</button></div>
      <div class="bereiche">${Object.entries(KATEGORIEN).map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${stand.kat.includes(k)}">${n}</button>`).join("")}</div>
      <button type="button" class="schalter" role="switch" aria-checked="${stand.aktuell}"><span><b>Aktuelles einstreuen</b><small>Zum Beispiel, was gerade in Kuba passiert</small></span><i></i></button>
      <p class="hinweis" aria-live="polite"></p>
      <h2>Wie soll es aussehen?</h2>
      <div class="proben">${Object.entries(DESIGNS).map(([k, x]) => `<button type="button" class="probe" data-design="${k}" data-d="${k}" aria-pressed="${stand.design === k}"><svg class="bild" viewBox="0 0 200 200" aria-hidden="true">${THEMEN[0].deckel}</svg><b>${x.name}</b></button>`).join("")}
        <button type="button" class="probe wechsel" data-d="wechsel" aria-pressed="${stand.design === "wechsel"}"><span class="streifen" aria-hidden="true">${Object.keys(DESIGNS).map((k) => `<i data-design="${k}"></i>`).join("")}</span><b>Jeden Tag anders</b></button></div>
      <button type="button" class="knopf los">${neu ? "Los geht’s" : "Speichern"}</button>
    </main>`);
  const pruefe = () => {
    const n = THEMEN.filter(erlaubt).length, los = $(app, ".los");
    los.disabled = !n;
    $(app, ".hinweis").textContent = n ? `${n} ${n === 1 ? "fertiges Thema" : "fertige Themen"} in deiner Auswahl.` : stand.kat.length ? "Dafür gibt es noch kein fertiges Thema. Nimm einen Bereich dazu." : "Wähl mindestens einen Bereich aus.";
  };
  $$(app, "[data-k]").forEach((k) => k.addEventListener("click", () => {
    const an = stand.kat.includes(k.dataset.k);
    stand.kat = an ? stand.kat.filter((x) => x !== k.dataset.k) : [...stand.kat, k.dataset.k];
    k.setAttribute("aria-pressed", !an); sichern(); pruefe();
  }));
  $$(app, "[data-alle]").forEach((k) => k.addEventListener("click", () => {
    stand.kat = k.dataset.alle === "1" ? Object.keys(KATEGORIEN) : [];
    $$(app, "[data-k]").forEach((x) => x.setAttribute("aria-pressed", k.dataset.alle === "1")); sichern(); pruefe();
  }));
  $(app, ".schalter").addEventListener("click", (e) => { stand.aktuell = !stand.aktuell; e.currentTarget.setAttribute("aria-checked", stand.aktuell); sichern(); pruefe(); });
  $$(app, ".probe").forEach((k) => k.addEventListener("click", () => {
    stand.design = k.dataset.d; sichern(); anziehen();
    $$(app, ".probe").forEach((x) => x.setAttribute("aria-pressed", x === k));
  }));
  $(app, ".los").addEventListener("click", () => { stand.los = true; sichern(); location.hash = "#/"; if (location.hash === "#/") weg(); });
  pruefe();
  if (!neu) scrollTo(0, Math.min(oben, 0));
}

/* ---------- Wege ---------- */
let letzter = "";
function weg() {
  aufraeumen?.(); aufraeumen = null;
  app.removeAttribute("style");
  const [, seite, id] = location.hash.split("/");
  letzter = heute();
  if (!stand.los && seite !== "thema") return auswahl();
  if (seite === "thema") return lesen(id);
  if (seite === "themen") return themen();
  if (seite === "auswahl") return auswahl();
  return start();
}
addEventListener("hashchange", weg);
// Bleibt die App über Mitternacht offen, wartet beim Zurückkommen gleich das neue Thema.
document.addEventListener("visibilitychange", () => { if (!document.hidden && letzter !== heute() && !location.hash.startsWith("#/thema/")) weg(); });
addEventListener("resize", () => { if (design() === "plakat") einpassen(app); });
weg();

if ("serviceWorker" in navigator && isSecureContext) navigator.serviceWorker.register("sw.js");
