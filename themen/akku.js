import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, grenze, pfeil, ruhig, zahl, T } from "../grafik.js";

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const n1 = (v) => (+v).toFixed(1);
// Lithium-Teilchen (ganz), Ion (Plus) und Elektron (Minus, kleiner)
const ball = (x, y, r = 11) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" class="fa rand voll"/>`;
const ion = (x, y, r = 10, k = "fa") => `<g transform="translate(${n1(x)} ${n1(y)})"><circle r="${r}" class="${k} rand voll"/><path class="${k === "fa" ? "lp" : "lt"}" d="M${-r * 0.5} 0H${r * 0.5}M0 ${-r * 0.5}V${r * 0.5}"/></g>`;
const elektron = (x, y, r = 7) => `<g transform="translate(${n1(x)} ${n1(y)})"><circle r="${r}" class="fb rand voll"/><path class="lp" d="M${-r * 0.5} 0H${r * 0.5}"/></g>`;
const paar = (x, y) => ion(x, y) + elektron(x + 15, y - 5);
const zimmer = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="5" class="fp rand"/><path class="ld" d="${[1, 2, 3].map((i) => `M${x + 4} ${n1(y + (i * h) / 4)}H${x + b - 4}`).join("")}"/>`;
// Akku von y bis y + h: links ein Zimmer, rechts ein Zimmer, dazwischen Flüssigkeit und Trennwand
const akku = (y, h = 120) => `<rect x="8" y="${y}" width="324" height="${h}" rx="12" class="fd rand"/>${zimmer(18, y + 10, 100, h - 20)}${zimmer(222, y + 10, 100, h - 20)}<path class="lt dick" stroke-dasharray="8 8" d="M170 ${y + 4}V${y + h - 2}"/>${T(68, y + h + 17, "linkes Zimmer", "klein mitte")}${T(272, y + h + 17, "rechtes Zimmer", "klein mitte")}`;
const ZEILEN = [95, 119, 143, 167], LINKS = [40, 84], RECHTS = [244, 288];
// Punkt auf einem Streckenzug, p von 0 bis 1
const strecke = (P, p) => { const L = P.slice(1).map((v, i) => Math.hypot(v[0] - P[i][0], v[1] - P[i][1])); let d = grenze(p, 0, 1) * L.reduce((a, b) => a + b, 0), i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const q = L[i] ? d / L[i] : 0; return [P[i][0] + (P[i + 1][0] - P[i][0]) * q, P[i][1] + (P[i + 1][1] - P[i][1]) * q]; };
// Ein Paar wandert von rechts nach links: das Elektron außen durchs Kabel, das Ion innen durch die Trennwand, ein wenig später
const wandern = (p, r, l, y) => { const e = strecke([[r + 15, y - 5], [272, 72], [272, 28], [68, 28], [68, 72], [l + 15, y - 5]], p * 1.15), q = grenze((p - 0.15) / 0.85, 0, 1); return ion(r + (l - r) * q, y) + elektron(...e); };
const KABEL = [[68, 80], [68, 28], [272, 28], [272, 80]];
const ladegeraet = (x = 170, y = 28) => `<rect x="${x - 30}" y="${y - 24}" width="60" height="48" rx="8" class="fc rand"/><path class="fl" d="M${x + 5} ${y - 19}L${x - 13} ${y + 4}H${x - 2}L${x - 7} ${y + 19}L${x + 13} ${y - 5}H${x + 2}Z"/>`;
const lampe = (x, y, an) => `<circle cx="${x}" cy="${y}" r="17" class="${an ? "fc" : "fp"} rand"/><path class="lt" d="M${x - 6} ${y + 4}L${x - 3} ${y - 5}L${x} ${y + 4}L${x + 3} ${y - 5}L${x + 6} ${y + 4}"/>${an ? `<path class="lc fett" d="M${x - 24} ${y - 12}L${x - 31} ${y - 17}M${x + 24} ${y - 12}L${x + 31} ${y - 17}"/>` : ""}`;
// Hang: oben links (voll), unten rechts (leer). d = Weg vom oberen Ende, Ballmittelpunkt
const hang = (d, r = 12) => [56 + (d * 200 + r * 90) / 219.3, 66 + (d * 90 - r * 200) / 219.3];
const HANG = `<path class="fd rand" d="M14 46H40L56 66L256 156H332V190H14Z"/>`;
const socke = (x, y, w = 0) => `<path class="fa rand voll" transform="translate(${x} ${y}) rotate(${w})" d="M-7 -10H3V1L10 5Q13 11 6 12H-2Q-7 11 -7 6Z"/>`;

export const karte = {
  id: "akku", kat: "technik", titel: "Wie speichert ein Akku Strom?", kurz: "Akku",
  deckel: `<rect x="78" y="16" width="44" height="20" rx="6" class="fl"/><rect x="44" y="34" width="112" height="150" rx="18" class="fp rand"/><path class="fb" d="M54 92H146V160Q146 174 132 174H68Q54 174 54 160Z"/><path class="fc rand" d="M112 52L68 116H96L86 164L134 96H104Z"/>`,
};

export default {
  einstieg: "In deinem Handy schwappt kein Strom herum wie Wasser in einer Flasche. Beim Laden übersiedeln winzige Teilchen von einer Seite auf die andere. Beim Benutzen gehen sie wieder zurück.",
  schaetz: { f: "Ein Handyakku mit 15 Wattstunden soll einen 75 Kilo schweren Menschen hochheben. Wie hoch käme er?", min: 0, max: 200, schritt: 1, r: 73, e: "Meter", w: "Das sind rund 24 Stockwerke zu je drei Metern. Verluste sind dabei nicht mitgerechnet. Wie er so viel speichert, erfährst du in Teil 1 und 2." },
  teile: [
    {
      titel: "Was wandert da beim Laden?",
      schritte: [
        {
          h: "Ein Akku hat zwei Zimmer",
          t: ["Stell dir eine Wohnung mit zwei Zimmern vor. Darin wohnen winzige Teilchen aus Lithium, einem sehr leichten Metall. Ist der Akku voll, sind sie alle im linken Zimmer. Ist er leer, sind sie alle im rechten.",
            "Leer heißt also nicht, dass etwas verbraucht wurde. Es ist noch alles da, nur auf der anderen Seite. Laden heißt: alle wieder nach links bringen."],
          g(el) {
            const s = bild(el, 340, 152, "Akku mit zwei Zimmern, Lithium-Teilchen wandern von einem ins andere", `${akku(8)}<g id="i"></g>`), z = zeile(el);
            regler(el, { name: "Ladestand", min: 0, max: 100, wert: 60, text: (w) => `${w} %` }, (w) => {
              $(s, "#i").innerHTML = Array.from({ length: 12 }, (_, n) => { const p = grenze((w / 100) * 12 - n, 0, 1), l = 36 + Math.floor(n / 4) * 32; return ball(l + 204 * (1 - p), 32 + (n % 4) * 24, 9.5); }).join("");
              z.innerHTML = w === 100 ? "<b>Voll:</b> Alle sind links." : w === 0 ? "<b>Leer:</b> Alle sind rechts. Keines ist verschwunden." : "Die einen sind links, die anderen rechts. Zusammen sind es <b>immer zwölf</b>.";
            });
            zeile(el, "Vereinfacht. In echt sind es unvorstellbar viele Teilchen, und einige bleiben auch beim vollen Akku rechts. Das linke Zimmer ist meist aus Graphit wie die Bleistiftmine.");
          },
        },
        {
          h: "Jedes Teilchen kann sich teilen",
          t: ["Wie kommen die Teilchen hinüber? Mit einem Trick: Sie gehen getrennt. Von jedem Lithium-Teilchen löst sich ein winziges Stück, das <b>Elektron</b>. Es hat eine negative Ladung, also Minus. Was übrig bleibt, ist positiv geladen, also Plus. Das heißt <b>Ion</b>.",
            "Plus und Minus ziehen einander an. Die zwei sind wie ein Paar, das sich unterwegs trennt, aber unbedingt wieder zusammenkommen will."],
          g(el) {
            const s = bild(el, 340, 130, "Ein Lithium-Teilchen teilt sich in Ion und Elektron", `<g id="p"></g><g id="i"></g><text id="a" y="118" class="mitte fett"></text><text id="b" y="118" class="mitte fett"></text>`), z = zeile(el);
            regler(el, { name: "Auseinanderziehen", min: 0, max: 100, wert: 0, text: () => "" }, (w) => {
              const q = w / 100, x = 160 - q * 88, e = 196 + q * 82, weg = w > 20;
              $(s, "#i").innerHTML = `<g transform="translate(${n1(x)} 58)"><circle r="34" class="fa rand"/><path class="lp fett" d="M-14 0H14M0 -14V14"/></g><g transform="translate(${n1(e)} ${n1(46 + q * 12)})"><circle r="16" class="fb rand"/><path class="lp fett" d="M-7 0H7"/></g>`;
              $(s, "#p").innerHTML = w > 45 ? pfeil(x + 42, 58, x + 42 + q * 34, 58, "lt fett", 12) + pfeil(e - 24, 58, e - 24 - q * 34, 58, "lt fett", 12) : "";
              setze($(s, "#a"), { x }); setze($(s, "#b"), { x: e }); $(s, "#a").textContent = weg ? "Ion" : ""; $(s, "#b").textContent = weg ? "Elektron" : "";
              z.innerHTML = w === 0 ? "Beisammen: <b>ein Lithium-Teilchen</b>. Zieh die zwei auseinander." : w <= 45 ? "Das Elektron löst sich." : "Getrennt: Plus und Minus <b>ziehen einander an</b>.";
            });
            zeile(el, "Nicht maßstäblich. Ein Elektron ist in Wahrheit noch viel kleiner.");
          },
        },
        {
          h: "Innen kommt nur das Ion durch",
          t: ["Zwischen den zwei Zimmern ist eine Flüssigkeit, und mittendrin steht eine dünne <b>Trennwand</b> mit feinen Löchern. Beide zusammen sind wie eine Tür, die nur das Ion durchlässt.",
            "Das Ion schwimmt durch die Flüssigkeit und durch die Löcher hinüber. Das Elektron kann das nicht. Das liegt nicht an der Größe: Elektronen laufen gut durch Metall, aber nicht durch diese Flüssigkeit. Es bleibt im Zimmer zurück."],
          g(el) {
            const s = bild(el, 340, 168, "Ion und Elektron versuchen, durch Flüssigkeit und Trennwand nach links zu kommen", `<g class="zu"></g><rect x="2" y="8" width="336" height="134" class="fd rand"/>${zimmer(2, 8, 74, 134)}${zimmer(256, 8, 82, 134)}${[28, 71, 113].map((y) => `<rect x="160" y="${y}" width="12" height="17" class="fl"/>`).join("")}${T(166, 160, "Trennwand", "klein mitte")}${T(297, 160, "rechts", "klein mitte")}${T(38, 160, "links", "klein mitte")}<g id="i"></g>`), z = zeile(el);
            regler(el, { name: "Nach links schieben", min: 0, max: 100, wert: 0, text: () => "" }, (w) => {
              const q = w / 100, y = 58, e = 300 - Math.min(31, q * 120) + (w > 26 ? 3 * Math.abs(Math.sin(w * 0.5)) : 0);
              $(s, "#i").innerHTML = ion(292 - q * 254, y, 11) + elektron(e, 104, 9) + (w > 26 ? `<path class="la fett" d="M238 96L252 112M252 96L238 112"/>` : "");
              z.innerHTML = w === 0 ? "Beide sind noch im rechten Zimmer. Schieb sie nach links." : w <= 26 ? "Das Ion geht in die Flüssigkeit hinein." : w < 62 ? "Das Elektron <b>steht an</b>, das Ion schwimmt weiter." : w < 85 ? "Das Ion ist <b>durch die Trennwand</b>, das Elektron nicht." : "Das Ion ist drüben. Das Elektron <b>fehlt ihm noch</b>.";
            });
          },
        },
        {
          h: "Das Elektron muss außen herum",
          t: ["Für das Elektron gibt es nur einen Weg: bei der Haustür hinaus und durch ein Kabel auf die andere Seite. Kabel sind aus Metall, da kommt es gut voran.",
            "Jetzt kommt das Entscheidende: Elektronen, die durch ein Kabel laufen, sind <b>Strom</b>. Mehr steckt nicht dahinter. Innen wandern die Ionen, außen die Elektronen. Drüben finden sich die Paare wieder."],
          g(el) {
            const s = bild(el, 340, 212, "Ein Ion geht innen, ein Elektron außen durch das Kabel", `<path class="lt dick" d="M68 82V28H272V82"/>${ladegeraet()}${akku(72)}<g id="i"></g>`), z = zeile(el);
            regler(el, { name: "Weg nach links", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "Start" : w === 100 ? "Ziel" : "unterwegs") }, (w) => {
              $(s, "#i").innerHTML = wandern(w / 100, 262, 62, 131);
              z.innerHTML = w === 0 ? "Beide sind noch rechts beisammen." : w < 88 ? "Das Ion geht <b>innen</b>, das Elektron <b>außen</b> durch das Kabel." : w < 100 ? "Gleich sind sie wieder beisammen." : "Beide sind im linken Zimmer. Ein Teilchen ist <b>geladen</b>.";
            });
            zeile(el, "Vereinfacht. Im Kabel schieben die Elektronen einander weiter, es läuft nicht ein einzelnes die ganze Strecke. Oben sitzt das Ladegerät, dazu gleich mehr.");
          },
        },
        {
          h: "Das Ladegerät schiebt an",
          t: ["Von selbst geht niemand nach links. Dafür brauchst du das Ladegerät. Es drückt mit dem Strom aus der Steckdose die Elektronen durch das Kabel ins linke Zimmer. Das ist die Ursache.",
            "Die Folge: Links sammelt sich Minus. Das zieht die Ionen an, sie kommen innen nach. So füllt sich das linke Zimmer, Paar für Paar. Sind alle drüben, ist der Akku voll."],
          g(el) {
            const s = bild(el, 340, 212, "Ladegerät bringt alle Paare ins linke Zimmer", `<path class="lt dick" d="M68 82V28H272V82"/>${ladegeraet()}${akku(72)}${pfeil(128, 14, 88, 14, "la fett", 12)}<g id="i"></g>`), z = zeile(el);
            regler(el, { name: "Geladen", min: 0, max: 100, wert: 28, text: (w) => `${w} %` }, (w) => {
              $(s, "#i").innerHTML = Array.from({ length: 8 }, (_, n) => wandern(grenze((w / 100) * 8 - n, 0, 1), RECHTS[n >> 2], LINKS[n >> 2], ZEILEN[n % 4])).join("");
              z.innerHTML = w === 0 ? "<b>Leer.</b> Alle Paare sind rechts." : w === 100 ? "<b>Voll.</b> Alle Paare sind links." : "Zuerst wird das <b>Elektron</b> geschoben, dann kommt das <b>Ion</b> nach.";
            });
            zeile(el, "Vereinfacht. In echt passiert beides praktisch gleichzeitig.");
          },
        },
      ],
      merk: "Beim Laden übersiedeln Lithium-Teilchen auf die andere Seite. Die Ionen gehen innen durch die Trennwand, die Elektronen außen durch das Kabel. Laufende Elektronen sind Strom.",
      frage: { f: "Zwei gleiche Akkus, einer voll, einer leer. Du legst beide auf die Küchenwaage. Was zeigt sie?", a: ["Der volle ist schwerer, weil mehr Strom drin ist", "Beide wiegen gleich viel, es ist noch alles da", "Der leere ist leichter, das Lithium ist verbraucht"], r: 1, w: "Beim Benutzen verlässt nichts den Akku auf Dauer. Die Teilchen wechseln nur das Zimmer, und für jedes Elektron, das hinausgeht, kommt auf der anderen Seite eines herein." },
    },
    {
      titel: "Warum liefert er Strom?",
      schritte: [
        {
          h: "Geladen heißt: bergauf gebracht",
          t: ["In Teil 1 hat das Ladegerät die Lithium-Teilchen nach links geschoben. Warum war das nötig? Weil sie lieber rechts sind. Das rechte Zimmer hält sie viel fester.",
            "Denk an einen Ball am Hang. Laden heißt, ihn hinaufzuschieben. Das kostet Kraft. Lässt du ihn los, rollt er von selbst hinunter. Genau dieser Drang zurück ist es, was im Akku gespeichert ist."],
          g(el) {
            const s = bild(el, 340, 196, "Ein Ball wird einen Hang hinaufgeschoben und rollt zurück", `${HANG}<g id="i"></g>${T(30, 182, "links: voll", "klein")}${T(324, 182, "rechts: leer", "klein ende")}`), z = zeile(el);
            let los = 0, v = 0, vorher = 0, r = null;
            r = regler(el, { name: "Hinaufschieben", min: 0, max: 100, wert: 45, text: () => "" }, (w) => {
              if (r && !los) v = 0;
              const d = 222 * (1 - w / 100) + 8, [x, y] = w < 4 ? [272 + (4 - w) * 4, 144] : hang(d);
              $(s, "#i").innerHTML = (los || w < 4 ? "" : pfeil(x + 52, y + 25, x + 17, y + 9, "lt fett", 13)) + ball(x, y, 12);
              z.innerHTML = los ? "Losgelassen: Er <b>rollt von selbst</b> zurück." : w < 4 ? "Unten bleibt er von selbst liegen. Schieb ihn hinauf." : w < 96 ? "Hinauf geht es nur, wenn <b>jemand schiebt</b>: das Ladegerät." : "Oben, also geladen. Jetzt <b>lass ihn los</b>.";
            });
            lauf(el, (t) => { const dt = t - vorher; vorher = t; if (!los) return; v += dt * 130; const w = Math.max(0, r.wert - Math.max(1, v * dt)); r.setzen(w); if (w <= 0) { los = 0; r.setzen(0); } });
            $(el, "input").addEventListener("pointerdown", () => { los = 0; });
            knopf(el, "Loslassen", () => { if (ruhig()) r.setzen(0); else if (r.wert > 3) { los = 1; v = 20; } });
          },
        },
        {
          h: "Ohne Kabel geht niemand zurück",
          t: ["Wenn alle zurückwollen, warum ist ein voller Akku am nächsten Tag noch immer fast voll? Das Ion könnte ja innen durch die Trennwand. Das Elektron aber nicht, es braucht ein Kabel. Ist draußen nichts angeschlossen, sitzt es links fest.",
            "Und allein geht das Ion nicht. Sein Elektron zieht es zurück wie an einem Gummiband. Also warten beide. Der Ball liegt oben am Hang, und ein Riegel hält ihn."],
          g(el) {
            const s = bild(el, 340, 212, "Ion will allein nach rechts, das Elektron hält es zurück, das Kabel ist offen", `<path class="lt dick" d="M68 82V28H130M210 28H272V82"/><circle cx="130" cy="28" r="5" class="fl"/><circle cx="210" cy="28" r="5" class="fl"/>${T(170, 33, "Kabel offen", "klein mitte")}${akku(72)}${[0, 2, 3].map((i) => paar(40, ZEILEN[i]) + paar(84, ZEILEN[i])).join("")}<path id="g" class="la dick"/><g id="i"></g>`), z = zeile(el);
            regler(el, { name: "Ion zieht nach rechts", min: 0, max: 100, wert: 0, text: () => "" }, (w) => {
              const x = 72 + 84 * (1 - Math.exp(-w / 32)), y = ZEILEN[1] + 0, n = 14, a = 56, L = x - 10 - a, h = Math.max(0, 7 - L / 16);
              setze($(s, "#g"), { d: w ? `M${a} ${y}${Array.from({ length: n }, (_, i) => `L${n1(a + ((i + 0.5) * L) / n)} ${n1(y + (i % 2 ? h : -h))}`).join("")}L${n1(x - 10)} ${y}` : "M0 0" });
              $(s, "#i").innerHTML = ion(x, y) + elektron(w ? a - 5 : x + 15, w ? y : y - 5);
              z.innerHTML = w === 0 ? "Ion und Elektron sind links beisammen." : w < 70 ? "Das Ion will hinüber, aber sein Elektron <b>zieht es zurück</b>." : "Weiter geht es nicht. <b>Beide warten.</b>";
            });
            zeile(el, "Vereinfacht. Ein kleines bisschen geht mit der Zeit trotzdem verloren.");
          },
        },
        {
          h: "Schalter zu: Jetzt laufen sie",
          t: ["Steck eine Lampe an und schließ den Schalter. Damit ist der Riegel weg: Die Elektronen haben endlich einen Weg. Sofort laufen sie los, von links durch das Kabel nach rechts.",
            "Mitten in diesem Kabel sitzt die Lampe. Die Elektronen müssen durch sie hindurch, und sie leuchtet. Innen gehen die Ionen mit hinüber. Die Reihenfolge ist also: Sie wollen zurück, der Weg geht auf, Strom fließt."],
          g(el) {
            let zu = 0;
            const s = bild(el, 340, 212, "Akku mit Schalter und Lampe", `<path class="lt dick" d="M68 82V28H92M126 28H272V82"/><path id="h" class="lt fett"/><circle cx="92" cy="28" r="5" class="fl"/><circle cx="126" cy="28" r="5" class="fl"/>${akku(72)}${paar(40, ZEILEN[0])}${paar(40, ZEILEN[3])}${paar(40, ZEILEN[1])}${paar(40, ZEILEN[2])}<g id="e"></g><g id="i"></g><g id="l"></g>`), z = zeile(el);
            const mal = (t) => {
              $(s, "#e").innerHTML = Array.from({ length: 9 }, (_, i) => { const [x, y] = strecke(KABEL, ((i + 0.35) / 9 + (zu ? t * 0.13 : 0)) % 1); return (x > 186 && x < 226) || (!zu && x > 84 && x < 134 && y < 40) ? "" : elektron(x, y); }).join("");
              $(s, "#i").innerHTML = zu ? [0, 1, 2, 3].map((i) => ion(128 + ((i * 0.27 + t * 0.28) % 1) * 86, ZEILEN[i])).join("") : [0, 1, 2, 3].map((i) => paar(84, ZEILEN[i])).join("");
            };
            lauf(el, mal);
            wahl(el, ["Schalter offen", "Schalter zu"], (i) => { zu = i; setze($(s, "#h"), { d: i ? "M92 28H126" : "M92 28L120 6" }); $(s, "#l").innerHTML = lampe(206, 28, i); mal(0); z.innerHTML = i ? "Elektronen laufen <b>außen durch die Lampe</b>, Ionen gehen innen mit." : "Der Weg ist unterbrochen. Alle stehen, die Lampe ist <b>finster</b>."; });
          },
        },
        {
          h: "Dein Handy bestimmt das Tempo",
          t: ["Wie schnell rollen sie hinunter? Das entscheidet nicht der Akku, sondern das Gerät. Es lässt immer nur so viele Elektronen durch, wie es gerade braucht.",
            "Beim Musikhören sind es wenige. Ein Spiel mit hellem Bildschirm braucht viel mehr. Dann laufen in jeder Sekunde mehr Elektronen durch das Kabel, und das linke Zimmer leert sich schneller. Darum hält derselbe Akku einmal den ganzen Tag und einmal nur ein paar Stunden."],
          g(el) {
            const A = [["aus", 0, 0, "Ausgeschaltet läuft <b>fast nichts</b>. Der Akku bleibt so gut wie voll."], ["Musik", 0.05, 1, "Sie sind gemütlich unterwegs. Nach einer Stunde fehlt <b>nur wenig</b>."], ["Video", 0.13, 2, "Der Bildschirm braucht viel, sie laufen <b>schneller</b>."], ["Spiel", 0.32, 4, "Jetzt rasen sie. Nach einer Stunde ist schon <b>die Hälfte</b> drüben."]];
            const s = bild(el, 340, 212, "Handy am Akku, je nach Nutzung laufen die Elektronen schneller", `<path class="lt dick" d="M68 82V28H272V82"/>${akku(72)}<g id="e"></g><g id="h"></g><g id="i"></g>`), z = zeile(el);
            let v = 0, weg = 0, vorher = 0;
            lauf(el, (t) => { weg += (t - vorher) * v; vorher = t; $(s, "#e").innerHTML = Array.from({ length: 9 }, (_, i) => { const [x, y] = strecke(KABEL, ((i + 0.35) / 9 + weg) % 1); return x > 128 && x < 212 ? "" : elektron(x, y); }).join(""); });
            regler(el, { name: "Eine Stunde lang", min: 0, max: 3, wert: 1, text: (i) => A[i][0] }, (i) => {
              v = A[i][1];
              $(s, "#h").innerHTML = `<rect x="130" y="4" width="80" height="48" rx="8" class="fl"/><rect x="137" y="9" width="66" height="38" rx="3" class="${i ? "fc" : "fnacht"}"/>${["", `<path class="lt dick" d="M164 36V18L180 15V33"/><circle cx="160" cy="36" r="5" class="fl"/><circle cx="176" cy="33" r="5" class="fl"/>`, `<path class="fl" d="M162 17L182 28L162 39Z"/>`, `<path class="lt fett" d="M146 28H162M154 20V36"/><circle cx="180" cy="33" r="5" class="fl"/><circle cx="191" cy="23" r="5" class="fl"/>`][i]}`;
              $(s, "#i").innerHTML = Array.from({ length: 8 }, (_, n) => { const d = n >= 8 - A[i][2], k = n >> 2; return paar((d ? RECHTS : LINKS)[k], ZEILEN[n % 4]); }).join("");
              z.innerHTML = A[i][3];
            });
            zeile(el, "Beispiel. Wie viel es wirklich ist, hängt vom Handy und vom Akku ab.");
          },
        },
        {
          h: "Leer heißt: Alle sind unten",
          t: ["Irgendwann sind alle hinübergegangen. Sie sind dort, wo sie hinwollten, und keines drängt mehr irgendwohin. Ohne Drang kein Strom. Dein Handy geht aus.",
            "Kaputt oder verbraucht ist nichts. Der Ball liegt einfach unten am Hang. Steckst du das Ladegerät an, schiebt es die Teilchen wieder hinauf, und alles beginnt von vorne. Das geht viele hundert Mal."],
          g(el) {
            const U = [[272, 144], [296, 144], [320, 144], [284, 123], [308, 123], [296, 102]];
            const s = bild(el, 340, 196, "Sechs Bälle am Hang, einer nach dem anderen rollt hinunter", `${HANG}<g id="i"></g><g id="l"></g>${T(30, 182, "links: voll", "klein")}${T(324, 182, "rechts: leer", "klein ende")}`), z = zeile(el);
            regler(el, { name: "Noch oben", min: 0, max: 6, wert: 6, text: (w) => `${w} von 6` }, (w) => {
              $(s, "#i").innerHTML = Array.from({ length: 6 }, (_, n) => (n < w ? ball(...hang(10 + n * 25), 12) : ball(...U[5 - n], 12))).join("");
              $(s, "#l").innerHTML = lampe(216, 40, w > 0);
              z.innerHTML = w === 6 ? "<b>Voll.</b> Alle sind oben und wollen hinunter." : w ? "Solange noch welche oben sind, <b>kommt Strom</b>." : "<b>Leer.</b> Alle sind unten, keiner drängt mehr. Schieb sie wieder hinauf.";
            });
          },
        },
      ],
      merk: "Die geladenen Teilchen wollen zurück auf die andere Seite. Die Elektronen kommen nur durch das Kabel dorthin. Auf diesem Weg treiben sie dein Gerät an.",
      frage: { f: "Ein voller Akku liegt ohne Gerät in der Lade. Warum ist er nach einem Tag noch fast voll?", a: ["Weil die Elektronen keinen Weg nach drüben haben", "Weil die Teilchen ohne Gerät gar nicht zurückwollen", "Weil die Trennwand sich schließt, wenn er herumliegt"], r: 0, w: "Der Drang zurück ist da, aber der Riegel ist zu. Erst ein angeschlossenes Gerät macht den Weg frei, und dann gehen auch die Ionen mit." },
    },
    {
      titel: "Warum wird er schwächer?",
      schritte: [
        {
          h: "Bei jeder Runde bleibt etwas hängen",
          t: ["Du kennst das von den Socken. Sie wandern zwischen Kasten und Waschmaschine hin und her, und hie und da bleibt eine irgendwo liegen. Nach einer Wäsche merkst du nichts. Nach ein paar Jahren ist die Lade halb leer.",
            "Im Akku wandern die Lithium-Teilchen zwischen zwei Seiten, das kennst du aus Teil 1. Auch hier bleibt jedes Mal ein winziger Teil hängen. Was nicht mehr mitwandert, kann keinen Strom mehr liefern."],
          g(el) {
            let art = 0, n = 2;
            const s = bild(el, 340, 200, "Links Kasten mit Socken und Waschmaschine, oder Akku mit zwei Zimmern", `<g id="h"></g><g id="i"></g>`), z = zeile(el);
            const mal = () => {
              const weg = Math.round(n / 2), da = 12 - weg;
              $(s, "#h").innerHTML = art ? akku(20, 150) : `<path class="lt dick" d="M6 176H334"/><rect x="12" y="20" width="112" height="156" rx="4" class="fd rand"/>${[0, 1, 2, 3].map((i) => `<rect x="18" y="${27 + i * 37}" width="100" height="32" rx="3" class="fp rand"/>`).join("")}<rect x="228" y="62" width="100" height="114" rx="7" class="fp rand"/><circle cx="278" cy="126" r="34" class="fd rand"/><circle cx="278" cy="126" r="24" class="fgp rand"/><path class="lt dick" d="M240 76H262"/><circle cx="312" cy="76" r="5" class="fl"/>`;
              $(s, "#i").innerHTML = Array.from({ length: 12 }, (_, i) => { const r = i >> 2 > 2 ? 0 : Math.floor(i / 3), x = 36 + (i % 3) * 32, y = (art ? 47 : 42) + r * (art ? 32.5 : 37); return i < da ? (art ? ball(x, y, 10) : socke(x, y)) : art ? `<circle cx="134" cy="${42 + (11 - i) * 26}" r="10" class="fd rand voll"/>` : socke(...[[146, 163, -12], [200, 164, 20], [174, 164, 95], [158, 144, 40], [188, 145, -50]][11 - i]); }).join("");
              z.innerHTML = !n ? `Neu: Alle zwölf ${art ? "Teilchen" : "Socken"} sind dabei.` : art ? `<b>${weg} von 12</b> sind hängen geblieben. Sie wandern nicht mehr mit.` : `<b>${weg} von 12</b> sind irgendwo liegen geblieben.`;
            };
            wahl(el, ["Socken", "Akku"], (i) => { art = i; mal(); });
            regler(el, { name: "Viele Runden", min: 0, max: 10, schritt: 2, wert: 4, text: (w) => (w === 0 ? "neu" : w < 5 ? "einige" : w < 9 ? "viele" : "sehr viele") }, (w) => { n = w; mal(); });
            zeile(el, "Vereinfacht und stark übertrieben. In echt ist der Verlust pro Runde winzig.");
          },
        },
        {
          h: "Hängen bleibt es in einer Schicht",
          t: ["Wo liegen die verlorenen Teilchen? Links, wo das Zimmer die Flüssigkeit berührt. Dort reagiert das Lithium mit ihr, und es entsteht eine dünne, feste <b>Schicht</b>. Das Lithium darin steckt für immer fest.",
            "Das passiert schon beim allerersten Laden, und es ist sogar nützlich: Die Schicht hält die Flüssigkeit vom Zimmer fern. Ganz dicht ist sie aber nicht. Darum wächst sie langsam weiter und verschluckt immer mehr Lithium."],
          g(el) {
            const A = [["vor dem Laden", 0, 0, "Noch ist links niemand. Die Flüssigkeit <b>berührt das Zimmer</b> direkt."], ["erstes Laden", 1, 14, "Die Schicht ist da. <b>Eines</b> von zwölf Teilchen steckt schon fest."], ["1 Jahr", 2, 24, "Sie ist ein wenig <b>gewachsen</b>."], ["3 Jahre", 3, 34, "Immer mehr Lithium steckt fest."], ["5 Jahre", 5, 46, "Nur <b>sieben von zwölf</b> wandern noch. Voller wird er nicht mehr."]];
            const s = bild(el, 340, 190, "Linkes Zimmer, daneben wächst eine Schicht in die Flüssigkeit", `<g class="zu"></g><rect x="2" y="8" width="336" height="150" class="fd rand"/>${zimmer(2, 8, 130, 150)}<rect id="d" x="132" y="8" height="150" class="fl"/><g id="i"></g>${T(66, 178, "linkes Zimmer", "klein mitte")}${T(264, 88, "Flüssigkeit", "klein mitte")}<text id="t" y="178" class="klein mitte fett"></text>`), z = zeile(el);
            regler(el, { name: "Alter", min: 0, max: 4, wert: 1, text: (i) => A[i][0] }, (i) => {
              const [, fest, b, t] = A[i];
              setze($(s, "#d"), { width: b }); $(s, "#t").textContent = b ? "Schicht" : ""; setze($(s, "#t"), { x: 152 });
              $(s, "#i").innerHTML = (i ? Array.from({ length: 12 - fest }, (_, n) => ball(28 + (n % 3) * 38, 27 + Math.floor(n / 3) * 37.5, 11)).join("") : "") + Array.from({ length: fest }, (_, n) => `<circle cx="${n1(132 + b / 2 + (b > 30 ? (n % 2 ? 8 : -8) : 0))}" cy="${n1(fest === 1 ? 83 : 26 + (n * 114) / (fest - 1))}" r="${b < 20 ? 6 : 9}" class="fd rand voll"/>`).join("");
              z.innerHTML = t;
            });
            zeile(el, "Beispiel, die Schicht ist stark übertrieben. Die Kreise in der Schicht sind festsitzendes Lithium.");
          },
        },
        {
          h: "Hitze lässt die Schicht schneller wachsen",
          t: ["Warum altert ein Akku schneller als der andere? Ein Hauptgrund ist die Wärme. Wenn es warm ist, läuft fast jede chemische Reaktion schneller ab. Milch wird in der Sonne ja auch schneller sauer als im Kühlschrank.",
            "So ist es auch mit der Schicht. Am wohlsten fühlt sich ein Akku um die 20 Grad. Über 45 Grad altert er deutlich schneller, und das sogar, wenn er nur herumliegt."],
          g(el) {
            const handy = (x, id) => `<rect x="${x - 36}" y="66" width="72" height="112" rx="10" class="fl"/><rect x="${x - 29}" y="76" width="58" height="92" rx="3" class="fc"/><rect id="${id}" x="${x - 29}" y="76" height="92" class="fnacht"/><path id="${id}r" class="lp dick"/>`;
            const s = bild(el, 340, 190, "Zwei Handys, eines im Schatten, eines in der Sonne", `<path class="fb rand" d="M22 52Q84 -14 146 52Z"/><path class="lt dick" d="M84 52V60"/>${handy(84, "a")}${handy(256, "b")}<g id="s"></g>`), z = zeile(el);
            const dick = (id, x, b) => { setze($(s, `#${id}`), { width: b }); setze($(s, `#${id}r`), { d: `M${n1(x - 29 + b)} 76V168` }); };
            dick("a", 84, 7);
            regler(el, { name: "In der Sonne", min: 20, max: 60, schritt: 5, wert: 30, text: (w) => `${w} Grad` }, (w) => {
              dick("b", 256, 7 * 2 ** ((w - 20) / 20)); const r = 12 + (w - 20) * 0.12, n = 8;
              $(s, "#s").innerHTML = `<circle cx="256" cy="32" r="${r}" class="fc rand"/><path class="lc dick" d="${Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, e = r + 5 + (w - 20) * 0.22; return `M${n1(256 + (r + 4) * Math.cos(a))} ${n1(32 + (r + 4) * Math.sin(a))}L${n1(256 + e * Math.cos(a))} ${n1(32 + e * Math.sin(a))}`; }).join("")}"/>`;
              z.innerHTML = w <= 25 ? "Beide gleich: Die Schicht ist <b>dünn</b>." : w < 45 ? "In der Wärme ist die Schicht schon <b>etwas dicker</b>." : "Die Schicht ist <b>viel dicker</b> und hat viel Lithium verschluckt.";
            });
            zeile(el, "Der Streifen am linken Rand vom Bildschirm ist die Schicht. Vereinfachtes Beispiel nach derselben Zeit, im Schatten hat es 20 Grad.");
          },
        },
        {
          h: "Ganz voll und ganz leer strengt ihn an",
          t: ["Denk noch einmal an den Hang aus Teil 2. Die letzten Teilchen hinaufzubringen ist am schwersten, und ganz oben ist der Drang zurück am größten. Dann reagieren sie auch leichter mit dem, was rundherum ist. Ein Akku, der lange randvoll bleibt, altert schneller.",
            "Ganz leer ist auch nicht gut. Beim Liegen verliert er noch ein wenig und sinkt irgendwann tiefer, als er verträgt. Dazwischen geht es ihm am besten."],
          g(el) {
            const s = bild(el, 340, 184, "Akku mit Gesicht, das je nach Ladestand froh oder müde schaut", `<rect x="148" y="6" width="44" height="14" rx="4" class="fl"/><rect x="112" y="18" width="116" height="158" rx="16" class="fp rand"/><clipPath id="akku-gesicht"><rect x="118" y="24" width="104" height="146" rx="11"/></clipPath><rect id="f" x="118" width="104" class="fc" clip-path="url(#akku-gesicht)"/><circle cx="146" cy="84" r="13" class="fp rand"/><circle cx="194" cy="84" r="13" class="fp rand"/><circle id="a" cy="86" r="6" class="fl"/><circle id="b" cy="86" r="6" class="fl"/><path id="m" class="lt fett"/><path id="s" class="lb fett"/>`), z = zeile(el);
            regler(el, { name: "Bleibt so liegen bei", min: 0, max: 100, schritt: 5, wert: 55, text: (w) => `${w} %` }, (w) => {
              const h = 1.46 * w, c = w < 35 ? w / 17.5 - 1 : w > 65 ? 1 - (w - 65) / 17.5 : 1;
              setze($(s, "#f"), { y: 170 - h, height: h }); setze($(s, "#m"), { d: `M144 ${n1(126 - c * 5)}Q170 ${n1(126 + c * 19)} 196 ${n1(126 - c * 5)}` });
              setze($(s, "#a"), { cx: 146 }); setze($(s, "#b"), { cx: 194 }); setze($(s, "#s"), { d: c < -0.3 ? "M92 62L78 54M90 90H74M92 118L78 126M248 62L262 54M250 90H266M248 118L262 126" : "M0 0" });
              z.innerHTML = w > 80 ? "<b>Sehr voll.</b> Bleibt er lange so, altert er schneller." : w <= 15 ? "<b>Fast leer.</b> So sollte er nicht lange liegen bleiben." : w < 30 || w > 70 ? "So geht es noch." : "So liegt er <b>gut</b>.";
            });
            zeile(el, "Vereinfacht. Die Übergänge sind fließend. Es geht ums lange Liegen, nicht um einen Abend mit 100 Prozent.");
          },
        },
        {
          h: "Was ihm guttut",
          t: ["Jetzt kannst du selbst entscheiden. Kühl und halb voll mag er, heiß, randvoll oder ganz leer mag er nicht. Viele Handys haben dafür eine Einstellung, die bei 80 Prozent aufhört zu laden.",
            "Mach dir aber keinen Stress. Auch ein gut behandelter Akku altert. Nach drei bis fünf Jahren kann es so weit sein, dass nur mehr 60 Prozent hineinpassen. Vier Beispiele: gut oder schlecht? Überleg kurz, dann tipp drauf."],
          g(el) {
            const D = [[0, "Hinter der Scheibe wird es im Sommer sehr heiß. Die Schicht wächst schnell."], [1, "Nicht randvoll laden: Der Drang zurück bleibt kleiner, er altert langsamer."], [1, "Den E-Bike-Akku über den Winter kühl und etwa halb voll lagern, aber frostfrei."], [0, "Ganz leer und monatelang vergessen: Da kann er dauerhaft Schaden nehmen."]];
            const s = bild(el, 340, 244, "Vier Situationen zum Antippen", D.map((_, i) => { const x = (i % 2) * 172, y = i > 1 ? 124 : 0; return `<g class="q" transform="translate(${x} ${y})"><rect x="2" y="2" width="164" height="116" rx="8" class="fgp rand"/>${[
              `<circle cx="28" cy="26" r="11" class="fc rand"/><path class="lc dick" d="M28 44V50M46 26H52M41 39L46 44"/><path class="fd rand" d="M18 84L54 34H134L156 84Z"/><path class="fl" d="M8 84H160V92H8Z"/><rect x="84" y="50" width="22" height="34" rx="4" class="fl"/><rect x="88" y="54" width="14" height="25" class="fc"/>${T(84, 109, "Auto im Sommer", "klein mitte")}`,
              `<rect x="62" y="10" width="42" height="72" rx="7" class="fl"/><rect x="67" y="16" width="32" height="60" class="fp"/><rect x="67" y="28" width="32" height="48" class="fc"/><path class="lt dick" d="M83 82V92H130"/>${T(83, 58, "80 %", "klein mitte fett aufc")}${T(84, 109, "Laden gestoppt", "klein mitte")}`,
              `<path class="lt dick" d="M14 86H152"/><rect x="38" y="48" width="92" height="36" rx="7" class="fl"/><rect x="44" y="54" width="80" height="24" class="fp"/><rect x="44" y="54" width="42" height="24" class="fc"/><path class="lt dick" d="M20 12H48V36H20ZM34 12V36M20 24H48"/>${T(100, 38, "15°", "klein mitte")}${T(84, 109, "Keller, halb voll", "klein mitte")}`,
              `<path class="fd rand" d="M12 38H154L146 88H20Z"/><rect x="48" y="50" width="70" height="28" rx="6" class="fl"/><rect x="54" y="56" width="58" height="16" class="fp"/>${T(83, 69, "0 %", "klein mitte fett")}<path class="lt" d="M12 38L34 60M12 38L40 46M12 38L18 66M24 41Q24 48 15 52M33 44Q32 58 17 61"/>${T(84, 109, "Leer in der Lade", "klein mitte")}`][i]}<g class="u" transform="translate(148 20)" opacity="0"><circle r="14" class="fl"/><path class="lp fett" d="${D[i][0] ? "M-7 0L-2 6L7 -5" : "M-5 -5L5 5M5 -5L-5 5"}"/></g></g>`; }).join("")), z = zeile(el, "Was mag der Akku, was nicht? Tipp ein Bild an.");
            tippbar(s, ".q", (i) => { setze($$(s, ".u")[i], { opacity: 1 }); z.innerHTML = `<b>${D[i][0] ? "Gut." : "Schlecht."}</b> ${D[i][1]}`; });
          },
        },
      ],
      paare: [["Ion", "Wandert innen durch die Trennwand"], ["Elektron", "Muss außen durch das Kabel"], ["Ladegerät", "Treibt alles wieder in das linke Zimmer"], ["Schicht", "Hält Lithium für immer fest"]],
      merk: "Mit der Zeit bleibt immer mehr Lithium in einer Schicht stecken. Was festsitzt, kann nicht mehr wandern. Hitze und langes Liegen mit 0 oder 100 Prozent beschleunigen das Altern.",
      frage: { f: "Zwei gleiche Handys, beide zwei Jahre alt. Eines lag oft randvoll in der Sonne. Was ist dort anders?", a: ["Es hat mit der Zeit mehr Elektronen verloren", "Seine Flüssigkeit ist in der Hitze ausgeronnen", "Es kann weniger Lithium hin und her wandern"], r: 2, w: "Hitze und ein randvoller Akku lassen die Schicht schneller wachsen. Das Lithium darin fehlt beim Wandern, also passt weniger hinein." },
    },
  ],
  quellen: [
    ["Basic Thinking: Wie funktionieren Lithium-Ionen-Batterien?", "https://www.basicthinking.de/blog/2025/09/22/wie-funktionieren-lithium-ionen-batterien-2/"],
    ["TU München: Alterungsprozess in Lithium-Ionen-Akkus (Schicht, Temperatur)", "https://www.frm2.tum.de/frm2/ueber-uns/aktuelles-medien/presse/pressemitteilungen/article/ewige-jugend-fuer-batterien-neutronen-klaeren-alterungsprozess-in-lithiumionen-akkus"],
    ["Stiftung Warentest: Akkus sicher und lange nutzen", "https://www.test.de/Akkus-So-koennen-Sie-Akkus-sicher-und-lange-nutzen-5453519-0/"],
    ["Wikipedia: Lithium-Ionen-Akkumulator (Tiefentladung, Selbstentladung, Ladestand)", "https://de.wikipedia.org/wiki/Lithium-Ionen-Akkumulator"],
    ["Netzwelt: 80-Prozent-Grenze beim Laden", "https://www.netzwelt.de/news/257126-handy-akku-ueber-nacht-laden-kaum-genutzte-80-prozent-grenze-rettet-smartphone.html"],
    ["Hubhöhe mit 15 Wattstunden: eigene Rechnung", ""],
  ],
};
