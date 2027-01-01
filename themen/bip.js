import { $, $$, bild, zeile, regler, wahl, setze, tippbar, zahl, T } from "../grafik.js";

const euro = (x, y, r = 11, f = "fc") => `<g transform="translate(${x} ${y})"><circle r="${r}" class="${f} rand voll"/><path class="lt dick" transform="scale(${r / 11})" d="M4.500 -4.500A6 6 0 1 0 4.500 4.500M-7 -1.500H1M-7 1.500H1"/></g>`;
/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const ort = (x, y, k, i) => `<g transform="translate(${x} ${y}) scale(${k})">${i}</g>`;
const semmel = (x, y, k = 1) => ort(x, y, k, `<ellipse rx="19" ry="12" class="fc rand"/><path class="lt" d="M0 -2Q-8 -10 -13 -8M0 -2Q2 -10 8 -11M0 -2Q10 -4 17 0M0 -2Q4 6 2 11M0 -2Q-9 2 -15 6"/>`);
const schere = (x, y, k = 1) => ort(x, y, k, `<circle cx="-9" cy="11" r="5.500" class="lt dick"/><circle cx="9" cy="11" r="5.500" class="lt dick"/><path class="lt dick" d="M-6 6L9 -15M6 6L-9 -15"/>`);
const auto = (x, y, k = 1) => ort(x, y, k, `<path class="fb rand" d="M-28 8V-2Q-27 -6 -18 -7L-10 -17H10L18 -7Q28 -6 28 0V8Z"/><path class="fp rand" d="M-12 -7L-7 -13H-1V-7ZM3 -7V-13H8L13 -7Z"/><circle cx="-15" cy="9" r="6" class="fl"/><circle cx="15" cy="9" r="6" class="fl"/>`);
const moped = (x, y, k = 1) => ort(x, y, k, `<path class="lt fett" d="M-18 10L-10 -6H6L16 10M10 -2L4 -16H13"/><path class="fd rand" d="M-20 -8Q-12 -14 -2 -8V-3H-20Z"/><circle cx="-18" cy="11" r="8" class="fp rand"/><circle cx="17" cy="11" r="8" class="fp rand"/>`);
const handy = (x, y, k = 1) => ort(x, y, k, `<rect x="-11" y="-19" width="22" height="38" rx="4" class="fl"/><rect x="-8" y="-14" width="16" height="26" class="fp"/>`);
const aehre = (x, y, k = 1) => ort(x, y, k, `<path class="lt dick" d="M0 16V-8"/>${[-8, -2, 4].map((v) => `<ellipse cx="-5" cy="${v}" rx="5.500" ry="3.200" class="fa rand voll" transform="rotate(35 -5 ${v})"/><ellipse cx="5" cy="${v}" rx="5.500" ry="3.200" class="fa rand voll" transform="rotate(-35 5 ${v})"/>`).join("")}`);
const sack = (x, y, k = 1) => ort(x, y, k, `<path class="fb rand" d="M-11 -9Q0 -14 11 -9Q17 4 13 15H-13Q-17 4 -11 -9Z"/><path class="lt" d="M-10 -5Q0 -9 10 -5"/>`);
const mensch = (x, y, k = 1, f = "fb") => ort(x, y, k, `<path class="${f} rand" d="M-9 22V6Q-9 -2 0 -2Q9 -2 9 6V22Z"/><circle cy="-9" r="7" class="fp rand"/>`);
// Kassazettel mit gezackter Unterkante
const zettel = (x, y, b, h) => { const n = 7, d = b / n; return `<path class="fp rand" d="M${x} ${y}H${x + b}V${y + h}${Array.from({ length: n }, (_, i) => `L${(x + b - d * (i + 0.5)).toFixed(1)} ${y + h + 7}L${(x + b - d * (i + 1)).toFixed(1)} ${y + h}`).join("")}Z"/>`; };
const ja = (x, y) => `<circle cx="${x}" cy="${y}" r="10" class="fb rand voll"/><path class="lt dick" d="M${x - 5} ${y}L${x - 1} ${y + 4}L${x + 5} ${y - 4}"/>`;
const nein = (x, y) => `<circle cx="${x}" cy="${y}" r="10" class="fp rand voll"/><path class="lt dick" d="M${x - 4} ${y - 4}L${x + 4} ${y + 4}M${x + 4} ${y - 4}L${x - 4} ${y + 4}"/>`;
const TEIL = [10, 10, 30], FT = ["a", "b", "c"], BETRIEB = ["Bauernhof", "Mühle", "Bäckerei"];

export const karte = {
  id: "bip", kat: "geld", titel: "Was sagt das BIP eigentlich?", kurz: "BIP",
  deckel: `<circle cx="52" cy="26" r="11" class="fd rand"/><circle cx="74" cy="18" r="8" class="fd rand"/><path class="fd rand" d="M34 46H58V110H34Z"/><path class="fb rand" d="M16 176V96L58 74V96L100 74V96L142 74V96L184 74V176Z"/><path class="fp rand" d="M30 118H52V136H30ZM30 146H52V164H30Z"/><circle cx="124" cy="132" r="48" class="fc rand"/><path class="lt sehrfett" d="M144 112A28 28 0 1 0 144 152M88 125H128M88 139H128"/>`,
};

export default {
  einstieg: "Steigt das BIP, freuen sich die Nachrichten. Sinkt es, reden viele von einer Rezession. Aber was wird da überhaupt zusammengezählt, und was fehlt?",
  schaetz: { f: "Alles, was 2025 in Österreich erzeugt wurde, gleichmäßig auf alle Menschen aufgeteilt: Wie viele Euro wären das pro Person?", min: 10000, max: 100000, schritt: 100, r: 56300, e: "Euro", w: "Rund 56.300 Euro. Das ist kein Lohn. Was da gezählt wird, erfährst du in Teil 1, und was die Zahl verschweigt, in Teil 3." },
  teile: [
    {
      titel: "Was wird da gezählt?",
      schritte: [
        {
          h: "Semmeln und Haarschnitte, zusammen in Euro",
          t: ["Stell dir ein kleines Dorf vor. An einem Tag macht die Bäckerin 100 Semmeln, der Friseur schneidet fünf Köpfe, und die Werkstatt repariert ein Auto. Wie viel hat das Dorf zusammen geschafft?",
            "Stückzahlen kann man da nicht addieren, das wären Äpfel und Birnen. Aber alles hat einen Preis, und Euro kann man zusammenzählen. Genau das ist die Idee beim BIP: ein einziger großer Kassazettel für das ganze Land."],
          g(el) {
            const r = [["100", "50 €"], ["5", "150 €"], ["1", "200 €"]], y = [40, 92, 144];
            const s = bild(el, 340, 218, "Semmeln, Schere und Auto, daneben ein Kassazettel", `${semmel(44, 40, 1.35)}${schere(44, 92, 1.15)}${auto(44, 144, 1.1)}${["Semmeln", "Haarschnitte", "Reparatur"].map((n, i) => T(84, y[i] + 5, n)).join("")}${zettel(196, 8, 136, 192)}<path class="lt" d="M208 164H320"/>${y.map((v, i) => `<text id="w${i}" x="318" y="${v + 6}" class="mittel ende"></text>`).join("")}${T(210, 189, "Summe", "fett")}<text id="su" x="318" y="190" class="mittel ende fett"></text>`);
            const z = zeile(el);
            wahl(el, ["In Stück", "In Euro"], (i) => { r.forEach((v, j) => { $(s, `#w${j}`).textContent = v[i]; }); $(s, "#su").textContent = i ? "400 €" : "?"; z.innerHTML = i ? "In Euro geht es: Das Dorf hat Dinge um <b>400 Euro</b> geschafft." : "100 plus 5 plus 1 sind 106. Aber <b>106 was?</b> Das sagt nichts."; });
            zeile(el, "Erfundene Preise.");
          },
        },
        {
          h: "Es zählt, was neu und hier entsteht",
          t: ["Nicht alles, was verkauft wird, kommt auf den Zettel. Verkaufst du dein altes Moped, entsteht ja kein neues. Es wechselt nur den Besitzer. Gezählt wird, was in diesem Jahr neu dazukommt.",
            "Und es muss im Land entstehen. Dabei geht es um den Ort, nicht um den Pass: Fährt die Mechanikerin jeden Tag über die Grenze zu uns, zählt ihre Arbeit bei uns."],
          g(el) {
            const d = [["Semmeln", 1, semmel(52, 38, 1.3), "Heuer gebacken, hier im Dorf: <b>zählt</b>."], ["altes Moped", 0, moped(52, 40, 1.25), "Schon vor Jahren gebaut: <b>zählt nicht</b> noch einmal."], ["Reparatur", 1, auto(52, 42, 1.2), "Die Mechanikerin wohnt im Ausland, arbeitet aber hier: <b>zählt</b>."], ["neues Handy", 0, handy(52, 38, 1.15), "In Asien gebaut, also zählt es <b>dort</b>. Hier zählt nur, was das Geschäft daran verdient."]], p = [[2, 6], [112, 6], [2, 106], [112, 106]], da = new Set();
            const s = bild(el, 340, 208, "Vier Dinge und ein Kassazettel", `${d.map(([n, , i], j) => `<g class="k"><g transform="translate(${p[j][0]} ${p[j][1]})"><rect width="104" height="94" rx="8" class="fd rand"/>${i}${T(52, 84, n, "klein mitte")}<g class="m"></g></g></g>`).join("")}${zettel(230, 6, 108, 186)}${T(284, 30, "BIP", "mitte fett")}<path class="lt" d="M240 40H328"/><g id="l"></g>`);
            const z = zeile(el);
            const nimm = (i) => {
              da.add(i);
              $$(s, ".k").forEach((g, j) => { $(g, ".m").innerHTML = da.has(j) ? (d[j][1] ? ja(90, 14) : nein(90, 14)) : ""; setze($(g, "rect"), { class: `${da.has(j) && d[j][1] ? "fp" : "fd"} rand` }); });
              $(s, "#l").innerHTML = [...da].filter((j) => d[j][1]).map((j, k) => T(242, 64 + k * 26, d[j][0])).join("");
              z.innerHTML = d[i][3];
            };
            tippbar(s, ".k", nimm); nimm(0);
            zeile(el, "Tipp die anderen drei an. Was kommt auf den Zettel?");
          },
        },
        {
          h: "In der Semmel steckt schon das Mehl",
          t: ["Jetzt kommt eine Falle. Der Bauer verkauft Getreide an die Mühle. Die Mühle verkauft Mehl an die Bäckerei. Die Bäckerei verkauft dir eine Semmel. Das sind drei Verkäufe.",
            "Schreibt man alle drei auf den Zettel, steht das Getreide dreimal dort: einmal allein, einmal im Mehl und einmal in der Semmel. Die Summe wird zu groß, denn am Ende ist ja nur eine Semmel da."],
          g(el) {
            const K = 1.9, Y = 168, X = [8, 86, 164];
            const s = bild(el, 340, 222, "Drei Verkäufe und ihre Summe", `<path class="lt" d="M2 ${Y}H230M262 ${Y}H338"/><g id="g"></g>${aehre(36, 188, 0.85)}${sack(114, 188, 0.85)}${semmel(192, 188, 0.85)}${BETRIEB.map((n, i) => T(X[i] + 28, 218, n, "klein mitte")).join("")}${T(300, 190, "Summe", "mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Verkäufe", min: 1, max: 3, wert: 1, text: (w) => `${w} von 3` }, (w) => {
              let o = "", ys = Y, sum = 0;
              for (let i = 0; i < w; i++) {
                let y = Y, p = 0;
                for (let j = 0; j <= i; j++) { const h = TEIL[j] * K; y -= h; ys -= h; p += TEIL[j]; o += `<rect x="${X[i]}" y="${y}" width="56" height="${h}" class="f${FT[j]} rand"/><rect x="272" y="${ys}" width="56" height="${h}" class="f${FT[j]} rand"/>`; }
                sum += p; o += T(X[i] + 28, y - 7, `${p} Cent`, "klein mitte fett");
              }
              $(s, "#g").innerHTML = o + T(300, ys - 3, `${sum} Cent`, "klein mitte fett");
              z.innerHTML = ["Der Bauer verkauft Getreide um <b>10 Cent</b>.", "Im Mehl um 20 Cent steckt das <b>Getreide</b> schon drin.", "Zusammen 80 Cent, aber die Semmel kostet nur 50. Da ist etwas <b>mehrfach gezählt</b>."][w - 1];
            });
            zeile(el, "Gleiche Farbe heißt: Es ist derselbe Teil. Erfundene Preise.");
          },
        },
        {
          h: "Jeder zählt nur seinen eigenen Teil",
          t: ["Die Lösung: Jeder Betrieb schreibt nur auf, was er selbst dazugegeben hat. Die Mühle kauft Getreide um 10 Cent und verkauft Mehl um 20. Ihr eigener Teil sind also 10 Cent. Das nennt man <b>Wertschöpfung</b>.",
            "Zählt man nur diese Teile zusammen, kommt genau der Preis der fertigen Semmel heraus. Nichts ist doppelt, und nichts fehlt."],
          g(el) {
            const K = 1.9, Y = 168, X = [8, 86, 164], ab = [0, 10, 20];
            const s = bild(el, 340, 222, "Die eigenen Teile der drei Betriebe wandern auf einen Stapel", `<path class="lt" d="M2 ${Y}H230M262 ${Y}H338"/><rect x="268" y="${Y - 50 * K - 4}" width="64" height="${50 * K + 4}" class="lt punktiert"/>${T(300, Y - 50 * K - 12, "50 Cent", "klein mitte fett")}${TEIL.map((t, i) => `<g class="t"><rect width="56" height="${t * K}" class="f${FT[i]} rand"/>${T(28, (t * K) / 2 + 4.5, `+${t}`, `klein mitte fett auf${FT[i]}`)}</g>`).join("")}${aehre(36, 188, 0.85)}${sack(114, 188, 0.85)}${semmel(192, 188, 0.85)}${BETRIEB.map((n, i) => T(X[i] + 28, 218, n, "klein mitte")).join("")}${T(300, 190, "Semmel", "mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Zusammenschieben", min: 0, max: 100, schritt: 2, wert: 0, text: (w) => (w === 0 ? "einzeln" : w < 100 ? "unterwegs" : "ein Stapel") }, (w) => {
              const hoch = Math.min(1, w / 35), quer = Math.max(0, (w - 35) / 65);
              $$(s, ".t").forEach((g, i) => setze(g, { transform: `translate(${(X[i] + (272 - X[i]) * quer).toFixed(1)} ${(Y - (TEIL[i] + ab[i] * hoch) * K).toFixed(1)})` }));
              z.innerHTML = w < 100 ? "Bei jedem Betrieb steht nur, was er <b>selbst dazugibt</b>: 10, 10 und 30 Cent." : "10 plus 10 plus 30 sind <b>50 Cent</b>. Genau so viel kostet die Semmel.";
            });
            zeile(el, "Vereinfacht: ohne Steuern, und der Bauernhof kauft nichts zu.");
          },
        },
        {
          h: "Alle eigenen Teile zusammen sind das BIP",
          t: ["Macht man das ein Jahr lang im ganzen Land, hat man das <b>BIP</b>. Auch die Arbeit in Schulen und Spitälern gehört dazu. Die drei Buchstaben stehen für <b>Bruttoinlandsprodukt</b>, und das lange Wort sagt, was drinsteckt. Tipp seine Teile an.",
            "2025 waren es in Österreich rund 518 Milliarden Euro. Ob das gut ist, sieht man der Zahl allein nicht an. Dafür braucht man die vom Jahr davor."],
          g(el) {
            const d = [["Brutto", `<path class="fd rand" d="M18 30H88V104H18Z"/><rect x="28" y="56" width="50" height="38" rx="4" class="fl"/><path class="lc dick" d="M36 86Q40 70 46 84Q52 64 58 84Q64 72 70 86"/><circle cx="32" cy="43" r="4" class="fl"/><circle cx="46" cy="43" r="4" class="fl"/><path class="lt dick" d="M88 34L74 44L82 52L70 62"/>`, "<b>Brutto</b> heißt ohne Abzug. Der Ofen ist nach einem Jahr abgenützt, aber das zieht man hier nicht ab."], ["inlands", `<path class="fb rand" d="M10 74Q14 54 34 58Q44 36 66 42Q92 36 96 62Q100 88 76 92Q58 106 40 94Q12 98 10 74Z"/><path class="fp rand" d="M34 84V66L49 54L64 66V84Z"/><path class="lt dick" d="M46 84V73H53V84"/>`, "<b>Inland</b> heißt: Es muss hier bei uns entstanden sein."], ["produkt", `${semmel(36, 50, 1.1)}${schere(78, 52, 1)}${auto(54, 88, 1)}`, "<b>Produkt</b> ist alles Erzeugte: Dinge, aber auch Arbeit für andere, etwa ein Haarschnitt."]];
            const s = bild(el, 340, 168, "Das Wort Bruttoinlandsprodukt in drei Teilen", d.map(([n, i], j) => `<g class="k"><g transform="translate(${2 + j * 114} 4)"><rect width="108" height="158" rx="10" class="fp rand"/>${i}<text x="54" y="144" class="mittel mitte fett">${n}</text></g></g>`).join(""));
            const z = zeile(el);
            const nimm = (i) => { $$(s, ".k").forEach((g, j) => { setze($(g, "rect"), { class: `${i === j ? "fa" : "fp"} rand` }); setze($(g, "text"), { class: `mittel mitte fett ${i === j ? "aufa" : ""}` }); }); z.innerHTML = d[i][2]; };
            tippbar(s, ".k", nimm); nimm(2);
          },
        },
      ],
      merk: "Das BIP ist der Wert von allem, was in einem Jahr im Land neu entsteht. Damit nichts doppelt zählt, nimmt man von jedem Betrieb nur den eigenen Teil.",
      frage: { f: "Eine Tischlerin kauft Holz um 200 Euro und baut daraus einen Tisch. Den verkauft sie um 500. Was trägt sie selbst zum BIP bei?", a: ["500 Euro, den Preis vom Tisch", "300 Euro, ihren eigenen Teil", "700 Euro, Holz und Tisch"], r: 1, w: "Das Holz hat schon der Betrieb gezählt, der es verkauft hat. Von ihr kommt nur der Rest dazu: 500 minus 200." },
    },
    {
      titel: "Mehr erzeugt oder nur teurer?",
      schritte: [
        {
          h: "Zwölf statt zehn Euro kann zweierlei heißen",
          t: ["In Teil 1 haben wir alles in Euro auf einen Kassazettel geschrieben. Das hat einen Haken. Nimm eine kleine Bäckerei: Voriges Jahr standen 10 Euro am Zettel, heuer sind es 12. Wurde mehr gebacken?",
            "Vielleicht. Vielleicht kostet die Semmel aber einfach mehr. Beides ergibt dieselbe Summe. Satt wirst du nur von mehr Semmeln, nicht von einem höheren Preis."],
          g(el) {
            const s = bild(el, 340, 196, "Kassazettel mit 12 Euro und daneben die Semmeln dahinter", `${zettel(4, 8, 104, 168)}${T(56, 36, "voriges Jahr", "klein mitte")}${T(56, 62, "10 €", "gross mitte")}<path class="lt" d="M16 84H96"/>${T(56, 112, "heuer", "klein mitte")}${T(56, 142, "12 €", "gross mitte")}<rect x="126" y="8" width="210" height="176" rx="10" class="fd rand"/><g id="g"></g>`);
            const z = zeile(el);
            wahl(el, ["Summe", "Fall A", "Fall B"], (i) => {
              const n = [0, 12, 10][i];
              $(s, "#g").innerHTML = i ? Array.from({ length: n }, (_, k) => semmel(156 + (k % 4) * 50, 42 + Math.floor(k / 4) * 36, 1.05)).join("") + T(231, 166, `${n} Semmeln zu ${i === 1 ? "1,00" : "1,20"} €`, "mitte fett") : `<text x="231" y="112" class="riesig mitte">?</text>`;
              z.innerHTML = ["Was hinter den 12 Euro steckt, sieht man <b>nicht</b>.", "Zwei Semmeln mehr, Preis wie früher: Es wurde <b>mehr gebacken</b>.", "Gleich viele Semmeln wie früher: Sie sind nur <b>teurer</b>."][i];
            });
            zeile(el, "Erfundenes Beispiel. Voriges Jahr: 10 Semmeln zu 1 Euro.");
          },
        },
        {
          h: "Der Trick: mit alten Preisen rechnen",
          t: ["Wie trennt man das? Man tut so, als wären die Preise gleich geblieben. Man nimmt also die Semmeln von heuer, aber den Preis vom vorigen Jahr. Wächst die Summe dann immer noch, wurde wirklich mehr gebacken.",
            "Diese Rechnung mit alten Preisen heißt <b>real</b>. Nimmt man einfach die Preise von heuer, heißt sie <b>nominal</b>. Nominal kann also steigen, obwohl keine einzige Semmel dazugekommen ist."],
          g(el) {
            let menge = 10, preis = 120; const H = 0.85, Y = 186;
            const s = bild(el, 340, 214, "Über jeder Semmel steht ihr Preis als Säule", `<path class="lt" d="M4 ${Y}H336"/><g id="g"></g><rect x="6" y="6" width="16" height="16" class="fa rand"/><rect x="25" y="6" width="16" height="16" class="fc rand"/><text id="n" x="48" y="19"></text><rect x="25" y="28" width="16" height="16" class="fc rand"/><text id="r" x="48" y="41"></text>`);
            const z = zeile(el);
            const mal = () => {
              const alt = 100 * H, neu = (preis - 100) * H;
              $(s, "#g").innerHTML = Array.from({ length: menge }, (_, i) => { const x = 8 + i * 23.4; return `<rect x="${x}" y="${Y - alt}" width="20" height="${alt}" class="fc rand"/>${neu ? `<rect x="${x}" y="${Y - alt - neu}" width="20" height="${neu}" class="fa rand"/>` : ""}${semmel(x + 10, 200, 0.52)}`; }).join("");
              $(s, "#n").innerHTML = `nominal: <tspan class="fett">${zahl((menge * preis) / 100, 2)} €</tspan>`; $(s, "#r").innerHTML = `real: <tspan class="fett">${zahl(menge, 2)} €</tspan>`;
              z.innerHTML = menge === 10 ? (preis === 100 ? "Alles wie voriges Jahr: 10 Semmeln zu 1 Euro." : "Nur teurer: Nominal steigt, real bleibt es bei <b>10 Euro</b>.") : preis === 100 ? "Mehr Semmeln, gleicher Preis: Beides wächst <b>gleich stark</b>." : "Mehr Semmeln und höherer Preis. Real zählt <b>nur das Mehr an Semmeln</b>.";
            };
            regler(el, { name: "Preis pro Semmel", min: 100, max: 150, schritt: 10, wert: 120, text: (w) => `${zahl(w / 100, 2)} €` }, (w) => { preis = w; mal(); });
            regler(el, { name: "Gebackene Semmeln", min: 10, max: 14, wert: 10 }, (w) => { menge = w; mal(); });
            zeile(el, "Erfundenes Beispiel. Unten der alte Preis, oben drauf die Teuerung.");
          },
        },
        {
          h: "2025 war das meiste nur teurer",
          t: ["Jetzt mit echten Zahlen. Österreichs BIP war 2025 nominal um 3,6 Prozent höher als im Jahr davor. Das klingt ordentlich. Rechnet man mit den alten Preisen, bleiben aber nur 0,7 Prozent übrig.",
            "Der Großteil vom Zuwachs kam also von höheren Preisen. Nur der kleine Rest war wirklich mehr. Darum solltest du bei jeder Meldung zum BIP zuerst fragen: nominal oder real?"],
          g(el) {
            const s = bild(el, 340, 190, "Aus 1000 Euro werden 1036, dargestellt als Geldscheine und Münzen", `${T(4, 16, "2024: 1.000 €", "klein fett")}${Array.from({ length: 10 }, (_, i) => `<g transform="translate(${4 + i * 33} 26)"><rect width="30" height="44" rx="3" class="fd rand"/>${T(15, 27, "100", "klein mitte")}</g>`).join("")}<text id="t" x="4" y="98" class="klein fett"></text><g id="g"></g>`);
            const z = zeile(el);
            wahl(el, ["Nominal", "Real"], (i) => {
              $(s, "#g").innerHTML = Array.from({ length: 36 }, (_, k) => { const x = 16 + (k % 12) * 28, y = 120 + Math.floor(k / 12) * 27, echt = k < 7; return i && !echt ? `<circle cx="${x}" cy="${y}" r="11" class="fa rand voll" opacity=".25"/>` : euro(x, y, 11); }).join("");
              $(s, "#t").textContent = i ? "davon wirklich mehr erzeugt: 7 €" : "2025 zusätzlich: 36 €";
              z.innerHTML = i ? "Nur <b>7 Euro</b> bleiben. Die blassen Münzen sind bloß höhere Preise." : "Auf 1.000 Euro kommen <b>36 dazu</b>. Aber woher?";
            });
            zeile(el, "Österreichs BIP, umgerechnet auf 1.000 Euro im Jahr 2024 und gerundet.");
          },
        },
        {
          h: "Wird es länger weniger, heißt das Rezession",
          t: ["Sagen die Nachrichten „Die Wirtschaft wächst“, meinen sie meist das reale BIP. Man rechnet es auch für jedes Vierteljahr aus. Geht es einmal ein wenig zurück, kann das Zufall sein.",
            "Schrumpft es zwei Vierteljahre hintereinander, spricht man üblicherweise von einer <b>Rezession</b>. Viele fürchten sie, denn wer weniger erzeugt, braucht oft weniger Leute. In Österreich war das reale BIP sowohl 2023 als auch 2024 kleiner als im Jahr davor."],
          g(el) {
            const v = [7, 8, 7, 8, 7, 6], tx = ["So viel bäckt das Dorf am Anfang.", "Mehr als im Vierteljahr davor: Die Wirtschaft <b>wächst</b>.", "Einmal weniger. Das ist <b>noch keine</b> Rezession.", "Schon geht es wieder hinauf.", "Wieder weniger. Jetzt kommt es auf das nächste Vierteljahr an.", "Zweimal hintereinander weniger: Das ist eine <b>Rezession</b>."];
            const s = bild(el, 340, 196, "Semmelstapel für sechs Vierteljahre", `<path class="lt" d="M4 168H336"/><g id="g"></g>${v.map((_, i) => T(32 + i * 55.5, 187, `${i + 1}.`, "mitte")).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Vierteljahr", min: 1, max: 6, wert: 2, text: (w) => `${w}.` }, (w) => {
              $(s, "#g").innerHTML = v.slice(0, w).map((n, i) => { const x = 32 + i * 55.5, oben = 168 - n * 17, r = i ? Math.sign(n - v[i - 1]) : 0; return `${w === 6 && i > 3 ? `<rect x="${x - 26}" y="${oben - 30}" width="52" height="${198 - oben}" rx="6" class="fd"/>` : ""}${Array.from({ length: n }, (_, k) => semmel(x, 158 - k * 17, 0.95)).join("")}${r ? `<path class="${r > 0 ? "fb" : "fa"} rand" d="${r > 0 ? `M${x - 9} ${oben - 8}H${x + 9}L${x} ${oben - 22}Z` : `M${x - 9} ${oben - 22}H${x + 9}L${x} ${oben - 8}Z`}"/>` : ""}`; }).join("");
              z.innerHTML = tx[w - 1];
            });
            zeile(el, "Erfundenes Beispiel. Gezählt sind Semmeln, also ist es real.");
          },
        },
      ],
      merk: "Nominal heißt mit den Preisen von heuer, real mit den alten Preisen. Nur wenn das reale BIP steigt, wurde wirklich mehr erzeugt.",
      frage: { f: "Ein Friseur nimmt heuer 10 Prozent mehr ein. Er hat aber genauso viele Köpfe geschnitten wie voriges Jahr. Was heißt das real?", a: ["Real ist nichts dazugekommen", "Real sind es 10 Prozent mehr", "Real ist es weniger geworden"], r: 0, w: "Gleich viele Haarschnitte mal alter Preis ergibt dieselbe Summe wie voriges Jahr. Gestiegen ist nur der Preis, also nur der nominale Wert." },
    },
    {
      titel: "Was sagt das BIP nicht?",
      schritte: [
        {
          h: "Ohne Rechnung steht nichts am Zettel",
          t: ["In Teil 1 war das BIP ein Kassazettel für das ganze Land. Auf so einem Zettel steht aber fast nur, wofür jemand bezahlt. Kochst, putzt oder pflegst du daheim selbst, taucht das nicht auf.",
            "Macht genau dasselbe ein bezahlter Dienst, zählt es plötzlich mit. Die Arbeit ist gleich geblieben, neu ist nur die Rechnung. Das BIP steigt also, obwohl nicht mehr getan wurde."],
          g(el) {
            const r = [["Kochen", `<path class="fa rand" d="M-20 -8H20V10q0 6 -6 6H-14q-6 0 -6 -6Z"/><path class="lt dick" d="M-25 -8H25M-6 -14H6M-8 -22q4 -4 0 -9M4 -20q4 -4 0 -9"/>`], ["Putzen", `<path class="lt fett" d="M16 -28L-2 -2"/><path class="fa rand" d="M-8 -7L5 2L-2 16Q-14 14 -20 4Z"/><path class="fb rand" d="M6 -2H26L23 16H9Z"/>`], ["Kinder", `<path class="fb rand" d="M-22 0H-4V16H-22Z"/><path class="fa rand" d="M-2 0H16V16H-2Z"/><path class="fd rand" d="M-13 -18H5V-2H-13Z"/><circle cx="24" cy="8" r="8" class="fc rand voll"/>`], ["Pflege", `<path class="lt fett" d="M-27 -14V16M27 0V16"/><rect x="-27" y="0" width="54" height="9" class="fb rand"/><path class="fa rand" d="M-8 0Q8 -14 27 0Z"/><circle cx="-16" cy="-7" r="7" class="fp rand"/>`]], an = new Set(), p = [[10, 60], [108, 60], [10, 130], [108, 130]];
            const s = bild(el, 340, 214, "Haus mit vier Zimmern, daneben ein Kassazettel", `<path class="fb rand" d="M0 62L108 8L216 62Z"/>${r.map(([n, i], j) => `<g class="z"><rect x="${p[j][0]}" y="${p[j][1]}" width="98" height="70" class="fp rand"/><g transform="translate(${p[j][0] + 44} ${p[j][1] + 35}) scale(.88)">${i}</g>${T(p[j][0] + 49, p[j][1] + 65, n, "klein mitte")}<g class="m">${euro(p[j][0] + 83, p[j][1] + 15)}</g></g>`).join("")}${zettel(226, 34, 110, 160)}${T(281, 56, "BIP", "mitte fett")}<path class="lt" d="M236 64H326M236 164H326"/><g id="g"></g>`);
            const z = zeile(el);
            const mal = () => {
              $$(s, ".z").forEach((g, i) => { setze(g.children[0], { class: `${an.has(i) ? "fd" : "fp"} rand` }); setze($(g, ".m"), { opacity: an.has(i) ? 1 : 0 }); });
              $(s, "#g").innerHTML = [...an].map((i, k) => T(236, 84 + k * 22, r[i][0], "klein") + T(326, 84 + k * 22, "20 €", "klein ende")).join("") + T(326, 184, `${an.size * 20} €`, "mittel ende fett");
              z.innerHTML = an.size ? `Immer noch dieselbe Arbeit. Aber jetzt stehen <b>${an.size * 20} Euro</b> im BIP.` : "Viel Arbeit, alles selbst gemacht. Im BIP steht dafür <b>nichts</b>.";
            };
            tippbar(s, ".z", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(); }); mal();
            zeile(el, "Tipp auf ein Zimmer, um jemanden dafür zu bezahlen. Erfundene Preise.");
          },
        },
        {
          h: "Ein Schaden wird nicht abgezogen",
          t: ["Stell dir vor, ein Hochwasser zerstört ein Haus. Vom Kassazettel wird dafür nichts abgezogen, denn Verluste stehen dort nicht. Kommt danach die Baufirma, schreibt sie eine Rechnung, und das BIP steigt.",
            "Dabei ist am Ende nur wieder da, was vorher schon da war. Mit der Natur ist es ähnlich: Was eine Fabrik erzeugt, zählt mit. Dass der Fluss daneben schmutzig wird, steht nicht am Zettel."],
          g(el) {
            const s = bild(el, 340, 204, "Haus am Fluss und ein Kassazettel", `<g class="zu"></g><path class="lt dick" d="M0 150H214"/><g id="h"></g><path id="w" class="fb rand"/>${zettel(226, 14, 110, 170)}${T(281, 38, "BIP", "mitte fett")}<path class="lt" d="M236 48H326M236 146H326"/>${T(236, 72, "Alltag", "klein")}${T(326, 72, "100 €", "klein ende")}<g id="g"></g>`);
            const z = zeile(el);
            const heil = `<path class="fd rand" d="M70 150V88H160V150Z"/><path class="fa rand" d="M58 90L115 44L172 90Z"/><path class="fp rand" d="M82 104H104V124H82Z"/><path class="fl" d="M122 150V112H144V150Z"/>`, kaputt = `<path class="fd rand" d="M70 150V96L88 104L100 92V150Z"/><path class="fd rand" d="M128 150V120L142 108L160 116V150Z"/><path class="fa rand" d="M74 82L112 62L126 84L96 100Z" transform="rotate(14 100 82)"/><path class="lt dick" d="M100 128L128 134M150 92L176 84"/>`;
            wahl(el, ["Vorher", "Flut", "Danach"], (i) => {
              $(s, "#h").innerHTML = (i === 1 ? kaputt : heil) + (i === 2 ? `<g transform="translate(28 112)">${mensch(0, 16, 1, "fc")}<path class="fa rand" d="M-9 6Q0 -7 9 6Z"/></g>` : "");
              setze($(s, "#w"), { d: i === 1 ? "M-4 132Q12 124 28 132T60 132T92 132T124 132T156 132T188 132T214 132V206H-4Z" : "M-4 176Q12 170 28 176T60 176T92 176T124 176T156 176T188 176T214 176V206H-4Z" });
              $(s, "#g").innerHTML = (i === 2 ? T(236, 96, "Baufirma", "klein") + T(326, 96, "30 €", "klein ende") : "") + T(326, 170, i === 2 ? "130 €" : "100 €", "mittel ende fett");
              z.innerHTML = ["Ein Haus am Fluss, und am Zettel stehen <b>100 Euro</b>.", "Das Haus ist zerstört. Am Zettel steht davon <b>nichts</b>.", "Das Haus steht wieder wie vorher, das BIP ist <b>um 30 Euro höher</b>."][i];
            });
            zeile(el, "Erfundene Zahlen, vereinfacht: Müssen Betriebe wegen der Flut zusperren, drückt das sehr wohl aufs BIP.");
          },
        },
        {
          h: "Viele Leute schaffen zusammen mehr",
          t: ["Deutschland hat ein viel größeres BIP als Österreich. Kein Wunder, dort leben auch viel mehr Menschen. Zum Vergleichen teilt man das BIP darum durch alle Einwohner, vom Baby bis zur Uroma. Das ist das <b>BIP pro Kopf</b>.",
            "In Österreich waren es 2025 rund 56.300 Euro. Ein Lohn ist das nicht. Es ist nur die große Summe, auf dem Papier in gleiche Stücke geschnitten."],
          g(el) {
            const M = (x, y) => `<circle cx="${x}" cy="${y}" r="6.500" class="fc rand voll"/>`, dorf = [[10, 12, 50, [14, 12, 10, 8, 6]], [4, 246, 24, [6, 6, 5, 4, 3]]];
            const s = bild(el, 340, 190, "Zwei Dörfer mit Menschen und Münzen", `<path class="lt" d="M2 160H212M232 160H338"/>${dorf.map(([n, x]) => Array.from({ length: n }, (_, i) => mensch(x + 9 + i * 20 + (n === 4 ? 2 + i * 4 : 0), 138, 0.9, "fb")).join("")).join("")}${T(107, 180, "großes Dorf", "klein mitte")}${T(285, 180, "kleines Dorf", "klein mitte")}<g id="g"></g>`);
            const z = zeile(el);
            wahl(el, ["Zusammen", "Pro Kopf"], (i) => {
              $(s, "#g").innerHTML = dorf.map(([n, x, sum, reihen], d) => { const m = d ? 285 : 107; return (i ? Array.from({ length: n }, (_, p) => Array.from({ length: sum / n }, (_, k) => M(x + 9 + p * 20 + (d ? 2 + p * 4 : 0), 114 - k * 12)).join("")).join("") + T(m, 22, `je ${sum / n}`, "mittel mitte fett") : reihen.map((c, k) => Array.from({ length: c }, (_, j) => M(m + (j - (c - 1) / 2) * 13.5, 112 - k * 13)).join("")).join("") + T(m, 32, `${sum}`, "mittel mitte fett")); }).join("");
              z.innerHTML = i ? "Pro Kopf liegt das <b>kleine Dorf vorne</b>: sechs Münzen statt fünf." : "Zusammen hat das <b>große Dorf</b> mehr Münzen: 50 statt 24.";
            });
            zeile(el, "Erfundenes Beispiel.");
          },
        },
        {
          h: "Der Durchschnitt verrät nicht, wer was hat",
          t: ["Gleiche Stücke gibt es eben nur auf dem Papier. Fünf Leute haben zusammen 30 Münzen, im Schnitt also sechs. Das stimmt, wenn alle sechs haben. Es stimmt aber auch, wenn eine Person fast alles hat.",
            "Dem Durchschnitt siehst du den Unterschied nicht an. Beim BIP pro Kopf ist es genauso. Wer wie viel vom Kuchen bekommt, muss man extra nachschauen."],
          g(el) {
            const Y = 158, H = 5.3, X = [34, 102, 170, 238, 306];
            const s = bild(el, 340, 206, "Fünf Menschen mit unterschiedlich hohen Münzstapeln", `<path class="lt" d="M4 ${Y}H336"/>${X.map((x) => mensch(x, 181, 0.95, "fb")).join("")}<g id="g"></g><path class="lt dick punktiert" d="M4 ${Y - 6 * H}H336"/>${T(336, Y - 6 * H - 50, "Durchschnitt: 6", "klein ende fett")}<path class="lt" d="M300 ${Y - 6 * H - 44}V${Y - 6 * H - 6}M295 ${Y - 6 * H - 13}L300 ${Y - 6 * H - 5}L305 ${Y - 6 * H - 13}"/>`);
            const z = zeile(el);
            regler(el, { name: "Münzen der Person links", min: 6, max: 26, schritt: 4, wert: 14 }, (w) => {
              const a = (30 - w) / 4;
              $(s, "#g").innerHTML = X.map((x, i) => Array.from({ length: i ? a : w }, (_, k) => `<rect x="${x - 19}" y="${(Y - (k + 1) * H).toFixed(1)}" width="38" height="${H}" rx="2" class="fc rand"/>`).join("")).join("");
              z.innerHTML = w === 6 ? "Alle haben sechs. Der Durchschnitt passt <b>für jeden</b>." : `Eine Person hat ${w}, die anderen ${a === 1 ? "nur noch eine" : `je ${a}`}. Der Durchschnitt ist <b>immer noch sechs</b>.`;
            });
            zeile(el, "Erfundenes Beispiel, keine Aussage über Österreich.");
          },
        },
        {
          h: "Wozu das BIP trotzdem gut ist",
          t: ["Ein Kassazettel ist nicht falsch, nur weil etwas darauf fehlt. Man darf ihn bloß nicht alles fragen. Ob im Land mehr oder weniger erzeugt wird als voriges Jahr, zeigt das BIP recht gut. Darum schauen Politik und Firmen darauf.",
            "Ob die Menschen gesund und zufrieden sind, zeigt es nicht. Dafür braucht es andere Zahlen daneben. Was meinst du: Welche Fragen kann das BIP beantworten?"],
          g(el) {
            const d = [["Wie viel erzeugt?", 1, `${semmel(36, 34, 0.95)}${auto(72, 40, 0.8)}`, "Ja, <b>genau das</b> zählt das BIP zusammen."], ["Zufrieden?", 0, `<circle cx="53" cy="36" r="19" class="fc rand"/><circle cx="46" cy="31" r="2.500" class="fl"/><circle cx="60" cy="31" r="2.500" class="fl"/><path class="lt dick" d="M44 42Q53 50 62 42"/>`, "Nein. Zufriedenheit hat <b>keinen Preis</b>."], ["Mehr als voriges Jahr?", 1, `<path class="fd rand" d="M28 54V34H46V54Z"/><path class="fb rand" d="M58 54V18H76V54Z"/>`, "Ja, mit dem <b>realen</b> BIP aus Teil 2."], ["Natur heil?", 0, `<path class="lt fett" d="M53 56V36"/><circle cx="53" cy="29" r="16" class="fb rand"/><path class="lt" d="M53 42V28M53 36L45 30"/>`, "Nein. Schäden an der Natur <b>stehen nicht drin</b>."], ["Gut verteilt?", 0, `<circle cx="53" cy="36" r="19" class="fc rand"/><path class="lt dick" d="M53 36V17M53 36L70 44M53 36L62 53"/>`, "Nein. Auch pro Kopf ist es nur ein <b>Durchschnitt</b>."], ["Wer hilft daheim?", 0, `<path class="fa rand" d="M31 36L53 18L75 36Z"/><path class="fp rand" d="M36 36H70V55H36Z"/><path class="fa rand" d="M53 51C43 45 46 38 53 42C60 38 63 45 53 51Z"/>`, "Nein. Unbezahlte Arbeit <b>fehlt am Zettel</b>."]], da = new Set();
            const s = bild(el, 340, 190, "Sechs Fragen an das BIP", d.map(([n, , i], j) => `<g class="k"><g transform="translate(${1 + (j % 3) * 114} ${2 + Math.floor(j / 3) * 96})"><rect width="110" height="88" rx="8" class="fp rand"/>${i}<text x="55" y="77" class="klein mitte" ${n.length > 17 ? 'textLength="102" lengthAdjust="spacingAndGlyphs"' : ""}>${n}</text><g class="m"></g></g></g>`).join(""));
            const z = zeile(el);
            const nimm = (i) => { da.add(i); $$(s, ".k").forEach((g, j) => { $(g, ".m").innerHTML = da.has(j) ? (d[j][1] ? ja(96, 14) : nein(96, 14)) : ""; setze($(g, "rect"), { class: `${da.has(j) ? "fd" : "fp"} rand` }); }); z.innerHTML = d[i][3]; };
            tippbar(s, ".k", nimm); nimm(0);
            zeile(el, "Überleg zuerst, dann tipp die Frage an.");
          },
        },
      ],
      paare: [["BIP", "Was in einem Jahr im Land neu entsteht"], ["Reales BIP", "Mit den alten Preisen gerechnet"], ["Wertschöpfung", "Was ein Betrieb selbst dazugibt"], ["BIP pro Kopf", "Die Summe geteilt durch alle Einwohner"]],
      merk: "Das BIP zeigt, wie viel im Land erzeugt wird. Unbezahlte Arbeit, Schäden an der Natur und die Verteilung zeigt es nicht. Es misst die Wirtschaft, nicht das gute Leben.",
      frage: { f: "Zwei Nachbarinnen putzen ab heute nicht mehr selbst, sondern jede bei der anderen. Beide zahlen dafür 50 Euro auf Rechnung. Was macht das BIP?", a: ["Es bleibt gleich, weil gleich viel geputzt wird", "Es sinkt, weil nun beide Geld ausgeben müssen", "Es steigt, obwohl gleich viel geputzt wird"], r: 2, w: "Geputzt werden dieselben zwei Wohnungen. Aber jetzt gibt es zwei Rechnungen, also stehen 100 Euro mehr am Zettel." },
    },
  ],
  quellen: [
    ["Statistik Austria: Bruttoinlandsprodukt und Hauptaggregate (2023, 2024, 2025)", "https://www.statistik.at/statistiken/volkswirtschaft-und-oeffentliche-finanzen/volkswirtschaftliche-gesamtrechnungen/bruttoinlandsprodukt-und-hauptaggregate"],
    ["ORF: Wirtschaft im Vorjahr stärker gewachsen als gedacht (30. 9. 2026)", "https://orf.at/stories/3443672/"],
    ["trend: Rezession, Definition", "https://www.trend.at/service/rezession"],
    ["bpb: Was taugt das Bruttoinlandsprodukt?", "https://www.bpb.de/themen/wirtschaft/wirtschaftspolitik/556253/die-maechtigste-zahl-der-welt-was-taugt-das-bruttoinlandsprodukt/"],
    ["bpb: Lexikon der Wirtschaft, Bruttoinlandsprodukt", "https://www.bpb.de/nachschlagen/lexika/lexikon-der-wirtschaft/18944/bruttoinlandsprodukt"],
    ["Dorf, Bäckerei, Münzen und die 1.000 Euro: eigene Rechnung, teils mit erfundenen Zahlen", ""],
  ],
};
