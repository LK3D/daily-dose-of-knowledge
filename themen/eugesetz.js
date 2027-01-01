import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, ruhig, zahl, pfeil, T } from "../grafik.js";

const stern = (x, y, r, k) => `<path class="${k}" d="M${Array.from({ length: 10 }, (_, i) => { const w = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; return `${(x + q * Math.cos(w)).toFixed(1)} ${(y + q * Math.sin(w)).toFixed(1)}`; }).join("L")}Z"/>`;
// Im ganzen Thema gleich: Kommission fc, Parlament fa, Rat fb. y ist die Unterkante der Person.
const mensch = (x, y, k, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${k} rand h" d="M-13 0V-12Q-13 -23 0 -23T13 -12V0Z"/><circle cy="-32" r="9" class="fp rand"/></g>`;
const blatt = (x, y, g = 1, innen = "") => `<g transform="translate(${x} ${y}) scale(${g})"><path class="fp rand" d="M-14 -19H7L14 -12V19H-14Z"/><path class="lt" d="M-8 -9H4M-8 -2H8M-8 5H8"/>${innen}</g>`;
// Zettel mit der Ruhezeit, oben ein Streifen in der Farbe dessen, der zuletzt geschrieben hat
const zettel = (x, y, uhr, k) => `<g transform="translate(${x} ${y})"><rect x="-38" y="-27" width="76" height="54" rx="3" class="fp rand"/><rect x="-38" y="-27" width="76" height="9" rx="3" class="${k} rand"/>${T(0, -3, "Ruhe ab", "klein mitte")}${T(0, 17, `${uhr} Uhr`, "mitte fett")}</g>`;
const note = (x, y) => `<g transform="translate(${x} ${y})"><path class="lt dick" d="M0 0V-15L8 -11"/><ellipse cx="-4" cy="1" rx="5" ry="4" class="fl"/></g>`;
const urteil = (x, y, ja, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><circle r="11" class="${ja ? "fl" : "fp"} rand voll"/><path class="${ja ? "lp" : "lt"} dick" d="${ja ? "M-5 0L-1 4L5 -4" : "M-4 -4L4 4M4 -4L-4 4"}"/></g>`;
// 720 Sitze im Halbkreis, von links nach rechts
const SITZE = (() => { const p = [], r = Array.from({ length: 12 }, (_, i) => 62 + i * 8.4), sum = r.reduce((a, b) => a + b); let rest = 720; r.forEach((q, i) => { const n = i === 11 ? rest : Math.round((720 * q) / sum); rest -= n; for (let k = 0; k < n; k++) { const w = Math.PI - (Math.PI * k) / (n - 1); p.push([170 + q * Math.cos(w) * 1.04, 166 - q * Math.sin(w), w]); } }); return p.sort((a, b) => b[2] - a[2]); })();
// Bevölkerungsanteile in Prozent, Anhang III der Geschäftsordnung des Rates für 2027
const LAND = [["DE", 18.38], ["FR", 15.23], ["IT", 13.17], ["ES", 10.93], ["PL", 8.22], ["RO", 4.2], ["NL", 4.03], ["BE", 2.63], ["PT", 2.52], ["CZ", 2.41], ["SE", 2.33], ["GR", 2.28], ["HU", 2.09], ["AT", 2.03], ["BG", 1.42], ["DK", 1.33], ["FI", 1.24], ["IE", 1.21], ["SK", 1.2], ["HR", 0.85], ["LT", 0.64], ["SI", 0.47], ["LV", 0.41], ["EE", 0.3], ["CY", 0.22], ["LU", 0.15], ["MT", 0.13]];

export const karte = {
  id: "eugesetz", kat: "politik", titel: "Wie entsteht ein EU-Gesetz?", kurz: "EU-Gesetz",
  deckel: `<circle cx="100" cy="100" r="86" class="fnacht rand"/>${Array.from({ length: 12 }, (_, i) => stern(100 + 66 * Math.sin((i * Math.PI) / 6), 100 - 66 * Math.cos((i * Math.PI) / 6), 12, "fc")).join("")}<path class="fp rand" d="M70 62H116L132 78V140H70Z"/><path class="lt dick" d="M82 84H112M82 98H120M82 112H120"/><path class="la fett" d="M84 126L92 132L106 120"/>`,
};

export default {
  stand: "1. Jänner 2027",
  einstieg: "Im EU-Urlaub telefonierst du normalerweise zum selben Preis wie daheim. Und Wegwerfteller aus Plastik kommen nicht mehr neu in die Geschäfte. Beides kommt von EU-Gesetzen. Wer macht die, und wie kommen sie zu uns?",
  schaetz: { f: "Wie viele Monate dauert es im Schnitt vom Vorschlag bis zum fertigen EU-Gesetz, wenn es glatt läuft?", min: 1, max: 60, schritt: 1, r: 18, e: "Monate", w: "Knapp 18 Monate, im Schnitt der Jahre 2014 bis 2019. Gemeint sind Gesetze, bei denen man sich in der ersten Runde einigt. Was eine Runde ist, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Wer schlägt vor, wer entscheidet?",
      schritte: [
        {
          h: "Ein Haus mit 27 Wohnungen",
          t: ["Stell dir ein Haus mit 27 Wohnungen vor. Welche Farbe deine Wand hat, ist deine Sache. Aber das Stiegenhaus benutzen alle. Dafür braucht es eine gemeinsame Hausordnung.",
            "Die EU ist so ähnlich. Sie besteht aus 27 Ländern, und ein EU-Gesetz ist wie eine Hausordnung für alle. Die EU darf aber nur dort Gesetze machen, wo es ihr die Länder in gemeinsamen Verträgen erlaubt haben."],
          g(el) {
            const s = bild(el, 340, 204, "Haus mit Stiegenhaus und 27 Wohnungen", `<path class="fa rand" d="M8 50L40 12H300L332 50Z"/><rect x="18" y="50" width="304" height="146" class="fp rand"/><rect id="st" x="18" y="50" width="56" height="146" class="rand"/><path class="lt dick" d="M26 190H36V176H46V162H56V148H66M66 142H56V128H46V114H36V100H26"/>
              ${Array.from({ length: 27 }, (_, i) => `<rect x="${84 + (i % 9) * 26}" y="${60 + Math.floor(i / 9) * 46}" width="20" height="32" class="w rand"/>`).join("")}<g id="b"></g>`);
            const z = zeile(el), f = ["fa", "fb", "fc", "fd", "fb", "fa", "fd", "fc"];
            wahl(el, ["Wohnungen", "Stiegenhaus"], (i) => {
              $$(s, ".w").forEach((w, j) => setze(w, { class: `${i ? "fp" : f[(j * 3 + Math.floor(j / 9)) % 8]} rand w` }));
              setze($(s, "#st"), { class: `${i ? "fc" : "fp"} rand` }); $(s, "#b").innerHTML = i ? blatt(46, 74, 0.9) : "";
              z.innerHTML = i ? "Was <b>alle</b> benutzen, braucht eine gemeinsame Regel." : "In der eigenen Wohnung <b>entscheidet jeder selbst</b>.";
            });
          },
        },
        {
          h: "Eine schreibt den Entwurf",
          t: ["Im Haus schreibt die Hausverwaltung einen Vorschlag für die neue Regel. In der EU macht das die <b>Europäische Kommission</b>. Aus jedem Land kommt ein Mitglied. Arbeiten sollen sie aber für die ganze EU, nicht für ihr Land.",
            "Andere dürfen sich ein Gesetz wünschen. Den Entwurf vorlegen darf fast immer nur die Kommission. Beschließen darf sie ihn nicht. Das machen zwei andere."],
          g(el) {
            const X = [36, 100, 160], s = bild(el, 340, 206, "Drei Personen links, rechts die Kommission am Schreibtisch", `
              ${[["Menschen", "fd"], ["Parlament", "fa"], ["Rat", "fb"]].map(([n, k], i) => `<g class="t"><rect x="${X[i] - 31}" y="108" width="62" height="96" fill="none" pointer-events="all"/>${mensch(X[i], 182, k, 1.35)}${T(X[i], 200, n, "klein mitte")}</g>`).join("")}
              <g class="t"><rect x="214" y="70" width="124" height="134" fill="none" pointer-events="all"/>${mensch(276, 160, "fc", 1.7)}<path class="fd rand" d="M222 156H330V168H222ZM230 168H240V184H230ZM312 168H322V184H312Z"/>${T(276, 200, "Kommission", "klein mitte")}</g><g id="p"></g>`);
            const z = zeile(el), txt = ["<b>Menschen</b> können Unterschriften sammeln und so um ein Gesetz bitten.", "Das <b>Parlament</b> kann bitten. Den Entwurf schreibt es nicht.", "Auch der <b>Rat</b> kann bitten. Den Entwurf schreibt er nicht.", "Die <b>Kommission</b> schreibt. Jetzt gibt es einen Entwurf."];
            let i = 0, t0 = 0, jetzt = 0;
            const mal = () => {
              const q = ruhig() ? 1 : Math.min(1, (jetzt - t0) / 1.1), e = q * q * (3 - 2 * q);
              if (i === 3) { $(s, "#p").innerHTML = blatt(276, 138 - 96 * e, 0.6 + 0.9 * e); return; }
              const x = X[i] + (262 - X[i]) * e, y = 84 - 42 * e - 30 * Math.sin(Math.PI * e);
              $(s, "#p").innerHTML = `<g transform="translate(${x.toFixed(1)} ${Math.max(20, y).toFixed(1)})"><path class="fp rand" d="M-32 -17H32V13H6L0 23L-6 13H-32Z"/>${T(0, 3, "Bitte!", "mitte fett")}</g>`;
            };
            lauf(el, (t) => { jetzt = t; mal(); });
            const nimm = (n) => { i = n; t0 = jetzt; mal(); z.innerHTML = txt[n]; };
            tippbar(s, ".t", nimm); nimm(0);
            zeile(el, "Tipp alle vier an. Auf die Bitten muss die Kommission antworten, folgen muss sie ihnen nicht.");
          },
        },
        {
          h: "Das Parlament spricht für die Menschen",
          t: ["Im Haus wohnen viele Leute. Sie können nicht alle mitreden, also wählen sie Sprecherinnen und Sprecher. In der EU sind das die Abgeordneten im <b>Europäischen Parlament</b>. Du wählst sie alle fünf Jahre direkt.",
            "Derzeit sitzen dort 720 Abgeordnete, 20 davon kommen aus Österreich. Große Länder haben mehr Sitze als kleine. Darum sagt man: Das Parlament vertritt die Menschen."],
          g(el) {
            const s = bild(el, 340, 190, "720 Sitze im Halbkreis", `<g class="duenn">${SITZE.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.7" class="ss fd"/>`).join("")}</g><text id="n" x="170" y="150" class="mitte riesig"></text>${T(170, 172, "von 720 Sitzen", "klein mitte")}`);
            const z = zeile(el), L = [["Malta", 6], ["Österreich", 20], ["Italien", 76]];
            wahl(el, ["Malta", "Österreich", "Italien"], (k) => { const [n, w] = L[k]; $$(s, ".ss").forEach((c, j) => { const an = j >= 360 - w / 2 && j < 360 + w / 2; setze(c, { class: `ss ${an ? "fa" : "fd"}`, r: an ? 4 : 2.7 }); }); $(s, "#n").textContent = w; z.innerHTML = [`<b>${n}</b> hat am wenigsten Menschen und nur 6 Sitze.`, `<b>${n}</b> hat 20 Sitze.`, `<b>${n}</b> hat viel mehr Menschen und 76 Sitze.`][k]; }, 1);
            zeile(el, "Hier nach Ländern gezeichnet. Im echten Saal sitzt man nach politischer Richtung beisammen.");
          },
        },
        {
          h: "Der Rat spricht für die Länder",
          t: ["Zusätzlich schickt jede Wohnung eine Person, die für die ganze Wohnung spricht. In der EU heißt diese Runde einfach <b>Rat</b>. Aus jedem Land kommt eine Ministerin oder ein Minister, also jemand aus der Regierung. Zusammen sind es 27.",
            "Wer genau kommt, hängt vom Thema ab. Geht es um Umwelt, treffen sich die, die daheim für Umwelt zuständig sind."],
          g(el) {
            const s = bild(el, 340, 216, "Runder Tisch mit 27 Personen von oben", `<ellipse cx="170" cy="98" rx="108" ry="54" class="fd rand"/><g id="i"></g><g id="p"></g>${T(170, 210, "Österreich", "klein mitte fett")}`);
            const z = zeile(el), bilder = [`<g transform="translate(170 100)"><path class="lt fett" d="M0 30V6"/><circle cy="-10" r="24" class="fp rand"/><path class="lt dick" d="M0 8V-12M0 0L10 -8M0 -6L-9 -14"/></g>`, `<g transform="translate(170 100)"><path class="fp rand" d="M-44 14V-2L-28 -6L-16 -24H16L30 -6L44 -2V14Z"/><path class="lt dick" d="M-22 -6H24M2 -24V-6"/><circle cx="-24" cy="15" r="9" class="fl"/><circle cx="24" cy="15" r="9" class="fl"/></g>`, `<path class="fp rand" transform="translate(170 98)" d="M8 -34L-20 6H-2L-10 34L20 -8H2L12 -34Z"/>`];
            let t0 = -9, jetzt = 0, erst = true;
            const mal = () => { const q = ruhig() ? 1 : Math.min(1, (jetzt - t0) / 0.7), f = 1 + 0.35 * (1 - q) * (1 - q);
              $(s, "#p").innerHTML = Array.from({ length: 27 }, (_, i) => { const w = Math.PI / 2 + (i * 2 * Math.PI) / 27, x = 170 + 134 * f * Math.cos(w), y = 98 + 78 * f * Math.sin(w), g = i ? 1 : 1.35; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${g})" opacity="${(0.3 + 0.7 * q).toFixed(2)}"><circle r="10" class="fb rand"/><circle r="5" class="fp rand voll"/></g>`; }).join(""); };
            lauf(el, (t) => { jetzt = t; if (t - t0 < 1) mal(); });
            wahl(el, ["Umwelt", "Verkehr", "Energie"], (i) => { $(s, "#i").innerHTML = bilder[i]; if (!erst) t0 = jetzt; erst = false; mal(); z.innerHTML = `Heute geht es um <b>${["Umwelt", "Verkehr", "Energie"][i]}</b>. Um den Tisch sitzt die Runde, die daheim dafür zuständig ist.`; });
            zeile(el, "Jeder Kreis ist ein Land, unten sitzt Österreich.");
          },
        },
        {
          h: "Beide müssen Ja sagen",
          t: ["Der Entwurf der Kommission wird erst dann zum Gesetz, wenn Parlament und Rat zustimmen. Sagt einer von beiden Nein, gilt nichts.",
            "Warum gleich zwei? Im Parlament haben Länder mit vielen Menschen mehr Sitze. Im Rat hat jedes Land genau einen Platz. Zusammen kommen also beide zu Wort: die Menschen und die Länder. So läuft das übliche Verfahren. Bei einigen Themen, etwa Steuern, gelten andere Regeln."],
          g(el) {
            const s = bild(el, 340, 196, "Parlament links, Rat rechts, dazwischen ein Entwurf", `${[["fa", 58, "Parlament"], ["fb", 282, "Rat"]].map(([k, x, n]) => `<g class="t"><rect x="${x - 56}" y="4" width="112" height="190" fill="none" pointer-events="all"/>${mensch(x - 27, 150, k, 1.15)}${mensch(x + 27, 150, k, 1.15)}${mensch(x, 166, k, 1.4)}<g class="u"></g>${T(x, 188, n, "mitte")}</g>`).join("")}<g id="d"></g><text id="n" x="170" y="172" class="mitte fett"></text>`);
            const z = zeile(el), ja = [true, false];
            const mal = () => {
              $$(s, ".u").forEach((u, i) => { const x = i ? 282 : 58; u.innerHTML = `<rect x="${x - 34}" y="28" width="68" height="36" rx="6" class="${ja[i] ? "fl" : "fp"} rand"/>${T(x, 52, ja[i] ? "Ja" : "Nein", `mittel mitte fett ${ja[i] ? "aufl" : ""}`)}`; });
              const gut = ja[0] && ja[1]; $(s, "#d").innerHTML = blatt(170, 98, 2.3, gut ? stern(6, 12, 9, "fc rand voll") : ""); $(s, "#n").textContent = gut ? "Gesetz" : "Entwurf";
              z.innerHTML = gut ? "Zweimal Ja: Aus dem Entwurf wird ein <b>Gesetz</b>." : ja[0] || ja[1] ? "Nur ein Ja. Das <b>reicht nicht</b>." : "Zweimal Nein. Es bleibt beim Entwurf.";
            };
            tippbar(s, ".t", (i) => { ja[i] = !ja[i]; mal(); }); mal();
            zeile(el, "Tipp links und rechts, um die Stimme zu ändern.");
          },
        },
      ],
      merk: "Die Kommission schreibt den Entwurf. Beschließen müssen ihn zwei: das Parlament für die Menschen und der Rat für die Länder.",
      frage: { f: "Das Europäische Parlament hätte gern ein Gesetz gegen laute Laubbläser. Was kann es tun?", a: ["Das Gesetz allein beschließen", "Die Kommission um einen Entwurf bitten", "Selbst einen Entwurf an den Rat schicken"], r: 1, w: "Wünschen darf es sich das Gesetz, den Entwurf muss aber die Kommission vorlegen. Danach brauchen Parlament und Rat beide ein Ja." },
    },
    {
      titel: "Wie einigen sie sich?",
      schritte: [
        {
          h: "Der Entwurf wandert hin und her",
          t: ["In Teil 1 hat die Kommission einen Entwurf geschrieben, Parlament und Rat müssen Ja sagen. Meistens wollen aber beide etwas ändern, und selten dasselbe.",
            "Nehmen wir eine Hausordnung. Im Entwurf steht: Ruhe ab 22 Uhr. Das Parlament ändert auf 21 Uhr, der Rat auf 23 Uhr. Gültig wird aber nur ein Text, dem beide zustimmen. Also geht er wieder zurück. Nach spätestens drei Runden ist er beschlossen oder gescheitert."],
          g(el) {
            const P = [[170, 116], [122, 140], [218, 140], [122, 140]], K = ["fc", "fa", "fb", "fb"], U = [22, 21, 23, 23];
            const s = bild(el, 340, 206, "Ein Zettel wandert zwischen Kommission, Parlament und Rat", `${mensch(170, 62, "fc", 1.3)}${T(206, 48, "Kommission", "klein")}${mensch(46, 184, "fa", 1.7)}${mensch(294, 184, "fb", 1.7)}${T(46, 202, "Parlament", "klein mitte")}${T(294, 202, "Rat", "klein mitte")}<g id="z"></g>`);
            const z = zeile(el); let i = 0, x = 170, y = 116;
            const mal = () => { $(s, "#z").innerHTML = zettel(x.toFixed(1), y.toFixed(1), U[i], K[i]); };
            lauf(el, () => { const [a, b] = P[i]; if (Math.abs(a - x) + Math.abs(b - y) < 0.3) return; x += (a - x) * 0.14; y += (b - y) * 0.14; mal(); });
            regler(el, { name: "Weg des Entwurfs", min: 0, max: 3, wert: 0, text: (w) => ["Start", "Parlament", "Rat", "2. Runde"][w] }, (w) => { i = w; if (ruhig()) [x, y] = P[i]; mal(); z.innerHTML = ["Die Kommission schlägt <b>22 Uhr</b> vor.", "Das Parlament ändert auf <b>21 Uhr</b> und gibt weiter.", "Der Rat will <b>23 Uhr</b>. Keine Einigung in der ersten Runde.", "<b>Zweite Runde:</b> Das Parlament kann 23 Uhr annehmen, ablehnen oder wieder ändern."][w]; });
            zeile(el, "Erfundenes Beispiel. Die EU regelt keine Ruhezeiten in Häusern.");
          },
        },
        {
          h: "Drei setzen sich an einen Tisch",
          t: ["Zettel hin- und herschicken dauert. Schneller geht es, wenn man miteinander redet. Darum treffen sich einige Leute aus Parlament, Rat und Kommission und suchen einen Kompromiss. Weil es drei sind, heißt so ein Treffen <b>Trilog</b>.",
            "Beschlossen ist damit noch nichts, es ist nur Vorarbeit. Aber man einigt sich oft früh: Von 2014 bis 2019 waren rund neun von zehn EU-Gesetzen nach der ersten Runde fertig."],
          g(el) {
            const s = bild(el, 340, 204, "Parlament, Kommission und Rat an einem Tisch, darüber ihre Zettel", `${mensch(52, 162, "fa", 1.5)}${mensch(170, 162, "fc", 1.5)}${mensch(288, 162, "fb", 1.5)}<rect x="10" y="158" width="320" height="14" rx="3" class="fd rand"/>${T(52, 194, "Parlament", "klein mitte")}${T(170, 194, "Kommission", "klein mitte")}${T(288, 194, "Rat", "klein mitte")}<g id="z"></g>`);
            const z = zeile(el); let a = 21, b = 23;
            const mal = () => {
              const d = Math.abs(a - b), zu = d === 0;
              $(s, "#z").innerHTML = zu ? `${zettel(170, 44, a, "fd")}${urteil(112, 44, true)}${urteil(228, 44, true)}` : zettel(122 - (d - 1) * 20, 44, a, "fa") + zettel(218 + (d - 1) * 20, 44, b, "fb");
              z.innerHTML = zu ? `Beide sagen ${a} Uhr. <b>Ein gemeinsamer Text</b> liegt auf dem Tisch.` : `Noch <b>${d} ${d === 1 ? "Stunde" : "Stunden"}</b> auseinander. Kein gemeinsamer Text.`;
            };
            regler(el, { name: "Parlament will", min: 20, max: 24, wert: 21, text: (w) => `${w} Uhr` }, (w) => { a = w; mal(); });
            regler(el, { name: "Rat will", min: 20, max: 24, wert: 23, text: (w) => `${w} Uhr` }, (w) => { b = w; mal(); });
            zeile(el, "Die Kommission vermittelt dabei. Echte Gesetze haben natürlich viele strittige Punkte.");
          },
        },
        {
          h: "Zählt man Wohnungen oder Menschen?",
          t: ["Der gemeinsame Text liegt da, jetzt stimmen beide darüber ab. Im Parlament ist das meist einfach: Es braucht mehr Ja als Nein.",
            "Im Rat ist es kniffliger, denn die Länder sind verschieden groß. Im Haus wäre das so: Zählt jede Wohnung gleich viel, überstimmen drei Singles zwei große Familien. Zählt jeder Mensch, bestimmen die zwei Familien allein. Beides kann sich unfair anfühlen."],
          g(el) {
            const N = [6, 5, 1, 1, 1], B = [100, 88, 44, 44, 44], ja = [false, false, true, true, true]; let x = 10, m = 0;
            const X = B.map((b) => { const q = x; x += b; return q; });
            const leute = (i) => Array.from({ length: N[i] }, (_, k) => { const r = Math.floor(k / 3), n = Math.min(3, N[i] - r * 3); return mensch(X[i] + B[i] / 2 + ((k % 3) - (n - 1) / 2) * 27, r ? 146 : N[i] > 3 ? 112 : 146, "fp", 0.72); }).join("");
            const s = bild(el, 340, 196, "Haus mit zwei Familien und drei Singles", `<path class="fa rand" d="M2 38L34 8H306L338 38Z"/>${N.map((_, i) => `<g class="w"><rect x="${X[i]}" y="38" width="${B[i]}" height="114" class="rand r"/>${leute(i)}<g class="u"></g></g>`).join("")}<text id="j" x="96" y="182" class="gross mitte"></text><text id="n" x="244" y="182" class="gross mitte"></text>`);
            const z = zeile(el);
            const mal = () => {
              $$(s, ".w").forEach((g, i) => { const f = ja[i] ? "fb" : "fd"; setze($(g, ".r"), { class: `${m ? "fp" : f} rand r` }); $$(g, ".h").forEach((h) => setze(h, { class: `${m ? f : "fp"} rand h` })); $(g, ".u").innerHTML = urteil(X[i] + B[i] / 2, 56, ja[i], 0.95); });
              const zl = (w) => N.reduce((q, n, i) => q + (ja[i] === w ? (m ? n : 1) : 0), 0), a = zl(true), b = zl(false); $(s, "#j").textContent = `${a}× Ja`; $(s, "#n").textContent = `${b}× Nein`;
              z.innerHTML = `Gezählt werden <b>${m ? "Menschen" : "Wohnungen"}</b>. ${a > b ? "Das <b>Ja</b> gewinnt." : a < b ? "Das <b>Nein</b> gewinnt." : "Es steht gleich."}`;
            };
            tippbar(s, ".w", (i) => { ja[i] = !ja[i]; mal(); });
            wahl(el, ["Wohnungen", "Menschen"], (i) => { m = i; mal(); });
            zeile(el, "Tipp auf eine Wohnung, um ihre Stimme zu ändern.");
          },
        },
        {
          h: "Im Rat zählt darum beides",
          t: ["Die Lösung: Man zählt zweimal. Mindestens 55 Prozent der Länder müssen Ja sagen, also 15 von 27. Und in diesen Ländern müssen mindestens 65 Prozent aller Menschen der EU leben. Das nennt man <b>doppelte Mehrheit</b>.",
            "Große Länder brauchen also kleine, und kleine brauchen große. Dazu kommt eine Zusatzregel: Sind weniger als vier Länder dagegen, ist der Text auf jeden Fall angenommen."],
          g(el) {
            const s = bild(el, 340, 190, "Zwei Streifen: oben 27 Länder, unten alle Menschen der EU", `${T(4, 17, "Länder", "fett")}${T(4, 109, "Menschen", "fett")}<text id="a" x="336" y="17" class="ende"></text><text id="b" x="336" y="109" class="ende"></text><g id="s"></g>${[[15 / 27, 24, "nötig: 15 Länder"], [0.65, 116, "nötig: 65 Prozent"]].map(([q, y, t]) => `<path class="lt fett" d="M${4 + 332 * q} ${y - 2}V${y + 44}"/>${T(4 + 332 * q, y + 60, t, "klein mitte")}`).join("")}`);
            const z = zeile(el); let klein = 0, n = 5;
            const mal = () => {
              const L = klein ? [...LAND].reverse() : LAND, p = L.slice(0, n).reduce((q, l) => q + l[1], 0), ok = [n >= 15, p >= 65]; let x = 4;
              $(s, "#s").innerHTML = L.map(([k, a], i) => { const b = (332 * a) / 100.02, f = i < n ? "fb" : "fd", r = `<rect x="${(4 + (i * 332) / 27).toFixed(1)}" y="24" width="${(332 / 27).toFixed(1)}" height="40" class="${f} rand"/><rect x="${x.toFixed(1)}" y="116" width="${b.toFixed(1)}" height="40" class="${f} rand"${b < 6 ? ' style="stroke-width:.5"' : ""}/>${b > 25 ? T((x + b / 2).toFixed(1), 141, k, `klein mitte ${i < n ? "aufb" : ""}`) : ""}`; x += b; return r; }).join("");
              $(s, "#a").textContent = `${n} sagen Ja`; $(s, "#b").textContent = `${zahl(Math.min(100, p), 0)} Prozent`;
              z.innerHTML = ok[0] && ok[1] ? "<b>Angenommen:</b> genug Länder und genug Menschen." : 27 - n < 4 ? "<b>Angenommen:</b> Nur drei Länder sind dagegen, hier greift die Zusatzregel." : ok[1] ? "<b>Abgelehnt:</b> genug Menschen, aber zu wenige Länder." : ok[0] ? "<b>Abgelehnt:</b> genug Länder, aber zu wenige Menschen." : "<b>Abgelehnt:</b> Es fehlen Länder und Menschen.";
            };
            wahl(el, ["Große zuerst", "Kleine zuerst"], (i) => { klein = i; mal(); });
            regler(el, { name: "Ja-Stimmen", min: 0, max: 27, wert: 5, text: (w) => `${w} ${w === 1 ? "Land" : "Länder"}` }, (w) => { n = w; mal(); });
            zeile(el, "DE, FR, IT, ES und PL sind die fünf größten Länder: Deutschland, Frankreich, Italien, Spanien und Polen. Werte für 2027.");
          },
        },
      ],
      merk: "Parlament und Rat müssen denselben Text beschließen. Den suchen sie meist vorher am gemeinsamen Tisch. Im Rat müssen genug Länder zustimmen, in denen auch genug Menschen leben.",
      frage: { f: "Die 14 größten Länder sagen im Rat Ja, die 13 kleineren Nein. In den 14 leben rund 90 Prozent der Menschen. Ist der Text angenommen?", a: ["Ja, 90 Prozent sind weit über 65", "Ja, 14 von 27 ist die Mehrheit", "Nein, es fehlt noch ein Land"], r: 2, w: "Beide Zählungen müssen passen. Menschen sind es genug, Länder nicht: Nötig wären 15, es sind nur 14. Auch die Zusatzregel hilft nicht, denn es sind mehr als drei dagegen." },
    },
    {
      titel: "Wie kommt es zu uns?",
      schritte: [
        {
          h: "Manche Gesetze gelten überall direkt",
          t: ["In Teil 2 haben sich Parlament und Rat geeinigt. Jetzt muss das Gesetz noch bei dir ankommen. Dafür gibt es vor allem zwei Wege.",
            "Der erste ist wie ein Aushang im Stiegenhaus: Da steht die fertige Regel, und ab einem festen Tag gilt sie in jeder Wohnung gleich. So ein EU-Gesetz heißt <b>Verordnung</b>. Der Nationalrat in Wien muss sie nicht noch einmal beschließen."],
          g(el) {
            const X = [48, 130, 211, 292], s = bild(el, 340, 202, "Ein Aushang oben, darunter vier Wohnungen", `${zettel(170, 33, 22, "fc")}${X.map((x) => `<rect x="${x - 38}" y="92" width="76" height="102" class="fd rand"/>${mensch(x - 14, 194, "fp", 1.15)}`).join("")}<path class="lt dick" d="M170 60V76M${X[0]} 92V76H${X[3]}V92M${X[1]} 76V92M${X[2]} 76V92"/><g id="i"></g>`);
            const z = zeile(el);
            regler(el, { name: "Tag", min: -3, max: 2, wert: -2, text: (w) => (w < 0 ? `noch ${-w} ${w === -1 ? "Tag" : "Tage"}` : w ? `${w} ${w === 1 ? "Tag" : "Tage"} danach` : "es geht los") }, (w) => {
              $(s, "#i").innerHTML = X.map((x, i) => (w < 0 ? note(x + 10, 126 + (i % 2) * 8) + note(x + 26, 146 - (i % 2) * 8) : `${blatt(x + 18, 122, 0.95)}`)).join("");
              z.innerHTML = w < 0 ? "Beschlossen ist die Regel schon, aber sie gilt <b>noch nicht</b>." : "Jetzt gilt sie <b>in allen Wohnungen zugleich</b>, Wort für Wort.";
            });
            zeile(el, "Gezeichnet sind vier von 27 Wohnungen.");
          },
        },
        {
          h: "Beispiel: Telefonieren im Urlaub",
          t: ["Du fährst nach Italien, und dein Handy wechselt in ein fremdes Netz. Früher kostete das extra. Seit Juni 2017 zahlst du auf normalen Reisen in der EU denselben Preis wie daheim.",
            "Das regelt eine Verordnung. Der Grund ist einleuchtend: So ein Anruf betrifft immer mehrere Länder zugleich. Mit 27 verschiedenen Regeln müsstest du vor jeder Reise nachlesen, was gilt."],
          g(el) {
            const s = bild(el, 340, 196, "Ein Handy reist von Österreich nach Italien", `<g class="zu"></g><path class="fd rand" d="M-4 160L44 88L72 124L96 96L142 160Z"/><path class="fb" d="M236 150Q256 142 276 150T316 150T356 150V172H236Z"/><path class="lt dick" d="M0 160H240"/><path class="fp rand" d="M166 92H174V160H166Z"/><path class="fa rand" d="M166 92H174V104H166ZM166 116H174V128H166ZM166 140H174V152H166Z"/>${T(74, 184, "Österreich", "mitte")}${T(262, 190, "Italien", "mitte")}<g id="h"></g>`);
            const z = zeile(el); let alt = 0, w = 80;
            const mal = () => {
              const x = 34 + w * 2.3, weg = x > 170, n = alt && weg ? 6 : 2;
              $(s, "#h").innerHTML = `<g transform="translate(${x.toFixed(1)} 72)"><rect x="-22" y="-44" width="44" height="82" rx="7" class="fl"/><rect x="-17" y="-36" width="34" height="62" class="fp"/><path class="lt dick" d="M-10 2V8M-3 -4V8M4 -10V8M11 -16V8"/>${Array.from({ length: n }, (_, i) => `<path class="${i < 2 ? "fc" : "fa"} rand" d="M30 ${36 - i * 11}V${27 - i * 11}H64V${36 - i * 11}Z"/>`).join("")}</g>`;
              z.innerHTML = !weg ? "Noch daheim: der normale Preis." : alt ? "Hinter der Grenze kam früher ein <b>Aufschlag</b> dazu." : "In Italien bleibt es beim <b>Preis von daheim</b>.";
            };
            wahl(el, ["Heute", "Früher"], (i) => { alt = i; mal(); });
            regler(el, { name: "Reise", min: 0, max: 100, wert: 80, text: (v) => (34 + v * 2.3 > 170 ? "in Italien" : "in Österreich") }, (v) => { w = v; mal(); });
            zeile(el, "Die Münzen sind nur ein Zeichen, keine echten Preise. Wer das Handy über Monate mehr im Ausland nutzt als daheim, zahlt eventuell doch einen Aufschlag.");
          },
        },
        {
          h: "Manche geben nur das Ziel vor",
          t: ["Der zweite Weg: Im Stiegenhaus hängt nur ein Ziel. Nach 22 Uhr soll es leise sein. Wie du das schaffst, ist deine Sache. Kopfhörer, Teppich, Polster, alles erlaubt.",
            "So ein EU-Gesetz heißt <b>Richtlinie</b>. Sie richtet sich an die Länder, nicht an dich. Jedes Land schreibt dazu ein eigenes Gesetz und hat dafür eine Frist. Erst das gilt dann normalerweise für dich."],
          g(el) {
            const X = [60, 170, 280], an = [true, false, false];
            const s = bild(el, 340, 206, "Ein Ziel oben, darunter drei laute Wohnungen", `<rect x="78" y="4" width="184" height="32" rx="4" class="fp rand"/><rect x="78" y="4" width="12" height="32" class="fc rand"/>${T(176, 25, "Ziel: nachts leise", "mitte fett")}${X.map((x) => `<g class="w"><rect x="${x - 52}" y="52" width="104" height="146" class="fd rand r"/><g class="i"></g></g>`).join("")}`);
            const z = zeile(el), n = ["Kopfhörer statt Lautsprecher", "Ein Teppich unter den Stiefeln", "Ein Polster auf der Trommel"], laut = (x) => note(x - 16, 92) + note(x + 8, 82) + note(x + 30, 96);
            const ding = [
              (x, a) => `${mensch(x - 18, 198, "fp", 1.7)}${a ? `<path class="la fett" d="M${x - 34} 143A17 17 0 0 1 ${x - 2} 143"/><rect x="${x - 39}" y="138" width="10" height="17" rx="4" class="fa rand"/><rect x="${x - 7}" y="138" width="10" height="17" rx="4" class="fa rand"/>` : ""}<rect x="${x + 16}" y="150" width="30" height="48" class="fp rand"/><circle cx="${x + 31}" cy="163" r="6" class="fl"/><circle cx="${x + 31}" cy="182" r="10" class="fl"/>`,
              (x, a) => `${a ? `<rect x="${x - 46}" y="186" width="92" height="12" rx="4" class="fa rand"/>` : ""}${[-34, 6].map((d) => `<path transform="translate(${x + d} ${a ? 186 : 198})" class="fl" d="M0 -52H17V-18Q32 -16 32 -6V0H0Z"/>`).join("")}`,
              (x, a) => `<path class="fp rand" d="M${x - 32} 150V186Q${x} 200 ${x + 32} 186V150Z"/><path class="lt dick" d="M${x - 32} 152L${x - 16} 190L${x} 158L${x + 16} 190L${x + 32} 152"/><ellipse cx="${x}" cy="150" rx="32" ry="10" class="fp rand"/>${a ? `<rect x="${x - 36}" y="126" width="72" height="24" rx="11" class="fa rand"/>` : `<path class="lt fett" d="M${x - 6} 146L${x - 30} 116M${x + 8} 146L${x + 32} 116"/>`}`];
            const mal = () => $$(s, ".w .i").forEach((g, i) => { g.innerHTML = ding[i](X[i], an[i]) + (an[i] ? urteil(X[i], 78, true, 1.1) : laut(X[i])); });
            const sag = (i) => { const k = an.filter(Boolean).length; z.innerHTML = k === 3 ? "Drei Wege, <b>ein Ziel erreicht</b>: Im Haus ist es leise." : an[i] ? `<b>${n[i]}:</b> Hier ist es jetzt leise.` : "Hier ist es wieder laut, das Ziel ist verfehlt."; };
            tippbar(s, ".w", (i) => { an[i] = !an[i]; mal(); sag(i); }); mal(); sag(0);
            zeile(el, "Tipp auf die Wohnungen. Jede steht für ein Land.");
          },
        },
        {
          h: "Beispiel: Plastikteller",
          t: ["2019 beschloss die EU eine Richtlinie gegen Plastikmüll. Darin stand: Teller, Besteck und Strohhalme aus Einwegplastik sollen nicht mehr auf den Markt kommen.",
            "Für Österreich war damit noch ein Schritt nötig. Das Parlament in Wien änderte ein österreichisches Gesetz, das Abfallwirtschaftsgesetz. Was verboten wird, hatte die EU hier schon genau vorgegeben. Die Strafen dafür legt jedes Land selbst fest."],
          g(el) {
            const s = bild(el, 340, 208, "Von der EU über Österreich bis ins Geschäft", `<path class="lt dick" d="M4 180H336"/><rect x="14" y="96" width="84" height="84" class="fd rand"/><circle cx="56" cy="130" r="25" class="fnacht rand"/>${Array.from({ length: 12 }, (_, i) => stern(56 + 18 * Math.sin((i * Math.PI) / 6), 130 - 18 * Math.cos((i * Math.PI) / 6), 4.2, "fc")).join("")}<rect x="48" y="162" width="16" height="18" class="fl"/>
              <path class="fd rand" d="M122 118L168 94L214 118Z"/><rect x="128" y="168" width="80" height="12" class="fd rand"/>${[134, 153, 172, 191].map((x) => `<rect x="${x}" y="118" width="11" height="50" class="fp rand"/>`).join("")}
              <path class="fd rand" d="M240 96H330V180H240Z"/><path class="fp rand" d="M246 128H324V134H246ZM246 164H324V170H246Z"/><path class="fa rand" d="M234 80H336V98H234Z"/>${T(56, 200, "EU", "mitte")}${T(168, 200, "Österreich", "mitte")}${T(284, 200, "Geschäft", "mitte")}<g id="i"></g>`);
            const z = zeile(el);
            regler(el, { name: "Weg der Regel", min: 0, max: 2, wert: 0, text: (w) => ["EU", "Österreich", "Geschäft"][w] }, (w) => {
              const teller = [[262, 127], [300, 127], [262, 163]].map(([x, y]) => [0, 1, 2, 3].map((k) => `<path class="fp rand" d="M${x - 14} ${y - 5 - k * 5}H${x + 14}L${x + 8} ${y - k * 5}H${x - 8}Z"/>`).join("")).join("") + `<path class="lt dick" d="M288 163V144M294 163V144M300 163V144M306 163V144M312 163V144"/>`;
              $(s, "#i").innerHTML = `${blatt(56, 46, 1.6)}${w ? `${pfeil(90, 46, 130, 46)}${blatt(168, 46, 1.6, `<rect x="-14" y="-19" width="28" height="7" class="fa rand"/>`)}` : ""}${w > 1 ? `${pfeil(202, 46, 232, 70)}<path class="lt dick" d="M262 152L274 164M274 152L262 164M294 110L306 122M306 110L294 122"/>` : teller}`;
              z.innerHTML = ["Die <b>Richtlinie</b> steht. Im Geschäft ist noch alles beim Alten.", "Österreich macht daraus ein <b>eigenes Gesetz</b>.", "Jetzt gilt es. Einwegteller aus Plastik <b>kommen nicht mehr nach</b>."][w];
            });
            zeile(el, "Vereinfacht. Was schon auf Lager war, durfte noch verkauft werden.");
          },
        },
      ],
      paare: [["Kommission", "schreibt den Entwurf"], ["Trilog", "Treffen zu dritt für einen gemeinsamen Text"], ["Verordnung", "gilt in allen 27 Ländern direkt"], ["Richtlinie", "gibt ein Ziel vor, jedes Land macht sein Gesetz"]],
      merk: "Eine Verordnung gilt in allen EU-Ländern direkt, wie ein Aushang im Stiegenhaus. Eine Richtlinie gibt nur das Ziel vor. Jedes Land macht daraus ein eigenes Gesetz.",
      frage: { f: "Die EU beschließt eine Richtlinie für leisere Züge. Was braucht es, damit sie in Österreich wirkt?", a: ["Ein eigenes österreichisches Gesetz", "Nur einen Aushang in allen Ländern", "Noch ein Ja der Kommission in Brüssel"], r: 0, w: "Eine Richtlinie gibt nur das Ziel vor, hier: leisere Züge. Wie das gehen soll, regelt Österreich selbst. Nur eine Verordnung würde direkt gelten." },
    },
  ],
  quellen: [
    ["Europäische Union: Die Europäische Kommission", "https://european-union.europa.eu/institutions-law-budget/institutions-and-bodies/institutions-and-bodies-profiles/european-commission_de"],
    ["Parlament Österreich: Das Europäische Parlament", "https://www.parlament.gv.at/eu-internationales/europaeische-union/institutionen/das-europaeische-parlament"],
    ["Europäisches Parlament: Gesetzgebung, Runden und Dauer", "https://www.europarl.europa.eu/about-parliament/de/parliaments-powers/legislative-powers"],
    ["Rat der EU: Qualifizierte Mehrheit", "https://www.consilium.europa.eu/de/council-eu/voting-system/qualified-majority/"],
    ["Rat der EU: Bevölkerungszahlen für 2027 (Dokument 14916/26)", "https://data.consilium.europa.eu/doc/document/ST-14916-2026-INIT/en/pdf"],
    ["Europäische Union: Arten von Rechtsvorschriften", "https://european-union.europa.eu/institutions-law-budget/law/types-legislation_de"],
    ["Wikipedia: European Union roaming regulations", "https://en.wikipedia.org/wiki/European_Union_roaming_regulations"],
    ["Umweltministerium: Einwegkunststoff-Richtlinie in Österreich", "https://www.bmluk.gv.at/themen/abfall-und-kreislaufwirtschaft/abfallrecht/einwegkunststoffrichtlinie.html"],
    ["Summen der Bevölkerungsanteile: eigene Rechnung", ""],
  ],
};
