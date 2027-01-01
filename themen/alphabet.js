import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, grenze, T } from "../grafik.js";

// Das A als Zeichnung: t = 0 Ochsenkopf, 1 Aleph, 2 Alpha, 3 A. Immer dieselben drei Striche, überblendet und gedreht.
const mix = (a, b, t) => a.map((p, i) => p.map((v, k) => v + (b[i][k] - v) * t));
const strich = (a, b, n) => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / (n - 1), a[1] + ((b[1] - a[1]) * i) / (n - 1)]);
const BEIN = [[[-58, -86], [-88, -66], [-76, -38], [-40, -32], [-34, 4], [-22, 42], [0, 62]], strich([-54, -60], [0, 62], 7), strich([-46, -62], [0, 62], 7), strich([-49, -58], [0, 62], 7)];
const QUER = [[[-40, -32], [0, -42], [40, -32]], strich([-74, -4], [74, -4], 3), strich([-32, -26], [27, -10], 3), strich([-34, -22], [34, -22], 3)];
const stand = (l, t) => { const i = Math.min(2, Math.floor(t)); return mix(l[i], l[i + 1], t - i); };
const f1 = (n) => n.toFixed(1);
// weiche Linie durch alle Punkte
const glatt = (p) => p.slice(1).reduce((d, b, i) => { const a = p[i], v = p[i - 1] ?? a, n = p[i + 2] ?? b; return `${d}C${f1(a[0] + (b[0] - v[0]) / 6)} ${f1(a[1] + (b[1] - v[1]) / 6)} ${f1(b[0] - (n[0] - a[0]) / 6)} ${f1(b[1] - (n[1] - a[1]) / 6)} ${f1(b[0])} ${f1(b[1])}`; }, `M${f1(p[0][0])} ${f1(p[0][1])}`);
const zeichen = (t, k = 1) => {
  const L = stand(BEIN, t), R = L.map(([x, y]) => [-x, y]), Q = stand(QUER, t), ochs = grenze(1 - t * 1.8, 0, 1), rom = grenze(t - 2, 0, 1), b = (w) => `style="stroke-width:${f1(w * k)}px"`;
  return `<g transform="rotate(${f1(90 * Math.min(t, 2))})">${ochs ? `<g opacity="${ochs.toFixed(2)}"><path class="fd" d="${glatt([...L.slice(3), ...R.slice(3).reverse().slice(1)])}Q0 -44 ${f1(L[3][0])} ${f1(L[3][1])}Z"/><path class="fd lt" ${b(4)} d="M-44 -26C-62 -30 -76 -20 -80 -6C-64 -2 -50 -8 -42 -18ZM44 -26C62 -30 76 -20 80 -6C64 -2 50 -8 42 -18Z"/><circle cx="-17" cy="-6" r="5.500" class="fl"/><circle cx="17" cy="-6" r="5.500" class="fl"/><circle cx="-7" cy="46" r="3" class="fl"/><circle cx="7" cy="46" r="3" class="fl"/></g>` : ""}
    <path class="lt" ${b(8 + 7 * rom)} d="${glatt(L)}"/><path class="lt" ${b(8 - 2 * rom)} d="${glatt(R)}"/><path class="lt" ${b(8 - 2 * rom)} d="${glatt(Q)}"/>${rom ? `<path class="lt" opacity="${rom.toFixed(2)}" ${b(6)} d="M-68 -64H-32M34 -64H66"/>` : ""}</g>`;
};

// Vereinfachte Küsten aus Längen- und Breitengraden.
const px = ([l, b]) => [(l - 8) * 11, (44.9 - b) * 13.6];
const land = (p) => `M${p.map((q) => px(q).map(f1).join(" ")).join("L")}Z`;
const KUESTEN = [
  [[7, 46], [7, 44.2], [8.9, 44.4], [9.8, 44.05], [10.3, 43.55], [10.5, 42.95], [11.1, 42.4], [12.25, 41.75], [13.5, 41.22], [14.2, 40.8], [14.9, 40.5], [15.3, 40.03], [16.1, 38.9], [15.65, 38], [16.1, 37.93], [16.6, 38.4], [17.15, 39], [16.6, 39.65], [16.9, 40.4], [17.9, 40.25], [18.37, 39.8], [18.5, 40.15], [18, 40.65], [16.9, 41.13], [15.95, 41.55], [16.18, 41.85], [15.2, 41.95], [14.2, 42.48], [13.5, 43.62], [12.6, 44.05], [12.3, 44.6], [12.4, 46]],
  [[13.6, 46], [13.9, 44.8], [14.9, 44.9], [15.2, 44.1], [16.4, 43.5], [18.1, 42.6], [19.4, 41.85], [19.4, 40.4], [20, 39.7], [20.75, 38.95], [21.3, 38.35], [22.9, 38.15], [22.9, 37.95], [21.7, 38.2], [21.15, 37.85], [21.7, 36.9], [22.4, 36.5], [22.8, 36.8], [23.15, 36.5], [22.95, 37.3], [23.45, 37.45], [23.2, 37.9], [23.6, 37.9], [24.05, 37.65], [24, 38.2], [22.95, 38.9], [23.3, 39.2], [22.65, 39.9], [22.7, 40.5], [23.3, 40.2], [24.3, 40.15], [23.85, 40.7], [24.4, 40.9], [25.9, 40.85], [26.2, 40.1], [27.5, 40.97], [28.9, 41], [28.2, 41.6], [27.6, 42.5], [27.95, 43.2], [28.7, 44], [28.7, 46]],
  [[29.2, 41.2], [31.4, 41.3], [33.3, 42], [35.1, 42.05], [36.3, 41.4], [37.5, 41], [40, 41], [40, 26], [35.6, 26], [34.8, 28.1], [34.95, 29.5], [34.45, 28.2], [34.25, 27.75], [33.6, 28.15], [33.2, 28.7], [32.6, 29.9], [32.3, 29.6], [32.7, 28.8], [33.3, 28], [34, 26], [7, 26], [7, 36.9], [9.85, 37.3], [10.3, 36.85], [11.05, 37.05], [10.6, 36.4], [11.1, 35.2], [10.1, 33.9], [11.1, 33.4], [13.2, 32.9], [15.2, 32.35], [16.6, 31.2], [19.2, 30.3], [20.05, 31], [20.05, 32.1], [21.6, 32.93], [23.2, 32.4], [25.2, 31.55], [27.25, 31.37], [29, 30.85], [31, 31.6], [32.3, 31.27], [33.8, 31.13], [34.4, 31.5], [34.97, 32.83], [35.65, 34.12], [35.75, 35.5], [36.15, 36.6], [34.6, 36.75], [33.9, 36.25], [32.8, 36.03], [32, 36.53], [30.7, 36.87], [30.5, 36.3], [29.1, 36.6], [27.4, 36.7], [27.2, 37.7], [26.3, 38.3], [26.9, 38.5], [26.8, 39.4], [26.1, 39.5], [26.3, 40.05], [27.8, 40.4], [29.4, 40.6]],
  [[12.45, 37.9], [13.3, 38.2], [15.6, 38.27], [15.1, 37.4], [15.1, 36.68], [12.9, 37.55]], [[8.2, 40.9], [9.2, 41.25], [9.8, 40.5], [9.55, 39.15], [8.9, 38.9], [8.4, 39.2]], [[8.6, 42.4], [9.4, 43], [9.55, 42.1], [9.2, 41.4], [8.7, 41.7]], [[23.55, 35.5], [25.1, 35.35], [26.3, 35.25], [26.2, 35], [24.8, 34.95], [23.55, 35.25]], [[32.3, 35.05], [33, 35.35], [34.55, 35.7], [33.95, 35.05], [32.9, 34.6]],
].map((p) => `<path class="fd rand" d="${land(p)}"/>`).join("");

export const karte = {
  id: "alphabet", kat: "geschichte", titel: "Woher kommt unser Alphabet?", kurz: "Alphabet",
  deckel: `<g transform="translate(100 104) scale(1.08)"><path class="fa rand" d="M-42 -34L-26 40Q0 82 26 40L42 -34Q0 -52 -42 -34Z"/><path class="fc rand" d="M-40 -32C-66 -34 -92 -52 -66 -92C-70 -64 -54 -54 -30 -50ZM40 -32C66 -34 92 -52 66 -92C70 -64 54 -54 30 -50Z"/><path class="fa rand" d="M-43 -26C-66 -30 -80 -18 -84 0C-66 4 -50 -4 -39 -12ZM43 -26C66 -30 80 -18 84 0C66 4 50 -4 39 -12Z"/><circle cx="-18" cy="-8" r="7" class="fl"/><circle cx="18" cy="-8" r="7" class="fl"/><path class="fp rand" d="M-20 34Q0 20 20 34Q20 62 0 62T-20 34Z"/><circle cx="-8" cy="44" r="3.500" class="fl"/><circle cx="8" cy="44" r="3.500" class="fl"/></g>`,
};

/* ---- Bilder, die im ganzen Thema gleich aussehen, etwa 80 breit und 90 hoch um den Nullpunkt ---- */
const HAUS = `<path class="fa rand" d="M-42 -8L0 -44L42 -8Z"/><rect x="-32" y="-8" width="64" height="48" class="fp rand"/><rect x="-9" y="10" width="18" height="30" class="fb rand"/><rect x="14" y="2" width="12" height="12" class="fc rand"/>`;
const WASSER = `<path class="lb sehrfett" d="M-42 -26q10.500 -14 21 0t21 0 21 0 21 0M-42 0q10.500 -14 21 0t21 0 21 0 21 0M-42 26q10.500 -14 21 0t21 0 21 0 21 0"/>`;
const OCHSE = `<g transform="translate(0 4) scale(.56)">${zeichen(0, 1.1)}</g>`;
const RING = `<circle cy="10" r="27" class="lc" style="stroke-width:10px"/><circle cy="10" r="33" class="lt"/><circle cy="10" r="22" class="lt"/><path class="fa rand" d="M-16 -36H16L24 -26L0 -10L-24 -26Z"/>`;
const APFEL = `<path class="lt dick" d="M0 -18Q0 -32 8 -38"/><path class="fb rand" d="M4 -28Q14 -46 32 -38Q24 -22 4 -28Z"/><path class="fa rand" d="M0 -16C-14 -28 -38 -20 -36 6C-34 30 -16 44 0 36C16 44 34 30 36 6C38 -20 14 -28 0 -16Z"/>`;
const TISCH = `<rect x="-42" y="-22" width="84" height="13" rx="3" class="fc rand"/><path class="fc rand" d="M-35 -9H-25V38H-35ZM25 -9H35V38H25Z"/>`;
const ANTON = `<path class="fb rand" d="M-34 44Q-34 18 0 18T34 44Z"/><circle cy="-10" r="28" class="fp rand"/><path class="fl" d="M-29 -14Q-28 -42 2 -40T29 -14Q14 -26 -4 -24T-29 -14Z"/><circle cx="-10" cy="-8" r="3" class="fl"/><circle cx="10" cy="-8" r="3" class="fl"/><path class="lt dick" d="M-9 5Q0 12 9 5"/>`;
const HASE = `<path class="fc rand" d="M-12 -20C-26 -52 -18 -62 -11 -56C-4 -50 -4 -34 -3 -24C0 -40 6 -58 13 -54C20 -48 10 -30 6 -20C16 -14 18 0 8 6C30 12 34 44 20 50H-18C-32 44 -26 14 -8 6C-20 0 -20 -14 -12 -20Z"/><circle cx="-6" cy="-9" r="2.500" class="fl"/><circle cx="6" cy="-9" r="2.500" class="fl"/><circle cx="27" cy="40" r="8" class="fp rand"/><path class="lt" d="M-3 0H3L0 3ZM-8 50V36M8 50V36"/>`;
const HOSE = `<path class="fb rand" d="M-26 -46H26L32 50H8L0 -10L-8 50H-32Z"/><path class="lt" d="M-26 -34H26M0 -34V-10M-24 -34Q-20 -20 -28 -16M24 -34Q20 -20 28 -16"/>`;
// Buchstabe auf einem Kästchen: Mitlaute weiß, Selbstlaute rosa
const SELBST = "AEIOU", stein = (x, y, b, g = 44, neu = 0) => { const v = SELBST.includes(b); return `<rect x="${f1(x)}" y="${y}" width="${g}" height="${f1(g * 1.2)}" rx="5" class="${v || neu ? "fa" : "fp"} rand"/><text x="${f1(x + g / 2)}" y="${f1(y + g * 0.84)}" class="mitte fett ${v || neu ? "aufa" : ""}" style="font-size:${f1(g * 0.7)}px">${b}</text>`; };
const gross = (x, y, t, px, k = "") => `<text x="${x}" y="${y}" class="mitte fett ${k}" style="font-size:${px}px">${t}</text>`;

export default {
  einstieg: "Dreh ein großes A auf den Kopf. Siehst du die Hörner? Unser erster Buchstabe war einmal ein Ochse. Wie aus Bildern Buchstaben wurden, kannst du hier selbst ausprobieren.",
  schaetz: { f: "Wie viele Buchstaben hatte das Alphabet der Phönizier, von dem unseres abstammt?", min: 2, max: 100, schritt: 1, r: 22, e: "Buchstaben", w: "Nur 22, und kein einziger davon stand für a, e, i, o oder u. Warum das so war, liest du in Teil 2." },
  teile: [
    {
      titel: "Wie wurde aus einem Ochsen ein A?",
      schritte: [
        {
          h: "Mit Bildern kommt man nicht weit",
          t: ["Stell dir vor, es gibt noch keine Buchstaben. Du willst trotzdem etwas aufschreiben. Ein Ochse? Den zeichnest du einfach. Auch Haus und Wasser gehen leicht.",
            "Aber wie zeichnest du „heute“, „vielleicht“ oder den Namen deiner Tante? Dafür gibt es kein Bild. Und selbst wenn, müsste jeder Leser tausende Bilder auswendig kennen. Es braucht also einen Trick, mit dem wenige Zeichen für alle Wörter reichen."],
          g(el) {
            const s = bild(el, 340, 180, "Ein Blatt Papier mit einer Zeichnung", `<path class="fp rand" d="M76 8H264V172H76Z"/><g id="b" transform="translate(170 90) scale(1.35)"></g><g id="f"><path class="fa rand" d="M0 0L10 -24L66 -80L82 -64L26 -8Z"/><path class="fl" d="M0 0L5 -12L12 -5Z"/></g>`), z = zeile(el);
            wahl(el, ["Ochse", "Haus", "Wasser", "heute"], (i) => {
              $(s, "#b").innerHTML = [OCHSE, HAUS, WASSER, `<text y="26" class="mitte fett" style="font-size:78px">?</text>`][i]; setze($(s, "#f"), { transform: `translate(${[244, 240, 240, 212][i]} ${[150, 156, 150, 138][i]})` });
              z.innerHTML = ["Ein <b>Ochse</b>, das erkennt jeder.", "Ein <b>Haus</b>, auch kein Problem.", "<b>Wasser</b>, das geht mit ein paar Wellen.", "<b>Heute?</b> Dafür fällt dir kein Bild ein."][i];
            });
          },
        },
        {
          h: "Der Trick: Nur der erste Laut zählt",
          t: ["Am Telefon buchstabierst du vielleicht so: A wie Anton, B wie Berta. Du meinst dabei gar nicht den Anton. Du meinst nur den ersten Laut seines Namens.",
            "Denselben Trick hatten Menschen in Ägypten und am Sinai <b>vor mehr als 3.500 Jahren</b>. In ihrer Sprache hieß das Haus ungefähr „bet“. Also zeichneten sie ein Haus und meinten nur B. Wasser hieß „mem“, sein Bild bedeutete M. Aus Bildern für Dinge wurden Zeichen für Laute."],
          g(el) {
            const d = [[ANTON, "ANTON", "Anton"], [HAUS, "BET", "Haus"], [WASSER, "MEM", "Wasser"]];
            const s = bild(el, 340, 170, "Ein Bild, sein Name und der erste Laut davon", `<rect x="8" y="22" width="118" height="126" rx="8" class="fd rand"/><g id="b" transform="translate(67 84) scale(1.1)"></g><g id="p"><path class="lt dick" d="M134 86H152M145 79L152 86L145 93"/></g><g id="n"></g>`), z = zeile(el);
            let wer = 0, st = 1;
            const mal = () => {
              const [b, n, deutsch] = d[wer], g = n.length > 3 ? 32 : 48; $(s, "#b").innerHTML = b; setze($(s, "#p"), { opacity: st ? 1 : 0 });
              $(s, "#n").innerHTML = st ? [...n].map((c, k) => `<g opacity="${st === 2 && k ? 0.15 : 1}"><rect x="${162 + k * (g + 4)}" y="${86 - g * 0.6}" width="${g}" height="${g * 1.2}" rx="5" class="${k || st < 2 ? "fp" : "fa"} rand"/>${gross(162 + k * (g + 4) + g / 2, 86 + g * 0.25, c, g * 0.7, k || st < 2 ? "" : "aufa")}</g>`).join("") : "";
              z.innerHTML = st === 0 ? `Zuerst nur ein Bild: <b>${deutsch}</b>.` : st === 1 ? (wer ? `<b>${deutsch}</b> hieß damals ungefähr „${n.toLowerCase()}“.` : "Das ist der <b>Anton</b>.") : `Gemeint ist nur der erste Laut: <b>${n[0]}</b>.`;
            };
            wahl(el, ["Anton", "Haus", "Wasser"], (i) => { wer = i; mal(); });
            regler(el, { name: "Schritt", min: 0, max: 2, wert: 1, text: (w) => ["Bild", "Name", "erster Laut"][w] }, (w) => { st = w; mal(); });
          },
        },
        {
          h: "Jetzt geht jedes Wort",
          t: ["Hast du genug solche Zeichen, kannst du alles schreiben, was man sagen kann. Auch „heute“ und den Namen der Tante. Du setzt die Laute einfach hintereinander.",
            "Probier es auf Deutsch. Hier sind vier Bilder: Apfel, Haus, Ring und Tisch. Lies von jedem nur den ersten Laut. Ring, Apfel, Tisch heißt dann RAT. Einen guten Rat kann niemand zeichnen, aber so kannst du ihn aufschreiben."],
          g(el) {
            const B = [["Apfel", "A", APFEL], ["Haus", "H", HAUS], ["Ring", "R", RING], ["Tisch", "T", TISCH]], W = { RAT: "wie in „ein guter Rat“", HAT: "wie in „sie hat Zeit“", ART: "wie in „auf diese Art“", TAT: "wie in „eine gute Tat“", AHA: "jetzt ist alles klar" };
            const s = bild(el, 340, 216, "Oben drei Bilder mit ihren ersten Lauten, unten vier Bilder zur Auswahl", `${[0, 1, 2].map((i) => `<rect x="${47 + i * 84}" y="4" width="78" height="112" rx="8" class="leer"/>`).join("")}<g id="w"></g>${B.map(([n, , b], i) => `<g class="q" aria-label="${n}"><rect x="${4 + i * 84}" y="130" width="80" height="82" rx="8" class="fd rand"/><g transform="translate(${44 + i * 84} 171) scale(.72)">${b}</g></g>`).join("")}`);
            const z = zeile(el); let w = [2, 0, 3];
            const mal = () => {
              $(s, "#w").innerHTML = w.map((i, k) => `<g transform="translate(${86 + k * 84} 38) scale(.66)">${B[i][2]}</g>${gross(86 + k * 84, 108, B[i][1], 34)}`).join("");
              const t = w.map((i) => B[i][1]).join(""); z.innerHTML = w.length < 3 ? `Noch ${3 - w.length === 1 ? "ein Bild" : `${3 - w.length} Bilder`}.` : W[t] ? `<b>${t}</b>, ${W[t]}. Tipp drei neue Bilder an.` : `<b>${t}</b> gibt es nicht. Versuch HAT, ART, TAT oder AHA.`;
            };
            tippbar(s, ".q", (i) => { w = w.length === 3 ? [i] : [...w, i]; mal(); }); mal();
          },
        },
        {
          h: "Aus dem Ochsen wird ein schnelles Zeichen",
          t: ["Der Ochse hieß „aleph“. Auch sein Bild stand nur für den ersten Laut. Darum musste es nicht mehr aussehen wie ein Ochse. Hauptsache, alle erkannten das Zeichen. Und wer viel schreibt, lässt weg, was er nicht braucht. Übrig blieben drei Striche.",
            "Auch wie herum es steht, war nicht wichtig. Im Lauf der Zeit drehte sich das Zeichen. Heute steht der Ochse auf seinen Hörnern, und wir sagen A dazu."],
          g(el) {
            const st = [["Ochsenkopf", "Ein <b>Ochsenkopf</b> mit zwei Hörnern."], ["nur Striche", "Nur mehr <b>drei Striche</b>. Die Hörner zeigen jetzt zur Seite."], ["umgedreht", "Die Hörner zeigen <b>nach unten</b>."], ["heute", "Unser <b>A</b>. Seine zwei Beine sind die alten Hörner."]];
            const s = bild(el, 340, 200, "Ein Ochsenkopf verwandelt sich Schritt für Schritt in ein A", `<g id="g" transform="translate(170 100) scale(1.05)"></g>`), z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 3, schritt: 0.02, wert: 0, text: (t) => st[Math.round(t)][0] }, (t) => { $(s, "#g").innerHTML = zeichen(t); z.innerHTML = t > 0.25 && t < 0.8 ? "Das Bild wird <b>einfacher</b> und kippt zur Seite." : t > 1.2 && t < 1.8 ? "Das Zeichen <b>dreht sich</b> weiter." : st[Math.round(t)][1]; });
            zeile(el, "Vereinfacht. Der Wandel dauerte viele Jahrhunderte, und die Zeichen sahen nicht überall gleich aus.");
          },
        },
      ],
      merk: "Jemand zeichnete einen Ochsen und meinte nur den ersten Laut seines Namens. Das Bild wurde immer einfacher und drehte sich, bis unser A daraus wurde.",
      frage: { f: "Du willst nach demselben Trick ein Zeichen für S erfinden. Was zeichnest du?", a: ["Eine Sonne, denn Sonne beginnt mit S", "Einen Haken, der wie ein S gebogen ist", "Ein Glas, denn Glas hört mit S auf"], r: 0, w: "Es zählt nur der erste Laut des Namens. Wie das Ding aussieht, ist egal. Die Form wird ohnehin später einfacher." },
    },
    {
      titel: "Warum fehlten die Selbstlaute?",
      schritte: [
        {
          h: "Es gibt zwei Sorten von Lauten",
          t: ["Sag laut „aaa“. Dein Mund ist offen, die Luft strömt frei heraus. Das geht auch mit e, i, o und u. Sie klingen von selbst, darum heißen sie <b>Selbstlaute</b>.",
            "Jetzt sag „mmm“ oder „t“. Da ist etwas im Weg: Bei m sind die Lippen zu, bei t sperrt die Zunge. Solche Laute heißen <b>Mitlaute</b>. Merk dir nur das: Selbstlaut offen, Mitlaut versperrt."],
          g(el) {
            const M = [["A", 30, 30, "Mund weit offen, die Luft strömt <b>frei</b>: ein Selbstlaut."], ["O", 17, 20, "Runder Mund, die Luft strömt <b>frei</b>: ein Selbstlaut."], ["M", 30, 0, "Die Lippen sind <b>zu</b>: ein Mitlaut."], ["T", 26, 11, "Die Zunge <b>sperrt</b> hinter den Zähnen: ein Mitlaut."]];
            const s = bild(el, 340, 190, "Ein Gesicht spricht einen Laut", `<circle cx="120" cy="96" r="88" class="fc rand"/><circle cx="90" cy="62" r="7" class="fl"/><circle cx="150" cy="62" r="7" class="fl"/><path class="lt dick" d="M120 74L113 94H122"/><g id="m"></g><g id="p"><path class="la sehrfett" d="M178 132H222M208 118L222 132L208 146"/></g><path id="x" class="lt sehrfett" d="M222 112V152"/><g id="b"></g>`), z = zeile(el);
            wahl(el, ["A", "O", "M", "T"], (i) => {
              const [b, w, h, t] = M[i], frei = i < 2, y = 132;
              $(s, "#m").innerHTML = `<ellipse cx="120" cy="${y}" rx="${w + 6}" ry="${h + 7}" class="fa rand"/>${h ? `<ellipse cx="120" cy="${y}" rx="${w}" ry="${h}" class="fl"/>` : `<path class="lt dick" d="M${120 - w} ${y}H${120 + w}"/>`}${i === 3 ? `<path class="fp rand" d="M100 ${y - 7}Q120 ${y - 13} 140 ${y - 7}V${y - 2}H100Z"/><path class="fa rand" d="M102 ${y + 8}Q104 ${y - 3} 120 ${y - 3}T138 ${y + 8}Q120 ${y + 13} 102 ${y + 8}Z"/>` : ""}`;
              setze($(s, "#p"), { opacity: frei ? 1 : 0 }); setze($(s, "#x"), { opacity: frei ? 0 : 1 }); $(s, "#b").innerHTML = stein(250, 50, b, 70); z.innerHTML = t;
            });
            zeile(el, "In diesem Teil sind Selbstlaute immer farbig hinterlegt, Mitlaute nicht.");
          },
        },
        {
          h: "Ohne Selbstlaute kann man oft noch lesen",
          t: ["Lies das: GTN MRGN. Du hast es verstanden, obwohl alle Selbstlaute fehlen. Umgekehrt klappt es nicht. Aus UE OE errät niemand etwas. Die Mitlaute sind das Gerüst eines Wortes, der Rest lässt sich oft ergänzen.",
            "Genau so schrieben die <b>Phönizier</b>. Das waren Menschen an der Küste des heutigen Libanon, vor rund 3.000 Jahren. Ihr Alphabet hatte 22 Zeichen, und alle standen für Mitlaute. Wer die Sprache konnte, ergänzte den Rest."],
          g(el) {
            const s = bild(el, 340, 140, "Guten Morgen in Buchstaben, mit und ohne Selbstlaute", ["GUTEN", "MORGEN"].map((w, r) => [...w].map((b, i) => `<g class="b" data-v="${SELBST.includes(b) ? 1 : 0}">${stein(170 - (w.length * 50 - 6) / 2 + i * 50, 8 + r * 66, b)}</g>`).join("")).join("")), z = zeile(el);
            wahl(el, ["alles", "nur GTN", "nur UE"], (i) => { $$(s, ".b").forEach((g) => setze(g, { opacity: i === 0 || (i === 1) === (g.dataset.v === "0") ? 1 : 0.06 })); z.innerHTML = ["So schreiben wir heute: <b>beide Sorten</b>.", "Nur Mitlaute: Man kann es <b>noch lesen</b>.", "Nur Selbstlaute: Das ergibt <b>keinen Sinn</b>."][i]; }, 1);
          },
        },
        {
          h: "Der Trick lieferte gar keine",
          t: ["Warum fehlten die Selbstlaute? Denk an den Trick: Jedes Zeichen steht für den ersten Laut eines Wortes. In der Sprache der Phönizier begann aber jedes Wort mit einem Mitlaut. So kam nie ein a, e, i, o oder u heraus.",
            "Und „aleph“, der Ochse? Vor dem a steckt ein leises Knacken im Hals. Sag langsam „be-achten“. Zwischen e und a macht der Hals kurz zu. Für die Phönizier war dieses Knacken ein eigener Mitlaut."],
          g(el) {
            const W = ["B", "E", "A", "CH", "T", "E", "N"], X = [34, 76, 146, 190, 230, 268, 306];
            const s = bild(el, 340, 196, "Das Wort beachten, darunter der Hals, der beim Knacken zumacht", `${W.map((b, i) => `<text x="${X[i]}" y="38" class="w mitte fett" style="font-size:27px">${b}</text>`).join("")}<path class="lt dick" d="M111 16V46"/><path id="z" class="fa rand" d="M0 50L9 64H-9Z"/>
              <path class="fd rand" d="M60 92H280V188H60Z"/><path class="fgp rand" d="M56 116H284V164H56Z"/><path id="o" class="fc rand"/><path id="u" class="fc rand"/><path id="l" class="la fett"/>${T(170, 84, "Blick in den Hals", "klein mitte")}`), z = zeile(el);
            regler(el, { name: "Langsam sprechen", min: 0, max: 100, wert: 6, text: () => "" }, (w) => {
              const x = 34 + w * 2.72, zu = grenze(1 - Math.abs(x - 111) / 22, 0, 1), h = 8 + zu * 16, i = X.reduce((m, v, k) => (Math.abs(v - x) < Math.abs(X[m] - x) ? k : m), 0);
              setze($(s, "#z"), { transform: `translate(${f1(x)} 0)` }); $$(s, ".w").forEach((t, k) => setze(t, { opacity: k === i && zu < 0.5 ? 1 : 0.4 }));
              setze($(s, "#o"), { d: `M140 116Q170 ${f1(116 + h * 2)} 200 116Z` }); setze($(s, "#u"), { d: `M140 164Q170 ${f1(164 - h * 2)} 200 164Z` });
              setze($(s, "#l"), { d: zu > 0.6 ? "M70 140H128M118 131L128 140L118 149" : "M70 140H270M260 131L270 140L260 149" });
              z.innerHTML = zu > 0.6 ? "Hier macht der Hals <b>kurz zu</b>. Das ist das Knacken." : x < 111 ? "„be“: Die Luft strömt durch den Hals." : "„achten“: Die Luft strömt wieder. Das a beginnt erst <b>nach</b> dem Knacken.";
            });
            zeile(el, "Vereinfacht. Auch im Deutschen sagen viele das Knacken vor einem a, wir schreiben es nur nicht.");
          },
        },
        {
          h: "Bei den Griechen ging das schief",
          t: ["Später lernten die Griechen diese Zeichen kennen. In ihrer Sprache begannen viele Wörter mit einem Selbstlaut. Und oft hing die Bedeutung genau daran.",
            "Im Deutschen ist es ähnlich. H S kann Hase heißen, Hose oder Haus. Ohne Selbstlaute musst du raten. Bei „Guten Morgen“ hilft dir die Gewohnheit, bei einem einzelnen Wort hilft nichts. Die Griechen brauchten also Zeichen für a, e, i, o und u."],
          g(el) {
            const w = ["HS", "HASE", "HOSE", "HAUS"], s = bild(el, 340, 210, "Die Buchstaben H und S mit verschiedenen Selbstlauten und die Bilder dazu", `<g id="w"></g>${[HASE, HOSE, HAUS].map((b, i) => `<g class="b" transform="translate(${58 + i * 112} 150)">${b}</g>`).join("")}`), z = zeile(el);
            wahl(el, ["H S", "a und e", "o und e", "a und u"], (i) => {
              const n = w[i].length, x0 = 170 - (n * 52 - 8) / 2; $(s, "#w").innerHTML = [...w[i]].map((b, k) => stein(x0 + k * 52, 8, b)).join("");
              $$(s, ".b").forEach((g, k) => setze(g, { opacity: !i || k === i - 1 ? 1 : 0.15 })); z.innerHTML = ["Nur Mitlaute: <b>Alle drei</b> Bilder passen.", "Jetzt ist klar: der <b>Hase</b>.", "Jetzt ist klar: die <b>Hose</b>.", "Jetzt ist klar: das <b>Haus</b>."][i];
            });
          },
        },
        {
          h: "So bekam das A seinen Klang",
          t: ["Die Griechen hatten Glück. Einige Zeichen standen für Mitlaute, die es im Griechischen nicht gab. Das Knacken vom Ochsen war so einer. Dieses Zeichen war also frei.",
            "Im Namen „aleph“ hörten sie vorne einfach ein a. Also nahmen sie den Ochsen für a und nannten ihn <b>Alpha</b>. Ähnlich machten sie es mit e, i, o und u. Ob das Absicht war oder ein glückliches Missverständnis, weiß man nicht. Seither haben die Selbstlaute eigene Buchstaben."],
          g(el) {
            const D = [["A", "M26 -25L-25 0L26 25M6 -30V30", "Der <b>Ochse</b> war ein Knacken. Jetzt ist er ein a."], ["E", "M14 30V-26H-18M14 -8H-16M14 10H-14", "Ein <b>Hauchlaut</b>, ähnlich unserem h. Jetzt ist er ein e."], ["I", "M16 -26H-6L-16 -2H12M-16 -2L-4 26H16", "Ein <b>j</b>. Das klingt fast wie i, also passt es gut."], ["O", "M0 -21A21 21 0 1 0 0 21A21 21 0 1 0 0 -21", "Das Bild war ein <b>Auge</b>, der Laut kam tief aus der Kehle. Jetzt ist es ein o."], ["U", "M0 30V4M0 4Q-20 0 -18 -26M0 4Q20 0 18 -26", "Ein <b>w</b> wie im englischen „water“. Das klingt fast wie u."]];
            const an = [0, 0, 0, 0, 0], s = bild(el, 340, 150, "Fünf phönizische Zeichen werden zu griechischen Selbstlauten", D.map((_, i) => `<g class="k"><rect x="${2 + i * 68}" y="8" width="64" height="108" rx="8" class="rand"/><g></g></g>`).join("") + `<text id="t" x="170" y="140" class="klein mitte"></text>`), z = zeile(el, "Tipp die Zeichen der Reihe nach an.");
            const mal = () => { $$(s, ".k").forEach((g, i) => { setze(g.children[0], { class: `${an[i] ? "fa" : "fp"} rand` }); g.children[1].innerHTML = an[i] ? gross(34 + i * 68, 80, D[i][0], 50, "aufa") : `<path class="lt" style="stroke-width:6px" transform="translate(${34 + i * 68} 62)" d="${D[i][1]}"/>`; }); const n = an.filter(Boolean).length; $(s, "#t").textContent = `${n} von 5 Mitlauten sind jetzt Selbstlaute`; };
            tippbar(s, ".k", (i) => { an[i] = 1; mal(); z.innerHTML = D[i][2]; }); mal();
            knopf(el, "Von vorne", () => { an.fill(0); mal(); z.innerHTML = "Tipp die Zeichen der Reihe nach an."; });
            zeile(el, "Zeichen vereinfacht. Das griechische Zeichen für u sah aus wie ein Y.");
          },
        },
      ],
      merk: "Jedes Zeichen stand für den ersten Laut eines Wortes, und das war in dieser Sprache ein Mitlaut. Erst die Griechen machten aus übrigen Zeichen a, e, i, o und u.",
      frage: { f: "Stell dir eine Sprache vor, in der jedes Wort mit einem Selbstlaut beginnt. Du wendest denselben Trick an. Was fehlt dir am Ende?", a: ["Nichts, es kommen alle Laute vor", "Zeichen für b, k, m, t und s", "Zeichen für a, e, i, o und u"], r: 1, w: "Der Trick liefert nur Laute, mit denen Wörter beginnen. Hier wären das lauter Selbstlaute. Bei den Phöniziern war es genau umgekehrt." },
    },
    {
      titel: "Wie kam das Alphabet zu uns?",
      schritte: [
        {
          h: "Händler hatten es im Gepäck",
          t: ["Ein gutes Rezept wandert von Küche zu Küche. Jeder kocht es nach und ändert eine Kleinigkeit. So war es auch mit den Buchstaben, und am Anfang der Reise stehen die Phönizier aus Teil 2.",
            "Sie fuhren mit Schiffen übers Mittelmeer und handelten. Wer Waren verkauft, will sich merken, was er geladen hat und wer noch zahlen muss. Dafür ist eine Schrift mit nur 22 Zeichen praktisch: Man lernt sie schnell."],
          g(el) {
            const K = `<path class="fc rand" d="M-9 -20H9L6 -12Q18 -4 14 10L7 22H-7L-14 10Q-18 -4 -6 -12Z"/><path class="lt" d="M-6 -14Q-18 -12 -14 0M6 -14Q18 -12 14 0"/>`, H = `<path class="fb rand" d="M-22 8H16V20H-22ZM-18 -4H20V8H-18ZM-12 -16H14V-4H-12Z"/>`, S = `<path class="fa rand" d="M-18 -14Q0 -22 18 -14V18Q0 10 -18 18Z"/><path class="lp dick" d="M-18 -2Q0 -10 18 -2"/>`, G = [["Krug", "K", K], ["Holz", "H", H], ["Stoff", "S", S]], n = [0, 0, 0];
            const s = bild(el, 340, 226, "Ein Handelsschiff, drei Waren am Kai und eine Liste", `<g class="zu"></g><path class="fb" d="M0 112H226V150H0Z"/><path class="lt dick" d="M110 104V14"/><path class="fp rand" d="M60 22H160Q168 46 158 72H62Q70 46 60 22Z"/><path class="fd rand" d="M10 84Q16 100 34 102H186Q206 100 212 76Q222 128 176 134H48Q8 130 10 84Z"/><g id="l"></g><path class="lp dick" d="M6 138q10 -6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0"/>
              <rect x="0" y="150" width="226" height="80" class="fd"/>${G.map((g, i) => `<g class="w" aria-label="${g[0]} einladen"><rect x="${8 + i * 72}" y="156" width="66" height="66" rx="8" class="fp rand"/><g transform="translate(${41 + i * 72} 189)">${g[2]}</g></g>`).join("")}<path class="fp rand" d="M238 14H334V212H238Z"/>${T(286, 36, "Liste", "mitte fett")}<path class="ld" d="M248 46H324"/><g id="t"></g>`);
            const z = zeile(el, "Tipp unten auf die Waren und <b>belade das Schiff</b>.");
            const mal = () => { $(s, "#t").innerHTML = G.map((g, i) => `${gross(256, 84 + i * 46, g[1], 24)}<path class="la fett" d="${Array.from({ length: n[i] }, (_, k) => `M${276 + k * 11} ${66 + i * 46}V${84 + i * 46}`).join("")}"/>`).join(""); $(s, "#l").innerHTML = G.flatMap((g, i) => Array.from({ length: n[i] }, (_, k) => `<g transform="translate(${42 + i * 50 + k * 11} ${92 - (k % 2) * 3}) scale(.5)">${g[2]}</g>`)).join(""); };
            tippbar(s, ".w", (i) => { if (n[i] < 5) { n[i]++; z.innerHTML = `Ein ${["Krug", "Bündel Holz", "Ballen Stoff"][i]} mehr: ein Strich neben dem <b>${G[i][1]}</b>.`; } else { n.fill(0); z.innerHTML = "Das Schiff ist voll und fährt ab. <b>Neue Liste.</b>"; } mal(); });
            n[0] = 2; n[1] = 1; mal();
            zeile(el, "Erfundenes Beispiel mit unseren Buchstaben.");
          },
        },
        {
          h: "Von Küste zu Küste bis nach Rom",
          t: ["Vor etwa 2.800 Jahren übernahmen die Griechen die Zeichen und fügten die Selbstlaute hinzu. Das war die größte Änderung am Rezept.",
            "Griechen ließen sich auch in Italien nieder, in der Gegend von Neapel. Dort lernten die <b>Etrusker</b> das Alphabet kennen. Von ihnen bekam es ein Volk gleich nebenan: die Römer. Von Alpha und Beta, den ersten zwei griechischen Buchstaben, hat das Alphabet übrigens seinen Namen."],
          g(el) {
            const o = [[35.65, 34.1, "Phönizier", "nur Mitlaute", 1, "Die <b>Phönizier</b> schreiben 22 Mitlaute."], [23.4, 38.4, "Griechen", "mit Selbstlauten", 2, "Die <b>Griechen</b> fügen Selbstlaute hinzu."], [11.6, 42.75, "Etrusker", "geben es weiter", 2.5, "Die <b>Etrusker</b> lernen es von Griechen in Italien."], [12.6, 41.8, "Römer", "fast unsere Buchstaben", 3, "Die <b>Römer</b> lernen es von den Etruskern."]];
            const p = o.map((q) => px(q)), zug = [[p[0], [262, 138], p[1]], [p[1], [140, 118], p[2]], [p[2], [38, 40], p[3]]];
            const ort = (i, t) => { const [a, m, b] = zug[i]; return [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * m[k] + t * t * b[k]); };
            const s = bild(el, 340, 224, "Karte vom Mittelmeer mit dem Weg des Alphabets", `<g class="zu"></g>${[[150, 158], [128, 86], [236, 150], [84, 70], [196, 128]].map(([x, y]) => `<path class="lb" d="M${x} ${y}q5 -5 10 0t10 0"/>`).join("")}${KUESTEN}<path id="weg" class="la fett"/>${p.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.500" class="fp rand voll"/>`).join("")}<g id="m"><circle r="22" class="fc rand"/><g id="z" transform="scale(.17)"></g></g><rect x="8" y="166" width="190" height="52" rx="6" class="fgp rand"/><text id="n" x="18" y="188" class="mittel fett"></text><text id="d" x="18" y="208"></text>`), z = zeile(el);
            regler(el, { name: "Reise", min: 0, max: 3, schritt: 0.02, wert: 0, text: (t) => o[Math.round(t)][2] }, (t) => {
              const i = Math.min(2, Math.floor(t)), r = t - i, n = Math.round(t), hier = ort(i, r); let d = `M${p[0].map(f1).join(" ")}`;
              for (let j = 0; j <= i; j++) for (let k = 1; k <= 12; k++) d += `L${ort(j, (j < i ? 1 : r) * (k / 12)).map(f1).join(" ")}`;
              setze($(s, "#weg"), { d }); setze($(s, "#m"), { transform: `translate(${f1(grenze(hier[0], 24, 316))} ${f1(grenze(hier[1], 24, 200))})` });
              $(s, "#z").innerHTML = zeichen(o[i][4] + (o[i + 1][4] - o[i][4]) * r, 2); $(s, "#n").textContent = o[n][2]; $(s, "#d").textContent = o[n][3]; z.innerHTML = o[n][5];
            });
            zeile(el, "Vereinfachte Karte mit heutigen Küsten. Der genaue Weg ist nicht überliefert.");
          },
        },
        {
          h: "Rom macht aus dem C ein G",
          t: ["Auch die Römer änderten etwas am Rezept. Bei ihnen stand der Buchstabe C für zwei Laute: für K und für G. Stell dir vor, du liest CARTEN. Ist das ein Garten, oder sind es Karten?",
            "Die Lösung war verblüffend einfach. Man malte an das C einen kleinen Strich, und fertig war ein neuer Buchstabe: das <b>G</b>. Schau genau hin, du siehst das alte C noch immer darin. Das war vor rund 2.300 Jahren."],
          g(el) {
            const garten = `<path class="fb rand" d="M-44 36H44V46H-44Z"/><path class="lt dick" d="M-26 36V8M0 36V-4M26 36V8"/>${[[-26, 2, "a"], [0, -12, "c"], [26, 2, "a"]].map(([x, y, k]) => [0, 72, 144, 216, 288].map((w) => `<circle cx="${f1(x + 9 * Math.sin((w * Math.PI) / 180))}" cy="${f1(y - 9 * Math.cos((w * Math.PI) / 180))}" r="7" class="f${k} rand"/>`).join("") + `<circle cx="${x}" cy="${y}" r="5" class="fp rand"/>`).join("")}`;
            const karten = [-18, 0, 18].map((w, i) => `<g transform="rotate(${w} 0 50)"><rect x="-20" y="-30" width="40" height="60" rx="5" class="fp rand"/><path class="f${["b", "c", "a"][i]}" d="M0 -14L9 0L0 14L-9 0Z"/></g>`).join("");
            const s = bild(el, 340, 200, "Das Wort Carten, aus dem C wird ein G, darunter Garten und Karten", `<path id="c" class="lt" style="stroke-width:10px;stroke-linecap:butt" d="M67 30A22 22 0 1 0 67 58"/><path id="s" class="la" style="stroke-width:10px;stroke-linecap:butt"/>${[..."ARTEN"].map((b, i) => gross(104 + i * 46, 64, b, 54)).join("")}<g id="g" transform="translate(96 144)">${garten}</g><g id="k" transform="translate(244 144)">${karten}</g>`), z = zeile(el);
            regler(el, { name: "Strich", min: 0, max: 100, wert: 0, text: (w) => (w < 10 ? "keiner" : w < 90 ? "wächst" : "fertig") }, (w) => { const q = w / 100, h = Math.min(1, q * 2), v = Math.max(0, q * 2 - 1); setze($(s, "#s"), { d: w ? `M${67} ${f1(63)}V${f1(63 - 17 * h)}${v ? `M72 46H${f1(72 - 18 * v)}` : ""}` : "" }); setze($(s, "#k"), { opacity: w > 89 ? 0.12 : 1 }); z.innerHTML = w < 10 ? "Mit <b>C</b> kann es beides heißen." : w < 90 ? "Ein kleiner Strich kommt dazu." : "Mit <b>G</b> ist es klar: der Garten."; });
            zeile(el, "Beispiel auf Deutsch. Die Römer hatten natürlich lateinische Wörter.");
          },
        },
        {
          h: "Darum steht das Z ganz hinten",
          t: ["Wohin mit dem neuen G? Auf dem siebten Platz im Alphabet stand damals das Z. Die Römer brauchten seinen Laut nicht. Also flog das Z hinaus, und das G bekam seinen Platz.",
            "Rund zwei Jahrhunderte später wollten die Römer viele griechische Wörter schreiben. Dafür fehlten ihnen zwei Buchstaben, das Y und ausgerechnet das Z. Sie holten beide und hängten sie einfach hinten an. Dort stehen sie bis heute."],
          g(el) {
            const S = [["früh", "ABCDEFZHIKLMNOPQRSTVX", "Z", "Das <b>Z</b> steht noch auf Platz sieben."], ["danach", "ABCDEFGHIKLMNOPQRSTVX", "G", "Das <b>G</b> sitzt jetzt auf diesem Platz. Das Z ist weg."], ["später", "ABCDEFGHIKLMNOPQRSTVXYZ", "YZ", "<b>Y</b> und <b>Z</b> kommen ganz hinten dazu."]];
            const s = bild(el, 340, 168, "Setzkasten mit den Buchstaben der Römer", `<rect x="2" y="2" width="336" height="164" rx="8" class="fc rand"/><g id="b"></g>`), z = zeile(el);
            wahl(el, S.map((x) => x[0]), (i) => { const [, abc, neu, text] = S[i]; $(s, "#b").innerHTML = Array.from({ length: 27 }, (_, k) => { const X = 11 + (k % 9) * 35.6, Y = 12 + Math.floor(k / 9) * 50, b = abc[k], n = b && neu.includes(b); return `<rect x="${f1(X)}" y="${Y}" width="33" height="44" rx="4" class="${n ? "fa" : b ? "fp" : "fd"} rand"/>${b ? gross(f1(X + 16.5), Y + 30, b, 22, n ? "aufa" : "") : ""}`; }).join(""); z.innerHTML = text; });
            zeile(el, "Vereinfacht auf drei Stände. Farbig ist hier der Buchstabe, um den es geht.");
          },
        },
        {
          h: "Die letzten drei kamen erst später",
          t: ["Das Römische Reich reichte bis an die Donau, also auch ins heutige Österreich. Die Schrift überlebte das Reich. In Klöstern schrieb man weiter Latein, und mit denselben Buchstaben bald auch Deutsch.",
            "Drei Buchstaben fehlten noch. Man gewann sie aus alten: Das <b>J</b> ist ein I mit Schwung, das <b>U</b> ein rundes V, und das <b>W</b> sind zwei V nebeneinander. Damit war unser Rezept fertig: 26 Buchstaben."],
          g(el) {
            const W = [["IAHR", "JAHR"], ["VND", "UND"], ["VVORT", "WORT"]], txt = ["Das I bekommt einen Schwung: ein <b>J</b>.", "Das spitze V wird rund: ein <b>U</b>.", "Zwei V wachsen zusammen: ein <b>W</b>."], m = (a, b, t) => (a + (b - a) * t).toFixed(1);
            let art = 0, t = 0;
            const s = bild(el, 340, 196, "Ein Buchstabe verwandelt sich auf Pergament", `<path class="fp rand" d="M22 10Q90 4 170 10T318 8Q324 60 318 110T320 186Q240 192 170 186T20 188Q26 130 21 90T22 10Z"/><path class="ld" d="M40 122H300"/><path id="l" class="lt" style="stroke-width:11px"/><text id="w" x="170" y="164" class="gross mitte"></text>`), z = zeile(el);
            const v = (x, b, k) => `M${m(x - b, 0, 0)} 34C${m(x - b * 0.66, x - b, k)} ${m(63, 88, k)} ${m(x - b * 0.33, x - b * 0.8, k)} ${m(92, 120, k)} ${x.toFixed(1)} 120C${m(x + b * 0.33, x + b * 0.8, k)} ${m(92, 120, k)} ${m(x + b * 0.66, x + b, k)} ${m(63, 88, k)} ${m(x + b, 0, 0)} 34`;
            const mal = () => { setze($(s, "#l"), { d: art === 0 ? `M170 34V${m(120, 98, t)}Q170 120 ${m(170, 148, t)} 120Q${m(170, 134, t)} 120 ${m(170, 132, t)} ${m(120, 106, t)}` : art === 1 ? v(170, 34, t) : v(170 - (54 - 29 * t), 25, 0) + v(170 + (54 - 29 * t), 25, 0) }); $(s, "#w").textContent = W[art][t < 0.5 ? 0 : 1]; z.innerHTML = t < 0.5 ? ["Ein <b>I</b>. Es steht für I und für J.", "Ein <b>V</b>. Es steht für V und für U.", "Zweimal <b>V</b> nebeneinander."][art] : txt[art]; };
            wahl(el, ["J", "U", "W"], (i) => { art = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 1, schritt: 0.02, wert: 0, text: (w) => (w < 0.3 ? "früher" : w > 0.7 ? "später" : "dazwischen") }, (w) => { t = w; mal(); });
            zeile(el, "Vereinfacht. Das geschah über viele Jahrhunderte. Ä, Ö, Ü und ß zählen nicht mit.");
          },
        },
      ],
      paare: [["Phönizier", "Hatten 22 Zeichen, alles Mitlaute"], ["Griechen", "Gaben a, e, i, o und u eigene Zeichen"], ["Etrusker", "Reichten die Buchstaben nach Rom weiter"], ["Römer", "Machten aus dem C ein G"]],
      merk: "Das Alphabet wanderte wie ein Rezept: von den Phöniziern zu den Griechen, den Etruskern, den Römern und zu uns. Fast jeder hat dabei etwas verändert.",
      frage: { f: "Im Alphabet steht das J gleich hinter dem I. Was ist der Grund?", a: ["Die beiden Laute klingen fast gleich", "Man hat alles nach Häufigkeit gereiht", "Das J ist aus dem I entstanden"], r: 2, w: "Das J war anfangs nur ein I mit Schwung und blieb daneben stehen. Aus demselben Grund stehen U und W neben dem V." },
    },
  ],
  quellen: [
    ["Wikipedia (englisch): Proto-Sinaitic script", "https://en.wikipedia.org/wiki/Proto-Sinaitic_script"],
    ["Wikipedia (englisch): History of the Greek alphabet", "https://en.wikipedia.org/wiki/History_of_the_Greek_alphabet"],
    ["Wikipedia (englisch): Proto-Semitic language (Silben beginnen mit einem Mitlaut)", "https://en.wikipedia.org/wiki/Proto-Semitic_language"],
    ["Wikipedia (englisch): Latin alphabet (G, Z, J, U, W)", "https://en.wikipedia.org/wiki/Latin_alphabet"],
    ["Encyclopaedia Romana, University of Chicago: The letter Z", "https://penelope.uchicago.edu/~grout/encyclopaedia_romana/miscellanea/zed.html"],
    ["Herbert E. Brekle: Vom Rinderkopf zum ABC", "https://epub.uni-regensburg.de/16735/1/Rinderkopf.pdf"],
    ["DeWiki: A", "https://dewiki.de/Lexikon/A"],
  ],
};
