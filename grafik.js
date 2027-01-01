// Kleine Werkzeuge für die Grafiken. Farben kommen immer aus dem Design (CSS-Variablen), nie aus dem Thema.
export const $ = (el, s) => el.querySelector(s);
export const $$ = (el, s) => [...el.querySelectorAll(s)];
export const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const zahl = (n, k = 0) => n.toLocaleString("de-AT", { minimumFractionDigits: k, maximumFractionDigits: k }).replace(/[\u00a0\u202f]/g, ".");
export const grenze = (x, a, b) => Math.min(b, Math.max(a, x));

let laufend = 0;
export function bild(el, b, h, titel, innen) {
  el.insertAdjacentHTML("beforeend", `<svg class="bild" viewBox="0 0 ${b} ${h}" role="img" aria-label="${titel}">${innen}</svg>`);
  return el.lastElementChild;
}
export function zeile(el, text = "") {
  const p = document.createElement("p");
  p.className = "ablesen";
  p.setAttribute("aria-live", "polite");
  p.innerHTML = text;
  el.append(p);
  return p;
}
// Schieberegler: bei(wert) wird gleich einmal und dann bei jeder Bewegung aufgerufen.
export function regler(el, { name, min, max, schritt = 1, wert, text = (w) => w }, bei) {
  const id = `r${++laufend}`, box = document.createElement("div");
  box.className = "regler";
  box.innerHTML = `<label for="${id}">${name}</label><output for="${id}"></output><input id="${id}" type="range" min="${min}" max="${max}" step="${schritt}" value="${wert}">`;
  el.append(box);
  const ein = $(box, "input"), aus = $(box, "output");
  const neu = () => {
    const w = Number(ein.value);
    ein.style.setProperty("--voll", `${((w - min) / (max - min)) * 100}%`);
    aus.textContent = text(w);
    ein.setAttribute("aria-valuetext", aus.textContent);
    bei(w);
  };
  ein.addEventListener("input", neu);
  neu();
  return { setzen(w) { ein.value = w; neu(); }, get wert() { return Number(ein.value); } };
}
// Auswahl nebeneinander, immer genau eine aktiv.
export function wahl(el, namen, bei, start = 0) {
  const box = document.createElement("div");
  box.className = "wahl";
  box.setAttribute("role", "group");
  box.innerHTML = namen.map((n) => `<button type="button">${n}</button>`).join("");
  el.append(box);
  const alle = $$(box, "button");
  const nimm = (i) => { alle.forEach((k, j) => k.setAttribute("aria-pressed", i === j)); bei(i); };
  alle.forEach((k, i) => k.addEventListener("click", () => nimm(i)));
  nimm(start);
  return { nimm };
}
export function knopf(el, text, bei) {
  const k = document.createElement("button");
  k.type = "button";
  k.className = "tu";
  k.textContent = text;
  k.addEventListener("click", () => bei(k));
  el.append(k);
  return k;
}
// Bewegung nur, solange die Grafik zu sehen ist. fn bekommt die Sekunden seit dem Start.
export function lauf(el, fn) {
  let vorher = 0, zeit = 0, id = 0;
  fn(0);
  if (ruhig()) return;
  const schritt = (jetzt) => {
    if (!el.isConnected) { auge.disconnect(); return; }
    zeit += Math.min(0.05, (jetzt - vorher) / 1000);
    vorher = jetzt;
    fn(zeit);
    id = requestAnimationFrame(schritt);
  };
  const auge = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(id);
    if (e.isIntersecting) { vorher = performance.now(); id = requestAnimationFrame(schritt); }
  });
  auge.observe(el);
}
export const kurve = (fn, von, bis, n = 60) => Array.from({ length: n + 1 }, (_, i) => {
  const x = von + ((bis - von) * i) / n;
  return `${i ? "L" : "M"}${x.toFixed(1)} ${fn(x).toFixed(1)}`;
}).join("");
export const setze = (e, werte) => { for (const k in werte) e.setAttribute(k, werte[k]); };
export const T = (x, y, text, klasse = "") => `<text x="${x}" y="${y}" class="${klasse}">${text}</text>`;
// Antippbare Teile im Bild, auch mit der Tastatur bedienbar. bei(i) wird mit der Nummer aufgerufen.
export function tippbar(s, sel, bei) {
  $$(s, sel).forEach((g, i) => {
    g.classList.add("tipp");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.addEventListener("click", () => bei(i));
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bei(i); } });
  });
}
// Zeitleiste mit Schieber: p = [[Jahr, Text], ...]
export function zeitleiste(el, titel, name, p) {
  const n = p.length, x = (i) => 28 + (i * 284) / (n - 1);
  const s = bild(el, 340, 84, titel, `<path class="lt" d="M10 42H330"/>${p.map((_, i) => `<circle cx="${x(i)}" cy="42" r="9" class="fd rand punkt"/>`).join("")}<path id="z" class="fa" d="M-9 -26H9L0 -13Z"/>${T(10, 76, p[0][0], "klein")}${T(330, 76, p[n - 1][0], "klein ende")}`);
  const z = zeile(el);
  return regler(el, { name, min: 0, max: n - 1, wert: 0, text: (i) => p[i][0] }, (i) => {
    $$(s, ".punkt").forEach((c, j) => setze(c, { class: `${j <= i ? "fa" : "fd"} rand punkt` }));
    setze($(s, "#z"), { transform: `translate(${x(i)} 42)` });
    z.innerHTML = `<b>${p[i][0]}:</b> ${p[i][1]}`;
  });
}
export const wuerfel = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
export const pfeil = (x1, y1, x2, y2, k = "lt dick", g = 8) => { const w = Math.atan2(y2 - y1, x2 - x1), p = (a) => `${(x2 - g * Math.cos(w + a)).toFixed(1)} ${(y2 - g * Math.sin(w + a)).toFixed(1)}`; return `<path class="${k}" d="M${x1} ${y1}L${x2} ${y2}M${p(0.55)}L${x2} ${y2}L${p(-0.55)}"/>`; };
// Balken zum Antippen: werte = [[Name, Zahl, "Anzeige", "Text zum Balken"], ...]
export function vergleich(el, titel, werte, start = 0) {
  const max = Math.max(...werte.map((w) => w[1]));
  const s = bild(el, 340, werte.length * 46 + 2, titel, werte.map(([n, w, a], i) => { const y = i * 46, b = Math.max(3, (232 * w) / max); return `<g class="w" aria-label="${n}: ${a}"><rect x="0" y="${y}" width="340" height="44" fill="none" pointer-events="all"/>${T(0, y + 13, n, "klein fett")}<rect x="1" y="${y + 20}" width="${b.toFixed(1)}" height="20" rx="4" class="fd rand"/>${T(b + 10, y + 35, a, "klein")}</g>`; }).join(""));
  const z = zeile(el), nimm = (i) => { $$(s, ".w").forEach((g, j) => setze(g.children[2], { class: `${i === j ? "fa" : "fd"} rand` })); z.innerHTML = `<b>${werte[i][0]}:</b> ${werte[i][3]}`; };
  tippbar(s, ".w", nimm);
  nimm(start);
}
// Kleines Spiel „Stimmt’s?“: saetze = [["Aussage", true oder false, "Warum"], ...]
export function stimmts(el, saetze) {
  let i = 0, richtig = 0;
  const box = document.createElement("div");
  box.className = "stimmts";
  el.append(box);
  const zeig = () => {
    if (i === saetze.length) { box.innerHTML = `<p class="satz">${richtig} von ${i} richtig</p><p class="ablesen">${richtig === i ? "Perfekt, das sitzt." : "Schau gern noch einmal durch."}</p><button type="button" class="tu">Noch einmal</button>`; $(box, ".tu").onclick = () => { i = richtig = 0; zeig(); }; return; }
    const [satz, wahr, warum] = saetze[i];
    box.innerHTML = `<p class="zaehler">${i + 1} von ${saetze.length}</p><p class="satz">${satz}</p><div class="wahl"><button type="button">Stimmt</button><button type="button">Stimmt nicht</button></div><p class="ablesen" aria-live="polite"></p>`;
    $$(box, ".wahl button").forEach((k, j) => k.addEventListener("click", () => {
      const gut = (j === 0) === wahr;
      if (gut) richtig++;
      $$(box, ".wahl button").forEach((x, m) => { x.disabled = true; x.setAttribute("aria-pressed", (m === 0) === wahr); });
      $(box, ".ablesen").innerHTML = `<b>${gut ? "Richtig." : "Leider nein."}</b> ${warum}`;
      box.insertAdjacentHTML("beforeend", `<button type="button" class="tu">${i + 1 < saetze.length ? "Weiter" : "Ergebnis"}</button>`);
      $(box, ".tu").onclick = () => { i++; zeig(); };
    }));
  };
  zeig();
}
