import { $, $$, bild, zeile, regler, knopf, wahl, lauf, setze, tippbar, wuerfel, grenze, T } from "../grafik.js";

// Echte Farben, weil sie hier der Inhalt sind: Kakao ist braun, Kakaobutter gelblich, Zucker weiß.
const ROH = "#B08497", BRAUN = "#8A5632", DUNKEL = "#5A3019", FETT = "#F7D774", WEISS = "#FFFFFF", MILCH = "#BFD9F2";
const misch = (a, b, q) => { const z = (f, i) => parseInt(f.slice(1 + i * 2, 3 + i * 2), 16), k = grenze(q, 0, 1); return `#${[0, 1, 2].map((i) => Math.round(z(a, i) + (z(b, i) - z(a, i)) * k).toString(16).padStart(2, "0")).join("")}`; };
export const karte = {
  id: "schokolade", kat: "gemacht", titel: "Wie wird Schokolade gemacht?", kurz: "Schokolade",
  deckel: `<g transform="rotate(12 100 100)">${[0, 1, 2].flatMap((x) => [0, 1, 2].map((y) => (x === 2 && y === 0 ? "" : `<path class="fa rand" d="M${40 + x * 42} ${22 + y * 38}h40v36h-40Z"/><path class="lt dick" d="M${49 + x * 42} ${48 + y * 38}V${31 + y * 38}H${71 + x * 42}"/>`))).join("")}<path class="fc rand" d="M34 108L48 98L62 110L76 98L90 110L104 98L118 110L132 98L146 110L160 98L170 108V186H34Z"/><path class="fb rand" d="M34 128H170V166H34Z"/><path class="lp fett" d="M56 147H148"/></g><g transform="translate(160 30) rotate(34)"><path class="fa rand" d="M-20 -18H20V18H-20Z"/><path class="lt dick" d="M-11 9V-9H11"/></g>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const bohne = (x, y, w, farbe) => `<g transform="translate(${x} ${y}) rotate(${w})"><ellipse rx="17" ry="11" fill="${farbe}" class="rand"/><path class="lt" d="M-10 0Q0 5 10 0"/></g>`;
const korn = (x, y, g, farbe, w = 0) => `<rect x="${(-g / 2).toFixed(1)}" y="${(-g / 2).toFixed(1)}" width="${g.toFixed(1)}" height="${g.toFixed(1)}" fill="${farbe}" class="rand" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})"/>`;
const tropfen = (x, y, farbe, g = 1) => `<path fill="${farbe}" class="rand voll" transform="translate(${x} ${y}) scale(${g})" d="M0 -9Q7 1 5 5A6 6 0 0 1 -5 5Q-7 1 0 -9Z"/>`;
// Stück Tafel mit Rippen; glanz von 0 bis 1
const tafel = (x, y, sp, zl, farbe, glanz = 1, g = 30) => Array.from({ length: sp * zl }, (_, i) => { const a = x + (i % sp) * g, b = y + Math.floor(i / sp) * g; return `<rect x="${a}" y="${b}" width="${g - 1}" height="${g - 1}" rx="3" fill="${farbe}" class="rand"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="${(glanz * 0.85).toFixed(2)}" d="M${a + 7} ${b + g - 10}V${b + 7}H${a + g - 11}"/>`; }).join("");
// Ein Stapel Fett-Teilchen: n Striche, sauber oder schief
const stapel = (x, y, n, schief, b = 30, d = 7) => Array.from({ length: n }, (_, i) => `<rect x="${x - b / 2}" y="${y + (i - (n - 1) / 2) * d - 2.5}" width="${b}" height="5" rx="2.5" fill="${FETT}" class="rand" transform="rotate(${[1, -0.8, 0.5, -1, 0.7][i % 5] * schief} ${x} ${y + (i - (n - 1) / 2) * d})"/>`).join("");
const sessel = `<path class="lt fett" d="M-16 -34L-12 0H14M-12 0L-17 26M14 0L19 26"/><path class="la sehrfett" d="M-15 -30L-13 -12M-11 0H13"/>`;

export default {
  einstieg: "Eine frische Kakaobohne schmeckt bitter und kein bisschen nach Schokolade. Wie wird daraus etwas, das duftet, auf der Zunge zergeht und knackt?",
  schaetz: { f: "Wie viel von einer getrockneten Kakaobohne ist Fett?", min: 0, max: 100, schritt: 5, r: 50, e: "Prozent", w: "Rund die Hälfte. Warum das für die Schokolade so wichtig ist, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Woher kommt der Geschmack?",
      schritte: [
        {
          h: "Die frische Bohne schmeckt nur bitter",
          t: ["Kakao wächst in den Tropen, in Früchten so groß wie eine kleine Melone. Innen sitzen meist 40 bis 50 Samen in weißem, süßem Fruchtfleisch. Diese Samen heißen <b>Kakaobohnen</b>.",
            "Beißt du hinein, verziehst du das Gesicht. Nichts daran erinnert an Schokolade. Der Geschmack ist also nicht von Anfang an da. Er muss erst gemacht werden, ein bisschen wie beim Brot: Auch Mehl schmeckt noch nicht nach Brot."],
          g(el) {
            const X = [52, 86, 120, 154, 188];
            const s = bild(el, 340, 172, "Aufgeschnittene Kakaofrucht, daneben ein Gesicht", `<g class="q"><path fill="#E39A35" class="rand" d="M6 86C30 10 180 2 234 86C180 170 30 162 6 86Z"/></g><g class="q"><path fill="#FFF9EC" class="rand" d="M24 86C46 30 168 24 214 86C168 148 46 142 24 86Z"/></g><g class="q">${X.map((x, i) => bohne(x, 68 + Math.abs(2 - i) * 2, -12 + i * 5, ROH) + bohne(x, 104 - Math.abs(2 - i) * 2, 10 - i * 4, ROH)).join("")}</g>
              <circle cx="292" cy="86" r="38" class="fb rand"/><circle cx="279" cy="76" r="4" class="fl"/><circle cx="305" cy="76" r="4" class="fl"/><path id="m" class="lt fett"/>`);
            const z = zeile(el), M = ["M278 102H306", "M274 98Q292 118 310 98", "M274 108Q280 96 286 106T298 106T310 102"], txt = ["<b>Schale:</b> dick und hart, die isst man nicht.", "<b>Fruchtfleisch:</b> süß und saftig. Aber nicht nach Schokolade.", "<b>Bohne:</b> bitter. Aus ihr wird trotzdem einmal Schokolade."];
            const nimm = (i) => { $$(s, ".q").forEach((g, j) => [...g.querySelectorAll("path:first-child,ellipse")].forEach((p) => { p.style.strokeWidth = i === j ? "4px" : ""; })); setze($(s, "#m"), { d: M[i] }); z.innerHTML = txt[i]; };
            tippbar(s, ".q", nimm); nimm(2);
            zeile(el, "Tipp auf Schale, Fruchtfleisch oder Bohne und koste.");
          },
        },
        {
          h: "Zuerst kommt ein Haufen, der warm wird",
          t: ["Brotteig muss eine Zeit lang gehen. Dabei fressen winzige Lebewesen, die Hefen, den Zucker im Teig. Beim Kakao passiert etwas Ähnliches. Man häuft die Bohnen samt Fruchtfleisch auf, oft in einer Kiste, und deckt sie mit Blättern zu.",
            "Die Hefen stürzen sich auf das süße Fruchtfleisch. Es wird flüssig und rinnt davon. Dabei wird der Haufen von selbst warm. Dieser Vorgang heißt <b>Gären</b> und dauert mehrere Tage."],
          g(el) {
            const P = []; [7, 6, 7, 6].forEach((n, r) => { for (let i = 0; i < n; i++) P.push([170 + (i - (n - 1) / 2) * 35, 134 - r * 22, ((i * 47 + r * 31) % 60) - 30]); });
            const blatt = (x, y, w) => `<path fill="#6FA64F" class="rand" transform="translate(${x} ${y}) rotate(${w})" d="M-62 0Q0 -24 62 0Q0 18 -62 0Z"/>`;
            const s = bild(el, 340, 200, "Kiste mit Kakaobohnen unter Blättern", `<path class="fd" d="M38 42H302V152H38Z"/><g id="w"></g><g id="b"></g><path class="lt fett" d="M38 42V152H302V42"/>${blatt(104, 42, -4)}${blatt(236, 42, 4)}${blatt(170, 36, 0)}<g id="t"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 6, wert: 0, text: (w) => (w ? `Tag ${w}` : "frisch") }, (w) => {
              const q = w / 6, h = 1 - q;
              $(s, "#b").innerHTML = P.map(([x, y, a], i) => `${h > 0.05 ? `<ellipse cx="${x}" cy="${y}" rx="${17 + 4 * h}" ry="${11 + 4 * h}" transform="rotate(${a} ${x} ${y})" fill="#FFF9EC" class="rand"/>` : ""}<g transform="translate(${x} ${y}) rotate(${a}) scale(${0.72 + q * 0.28})"><ellipse rx="17" ry="11" fill="${misch(ROH, BRAUN, q)}" class="rand"/><path class="lt" d="M-10 0Q0 5 10 0"/></g>`).join("");
              $(s, "#t").innerHTML = (w > 0 && w < 6 ? [90, 170, 250, 130, 210] : []).slice(0, [0, 3, 5, 5, 3, 1, 0][w]).map((x, i) => tropfen(x, 172 + (i % 2) * 12, "#FFF9EC")).join("");
              $(s, "#w").innerHTML = w > 1 ? [14, 326].map((x) => [60, 100, 140].slice(0, Math.ceil(w / 2)).map((y) => `<path class="la fett" d="M${x - 6} ${y + 12}q6 -6 0 -12t0 -12M${x + 6} ${y + 12}q6 -6 0 -12t0 -12"/>`).join("")).join("") : "";
              z.innerHTML = w === 0 ? "Frisch: Jede Bohne steckt in <b>weißem Fruchtfleisch</b>." : w < 3 ? "Die Hefen fressen, das Fruchtfleisch <b>rinnt unten hinaus</b>." : w < 6 ? "Der Haufen ist <b>warm</b>, die Bohnen werden dunkler." : "Das Fruchtfleisch ist weg, die Bohnen sind <b>braun</b>.";
            });
            zeile(el, "Die Wellen an den Seiten zeigen die Wärme. Manche Haufen brauchen nur zwei Tage, andere zehn.");
          },
        },
        {
          h: "In der Bohne entstehen Bausteine",
          t: ["Beim Gären bildet sich auch Säure, wie im Essig. Säure und Wärme dringen in die Bohne ein und zerstören die Wände zwischen ihren winzigen Kammern. Jetzt mischt sich, was vorher getrennt war.",
            "Lange Ketten aus Eiweiß zerfallen dabei in kurze Stücke, auch der Zucker wird kleiner. Diese Stücke sind die <b>Bausteine</b> für den Geschmack. Nach Schokolade schmeckt die Bohne noch immer nicht. Aber nun ist alles da, was man dafür braucht."],
          g(el) {
            const r = wuerfel(12), ziel = Array.from({ length: 28 }, (_, i) => { const a = i * 2.39996, d = Math.sqrt((i + 0.6) / 28); return [170 + 128 * d * Math.cos(a), 88 + 58 * d * Math.sin(a), r() * 90]; });
            const K = [[74, 88], [202, 56], [138, 120], [266, 88]], Z = [[138, 56], [202, 120]];
            const A = K.flatMap(([x, y], k) => [0, 1, 2, 3, 4].map((i) => [x + (i - 2) * 11, y + (i % 2 ? -6 : 6), k])), B = Z.flatMap(([x, y]) => [0, 1, 2, 3].map((i) => [x + (i < 2 ? -13 : 13) + (i % 2 ? 6 : -6), y + (i < 2 ? -5 : 5)]));
            const s = bild(el, 340, 176, "Blick in eine Kakaobohne", `<ellipse cx="170" cy="88" rx="160" ry="82" fill="#D9B89C" class="rand"/><path id="w" class="lt fett" d="M106 24V152M170 7V169M234 24V152M106 88H234"/><path id="k" class="lt dick"/><path id="v" class="lt dick"/><g id="e" class="voll">${A.map(() => `<circle r="6.5" class="fa rand"/>`).join("")}</g><g id="z" class="voll">${B.map(() => `<rect x="-6" y="-6" width="12" height="12" class="fc rand"/>`).join("")}</g>`);
            const z = zeile(el);
            regler(el, { name: "Gären", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "noch nicht" : w < 10 ? "läuft" : "fertig") }, (w) => {
              const q = w / 10, p = grenze((w - 3) / 7, 0, 1), m = (a, b) => a + (b - a) * p;
              const a = A.map(([x, y], i) => [m(x, ziel[(i * 11) % 28][0]), m(y, ziel[(i * 11) % 28][1])]), b = B.map(([x, y], i) => [m(x, ziel[((i + 20) * 11) % 28][0]), m(y, ziel[((i + 20) * 11) % 28][1])]);
              setze($(s, "#w"), { opacity: Math.max(0, 1 - q * 2).toFixed(2), "stroke-dasharray": w ? `${Math.max(3, 26 - w * 5)} ${w * 4}` : "none" });
              $$(s, "#e circle").forEach((c, i) => setze(c, { cx: a[i][0].toFixed(1), cy: a[i][1].toFixed(1) })); $$(s, "#z rect").forEach((c, i) => setze(c, { transform: `translate(${b[i][0].toFixed(1)} ${b[i][1].toFixed(1)}) rotate(${(p * ziel[i][2]).toFixed(0)})` }));
              setze($(s, "#k"), { d: w > 3 ? "" : A.map(([x, y], i) => `${i % 5 ? "L" : "M"}${x} ${y}`).join("") }); setze($(s, "#v"), { d: w > 3 ? "" : B.map(([x, y], i) => `${i % 2 ? "L" : "M"}${x} ${y}`).join("") });
              z.innerHTML = w === 0 ? "Kugeln sind Eiweiß, Würfel sind Zucker. <b>Alles ist getrennt.</b>" : w < 4 ? "Säure und Wärme lösen die <b>Wände</b> auf." : w < 10 ? "Die Ketten <b>zerfallen</b>, die Stücke mischen sich." : "Lauter kleine <b>Bausteine</b>, gut gemischt.";
            });
            zeile(el, "Stark vereinfacht. In echt sind es viel mehr Kammern und Stoffe.");
          },
        },
        {
          h: "In der Sonne wird sie haltbar",
          t: ["Nach dem Gären sind die Bohnen nass. Nasses schimmelt, das kennst du vom Brot im Plastiksackerl. Also breitet man sie in der Sonne aus, bis sie trocken sind. Das dauert ungefähr eine Woche.",
            "Ein Teil der Säure verschwindet dabei, das macht sie milder. Vor allem aber sollen die Bausteine heil bleiben, bis die Bohnen in der Schokoladenfabrik ankommen. Die liegt meist weit weg, oft auf einem anderen Kontinent."],
          g(el) {
            const P = Array.from({ length: 12 }, (_, i) => [62 + (i % 6) * 43, 116 + Math.floor(i / 6) * 28, ((i * 53) % 50) - 25]);
            const s = bild(el, 340, 196, "Bohnen trocknen auf einem Tisch in der Sonne", `<circle cx="296" cy="36" r="20" fill="#FFC531" class="rand"/><path fill="none" stroke="#FFC531" stroke-width="5" stroke-linecap="round" d="${Array.from({ length: 10 }, (_, i) => { const w = i * 0.6283; return `M${(296 + 27 * Math.cos(w)).toFixed(1)} ${(36 + 27 * Math.sin(w)).toFixed(1)}L${(296 + 34 * Math.cos(w)).toFixed(1)} ${(36 + 34 * Math.sin(w)).toFixed(1)}`; }).join("")}"/><g id="o"></g>`);
            const z = zeile(el); let tag = 1, zu = false, kn;
            const mal = () => {
              const nass = Math.max(0, 1 - tag / 6), f = misch(BRAUN, "#7A4526", tag / 7);
              $(s, "#o").innerHTML = zu ? `<path fill="#D8B77C" class="rand" d="M110 66Q170 84 230 66Q262 130 236 186H104Q78 130 110 66Z"/><path class="fd rand" d="M110 66Q170 46 230 66Q170 84 110 66Z"/>${[[140, 112], [176, 104], [206, 124], [132, 150], [168, 142], [204, 160]].map(([x, y], i) => bohne(x, y, i * 31 - 60, f) + (tag < 6 ? [[-9, -5], [6, -2], [-1, 5]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="5" fill="#9CCB86" class="rand voll"/>`).join("") : "")).join("")}`
                : `<path class="fd rand" d="M44 92H296L322 166H18Z"/>${P.map(([x, y, a]) => bohne(x, y, a, f)).join("")}${P.slice(0, Math.round(nass * 12)).map(([x, y]) => tropfen(x + 10, y - 12, "#7CC4F2", 0.95)).join("")}<path class="lt fett" d="M40 168V190M300 168V190"/>`;
              z.innerHTML = zu ? (tag < 6 ? "<b>Zu früh.</b> Im Sack waren sie noch nass und schimmeln." : "<b>Trocken genug.</b> So überstehen sie die Reise.") : tag < 3 ? "Die Bohnen sind noch <b>nass</b>." : tag < 6 ? "Schon besser, aber innen noch <b>feucht</b>." : "<b>Trocken.</b> Jetzt dürfen sie in den Sack.";
              if (kn) kn.textContent = zu ? "Wieder ausbreiten" : "In den Sack packen";
            };
            regler(el, { name: "Sonne", min: 0, max: 7, wert: 1, text: (w) => `${w} ${w === 1 ? "Tag" : "Tage"}` }, (w) => { tag = w; zu = false; mal(); });
            kn = knopf(el, "In den Sack packen", () => { zu = !zu; mal(); });
            zeile(el, "Beispiel. Wie lange es wirklich dauert, hängt vom Wetter ab.");
          },
        },
        {
          h: "Im Ofen wird daraus Schokogeschmack",
          t: ["Warum schmeckt Toast anders als weißes Brot? Weil sich Eiweißstücke und Zucker in der Hitze verbinden. Dabei entstehen braune Farbe und viele neue Geschmacksstoffe.",
            "Genau das macht man mit den Kakaobohnen. Man erhitzt sie trocken auf bis zu 150 Grad, das heißt <b>Rösten</b>. Jetzt verbinden sich die Bausteine aus dem Gären, und zum ersten Mal riecht es nach Schokolade. Ohne Gären hätte das Rösten zu wenig Bausteine. Man braucht beides, in dieser Reihenfolge."],
          g(el) {
            const s = bild(el, 340, 186, "Toast und Kakaobohne werden gleichzeitig geröstet", `<g id="d"></g><path id="t" class="rand" d="M40 92C18 84 24 50 58 52H118C152 50 158 84 136 92V156Q136 162 130 162H46Q40 162 40 156Z"/><path id="t2" d="M54 92C40 84 42 66 62 66H114C134 66 136 84 122 92V148H54Z"/><ellipse id="b" cx="250" cy="110" rx="66" ry="44" class="rand"/><path class="lt dick" d="M210 108Q250 128 290 108"/>${T(88, 182, "Toast", "klein mitte fett")}${T(250, 182, "Kakaobohne", "klein mitte fett")}`);
            const z = zeile(el); let duft = 0, stark = 0;
            const wolke = (t) => { $(s, "#d").innerHTML = duft ? [62, 88, 114, 222, 250, 278].map((x, i) => `<path class="${duft > 1 ? "lt" : "la"} fett" opacity="${(0.35 + 0.65 * stark).toFixed(2)}" d="M${x} 42q${(7 * Math.cos(t * 2 + i)).toFixed(1)} -9 0 -18t0 -16"/>`).join("") : ""; };
            regler(el, { name: "Hitze", min: 20, max: 200, schritt: 10, wert: 20, text: (w) => `${w} °C` }, (w) => {
              const q = grenze((w - 90) / 60, 0, 1), v = grenze((w - 150) / 50, 0, 1);
              setze($(s, "#t"), { fill: misch(misch("#D9A25F", "#A8672E", q), "#2B1A12", v) }); setze($(s, "#t2"), { fill: misch(misch("#FBEBCB", "#D0924B", q), "#3A2418", v) }); setze($(s, "#b"), { fill: misch(misch(BRAUN, DUNKEL, q), "#1E120C", v) });
              duft = w < 100 ? 0 : w <= 150 ? 1 : 2; stark = duft === 1 ? (w - 90) / 60 : 1; wolke(0);
              z.innerHTML = w < 100 ? "Noch zu kühl. <b>Kein Duft.</b>" : w <= 150 ? "Es bräunt und duftet. Die Bohne riecht nach <b>Schokolade</b>." : "Zu heiß: Beide <b>verbrennen</b> nach und nach und werden bitter.";
            });
            lauf(el, wolke);
            zeile(el, "Ungefähre Werte. Jede Bohnensorte braucht ihre eigene Temperatur und Zeit.");
          },
        },
      ],
      merk: "Der Schokogeschmack steckt nicht fertig in der Bohne. Beim Gären entstehen die Bausteine, beim Rösten verbinden sie sich zum Geschmack.",
      frage: { f: "Jemand röstet Kakaobohnen, die nie gegoren haben. Was kommt heraus?", a: ["Normaler Schokogeschmack, nur etwas heller", "Braune Bohnen mit kaum Schokogeschmack", "Nichts, denn sie werden gar nicht braun"], r: 1, w: "Die Hitze bräunt auch solche Bohnen ein wenig. Aber es fehlen die vielen kleinen Bausteine, die erst beim Gären entstehen." },
    },
    {
      titel: "Wie wird aus Bohnen eine Creme?",
      schritte: [
        {
          h: "Mahlen macht aus Bohnen einen Brei",
          t: ["Nach Teil 1 haben wir geröstete Bohnen. Schält und mahlt man sie, müsste eigentlich Pulver herauskommen, wie bei Getreide. Es wird aber ein zäher, flüssiger Brei. Das kennst du von Erdnüssen: Lang genug gemixt, werden sie zu Erdnussbutter, ganz ohne Wasser.",
            "Der Grund ist derselbe. In beiden steckt viel Fett. Beim Mahlen wird es frei, und durch die Reibung schmilzt es. Die Kakaobohne besteht rund zur Hälfte aus Fett. Es heißt <b>Kakaobutter</b>."],
          g(el) {
            const r = wuerfel(5), P = Array.from({ length: 150 }, () => [r(), r(), r() * 90]);
            const s = bild(el, 340, 196, "Glas mit Kakaobohnen, die gemahlen werden", `<clipPath id="schoko-glas"><path d="M92 16H248V168Q248 180 236 180H104Q92 180 92 168Z"/></clipPath><path class="fgp" d="M92 16H248V168Q248 180 236 180H104Q92 180 92 168Z"/><g clip-path="url(#schoko-glas)"><rect id="f" x="90" width="160" height="200"/><g id="k" class="duenn"></g></g><path class="lt fett" d="M92 14V168Q92 180 104 180H236Q248 180 248 168V14"/><g transform="translate(170 172)"><path id="m" class="lt fett" d="M-46 -6Q-20 4 0 0T46 -6"/></g>`);
            const z = zeile(el); let w = 0;
            lauf(el, (t) => setze($(s, "#m"), { transform: `scale(${w ? Math.cos(t * 16).toFixed(2) : 1} 1)` }));
            regler(el, { name: "Mahlen", min: 0, max: 10, wert: 0, text: (v) => (v === 0 ? "ganze Bohnen" : v < 4 ? "Brösel" : v < 8 ? "feuchte Brösel" : "Brei") }, (v) => {
              w = v; const q = v / 10, oben = 44 + 34 * q, g = 30 * (1 - q) ** 1.3 + 3, n = Math.round(22 + 128 * q), h = (180 - oben) * grenze((v - 1) / 7, 0, 1);
              setze($(s, "#f"), { y: 180 - h, fill: misch(FETT, BRAUN, grenze((v - 4) / 6, 0, 1)) });
              $(s, "#k").innerHTML = v === 0 ? Array.from({ length: 20 }, (_, i) => bohne(112 + (i % 4) * 39 + (Math.floor(i / 4) % 2 ? 0 : -2), 166 - Math.floor(i / 4) * 25, (i * 47) % 70 - 35, DUNKEL)).join("") : P.slice(0, n).map(([x, y, a]) => korn(92 + g / 2 + x * (156 - g), oben + g / 2 + y * (176 - oben - g), g, DUNKEL, a)).join("");
              z.innerHTML = v === 0 ? "Ganze Bohnen: außen <b>trocken</b>, das Fett steckt innen." : v < 4 ? "Die Bohnen zerbrechen, das erste <b>Fett tritt aus</b>." : v < 8 ? "Immer mehr gelbliches <b>Fett</b> umgibt die Brösel." : "Die Brösel schwimmen im Fett: ein <b>flüssiger Brei</b>.";
            });
          },
        },
        {
          h: "Man kann das Fett herauspressen",
          t: ["Erdnussbutter kennst du vielleicht so: Oben setzt sich Öl ab, unten bleibt das Feste. Beim Kakaobrei hilft man kräftig nach und presst ihn aus.",
            "Dann hat man zwei Dinge. Heraus rinnt die helle Kakaobutter. Zurück bleibt ein trockener, brauner Kuchen. Zermahlen ist das <b>Kakaopulver</b>, das du in heiße Milch rührst. Im Braunen steckt der kräftige Geschmack, im Hellen das Zarte. Mit beiden kann man nun Rezepte mischen."],
          g(el) {
            const s = bild(el, 340, 214, "Presse trennt Kakaobrei in Kakaobutter und einen braunen Kuchen", `<path class="lt fett" d="M100 8V128M240 8V128"/><rect id="m" x="102" width="136" class="rand"/><g id="p"><rect x="104" y="-16" width="132" height="16" class="fd rand"/><path class="lt sehrfett" d="M170 -18V-60"/></g><path class="lt fett" d="M96 130H122M134 130H160M172 130H198M210 130H244"/><g id="t"></g><path id="f" fill="${FETT}"/><path class="lt fett" d="M106 168Q112 206 138 206H202Q228 206 234 168"/><text id="a" x="250" y="100" class="klein fett"></text><text id="b" x="242" y="192" class="klein fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Druck", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "keiner" : w < 5 ? "leicht" : w < 9 ? "stark" : "sehr stark") }, (w) => {
              const q = w / 10, h = 84 - 38 * q, y = 204 - 32 * q, x = 32 * q;
              setze($(s, "#m"), { y: 128 - h, height: h, fill: misch(BRAUN, DUNKEL, q) }); setze($(s, "#p"), { transform: `translate(0 ${128 - h})` });
              setze($(s, "#f"), { d: w ? `M${138 - x * 0.9} ${y}H${202 + x * 0.9}Q${222} 204 202 204H138Q118 204 ${138 - x * 0.9} ${y}Z` : "" });
              $(s, "#t").innerHTML = w > 0 && w < 10 ? [128, 166, 204].map((v, i) => tropfen(v, 146 + (i % 2) * 8, FETT)).join("") : "";
              $(s, "#a").textContent = w > 5 ? "Kuchen" : ""; $(s, "#b").textContent = w > 2 ? "Kakaobutter" : "";
              z.innerHTML = w === 0 ? "In der Presse liegt der <b>braune Brei</b>." : w < 6 ? "Die helle <b>Kakaobutter</b> rinnt unten heraus." : "Unten <b>Kakaobutter</b>, oben der trockene <b>Kuchen</b> für das Kakaopulver.";
            });
            zeile(el, "Vereinfacht. Ein Rest Fett bleibt auch im Kakaopulver.");
          },
        },
        {
          h: "Dunkel, Milch und Weiß sind drei Rezepte",
          t: ["Fast jede Schokolade bekommt Zucker und extra Kakaobutter, damit sie schön schmilzt. Den Unterschied macht der Rest. Dunkle hat viel vom Braunen. Bei Milchschokolade ersetzt Milchpulver einen großen Teil davon. Weiße enthält gar nichts Braunes, nur Kakaobutter, Milchpulver und Zucker.",
            "Und was heißt 70 Prozent auf der Packung? So viel der Tafel stammt aus der Kakaobohne, Braunes und Kakaobutter zusammengezählt."],
          g(el) {
            const R = [[3, 4, 3, 0], [1, 2, 5, 2], [0, 3, 4, 3]], F = [DUNKEL, FETT, WEISS, MILCH], N = [["Braunes"], ["Kakao-", "butter"], ["Zucker"], ["Milch-", "pulver"]], C = [DUNKEL, "#9A623A", "#FBEFC9"];
            const s = bild(el, 340, 190, "Zutatentürme und die fertige Tafel", `<path class="lt dick" d="M4 158H232"/>${N.map((n, i) => n.map((w, j) => T(32 + i * 58, 173 + j * 13, w, "klein mitte fett")).join("")).join("")}<g id="t"></g><path class="lt fett" d="M232 96H248M242 89L249 96L242 103"/><g id="s"></g>`);
            const z = zeile(el), txt = ["<b>Dunkel:</b> 7 von 10 Teilen kommen aus der Bohne, also 70 Prozent.", "<b>Milch:</b> Milchpulver ersetzt viel vom Braunen.", "<b>Weiß:</b> Von der Bohne ist nur die Kakaobutter dabei."];
            wahl(el, ["Dunkel", "Milch", "Weiß"], (i) => {
              $(s, "#t").innerHTML = R[i].map((n, j) => Array.from({ length: n }, (_, k) => `<rect x="${19 + j * 58}" y="${130 - k * 28}" width="26" height="26" rx="3" fill="${F[j]}" class="rand"/>`).join("")).join("");
              $(s, "#s").innerHTML = tafel(260, 36, 2, 3, C[i], 0.9, 39); z.innerHTML = txt[i];
            });
            zeile(el, "Beispielrezepte mit zehn gleichen Teilen. Jede Marke mischt ein wenig anders.");
          },
        },
        {
          h: "Walzen, bis die Zunge nichts mehr merkt",
          t: ["Erdnussbutter gibt es mit Stückchen und ganz cremig. Für Schokolade will man cremig. Aber Zucker und Kakao bestehen noch aus kleinen Körnern, und die knirschen wie Sand.",
            "Deshalb quetscht man die Masse zwischen schweren Walzen durch, immer enger. Am Ende sind die Körner nur mehr rund 20 <b>Tausendstel Millimeter</b> groß. So kleine Körner kann deine Zunge nicht mehr einzeln spüren. Sie sind noch da, aber es fühlt sich glatt an."],
          g(el) {
            const G = [200, 140, 100, 75, 55, 40, 30, 25, 20], r = wuerfel(21), P = Array.from({ length: 260 }, () => [r(), r(), r() * 90, r()]);
            const s = bild(el, 340, 220, "Zwei Walzen, darunter Körner auf der Zunge", `<g class="zu"></g><path id="m" stroke="${DUNKEL}" fill="none"/><path fill="${DUNKEL}" d="M132 0H208L176 42H164Z"/><g id="l"></g><g id="r"></g><rect x="-4" y="128" width="348" height="58" fill="${BRAUN}" class="rand"/><g id="k" class="duenn"></g><path fill="#EE9A9A" class="rand" d="M-4 224V184${Array.from({ length: 12 }, () => "q14.5 -18 29 0").join("")}V224Z"/>${T(170, 212, "deine Zunge", "mitte fett")}`);
            const z = zeile(el); let a = 0, vor = 0, ab = 10;
            const rolle = (x, w) => `<g transform="translate(${x} 48) rotate(${w.toFixed(0)})"><circle r="40" class="fd rand"/><path class="lt dick" d="M0 -12V-30M11 7L26 16M-11 7L-26 16"/></g>`;
            const dreh = (t) => { a += (t - vor) * 70; vor = t; $(s, "#l").innerHTML = rolle(130 - ab / 2, a); $(s, "#r").innerHTML = rolle(210 + ab / 2, -a); };
            lauf(el, dreh);
            regler(el, { name: "Korngröße", min: 0, max: 8, wert: 1, text: (i) => `${G[i]} Tausendstel mm` }, (i) => {
              const g = G[i] * 0.17 + 0.6, n = [14, 22, 36, 56, 86, 130, 180, 220, 260][i]; ab = 12 - i * 1.4; dreh(vor);
              setze($(s, "#m"), { "stroke-width": (ab + 1).toFixed(1), d: "M170 40V130" });
              $(s, "#k").innerHTML = P.slice(0, n).map(([x, y, w, f]) => korn(6 + x * 328, 130 + g * 0.6 + y * (48 - g), g, f > 0.45 ? WEISS : DUNKEL, w)).join("");
              z.innerHTML = i < 3 ? "<b>Sandig.</b> Du spürst jedes Korn." : i < 6 ? "Feiner, aber noch <b>rau</b>." : i < 8 ? "Fast glatt." : "<b>Cremig.</b> Die Zunge merkt keine Körner mehr.";
            });
            zeile(el, "Stark vergrößert und vereinfacht. Helle Körner sind Zucker, dunkle sind Kakao.");
          },
        },
        {
          h: "Stundenlanges Rühren macht sie flüssig",
          t: ["Nach dem Walzen ist die Masse überraschend trocken und bröselig. Warum? Aus jedem großen Korn sind viele kleine geworden. Zusammen haben sie viel mehr Oberfläche, und das Fett ist noch nicht überall hingekommen.",
            "Deshalb wird alles stundenlang warm gerührt. So bekommt jedes Korn rundherum eine dünne Schicht Fett, und die Körner gleiten aneinander vorbei. Das heißt <b>Conchieren</b>, gesprochen etwa „Konschieren“. Jetzt ist es eine Creme."],
          g(el) {
            const r = wuerfel(9), P = Array.from({ length: 15 }, (_, i) => { const sp = i % 5, zl = Math.floor(i / 5); return [52 + sp * 59, 42 + zl * 52, 74 + sp * 33 + (r() - 0.5) * 6, 64 + zl * 30 + (r() - 0.5) * 5, r() * 90]; });
            const F0 = [[36, 30], [306, 34], [298, 146], [40, 148]];
            const s = bild(el, 340, 186, "Körner werden nach und nach von Fett umhüllt", `<rect x="2" y="2" width="336" height="182" rx="12" class="fd rand"/><g id="f"></g><g id="k"></g>`);
            const z = zeile(el); let h = 0;
            const mal = (t) => {
              const q = h / 24;
              $(s, "#f").innerHTML = q < 0.98 ? F0.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${(26 * Math.sqrt(1 - q)).toFixed(1)}" fill="${FETT}" class="rand"/>`).join("") : "";
              $(s, "#k").innerHTML = P.map(([x1, y1, x0, y0, w], i) => { const x = x0 + (x1 - x0) * q + q * 9 * Math.sin(t * 1.3 + Math.floor(i / 5) * 2), y = y0 + (y1 - y0) * q, a = w + q * t * 12; return (q > 0.05 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(19 + q * 5).toFixed(1)}" fill="${FETT}" class="rand"/>` : "") + korn(x, y, 25, i % 2 ? WEISS : DUNKEL, a); }).join("");
            };
            let zt = 0; lauf(el, (t) => { zt = t; mal(t); });
            regler(el, { name: "Rühren", min: 0, max: 24, wert: 0, text: (w) => `${w} ${w === 1 ? "Stunde" : "Stunden"}` }, (w) => { h = w; mal(zt); z.innerHTML = w < 3 ? "Die Körner kleben trocken aneinander. Das <b>Fett liegt daneben</b>." : w < 18 ? "Nach und nach bekommt jedes Korn eine <b>Hülle aus Fett</b>." : "Jedes Korn ist umhüllt. Sie <b>gleiten</b>, die Masse fließt."; });
            zeile(el, "Stark vergrößert und vereinfacht. Ein Tag ist ein Beispiel, manche rühren kürzer, manche länger.");
          },
        },
      ],
      merk: "Die Kakaobohne ist rund zur Hälfte Fett, darum wird sie beim Mahlen flüssig. Walzen macht die Körner winzig, und Rühren legt um jedes eine Schicht Kakaobutter.",
      frage: { f: "Gemahlener Weizen wird Mehl, gemahlener Kakao wird Brei. Woran liegt das?", a: ["Kakao wird viel feiner gemahlen als Mehl", "Zum Kakao gibt man vorher etwas Wasser", "In der Kakaobohne steckt viel mehr Fett"], r: 2, w: "Beim Mahlen wird die Kakaobutter frei und schmilzt. Die festen Teilchen schwimmen dann darin. Weizen enthält nur sehr wenig Fett." },
    },
    {
      titel: "Warum knackt sie?",
      schritte: [
        {
          h: "Gleiche Zutaten, aber kein Knacken",
          t: ["Aus Teil 2 haben wir eine warme Creme. Abkühlen, fertig? Probier es daheim aus: Lass ein Stück Schokolade schmelzen und wieder hart werden. Es ist noch dieselbe Schokolade, aber sie ist matt und gibt beim Brechen eher nach.",
            "An den Zutaten kann es nicht liegen, die sind gleich geblieben. Es muss also daran liegen, <b>wie</b> die Schokolade hart geworden ist. Genauer: wie ihr Fett hart geworden ist, denn das hält alles zusammen."],
          g(el) {
            const s = bild(el, 340, 156, "Schokoladentafel von der Seite wird gebogen", `<g id="b"></g><text id="k" x="170" y="28" class="gross mitte"></text>`);
            const z = zeile(el); let neu = 0, w = 2;
            const halb = (glanz) => `<path fill="${DUNKEL}" class="rand" d="M0 0V-22L6 -30H34L40 -22L46 -30H74L80 -22L86 -30H114L120 -22V0Z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="${glanz}" d="M10 -24H30M50 -24H70M90 -24H110"/>`;
            const mal = () => {
              const bruch = !neu && w >= 6;
              if (!neu) { const a = bruch ? 16 + (w - 6) * 2 : w * 0.7, d = bruch ? 14 : 0; $(s, "#b").innerHTML = `<g transform="translate(${170 - d} 112) rotate(${a}) translate(-120 0)">${halb(0.9)}</g><g transform="translate(${170 + d} 112) rotate(${-a})">${halb(0.9)}</g>${bruch ? `<path fill="${DUNKEL}" class="rand" d="M166 128l7 -5 6 6 -7 5ZM182 138l5 -4 4 5Z"/>` : ""}`; }
              else { const d = w * 5, M = (x) => 100 - d * 0.5 + d * Math.cos(((x - 170) / 120) * (Math.PI / 2)), o = Array.from({ length: 25 }, (_, i) => 50 + i * 10); $(s, "#b").innerHTML = `<path fill="#7B5A48" class="rand" d="M${o.map((x) => `${x} ${(M(x) - 15 - ((x - 50) % 40 > 5 && (x - 50) % 40 < 35 ? 6 : 0)).toFixed(1)}`).join("L")}L${[...o].reverse().map((x) => `${x} ${(M(x) + 10).toFixed(1)}`).join("L")}Z"/>`; }
              $(s, "#k").textContent = bruch ? "Knack!" : "";
              z.innerHTML = neu ? (w < 4 ? "Die Oberfläche ist <b>matt</b>. Bieg weiter." : "Kein Knacken. Sie <b>gibt nach</b> und biegt sich.") : bruch ? "<b>Sauber gebrochen</b>, mit lautem Knacken." : "Sie glänzt und bleibt <b>steif</b>. Bieg fester.";
            };
            regler(el, { name: "Biegen", min: 0, max: 10, wert: 2, text: (v) => (v < 4 ? "leicht" : v < 7 ? "fester" : "fest") }, (v) => { w = v; mal(); });
            wahl(el, ["Gekauft", "Umgeschmolzen"], (i) => { neu = i; mal(); });
            zeile(el, "Zum Vergleich etwas übertrieben gezeichnet.");
          },
        },
        {
          h: "Fett kann man stapeln wie Sessel",
          t: ["Stell dir einen Haufen Stapelsessel vor. Wirfst du sie kreuz und quer hin, wackelt alles, und es bleiben Löcher. Schlichtest du sie ordentlich ineinander, steht ein fester Turm.",
            "Beim Fett ist es ähnlich. Es besteht aus winzigen Teilchen. Ist es flüssig, schwimmen sie durcheinander. Wird es hart, legen sie sich aneinander, einmal schlampig, einmal sauber. So ein geordneter Stapel heißt <b>Kristall</b>. Je sauberer gestapelt, desto fester ist das Fett."],
          g(el) {
            const H = [[64, 150, -82], [122, 148, 14], [184, 150, 96], [250, 146, -28], [286, 154, 170], [150, 96, 128], [218, 94, 48]];
            const s = bild(el, 340, 206, "Sessel, erst als Haufen, dann als Stapel", `<path class="lt dick" d="M10 184H330"/><g id="c"></g>`);
            const z = zeile(el);
            regler(el, { name: "Ordnung", min: 0, max: 10, wert: 0, text: (w) => (w < 3 ? "hingeworfen" : w < 10 ? "halb geschlichtet" : "gestapelt") }, (w) => {
              const fertig = (w / 10) * H.length;
              $(s, "#c").innerHTML = H.map(([x, y, a], i) => { const q = grenze(fertig - i, 0, 1), X = x + (170 + i * 2.5 - x) * q, Y = y + (156 - i * 15 - y) * q; return [`<g transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${(a * (1 - q)).toFixed(0)})">${sessel}</g>`, q]; }).sort((p, q) => p[1] - q[1]).map((p) => p[0]).join("");
              z.innerHTML = w < 3 ? "Kreuz und quer: lauter <b>Lücken</b>, nichts hält." : w < 10 ? "Die ersten Sessel passen schon <b>ineinander</b>." : "Alle im selben Muster: ein <b>fester Stapel</b>.";
            });
          },
        },
        {
          h: "Sechs Stapel, aber nur einer knackt",
          t: ["Kakaobutter ist heikel: Ihre Teilchen können sich auf sechs verschiedene Arten stapeln. Die ersten vier sind locker. Solche Schokolade ist weich, matt und schmilzt leicht in der Hand.",
            "Die fünfte ist die gute. Sie ist fest genug zum Knacken und macht die Oberfläche so glatt, dass sie glänzt. Und sie schmilzt bei rund 34 Grad. Im Mund hat es etwa 37, darum zergeht sie genau dort. Die sechste ist noch dichter, aber wieder matt."],
          g(el) {
            const S = [26, 19, 13, 8, 0, 0], s = bild(el, 340, 206, "Sechs Arten, Fett zu stapeln, darunter ein Stück Schokolade", `${S.map((w, i) => `<g class="q"><rect x="${3 + i * 56}" y="4" width="53" height="76" rx="7" class="fp rand"/>${stapel(29.5 + i * 56, 32, 4, w, 36, i === 5 ? 6 : i === 4 ? 8 : 10)}${T(29.5 + i * 56, 72, i + 1, "mitte fett")}</g>`).join("")}<path id="p" class="lt dick"/><g id="t"></g><text id="x" x="246" y="160" class="mittel fett"></text>`);
            const z = zeile(el);
            const nimm = (i) => {
              $$(s, ".q").forEach((g, j) => { const on = i === j; setze(g.firstChild, { class: `${on ? "fb" : "fp"} rand` }); setze(g.lastChild, { class: `mitte fett ${on ? "aufb" : ""}` }); });
              setze($(s, "#p"), { d: `M${29.5 + i * 56} 84V96H170V108` });
              $(s, "#t").innerHTML = i === 4 ? `<g transform="translate(-10 0) rotate(-5 120 150)">${tafel(92, 120, 2, 2, DUNKEL, 1, 36)}</g><g transform="translate(12 0) rotate(7 190 150)">${tafel(166, 120, 1, 2, DUNKEL, 1, 36)}</g>` : i === 5 ? tafel(108, 120, 3, 2, "#8E7466", 0, 36) : `<path fill="#7B5A48" class="rand" d="M104 126Q160 136 220 ${124 + (4 - i) * 5}Q232 ${160 + (4 - i) * 4} 218 ${188 + (4 - i) * 3}Q160 ${202 - i * 2} 108 188Q98 156 104 126Z"/>`;
              $(s, "#x").textContent = i === 4 ? "Knack!" : "";
              z.innerHTML = i < 4 ? `<b>Nummer ${i + 1}:</b> zu locker. Weich, matt und schmilzt zu früh.` : i === 4 ? "<b>Nummer 5:</b> glänzt, knackt und zergeht erst im Mund." : "<b>Nummer 6:</b> sehr dicht, aber matt. Zergeht nur langsam.";
            };
            tippbar(s, ".q", nimm); nimm(1);
            zeile(el, "Tipp die Stapel an. Die Muster sind nur angedeutet, in echt sind sie viel verwickelter.");
          },
        },
        {
          h: "Die falschen Stapel schmilzt man weg",
          t: ["Kühlt man Schokolade einfach ab, entstehen mehrere Arten durcheinander. Aber die lockeren Stapel schmelzen früher als die gute Nummer fünf. Das nützt man aus.",
            "Zuerst kühlt man die flüssige Schokolade, bis sich viele kleine Stapel bilden. Dann wärmt man sie auf rund 31 Grad: Die falschen schmelzen, die richtigen bleiben übrig. Beim endgültigen Abkühlen legt sich der Rest einfach obendrauf und macht das Muster nach. Das heißt <b>Temperieren</b>."],
          g(el) {
            const GUT = [[96, 92], [150, 132], [204, 88], [246, 138]], SCH = [[72, 136], [122, 62], [176, 100], [198, 150], [232, 62], [112, 156]], C = [50, 22, 31, 18];
            const s = bild(el, 340, 196, "Topf mit flüssiger Schokolade und kleinen Stapeln, daneben ein Thermometer", `<path fill="${BRAUN}" d="M34 38H282V166Q282 184 264 184H52Q34 184 34 166Z"/><g id="k"></g><path class="lt fett" d="M34 20V166Q34 184 52 184H264Q282 184 282 166V20M34 50H18V74H34"/><rect x="306" y="14" width="18" height="134" rx="9" class="fp rand"/><rect id="q" x="310" width="10" class="fa"/><circle cx="315" cy="160" r="15" class="fa rand"/>`);
            const z = zeile(el), txt = ["Alles flüssig, <b>kein einziger Stapel</b>.", "Viele kleine Stapel: saubere und <b>schiefe</b>.", "Die schiefen sind geschmolzen. Nur die <b>sauberen</b> bleiben.", "Der Rest macht das Muster nach: <b>alles sauber gestapelt</b>."];
            regler(el, { name: "Temperieren", min: 0, max: 3, wert: 0, text: (i) => `${["schmelzen", "abkühlen", "erwärmen", "abkühlen"][i]}, ${C[i]} °C` }, (i) => {
              const h = C[i] * 2.1; setze($(s, "#q"), { y: 148 - h, height: h });
              $(s, "#k").innerHTML = (i === 1 ? SCH.map(([x, y]) => stapel(x, y, 3, 30, 28, 8)).join("") : "") + (i === 1 || i === 2 ? GUT.map(([x, y]) => stapel(x, y, 3, 0, 28, 7)).join("") : "") + (i === 3 ? Array.from({ length: 24 }, (_, j) => stapel(58 + (j % 6) * 40, 58 + Math.floor(j / 6) * 36, 4, 0, 34, 7.5)).join("") : "");
              z.innerHTML = txt[i];
            });
            zeile(el, "Vereinfacht. Die Temperaturen sind ein Beispiel und je nach Sorte etwas anders.");
          },
        },
        {
          h: "Warum alte Schokolade grau wird",
          t: ["Liegt eine Tafel länger in der Wärme, schmilzt ein Teil der Kakaobutter wieder. Das flüssige Fett wandert nach außen. Dort wird es noch einmal hart, aber ohne Temperieren. So entstehen grobe Kristalle, und die schauen hellgrau und matt aus.",
            "Der Belag ist also meist kein Schimmel, sondern Fett aus der Schokolade selbst. Man nennt ihn <b>Fettreif</b>. Die Tafel darfst du trotzdem essen, sie knackt nur nicht mehr so schön."],
          g(el) {
            const r = wuerfel(31), P = Array.from({ length: 20 }, (_, i) => [48 + i * 12.9, 106 + r() * 36, i]);
            const s = bild(el, 340, 190, "Aufgeschnittene Tafel in der Sonne, Fett wandert an die Oberfläche", `<circle cx="44" cy="34" r="20" fill="#FFC531" class="rand"/><path fill="none" stroke="#FFC531" stroke-width="5" stroke-linecap="round" d="M74 42L90 48M66 56L76 68M46 63V72"/><path fill="${DUNKEL}" class="rand" d="M28 180V92H312V180Z"/><g class="voll">${Array.from({ length: 13 }, (_, i) => `<circle cx="${48 + i * 20.4}" cy="${i % 2 ? 171 : 157}" r="6" fill="${FETT}" class="rand"/>`).join("")}</g><g id="k"></g><g id="f" class="voll"></g>`);
            const z = zeile(el);
            regler(el, { name: "In der Wärme", min: 0, max: 8, wert: 0, text: (w) => (w === 0 ? "frisch" : `${w} ${w === 1 ? "Woche" : "Wochen"}`) }, (w) => {
              const q = w / 8;
              const da = P.map(([x, y, i]) => [x, y, grenze(q * 1.9 - ((i * 7) % 20) / 22, 0, 1)]);
              $(s, "#f").innerHTML = da.filter((d) => d[2] < 1).map(([x, y, p]) => `<circle cx="${x.toFixed(1)}" cy="${(y + (92 - y) * p).toFixed(1)}" r="6" fill="${FETT}" class="rand"/>`).join("");
              $(s, "#k").innerHTML = da.filter((d) => d[2] >= 1).map(([x]) => `<path fill="#DDD6CF" class="rand" d="M${x - 10} 92L${x - 6} 78L${x + 1} 84L${x + 6} 74L${x + 11} 92Z"/>`).join("");
              z.innerHTML = w === 0 ? "Frisch: Die Kakaobutter ist <b>gut verteilt</b>, die Oberfläche glatt." : w < 5 ? "Ein Teil vom Fett schmilzt und <b>wandert nach außen</b>." : w < 8 ? "Außen wird es hart, in <b>groben, hellen Kristallen</b>." : "Die ganze Oberfläche ist hell und matt: <b>Fettreif</b>.";
            });
            zeile(el, "Vereinfacht. Wie schnell es geht, hängt von Wärme und Sorte ab.");
          },
        },
      ],
      paare: [["Gären", "Schafft die Bausteine für den Geschmack"], ["Rösten", "Verbindet die Bausteine zum Schokogeschmack"], ["Conchieren", "Langes Rühren, bis Fett jedes Korn umhüllt"], ["Temperieren", "Lässt nur die Stapel übrig, die knacken"]],
      merk: "Schokolade knackt, wenn ihre Kakaobutter sauber gestapelt hart wird. Dafür sorgt das Temperieren. Wird sie später zu warm, kann Fett nach außen wandern und die Tafel grau machen.",
      frage: { f: "Du schmilzt eine gute Tafel im Topf, gießt sie in eine Form und lässt sie einfach auskühlen. Was bekommst du?", a: ["Eine eher matte Tafel, die kaum knackt", "Eine Tafel, die genauso knackt wie vorher", "Eine Masse, die gar nicht mehr hart wird"], r: 0, w: "Hart wird sie schon. Aber durch das Schmelzen sind die guten Stapel weg, und ohne Temperieren entstehen auch die lockeren. Darum glänzt und knackt sie weniger." },
    },
  ],
  quellen: [
    ["Planet Wissen: Von der Bohne zur Tafel", "https://www.planet-wissen.de/gesellschaft/lebensmittel/schokolade/pwievonderbohnezurtafelherstellungvonschokolade100.html"],
    ["Fachartikel zur Kakao-Fermentation (PubMed Central, englisch)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9542016"],
    ["Uni Hamburg, Dissertation Rohsius: Fettgehalt und Trocknen der Kakaobohne", "https://ediss.sub.uni-hamburg.de/bitstream/ediss/2249/1/C_Rohsius_Dissertation.pdf"],
    ["Wikipedia: Chocolate (englisch)", "https://en.wikipedia.org/wiki/Chocolate"],
    ["ChemistryViews: Kristallformen und Temperieren", "https://chemistryviews.org/?p=40521"],
    ["Ärzte Zeitung: Ohne Chemie keine Schokolade", "https://www.aerztezeitung.de/Politik/Ohne-Chemie-keine-Schokolade-365453.html"],
  ],
};
