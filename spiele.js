// Die Teile, die jedes Thema gleich hat: Schätzfrage, Zuordnen, Quizfrage, Hinweise an den Grafiken und das Glas.
import { $, $$, bild, regler, knopf, setze, zahl, ruhig, T, wuerfel } from "./grafik.js";

/* ---------- Schätzen: Die Kapsel füllt sich bis zum Tipp, dann bis zum echten Wert ---------- */
export function schaetzen(el, { f, min, max, schritt = 1, r, e, w }) {
  const stellen = (String(schritt).split(".")[1] || "").length, fmt = (x) => `${zahl(x, Number.isInteger(x) ? 0 : Math.max(stellen, 1))}${e === "%" ? " %" : e ? ` ${e}` : ""}`;
  const x = (v) => 14 + ((v - min) / (max - min)) * 312;
  el.innerHTML = `<h2>Schätz einmal</h2><p class="spielfrage">${f}</p><figure class="grafik"></figure>`;
  const g = $(el, "figure");
  const s = bild(g, 340, 112, "Kapsel, die sich bis zum geschätzten Wert füllt", `<clipPath id="kapsel-voll"><rect x="10" y="34" width="320" height="44" rx="22"/></clipPath><rect x="10" y="34" width="320" height="44" rx="22" class="fd"/>
    <g clip-path="url(#kapsel-voll)"><rect id="v" x="10" y="34" width="0" height="44" class="fb"/></g><rect x="10" y="34" width="320" height="44" rx="22" fill="none" class="rand"/><path d="M34 45H306" class="lp dick zart"/>
    <g id="du" opacity="0"><path class="lt dick" d="M0 26V86"/>${T(0, 18, "dein Tipp", "klein mitte")}</g><g id="echt" opacity="0"><path class="lt dick" d="M0 26V86"/><text id="et" x="0" y="104" class="mitte fett"></text></g>`);
  const fuell = (v) => setze($(s, "#v"), { width: Math.max(0, x(v) - 10) });
  const anteil = Math.abs((r - min) / (max - min) - 0.5) < 0.12 ? 0.2 : 0.5, start = min + Math.round(((max - min) * anteil) / schritt) * schritt; // nie schon auf der Lösung
  const rg = regler(g, { name: "Dein Tipp", min, max, schritt, wert: start, text: fmt }, fuell);
  const k = knopf(g, "Auflösen", () => {
    const tipp = rg.wert, weit = Math.abs(tipp - r) / (max - min), rand = (v) => Math.min(296, Math.max(44, x(v)));
    $(g, ".regler").remove(); k.remove();
    setze($(s, "#v"), { class: "fa" });
    setze($(s, "#du"), { opacity: 1, transform: `translate(${x(tipp)} 0)` }); setze($(s, "#du text"), { x: rand(tipp) - x(tipp) });
    const fertig = () => { fuell(r); setze($(s, "#echt"), { opacity: 1, transform: `translate(${x(r)} 0)` }); $(s, "#et").textContent = fmt(r); setze($(s, "#et"), { x: rand(r) - x(r) }); };
    if (ruhig()) fertig(); else {
      const t0 = performance.now(), lauf = (t) => { const p = Math.min(1, (t - t0) / 900), q = 1 - (1 - p) ** 3; if (!s.isConnected) return; fuell(tipp + (r - tipp) * q); if (p < 1) requestAnimationFrame(lauf); else fertig(); };
      requestAnimationFrame(lauf);
    }
    g.insertAdjacentHTML("beforeend", `<p class="ablesen" aria-live="polite"><b>${weit < 0.03 ? "Volltreffer!" : weit < 0.1 ? "Ganz knapp." : weit < 0.28 ? "Gar nicht so weit weg." : "Überrascht?"}</b> ${w}</p>`);
  });
}

/* ---------- Zuordnen: Zwei Hälften, die zusammengehören, rasten zu einer Kapsel ein ---------- */
export function zuordnen(el, paare) {
  const n = paare.length, wer = wuerfel(Math.floor(Math.random() * 1e6) + 7);
  let folge = paare.map((_, i) => i);
  do { folge = folge.map((v) => [wer(), v]).sort((a, b) => a[0] - b[0]).map((v) => v[1]); } while (folge.every((v, i) => v === i));
  el.innerHTML = `<h2>Was gehört zusammen?</h2><p class="spielfrage">Tipp links einen Begriff an und dann rechts, was dazu passt.</p><div class="paare">${paare.map(([a], i) => `<button type="button" class="halb li" data-i="${i}" style="grid-row:${i + 1}">${a}</button>`).join("")}${folge.map((v, i) => `<button type="button" class="halb re" data-i="${v}" style="grid-row:${i + 1}">${paare[v][1]}</button>`).join("")}</div><p class="ablesen" aria-live="polite"></p>`;
  const sag = $(el, ".ablesen"), links = $$(el, ".li"), rechts = $$(el, ".re");
  let l = null, r = null, daneben = 0, fertig = 0;
  const markiere = () => { links.forEach((k) => k.setAttribute("aria-pressed", k === l)); rechts.forEach((k) => k.setAttribute("aria-pressed", k === r)); };
  const rutsche = (k, zeile) => { const von = k.getBoundingClientRect().top; k.style.gridRow = zeile; const weg = von - k.getBoundingClientRect().top; if (weg && !ruhig()) k.animate([{ transform: `translateY(${weg}px)` }, { transform: "none" }], { duration: 240, easing: "ease-out" }); };
  const pruefe = () => {
    if (!l || !r) return;
    if (l.dataset.i === r.dataset.i) {
      const ziel = l.style.gridRow, her = r.style.gridRow, dort = rechts.find((k) => k !== r && k.style.gridRow === ziel);
      if (dort) { rutsche(r, ziel); rutsche(dort, her); }
      [l, r].forEach((k) => { k.classList.add("passt"); k.disabled = true; });
      fertig++;
      sag.innerHTML = fertig === n ? `<b>Alles richtig.</b> ${daneben ? `${daneben === 1 ? "Ein Versuch ging" : `${daneben} Versuche gingen`} daneben.` : "Und das ohne einen Fehlversuch."}` : "<b>Passt.</b>";
    } else {
      daneben++;
      if (!ruhig()) [l, r].forEach((k) => k.animate([0, -6, 6, -4, 4, 0].map((d) => ({ transform: `translateX(${d}px)` })), { duration: 260 }));
      sag.innerHTML = "<b>Das passt nicht zusammen.</b> Versuch eine andere Hälfte.";
    }
    l = r = null; markiere();
  };
  links.forEach((k) => k.addEventListener("click", () => { l = l === k ? null : k; markiere(); pruefe(); }));
  rechts.forEach((k) => k.addEventListener("click", () => { r = r === k ? null : k; markiere(); pruefe(); }));
  markiere();
}

/* ---------- Quizfrage ---------- */
export function fragen(el, { f, a, r, w }) {
  el.innerHTML = `<h2>${f}</h2>${a.map((x) => `<button type="button">${x}</button>`).join("")}<p class="aufloesung" aria-live="polite"></p>`;
  const alle = $$(el, "button");
  alle.forEach((k, i) => k.addEventListener("click", () => {
    alle.forEach((x, j) => { x.disabled = true; if (j === r) x.classList.add("richtig"); else if (j === i) x.classList.add("falsch"); });
    $(el, ".aufloesung").innerHTML = `<b>${i === r ? "Stimmt." : "Nicht ganz."}</b> ${w}`;
  }));
}

/* ---------- Sagt bei jeder Grafik, was man damit tun kann ---------- */
const HAND = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11V4.500a1.700 1.700 0 0 1 3.400 0V10l5 1a2.400 2.400 0 0 1 2 2.700l-.7 4.300a4 4 0 0 1-4 3.400h-2.400a4 4 0 0 1-3.300-1.700L5.200 15a1.700 1.700 0 0 1 2.600-2.200L9 14Z"/></svg>';
export function hinweis(f) {
  const da = (s) => f.querySelector(s), was = da(".stimmts") ? "Stimmt das oder nicht?" : da(".regler") ? "Zieh am Regler" : da(".tipp") ? "Tipp ins Bild" : da(".wahl") ? "Tipp auf die Knöpfe" : da(".tu") ? "Drück den Knopf" : "";
  if (!was) return;
  f.insertAdjacentHTML("afterbegin", `<p class="probier">${HAND}${was}</p>`);
  const weg = (e) => { if (e.target.closest("input,button,.tipp")) da(".probier").classList.add("getan"); };
  f.addEventListener("input", weg); f.addEventListener("click", weg);
}

/* ---------- Das Glas: jede gelesene Dosis liegt als Kapsel drin ---------- */
export function glas(themen, faellt = false) {
  // Wenige Kapseln groß, viele kleiner, damit das Glas immer nach etwas aussieht.
  const n = Math.min(themen.length, 60), g = n <= 9 ? 2 : n <= 24 ? 1.45 : 1, jeReihe = n <= 9 ? 3 : n <= 24 ? 4 : 6, breit = 129 / jeReihe, w = wuerfel(41);
  const kapseln = themen.slice(-60).map((t, i) => {
    const r = Math.floor(i / jeReihe), x = 35 + (i % jeReihe + 0.5) * breit + (r % 2 ? 4 : -4), y = 212 - 7 * g - r * 14.5 * g - w() * 3, d = Math.round((w() - 0.5) * (g > 1 ? 70 : 110));
    return `<g class="kapsel${faellt && i === n - 1 ? " faellt" : ""}" data-kat="${t.kat}"><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${d}) scale(${g})"><rect x="-13" y="-6" width="26" height="12" rx="6" class="fp"/><path class="halbe" d="M0 -6H-7a6 6 0 0 0 0 12H0Z"/><rect x="-13" y="-6" width="26" height="12" rx="6" fill="none" class="rand"/></g></g>`;
  });
  return `<svg class="bild glas" viewBox="0 0 200 230" role="img" aria-label="Glas mit ${themen.length} ${themen.length === 1 ? "Kapsel" : "Kapseln"}"><path class="fd" d="M24 62Q24 46 40 42H160Q176 46 176 62V202Q176 220 158 220H42Q24 220 24 202Z"/>${kapseln.join("")}<path fill="none" class="rand" d="M24 62Q24 46 40 42H160Q176 46 176 62V202Q176 220 158 220H42Q24 220 24 202Z"/><rect x="34" y="14" width="132" height="28" rx="5" class="fa rand"/><path class="lp fett zart" d="M40 74V188"/></svg>`;
}
