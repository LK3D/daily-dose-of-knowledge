import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, grenze, zahl, T } from "../grafik.js";

export const karte = {
  id: "akku", kat: "technik", titel: "Wie speichert ein Akku Strom?", kurz: "Akku",
  deckel: `<rect x="78" y="16" width="44" height="20" rx="6" class="fl"/><rect x="44" y="34" width="112" height="150" rx="18" class="fp rand"/><path class="fb" d="M54 92H146V160Q146 174 132 174H68Q54 174 54 160Z"/><path class="fc rand" d="M112 52L68 116H96L86 164L134 96H104Z"/>`,
};

const ion = (x, y, k = "fa", o = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" opacity="${o}"><circle r="9" class="${k} rand voll"/><path class="${k === "fd" ? "lt" : "lp"}" d="M-4 0H4M0 -4V4"/></g>`;
const regal = (x, b, y0, y1, k) => `<rect x="${x}" y="${y0}" width="${b}" height="${y1 - y0}" rx="5" class="fgp rand"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${x}" y="${(y0 + (i * (y1 - y0 - 7)) / 4).toFixed(1)}" width="${b}" height="7" class="${k}"/>`).join("")}`;

export default {
  einstieg: "In deinem Handy schwappt kein Strom herum. Ein Akku räumt winzige Teilchen von einem Regal ins andere und wieder zurück, viele hundert Mal.",
  schaetz: { f: "Ein Handyakku mit 15 Wattstunden soll einen 75 Kilo schweren Menschen hochheben. Wie weit reicht die Energie?", min: 0, max: 200, schritt: 1, r: 73, e: "Meter", w: "Das sind rund 24 Stockwerke zu je drei Metern. Verluste sind dabei nicht mitgerechnet." },
  schritte: [
    {
      h: "Zwei Regale für Lithium",
      t: ["Im Akku stehen einander zwei Elektroden gegenüber, eine meist aus Graphit, die andere aus einem Metalloxid. Stell sie dir als Regale vor. Dazwischen sind eine Flüssigkeit und eine dünne Trennwand.",
        "Gelagert werden Lithium-Ionen, also elektrisch geladene Lithium-Teilchen. Ist der Akku voll, stecken sie im Graphit. Ist er leer, sitzen sie drüben im Metalloxid."],
      g(el) {
        const s = bild(el, 340, 190, "Lithium-Ionen wandern zwischen zwei Regalen", `<rect x="8" y="8" width="324" height="152" rx="12" class="fd rand"/>${regal(18, 104, 18, 150, "fl")}${regal(218, 104, 18, 150, "fb")}<path class="lt dick" stroke-dasharray="7 8" d="M170 16V152"/><g id="i"></g>${T(70, 180, "Graphit", "mitte")}${T(270, 180, "Metalloxid", "mitte")}`);
        const z = zeile(el);
        regler(el, { name: "Ladestand", min: 0, max: 100, wert: 65, text: (w) => `${w} %` }, (w) => {
          $(s, "#i").innerHTML = Array.from({ length: 12 }, (_, n) => {
            const r = n % 4, f = Math.floor(n / 4), p = grenze((w / 100) * 12 - n, 0, 1), y = 37 + r * 31.3, a = 238 + f * 32, b = 38 + f * 32;
            return ion(a + (b - a) * p, y);
          }).join("");
          z.innerHTML = w === 100 ? "<b>Voll:</b> Alle Ionen stecken im Graphit." : w === 0 ? "<b>Leer:</b> Alle Ionen sitzen im Metalloxid." : "Beim Laden wandern sie nach links, beim Entladen nach rechts.";
        });
        zeile(el, "Schematisch. In echt sind es unvorstellbar viele Ionen.");
      },
    },
    {
      h: "Innen die Ionen, außen der Strom",
      t: ["Durch die Trennwand kommen nur Ionen. Die Elektronen müssen außen herum, durch Kabel und Gerät. Genau diese Wanderung ist der Strom, der dein Handy antreibt.",
        "Beim Laden schiebt das Ladegerät alles in die Gegenrichtung. Ist der Stromkreis offen, steht auch innen fast alles still. Deshalb hält ein Akku seine Ladung recht lange, wenn ihn niemand benutzt."],
      g(el) {
        let art = 0;
        const L = [[70, 118], [70, 46], [270, 46], [270, 118]], teil = [72, 200, 72], ges = 344;
        const ort = (d) => { let k = 0; while (k < 2 && d > teil[k]) d -= teil[k++]; const [a, b] = [L[k], L[k + 1]], p = d / teil[k]; return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p]; };
        const s = bild(el, 340, 216, "Stromkreis mit Akku, Lampe und Ladegerät", `<rect x="14" y="116" width="312" height="92" rx="12" class="fd rand"/><rect x="22" y="124" width="84" height="76" rx="5" class="fl"/><rect x="234" y="124" width="84" height="76" rx="5" class="fb rand"/><path class="lt dick" stroke-dasharray="7 8" d="M170 122V202"/><path id="w" class="lt dick"/><g id="e"></g><g id="i"></g>
          <g id="l"><path id="st" class="lc fett" d="M170 10V3M140 14L132 6M200 14L208 6"/><circle cx="170" cy="40" r="25" class="rand" id="gl"/><path class="lt dick" d="M158 60V40L164 48L170 38L176 48L182 40V60"/><rect x="157" y="60" width="26" height="14" rx="3" class="fl"/></g>
          <g id="g"><rect x="134" y="14" width="72" height="56" rx="9" class="fc rand"/><path class="fl" d="M176 20L156 46H168L162 64L186 38H173Z"/></g>${T(64, 167, "Graphit", "mitte aufl")}${T(276, 167, "Metalloxid", "klein mitte aufb")}`);
        const z = zeile(el);
        const mal = (t) => {
          const v = art === 2 ? -1 : 1;
          $(s, "#e").innerHTML = Array.from({ length: 9 }, (_, i) => { const d = ((((i * ges) / 9 + (art ? v * t * 46 : 14)) % ges) + ges) % ges, [x, y] = ort(d); return x > 128 && x < 212 ? "" : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" class="fp rand voll"/><path class="lt" d="M${(x - 3).toFixed(1)} ${y.toFixed(1)}h6"/>`; }).join("");
          $(s, "#i").innerHTML = art ? [0, 1, 2, 3, 4, 5].map((i) => { const p = (((i / 6 + v * t * 0.22) % 1) + 1) % 1; return ion(118 + p * 104, 139 + (i % 3) * 24); }).join("") : [0, 1, 2].map((i) => ion(120, 139 + i * 24)).join("");
        };
        lauf(el, mal);
        wahl(el, ["Pause", "Entladen", "Laden"], (i) => {
          art = i; setze($(s, "#w"), { d: i ? "M70 124V46H270V124" : "M70 124V46H104L126 26M212 46H270V124" }); setze($(s, "#l"), { opacity: i === 2 ? 0 : 1 }); setze($(s, "#g"), { opacity: i === 2 ? 1 : 0 }); setze($(s, "#st"), { opacity: i === 1 ? 1 : 0 }); setze($(s, "#gl"), { class: `${i === 1 ? "fc" : "fp"} rand` }); mal(0);
          z.innerHTML = ["Schalter offen: Außen fließt nichts, also bleiben auch die Ionen.", "Elektronen <b>außen durch die Lampe</b>, Ionen innen durch die Trennwand.", "Das Ladegerät schickt beide <b>zurück in den Graphit</b>."][i];
        });
        zeile(el, "Schematisch. Kreise mit Minus sind Elektronen, mit Plus Ionen.");
      },
    },
    {
      h: "Viel Energie bei wenig Gewicht",
      t: ["Wie viel in einem Akku steckt, sagt die Wattstunde. Mit einer Wattstunde läuft ein Gerät mit einem Watt eine Stunde lang. Ein E-Bike-Akku hat oft rund 500. Das reicht bei 100 Watt für fünf Stunden.",
        "Lithium ist das leichteste Metall. Ein Kilo Lithium-Akku speichert 130 bis 200 Wattstunden, ein Kilo Bleiakku nur etwa 30. Häng die drei auf die Federwaage, jeder enthält 500 Wattstunden."],
      g(el) {
        const X = [58, 170, 282], kg = [500 / 160, 500 / 30, 500 / 12000], zug = [0, 0, 0], an = [false, false, false], h0 = 40, F = 4.6;
        const bau = [`<rect x="-30" y="12" width="60" height="50" rx="9" class="fa rand"/><path class="lt dick" d="M-10 12V4H10V12"/><path class="fp" d="M5 18L-11 40H-1L-6 57L12 34H2Z"/>`, `<rect x="-38" y="14" width="76" height="50" rx="4" class="fd rand"/><rect x="-28" y="6" width="14" height="9" class="fl"/><rect x="14" y="6" width="14" height="9" class="fl"/><path class="lt dick" d="M-10 14V4H10V14M-27 30H-15M15 30H27M21 24V36"/>`, `<path class="lt dick" d="M0 0V10"/><path class="fp rand" d="M-13 10H13L9 38H-9Z"/><path class="fc" d="M-11.500 18H11.500L9 37H-9Z"/>`];
        const s = bild(el, 340, 226, "Drei Energiespeicher an Federwaagen", `<rect x="8" y="4" width="324" height="10" rx="3" class="fl"/>${X.map((x, i) => `<g class="f"><rect x="${x - 54}" y="14" width="108" height="206" class="fgp" opacity="0"/><path class="feder lt dick"/><g class="last">${bau[i]}<text y="${i === 2 ? 56 : 82}" class="mitte fett"></text></g></g>`).join("")}`);
        const z = zeile(el), g = $$(s, ".f"), name = ["Lithium-Akku", "Bleiakku", "Diesel"], text = ["3 kg", "17 kg", "0,04 kg"];
        const mal = () => g.forEach((k, i) => { const e = h0 + zug[i], n = 4, d = Array.from({ length: n * 2 + 1 }, (_, j) => `L${X[i] + (j === 0 || j === n * 2 ? 0 : j % 2 ? 10 : -10)} ${(18 + ((e - 8) * j) / (n * 2)).toFixed(1)}`).join(""); setze($(k, ".feder"), { d: `M${X[i]} 12${d}V${14 + e}` }); setze($(k, ".last"), { transform: `translate(${X[i]} ${(14 + e).toFixed(1)})` }); $(k, "text").textContent = an[i] ? text[i] : "?"; });
        lauf(el, () => { let neu = false; zug.forEach((v, i) => { const ziel = an[i] ? kg[i] * F : 0; if (Math.abs(ziel - v) > 0.05) { zug[i] += (ziel - v) * 0.12; neu = true; } }); if (neu) mal(); });
        tippbar(s, ".f", (i) => {
          an[i] = true; if (matchMedia("(prefers-reduced-motion: reduce)").matches) zug[i] = kg[i] * F; mal();
          z.innerHTML = [`<b>Lithium-Akku:</b> rund drei Kilo für 500 Wattstunden.`, `<b>Bleiakku:</b> rund ${zahl(kg[1])} Kilo, mehr als fünfmal so schwer.`, "<b>Diesel:</b> gut 40 Gramm, ein kleines Glas voll. Verluste im Motor sind nicht mitgerechnet."][i];
        });
        g.forEach((k, i) => setze(k, { "aria-label": `${name[i]} wiegen` })); mal();
        z.innerHTML = "Lithium-Akku, Bleiakku, Diesel: <b>Was wiegt wie viel?</b> Tipp drauf.";
      },
    },
    {
      h: "Warum er mit den Jahren nachlässt",
      t: ["Am Graphit bildet sich schon beim ersten Laden eine Schutzschicht. Sie ist nützlich, verbraucht aber Lithium. Danach kommen mit jeder Runde kleine Nebenreaktionen dazu, und immer mehr Lithium hängt fest.",
        "Was festhängt, kann nicht mehr wandern, also passt weniger hinein. Hitze beschleunigt das. Laut Stiftung Warentest sind Lithium-Akkus meist nach drei bis fünf Jahren nur mehr bei 60 Prozent."],
      g(el) {
        let jahr = 2, heiss = 0, z = null;
        const s = bild(el, 340, 190, "Schicht am Graphit bindet Lithium, der Akku fasst weniger", `${regal(12, 88, 16, 156, "fl")}<rect id="d" x="100" y="16" height="140" class="fc rand"/><g id="i"></g>${T(56, 178, "Graphit", "mitte")}<rect x="262" y="12" width="24" height="12" rx="3" class="fl"/><rect x="238" y="22" width="72" height="134" rx="10" class="fp rand"/><path id="v" class="fb"/><path id="o" class="lt" stroke-dasharray="5 4"/><text id="t" x="274" y="178" class="mitte fett"></text>`);
        const mal = () => {
          if (!z) return;
          const voll = Math.max(30, 100 - jahr * (heiss ? 14 : 8)), b = 6 + (100 - voll) * 0.95, fest = Math.round(((100 - voll) / 100) * 16), h = 1.22 * voll;
          setze($(s, "#d"), { width: b });
          $(s, "#i").innerHTML = Array.from({ length: 16 }, (_, n) => { const r = n % 4, f = Math.floor(n / 4), k = 15 - n; return k < fest ? ion(100 + (b * ((k < 6 ? 0 : 1) + 0.5)) / (fest > 6 ? 2 : 1), 30 + (k % 6) * 21 + (k < 6 ? 0 : 11), "fd") : ion(24 + f * 21, 36 + r * 33.3); }).join("");
          setze($(s, "#v"), { d: `M243 ${151 - h}H305V145Q305 151 299 151H249Q243 151 243 145Z` }); setze($(s, "#o"), { d: `M243 ${151 - h}H305` });
          $(s, "#t").textContent = `${zahl(voll)} %`;
          z.innerHTML = !jahr ? "Neu: Fast alle Ionen sind unterwegs." : voll > 60 ? `Ein Teil des Lithiums <b>hängt in der Schicht fest</b>.` : "Ab 60 Prozent abwärts gilt er als <b>verbraucht</b>.";
        };
        z = zeile(el);
        regler(el, { name: "Alter", min: 0, max: 5, schritt: 0.5, wert: 2, text: (w) => `${zahl(w, w % 1 ? 1 : 0)} ${w === 1 ? "Jahr" : "Jahre"}` }, (w) => { jahr = w; mal(); });
        wahl(el, ["Um 20°", "Oft über 45°"], (i) => { heiss = i; mal(); });
        zeile(el, "Vereinfachtes Beispiel, die Schicht ist stark übertrieben.");
      },
    },
  ],
  paare: [["Elektrode", "Regal, in dem die Ionen lagern"], ["Trennwand", "lässt Ionen durch, aber keine Elektronen"], ["Elektronen", "laufen außen herum durch das Gerät"], ["Wattstunde", "Maß für die gespeicherte Energie"]],
  merk: "Beim Laden wandern Lithium-Ionen in den Graphit, beim Entladen zurück. Die Elektronen müssen außen herum, und das ist der Strom. Alt wird ein Akku, weil Lithium hängen bleibt.",
  frage: { f: "Warum passt in einen alten Akku weniger hinein?", a: ["Weil bei jedem Laden ein paar Elektronen verloren gehen", "Weil sich die Trennwand langsam mit Strom vollsaugt", "Weil ein Teil des Lithiums festhängt und nicht mehr wandert"], r: 2, w: "Nur Lithium, das zwischen den Elektroden wandern kann, speichert Energie. In der Schicht am Graphit ist es gebunden." },
  quellen: [["Basic Thinking: Wie funktionieren Lithium-Ionen-Batterien?", "https://www.basicthinking.de/blog/2025/09/22/wie-funktionieren-lithium-ionen-batterien-2/"], ["Studyflix: Lithium-Ionen-Akku", "https://studyflix.de/chemie-schueler/lithium-ionen-akku-5620"], ["TU München: Alterungsprozess in Lithium-Ionen-Akkus", "https://www.frm2.tum.de/frm2/ueber-uns/aktuelles-medien/presse/pressemitteilungen/article/ewige-jugend-fuer-batterien-neutronen-klaeren-alterungsprozess-in-lithiumionen-akkus"], ["Stiftung Warentest: Akkus sicher und lange nutzen", "https://www.test.de/Akkus-So-koennen-Sie-Akkus-sicher-und-lange-nutzen-5453519-0/"], ["Hubhöhe und Gewichte für 500 Wattstunden: eigene Rechnung, für Diesel sind 12 Kilowattstunden je Kilo angenommen", ""]],
};
