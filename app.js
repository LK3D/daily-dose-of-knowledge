import { THEMEN, KATEGORIEN } from "./themen/liste.js";
import { $, $$ } from "./grafik.js";
import { DESIGNS, startseite, einpassen, napf, blick, zeitwahl } from "./designs.js";
import { schaetzen, zuordnen, fragen, hinweis, glas } from "./spiele.js";
import { stand, sichern, neu, eingefuehrt, zuruecksetzen, heute, datum, thema, erlaubt, gelesene, plan } from "./stand.js";

const app = document.getElementById("app");
const REPO = "https://github.com/LK3D/daily-dose-of-knowledge";
const zeichen = (d, g = 24) => `<svg viewBox="0 0 24 24" width="${g}" height="${g}" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ZURUECK = zeichen('<path d="M15 4l-8 8 8 8"/>');
const HAKEN = zeichen('<path d="M5 12.500l4.500 4.500L19 7"/>', 18);
const bild = (t) => `<svg class="bild" viewBox="0 0 200 200" aria-hidden="true">${t.deckel}</svg>`;

/* ---------- Design und Rahmen ---------- */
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
const LEISTE = [
  ["#/", "Heute", '<g transform="rotate(-38 12 12)"><rect x="2" y="7" width="20" height="10" rx="5"/><path d="M12 7v10"/></g>'],
  ["#/themen", "Themen", '<rect x="3.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="3.500" y="13.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="13.500" width="7" height="7" rx="1.500"/>'],
  ["#/einstellungen", "Einstellungen", '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/>'],
];
// wo: Adresse des aktiven Punkts in der Leiste unten, leer = ohne Leiste
function zeige(klasse, html, { kat = "", wo = "", titel = "" } = {}) {
  anziehen();
  document.title = titel ? `${titel} | Daily Dose of Knowledge` : "Daily Dose of Knowledge";
  app.className = `${klasse}${wo ? " mitleiste" : ""}`;
  app.dataset.kat = kat;
  app.innerHTML = html + (wo ? `<nav class="unten" aria-label="Bereiche der App">${LEISTE.map(([a, n, i]) => `<a href="${a}"${a === wo ? ' aria-current="page"' : ""}>${zeichen(i, 26)}<span>${n}</span></a>`).join("")}</nav>` : "");
  scrollTo(0, 0);
}

/* ---------- Heute ---------- */
let packung = null;
function start() {
  const p = plan();
  if (!p.length) { location.hash = "#/einstellungen"; return; }
  const jetzt = p.find((x) => x.heute), morgen = p.find((x) => x.spaeter && !x.gelesen);
  zeige("start", startseite(design(), { plan: p, jetzt, morgen, datum, gelesen: gelesene() }), { kat: jetzt.t.kat, wo: "#/" });
  if (design() === "plakat") {
    const reihe = $(app, ".reihe"), ziel = $(app, ".plakat.heute");
    document.fonts.ready.then(() => { einpassen(app); reihe.scrollLeft = ziel.offsetLeft; });
  }
  if (design() === "blister") {
    const letzte = Math.floor((p.length - 1) / 10), hier = Math.floor(p.indexOf(jetzt) / 10);
    const zeigePackung = (nr) => {
      packung = nr;
      $(app, ".folie").innerHTML = p.slice(nr * 10, nr * 10 + 10).map((x) => napf(x, datum)).join("");
      $(app, ".blick").innerHTML = blick(null, datum);
      $(app, ".packungen span").textContent = `Packung ${nr + 1} von ${letzte + 1}`;
      $$(app, ".packungen .pfeil").forEach((k) => { const z = nr + Number(k.dataset.w); k.disabled = z < 0 || z > letzte; });
      $(app, ".packungen").hidden = !letzte;
      $$(app, ".napf").forEach((k) => k.addEventListener("click", () => {
        $$(app, ".napf").forEach((n) => n.setAttribute("aria-pressed", n === k));
        $(app, ".blick").innerHTML = blick(p.find((x) => x.t.id === k.dataset.id), datum);
      }));
    };
    $$(app, ".packungen .pfeil").forEach((k) => k.addEventListener("click", () => zeigePackung(packung + Number(k.dataset.w))));
    zeigePackung(hier);
  }
}

/* ---------- Ein Thema ---------- */
let aufraeumen = null, woher = "#/";
const zeitHeute = () => (stand.zeit?.tag === heute() ? stand.zeit.min : 5);
async function lesen(id, wunsch, ab) {
  const t = thema(id);
  if (!t) { location.hash = "#/"; return; }
  let m;
  try { m = (await import(`./themen/${id}.js`)).default; } catch {
    zeige("fehler", `<div class="schmal"><h1>Thema nicht geladen</h1><p>Wahrscheinlich fehlt gerade das Internet. Verbinde dich kurz und versuch es noch einmal.</p><a class="knopf" href="#/">Zur Startseite</a></div>`);
    return;
  }
  if (location.hash.split("/")[2] !== id) return; // inzwischen woanders hingegangen
  // Manche Themen haben drei Teile zu je fünf Minuten. Die gewählte Zeit bestimmt, wie viele davon heute drankommen.
  const teile = m.teile || [{ schritte: m.schritte, merk: m.merk, frage: m.frage, paare: m.paare }], alle = teile.length, fertig = stand.teile[id] || [];
  const min = alle === 1 ? 5 : [5, 10, 15].includes(Number(wunsch)) ? Number(wunsch) : zeitHeute(), wie = min / 5;
  if (wunsch) { stand.zeit = { tag: heute(), min }; sichern(); }
  const offen = teile.findIndex((_, i) => !fertig.includes(i)), von = Math.min(ab ? Number(ab) - 1 : Math.max(0, offen), alle - wie), heuteTeile = teile.slice(von, von + wie);
  const schritte = heuteTeile.flatMap((x) => x.schritte), danach = teile[von + wie];
  const d = design(), blatt = DESIGNS[d].art === "blatt", n = schritte.length, p = plan(), frisch = !stand.gelesen[id];
  const istHeute = p.some((x) => x.heute && x.t.id === id);
  const naechstes = p.find((x) => !x.gelesen && x.t.id !== id && (x.heute || x.spaeter)) || p.find((x) => !x.gelesen && x.t.id !== id);
  zeige(`dosis ${blatt ? "blattweise" : "rolle"}`, `
    <header class="leiste"><a class="zurueck" href="${woher}" aria-label="Zurück">${ZURUECK}</a><span class="wo">${KATEGORIEN[t.kat]}</span><span class="stelle">${min} Minuten</span></header>
    <main>
      <section class="seite titelblatt"><svg class="bild deckel" viewBox="0 0 200 200" aria-hidden="true">${t.deckel}</svg><div><h1>${t.titel}</h1><p class="einstieg">${m.einstieg}</p>${m.stand ? `<p class="standvon">Stand: ${m.stand}. Die Lage kann sich seither geändert haben.</p>` : ""}${alle > 1 ? `<p class="zeitfrage">Wie viel Zeit hast du?</p>${zeitwahl(t, min)}<ol class="teile">${teile.map((x, i) => `<li class="${i >= von && i < von + wie ? "dran" : ""}"><a href="#/thema/${id}/5/${i + 1}"><i>${fertig.includes(i) ? HAKEN : i + 1}</i><span>${x.titel}</span></a></li>`).join("")}</ol>` : ""}</div></section>
      ${von ? "" : '<section class="seite spiel schaetz"></section>'}
      ${heuteTeile.map((x, k) => `${x.schritte.map((y, i) => `<section class="seite schritt">${alle > 1 && !i ? `<p class="uebergang">Teil ${von + k + 1} von ${alle}<b>${x.titel}</b></p>` : ""}<h2>${y.h}</h2><figure class="grafik"></figure><div class="text">${y.t.map((z) => `<p>${z}</p>`).join("")}</div></section>`).join("")}
      <section class="seite schluss" data-teil="${von + k}"><div class="merk"><h2>${alle > 1 ? `Teil ${von + k + 1} kurz gesagt` : "Kurz gesagt"}</h2><p>${x.merk}</p></div><div class="frage"></div></section>${x.paare ? '<section class="seite spiel zuordnen"></section>' : ""}`).join("")}
      <section class="seite ende">${glas([...gelesene().filter((x) => x.id !== id), t], frisch)}<h2>${frisch || alle > 1 ? "Geschafft" : "Noch einmal aufgefrischt"}</h2>
        <p>${danach ? `Als Nächstes kommt Teil ${von + wie + 1}: <b>„${danach.titel}“</b> Gleich jetzt oder wann du magst.` : frisch ? "Deine Kapsel liegt im Glas." : "Die Kapsel liegt schon in deinem Glas."}</p><p>${naechstes ? `${istHeute ? "Morgen geht’s weiter mit" : "Noch offen ist"} <b>„${naechstes.t.titel}“</b>` : "Du hast alle Themen aus deinen Bereichen gelesen."}</p>
        <div class="knoepfe"><a class="knopf" href="#/">${istHeute ? "Fertig für heute" : "Zur Startseite"}</a>${danach ? `<a class="knopf zweit" href="#/thema/${id}/5/${von + wie + 1}">Weiter mit Teil ${von + wie + 1}</a>` : ""}${naechstes ? `<a class="knopf zweit" href="#/thema/${naechstes.t.id}">Anderes Thema lesen</a>` : ""}</div>
        <div class="quellen"><h3>Quellen</h3><ul>${m.quellen.map(([q, u]) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener">${q}</a>` : q}</li>`).join("")}</ul></div></section>
    </main>
    ${blatt ? `<nav class="blaettern"><button type="button" class="vor">Zurück</button><button type="button" class="nach">Weiter</button></nav>` : ""}`, { kat: t.kat, titel: t.titel });
  $$(app, ".schritt .grafik").forEach((f, i) => { schritte[i].g(f); hinweis(f); });
  if (!von) schaetzen($(app, ".schaetz"), m.schaetz);
  const spiele = heuteTeile.filter((x) => x.paare);
  $$(app, ".zuordnen").forEach((e, i) => zuordnen(e, spiele[i].paare));
  $$(app, ".schluss .frage").forEach((e, i) => fragen(e, heuteTeile[i].frage));
  // Ein Teil ist erledigt, sobald seine Zusammenfassung zu sehen war.
  const merker = new IntersectionObserver((l) => l.forEach((e) => { if (!e.isIntersecting) return; const k = Number(e.target.closest(".schluss").dataset.teil); stand.teile[id] = [...new Set([...(stand.teile[id] || []), k])]; sichern(); }));
  $$(app, ".merk").forEach((e) => merker.observe(e));

  // Gelesen ist ein Thema, sobald das Ende zu sehen war.
  const auge = new IntersectionObserver(([e]) => { if (e.isIntersecting) { stand.gelesen[id] ??= heute(); sichern(); $(app, "section.ende").classList.add("da"); auge.disconnect(); } });
  auge.observe($(app, "section.ende h2"));
  if (blatt) blaettern(); else {
    const stelle = $(app, ".stelle"), schritte = $$(app, ".schritt"), ende = $(app, "section.ende");
    const balken = () => {
      app.style.setProperty("--weit", Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
      const mitte = innerHeight * 0.55, bei = schritte.filter((s) => s.getBoundingClientRect().top < mitte).length;
      const text = !bei ? `${min} Minuten` : ende.getBoundingClientRect().top < mitte ? "Fertig" : `Schritt ${bei} von ${n}`;
      if (stelle.textContent !== text) stelle.textContent = text;
    };
    addEventListener("scroll", balken, { passive: true }); aufraeumen = () => removeEventListener("scroll", balken);
    balken();
  }
  if (d === "plakat") document.fonts.ready.then(() => einpassen(app));
}

function blaettern() {
  const seiten = $$(app, ".seite"), vor = $(app, ".vor"), nach = $(app, ".nach"), stelle = $(app, ".stelle");
  let i = 0;
  const geh = (j) => {
    if (j < 0) { location.hash = woher; return; }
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
  main.addEventListener("touchstart", (e) => { sx = e.target.closest("input,.tipp,.grafik svg") ? null : e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  main.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) { if (dx < 0) geh(i + 1); else if (i) geh(i - 1); } }, { passive: true });
  addEventListener("keydown", taste);
  aufraeumen = () => removeEventListener("keydown", taste);
  geh(0);
}

/* ---------- Alle Themen ---------- */
const suche = { wort: "", kat: "" };
const klein = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss");
async function themen() {
  const p = plan(), wann = Object.fromEntries(p.map((x) => [x.t.id, x])), alle = THEMEN.length;
  const kachel = (t) => { const g = stand.gelesen[t.id], x = wann[t.id]; return `<li><a class="kachel" href="#/thema/${t.id}" data-kat="${t.kat}">${bild(t)}<b>${t.titel}</b><small>${g ? `<i>${HAKEN}</i>gelesen` : x?.heute ? "<strong>heute dran</strong>" : KATEGORIEN[t.kat]}</small></a></li>`; };
  zeige("themen", `<main class="schmal"><h1>Themen</h1><p class="einstieg">Du musst nicht auf den Tag warten. Such dir aus, was dich gerade interessiert.</p>
      <label class="suchfeld">${zeichen('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>', 22)}<input type="search" placeholder="Suchen, zum Beispiel Strom" aria-label="Themen durchsuchen" enterkeyhint="search" autocomplete="off"></label>
      <div class="filter" role="group" aria-label="Nach Bereich filtern">${[["", "Alle"], ["offen", "Noch nicht gelesen"], ...Object.entries(KATEGORIEN)].map(([k, n]) => `<button type="button" data-f="${k}">${n}</button>`).join("")}</div>
      <div class="treffer"><p aria-live="polite"></p><button type="button" class="wuerfel">Überrasch mich</button></div>
      <ul class="kacheln"></ul>
      <section class="kommt"><h2>Was noch kommen kann</h2><p></p><div class="ideen"></div><a class="knopf zweit" href="${REPO}/issues/new?title=${encodeURIComponent("Themenwunsch: ")}" target="_blank" rel="noopener">Thema wünschen</a></section>
    </main>`, { wo: "#/themen", titel: "Themen" });
  const feld = $(app, ".suchfeld input"), liste = $(app, ".kacheln");
  const zeig = () => {
    const w = klein(suche.wort.trim());
    const da = THEMEN.filter((t) => (!suche.kat || (suche.kat === "offen" ? !stand.gelesen[t.id] : t.kat === suche.kat)) && (!w || klein(`${t.titel} ${t.kurz} ${t.teaser} ${KATEGORIEN[t.kat]}`).includes(w)));
    liste.innerHTML = da.map(kachel).join("");
    $(app, ".treffer p").textContent = da.length === alle ? `${alle} Themen, ${Object.keys(stand.gelesen).filter(thema).length} davon gelesen` : da.length ? `${da.length} von ${alle} Themen` : "Dazu gibt es noch nichts. Wünsch es dir ganz unten.";
    $$(app, ".filter button").forEach((k) => k.setAttribute("aria-pressed", k.dataset.f === suche.kat));
    $(app, ".wuerfel").hidden = !da.length;
    $(app, ".wuerfel").onclick = () => { const offen = da.filter((t) => !stand.gelesen[t.id]), topf = offen.length ? offen : da; location.hash = `#/thema/${topf[Math.floor(Math.random() * topf.length)].id}`; };
  };
  feld.value = suche.wort;
  feld.addEventListener("input", () => { suche.wort = feld.value; zeig(); });
  $$(app, ".filter button").forEach((k) => k.addEventListener("click", () => { suche.kat = k.dataset.f; zeig(); }));
  zeig();
  const { IDEEN } = await import("./themen/ideen.js");
  const kommt = $(app, ".kommt");
  if (!kommt) return;
  $(kommt, "p").textContent = `${Object.values(IDEEN).flat().length} Ideen liegen schon bereit. Fehlt dir etwas, wünsch es dir.`;
  $(kommt, ".ideen").innerHTML = Object.entries(IDEEN).map(([k, l]) => `<details><summary>${KATEGORIEN[k]}<span>${l.length}</span></summary><ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul></details>`).join("");
}

/* ---------- Bereiche wählen (Einführung und Einstellungen) ---------- */
const bereiche = () => `<div class="kacheln bereiche">${Object.entries(KATEGORIEN).map(([k, n]) => { const l = THEMEN.filter((t) => t.kat === k); return `<button type="button" class="kachel" data-k="${k}" data-kat="${k}" aria-pressed="${stand.kat.includes(k)}">${bild(l.find((t) => !t.aktuell) || l[0])}<b>${n}</b><small>${l.length} ${l.length === 1 ? "Thema" : "Themen"}</small><i class="punkt">${HAKEN}</i></button>`; }).join("")}</div>
  <div class="schnell"><button type="button" data-alle="1">Alle an</button><button type="button" data-alle="0">Alle aus</button></div>
  <button type="button" class="schalter" role="switch" aria-checked="${stand.aktuell}"><span><b>Auch Aktuelles</b><small>Hintergründe zu dem, was gerade in der Welt passiert</small></span><i></i></button>
  <p class="hinweis" aria-live="polite"></p>`;
function bereicheVerdrahten(danach) {
  const pruefe = () => {
    const n = THEMEN.filter(erlaubt).length;
    $(app, ".hinweis").textContent = n ? `${n} ${n === 1 ? "Thema" : "Themen"} in deiner Auswahl, also genug für ${n === 1 ? "einen Tag" : `${n} Tage`}.` : "Wähl mindestens einen Bereich aus.";
    danach?.(n); sichern();
  };
  const male = () => $$(app, "[data-k]").forEach((k) => k.setAttribute("aria-pressed", stand.kat.includes(k.dataset.k)));
  $$(app, "[data-k]").forEach((k) => k.addEventListener("click", () => { const w = k.dataset.k; stand.kat = stand.kat.includes(w) ? stand.kat.filter((x) => x !== w) : [...stand.kat, w]; male(); pruefe(); }));
  $$(app, "[data-alle]").forEach((k) => k.addEventListener("click", () => { stand.kat = k.dataset.alle === "1" ? Object.keys(KATEGORIEN) : []; male(); pruefe(); }));
  $(app, ".schalter").addEventListener("click", (e) => { stand.aktuell = !stand.aktuell; e.currentTarget.setAttribute("aria-checked", stand.aktuell); pruefe(); });
  pruefe();
}

/* ---------- Einführung: einmal beim ersten Öffnen ---------- */
function einfuehrung(seite = 1) {
  if (seite === 1) {
    const probe = ["himmel", "honig", "mond", "drehstrom"].map(thema).find(Boolean);
    zeige("intro", `<main class="schmal"><h1>Jeden Tag ein Thema verstehen</h1>
      <div class="vorfuehrung"><button type="button" class="grosskapsel" aria-label="Kapsel drücken"><i></i></button><div class="drin" hidden>${bild(probe)}<b>${probe.titel}</b></div></div>
      <p class="einstieg ansage" aria-live="polite">Drück auf die Kapsel.</p>
      <ul class="regeln"><li><b>1 Thema am Tag</b>, von Drehstrom bis Zugvögel, ganz ohne Vorwissen</li><li><b>5 Minuten reichen</b>, mit mehr Zeit kommst du tiefer hinein</li><li><b>Zum Anfassen</b>: In jeder Grafik kannst du etwas ziehen oder antippen</li></ul>
      <button type="button" class="knopf weiter">Weiter</button></main>`, { titel: "Willkommen" });
    $(app, ".grosskapsel").addEventListener("click", (e) => {
      e.currentTarget.classList.add("offen"); e.currentTarget.disabled = true;
      $(app, ".drin").hidden = false;
      $(app, ".ansage").textContent = "Genau so geht’s: Jeden Tag wartet eine Kapsel mit einem neuen Thema auf dich.";
    });
    $(app, ".weiter").addEventListener("click", () => einfuehrung(2));
    return;
  }
  zeige("intro", `<header class="leiste"><button type="button" class="zurueck" aria-label="Zurück">${ZURUECK}</button></header><main class="schmal"><h1>Was interessiert dich?</h1><p class="einstieg">Es ist schon alles ausgewählt. Tipp weg, was du nicht sehen willst. Ändern kannst du das jederzeit.</p>${bereiche()}<button type="button" class="knopf los">Zeig mir mein erstes Thema</button></main>`, { titel: "Was interessiert dich?" });
  $(app, ".zurueck").addEventListener("click", () => einfuehrung(1));
  bereicheVerdrahten((n) => { $(app, ".los").disabled = !n; });
  $(app, ".los").addEventListener("click", () => { eingefuehrt(); if (location.hash === "#/") weg(); else location.hash = "#/"; });
}

/* ---------- Einstellungen: gelten sofort ---------- */
let anbieten = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); anbieten = e; });
function einstellungen() {
  const installiert = matchMedia("(display-mode: standalone)").matches || navigator.standalone, apfel = /iPhone|iPad/.test(navigator.userAgent);
  zeige("einstellungen", `<main class="schmal"><h1>Einstellungen</h1><p class="einstieg">Alles gilt sofort, du musst nichts speichern.</p>
      <h2>Deine Bereiche</h2>${bereiche()}
      <h2>Aussehen</h2>
      <div class="proben">${Object.entries(DESIGNS).map(([k, x]) => `<button type="button" class="probe" data-design="${k}" data-d="${k}" aria-pressed="${stand.design === k}">${bild(THEMEN[0])}<b>${x.name}</b></button>`).join("")}
        <button type="button" class="probe wechsel" data-d="wechsel" aria-pressed="${stand.design === "wechsel"}"><span class="streifen" aria-hidden="true">${Object.keys(DESIGNS).map((k) => `<i data-design="${k}"></i>`).join("")}</span><b>Jeden Tag anders</b></button></div>
      ${installiert ? "" : `<h2>Auf den Startbildschirm</h2><p>${apfel ? "Tipp in Safari auf Teilen und dann auf „Zum Home-Bildschirm“. Danach öffnet sich Daily Dose wie eine App." : "Dann öffnet sich Daily Dose wie eine App und geht auch ohne Internet."}</p>${apfel ? "" : anbieten ? '<button type="button" class="knopf zweit installieren">Installieren</button>' : "<p>Tipp im Browser oben auf die drei Punkte und dann auf „Zum Startbildschirm hinzufügen“.</p>"}`}
      <h2>Hilfe</h2><button type="button" class="knopf zweit nochmal">Einführung noch einmal zeigen</button>
      <button type="button" class="knopf zweit leeren">Gelesenes zurücksetzen</button><p class="leerhinweis" aria-live="polite"></p>
      <p class="fussnote">Was du gelesen hast, bleibt nur auf diesem Gerät. <a href="${REPO}" target="_blank" rel="noopener">Quelltext auf GitHub</a></p>
    </main>`, { wo: "#/einstellungen", titel: "Einstellungen" });
  bereicheVerdrahten();
  $$(app, ".probe").forEach((k) => k.addEventListener("click", () => { stand.design = k.dataset.d; sichern(); anziehen(); $$(app, ".probe").forEach((x) => x.setAttribute("aria-pressed", x === k)); }));
  $(app, ".nochmal").addEventListener("click", () => { location.hash = "#/einfuehrung"; });
  $(app, ".installieren")?.addEventListener("click", async (e) => { const k = e.currentTarget; await anbieten.prompt(); anbieten = null; k.remove(); });
  // Löschen erst beim zweiten Tippen.
  const leeren = $(app, ".leeren");
  leeren.disabled = !Object.keys(stand.gelesen).length;
  leeren.addEventListener("click", () => {
    if (!leeren.classList.contains("sicher")) { leeren.classList.add("sicher"); leeren.textContent = "Ja, Glas leeren"; $(app, ".leerhinweis").textContent = Object.keys(stand.gelesen).length === 1 ? "Das gelesene Thema gilt dann wieder als neu." : `${Object.keys(stand.gelesen).length} gelesene Themen gelten dann wieder als neu.`; return; }
    zuruecksetzen(); leeren.disabled = true; leeren.textContent = "Gelesenes zurücksetzen"; $(app, ".leerhinweis").textContent = "Dein Glas ist wieder leer.";
  });
}

/* ---------- Wege ---------- */
let letzter = "", vorige = "";
const hoehe = {};
function weg() {
  aufraeumen?.(); aufraeumen = null;
  app.removeAttribute("style");
  const [, seite, id, min, ab] = location.hash.split("/"), hier = location.hash || "#/";
  letzter = heute();
  const zurueck = vorige.startsWith("#/thema/") && hier === woher;
  vorige = hier;
  if (seite === "thema") { lesen(id, min, ab); return; }
  if (seite === "einfuehrung" || neu()) { woher = "#/"; einfuehrung(); return; }
  woher = hier;
  if (seite === "themen") themen(); else if (seite === "einstellungen" || seite === "auswahl") einstellungen(); else start();
  if (zurueck) scrollTo(0, hoehe[hier] || 0);
}
// Beim Zurückkommen aus einem Thema soll die Liste dort stehen, wo man war.
document.addEventListener("click", (e) => { if (e.target.closest("a[href^='#/thema/']")) hoehe[location.hash || "#/"] = scrollY; }, true);
addEventListener("hashchange", weg);
// Bleibt die App über Mitternacht offen, wartet beim Zurückkommen gleich das neue Thema.
document.addEventListener("visibilitychange", () => { if (!document.hidden && letzter !== heute() && !neu() && !location.hash.startsWith("#/thema/")) weg(); });
addEventListener("resize", () => { if (design() === "plakat") einpassen(app); });
weg();

if ("serviceWorker" in navigator && isSecureContext) navigator.serviceWorker.register("sw.js");
