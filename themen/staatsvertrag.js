import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, T } from "../grafik.js";

// Vereinfachte Umrisse aus Längen- und Breitengraden. Die Grenzen zwischen den Zonen werden von beiden Seiten benutzt.
const px = ([l, b]) => `${((l - 9.35) * 42.2).toFixed(1)} ${((49.17 - b) * 62).toFixed(1)}`;
const weg = (p) => `M${p.map(px).join("L")}`;
const um = (p) => [...p].reverse();
const FR_US = [[12.66, 47.68], [12.63, 47.56], [12.66, 47.46], [12.42, 47.36], [12.32, 47.3], [12.13, 47.28], [12.09, 47.17], [12.13, 47.08]];
const US_GB = [[12.24, 47.07], [12.36, 47.12], [12.6, 47.13], [12.7, 47.08], [12.84, 47.08], [13.05, 47.04], [13.25, 47.05], [13.42, 47.08], [13.62, 47.05], [13.79, 46.94], [13.95, 47.07], [13.86, 47.22], [13.6, 47.28], [13.55, 47.41], [13.6, 47.48], [13.74, 47.55], [13.72, 47.63], [13.95, 47.72], [14.1, 47.7], [14.26, 47.62], [14.45, 47.65], [14.68, 47.74]];
const US_SU = [[14.68, 47.74], [14.72, 47.86], [14.6, 47.96], [14.42, 48.04], [14.48, 48.15], [14.51, 48.24], [14.29, 48.31], [14.17, 48.34], [14.02, 48.37], [13.87, 48.43], [13.73, 48.52]];
const GB_SU = [[14.68, 47.74], [14.88, 47.65], [15.1, 47.73], [15.3, 47.84], [15.52, 47.8], [15.7, 47.72], [15.83, 47.63], [15.92, 47.5], [16.17, 47.42], [16.1, 47.25], [16.06, 47.1], [16.0, 46.95], [16.11, 46.87]];
const A_FR = [[12.13, 47.08], [11.95, 47.04], [11.7, 46.99], [11.5, 47], [11.17, 46.97], [11.02, 46.77], [10.75, 46.79], [10.66, 46.87], [10.47, 46.86], [10.4, 46.99], [10.14, 46.85], [9.88, 47], [9.6, 47.06], [9.53, 47.27], [9.66, 47.38], [9.56, 47.5], [9.75, 47.54], [9.82, 47.59], [9.96, 47.53], [10.09, 47.36], [10.2, 47.38], [10.22, 47.28], [10.43, 47.32], [10.47, 47.57], [10.7, 47.56], [10.88, 47.5], [10.98, 47.41], [11.25, 47.4], [11.42, 47.46], [11.6, 47.58], [11.9, 47.61], [12.2, 47.6], [12.2, 47.7], [12.45, 47.69], [12.5, 47.63], [12.66, 47.68]];
const A_US = [[12.66, 47.68], [12.78, 47.67], [12.8, 47.56], [12.98, 47.47], [13.05, 47.5], [13.08, 47.64], [12.95, 47.72], [12.99, 47.84], [12.92, 47.95], [12.76, 48.08], [12.86, 48.2], [13.02, 48.26], [13.3, 48.32], [13.43, 48.42], [13.46, 48.56], [13.73, 48.52]];
const A_SU = [[13.73, 48.52], [13.84, 48.77], [14.05, 48.66], [14.33, 48.56], [14.6, 48.62], [14.7, 48.6], [14.97, 48.77], [14.98, 49.01], [15.28, 48.98], [15.6, 48.89], [15.85, 48.87], [16.1, 48.75], [16.38, 48.73], [16.5, 48.81], [16.68, 48.78], [16.94, 48.62], [16.86, 48.43], [16.97, 48.18], [17.07, 48.1], [17.16, 48.01], [17.09, 47.93], [17.06, 47.71], [16.87, 47.69], [16.7, 47.74], [16.55, 47.74], [16.44, 47.68], [16.65, 47.62], [16.71, 47.54], [16.5, 47.42], [16.44, 47.34], [16.5, 47.26], [16.46, 47.14], [16.51, 47.05], [16.28, 46.99], [16.11, 46.87]];
const A_GB = [[12.24, 47.07], [12.13, 46.93], [12.38, 46.72], [12.73, 46.65], [13.2, 46.6], [13.71, 46.52], [14.1, 46.47], [14.45, 46.42], [14.57, 46.38], [14.85, 46.6], [15, 46.62], [15.4, 46.65], [15.64, 46.69], [15.98, 46.69], [16.04, 46.66], [15.98, 46.82], [16.11, 46.87]];
const LAND = [[[10.14, 46.85], [10.15, 47], [10.2, 47.15], [10.22, 47.28]], [[13.6, 47.48], [13.45, 47.6], [13.47, 47.72], [13.3, 47.82], [13.22, 47.96], [12.82, 48.03]], [[13.79, 46.94], [14.1, 46.98], [14.6, 47.02], [14.9, 46.85], [15, 46.62]], [[16.17, 47.42], [16.3, 47.55], [16.42, 47.8], [16.6, 47.88], [16.85, 47.97], [17.07, 48.1]], [[14.51, 48.24], [14.7, 48.2], [14.95, 48.2], [14.97, 48.32], [14.8, 48.43], [14.7, 48.6]]];
const ZONEN = [
  ["b", `${weg([...FR_US, ...A_FR.slice(1)])}Z`, "F", 11.45, 47.2, "<b>Frankreich:</b> Tirol und Vorarlberg, aber ohne Osttirol."],
  ["d", `${weg([...A_US, ...um(US_SU).slice(1), ...um(US_GB).slice(1), ...um(FR_US)])}Z`, "USA", 13.62, 47.94, "<b>USA:</b> Salzburg und Oberösterreich südlich der Donau."],
  ["c", `${weg([...US_GB, ...GB_SU.slice(1), ...um(A_GB).slice(1)])}Z`, "GB", 14.75, 47.17, "<b>Großbritannien:</b> Steiermark, Kärnten und Osttirol."],
  ["a", `${weg([...A_SU, ...um(GB_SU).slice(1), ...US_SU.slice(1)])}Z`, "SU", 15.45, 48.32, "<b>Sowjetunion:</b> Niederösterreich, das Burgenland und das Mühlviertel."],
];
const ganz = `${weg([...A_US, ...A_SU.slice(1), ...um(A_GB).slice(1), ...A_FR.slice(1)])}Z`;
/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const ROT = "#C8102E", WEISS = "#FFFFFF", DUNKEL = "#141F4D"; // Österreich trägt überall seine echten Farben
const kopf = (f, name, id = "") => `<g id="${id}"><path class="f${f} rand" d="M-25 46C-25 12 25 12 25 46Z"/><circle r="12" class="f${f} rand"/>${T(0, 37, name, `klein mitte fett ${f === "d" ? "" : `auf${f}`}`)}</g>`;
const oeKopf = `<path fill="${ROT}" class="rand" d="M-25 46C-25 12 25 12 25 46Z"/><path fill="${WEISS}" d="M-20 26H20L24 39H-24Z"/><path fill="none" class="rand" d="M-25 46C-25 12 25 12 25 46Z"/><circle r="12" fill="${ROT}" class="rand"/><text y="37" class="klein mitte fett" style="fill:${DUNKEL}">Ö</text>`;
const oeLand = (nr) => `<clipPath id="staatsvertrag-oe${nr}"><path d="${ganz}"/></clipPath><g clip-path="url(#staatsvertrag-oe${nr})"><path fill="${ROT}" d="M-5 5H335V180H-5Z"/><path fill="${WEISS}" d="M-5 72H335V118H-5Z"/></g><path class="rand" fill="none" d="${ganz}"/>`;
const MACHT = [["d", "USA", "die USA"], ["c", "GB", "Großbritannien"], ["b", "F", "Frankreich"], ["a", "SU", "die Sowjetunion"]];
const an = (e, ja) => setze(e, { opacity: ja ? 1 : 0 });
const lkw = (x, y = 0) => `<g transform="translate(${x} ${y})"><path class="fd rand" d="M0 34V8Q0 0 8 0H34Q42 0 42 8V34Z"/><path class="ld" d="M14 1V33M28 1V33"/><path class="fd rand" d="M42 12H54L62 24V34H42Z"/><path class="fp rand" d="M46 16H53L58 24H46Z"/><circle cx="12" cy="36" r="7" class="fl"/><circle cx="50" cy="36" r="7" class="fl"/></g>`;
const haken = `<circle r="13" class="fp rand"/><path class="lt fett" d="M-6 0L-2 5L6 -5"/>`, kreuz = `<circle r="13" class="fp rand"/><path class="lt fett" d="M-5 -5L5 5M5 -5L-5 5"/>`;
const blase = (x, id) => `<g id="${id}" transform="translate(${x} 15)"><path class="fp rand" d="M-28 -13H28V9H6L0 17L-6 9H-28Z"/><text y="4" class="mitte fett"></text></g>`;
// West und Ost stehen einander gegenüber, darunter lässt sich Österreich verschieben (o von 0 bis 4)
const LAGER = `<rect x="4" y="82" width="158" height="26" rx="6" class="fp rand"/><rect x="178" y="82" width="158" height="26" rx="6" class="fp rand"/>${T(83, 100, "Westen", "mitte fett")}${T(257, 100, "Osten", "mitte fett")}${[[33, 0], [83, 1], [133, 2], [257, 3]].map(([x, i]) => `<g transform="translate(${x} 44) scale(.82)">${kopf(MACHT[i][0], MACHT[i][1])}</g>`).join("")}${blase(83, "bw")}${blase(257, "bo")}<path class="ld dick" d="M30 186H310"/>`;
const stelle = (s, o, w, e) => { setze($(s, "#oe"), { transform: `translate(${83 + o * 43.5 - 48} 122) scale(.29)` }); $(s, "#bw text").textContent = w ? "Ja" : "Nein"; $(s, "#bo text").textContent = e ? "Ja" : "Nein"; };

export const karte = {
  id: "staatsvertrag", kat: "geschichte", titel: "Wie wurde Österreich 1955 frei?", kurz: "Staatsvertrag",
  deckel: `<path class="fp rand" d="M34 12H142L168 38V188H34Z"/><path class="fd rand" d="M142 12V38H168Z"/><clipPath id="staatsvertrag-land"><path transform="translate(22 42) scale(.476)" d="${ganz}"/></clipPath><g clip-path="url(#staatsvertrag-land)"><rect x="10" y="40" width="180" height="90" class="fp"/><rect x="10" y="40" width="180" height="33" class="fa"/><rect x="10" y="98" width="180" height="34" class="fa"/></g><path class="lt dick" transform="translate(22 42) scale(.476)" d="${ganz}"/><path class="lt dick" d="M52 162c8 -16 14 -16 12 0s10 2 14 -8 8 12 18 4"/><path class="fa rand" d="M126 160L118 190L134 182L150 190L142 160Z"/><circle cx="134" cy="152" r="18" class="fc rand"/>`,
};

export default {
  einstieg: "Nach dem Krieg standen in Österreich zehn Jahre lang fremde Soldaten. Warum eigentlich? Und was hat das mit dem freien Tag am 26. Oktober zu tun?",
  schaetz: { f: "Wie viele fremde Soldaten standen im Dezember 1945 in Österreich?", min: 0, max: 1000000, schritt: 10000, r: 340000, e: "Soldaten", w: "Rund 340.000, davon etwa 200.000 aus der Sowjetunion. Wie sie ins Land kamen, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Warum standen fremde Soldaten in Österreich?",
      schritte: [
        {
          h: "1938 verschwindet Österreich von der Karte",
          t: ["Im März 1938 marschierten deutsche Soldaten in Österreich ein. Adolf Hitler, der Diktator Deutschlands, machte das Land zu einem Teil seines Reichs. Das nennt man <b>Anschluss</b>. Viele Menschen jubelten. Andere wurden verfolgt, allen voran Jüdinnen und Juden.",
            "Für alles Weitere ist wichtig: Österreich war jetzt kein eigener Staat mehr. Es gehörte zu Deutschland, auch als Deutschland einen Krieg begann."],
          g(el) {
            const nord = [[13.73, 48.52], [13.84, 48.77], [13.4, 49], [12.9, 49.35], [12.5, 49.8], [12.5, 50.2], [8, 50.2], [8, 47.6], [9.2, 47.66], [9.56, 47.5]];
            const s = bild(el, 340, 214, "Landkarte von Deutschland und Österreich", `<g class="zu"></g><g transform="translate(0 36)"><path class="fl sv-d" d="${weg([...A_FR.slice(15), ...A_US.slice(1), ...nord.slice(1)])}Z"/><g id="frei">${oeLand(1)}<path d="${ganz}" fill="none" stroke="${DUNKEL}" stroke-width="2.5"/><text x="222" y="101" class="mittel mitte fett" style="fill:${DUNKEL}">Österreich</text></g><path id="weg" class="fl sv-d" d="${ganz}"/></g>${T(96, 58, "Deutschland", "mittel mitte fett aufl")}`);
            $$(s, ".sv-d").forEach((p) => p.setAttribute("style", "stroke:var(--l);stroke-width:1.5"));
            const z = zeile(el);
            wahl(el, ["Anfang 1938", "April 1938"], (i) => { an($(s, "#frei"), !i); an($(s, "#weg"), i); z.innerHTML = i ? "Die Grenze ist weg. <b>Aus zwei Ländern wurde eines.</b>" : "Österreich ist ein <b>eigener Staat</b> neben Deutschland."; });
            zeile(el, "Vereinfachte Karte, andere Nachbarländer sind weggelassen.");
          },
        },
        {
          h: "Deutschland verliert den Krieg",
          t: ["1939 begann Deutschland den Zweiten Weltkrieg. Österreicher kämpften in der deutschen Armee mit, und auch an den Verbrechen der Nazis, vor allem am Mord an Millionen Jüdinnen und Juden, waren Menschen von hier beteiligt.",
            "Im Frühling 1945 war der Krieg verloren. Vier <b>Siegermächte</b> bestimmten jetzt, wie es weitergeht: die USA, Großbritannien, Frankreich und die Sowjetunion. So hieß damals ein kommunistischer Staat, zu dem Russland gehörte. Ihre Soldaten kamen aus verschiedenen Richtungen ins Land."],
          g(el) {
            const P = [["a", "SU", 0, [338, 100], [222, 92], "aus dem Osten"], ["d", "USA", 28, [150, 8], [172, 104], "aus dem Norden"], ["b", "F", 31, [2, 92], [84, 134], "aus dem Westen"], ["c", "GB", 40, [226, 212], [216, 166], "aus dem Süden"]];
            const s = bild(el, 340, 214, "Karte mit Pfeilen: Soldaten kommen aus vier Richtungen nach Österreich", `<g class="zu"></g><path class="fl" d="${ganz}" transform="translate(0 20)"/><circle cx="296.200" cy="79.500" r="6" class="fp rand voll"/><text x="290" y="68" class="klein ende fett aufl">Wien</text>${P.map(([f], i) => `<path id="p${i}" class="f${f} rand"/><g id="n${i}"></g>`).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Frühling 1945", min: 0, max: 40, wert: 10, text: (d) => (d < 3 ? `${29 + d}. März` : d < 33 ? `${d - 2}. April` : `${d - 32}. Mai`) }, (d) => {
              P.forEach(([f, n, ab, a, b], i) => {
                const da = d >= ab, q = i === 3 ? 1 : 0.3 + 0.7 * Math.min(1, (d - ab) / (40 - ab)), ex = a[0] + (b[0] - a[0]) * q, ey = a[1] + (b[1] - a[1]) * q, L = Math.hypot(ex - a[0], ey - a[1]), w = (Math.atan2(ey - a[1], ex - a[0]) * 180) / Math.PI, k = Math.min(20, L * 0.6);
                an($(s, `#p${i}`), da); setze($(s, `#p${i}`), { transform: `translate(${a[0]} ${a[1]}) rotate(${w.toFixed(1)})`, d: `M0 -10H${(L - k).toFixed(1)}V-20L${L.toFixed(1)} 0L${(L - k).toFixed(1)} 20V10H0Z` });
                const [tx, ty] = [[326, 136], [184, 16], [20, 72], [256, 208]][i]; $(s, `#n${i}`).innerHTML = da ? T(tx, ty, n, `mitte fett hof`) : "";
              });
              z.innerHTML = d < 15 ? "Seit Ende März kommen <b>sowjetische</b> Soldaten aus dem Osten." : d < 28 ? "Am 13. April ist <b>Wien</b> eingenommen." : d < 31 ? "Ab 26. April kommen <b>US-Soldaten</b> ins Land." : d < 40 ? "Ab 29. April kommen auch <b>Franzosen</b>." : "Am 8. Mai kommen die <b>Briten</b>. Am selben Tag ist der Krieg in Europa aus.";
            });
            zeile(el, "Die Pfeile zeigen nur grob, woher die Soldaten kamen. SU steht für Sowjetunion, GB für Großbritannien.");
          },
        },
        {
          h: "Ein Haus mit vier Verwaltern",
          t: ["Stell dir Österreich ab jetzt als Haus vor, in dem vier Verwalter das Sagen haben, jeder auf einem Stockwerk. So ähnlich teilten die vier Siegermächte das Land im Sommer 1945 auf. Jede bekam ihre <b>Besatzungszone</b>.",
            "Und das Stiegenhaus, das alle brauchen? Das war Wien. Die Stadt lag mitten in der sowjetischen Zone, trotzdem bekam jede Macht dort eigene Bezirke. Die Innere Stadt verwalteten alle vier gemeinsam."],
          g(el) {
            const wx = 296.2, wy = 59.5, viertel = ["b", "d", "c", "a"].map((f, i) => { const p = (w) => `${(wx + 17 * Math.cos(w)).toFixed(1)} ${(wy + 17 * Math.sin(w)).toFixed(1)}`, a = (i * Math.PI) / 2; return `<path class="f${f} rand" d="M${wx} ${wy}L${p(a)}A17 17 0 0 1 ${p(a + Math.PI / 2)}Z"/>`; }).join("");
            const s = bild(el, 340, 180, "Karte von Österreich mit vier Besatzungszonen", `${ZONEN.map(([f, d, n, l, b]) => { const [x, y] = px([l, b]).split(" "); return `<g class="zone"><path class="f${f} rand" d="${d}"/>${T(x, y, n, `mitte fett ${f === "d" ? "" : `auf${f}`}`)}</g>`; }).join("")}<g pointer-events="none">${LAND.map((p) => `<path class="lt punktiert zart" d="${weg(p)}"/>`).join("")}</g><g class="zone wien duenn"><circle cx="${wx}" cy="${wy}" r="19" class="fp"/>${viertel}<circle cx="${wx}" cy="${wy}" r="6" class="fp rand"/></g><path id="r" class="lt fett" pointer-events="none"/>`);
            const z = zeile(el);
            zeile(el, "Tipp auf die Zonen und auf Wien. Vereinfachte Karte, gepunktet sind die Grenzen der Bundesländer.");
            const nimm = (i) => {
              $$(s, ".zone").forEach((g, j) => setze(g, { opacity: i === j || j === 4 ? 1 : 0.6 }));
              setze($(s, "#r"), { d: i < 4 ? ZONEN[i][1] : `M${wx - 19} ${wy}a19 19 0 1 0 38 0a19 19 0 1 0 -38 0` });
              z.innerHTML = i < 4 ? ZONEN[i][5] : "<b>Wien:</b> vier Teile, in der Mitte der gemeinsame 1. Bezirk.";
            };
            tippbar(s, ".zone", nimm); nimm(1);
          },
        },
        {
          h: "Mitreden ja, allein entscheiden nein",
          t: ["Die Bewohner des Hauses waren nicht ganz ohne Rechte. Schon im Herbst 1945 wählte Österreich wieder ein Parlament. Darüber stand aber ein Rat der vier Mächte. Besonders wichtige Gesetze brauchten das Ja von allen vier.",
            "Warum gingen sie nicht gleich wieder? Sie wollten sicher sein, dass die Nazis nicht zurückkommen und Österreich von Deutschland getrennt bleibt. Ein freies Österreich war schon 1943 als Ziel vereinbart. Nur einen Vertrag darüber gab es noch nicht."],
          g(el) {
            const s = bild(el, 340, 204, "Ein Gesetz wandert vom Parlament zum Rat der vier Mächte", `<path class="lt dick" d="M4 190H336"/>
              <g><path class="fp rand" d="M8 118L54 88L100 118Z"/><path class="fd rand" d="M12 180H96V190H12Z"/>${[16, 36, 56, 76].map((x) => `<rect x="${x}" y="124" width="14" height="56" class="fp rand"/>`).join("")}<path class="fd rand" d="M10 118H98V125H10Z"/><path class="lt dick" d="M54 88V62"/><path fill="${ROT}" class="rand" d="M55 62H80V78H55Z"/><path fill="${WEISS}" d="M56 67.500H79V72.500H56Z"/></g>
              ${MACHT.map(([f, n], i) => `<g transform="translate(${140 + i * 42} 66) scale(.78)">${kopf(f, n)}</g><g class="m" transform="translate(${140 + i * 42} 38) scale(.8)"></g>`).join("")}<path class="fd rand" d="M114 102H292L300 116H106Z"/><path class="lt dick" d="M122 116V190M284 116V190"/>
              ${T(203, 14, "Rat der vier Mächte", "klein mitte fett")}${T(54, 204, "Parlament", "klein mitte")}${T(320, 142, "gilt", "klein mitte")}<g id="g"><path class="fc rand" d="M-16 -20H16V20H-16Z"/>${T(0, 8, "§", "gross mitte aufc")}</g>`);
            const z = zeile(el);
            let ja = 1, w = 1;
            const mal = () => {
              const x = [54, 203, ja ? 320 : 203][w];
              setze($(s, "#g"), { transform: `translate(${x} ${w === 0 ? 152 : w === 1 || !ja ? 146 : 168})` });
              $$(s, ".m").forEach((g, i) => { g.innerHTML = w === 0 ? "" : !ja && i === 1 ? kreuz : haken; });
              z.innerHTML = w === 0 ? "Österreichs Parlament <b>beschließt</b> ein wichtiges Gesetz." : ja ? (w === 1 ? "Der Rat prüft es, alle vier sagen <b>Ja</b>." : "Erst jetzt <b>gilt</b> das Gesetz.") : w === 1 ? "Eine einzige Macht sagt <b>Nein</b>." : "Ein Nein genügt: Das Gesetz <b>bleibt liegen</b>.";
            };
            regler(el, { name: "Weg des Gesetzes", min: 0, max: 2, wert: 1, text: (i) => ["Parlament", "Rat", "Ergebnis"][i] }, (i) => { w = i; mal(); });
            wahl(el, ["Alle sagen Ja", "Ein Nein"], (i) => { ja = !i; mal(); });
            zeile(el, "So war es bei Verfassungsgesetzen. Einfache Gesetze konnte der Rat ab 1946 meist nur noch aufschieben. Wer hier Nein sagt, ist ein Beispiel.");
          },
        },
      ],
      merk: "1938 wurde Österreich ein Teil von Nazi-Deutschland. Nach dem verlorenen Krieg teilten es die vier Siegermächte in Zonen und kontrollierten es gemeinsam.",
      frage: { f: "In der Schweiz gab es nach dem Krieg keine Besatzungszonen. Warum in Österreich schon?", a: ["Weil Österreich viel größer ist als die Schweiz", "Weil Österreich die Sieger darum gebeten hatte", "Weil Österreich im Krieg zu Deutschland gehörte"], r: 2, w: "Seit dem Anschluss 1938 war Österreich ein Teil von Deutschland. Nach der Niederlage besetzten es die Sieger. Die Schweiz hatte in diesem Krieg nicht mitgekämpft." },
    },
    {
      titel: "Warum dauerte es zehn Jahre?",
      schritte: [
        {
          h: "Die Haustür hat vier Schlösser",
          t: ["Aus Teil 1 weißt du: Nach dem Krieg verwalteten vier Mächte Österreich wie ein Haus. Es waren die USA, Großbritannien, Frankreich und die Sowjetunion. Ihre Soldaten sollten abziehen, sobald ein Vertrag alles regelt.",
            "Stell dir dafür eine Haustür mit vier Schlössern vor. Jede Macht hat einen Schlüssel, das ist ihre Unterschrift. Sperren nur drei auf, bleibt die Tür zu. Es müssen also alle vier wollen, und zwar zur selben Zeit."],
          g(el) {
            const Y = [44, 84, 124, 164], auf = [1, 1, 0, 0];
            const s = bild(el, 340, 204, "Haustür mit vier Schlössern und vier Schlüsseln", `<path class="lt dick" d="M4 196H336"/><rect x="92" y="14" width="124" height="182" class="fd rand"/><rect x="102" y="24" width="104" height="172" class="fc rand"/><path id="t" class="fp rand"/><g transform="translate(44 146) scale(1.05)">${oeKopf}</g>
              ${MACHT.map(([f, n], i) => `<g class="k"><rect x="214" y="${Y[i] - 19}" width="124" height="38" fill="none" pointer-events="all"/><circle class="sl fp rand" cx="192" cy="${Y[i]}" r="9"/><g class="sch"><path class="lt fett" d="M0 0H36M4 0V8M13 0V8"/><circle cx="52" r="17" class="f${f} rand"/>${T(52, 4, n, `klein mitte fett ${f === "d" ? "" : `auf${f}`}`)}</g></g>`).join("")}`);
            const z = zeile(el);
            const mal = () => {
              const n = auf.reduce((a, b) => a + b, 0), offen = n === 4;
              setze($(s, "#t"), { d: offen ? "M102 24L124 40V204L102 196Z" : "M102 24H206V196H102Z" });
              $$(s, ".sch").forEach((g, i) => setze(g, { transform: `translate(${auf[i] ? 192 : 236} ${Y[i]})` })); $$(s, ".sl").forEach((c) => an(c, !offen));
              z.innerHTML = offen ? "<b>Alle vier sperren auf</b>, die Tür ist offen." : n === 3 ? `Drei reichen nicht. Es fehlt noch <b>${MACHT[auf.indexOf(0)][2]}</b>.` : `${["Kein Schlüssel steckt", "Ein Schlüssel steckt", "Zwei Schlüssel stecken"][n]}. Die Tür <b>bleibt zu</b>.`;
            };
            tippbar(s, ".k", (i) => { auf[i] = 1 - auf[i]; mal(); }); mal();
            zeile(el, "Tipp auf die Schlüssel. Ö steht für Österreich.");
          },
        },
        {
          h: "Dann werden die vier zu Gegnern",
          t: ["Im Krieg hatten die vier zusammengehalten. Danach wurden sie Gegner: hier der Westen mit den USA, dort der Osten mit der Sowjetunion. Sie drohten einander, kämpften aber nicht direkt gegeneinander. Das nennt man <b>Kalter Krieg</b>.",
            "1949 war der Vertrag fast fertig. Doch beide Seiten misstrauten einander: Was, wenn Österreich nach dem Abzug zu den anderen gehört? Also blieben die Schlüssel in der Tasche und die Soldaten im Land."],
          g(el) {
            const s = bild(el, 340, 196, "Westen und Osten, darunter Österreich auf einer Schiene", `${LAGER}<g id="oe">${oeLand(2)}</g>`);
            const z = zeile(el);
            wahl(el, ["Zum Westen", "Zum Osten"], (i) => { stelle(s, i ? 4 : 0, !i, i); z.innerHTML = i ? "Rückt Österreich zum Osten, sagt der <b>Westen Nein</b>." : "Rückt Österreich zum Westen, sagt der <b>Osten Nein</b>."; });
            zeile(el, "Gedankenspiel, stark vereinfacht. Wohin du Österreich auch schiebst, es fehlen Schlüssel.");
          },
        },
        {
          h: "1953 kommt Bewegung hinein",
          t: ["Im März 1953 starb Josef Stalin, der Diktator der Sowjetunion. Nach seinem Tod wurde der Ton zwischen Ost und West etwas ruhiger. Österreichs Bundeskanzler Julius Raab nützte das und redete nun mehr mit Moskau, der Hauptstadt der Sowjetunion.",
            "1954 trafen sich alle in Berlin. Zum ersten Mal saß Österreich gleichberechtigt am Tisch, als es um sein eigenes Haus ging. Die Tür blieb noch zu. Aber dort wurde eine Idee besprochen, die bald helfen sollte."],
          g(el) {
            const st = [["1947", "Die vier Mächte beginnen zu verhandeln. Österreich sitzt <b>nicht gleichberechtigt</b> dabei."], ["1949", "Der Vertrag ist fast fertig, dann <b>stockt alles</b>."], ["1953", "Stalin ist tot. Der <b>Ton wird ruhiger</b>."], ["1954", "In Berlin sitzt Österreich <b>mit am Tisch</b>. Eine Einigung gibt es noch nicht."]];
            const s = bild(el, 340, 200, "Verhandlungstisch mit den vier Mächten und Österreich", `${MACHT.map(([f, n], i) => `<g transform="translate(${[40, 104, 236, 300][i]} 24)">${kopf(f, n)}</g>`).join("")}<path id="leer" class="leer" d="M146 70V34Q146 16 164 16H176Q194 16 194 34V70"/><g id="o1" transform="translate(170 24)">${oeKopf}</g>
              <path class="fp rand" d="M26 74H314L336 156H4Z"/><path class="fd rand" d="M4 156H336V170H4Z"/><path class="fd rand" d="M146 84H194L204 150H136Z"/>${[0, 1, 2, 3, 4].map((i) => `<path class="lt sv-text" d="M${152 - i * 1.4} ${95 + i * 11}H${188 + i * 1.4}"/>`).join("")}<path id="riss" class="lt sehrfett" d="M262 70L246 96L272 112L250 140L268 170"/><g id="o2" transform="translate(56 150)">${oeKopf}</g>`);
            const z = zeile(el);
            regler(el, { name: "Jahr", min: 0, max: 3, wert: 0, text: (i) => st[i][0] }, (i) => {
              an($(s, "#o1"), i === 3); an($(s, "#o2"), i < 3); an($(s, "#leer"), i < 3); setze($(s, "#riss"), { opacity: [0, 1, 0.3, 0][i] });
              $$(s, ".sv-text").forEach((l, j) => an(l, j < [1, 4, 4, 4][i])); z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`;
            });
            zeile(el, "Der Riss steht für den Streit, die Zeilen am Papier für den fertigen Teil des Vertrags. Schematisch.");
          },
        },
        {
          h: "Die Idee: zu keiner Seite gehören",
          t: ["Jede Seite fürchtete, dass Österreich zur anderen geht. Und wenn es zu keiner geht? Österreich tritt keinem Militärbündnis bei und lässt keine fremden Kasernen zu. Das nennt man <b>Neutralität</b>. Die Schweiz machte das schon lange.",
            "Die Sowjetunion hatte damit eine Garantie: Österreich wird nicht Mitglied der <b>NATO</b>, des Militärbündnisses der USA und ihrer Partner. Dem Westen war vor allem wichtig, dass Österreich bei freien Wahlen und beim Handel mit ihm blieb. Das ging auch neutral."],
          g(el) {
            const s = bild(el, 340, 196, "Westen und Osten, darunter lässt sich Österreich verschieben", `${LAGER}<g id="oe">${oeLand(3)}</g>`);
            const z = zeile(el);
            regler(el, { name: "Österreich steht", min: 0, max: 4, wert: 1, text: (o) => ["beim Westen", "näher am Westen", "in der Mitte", "näher am Osten", "beim Osten"][o] }, (o) => { stelle(s, o, o < 3, o > 1); z.innerHTML = o === 2 ? "In der Mitte sagen <b>beide Ja</b>. Keine Seite gewinnt Österreich, keine verliert es." : o < 2 ? "Der Osten sagt <b>Nein</b>. Schieb Österreich weiter." : "Der Westen sagt <b>Nein</b>. Schieb Österreich zurück."; });
            zeile(el, "Gemeint sind nur Militärbündnisse. Stark vereinfacht.");
          },
        },
        {
          h: "Moskau, April 1955: der Tausch gelingt",
          t: ["Im April 1955 flog eine Gruppe um Kanzler Raab nach Moskau. Nach wenigen Tagen stand der Tausch: Österreich versprach, neutral zu werden. Dafür war die Sowjetunion bereit, ihre Soldaten abzuziehen.",
            "Es ging auch um Geld. Die Sowjetunion hatte in ihrer Zone Fabriken und Ölfelder übernommen. Österreich bekam sie zurück und lieferte dafür Waren und Erdöl. Damit passte auch der vierte Schlüssel. Einen Monat später unterschrieben alle."],
          g(el) {
            const schild = `<path class="fc rand" d="M0 -20L18 -13V2Q18 15 0 22Q-18 15 -18 2V-13Z"/><path class="lt dick" d="M-8 0L-2 7L9 -7"/>`, fass = `<path class="fl" d="M-30 -16H-6V18H-30Z"/><path class="lp dick" d="M-30 -5H-6M-30 7H-6"/><path class="fc rand" d="M2 -8H30V18H2Z"/><path class="lt" d="M2 1H30M16 -8V18"/>`, fabrik = `<path class="fd rand" d="M-28 18V-4L-12 -14V-4L4 -14V-4H10V-22H20V18Z"/><path class="lt" d="M-20 6H-12M-4 6H4"/>`;
            const R = [["Neutralität", schild, "Truppen gehen", `<g transform="translate(-27 -17) scale(.88)">${lkw(0)}</g>`, "Österreich bleibt <b>neutral</b>, die sowjetischen <b>Soldaten gehen</b>."], ["Waren und Öl", fass, "Betriebe", fabrik, "Österreich liefert <b>Waren und Öl</b> und bekommt <b>Fabriken und Ölfelder</b> zurück."]], t = [0, 0];
            const s = bild(el, 340, 236, "Österreich und die Sowjetunion tauschen", `<g transform="translate(60 20)">${oeKopf}</g><g transform="translate(280 20)">${kopf("a", "SU")}</g>${R.map((r, i) => { const y = 78 + i * 80; return `<g class="r"><rect x="4" y="${y}" width="332" height="74" rx="10" class="fp rand"/><path class="lt dick" d="M150 ${y + 30}H190M183 ${y + 23}L190 ${y + 30}L183 ${y + 37}M190 ${y + 46}H150M157 ${y + 39}L150 ${y + 46}L157 ${y + 53}"/><g class="x">${r[1]}${T(0, 40, r[0], "klein mitte fett")}</g><g class="y">${r[3]}${T(0, 40, r[2], "klein mitte fett")}</g></g>`; }).join("")}`);
            const z = zeile(el);
            const mal = () => R.forEach((_, i) => { const y = 104 + i * 80, g = $$(s, ".r")[i]; setze($(g, ".x"), { transform: `translate(${t[i] ? 264 : 76} ${y})` }); setze($(g, ".y"), { transform: `translate(${t[i] ? 76 : 264} ${y})` }); });
            tippbar(s, ".r", (i) => { t[i] = 1 - t[i]; mal(); z.innerHTML = t[0] && t[1] ? `${R[i][4]} Damit ist man sich <b>einig</b>.` : t[i] ? R[i][4] : "Zurückgetauscht. Ohne Tausch gibt es <b>keine Einigung</b>."; });
            mal(); z.innerHTML = "Links steht, was Österreich anbietet, rechts, was die Sowjetunion anbietet. <b>Tipp auf eine Reihe</b> und tausche.";
            zeile(el, "Vereinfacht, verhandelt wurde über mehr Punkte.");
          },
        },
      ],
      merk: "Alle vier Mächte mussten zustimmen, doch Ost und West misstrauten einander. Erst als Österreich versprach, neutral zu sein, konnten beide Seiten unterschreiben.",
      frage: { f: "Was wäre 1955 wohl passiert, wenn Österreich der NATO hätte beitreten wollen?", a: ["Die Sowjetunion hätte kaum unterschrieben", "Der Abzug wäre noch viel schneller gegangen", "Gar nichts, das hätte niemanden gestört"], r: 0, w: "Die NATO war das Bündnis der Gegenseite. Genau davor wollte die Sowjetunion eine Garantie, und die war die Neutralität. Ohne ihren Schlüssel wäre die Tür zugeblieben." },
    },
    {
      titel: "Was feiern wir am 26. Oktober?",
      schritte: [
        {
          h: "15. Mai 1955: Alle unterschreiben",
          t: ["Zehn Jahre lang war Österreich wie ein Haus mit vier Verwaltern: USA, Großbritannien, Frankreich und Sowjetunion. Im April 1955 war man sich einig geworden. Am 15. Mai wurde im Schloss Belvedere in Wien unterschrieben, dass sie ausziehen.",
            "Für Österreich unterschrieb Außenminister Leopold Figl. Danach sagte er den berühmten Satz: „Österreich ist frei!“ Der Vertrag heißt <b>Staatsvertrag</b>. Nur feiern wir heute nicht im Mai, sondern im Oktober. Warum?"],
          g(el) {
            const wer = [["a", "SU", "die Sowjetunion"], ["c", "GB", "Großbritannien"], ["d", "USA", "die USA"], ["b", "F", "Frankreich"], ["", "Ö", "Österreich"]], kr = "c6 -14 12 -14 9 0s8 4 13 -8 7 12 16 3 10 -10 14 0 12 2 20 -4";
            const s = bild(el, 340, 224, "Vertrag, auf dem nacheinander fünf Unterschriften erscheinen", `<path class="fp rand" d="M58 4H282V220H58Z"/>${T(170, 30, "Staatsvertrag", "mittel mitte fett")}${wer.map(([f, n], i) => { const y = 54 + i * 33; return `<g transform="translate(94 ${y + 2}) scale(.46)">${f ? kopf(f, n).replace(/<text.*?<\/text>/, "") : oeKopf.replace(/<text.*?<\/text>/, "")}</g>${T(118, y + 22, n, "klein fett")}<path class="ld" d="M156 ${y + 25}H262"/><path class="lt dick u" d="M166 ${y + 20}${kr}"/>`; }).join("")}<g id="sg"><path class="fa rand" d="M268 190L260 216L272 209L284 216L276 190Z"/><circle cx="272" cy="184" r="16" class="fc rand"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Unterschriften", min: 0, max: 5, wert: 2 }, (n) => { $$(s, ".u").forEach((u, i) => an(u, i < n)); an($(s, "#sg"), n === 5); z.innerHTML = n === 5 ? "Alle fünf haben unterschrieben: <b>„Österreich ist frei!“</b>" : n ? `Jetzt unterschreibt <b>${wer[n - 1][2]}</b>.` : "Noch ist das Papier leer."; });
            zeile(el, "Schematisch, die Unterschriften sind erfunden.");
          },
        },
        {
          h: "Die Neutralität steht gar nicht drin",
          t: ["Im Staatsvertrag steht: Österreich ist wieder ein freier Staat, und die fremden Truppen müssen gehen. Ein neuer Anschluss an Deutschland ist verboten. Die slowenische und die kroatische Volksgruppe bekommen eigene Rechte.",
            "Eines fehlt: die Neutralität, also das Versprechen, keinem Militärbündnis beizutreten. Österreich hatte es in Moskau gegeben, um die Sowjetunion zu überzeugen. Im Vertrag steht davon kein Wort. Österreich sollte das selbst beschließen und nicht als Vorschrift von außen bekommen."],
          g(el) {
            const K = [["Truppen gehen", "Die Besatzungstruppen müssen <b>abziehen</b>."], ["Kein Anschluss", "Österreich darf sich <b>nicht mit Deutschland</b> verbinden."], ["Volksgruppen", "Die slowenische und die kroatische Volksgruppe bekommen <b>eigene Rechte</b>."], ["Neutralität", "Sie steht <b>nicht im Vertrag</b>. Dafür kam später ein eigenes Gesetz."]];
            const B = [`<g transform="translate(-31 -22)">${lkw(0)}</g>`, `<circle cx="-22" r="19" class="fl"/><text x="-22" y="5" class="mitte fett aufl">D</text><circle cx="22" r="19" fill="${ROT}" class="rand"/><path fill="${WEISS}" d="M3.500 -6H40.500V6H3.500Z"/><path class="lt fett" d="M-7 -18L7 18M7 -18L-7 18"/>`, `<path class="fb rand" d="M-34 -18H2V6H-14L-22 15V6H-34Z"/><path class="fc rand" d="M-2 -8H34V16H24V25L15 16H-2Z"/>${T(-16, -1, "ja", "klein mitte fett aufb")}${T(16, 9, "da", "klein mitte fett aufc")}`, `<path class="leer" d="M0 -20L18 -13V2Q18 15 0 22Q-18 15 -18 2V-13Z"/>${T(0, 8, "?", "gross mitte")}`];
            const s = bild(el, 340, 226, "Vertrag mit drei Inhalten und einer leeren Stelle", `<path class="fp rand" d="M10 2H330V224H10Z"/>${T(170, 26, "Staatsvertrag", "mittel mitte fett")}${K.map(([n], i) => { const x = 20 + (i % 2) * 153, y = 38 + Math.floor(i / 2) * 92; return `<g class="k"><rect x="${x}" y="${y}" width="147" height="86" rx="8" class="fd"/><g transform="translate(${x + 73} ${y + 34})">${B[i]}</g>${T(x + 73, y + 76, n, "klein mitte fett")}</g>`; }).join("")}`);
            const z = zeile(el), nimm = (i) => { $$(s, ".k").forEach((g, j) => { setze(g.children[0], { class: j === 3 ? "leer" : i === j ? "fd rand" : "fd" }); setze(g, { opacity: i === j ? 1 : 0.6 }); }); z.innerHTML = K[i][1]; };
            tippbar(s, ".k", nimm); nimm(0);
            zeile(el, "Tipp die vier Felder an. Auswahl, im Vertrag steht noch mehr. „Da“ heißt auf Slowenisch und Kroatisch „ja“.");
          },
        },
        {
          h: "Am 25. Oktober endet die Auszugsfrist",
          t: ["Mit der Unterschrift war der Vertrag noch nicht gültig. Zuerst musste ihn jedes der fünf Länder daheim bestätigen. Am 27. Juli 1955 war das erledigt, und der Staatsvertrag trat in Kraft. Damit war die Besatzung offiziell vorbei.",
            "Ab da lief die Frist für den Auszug: 90 Tage. In dieser Zeit mussten die Soldaten aller vier Mächte das Land verlassen. Zähl nach: 90 Tage nach dem 27. Juli ist der 25. Oktober."],
          g(el) {
            const s = bild(el, 340, 190, "Kalenderblatt und abfahrende Lastwagen", `<g class="zu"></g><path class="lt dick" d="M0 156H340"/><g id="l">${lkw(136, 112)}${lkw(206, 112)}${lkw(276, 112)}</g>
              <rect x="0" y="12" width="126" height="150" class="fgp"/><rect x="10" y="22" width="106" height="124" rx="6" class="fp rand"/><path id="kk" class="fd rand" d="M10 54V28Q10 22 16 22H110Q116 22 116 28V54Z"/><text id="mo" x="63" y="44" class="mitte fett"></text><text id="ta" x="63" y="112" class="riesig mitte"></text>${T(63, 136, "1955", "klein mitte")}<path class="lt dick" d="M34 14V30M92 14V30"/>
              <rect x="10" y="168" width="320" height="12" rx="6" class="fd"/><rect id="b" x="10" y="168" height="12" rx="6" class="fb"/>`);
            const z = zeile(el);
            regler(el, { name: "Seit 27. Juli", min: 0, max: 90, wert: 0, text: (d) => `${d} ${d === 1 ? "Tag" : "Tage"}` }, (d) => {
              const t = new Date(Date.UTC(1955, 6, 27 + d));
              $(s, "#ta").textContent = t.getUTCDate(); $(s, "#mo").textContent = ["Juli", "August", "September", "Oktober"][t.getUTCMonth() - 6];
              setze($(s, "#kk"), { class: `${d === 90 ? "fc" : "fd"} rand` }); setze($(s, "#mo"), { class: `mitte fett ${d === 90 ? "aufc" : ""}` });
              setze($(s, "#l"), { transform: `translate(${d * 2.45} 0)` }); setze($(s, "#b"), { width: Math.max(12, (d / 90) * 320) });
              z.innerHTML = d === 90 ? "<b>25. Oktober:</b> Die 90 Tage sind um." : d ? `Noch <b>${90 - d} ${90 - d === 1 ? "Tag" : "Tage"}</b> bis zum Ende der Frist.` : "<b>27. Juli:</b> Der Vertrag gilt, die Frist beginnt.";
            });
            zeile(el, "Vereinfacht. Wann welche Truppe abzog, zeigt die Grafik nicht.");
          },
        },
        {
          h: "26. Oktober: eine eigene Hausordnung",
          t: ["Gleich am nächsten Tag beschloss Österreichs Parlament das <b>Neutralitätsgesetz</b>. Die Verwalter sind ausgezogen, und die Bewohner geben sich eine eigene Hausordnung.",
            "Darin steht: Österreich tritt keinem Militärbündnis bei und erlaubt keine Stützpunkte fremder Armeen. Ein eigenes Heer darf es haben, denn es will sich verteidigen können. So löste Österreich ein, was es in Moskau versprochen hatte. Beschlossen hat es das Gesetz aber selbst."],
          g(el) {
            const zelt = (x, y, k) => `<g transform="translate(${x} ${y})"><path class="lt dick" d="M0 -20V-40"/><path class="${k}" d="M1 -40H20V-28H1Z"/><path class="fd rand" d="M-24 14L0 -20L24 14Z"/><path class="fl" d="M-6 14L0 0L6 14Z"/></g>`;
            const o = [["<b>Verboten:</b> Österreich darf keinem Militärbündnis beitreten.", 0], ["<b>Verboten:</b> Fremde Armeen dürfen hier keine Stützpunkte haben.", 0], ["<b>Erlaubt:</b> Ein eigenes Heer, um sich zu verteidigen.", 1]];
            const s = bild(el, 340, 214, "Österreich, darauf je nach Auswahl ein Bündnis, ein fremder Stützpunkt oder das eigene Heer", `<g transform="translate(0 38)">${oeLand(4)}</g>
              <g class="w">${[[40, 32], [104, 26], [168, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" class="fd rand"/>`).join("")}<path class="lt fett" d="M58 30L85 27M123 28L149 31"/><path class="lt fett punktiert dick" d="M184 46L220 84"/><circle cx="228" cy="96" r="16" class="fp rand"/><text x="228" y="101" class="mitte fett">Ö</text></g><g class="w">${zelt(168, 120, "fa rand")}${zelt(222, 124, "fa rand")}</g><g class="w">${zelt(168, 120, "sv-rot rand")}${zelt(222, 124, "sv-rot rand")}</g><g id="z"></g>`);
            $$(s, ".sv-rot").forEach((f) => { f.setAttribute("fill", ROT); f.insertAdjacentHTML("afterend", `<path fill="${WEISS}" d="M1.800 -36H19.200V-32H1.800Z"/>`); });
            const z = zeile(el);
            wahl(el, ["Bündnis", "Basis", "Heer"], (i) => { $$(s, ".w").forEach((g, j) => an(g, i === j)); setze($(s, "#z"), { transform: `translate(314 26) scale(1.600)` }); $(s, "#z").innerHTML = o[i][1] ? haken : kreuz; z.innerHTML = o[i][0]; });
            zeile(el, "Basis heißt hier: Stützpunkt einer fremden Armee. Heer heißt: das Bundesheer. Schematisch.");
          },
        },
        {
          h: "Gefeiert wird die eigene Entscheidung",
          t: ["1965 machte das Parlament den 26. Oktober zum <b>Nationalfeiertag</b>. Er erinnert an das Neutralitätsgesetz: Kaum war die Frist für den Auszug um, entschied Österreich wieder selbst über sich.",
            "Oft hört man, an diesem Tag sei der letzte fremde Soldat gegangen. Das ist ein Irrtum, denn die Frist endete schon am Tag davor. Auch die Unterschrift im Belvedere ist es nicht, die war im Mai. Ordne selbst zu."],
          g(el) {
            const k = [["Unterschrift im Belvedere", 0], ["Die Auszugsfrist ist zu Ende", 1], ["Das Neutralitätsgesetz wird beschlossen", 2], ["Daran erinnert der Nationalfeiertag", 2]], tag = [["15", "Mai"], ["25", "Oktober"], ["26", "Oktober"]];
            let nr = 0;
            const s = bild(el, 340, 218, "Drei Kalenderblätter, denen vier Ereignisse zugeordnet werden", `<path class="fc rand" d="M10 4H330V44H182L170 56L158 44H10Z"/><text id="kt" x="170" y="29" class="mitte aufc fett"></text>${tag.map(([d, m], i) => { const x = 8 + i * 112; return `<g class="b"><rect x="${x}" y="72" width="100" height="140" rx="6" class="fp rand"/><path class="fd rand" d="M${x} 100V78Q${x} 72 ${x + 6} 72H${x + 94}Q${x + 100} 72 ${x + 100} 78V100Z"/><path class="lt dick" d="M${x + 22} 64V80M${x + 78} 64V80"/>${T(x + 50, 94, m, "mitte fett")}${T(x + 50, 152, d, "riesig mitte")}<g class="h"></g></g>`; }).join("")}`);
            const z = zeile(el), los = "Tipp auf den Tag, der zum Satz oben passt.";
            const zeig = () => { $$(s, ".h").forEach((g, i) => { const n = k.slice(0, nr).filter((e) => e[1] === i).length; g.innerHTML = Array.from({ length: n }, (_, j) => `<g transform="translate(${58 + i * 112 + (j - (n - 1) / 2) * 32} 184)">${haken}</g>`).join(""); }); $(s, "#kt").textContent = nr < 4 ? k[nr][0] : "Alles zugeordnet"; kn.hidden = nr < 4; };
            const kn = knopf(el, "Noch einmal", () => { nr = 0; zeig(); z.innerHTML = los; });
            tippbar(s, ".b", (i) => { if (nr > 3) return; const gut = k[nr][1] === i; if (gut) nr++; zeig(); z.innerHTML = nr > 3 ? "<b>Fertig.</b> Der 26. Oktober steht für die Neutralität." : gut ? "<b>Passt.</b> Und der nächste Satz?" : `<b>Nein,</b> schau noch einmal. Der ${tag[i][0]}. ${tag[i][1]} war es nicht.`; });
            zeig(); z.innerHTML = los;
          },
        },
      ],
      paare: [["Besatzungszone", "Gebiet, das eine Siegermacht verwaltet"], ["Kalter Krieg", "Streit zwischen Ost und West"], ["Staatsvertrag", "Im Mai 1955 im Belvedere unterschrieben"], ["Neutralitätsgesetz", "Kein Militärbündnis, keine fremden Stützpunkte"]],
      merk: "Der Staatsvertrag vom 15. Mai 1955 beendete die Besatzung, die Frist lief bis 25. Oktober. Am 26. beschloss Österreich selbst die Neutralität, und daran erinnert der Feiertag.",
      frage: { f: "Deine Nachbarin sagt: „Am 26. Oktober feiern wir, dass die letzten Soldaten gingen.“ Stimmt das?", a: ["Ja, an diesem Tag endete die Auszugsfrist", "Nein, gefeiert wird das Neutralitätsgesetz", "Nein, gefeiert wird die Unterschrift im Mai"], r: 1, w: "Die Auszugsfrist endete am 25. Oktober, im Belvedere wurde im Mai unterschrieben. Am 26. Oktober beschloss das Parlament die Neutralität." },
    },
  ],
  quellen: [
    ["Parlament: Was ist der Staatsvertrag von Wien?", "https://www.parlament.gv.at/fachinfos/rlw/Was-ist-der-Staatsvertrag-von-Wien"],
    ["bpb: Österreich unterzeichnet Staatsvertrag", "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/309806/vor-65-jahren-oesterreich-unterzeichnet-staatsvertrag/"],
    ["bpb: Gesetz über die immerwährende Neutralität", "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/572074/26-oktober-1955-gesetz-ueber-die-immerwaehrende-neutralitaet-oesterreichs/"],
    ["Parlament: Demokratie nach 1945", "https://www.parlament.gv.at/fachinfos/rlw/Wie-wurde-Oesterreichs-demokratische-Gesellschaft-nach-1945-errichtet"],
    ["Wikipedia (englisch): Besetztes Österreich 1945 bis 1955", "https://en.wikipedia.org/wiki/Allied-occupied_Austria"],
    ["profil: Vier Tage im April 1955", "https://www.profil.at/oesterreich/vier-tage-im-april-1955-verhandlungen-zum-staatsvertrag-mit-wasser-in-wodkaglaesern/403033162"],
    ["Wien Geschichte Wiki: Truppenstärken im Dezember 1945 (Summe selbst gerechnet)", "https://www.geschichtewiki.wien.gv.at/Besatzungszeit"],
  ],
};
