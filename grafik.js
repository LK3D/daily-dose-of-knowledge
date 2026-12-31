// Kleine Werkzeuge für die Grafiken. Farben kommen immer aus dem Design (CSS-Variablen), nie aus dem Thema.
export const $ = (el, s) => el.querySelector(s);
export const $$ = (el, s) => [...el.querySelectorAll(s)];
export const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const zahl = (n, k = 0) => n.toLocaleString("de-AT", { minimumFractionDigits: k, maximumFractionDigits: k });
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
