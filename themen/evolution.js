import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, pfeil, zahl, T } from "../grafik.js";

// Hell und dunkel sind hier der Inhalt, deshalb feste Farben (in manchen Designs wäre „hell“ sonst schwarz).
const HELL = "#F3EFE4", DUNKEL = "#2C2A35", RINDE = [222, 216, 200], RUSS = [58, 55, 68];
const rinde = (r) => `rgb(${RINDE.map((h, i) => Math.round(h + (RUSS[i] - h) * r)).join(",")})`;
// Falter von oben. nr verändert die Sprenkel, tarn lässt die Umrisse fast verschwinden.
export const falter = (x, y, g, dunkel, nr = 0, tarn = false) => {
  const w = wuerfel(nr * 97 + 31), f = dunkel ? "#8d8a99" : "#5d584b", rand = tarn ? (dunkel ? "#23212B" : "#d3ccba") : dunkel ? "#0d0c12" : "#4a463c";
  const tupfen = Array.from({ length: dunkel ? 3 : 8 }, () => { const a = 8 + w() * 26, b = -17 + w() * 20 + (a > 26 ? -2 : 0); return `<path d="M${a.toFixed(1)} ${b.toFixed(1)}l${(2 + w() * 4).toFixed(1)} ${(w() * 4 - 1).toFixed(1)}M${(-a).toFixed(1)} ${b.toFixed(1)}l${(-2 - w() * 4).toFixed(1)} ${(w() * 4 - 1).toFixed(1)}"/>`; }).join("");
  return `<g transform="translate(${x} ${y}) scale(${g})" stroke-linecap="round" stroke-linejoin="round"><path fill="${dunkel ? DUNKEL : HELL}" stroke="${rand}" stroke-width="1.800" d="M0 -8C-10 -24 -34 -26 -40 -12C-40 4 -20 12 -4 10L0 14L4 10C20 12 40 4 40 -12C34 -26 10 -24 0 -8Z"/><g stroke="${f}" stroke-width="2" fill="none"${dunkel ? ' opacity=".5"' : ""}>${tupfen}</g><path stroke="${dunkel ? "#6c6978" : "#6f6959"}" stroke-width="4" d="M0 -10V11"/></g>`;
};
const maserung = (x, y, b, h, n, nr, f, o = 0.45) => { const w = wuerfel(nr); return `<g stroke="${f}" stroke-width="2" stroke-linecap="round" opacity="${o}">${Array.from({ length: n }, () => { const a = x + 5 + w() * (b - 20), c = y + 4 + w() * (h - 10); return `<path d="M${a.toFixed(1)} ${c.toFixed(1)}l${(4 + w() * 9).toFixed(1)} ${(w() * 5 - 1).toFixed(1)}"/>`; }).join("")}</g>`; };

export const karte = { id: "evolution", kat: "natur", titel: "Was ist Evolution?", kurz: "Evolution", deckel: `<rect x="14" y="14" width="86" height="172" fill="${rinde(1)}"/><rect x="100" y="14" width="86" height="172" fill="${rinde(0)}"/>${maserung(16, 14, 80, 172, 12, 5, "#9b98a6")}${maserung(104, 14, 80, 172, 12, 8, "#6f6959")}<g stroke-linejoin="round" stroke-linecap="round"><path fill="${HELL}" stroke="${HELL}" stroke-width="2" d="M100 78C80 40 34 36 24 66C24 104 60 124 92 120L100 130Z"/><path fill="${DUNKEL}" stroke="${DUNKEL}" stroke-width="2" d="M100 78C120 40 166 36 176 66C176 104 140 124 108 120L100 130Z"/><path fill="none" stroke="#5d584b" stroke-width="5" d="M44 62l10 6M66 58l6 9M46 88l11 1M70 86l9 6M60 106l9 -2"/><path fill="none" stroke="#8d8a99" stroke-width="5" d="M156 62l-10 6M134 58l-6 9M154 88l-11 1M130 86l-9 6M140 106l-9 -2"/><path stroke="${HELL}" stroke-width="16" d="M100 76V126"/><path stroke="${DUNKEL}" stroke-width="9" d="M100 74V128M96 64L84 44M104 64L116 44"/></g><rect x="14" y="14" width="172" height="172" fill="none" class="rand"/>` };

/* ---- Bausteine für Teil 2 und 3 ---- */
// Auge von der Seite: Baum links, Auge rechts. Zwei Lichtbündel, von der Baumspitze (a) und vom Stamm (b).
const AX = 246, AY = 100, AR = 70, QA = [48, 60], QB = [48, 140];
const AUGE = `<path class="fd rand" d="M43 112H53V142H43Z"/><path class="fd rand" d="M48 60Q24 78 24 100Q32 120 48 118Q64 120 72 100Q72 78 48 60Z"/><path id="la" class="fa" opacity=".3"/><path id="lb" class="fb" opacity=".3"/><path id="wand" class="lt sehrfett" style="stroke-linecap:butt"/><path id="fa" class="la sehrfett"/><path id="fb" class="lb sehrfett"/><ellipse id="li" cy="${AY}" class="fp rand"/><circle cx="48" cy="60" r="7" class="fa rand voll"/><circle cx="48" cy="140" r="7" class="fb rand voll"/>`;
// g = halbe Öffnung, f = wie gut die Linse bündelt (0 bis 1), hell = Deckkraft, dick = halbe Dicke der Linse
const auge = (s, g, f, hell, dick = 0) => {
  const ox = AX - Math.sqrt(AR * AR - g * g), P = (w, r = AR) => `${(AX + r * Math.cos(w)).toFixed(1)} ${(AY + r * Math.sin(w)).toFixed(1)}`;
  const treffer = ([px, py], o) => { const dx = ox - px, dy = AY + o - py, ex = ox - AX, L = dx * dx + dy * dy, b = ex * dx + o * dy, c = ex * ex + o * o - AR * AR, k = (-b + Math.sqrt(Math.max(0, b * b - L * c))) / L; return Math.atan2(o + k * dy, ex + k * dx); };
  [["a", QA, 62], ["b", QB, 53]].forEach(([n, q, r]) => {
    const m = treffer(q, 0), w = [-g, g].map((o) => { const t = treffer(q, o); return m + (t - m) * (1 - f); }), [u, v] = [Math.min(...w), Math.max(...w)], e = Math.max(0.05, (v - u) / 2), mi = (u + v) / 2;
    setze($(s, `#l${n}`), { d: `M${q[0]} ${q[1]}L${ox.toFixed(1)} ${AY - g}L${P(w[0], 62)}L${P(w[1], 62)}L${ox.toFixed(1)} ${AY + g}Z`, opacity: (0.32 * hell).toFixed(2) });
    setze($(s, `#f${n}`), { d: `M${P(mi - e, r)}A${r} ${r} 0 0 1 ${P(mi + e, r)}`, opacity: hell.toFixed(2) });
  });
  const o = Math.PI - Math.asin(g / AR);
  setze($(s, "#wand"), { d: `M${P(-o)}A${AR} ${AR} 0 1 1 ${P(o)}` });
  setze($(s, "#li"), { cx: ox.toFixed(1), rx: dick || 0.1, ry: g, opacity: dick ? 1 : 0 });
};

// Vierbeiner von der Seite, der Kopf schaut nach links (dir = 1) oder rechts (dir = -1). y ist der Boden.
const tier = (x, y, { len, bein, dick, hx, hy, kopf, ohr, maehne, k }, dir = 1, g = 1) => {
  const r = -bein - dick, nx = -len / 2 + 9, ny = r + 8, L = Math.hypot(hx - nx, hy - ny), px = (-(hy - ny) / L) * 7, py = ((hx - nx) / L) * 7;
  const ohren = { lang: `M${hx + 2} ${hy - 7}Q${hx + 14} ${hy - 4} ${hx + 10} ${hy + 12}Q${hx + 2} ${hy + 8} ${hx + 2} ${hy - 7}Z`, kurz: `M${hx + 1} ${hy - 5}L${hx + 6} ${hy - 17}L${hx + 11} ${hy - 3}Z`, esel: `M${hx + 1} ${hy - 5}Q${hx + 2} ${hy - 24} ${hx + 9} ${hy - 27}Q${hx + 14} ${hy - 14} ${hx + 9} ${hy - 2}Z` }[ohr];
  const beine = [-len / 2 + 3, -len / 2 + 13, len / 2 - 19, len / 2 - 9].map((a) => `M${a} ${r + dick / 2}H${a + 6}V0H${a}Z`).join("");
  const teile = (kl) => `<path class="${kl}" d="M${len / 2 - 6} ${r + 3}Q${len / 2 + 12} ${r + 2} ${len / 2 + 10} ${r + 24}Q${len / 2 + 6} ${r + 12} ${len / 2 - 6} ${r + 11}Z"/><path class="${kl}" d="${beine}"/><rect class="${kl}" x="${-len / 2}" y="${r}" width="${len}" height="${dick}" rx="${dick / 2}"/><path class="${kl}" d="M${nx + px} ${ny + py}L${hx + px + 4} ${hy + py}L${hx - px + 4} ${hy - py}L${nx - px + 4} ${ny - py + 4}Z"/><ellipse class="${kl}" cx="${hx - 3}" cy="${hy}" rx="${kopf}" ry="8" transform="rotate(-18 ${hx} ${hy})"/>`;
  return `<g transform="translate(${x} ${y}) scale(${dir * g} ${g})">${teile(`${k} rand`)}${teile(k)}${maehne ? `<path class="lt fett" d="M${hx + 9} ${hy - 2}L${nx + 8} ${ny - 4}"/>` : ""}<path class="${k} rand" d="${ohren}"/><circle cx="${hx - 4}" cy="${hy - 2}" r="1.800" class="fl"/></g>`;
};

// Knallkrebs, schaut bei positivem sx nach rechts. streifen und punkte sind die Änderungen in Teil 3.
const krebs = (x, y, sx, sy, streifen = 0, punkte = 0) => `<g transform="translate(${x.toFixed(1)} ${y}) scale(${sx} ${sy})"><path class="lt" d="M-10 10L-14 20M0 11L-2 21M10 10L12 20M24 -6Q36 -20 48 -18M24 -4Q38 -12 50 -8"/><path class="fa rand" d="M-26 2L-42 -8Q-46 2 -42 12Z"/><path class="fa rand" d="M-30 4Q-26 -12 0 -12Q22 -12 28 -2Q28 8 14 11Q-12 15 -30 4Z"/><path class="fa rand" d="M24 4Q32 -4 44 0L52 -4Q56 4 48 10Q36 16 24 8Z"/><path class="lt" d="M52 2L40 4"/><circle cx="21" cy="-5" r="2.500" class="fl"/><path class="lc dick" d="${[-20, -12, -4, 4, 12].slice(0, streifen).map((a) => `M${a} -8V10`).join("")}"/>${[[-18, 0], [-8, -5], [-6, 6], [4, 0], [13, 5]].slice(0, punkte).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3" class="fp"/>`).join("")}</g>`;

// Gesicht von Mensch (0) und Schimpanse (1)
const kopf = (x, y, art) => `<g transform="translate(${x} ${y})">${[
  `<path class="fl" d="M-19 2C-24 -24 -10 -29 2 -28S24 -20 19 2Z"/><path class="fp rand" d="M-15 -8C-6 -10 2 -14 6 -18C10 -12 15 -10 15 -6V4C15 16 6 22 0 22S-15 16 -15 4Z"/><path class="lt" d="M-6 13Q0 17 6 13M0 1L-2 7H2"/><circle cx="-6" cy="0" r="1.800" class="fl"/><circle cx="6" cy="0" r="1.800" class="fl"/>`,
  `<circle cx="-22" cy="-5" r="9" class="fd rand"/><circle cx="22" cy="-5" r="9" class="fd rand"/><circle cy="-4" r="21" class="fl"/><path class="fd rand" d="M0 -12C-16 -18 -17 2 -10 4C-20 10 -14 23 0 23S20 10 10 4C17 2 16 -18 0 -12Z"/><path class="lt" d="M-9 14Q0 19 9 14M-2 6L-3 7M2 6L3 7"/><circle cx="-6" cy="-4" r="2" class="fl"/><circle cx="6" cy="-4" r="2" class="fl"/>`][art]}</g>`;

export default {
  einstieg: "Um 1850 war ein bestimmter Nachtfalter in England fast immer hell. Rund 50 Jahre später waren bei den Fabriken fast alle dunkel. Dabei hat kein einziger Falter seine Farbe gewechselt. Wie geht das?",
  schaetz: { f: "Um 1850 waren dunkle Birkenspanner in England eine Seltenheit. Das sind Nachtfalter. Wie viel Prozent waren um 1900 rund um manche Industriestädte dunkel?", min: 0, max: 100, schritt: 1, r: 98, e: "%", w: "Bis zu 98 Prozent. In rund 50 Jahren wurde aus der Ausnahme fast die Regel. Wie das ging, siehst du in Teil 1." },
  teile: [
    {
      titel: "Wie verändert sich eine Tierart?",
      schritte: [
        {
          h: "Keiner ist genau wie der andere",
          t: ["Schau dir Geschwister an: gleiche Eltern, und trotzdem ist jedes ein bisschen anders. Jedes hat seinen eigenen Bauplan, gemischt aus denen der Eltern. Er steckt in fast jeder Zelle, also in fast jedem winzigen Baustein des Körpers, und heißt <b>Erbgut</b>.",
            "Beim Kopieren des Bauplans passieren außerdem winzige Fehler, rein zufällig. Meist merkt man nichts davon. Manchmal entsteht etwas Neues. So war unter den hellen Birkenspannern, einer Art Nachtfalter, ab und zu ein fast schwarzer."],
          g(el) {
            const s = bild(el, 340, 220, "Zwölf Falter auf heller Rinde, einer ist dunkel", `<rect width="340" height="220" rx="8" fill="${rinde(0.1)}"/>${maserung(0, 0, 340, 220, 70, 21, "#6f6959", 0.25)}${Array.from({ length: 12 }, (_, i) => `<g class="n">${falter(46 + (i % 4) * 83, 44 + Math.floor(i / 4) * 70, 0.88, i === 8, i + 1)}</g>`).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Geschlüpfte Falter", min: 1, max: 12, wert: 4, text: (w) => w }, (w) => {
              $$(s, ".n").forEach((g, i) => setze(g, { opacity: i < w ? 1 : 0 }));
              z.innerHTML = w < 2 ? "Der erste ist da. Schau, ob die nächsten gleich aussehen." : w < 9 ? "Alle hell, aber jeder hat <b>andere Sprenkel</b>." : w === 9 ? "Da ist ein <b>dunkler</b>. Ein zufälliger Fehler im Bauplan." : "Die meisten sind hell, <b>einer ist dunkel</b>. Reiner Zufall.";
            });
            zeile(el, "In Wirklichkeit waren dunkle Falter am Anfang viel seltener.");
          },
        },
        {
          h: "Der Bauplan geht an die Kinder weiter",
          t: ["Der dunkle Falter gibt seinen Bauplan weiter. Darum sind auch viele seiner Kinder dunkel. Das nennt man <b>Vererbung</b>.",
            "Weitergegeben wird aber nur, was im Bauplan steht. Wird ein heller Falter voll Ruß, schaut er dunkel aus. Seine Kinder sind trotzdem hell, denn der Schmutz steht nicht im Erbgut. Genauso bekommt niemand Kinder mit blauen Haaren, nur weil er sich die Haare färbt."],
          g(el) {
            const K = (i) => 32 + i * 55, kinder = [[0, 0, 0, 0, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 0, 0, 0, 0]];
            const s = bild(el, 340, 216, "Zwei Falter oben, ihre sechs Kinder unten", `<rect width="340" height="82" rx="8" fill="${rinde(0.1)}"/>${maserung(0, 0, 340, 82, 26, 21, "#6f6959", 0.25)}<path class="la dick" d="M170 82V106M${K(0)} 128V106H${K(5)}V128${[1, 2, 3, 4].map((k) => `M${K(k)} 106V128`).join("")}"/><rect y="130" width="340" height="86" rx="8" fill="${rinde(0.1)}"/>${maserung(0, 130, 340, 86, 28, 33, "#6f6959", 0.25)}<g id="e"></g><g id="k"></g>`);
            const z = zeile(el), w = wuerfel(77), ruß = `<g fill="${DUNKEL}">${Array.from({ length: 90 }, () => { const a = w() * 34 * (w() < 0.5 ? -1 : 1); return `<circle cx="${(220 + a).toFixed(1)}" cy="${(32 + w() * (20 - Math.abs(a) * 0.3)).toFixed(1)}" r="${(1.5 + w() * 2).toFixed(1)}" opacity=".85"/>`; }).join("")}</g>`;
            wahl(el, ["Beide hell", "1 dunkler", "1 rußiger"], (i) => {
              $(s, "#e").innerHTML = falter(120, 44, 0.95, 0, 2) + falter(220, 44, 0.95, i === 1, 5) + (i === 2 ? ruß : "");
              $(s, "#k").innerHTML = kinder[i].map((d, k) => falter(K(k), 176 + (k % 2 ? 14 : -12), 0.66, d, i * 11 + k + 9)).join("");
              z.innerHTML = ["Zwei helle Eltern, <b>helle Kinder</b>.", "Ein dunkler Elternteil: <b>Viele Kinder sind dunkel.</b>", "Der rechte ist nur schmutzig. Seine Kinder sind <b>trotzdem hell</b>."][i];
            });
            zeile(el, "Beispiel. Wie viele Kinder dunkel werden, ist jedes Mal anders.");
          },
        },
        {
          h: "Wer auffällt, wird gefressen",
          t: ["Tagsüber sitzen die Falter still auf Bäumen. Für die Vögel ist das wie ein Suchbild. Auf heller Rinde sieht man die hellen kaum. Die dunklen fallen auf und werden eher gefressen.",
            "Im 19. Jahrhundert kamen die Fabriken. Ihr Ruß färbte in England viele Bäume schwarz. Plötzlich war es umgekehrt: Die dunklen waren gut versteckt, die hellen fielen auf. Geändert hat sich nur der Baum, nicht die Falter."],
          g(el) {
            let b = 0, weg = new Set(), ziel = [314, 26], x = 314, y = 26, dann = null, links = true;
            const w = wuerfel(17), dunkel = (i) => [0, 1, 1, 0, 1, 0, 0, 1, 0, 1][i], p = Array.from({ length: 10 }, (_, i) => [62 + (i % 3) * 84 + (w() - 0.5) * 20 + (i > 8 ? 84 : 0), 32 + Math.floor(i / 3) * 50 + (w() - 0.5) * 10]);
            p[9] = [58 + 168, 184]; p[2] = [222, 38];
            const s = bild(el, 340, 212, "Falter auf einem Baumstamm, du bist der Vogel", `<g class="zu"></g><rect x="14" y="-4" width="262" height="220" id="r"/><g id="f"></g><path id="rr" class="lt dick" d="M14 -4V216M276 -4V216"/><g id="m">${p.map(() => `<g class="n"></g>`).join("")}</g><g id="v"></g>`);
            const z = zeile(el);
            const zaehl = (d) => [...weg].filter((i) => dunkel(i) === d).length, wort = (n, d) => `${n} ${d ? "dunkle" : "helle"}${n === 1 ? "r" : ""}`;
            const male = () => { setze($(s, "#r"), { fill: rinde(b ? 1 : 0) }); $(s, "#f").innerHTML = maserung(14, 0, 262, 212, 90, 3, b ? "#8d8a99" : "#5d584b", 0.55); $$(s, ".n").forEach((g, i) => { g.innerHTML = `<rect x="${p[i][0] - 34}" y="${p[i][1] - 24}" width="68" height="40" fill="transparent"/>${falter(p[i][0], p[i][1], 0.78, dunkel(i), i + 3, dunkel(i) === b)}`; setze(g, { opacity: weg.has(i) ? 0 : 1, "pointer-events": weg.has(i) ? "none" : "auto" }); }); };
            const text = () => { z.innerHTML = weg.size > 3 ? `Satt. Übrig sind <b>${wort(5 - zaehl(0), 0)} und ${wort(5 - zaehl(1), 1)}</b>. Nur sie bekommen Nachkommen.` : weg.size ? `Erwischt: ${wort(zaehl(0), 0)}, ${wort(zaehl(1), 1)}. Noch ${4 - weg.size}.` : "Du bist der Vogel. Schnapp dir schnell <b>vier Falter</b>."; };
            const mal = (t) => {
              const dx = ziel[0] - x, dy = ziel[1] - y, k = ruhig() ? 1 : 0.16; x += dx * k; y += dy * k; links = !dann && Math.abs(dx) < 4 ? true : Math.abs(dx) > 4 ? dx < 0 : links;
              if (dann && Math.hypot(ziel[0] - x, ziel[1] - y) < 6) { const d = dann; dann = null; d(); }
              const fl = ruhig() ? 0.6 : Math.sin(t * (dann ? 26 : 5)) * (dann ? 1 : 0.35) + 0.3;
              $(s, "#v").innerHTML = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${links ? 1 : -1} 1)"><path class="fa rand" d="M22 -4L40 -12L38 4L20 6Z"/><ellipse cx="8" cy="0" rx="18" ry="11" class="fa rand"/><circle cx="-10" cy="-6" r="9" class="fa rand"/><path class="fc rand" d="M-18 -9L-30 -3L-17 -2Z"/><circle cx="-12" cy="-8" r="2" class="fl"/><path class="fb rand" d="M2 -3C8 ${(-26 * fl).toFixed(1)} 22 ${(-28 * fl).toFixed(1)} 28 ${(-20 * fl).toFixed(1)}C24 -4 14 4 2 -3Z"/></g>`;
            };
            const neu = () => { weg = new Set(); dann = null; ziel = [314, 26]; male(); text(); };
            tippbar(s, ".n", (i) => { if (dann || weg.has(i) || weg.size > 3) return; ziel = [p[i][0] + 16, p[i][1] - 6]; dann = () => { weg.add(i); male(); text(); if (weg.size > 3) ziel = [314, 26]; }; if (ruhig()) { mal(0); mal(0); } });
            lauf(el, mal);
            wahl(el, ["Saubere Luft", "Voller Ruß"], (i) => { b = i; neu(); });
            knopf(el, "Noch einmal", neu);
          },
        },
        {
          h: "Die Gruppe ändert sich, nicht der Falter",
          t: ["Wer gefressen wird, bekommt keine Kinder mehr. Auf rußigen Bäumen bleiben eher die dunklen übrig, und ihre Kinder sind oft auch dunkel. Darum werden es von Generation zu Generation mehr.",
            "Wer besser in seine Umgebung passt, hat also im Schnitt mehr Nachkommen. Das heißt <b>natürliche Auslese</b>. Verändert sich eine Tierart so über viele Generationen, nennt man das <b>Evolution</b>."],
          g(el) {
            // Immer überleben fünf von zehn, und jeder davon hat zwei Nachkommen: [dunkel, hell] vorher und nachher
            const V = [[2, 8], [4, 6], [6, 4], [8, 2]], U = [[2, 3], [3, 2], [4, 1]], folge = [7, 2, 9, 4, 0, 5, 8, 1, 6, 3];
            const s = bild(el, 340, 190, "Zehn Falter auf dunkler Rinde", `<rect width="340" height="190" rx="8" fill="${rinde(0.8)}"/>${maserung(0, 0, 340, 190, 60, 9, "#9b98a6", 0.4)}<g id="f"></g>`);
            const z = zeile(el);
            let g = 0, satt = 0;
            const mal = () => {
              const [d, h] = V[g], [ud, uh] = satt ? U[g] : V[g];
              $(s, "#f").innerHTML = folge.map((p, n) => { const x = 38 + (p % 5) * 66, y = p < 5 ? 52 : 138, dunkel = n < d, da = dunkel ? n < ud : n - d < uh; return da ? falter(x, y, 0.8, dunkel, n + g * 10 + 3) : `<g transform="translate(${x} ${y - 4})" stroke="#b9b5c6" stroke-width="2.500" stroke-linecap="round"><path d="M-7 -7L7 7M7 -7L-7 7"/></g>`; }).join("");
              z.innerHTML = satt ? `Fünf wurden gefressen, meist helle. Übrig: <b>${ud} dunkle, ${uh} helle</b>. Jeder bekommt zwei Junge.` : g === 0 ? `Generation 1: <b>2 dunkle, 8 helle</b>. Jetzt kommen die Vögel.` : g < 3 ? `Generation ${g + 1}: <b>${d} dunkle, ${h} helle</b>.` : "Generation 4: <b>8 dunkle, 2 helle</b>. Und kein Falter hat die Farbe gewechselt.";
            };
            mal();
            knopf(el, "Vögel kommen", (k) => {
              if (satt) { satt = 0; g++; } else if (g === 3) g = 0; else satt = 1;
              k.textContent = satt ? "Junge schlüpfen" : g === 3 ? "Von vorne" : "Vögel kommen"; mal();
            });
            zeile(el, "Stark beschleunigtes Beispiel. In Wirklichkeit dauerte es rund 50 Jahre.");
          },
        },
        {
          h: "Niemand plant das",
          t: ["Es klingt, als hätten die Falter sich angepasst, weil sie wollten. Aber da will niemand etwas. Der Zufall liefert die Unterschiede, und die Umgebung sortiert aus. Ein Ziel gibt es nicht.",
            "Das sieht man daran, wie es weiterging. Die Luft in England wurde sauberer, und die Bäume wurden wieder heller. Nun fielen die dunklen Falter auf. Seither sind die hellen wieder häufiger geworden."],
          g(el) {
            const zeit = [["um 1800", "Saubere Luft, helle Rinde. Fast alle Falter sind <b>hell</b>.", 0, 0, 0], ["um 1850", "Die ersten Fabriken rußen. Dunkle Falter sind noch <b>selten</b>.", 0.45, 1, 1], ["um 1900", "Viel Ruß, schwarze Rinde. Fast alle sind <b>dunkel</b>.", 1, 9, 3], ["um 1950", "Noch immer viel Ruß. Die <b>dunklen</b> überwiegen.", 0.9, 8, 2], ["heute", "Saubere Luft, helle Rinde. Die <b>hellen</b> sind wieder häufiger.", 0.1, 1, 0]];
            const folge = [3, 6, 1, 8, 4, 0, 9, 5, 2, 7];
            const s = bild(el, 340, 214, "Fabriken, ein Baumstamm und zehn Falter im Lauf der Zeit", `<g class="zu"></g><rect width="340" height="214" rx="8" class="fd"/><g id="q"></g><path class="fb rand" d="M-4 184Q90 168 200 186V218H-4Z"/><g id="h"></g><rect id="r" x="194" y="-4" width="150" height="222" class="rand"/><g id="f"></g><g id="m"></g>`);
            const z = zeile(el), schlot = [[36, 74], [84, 92], [130, 80]];
            const haus = `<path class="fp rand" d="M60 176V150H112V176Z"/><path class="fa rand" d="M52 152L86 128L120 152Z"/><rect x="80" y="158" width="12" height="18" class="fl"/>`;
            regler(el, { name: "Zeit", min: 0, max: 4, wert: 0, text: (i) => zeit[i][0] }, (i) => {
              const [, text, russ, d, rauch] = zeit[i], stehen = [0, 1, 3, 3, 3][i];
              setze($(s, "#r"), { fill: rinde(russ) });
              $(s, "#f").innerHTML = maserung(194, 0, 146, 212, 48, 13, russ > 0.5 ? "#8d8a99" : "#6f6959", 0.4);
              $(s, "#h").innerHTML = stehen ? schlot.slice(0, stehen).map(([x, y]) => `<path class="fp rand" d="M${x - 7} ${y}H${x + 7}L${x + 10} 150H${x - 10}Z"/><path class="lt dick" d="M${x - 7} ${y + 8}H${x + 7}"/>`).join("") + `<path class="fa rand" d="M16 180V146L${stehen > 1 ? "44 128V146L72 128V146L100 128V146L128 128V146H156V182" : "44 128V146L72 128V146H76V178"}Z"/>${[30, 58, 86, 114, 138].slice(0, stehen > 1 ? 5 : 2).map((x) => `<rect x="${x - 5}" y="156" width="10" height="12" class="fp rand"/>`).join("")}` : haus;
              $(s, "#q").innerHTML = schlot.slice(0, rauch).map(([x, y]) => `<g fill="#77737f"><circle cx="${x + 2}" cy="${y - 10}" r="9"/><circle cx="${x + 13}" cy="${y - 20}" r="12"/><circle cx="${x + 30}" cy="${y - 27}" r="14"/><circle cx="${x + 50}" cy="${y - 28}" r="12"/></g>`).join("");
              $(s, "#m").innerHTML = folge.map((k, n) => falter(232 + (k % 2) * 72, 28 + Math.floor(k / 2) * 40, 0.66, n < d, k + 4)).join("");
              z.innerHTML = text;
            });
            zeile(el, "Schematisch für eine Gegend mit vielen Fabriken. Die Zahl der Falter ist nur ungefähr.");
          },
        },
      ],
      merk: "Tiere einer Art sind verschieden. Wer besser in die Umgebung passt, hat im Schnitt mehr Nachkommen und gibt seinen Bauplan weiter. So ändert sich nach und nach die ganze Art.",
      frage: { f: "Auf einer Insel werden die Winter kälter. Einige Hasen haben zufällig dichteres Fell. Was wirst du nach vielen Generationen am ehesten sehen?", a: ["Hasen mit dichtem Fell sind häufiger", "Jedem Hasen wächst ein dichteres Fell", "Alles bleibt gleich, Fell ist ja Zufall"], r: 0, w: "Hasen mit dichtem Fell überleben eher und vererben es weiter. Der einzelne Hase bekommt deshalb kein dichteres Fell, nur ihr Anteil wächst." },
    },
    {
      titel: "Wie entsteht etwas so Kompliziertes wie ein Auge?",
      schritte: [
        {
          h: "Aufs Dach kommst du nur über Stufen",
          t: ["Ein Auge hat viele feine Teile. Dass der Zufall das alles auf einmal hinbekommt, ist praktisch ausgeschlossen. Es springt ja auch niemand auf ein Hausdach. Über eine Stiege kommst du aber leicht hinauf.",
            "Nur muss dich jede Stufe tragen. Beim Auge heißt das: Schon jede Zwischenstufe muss ihrem Tier etwas nützen. Nur dann hat es im Schnitt mehr Nachkommen, so wie die gut versteckten Falter in Teil 1. Steigen wir hinauf."],
          g(el) {
            const s = bild(el, 340, 214, "Ein Haus mit einer Stiege davor und ein Mensch", `<path class="lt dick" d="M0 200H340"/><rect x="246" y="70" width="84" height="130" class="fd rand"/><rect x="238" y="62" width="100" height="10" class="fa rand"/><rect x="262" y="92" width="20" height="24" class="fp rand"/><rect x="296" y="92" width="20" height="24" class="fp rand"/><rect x="278" y="150" width="24" height="50" class="fp rand"/><path id="t" class="fc rand"/><g id="p"><circle cy="-31" r="7" class="fp rand"/><path class="fb rand" d="M-7 -23H7V-9H4V0H-4V-9H-7Z"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Zahl der Stufen", min: 1, max: 14, wert: 1, text: (w) => w }, (n) => {
              const H = 138, B = 168, oben = n > 9; let d = "M78 200";
              for (let i = 1; i <= n; i++) d += `V${(200 - (H * i) / n).toFixed(1)}H${(78 + (B * i) / n).toFixed(1)}`;
              setze($(s, "#t"), { d: `${d}V200Z` }); setze($(s, "#p"), { transform: oben ? "translate(288 62)" : "translate(42 200)" });
              z.innerHTML = oben ? "Viele kleine Stufen: <b>Jetzt kommst du hinauf.</b>" : n === 1 ? "Eine einzige Stufe, so hoch wie das Haus. <b>Da kommt niemand hinauf.</b>" : n < 5 ? "Die Stufen sind noch <b>viel zu hoch</b>." : "Schon besser, aber noch <b>zu hoch</b> für deine Beine.";
            });
            zeile(el, "Nur in einem Punkt stimmt der Vergleich nicht: Beim Auge wollte niemand hinauf. Es gab kein Ziel.");
          },
        },
        {
          h: "Stufe 1: hell oder finster",
          t: ["Mach die Augen zu und wisch mit der Hand vor deinem Gesicht hin und her, am besten vor einem hellen Fenster. Du erkennst nichts, aber du merkst den Schatten. So viel schafft schon ein einfacher <b>Lichtfleck</b>: ein paar Zellen, die auf Licht reagieren.",
            "Für ein kleines Tier im Meer ist das viel wert. Wird es plötzlich finster, kommt vielleicht ein Räuber. Wer dann wegzuckt, lebt länger."],
          g(el) {
            const s = bild(el, 340, 200, "Ein Fisch schwimmt über einen Wurm mit Lichtfleck", `<g class="zu"></g><rect width="340" height="200" class="fb zart"/><path id="l" class="fnacht" opacity=".45"/><g id="w"></g><path class="fd rand" d="M-4 162Q80 150 150 158L156 170H184L190 158Q270 150 344 162V204H-4Z"/><g id="f"><path class="fa rand" d="M-44 0Q-20 -24 16 -12L40 -22Q34 0 40 22L16 12Q-20 24 -44 0Z"/><circle cx="-24" cy="-4" r="3.500" class="fl"/><path class="lt" d="M-40 4H-28"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Fisch", min: 0, max: 100, wert: 12, text: () => "" }, (w) => {
              const x = 400 - w * 4.6, nah = Math.abs(x - 170) < 62, h = nah ? 20 : 74;
              setze($(s, "#f"), { transform: `translate(${x} 40)` }); setze($(s, "#l"), { d: `M${x - 44} 46H${x + 40}L${x + 50} 200H${x - 54}Z` });
              $(s, "#w").innerHTML = `<path class="fp rand" d="M159 184V${172 - h}Q159 ${161 - h} 170 ${161 - h}T181 ${172 - h}V184Z"/><path class="lt" d="${[1, 2, 3, 4].filter((k) => k * 15 < h).map((k) => `M159 ${178 - h + k * 13}H181`).join("")}"/><circle cx="170" cy="${171 - h}" r="6" class="fc rand voll"/>`;
              z.innerHTML = nah ? "Schatten auf dem Lichtfleck: Der Wurm <b>zuckt zurück</b>." : x > 170 ? "Es ist hell, der Wurm <b>streckt sich heraus</b>. Schieb den Fisch näher." : "Der Schatten ist vorbei, der Wurm kommt <b>wieder heraus</b>.";
            });
            zeile(el, "Der Punkt oben am Wurm ist der Lichtfleck. Erfundenes Tier, aber es gibt echte, die so reagieren.");
          },
        },
        {
          h: "Stufe 2: Eine Grube zeigt die Richtung",
          t: ["Ein flacher Lichtfleck merkt, dass es hell ist. Woher das Licht kommt, weiß er nicht. Anders ist es, wenn der Fleck in einer Grube liegt. Kommt das Licht von links, wirft der linke Rand einen Schatten hinein. Hell ist dann nur die rechte Wand.",
            "So merkt das Tier, aus welcher Richtung das Licht kommt. Schon eine flache Delle hilft ein wenig, eine tiefe Grube hilft mehr. Manche Plattwürmer haben bis heute solche Augen."],
          g(el) {
            const X = 170, Y = 112, TIEFE = [0, 24, 62];
            const s = bild(el, 340, 196, "Haut mit Lichtzellen, darüber die Sonne", `<g class="zu"></g><path id="h" class="fd rand"/><g id="l"></g><g id="z" class="voll"></g><g id="o"><circle r="15" class="fc rand"/></g>`);
            const z = zeile(el);
            let t = 0, a = -45;
            const mal = () => {
              const D = TIEFE[t], k = D / 62, tan = Math.tan((a * Math.PI) / 180), B = 58;
              setze($(s, "#h"), { d: `M-4 ${Y}H${X - B - 6}${D ? Array.from({ length: 31 }, (_, i) => { const f = ((i - 15) * 6 * Math.PI) / 180; return `L${(X + (B + 6) * Math.sin(f)).toFixed(1)} ${(Y + (D + 9) * Math.cos(f)).toFixed(1)}`; }).join("") : ""}H344V200H-4Z` });
              const zellen = Array.from({ length: 9 }, (_, i) => { const f = ((i - 4) * 18 * Math.PI) / 180, x = (1 - k) * (i - 4) * 13 + k * 52 * Math.sin(f), y = D * Math.cos(f); return [x, y, Math.abs(x + Math.max(0, y - 3) * tan) < B]; });
              $(s, "#z").innerHTML = zellen.map(([x, y, hell]) => `<circle cx="${(X + x).toFixed(1)}" cy="${(Y + y).toFixed(1)}" r="7" class="${hell ? "fc" : "fnacht"} rand"/>`).join("");
              const sx = Math.sin((a * Math.PI) / 180), sy = Math.cos((a * Math.PI) / 180);
              $(s, "#l").innerHTML = [-40, 0, 40].map((x) => pfeil(X + x + 62 * sx, Y - 14 - 62 * sy, X + x + 8 * sx, Y - 14 - 8 * sy, "lc dick", 8)).join(""); setze($(s, "#o"), { transform: `translate(${(X + 92 * sx).toFixed(1)} ${(Y - 8 - 88 * sy).toFixed(1)})` });
              const finster = zellen.filter((c) => !c[2]).length, von = a < 0 ? "links" : "rechts";
              z.innerHTML = Math.abs(a) < 8 ? "Licht von oben: <b>Alle Zellen sind hell.</b>" : !D ? `Licht von ${von}, und trotzdem sind alle gleich hell. Die Richtung bleibt <b>unbekannt</b>.` : finster ? `Licht von ${von}: <b>${von === "links" ? "Links" : "Rechts"} ist es finster.</b> Jetzt ist die Richtung klar.` : t === 1 ? "Die Delle ist so flach, dass noch <b>alles hell</b> ist. Erst bei ganz schrägem Licht hilft sie." : "Noch trifft das Licht alle Zellen. Schieb die Sonne <b>weiter zur Seite</b>.";
            };
            wahl(el, ["Flach", "Delle", "Grube"], (i) => { t = i; mal(); });
            regler(el, { name: "Sonne", min: -60, max: 60, schritt: 5, wert: -45, text: (w) => (Math.abs(w) < 8 ? "oben" : w < 0 ? "links" : "rechts") }, (w) => { a = w; mal(); });
            zeile(el, "Ein Schnitt durch die Haut. Die Kugeln sind Zellen, die auf Licht reagieren.");
          },
        },
        {
          h: "Stufe 3: Ein kleines Loch macht ein Bild",
          t: ["Wird die Öffnung der Grube enger, bleibt am Ende nur ein Loch. Steht ein Baum davor, kommt das Licht der Spitze nur schräg nach unten durch, das vom Stamm nur schräg nach oben. Jedes landet an seinem eigenen Platz.",
            "So entsteht ein Bild. Es steht am Kopf, aber das macht nichts. Der Nautilus, ein Verwandter der Tintenfische, sieht bis heute durch so ein Loch. Der Nachteil: Es kommt wenig Licht hinein."],
          g(el) {
            const s = bild(el, 340, 200, "Ein Baum vor einem Auge mit verstellbarer Öffnung", AUGE);
            const z = zeile(el);
            regler(el, { name: "Loch", min: 0, max: 10, wert: 0, text: (w) => (w < 4 ? "groß" : w < 8 ? "mittel" : "klein") }, (w) => {
              const g = 26 - w * 2.35; auge(s, g, 0, 0.35 + 0.65 * (g / 26));
              z.innerHTML = w < 3 ? "Spitze und Stamm überlappen sich hinten im Auge: <b>alles verschwommen</b>." : w < 8 ? "Die zwei Flecken trennen sich langsam. Das Bild wird <b>schärfer</b>." : "Spitze unten, Stamm oben, sauber getrennt: <b>ein Bild</b>. Aber es ist dunkler.";
            });
            zeile(el, "Ein Schnitt durch das Auge. Gezeichnet ist nur das Licht von zwei Stellen am Baum.");
          },
        },
        {
          h: "Stufe 4: Die Linse macht es hell und scharf",
          t: ["Wächst eine durchsichtige Haut über das Loch, bleibt der Schmutz draußen. Wird sie in der Mitte dicker, bündelt sie das Licht wie eine Lupe. Das ist die <b>Linse</b>. Jetzt darf das Loch groß sein, und das Bild ist trotzdem scharf.",
            "Zwei Forschende in Schweden haben so eine Stiege aus lauter winzigen Schritten durchgerechnet. Ergebnis: Rund 360.000 Generationen genügen. Das wären nur ein paar hunderttausend Jahre, und Augen gibt es seit mehr als 500 Millionen."],
          g(el) {
            const s = bild(el, 340, 200, "Ein Baum vor einem Auge mit Linse", AUGE);
            const z = zeile(el);
            regler(el, { name: "Linse", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "nur dünne Haut" : w < 10 ? "wird dicker" : "fertig") }, (w) => {
              auge(s, 26, w / 10, 1, 2 + w * 0.9);
              z.innerHTML = w === 0 ? "Großes Loch, keine Linse: hell, aber <b>verschwommen</b>." : w < 10 ? "Jede kleine Verdickung macht das Bild <b>ein bisschen schärfer</b>." : "Alles trifft genau zusammen: <b>hell und scharf</b>.";
            });
            zeile(el, "Vereinfacht. Beim Menschen bündelt auch die gewölbte Vorderseite vom Auge, die Hornhaut.");
          },
        },
      ],
      merk: "Ein Auge entsteht nicht mit einem Sprung, sondern über viele kleine Stufen: Lichtfleck, Grube, Loch, Linse. Jede Stufe nützt ihrem Tier schon etwas.",
      frage: { f: "Jemand sagt: „Ein halber Flügel nützt nichts, also kann ein Flügel nicht nach und nach entstanden sein.“ Was würde das widerlegen?", a: ["Dass Vögel unbedingt fliegen wollten", "Dass der Zufall oft ganze Flügel baut", "Dass schon kurze Flügel etwas nützen"], r: 2, w: "Jede Stufe braucht nur irgendeinen Nutzen, es muss nicht gleich Fliegen sein. Ein kurzer Flügel könnte zum Beispiel wärmen oder einen Sprung bremsen." },
    },
    {
      titel: "Wie wird aus einer Art zwei?",
      schritte: [
        {
          h: "Was gehört zu einer Art?",
          t: ["Dackel und Dogge schauen völlig verschieden aus. Trotzdem können sie miteinander Junge bekommen, und die später wieder. Darum gehören beide zu einer <b>Art</b>, dem Hund.",
            "Pferd und Esel schauen viel ähnlicher aus. Auch sie können ein Junges bekommen, das Maultier. Aber Maultiere haben selbst fast nie Nachwuchs. Da geht es nicht weiter. Darum sind Pferd und Esel zwei Arten. Auf das Aussehen kommt es also nicht an."],
          g(el) {
            const s = bild(el, 340, 236, "Zwei Eltern, ihr Junges und die nächste Generation", `<path class="lt" d="M10 96H330"/><path id="v" class="la dick"/><g id="a"></g><g id="k"></g><g id="e"></g>`);
            const z = zeile(el);
            let p = 0, g = 1;
            const HUND = [{ len: 62, bein: 12, dick: 20, hx: -40, hy: -36, kopf: 13, ohr: "lang", k: "fc" }, { len: 58, bein: 40, dick: 24, hx: -42, hy: -76, kopf: 13, ohr: "kurz", k: "fc" }, { len: 52, bein: 22, dick: 20, hx: -36, hy: -48, kopf: 12, ohr: "lang", k: "fc" }, { len: 54, bein: 26, dick: 20, hx: -36, hy: -54, kopf: 12, ohr: "kurz", k: "fc" }], ROSS = [{ len: 62, bein: 36, dick: 24, hx: -46, hy: -78, kopf: 15, ohr: "kurz", maehne: 1, k: "fb" }, { len: 54, bein: 28, dick: 22, hx: -40, hy: -62, kopf: 14, ohr: "esel", k: "fd" }, { len: 56, bein: 30, dick: 21, hx: -42, hy: -64, kopf: 14, ohr: "esel", maehne: 1, k: "fp" }];
            const mal = () => {
              const [A, B, C, D] = p ? ROSS : HUND;
              $(s, "#a").innerHTML = tier(94, 96, A, 1) + tier(246, 96, B, -1) + T(28, 112, p ? "Pferd" : "Dackel", "klein fett") + T(312, 112, p ? "Esel" : "Dogge", "klein ende fett");
              setze($(s, "#v"), { d: g === 1 ? "M170 62V124" : g ? "M170 62V120H112V136" : "" });
              $(s, "#k").innerHTML = g ? `<path class="lt" d="M${g > 1 ? 30 : 110} 212H${g > 1 ? 160 : 230}"/>${tier(g > 1 ? 98 : 176, 212, C, 1)}${T(g > 1 ? 95 : 170, 230, p ? "Maultier" : "Mischling", "klein mitte fett")}` : "";
              $(s, "#e").innerHTML = g < 2 ? "" : p ? `${pfeil(166, 176, 192, 176, "la dick", 9)}<path class="la sehrfett" d="M232 160L268 196M268 160L232 196"/>${T(250, 230, "fast nie Nachwuchs", "klein mitte fett")}` : `<path class="lt" d="M186 212H316"/>${pfeil(166, 176, 192, 176, "la dick", 9)}${tier(254, 212, D, 1, 0.9)}${T(250, 230, "wieder Nachwuchs", "klein mitte fett")}`;
              z.innerHTML = !g ? (p ? "Pferd und Esel: recht <b>ähnlich</b>." : "Dackel und Dogge: sehr <b>verschieden</b>.") : g === 1 ? "Sie können <b>ein Junges</b> bekommen. Und dann?" : p ? "Das Maultier bekommt fast nie Junge: <b>zwei Arten</b>." : "Auch der Mischling bekommt Junge: <b>eine Art</b>.";
            };
            wahl(el, ["Hunde", "Pferd, Esel"], (i) => { p = i; mal(); });
            regler(el, { name: "Generation", min: 0, max: 2, wert: 1, text: (i) => ["Eltern", "Kinder", "Enkel"][i] }, (i) => { g = i; mal(); });
            zeile(el, "Eine Faustregel. Sie passt nicht überall, zum Beispiel nicht bei Bakterien, die sich einfach teilen.");
          },
        },
        {
          h: "Aus Latein wurden zwei Sprachen",
          t: ["Wie werden aus einer Art zwei? Bei Sprachen kennst du so etwas schon. Zur Römerzeit sprach man in Italien und im heutigen Frankreich Latein. Später hatten die Leute weniger miteinander zu tun. In jeder Gegend änderten sich andere Wörter.",
            "Das ging über Jahrhunderte. Niemand hat an einem bestimmten Tag die Sprache gewechselt. Trotzdem wurden daraus Italienisch und Französisch. Merk dir das Rezept: <b>Trennung, kleine Änderungen, viel Zeit</b>."],
          g(el) {
            const W = [["Wasser", "aqua", "acqua", "eau"], ["Pferd", "caballus", "cavallo", "cheval"], ["Nacht", "nox", "notte", "nuit"]];
            const M = (x, k) => `<path class="f${k} rand" d="M${x - 30} 196Q${x - 28} 152 ${x} 152T${x + 30} 196Z"/><circle cx="${x}" cy="134" r="20" class="fp rand"/><circle cx="${x - 6}" cy="132" r="2" class="fl"/><circle cx="${x + 6}" cy="132" r="2" class="fl"/><path class="lt" d="M${x - 6} 141Q${x} 146 ${x + 6} 141"/>`;
            const s = bild(el, 340, 196, "Zwei Menschen links und rechts von Bergen sagen dasselbe Wort", `<path class="fd rand" d="M108 196L146 124L164 152L188 104L234 196Z"/><path class="fp rand" d="M188 104L176 128L184 134L192 128L201 130Z"/>${M(56, "a")}${M(284, "b")}<path class="fp rand" d="M10 36H124Q132 36 132 44V86Q132 94 124 94H76L62 108L62 94H10Q2 94 2 86V44Q2 36 10 36Z"/><path class="fp rand" d="M216 36H330Q338 36 338 44V86Q338 94 330 94H278V108L264 94H216Q208 94 208 86V44Q208 36 216 36Z"/>${T(67, 20, "Italien", "klein mitte fett")}${T(273, 20, "Frankreich", "klein mitte fett")}<text id="l" x="67" y="72" class="gross mitte"></text><text id="r" x="273" y="72" class="gross mitte"></text>`);
            const z = zeile(el);
            let w = 0, heute = 0;
            const mal = () => { $(s, "#l").textContent = W[w][heute ? 2 : 1]; $(s, "#r").textContent = W[w][heute ? 3 : 1]; z.innerHTML = heute ? `<b>${W[w][0]}</b> heißt jetzt auf jeder Seite anders. Beide Wörter kommen von „${W[w][1]}“.` : `<b>${W[w][0]}</b> heißt auf beiden Seiten gleich: „${W[w][1]}“.`; };
            wahl(el, ["Römerzeit", "Heute"], (i) => { heute = i; mal(); });
            wahl(el, W.map((x) => x[0]), (i) => { w = i; mal(); });
          },
        },
        {
          h: "Bei Tieren trennt zum Beispiel neues Land",
          t: ["Bei Tieren wirkt dasselbe Rezept, nur ändert sich statt der Wörter das Erbgut. Ein Beispiel: Wo heute Panama liegt, war früher Meer. Darin lebten kleine <b>Knallkrebse</b>. Der Boden hob sich ganz langsam, bis vor rund 3 Millionen Jahren Land das Meer in zwei Teile schnitt.",
            "Seither schwimmen die einen im Pazifik und die anderen in der Karibik. Sie treffen sich nicht mehr und bekommen keine gemeinsamen Jungen. Die Trennung ist da."],
          g(el) {
            const s = bild(el, 340, 196, "Krebse im Meer, in der Mitte hebt sich Land", `<g class="zu"></g><rect y="56" width="340" height="140" class="fb zart"/><path class="lb dick" d="M0 56H340"/><g id="k"></g><path id="b" class="fd rand"/><g id="g"></g>`);
            const z = zeile(el), K = [[40, 92, 26], [92, 136, -20], [150, 104, 22], [206, 142, -24], [252, 90, 20], [304, 126, -26]].map(([x, y, v]) => ({ x, y, v }));
            let h = 0, vorher = 0;
            const gipfel = () => 176 - h * 14.5, boden = (x) => 176 - (176 - gipfel()) * Math.exp(-(((x - 170) / 48) ** 2));
            const mal = (dt) => {
              K.forEach((k) => {
                const frei = (x) => [-24, 0, 24].every((d) => boden(x + d) > k.y + 15), seite = k.x < 170 ? -1 : 1;
                while (!frei(k.x) && k.x > 24 && k.x < 316) { k.x += seite; k.v = Math.abs(k.v) * seite; }
                const neu = k.x + k.v * dt; if (neu < 24 || neu > 316 || !frei(neu)) k.v = -k.v; else k.x = neu;
              });
              $(s, "#k").innerHTML = K.map((k) => krebs(k.x, k.y, 0.62 * Math.sign(k.v), 0.62)).join("");
            };
            lauf(el, (t) => { mal(t - vorher); vorher = t; });
            regler(el, { name: "Boden", min: 0, max: 10, wert: 2, text: (w) => (w < 5 ? "tief unten" : w < 9 ? "steigt" : "aus dem Wasser") }, (w) => {
              h = w; mal(0);
              setze($(s, "#b"), { d: `M-4 200V176${Array.from({ length: 35 }, (_, i) => `L${i * 10} ${boden(i * 10).toFixed(1)}`).join("")}L344 176V200Z` });
              $(s, "#g").innerHTML = w > 8 ? `${T(170, 130, "Land", "mitte fett")}` : "";
              z.innerHTML = w < 5 ? "Ein Meer: Die Krebse schwimmen <b>hin und her</b>." : w < 9 ? "Es wird seicht. Nur mehr <b>wenige</b> kommen hinüber." : "Land dazwischen: Jede Seite <b>bleibt für sich</b>.";
            });
            zeile(el, "Schematisch. Die echte Hebung dauerte Millionen Jahre.");
          },
        },
        {
          h: "Irgendwann passen sie nicht mehr zusammen",
          t: ["Auf jeder Seite passieren andere zufällige Änderungen, und jede Umgebung sortiert anders aus. Weil nichts mehr gemischt wird, häufen sich die Unterschiede. Einen Tag, an dem aus einer Art zwei werden, gibt es nicht.",
            "Eine Forscherin hat Krebse von beiden Seiten zusammengesetzt. Sie sehen fast gleich aus. Doch statt umeinander zu werben, schnappten sie nacheinander. Aus einer Art sind zwei geworden."],
          g(el) {
            const s = bild(el, 340, 184, "Zwei Krebse, getrennt durch Land, bekommen verschiedene Muster", `<g class="zu"></g><rect y="42" width="340" height="142" class="fb zart"/><path class="lb dick" d="M0 42H340"/><path class="fd rand" d="M112 188Q136 130 148 66Q156 30 170 30T192 66Q204 130 228 188Z"/><g id="l"></g><g id="r"></g><g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit seit der Trennung", min: 0, max: 30, wert: 0, text: (w) => (w ? `${zahl(w / 10, 1)} Mio. Jahre` : "am Anfang") }, (w) => {
              const n = Math.round(w / 6);
              $(s, "#l").innerHTML = krebs(62, 112, 1.25, 1.25, n, 0); $(s, "#r").innerHTML = krebs(278, 112, -1.25, 1.25, 0, n);
              $(s, "#m").innerHTML = w < 8 ? `<path class="fa rand" d="M170 122C150 106 146 96 152 88C158 81 167 84 170 92C173 84 182 81 188 88C194 96 190 106 170 122Z"/>` : w < 24 ? T(170, 116, "?", "riesig mitte") : `<path class="fc rand" d="M176 78L154 108H167L160 132L186 98H173L182 78Z"/>`;
              z.innerHTML = w < 8 ? "Kaum Unterschiede. Sie würden <b>noch zusammenpassen</b>." : w < 24 ? "Immer mehr Unterschiede. Noch eine Art oder schon zwei? <b>Schwer zu sagen.</b>" : "Zu viele Unterschiede. Es sind <b>zwei Arten</b>.";
            });
            zeile(el, "Die Muster stehen für Änderungen im Erbgut, in echt sieht man sie kaum. Auch die Zeitpunkte dazwischen sind nur ein Beispiel.");
          },
        },
        {
          h: "Der Schimpanse ist nicht dein Vorfahre",
          t: ["Auch bei uns war es so. Vor ungefähr 6 bis 8 Millionen Jahren lebten die letzten <b>gemeinsamen Vorfahren</b> von Mensch und Schimpanse. Dann trennten sich die Wege.",
            "Stammen wir also vom Schimpansen ab? Nein. Französisch stammt ja auch nicht vom Italienischen ab, beide kommen vom Latein. Die gemeinsamen Vorfahren waren weder Mensch noch Schimpanse. Und der Schimpanse hat sich seither genauso lang verändert wie wir."],
          g(el) {
            const s = bild(el, 340, 236, "Zwei Linien laufen in der Vergangenheit zusammen", `<path class="lt fett" d="M80 92L170 192V236M260 92L170 192"/>${kopf(80, 36, 0)}${kopf(260, 36, 1)}${T(80, 80, "Mensch", "klein mitte fett")}${T(260, 80, "Schimpanse", "klein mitte fett")}<circle cx="170" cy="192" r="6" class="fl"/>${T(184, 214, "gemeinsame Vorfahren", "klein fett")}<circle id="a" r="11" class="fa rand voll"/><circle id="b" r="11" class="fb rand voll"/>`);
            const z = zeile(el);
            regler(el, { name: "Zeit zurück", min: 0, max: 8, schritt: 0.5, wert: 2, text: (w) => (w ? `${zahl(w, w % 1 ? 1 : 0)} Mio. Jahre` : "heute") }, (w) => {
              const q = Math.min(1, w / 7), y = w <= 7 ? 92 + 100 * q : 192 + (w - 7) * 30;
              setze($(s, "#a"), { cx: 80 + 90 * q, cy: y }); setze($(s, "#b"), { cx: 260 - 90 * q, cy: y, opacity: w < 7 ? 1 : 0 });
              z.innerHTML = w === 0 ? "Heute: <b>zwei Arten</b>. Geh in der Zeit zurück." : w < 7 ? "Zwei getrennte Linien. Beide <b>verändern sich</b>, jede für sich." : "Hier gab es nur <b>eine Linie</b>. Ihre Tiere waren weder Mensch noch Schimpanse.";
            });
            zeile(el, "Vereinfacht, die Trennung ist bei 7 Millionen Jahren gezeichnet. Der Bonobo und ausgestorbene Verwandte fehlen.");
          },
        },
      ],
      paare: [["Art", "Hat gemeinsam Junge, die auch Junge bekommen"], ["Vererbung", "Der Bauplan geht an die Kinder weiter"], ["Natürliche Auslese", "Wer besser passt, hat mehr Nachkommen"], ["Gemeinsame Vorfahren", "Von ihnen stammen beide Arten ab"]],
      merk: "Werden zwei Gruppen einer Art getrennt, ändert sich jede für sich. Nach langer Zeit passen sie nicht mehr zusammen. Auch Mensch und Schimpanse haben gemeinsame Vorfahren.",
      frage: { f: "Ein Sturm weht ein paar Mäuse auf eine Insel. Zehn Jahre später entsteht eine Brücke zum Festland. Was ist am wahrscheinlichsten?", a: ["Es sind zwei Arten, sie waren ja getrennt", "Es ist eine Art, sie mischen sich wieder", "Es sind zwei Arten, die Insel ist ja anders"], r: 1, w: "Trennung allein genügt nicht, es braucht auch viel Zeit. In zehn Jahren häufen sich kaum Unterschiede an, und über die Brücke mischt sich das Erbgut wieder." },
    },
  ],
  quellen: [
    ["Arizona State University: Natural Selection (Birkenspanner)", "https://askabiologist.asu.edu/games-sims/peppered-moths-game/natural-selection.html"],
    ["Oxford University Museum: Peppered Moth", "https://learningzone.oumnh.ox.ac.uk/node/2955601"],
    ["Butterfly Conservation: Peppered Moth", "https://www.butterfly-conservation.org/16462/Peppered-Mothandnaturalselection.html"],
    ["University of Utah: Eye Evolution", "https://learn.genetics.utah.edu/content/senses/eye"],
    ["PBS Evolution: Knallkrebse in Panama", "https://www.pbs.org/wgbh/evolution/library/05/2/l_052_03.html"],
    ["Smithsonian: Introduction to Human Evolution", "https://humanorigins.si.edu/education/introduction-human-evolution"],
  ],
};
