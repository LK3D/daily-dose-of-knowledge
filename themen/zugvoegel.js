import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, pfeil, grenze, zahl, T } from "../grafik.js";

const RAD = Math.PI / 180;
/* ---- Bausteine: Wer reist, hat immer dieselbe Farbe (fa) ---- */
// Vogel von oben gesehen, Kopf zeigt bei w = 0 nach oben
const vogel = (x, y, g, w = 0, k = "fa rand") => `<path transform="translate(${x} ${y}) rotate(${w}) scale(${g})" class="${k}${g < 0.5 ? " voll" : ""}" d="M0 -34C6 -30 7 -22 7 -16C22 -20 46 -12 62 12C42 1 24 1 8 7C7 14 6 18 5 22L16 50L0 33L-16 50L-5 22C-6 18 -7 14 -8 7C-24 1 -42 1 -62 12C-46 -12 -22 -20 -7 -16C-7 -22 -6 -30 0 -34Z"/>`;
// Sitzender Vogel von der Seite, b = wie rund der Bauch ist (0 bis 1). Die Meise hat eine dunkle Kappe, die Schwalbe einen Gabelschwanz.
const sitzt = (x, y, g, b = 0.2, art = "") => `<g transform="translate(${x} ${y}) scale(${g})"><path class="lt dick" d="M-6 30V48M8 30V48M-12 48H2M2 48H16"/><path class="${art === "meise" ? "fd" : "fa"} rand" d="${art === "schwalbe" ? "M-30 2L-92 22L-62 22L-84 42L-24 24Z" : "M-30 6L-74 24L-70 34L-24 24Z"}"/><path class="${art === "meise" ? "fd" : "fa"} rand" d="M44 -30C40 -48 14 -48 8 -30C0 ${-18 - b * 8} ${-26 - b * 6} ${-10 - b * 8} ${-34 - b * 6} 8C-36 ${24 + b * 14} -12 ${34 + b * 20} 10 ${32 + b * 18}C${34 + b * 10} ${28 + b * 14} ${42 + b * 10} 0 44 -30Z"/>${art === "meise" ? `<path class="fl" d="M9 -32C14 -48 38 -48 43 -32Q26 -38 9 -32Z"/>` : ""}<path class="fc rand" d="M43 -30L60 -25L43 -21Z"/><circle cx="33" cy="-28" r="3" class="fl"/><path class="fp rand" d="M6 -8C-18 -8 -36 8 -56 22C-30 30 2 24 12 6Z"/></g>`;
// Fliegender Vogel von der Seite, k = Stellung der Flügel
const flieg = (x, y, g = 1, k = 8) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="fa rand" d="M-22 2C-12 -8 6 -8 14 -4C18 -8 24 -6 24 -2L34 2L23 3C14 10 -6 10 -14 5L-32 10Z"/><path class="fa rand" d="M-6 -3C-10 ${-10 - k} -18 ${-16 - k * 1.6} -26 ${-18 - k * 1.8}C-6 ${-16 - k} 6 ${-10 - k * 0.6} 8 -4Z"/><circle cx="19" cy="-2" r="1.8" class="fl"/></g>`;
const insekt = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><ellipse cx="-5" cy="-5" rx="6" ry="3.5" transform="rotate(35 -5 -5)" class="fp rand"/><ellipse cx="5" cy="-5" rx="6" ry="3.5" transform="rotate(-35 5 -5)" class="fp rand"/><ellipse rx="3" ry="6" class="fl"/></g>`;
const korn = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" class="fc rand voll"/>`;
// Ein Tag als Balken mit 24 Stunden, h davon hell
const tag = (y, h, hoch = 20) => { const b = 320 / 24, x = 10 + ((24 - h) / 2) * b; return `<rect x="10" y="${y}" width="320" height="${hoch}" class="fnacht rand"/><rect x="${x.toFixed(1)}" y="${y}" width="${(h * b).toFixed(1)}" height="${hoch}" class="fc rand"/>`; };
const buchst = (x, y, r) => [["N", 0], ["O", 90], ["S", 180], ["W", 270]].map(([n, w]) => T((x + r * Math.sin(w * RAD)).toFixed(1), (y + 5 - r * Math.cos(w * RAD)).toFixed(1), n, "mitte fett")).join("");
const zettel = (x, y) => `<g transform="translate(${x} ${y}) rotate(4)"><path class="fp rand" d="M-50 -30H50V30H-50Z"/><circle cy="-30" r="5" class="fc rand voll"/>${T(0, -6, "Flieg nach", "klein mitte")}${T(0, 14, "Südwesten", "mitte fett")}</g>`;
const weg = (p, f) => { const L = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), g = L.reduce((a, b) => a + b, 0); let d = f * g, i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const u = Math.min(1, d / L[i]), [a, b] = [p[i], p[i + 1]]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[0] - a[0], a[1] - b[1]) / RAD]; };
const linie = (a) => a.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
const MON = ["Juli", "August", "September", "Oktober", "November", "Dezember", "Jänner", "Februar", "März", "April", "Mai", "Juni"];
// Grobe Küstenlinien, abwechselnd Länge und Breite
const LAND = `25 71 18 69 13 65 10 63 5 61 6 58 10 59 12 56 14 55.5 17 58 17 61 22 65.5 25 65 21 62 23 60 29 60 24 58.5 21 56 19 54.5 14 54 11 54 10 57.5 8 56.5 9 54 5 53 3 51 -1 49.5 -4.5 48.5 -1 46 -1.5 43.5 -9 43 -9 38 -6 36.5 -2 37 0 39.5 3 42 6 43 9 44.3 10.3 43.4 11.3 42.3 12.4 41.6 13.7 41.2 15.7 40 16 38 17 39 17 40.4 18.4 40 16 41.6 14.2 42.4 13.6 43.6 12.4 44.5 12.4 45.3 13.6 45.6 13.8 44.9 15 44.5 16.5 43.4 19.3 42 20 39.5 23 36.5 24 38 23 40.5 26 40.8 27 37 30 36.3 36 36.5 35 31 39 21 43 13 52 16 59 22 56 26 48 30 57 27 66 25 72 20 77 8 80 14 88 22 94 17 98 9 103 1.5 101 13 105 9 109 12 106 19 110 21 117 24 122 31 119 35 122 38 125 39 126.5 34.5 129 36 128 40 135 44 141 52 137 54 155 59 156 51 162 56 164 61 179 62.5 190 66 180 69 160 70 140 73 113 74 104 78 80 73 68 69 44 67 33 69
-6 35.8 10 37 11 34 20 31 24 32 32 31 33 28 20 20 0 20 -10 30
12.5 38 15.5 38.2 15 36.7
8.3 41 8.6 42.5 9.4 43 9.7 41 9.5 39.1 8.4 39
-5 50 1 51 1.5 53 -2 56 -3 58.5 -5.5 58 -5 55 -3 54 -4.5 52
-166 66 -162 64 -166 61 -158 58 -165 54.5 -152 59 -140 60 -130 54 -124 48 -124 40 -118 34 -110 23 -105 20 -95 16 -95 40 -110 68 -125 70 -156 71
114 -22 122 -18 130 -12 136 -12 136 -16 140 -17.5 142 -11 146 -19 153 -26 150 -37 144 -38.5 138 -35 131 -31.5 115 -34.5
144.7 -40.7 148.3 -40.9 147 -43.6 145.8 -43.2
172.8 -34.5 178.3 -37.8 175.3 -41.5 174 -39
172.7 -40.6 174 -41.8 171 -44.5 168.5 -46.6 166.6 -46
130 31 132 35 136 36 140 41 142 45.3 145 43.3 141.8 39 140.5 35.5 136 33.6
131 -1 141 -2.6 150 -10.5 143 -9 138 -8 133 -4`.split("\n").map((z) => { const n = z.split(" ").map(Number); return n.flatMap((v, i) => (i % 2 ? [] : [[v, n[i + 1]]])); });
const AFRIKA = [[-6, 35.8], [10, 37], [11, 34], [20, 31], [32, 31], [37, 21], [43, 12], [51, 12], [42, -2], [40, -11], [35, -20], [32, -28], [27, -34], [18, -34], [15, -27], [12, -17], [13, -8], [9, -1], [9, 4], [4, 6], [-8, 4], [-13, 9], [-17, 14], [-16, 22], [-10, 30]];

export const karte = {
  id: "zugvoegel", kat: "natur", titel: "Wie schaffen Zugvögel ihre Reise?", kurz: "Zugvögel",
  deckel: `<circle cx="100" cy="100" r="82" class="fd rand"/><circle cx="100" cy="100" r="66" class="fp rand"/>${[0, 90, 180, 270].map((w) => `<path class="fc rand" transform="rotate(${w} 100 100)" d="M100 10L112 38H88Z"/>`).join("")}${vogel(98, 104, 1.2, 215)}`,
};

export default {
  einstieg: "Im Herbst 2022 flog ein junger Vogel elf Tage lang übers Meer, ohne ein einziges Mal zu landen. Warum tut sich ein Vogel so etwas an? Und woher weiß er, wohin?",
  schaetz: { f: "Wie weit kam dieser junge Vogel in den elf Tagen, ohne einmal zu landen?", min: 1000, max: 20000, schritt: 500, r: 13500, e: "Kilometer", w: "Es waren rund 13.560 Kilometer, von Alaska bis Tasmanien. Gemessen wurde das mit einem Sender am Vogel. Wie er das schafft, erfährst du in Teil 3." },
  teile: [
    {
      titel: "Warum fliegen Vögel überhaupt weg?",
      schritte: [
        {
          h: "Die Kälte ist nicht der Grund",
          t: ["Schau im Jänner in einen Garten: Da turnt eine Meise herum, mitten im Frost. Vögel halten Kälte gut aus. Ihre Federn sind wie eine Daunenjacke, die sie aufplustern können. Dann steckt mehr Luft dazwischen, und die hält warm.",
            "Schwalben haben auch Federn. Trotzdem sind sie im Winter fort, während viele Meisen bleiben. An der Kälte allein kann es also nicht liegen. Woran dann?"],
          g(el) {
            const s = bild(el, 340, 196, "Meise auf einem Ast, daneben ein Thermometer", `<g id="f"></g><path class="lt fett" d="M40 164Q150 150 270 160"/><path class="lt dick" d="M232 158L252 136M84 159L66 140"/><g id="v"></g><rect x="296" y="18" width="18" height="130" rx="9" class="fp rand"/><rect id="t" x="300" width="10" rx="4" class="fc"/><circle cx="305" cy="158" r="15" class="fc rand"/>`);
            const z = zeile(el), F = [[30, 30], [70, 84], [112, 26], [226, 46], [262, 96], [36, 122], [186, 20], [254, 20]];
            regler(el, { name: "Temperatur", min: -15, max: 20, wert: 15, text: (w) => `${w < 0 ? "−" : ""}${Math.abs(w)} °C` }, (w) => {
              const b = grenze((12 - w) / 22, 0, 1), h = 20 + (w + 15) * 2.9;
              $(s, "#v").innerHTML = sitzt(160, 107, 1, b, "meise"); setze($(s, "#t"), { y: 148 - h, height: h });
              $(s, "#f").innerHTML = w > 0 ? "" : F.map(([x, y]) => `<path class="ld dick" d="M${x - 7} ${y}H${x + 7}M${x - 4} ${y - 6}L${x + 4} ${y + 6}M${x + 4} ${y - 6}L${x - 4} ${y + 6}"/>`).join("");
              z.innerHTML = b < 0.2 ? "Es ist mild, die Federn liegen glatt an." : b < 0.7 ? "Es wird kühl. Die Meise <b>plustert sich auf</b>." : "Frost. Rund wie eine Kugel sitzt sie da, mit <b>warmer Luft zwischen den Federn</b>.";
            });
          },
        },
        {
          h: "Das Wirtshaus sperrt zu",
          t: ["Es liegt am Essen. Stell dir unser Land als Wirtshaus vor. Im Sommer stehen Insekten und Körner auf der Karte. Im Winter fliegen fast keine Insekten mehr, Körner gibt es aber noch.",
            "Die Meise nimmt dann eben Körner. Die Schwalbe kann das nicht. Sie fängt ihr Futter in der Luft, und dort ist jetzt nichts. Der Reihe nach: Die Kälte vertreibt die Insekten, und der Hunger vertreibt die Schwalbe."],
          g(el) {
            const s = bild(el, 340, 214, "Schwalbe und Meise vor ihren Tellern", `${sitzt(98, 78, 0.95, 0.1, "schwalbe")}${sitzt(262, 78, 0.95, 0.1, "meise")}<path class="fd rand" d="M6 124H334V134H6Z"/><ellipse cx="90" cy="156" rx="68" ry="22" class="fp rand"/><ellipse cx="250" cy="156" rx="68" ry="22" class="fp rand"/><g id="e"></g>${T(90, 200, "Schwalbe", "mitte fett")}${T(250, 200, "Meise", "mitte fett")}`);
            const z = zeile(el), N = [6, 6, 4, 3, 1, 0, 0], O = [[-36, 2], [0, 4], [36, 2], [-18, -6], [18, -6], [0, -12]], K = [[-44, 10], [-26, 14], [-8, 16], [10, 16], [28, 14], [46, 10]];
            regler(el, { name: "Monat", min: 0, max: 6, wert: 0, text: (w) => MON[w] }, (w) => {
              $(s, "#e").innerHTML = [90, 250].map((x) => O.slice(0, N[w]).map(([u, v]) => insekt(x + u, 154 + v, 0.85)).join("")).join("") + K.map(([u, v]) => korn(250 + u, 154 + v)).join("");
              z.innerHTML = N[w] > 4 ? "Im Sommer werden <b>beide satt</b>." : N[w] ? "Die Insekten werden weniger. Für die Schwalbe wird es <b>knapp</b>." : "Der Teller der Schwalbe ist <b>leer</b>. Die Meise frisst Körner.";
            });
            zeile(el, "Schematisch. Wann die Insekten verschwinden, hängt vom Wetter ab.");
          },
        },
        {
          h: "Weit im Süden ist noch offen",
          t: ["Also wechselt die Schwalbe das Wirtshaus. Sie verbringt unseren Winter in Afrika, südlich der Sahara. Dort ist es auch im Jänner warm, und es fliegen genug Insekten.",
            "Vögel, die jedes Jahr so hin- und herziehen, heißen <b>Zugvögel</b>. Nicht alle fliegen so weit. Manchen reicht schon ein Stück, etwa bis ans Mittelmeer. Sie müssen nur dorthin, wo sie wieder satt werden."],
          g(el) {
            const X = (lo) => 82 + (lo + 20) * 2.5, Y = (la) => (70 - la) * 2.25, pf = (a) => `${linie(a.map(([lo, la]) => [X(lo), Y(la)]))}Z`;
            const B = [0, 0.02, 0.35, 0.8, 1, 1, 1, 1, 0.6, 0.12, 0, 0], E = [7, 7, 5, 2, 0, 0, 0, 0, 1, 3, 6, 7], W = [[14, 48], [12, 38], [14, 20], [22, -2]].map(([a, b]) => [X(a), Y(b)]);
            const s = bild(el, 340, 240, "Karte von Europa und Afrika mit Insekten und einer Schwalbe", `<g class="zu"></g><rect width="340" height="240" class="fd"/><path class="fp rand" d="${LAND.filter((_, i) => i !== 1).slice(0, 5).map(pf).join("")}"/><path class="fp rand" d="${pf(AFRIKA)}"/><path class="ld punktiert" d="${linie(W)}"/><g id="i"></g><g id="v"></g>${T(12, 60, "Europa", "fett")}${T(12, 160, "Afrika", "fett")}${T(X(4), Y(22), "Sahara", "klein mitte")}`);
            const z = zeile(el), OE = [[-34, -8], [-18, 14], [20, -14], [36, 4], [-4, -24], [22, 18], [52, -14]], OA = [[-38, 4], [-22, 26], [20, -10], [32, 14], [4, 32], [-6, -24], [18, 44]];
            regler(el, { name: "Monat", min: 0, max: 11, wert: 0, text: (w) => MON[w] }, (w) => {
              const [x, y, r] = weg(W, B[w]), heim = w > 7 && w < 11;
              $(s, "#i").innerHTML = OE.slice(0, E[w]).map(([u, v]) => insekt(W[0][0] + u, W[0][1] + v, 0.75)).join("") + OA.map(([u, v]) => insekt(W[3][0] + u, W[3][1] + v, 0.75)).join("");
              $(s, "#v").innerHTML = vogel(x.toFixed(1), y.toFixed(1), 0.36, heim || w === 11 || w === 0 ? r + 180 : r);
              z.innerHTML = B[w] < 0.1 ? "Bei uns gibt es Insekten. Die Schwalbe ist <b>hier</b>." : B[w] === 1 ? "Bei uns ist nichts mehr zu holen. Die Schwalbe ist <b>in Afrika</b>." : heim ? "Bei uns kommen die Insekten wieder. Sie ist <b>auf dem Heimweg</b>." : "Bei uns werden die Insekten weniger. Sie ist <b>auf dem Weg nach Süden</b>.";
            });
            zeile(el, "Weg und Zeiten sind stark vereinfacht.");
          },
        },
        {
          h: "Warum sie nicht dort bleibt",
          t: ["Wenn es in Afrika genug gibt, warum kommt die Schwalbe im Frühling zurück? Wegen der Jungen. Ein Nest voller offener Schnäbel braucht viel mehr Futter als ein einzelner Vogel.",
            "Und da ist unser Wirtshaus im Sommer unschlagbar: Insekten in Massen und lange Öffnungszeiten. Im Juni ist es hier rund 16 Stunden hell, am Äquator nur zwölf. Die Eltern können also viel länger Futter fangen."],
          g(el) {
            const s = bild(el, 340, 214, "Balken für einen Tag, darunter Insekten und ein Nest mit Jungvögeln", `${T(10, 14, "ein ganzer Tag", "klein")}<g id="t"></g><g id="i"></g><path class="lt dick" d="M60 206H280"/>${[118, 152, 188, 222].map((x, i) => `<g transform="translate(${x} ${152 + (i % 3 ? -4 : 2)})"><circle r="15" class="fa rand"/><path class="fc rand" d="M-8 -9L-13 -30L0 -14L13 -30L8 -9Z"/><circle cx="-6" cy="-1" r="2" class="fl"/><circle cx="6" cy="-1" r="2" class="fl"/></g>`).join("")}<path class="fd rand" d="M88 158H252Q246 204 170 204Q94 204 88 158Z"/><path class="lt" d="M100 172Q170 186 240 172M112 188Q170 198 228 188M130 160L118 186M200 162L214 190M160 164L172 200"/>`);
            const z = zeile(el);
            wahl(el, ["Hier im Juni", "Am Äquator"], (i) => {
              const h = i ? 12 : 16, b = 320 / 24, x0 = 10 + ((24 - h) / 2) * b;
              $(s, "#t").innerHTML = tag(22, h); $(s, "#i").innerHTML = Array.from({ length: h }, (_, j) => insekt(x0 + (j + 0.5) * b, 64, 0.65)).join("");
              z.innerHTML = `${h} Stunden hell heißt: <b>${h} Stunden Futter fangen</b> für die Jungen.`;
            });
            zeile(el, "Vereinfacht: Ein Insekt steht für eine Stunde Jagd. Das mittlere Stück vom Balken ist der Tag, links und rechts ist Nacht.");
          },
        },
        {
          h: "Sie gehen, bevor zugesperrt wird",
          t: ["Würde die Schwalbe warten, bis alle Insekten fort sind, hätte sie keine Kraft mehr für die Reise. Sie bricht auf, solange es noch etwas gibt.",
            "Woher weiß sie, wann? Die Tage werden kürzer. Das löst bei vielen Zugvögeln im Körper etwas aus, sie werden unruhig und wollen los. Der leere Teller ist also der Grund, warum es die Reise überhaupt gibt. Der kürzere Tag ist nur das Startsignal."],
          g(el) {
            const D = ["Mitte August", "Anfang September", "Mitte September", "Anfang Oktober", "Mitte Oktober", "Anfang November"], H = [14.3, 13.4, 12.6, 11.7, 10.9, 10], N = [7, 6, 5, 4, 2, 0], P = [[46, 78], [120, 62], [186, 96], [246, 60], [300, 88], [84, 104], [270, 112]];
            const s = bild(el, 340, 206, "Oben die Tageslänge, unten Schwalben auf einer Leitung", `<g id="t"></g><text id="h" x="170" y="21" class="mitte fett aufc"></text><g id="i"></g><path class="lt dick" d="M0 178Q170 190 340 178"/><g id="v"></g>`);
            const z = zeile(el); let w = 0;
            const mal = (t) => { $(s, "#v").innerHTML = w > 2 ? "" : [78, 178, 278].map((x, i) => sitzt(x, 154 + [0, 3, 0][i] + (w ? -Math.abs(Math.sin(t * (3 + w) + i * 1.3)) * 5 * w : 0), 0.58, 0.1, "schwalbe")).join(""); };
            lauf(el, mal);
            regler(el, { name: "Zeit", min: 0, max: 5, wert: 0, text: (v) => D[v] }, (v) => {
              w = v; $(s, "#t").innerHTML = tag(4, H[v], 24); $(s, "#h").textContent = `${Math.round(H[v])} Stunden hell`; $(s, "#i").innerHTML = P.slice(0, N[v]).map(([x, y]) => insekt(x, y)).join(""); mal(0);
              z.innerHTML = v === 0 ? "Lange Tage, viel Futter. Alle sitzen <b>ruhig</b>." : v < 3 ? "Die Tage werden kürzer, die Schwalben werden <b>unruhig</b>. Futter gäbe es noch." : v === 3 ? "<b>Abgeflogen</b>, obwohl noch Insekten da sind." : "Jetzt wäre es <b>zu spät</b> für eine satte Abreise.";
            });
            zeile(el, "Helle Stunden für Österreich, eigene Rechnung, gerundet. Der Abflugtag ist von Jahr zu Jahr verschieden.");
          },
        },
      ],
      merk: "Zugvögel fliehen nicht vor der Kälte, sondern vor dem leeren Teller. Im Frühling kommen sie zurück, weil es bei uns dann lange Tage und viel Futter für die Jungen gibt.",
      frage: { f: "Weißstörche sind Zugvögel. In der Schweiz bleiben aber immer mehr von ihnen über den Winter da. Was ist der wahrscheinlichste Grund?", a: ["Ihre Federn sind dicker geworden", "Sie finden auch im Winter Futter", "Sie haben den Weg verlernt"], r: 1, w: "Wer satt wird, muss nicht weg. Die weite Reise kostet Kraft und ist gefährlich. Sie lohnt sich nur, wenn daheim der Teller leer bleibt." },
    },
    {
      titel: "Woher kennen sie den Weg?",
      schritte: [
        {
          h: "Ein Zettel, mit dem man geboren wird",
          t: ["Zugvögel reisen dem Futter nach, das war Teil 1. Aber wohin genau? Viele kleine Singvögel machen schon ihre erste Reise ganz allein. Kein Altvogel zeigt ihnen den Weg.",
            "Die Richtung ist ihnen angeboren, als hätten sie einen Zettel im Kopf. Das merkt man sogar im Käfig: Im Herbst werden solche Vögel unruhig und drängen dorthin, wohin sie fliegen würden. Auch wie lang die Reise dauert, steht ungefähr auf dem Zettel."],
          g(el) {
            const s = bild(el, 340, 214, "Junger Vogel in einem runden Käfig, von oben gesehen, mit Himmelsrichtungen", `<circle cx="112" cy="107" r="98" class="fd rand"/><circle cx="112" cy="107" r="72" class="fp rand"/>${buchst(112, 107, 85)}<g id="p"></g><g id="v"></g><g id="z">${zettel(276, 90)}</g>`);
            const z = zeile(el); let herbst = 0;
            const spur = (i) => (herbst ? 225 + ((i * 37) % 50) - 25 : (i * 137.5) % 360);
            lauf(el, (t) => { const n = Math.floor(t * 1.3), f = Math.sin(((t * 1.3) % 1) * Math.PI), a = spur(n % 22), r = 34 * f; $(s, "#v").innerHTML = vogel((112 + r * Math.sin(a * RAD)).toFixed(1), (107 - r * Math.cos(a * RAD)).toFixed(1), 0.5, a); });
            wahl(el, ["Im Sommer", "Im Herbst"], (i) => {
              herbst = i; $(s, "#p").innerHTML = Array.from({ length: 22 }, (_, k) => { const a = spur(k), r = 62 - (k % 3) * 6; return `<circle cx="${(112 + r * Math.sin(a * RAD)).toFixed(1)}" cy="${(107 - r * Math.cos(a * RAD)).toFixed(1)}" r="4" class="fc rand voll"/>`; }).join("");
              setze($(s, "#z"), { opacity: i ? 1 : 0.25 });
              z.innerHTML = i ? "Der junge Vogel hüpft fast nur <b>nach Südwesten</b>. Gezeigt hat ihm das niemand." : "Er hüpft einmal dahin, einmal dorthin. Der Zettel gilt <b>noch nicht</b>.";
            });
            zeile(el, "Schematisch, jeder Punkt ist ein Hüpfer. Nicht alle machen es so: Junge Waldrappe etwa folgen den älteren.");
          },
        },
        {
          h: "Am Tag zeigt es die Sonne",
          t: ["Auf dem Zettel steht Südwesten. Nur: Wo ist das? Dafür braucht der Vogel einen Kompass. Am Tag nimmt er die Sonne. Zu Mittag steht sie bei uns im Süden.",
            "Sie bleibt aber nicht dort. In der Früh steht sie im Osten, am Abend im Westen. Wer ihr stur folgt, fliegt einen Bogen. Der Vogel muss also die Uhrzeit einrechnen. Dafür hat er eine <b>innere Uhr</b>. So eine hast auch du, sie macht dich am Abend müde."],
          g(el) {
            const C = [112, 106], s = bild(el, 340, 224, "Vogel in der Mitte eines Kompasses, die Sonne wandert außen herum", `<circle cx="${C[0]}" cy="${C[1]}" r="76" class="fd rand"/>${buchst(...C, 64)}<path class="lt punktiert" d="M${C[0]} ${C[1]}L${C[0] - 53} ${C[1] + 53}"/><g id="v"></g><circle id="s" r="13" class="fc rand"/>${zettel(276, 74)}`);
            const z = zeile(el); let uhr = 1, h = 9;
            const mal = () => {
              const a = h * 15, w = uhr ? 225 : a + 45, p = (r, q) => [C[0] + r * Math.sin(q * RAD), C[1] - r * Math.cos(q * RAD)];
              const [x, y] = p(96, a); setze($(s, "#s"), { cx: x.toFixed(1), cy: y.toFixed(1) });
              $(s, "#v").innerHTML = pfeil(...p(22, w), ...p(54, w), "la fett", 12) + vogel(...C, 0.46, w);
              z.innerHTML = uhr ? `Es ist ${h} Uhr. Der Vogel weiß, wo die Sonne jetzt steht, und fliegt <b>nach Südwesten</b>.` : h === 12 ? "Nur zu Mittag stimmt es, <b>zufällig</b>." : "Ohne Uhr fliegt er immer gleich schräg zur Sonne, und damit <b>in die falsche Richtung</b>.";
            };
            wahl(el, ["Mit Uhr", "Ohne Uhr"], (i) => { uhr = !i; mal(); });
            regler(el, { name: "Uhrzeit", min: 6, max: 18, wert: 9, text: (w) => `${w} Uhr` }, (w) => { h = w; mal(); });
            zeile(el, "Blick von oben, vereinfacht auf gleichmäßigen Lauf der Sonne. Die gepunktete Linie ist die richtige Richtung.");
          },
        },
        {
          h: "In der Nacht hilft, was stehen bleibt",
          t: ["Viele Zugvögel fliegen in der Nacht. Dann gibt es Sterne. Auch die wandern, und zwar alle im Kreis um denselben Punkt. Dieser Punkt bleibt stehen, und er liegt genau im Norden.",
            "Ganz nah dran leuchtet der <b>Polarstern</b>. Vögel merken sich vermutlich nicht jeden Stern. Sie achten darauf, worum sich alles dreht. Wer so weiß, wo Norden ist, kennt auch den Süden, denn der ist genau gegenüber."],
          g(el) {
            // Großer Wagen und Kassiopeia nach echten Koordinaten, Stunden und Grad vom Pol, Blick nach Norden Mitte Oktober ab 20 Uhr
            const wg = [[13.8, 40.7], [13.4, 35.1], [12.9, 34], [12.25, 33], [11.9, 36.3], [11.03, 33.6], [11.07, 28.3], [12.25, 33]], ka = [[0.15, 30.8], [0.67, 33.5], [0.95, 29.3], [1.43, 29.8], [1.9, 26.3]], C = [170, 96];
            const ort = ([h, d], w) => { const a = (h * 15 - 40 - w * 15) * RAD; return [C[0] + d * 2.2 * Math.cos(a), C[1] + d * 2.2 * Math.sin(a)]; };
            const kand = [[2.5, 0], [11.07, 28.3], [13.8, 40.7], [0.67, 33.5], [6.2, 38], [18.3, 36]]; let h0 = 0, los = -1;
            const s = bild(el, 340, 226, "Sternenhimmel, der sich um einen Punkt dreht", `<g class="zu"></g><rect width="340" height="226" class="fnacht"/><g id="b"></g>${kand.map(() => `<g class="k"><circle r="19" fill="transparent"/><circle r="6" class="fc voll"/></g>`).join("")}<g id="n"></g><path class="fd rand" d="M-4 230V204Q60 192 130 202T344 196V230Z"/><text id="nt" x="170" y="220" class="mitte fett" opacity="0">Norden</text>${[[24, 200], [48, 198], [292, 200], [318, 198]].map(([x, y]) => `<path class="fb rand" d="M${x} ${y - 34}l12 34h-24Z"/>`).join("")}`);
            const z = zeile(el, "Dreh den Himmel und tipp auf den Stern, der <b>stehen bleibt</b>.");
            const mal = () => {
              const lin = (a, w) => a.map((p, i) => { const [x, y] = ort(p, w); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join("");
              $(s, "#b").innerHTML = `${kand.slice(1).map((p) => `<path class="lc" opacity=".6" d="${lin(Array.from({ length: 13 }, (_, i) => [p[0] + (h0 * i) / 12, p[1]]), h0)}"/>`).join("")}<g opacity=".75"><path class="lc" d="${lin(wg, h0)}M${lin(ka, h0).slice(1)}"/></g>${[...wg, ...ka].map((p) => { const [x, y] = ort(p, h0); return `<circle cx="${x}" cy="${y}" r="3" class="fc voll"/>`; }).join("")}`;
              $$(s, ".k").forEach((g, i) => { const [x, y] = ort(kand[i], h0); setze(g, { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }); setze(g.lastElementChild, { class: `${i === los ? "fa" : "fc"} voll`, r: i === los ? 9 : 6 }); });
              $(s, "#n").innerHTML = los === 0 ? `${pfeil(170, 110, 170, 192, "la dick", 11)}` : ""; setze($(s, "#nt"), { opacity: los ? 0 : 1 });
            };
            regler(el, { name: "Uhrzeit", min: 0, max: 9, schritt: 0.25, wert: 0, text: (w) => { const m = (20 + w) * 60; return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")} Uhr`; } }, (w) => { h0 = w; mal(); });
            tippbar(s, ".k", (i) => { los = i; mal(); z.innerHTML = i ? "Der wandert im Lauf der Nacht. Such weiter." : "Genau. Um den <b>Polarstern</b> dreht sich der ganze Himmel. Senkrecht darunter ist Norden."; });
          },
        },
        {
          h: "Ein Kompass für schlechtes Wetter",
          t: ["Und wenn Wolken alles verdecken? Die Erde ist ein riesiger Magnet. Darum zeigt eine Kompassnadel auch im Nebel nach Norden. Viele Zugvögel spüren dieses <b>Magnetfeld</b> ebenfalls, ganz ohne Nadel.",
            "Wir merken davon nichts. Womit die Vögel es spüren, ist noch nicht geklärt. Vermutet wird vor allem ein Stoff im Auge, bewiesen ist es nicht. So haben sie gleich drei Kompasse: Sonne, Sterne und Magnetfeld. Fällt einer aus, gibt es noch die anderen."],
          g(el) {
            const wolke = (x, y, g) => `<path transform="translate(${x} ${y}) scale(${g})" class="fp rand" d="M-52 20Q-74 20 -72 2Q-70 -14 -50 -14Q-44 -38 -16 -34Q2 -52 26 -36Q52 -40 56 -14Q78 -12 76 6Q74 20 54 20Z"/>`;
            const s = bild(el, 340, 204, "Vogel fliegt nach Süden, Wolken ziehen vor die Sonne, das Magnetfeld bleibt", `<g class="zu"></g><rect width="340" height="172" class="fd"/><circle cx="254" cy="44" r="24" class="fc rand"/><g id="w">${wolke(60, 60, 0.9)}${wolke(160, 40, 1)}${wolke(262, 48, 1.15)}</g><path class="lb dick punktiert" d="${Array.from({ length: 9 }, (_, i) => `M${20 + i * 56} 0L${20 + i * 56 - 84} 172`).join("")}"/><g id="v"></g><rect y="172" width="340" height="32" class="fp"/><path class="lt dick" d="M0 172H340"/>${T(10, 194, "Norden", "fett")}${T(330, 194, "Süden", "fett ende")}`);
            const z = zeile(el);
            lauf(el, (t) => { $(s, "#v").innerHTML = flieg(160 + 6 * Math.sin(t), 118 + 3 * Math.sin(t * 2), 1.3, 12 * Math.sin(t * 8)); });
            regler(el, { name: "Wolken", min: 0, max: 10, wert: 0, text: (w) => (w < 3 ? "fast keine" : w < 8 ? "ein paar" : "alles zu") }, (w) => {
              setze($(s, "#w"), { transform: `translate(${(w - 10) * 35} 0)` });
              z.innerHTML = w < 8 ? "Die Sonne ist zu sehen, das Magnetfeld ist <b>auch da</b>." : "Die Sonne ist weg. Das <b>Magnetfeld ist noch da</b>, der Vogel bleibt auf Kurs.";
            });
            zeile(el, "Die gepunkteten Linien stehen für das Magnetfeld. Sehen kann man es nicht.");
          },
        },
        {
          h: "Beim nächsten Mal kennt man den Weg",
          t: ["Zettel und Kompass reichen für die grobe Richtung. Das ist, als würde dir jemand nur sagen: Geh drei Stunden nach Südwesten. Du kommst in die richtige Gegend, aber nicht zur richtigen Haustür.",
            "Mit jeder Reise merkt sich der Vogel mehr. Flüsse, Küsten und Gebirge erkennt er wieder und hält sich daran. Erfahrene Vögel finden so oft genau den Ort wieder, an dem es ihnen schon einmal gut gegangen ist."],
          g(el) {
            const W = [[[296, 28], [232, 92], [166, 158]], [[296, 28], [262, 46], [218, 62], [196, 98], [160, 132], [122, 146], [112, 168], [116, 196]]];
            const s = bild(el, 340, 220, "Landschaft von oben mit Fluss, Küste und Bergen, dazu der Weg des Vogels", `<g class="zu"></g><rect width="340" height="220" class="fp"/><path class="fb rand" d="M-4 112Q60 122 104 148Q92 184 106 224H-4Z"/><path class="lb sehrfett" d="M300 -6C284 52 214 30 200 84S136 140 100 148"/>${[[40, 84], [78, 70], [116, 84]].map(([x, y]) => `<path class="fd rand" d="M${x - 30} ${y}L${x} ${y - 46}L${x + 30} ${y}Z"/><path class="fp rand" d="M${x - 10} ${y - 31}L${x} ${y - 46}L${x + 10} ${y - 31}L${x} ${y - 26}Z"/>`).join("")}<circle id="g" cx="136" cy="178" r="40" class="lt punktiert" fill="none"/><path id="l" class="lt punktiert dick"/><path class="fc rand" d="M116 180L121 191L133 192L124 200L127 212L116 205L105 212L108 200L99 192L111 191Z"/><g id="v"></g>${T(30, 180, "Meer", "fett mitte aufb")}${T(268, 20, "Start", "klein ende")}`);
            const z = zeile(el); let k = 0, t0 = 0, jetzt = 0;
            lauf(el, (t) => { jetzt = t; const f = Math.min(1, ((t - t0) * 0.24) % 1.3) || (t ? 0 : 0.5), [x, y, r] = weg(W[k], f); $(s, "#v").innerHTML = vogel(x.toFixed(1), y.toFixed(1), 0.42, r); });
            wahl(el, ["Erste Reise", "Spätere Reise"], (i) => {
              k = i; t0 = jetzt; setze($(s, "#l"), { d: linie(W[i]) }); setze($(s, "#g"), { opacity: i ? 0 : 1 });
              z.innerHTML = i ? "Jetzt folgt er dem Fluss und der Küste und trifft <b>genau den guten Platz</b>." : "Immer geradeaus nach Südwesten: Er landet <b>ungefähr in der Gegend</b>.";
            });
            zeile(el, "Erfundene Landschaft. Der Stern ist ein Platz mit viel Futter.");
          },
        },
      ],
      merk: "Die grobe Richtung ist vielen Zugvögeln angeboren. Sonne, Sterne und Magnetfeld zeigen ihnen, wo diese Richtung liegt. Mit jeder Reise kommen Flüsse, Küsten und Berge dazu, die sie kennen.",
      frage: { f: "Ein Star richtet sich im Käfig nach der Sonne. Forscher lenken ihr Licht mit Spiegeln um, sodass es aus einer anderen Richtung kommt. Was macht der Star?", a: ["Er wählt eine falsche Richtung", "Er fliegt geradewegs ins Licht", "Er merkt den Trick und wartet ab"], r: 0, w: "So einen Versuch gab es wirklich. Die Sonne ist für den Star ein Kompass. Ist der Kompass verdreht, stimmt auch die Richtung nicht mehr." },
    },
    {
      titel: "Wie halten sie das durch?",
      schritte: [
        {
          h: "Zuerst wird vollgetankt",
          t: ["Warum und wohin Zugvögel fliegen, weißt du schon. Aber woher nehmen sie die Kraft? Denk an eine Autofahrt ganz ohne Tankstellen. Über Meer und Wüste findet ein kleiner Landvogel nichts zu fressen.",
            "Also frisst er sich vorher voll. Sein Treibstoff ist <b>Fett</b>, das er unter der Haut anlegt. Auf einer italienischen Insel haben Forscher verglichen: Die dicken Vögel zogen meist gleich in der nächsten Nacht weiter. Die dünnen blieben länger."],
          g(el) {
            const s = bild(el, 340, 214, "Kleiner Vogel auf einer Insel, daneben eine Tankanzeige für Fett", `<g class="zu"></g><rect width="340" height="214" class="fnacht"/><circle cx="46" cy="38" r="16" class="fc"/><path class="fb" d="M0 176H340V214H0Z"/><path class="fd rand" d="M50 192Q92 152 156 152T268 192Q160 212 50 192Z"/><g id="v"></g><g id="p"></g><rect x="290" y="34" width="28" height="118" rx="5" class="fp rand"/><rect id="t" x="293" width="22" rx="3" class="fc"/><text x="304" y="26" class="mitte fett aufnacht">voll</text><text x="304" y="170" class="mitte fett aufnacht">leer</text>`);
            const z = zeile(el); let b = 0.2, los = false;
            const mal = (t) => { $(s, "#v").innerHTML = sitzt(160, 106 - b * 6 - (los ? 6 * Math.abs(Math.sin(t * 4)) : 0), 1, b); };
            lauf(el, mal);
            regler(el, { name: "Fett im Körper", min: 0, max: 10, wert: 2, text: (v) => (v < 4 ? "fast leer" : v < 7 ? "halb voll" : "voll") }, (v) => {
              b = v / 10; los = v > 6; setze($(s, "#t"), { y: 149 - 11.2 * v, height: Math.max(0.1, 11.2 * v) }); mal(0);
              $(s, "#p").innerHTML = los ? `<path class="fa rand" d="M222 74L256 40L246 34L274 28L270 56L263 47L229 81Z"/>` : "";
              z.innerHTML = los ? "Voller Tank: Oft geht es schon in der <b>nächsten Nacht</b> weiter." : v < 4 ? "Fast leer: Der Vogel bleibt <b>auf der Insel</b>, statt aufs Meer hinauszufliegen." : "Halb voll: Jetzt kommt es auch auf <b>Wind und Wetter</b> an.";
            });
            zeile(el, "Schematisch. Verglichen wurden Gartengrasmücken, kleine Singvögel, die klar dick oder klar dünn waren.");
          },
        },
        {
          h: "Warum Fett und nicht Zucker",
          t: ["Beim Fliegen zählt jedes Gramm. Der Treibstoff soll also leicht sein und trotzdem viel Kraft liefern. Genau das kann Fett. In einem Gramm Fett steckt mehr als doppelt so viel Energie wie in einem Gramm Zucker.",
            "Das steht auch in deiner Küche: 100 Gramm Öl haben rund 900 Kilokalorien, 100 Gramm Zucker rund 400. Mit Zucker im Tank müsste der Vogel für dieselbe Strecke viel mehr schleppen."],
          g(el) {
            const s = bild(el, 340, 218, "Zwei fliegende Vögel tragen ihren Treibstoff, links Fett, rechts Zucker", `<path class="ld" d="M170 8V206"/><path class="lt" d="M84 56L48 94M84 56L120 94M256 56L220 94M256 56L292 94"/>${flieg(84, 48, 1, 8)}${flieg(256, 48, 1, 8)}<g id="w"></g><text id="a" x="84" y="208" class="mitte fett"></text><text id="b" x="256" y="208" class="mitte fett"></text>`);
            const z = zeile(el), N = ["", "kurz", "mittel", "weit", "sehr weit"];
            regler(el, { name: "Strecke", min: 1, max: 4, wert: 2, text: (w) => N[w] }, (w) => {
              const kiste = (x, n, f) => Array.from({ length: n }, (_, i) => `<rect x="${x - 39 + (i % 6) * 13}" y="${94 + Math.floor(i / 6) * 15}" width="12" height="14" rx="3" class="${f} rand"/>`).join("");
              $(s, "#w").innerHTML = `<g class="duenn">${kiste(84, 4 * w, "fc") + kiste(256, 9 * w, "fp")}</g>`;
              $(s, "#a").textContent = `${4 * w} g Fett`; $(s, "#b").textContent = `${9 * w} g Zucker`;
              z.innerHTML = `Beide Tanks enthalten <b>gleich viel Energie</b>. Der mit Zucker wiegt aber mehr als doppelt so viel.`;
            });
            zeile(el, "Ein Kästchen ist ein Gramm. Eigene Rechnung mit 9 und 4 Kilokalorien pro Gramm. In echt ist das Fett im Körper verteilt.");
          },
        },
        {
          h: "Schlafen, ohne abzustürzen",
          t: ["Viele Zugvögel fliegen in der Nacht und rasten am Tag. Da können sie schlafen wie ein Fahrer am Parkplatz. Über dem Meer gibt es keinen Parkplatz. Schlafen manche also im Flug?",
            "Bei Fregattvögeln hat man es gemessen. Diese großen Meeresvögel bleiben tagelang in der Luft. Beim Segeln nicken sie immer wieder für ein paar Sekunden ein, zusammen rund 42 Minuten in 24 Stunden. Oft schläft nur eine Hälfte vom Gehirn, die andere passt auf."],
          g(el) {
            const s = bild(el, 340, 204, "Vogelkopf von oben mit zwei Gehirnhälften und zwei Augen", `<path class="fc rand" d="M152 52L170 4L188 52Z"/><ellipse cx="170" cy="112" rx="84" ry="82" class="fd rand"/><path id="l" d="M166 70C132 66 118 94 120 120C122 148 146 160 166 156Z"/><path id="r" d="M174 70C208 66 222 94 220 120C218 148 194 160 174 156Z"/><g id="a"></g><g id="z"></g>`);
            const z = zeile(el);
            wahl(el, ["Wach", "Halb", "Ganz"], (i) => {
              const li = i > 0, re = i > 1;
              [["#l", li], ["#r", re]].forEach(([q, zu]) => setze($(s, q), { class: `${zu ? "fnacht" : "fa"} rand` }));
              // Jede Hälfte gehört zum Auge auf der anderen Seite
              $(s, "#a").innerHTML = [[98, 78, re, -38], [242, 78, li, 38]].map(([x, y, zu, w]) => `<g transform="translate(${x} ${y}) rotate(${w})">${zu ? `<path class="lt fett" d="M-12 0Q0 9 12 0"/>` : `<ellipse rx="13" ry="10" class="fp rand"/><circle r="5" class="fl"/>`}</g>`).join("");
              $(s, "#z").innerHTML = (li ? T(143, 120, "z z", "mitte fett aufnacht") : "") + (re ? T(197, 120, "z z", "mitte fett aufnacht") : "");
              z.innerHTML = ["Beide Hälften sind wach, beide Augen offen.", "Eine Hälfte schläft, das Auge gegenüber ist zu. Die andere <b>passt auf</b>.", "Seltener schlafen <b>beide Hälften</b> zugleich, auch das nur kurz."][i];
            });
            zeile(el, "Schematisch, Blick von oben auf den Kopf. Wie andere Zugvögel über dem Meer schlafen, ist noch wenig erforscht.");
          },
        },
        {
          h: "In der V-Form trägt die Luft mit",
          t: ["Wer nicht tanken kann, muss sparen. Manche großen Vögel tun das in der Gruppe. Direkt hinter dem Vordermann wäre allerdings ein schlechter Platz: Dort sinkt die Luft und drückt nach unten.",
            "Neben seinen Flügelspitzen steigt sie dagegen auf. Wer schräg versetzt dahinter fliegt, wird ein Stück mitgetragen. Machen das alle so, entsteht ein <b>V</b>. Bei jungen Waldrappen, das sind große schwarze Zugvögel, haben Forscher genau das gemessen."],
          g(el) {
            let off = 0, f = 0;
            const w = (x) => { const g = (q) => q / (q * q + 90); return g(x + 44) - g(x - 44); }, trag = (o) => { let u = 0; for (let i = -42; i <= 42; i += 6) u += w(o + i); return -u; };
            const von = (x, y, g, k, kl) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${kl} rand" d="M-5 -2Q-22 ${-12 - k} -46 ${-2 - k * 1.5}Q-22 ${-1 - k * 0.7} -5 6ZM5 -2Q22 ${-12 - k} 46 ${-2 - k * 1.5}Q22 ${-1 - k * 0.7} 5 6Z"/><ellipse rx="8" ry="9" class="${kl} rand"/></g>`;
            const s = bild(el, 340, 210, "Zwei Vögel von hinten und von oben", `${[-26, 0, 26].map((x) => pfeil(66 + x, 74, 66 + x, 104, "lt dick", 8)).join("")}${[[56, 38], [80, 30], [106, 18]].map(([x, l]) => pfeil(66 + x, 104, 66 + x, 104 - l, "lt dick", 8)).join("")}<g id="v"></g><rect x="246" y="26" width="92" height="180" class="fp rand"/><rect x="256" y="60" width="26" height="145" class="fd"/><rect x="286" y="60" width="28" height="145" class="fc zart"/>${T(120, 16, "Blick von hinten", "klein mitte")}${T(292, 16, "von oben", "klein mitte")}${vogel(269, 58, 0.3, 0, "fb rand")}<g id="o"></g>`);
            const z = zeile(el);
            lauf(el, (t) => { const k = 9 * Math.sin(t * 5), q = 142 - f * 16; $(s, "#v").innerHTML = von(66, 46, 0.95, k, "fb") + von(66 + off, q, 1.05, 9 * Math.sin(t * 5 - 0.9), "fa"); });
            regler(el, { name: "Zweiter Vogel", min: 0, max: 116, wert: 0, text: (o) => (o < 20 ? "direkt dahinter" : trag(o) / trag(84) >= 0.75 ? "an der Flügelspitze" : o < 84 ? "halb daneben" : "weit daneben") }, (o) => {
              off = o; f = trag(o) / trag(84); f = Math.max(-1.6, f);
              $(s, "#o").innerHTML = vogel(269 + o * 0.43, 126, 0.3);
              $(s, "#v").innerHTML = von(66, 46, 0.95, 0, "fb") + von(66 + o, 142 - f * 16, 1.05, 0, "fa");
              z.innerHTML = f < 0 ? "Hier <b>sinkt die Luft</b>. Der Vogel muss kräftiger schlagen." : f < 0.75 ? "Die Luft trägt hier <b>kaum</b>." : "Hier <b>steigt die Luft</b> und trägt ein Stück mit.";
            });
            zeile(el, "Schematisch. Die Pfeile zeigen, wohin sich die Luft bewegt.");
          },
        },
        {
          h: "Elf Tage ohne Landung",
          t: ["Wie weit kommt man mit einem vollen Tank? Eine junge Pfuhlschnepfe, das ist ein Küstenvogel mit langem Schnabel, startete im Oktober 2022 in Alaska. Elf Tage später landete sie in Tasmanien, rund 13.560 Kilometer weiter. Sie war erst etwa fünf Monate alt.",
            "Ausruhen auf dem Wasser können Pfuhlschnepfen nicht. Sie schlagen fast ohne Pause mit den Flügeln. Was das kostet, steckt beim Start schon im Tank. Ob sie unterwegs schlafen, wird noch erforscht."],
          g(el) {
            const M = [184, 9], ST = [[195, 61], [181, 50], [178, 34], [178, 16], [174, 0], [166, -20], [158, -33], [148.3, -41]];
            const auf = ([lo, la]) => { const a = (lo - M[0]) * RAD, b = la * RAD, c = M[1] * RAD; let x = Math.cos(b) * Math.sin(a), y = Math.cos(c) * Math.sin(b) - Math.sin(c) * Math.cos(b) * Math.cos(a); const vorn = Math.sin(c) * Math.sin(b) + Math.cos(c) * Math.cos(b) * Math.cos(a) > 0, h = Math.hypot(x, y) || 1; if (!vorn) { x /= h; y /= h; } return [170 + 104 * x, 114 - 104 * y, vorn]; };
            const eng = (a, n, zu) => a.flatMap((p, i) => { const q = a[i + 1] ?? (zu ? a[0] : null); return q ? Array.from({ length: n }, (_, j) => [p[0] + ((q[0] - p[0]) * j) / n, p[1] + ((q[1] - p[1]) * j) / n]) : [p]; });
            // Strecke auf der Kugel in elf gleich lange Tage teilen
            const fein = eng(ST, 20), dist = (p, q) => Math.acos(grenze(Math.sin(p[1] * RAD) * Math.sin(q[1] * RAD) + Math.cos(p[1] * RAD) * Math.cos(q[1] * RAD) * Math.cos((p[0] - q[0]) * RAD), -1, 1)), L = fein.reduce((a, p, i) => [...a, i ? a[i - 1] + dist(fein[i - 1], p) : 0], []), bis = (w) => Math.max(0, L.findIndex((l) => l >= (L.at(-1) * w) / 11 - 1e-9)), P = fein.map(auf);
            const s = bild(el, 340, 228, "Erdkugel mit Blick auf den Pazifik, der Vogel fliegt von Alaska nach Tasmanien", `<clipPath id="zug-kl"><circle cx="170" cy="114" r="104"/></clipPath><circle cx="170" cy="114" r="104" class="fd rand"/><g clip-path="url(#zug-kl)"><path class="fb rand" d="${LAND.map((a) => eng(a, 4, true).map(auf)).filter((a) => a.some((p) => p[2])).map((a) => `${linie(a)}Z`).join("")}"/></g><path class="lt punktiert" d="${linie(P)}"/><path id="w" class="la fett"/><circle cx="170" cy="114" r="104" class="lt dick" fill="none"/>${[P[0], P.at(-1)].map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" class="fc rand voll"/>`).join("")}${T(P[0][0] + 14, P[0][1] + 2, "Alaska", "fett hof")}${T(P.at(-1)[0] + 26, P.at(-1)[1] + 4, "Tasmanien", "fett hof")}<g id="v"></g>`);
            const z = zeile(el);
            regler(el, { name: "Unterwegs seit", min: 0, max: 11, wert: 4, text: (w) => (w === 1 ? "1 Tag" : `${w} Tagen`) }, (w) => {
              const i = bis(w), a = P[Math.max(0, i - 1)], b = P[Math.max(1, i)];
              setze($(s, "#w"), { d: i ? linie(P.slice(0, i + 1)) : "" }); $(s, "#v").innerHTML = vogel(P[i][0].toFixed(1), P[i][1].toFixed(1), 0.4, Math.atan2(b[0] - a[0], a[1] - b[1]) / RAD);
              const km = zahl(Math.round((13560 * w) / 1100) * 100).replace(/\s/g, ".");
              z.innerHTML = w === 0 ? "Start in Alaska, mit <b>vollem Tank</b>." : w === 11 ? "<b>Gelandet.</b> 13.560 Kilometer, ohne einmal zu fressen." : `Rund <b>${km} Kilometer</b> geschafft, und nirgends eine Tankstelle.`;
            });
            zeile(el, "Der Weg ist ungefähr eingezeichnet, mit jeden Tag gleich viel Strecke. Das sind gut 1.200 Kilometer, etwa wie von Wien nach London.");
          },
        },
      ],
      paare: [["Innere Uhr", "Hilft, die Sonne als Kompass zu nutzen"], ["Polarstern", "Steht fast still und zeigt, wo Norden ist"], ["Fett", "Leichter Treibstoff für lange Strecken"], ["V-Form", "Steigende Luft vom Vordermann nutzen"]],
      merk: "Zugvögel tanken vor dem Start Fett, weil darin viel Energie in wenig Gewicht steckt. Manche sparen Kraft in der V-Form, und manche Vögel können sogar im Flug kurz schlafen.",
      frage: { f: "Ein Rastplatz an der Küste wird zugebaut, zu fressen gibt es dort nichts mehr. Ein magerer Zugvogel landet trotzdem. Was heißt das für ihn?", a: ["Er ist leicht und kommt so leichter übers Meer", "Er schläft sich aus und hat dann wieder Kraft", "Er kann nicht tanken und kommt kaum weiter"], r: 2, w: "Ohne Fett fehlt der Treibstoff, da hilft auch Schlaf nicht. Darum sind Rastplätze mit viel Futter für Zugvögel so wichtig." },
    },
  ],
  quellen: [
    ["NABU: Infopapier Vogelzug", "https://www.nabu.de/imperia/md/content/nabude/birdwatch/nabu-infopapier_vogelzug_final.pdf"],
    ["SRF: Was Milliarden Vögel in den Süden treibt", "https://www.srf.ch/news/schweiz/signal-zum-aufbruch-was-milliarden-voegel-in-den-sueden-treibt"],
    ["Cornell Lab: How Birds Find Their Way When They Migrate", "https://www.allaboutbirds.org/news/the-basics-migration-navigation/"],
    ["Universität Oldenburg, Einblicke: Orientierung der Zugvögel", "https://www.presse.uni-oldenburg.de/einblicke/42/mouritzen.pdf"],
    ["CORDIS: Wie Singvögel Magnetlinien lesen könnten", "https://cordis.europa.eu/article/id/466724-how-songbirds-could-read-the-earth-s-magnetic-lines/de"],
    ["Max-Planck-Gesellschaft: Dicke Vögel starten durch", "https://www.mpg.de/597029/pressemitteilung201002152"],
    ["Max-Planck-Gesellschaft: Schlaf im Flug bei Fregattvögeln", "https://www.mpg.de/10783234/frigatebirds-sleep-midflight"],
    ["EurekAlert: Formationsflug der Waldrappe", "https://www.eurekalert.org/pub_releases/2014-01/eaps-ntr011614.php"],
    ["Guinness World Records: Longest non-stop migration by a bird", "https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop%20-migration%20-by-a-bird"],
    ["RNZ: The mystery of how godwits sleep in flight", "https://www.rnz.co.nz/news/ourchangingworld/547422/the-mystery-of-how-godwits-sleep-in-flight"],
    ["Helle Stunden, Kilometer pro Tag und Treibstoffvergleich: eigene Rechnung", ""],
  ],
};
