import { $, $$, bild, zeile, regler, knopf, setze, tippbar, T } from "../grafik.js";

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
const kopf = (id, f, name) => `<g id="${id}"><path class="f${f} rand" d="M-25 46C-25 12 25 12 25 46Z"/><circle r="12" class="f${f} rand"/>${T(0, 37, name, `klein mitte fett ${f === "d" ? "" : `auf${f}`}`)}</g>`;

export const karte = {
  id: "staatsvertrag", kat: "geschichte", titel: "Wie wurde Österreich 1955 frei?", kurz: "Staatsvertrag",
  deckel: `<path class="fp rand" d="M34 12H142L168 38V188H34Z"/><path class="fd rand" d="M142 12V38H168Z"/><clipPath id="staatsvertrag-land"><path transform="translate(22 42) scale(.476)" d="${ganz}"/></clipPath><g clip-path="url(#staatsvertrag-land)"><rect x="10" y="40" width="180" height="90" class="fp"/><rect x="10" y="40" width="180" height="33" class="fa"/><rect x="10" y="98" width="180" height="34" class="fa"/></g><path class="lt dick" transform="translate(22 42) scale(.476)" d="${ganz}"/><path class="lt dick" d="M52 162c8 -16 14 -16 12 0s10 2 14 -8 8 12 18 4"/><path class="fa rand" d="M126 160L118 190L134 182L150 190L142 160Z"/><circle cx="134" cy="152" r="18" class="fc rand"/>`,
};

export default {
  einstieg: "Nach dem Krieg standen in Österreich zehn Jahre lang fremde Soldaten. Dann ging es plötzlich schnell. Und mit dem 26. Oktober ist es ein bisschen anders, als viele glauben.",
  schaetz: { f: "Wie viele Besatzungssoldaten standen im Dezember 1945 in Österreich?", min: 0, max: 1000000, schritt: 10000, r: 340000, e: "Soldaten", w: "Rund 340.000, davon etwa 200.000 aus der Sowjetunion. Anfangs sollen es sogar rund 700.000 gewesen sein, 1955 waren es noch etwa 60.000." },
  schritte: [
    {
      h: "Ein Land, vier Zonen",
      t: ["1945 teilten die vier Siegermächte Österreich unter sich auf. Jede verwaltete eine eigene Zone. Bezahlen musste das Österreich selbst, am Anfang mit mehr als einem Drittel des Staatshaushalts.",
        "Wien lag mitten in der sowjetischen Zone und wurde selbst noch einmal in vier Sektoren geteilt. Nur die Innere Stadt, den 1. Bezirk, verwalteten alle vier gemeinsam."],
      g(el) {
        const wx = 296.2, wy = 59.5, viertel = ["b", "d", "c", "a"].map((f, i) => { const p = (w) => `${(wx + 17 * Math.cos(w)).toFixed(1)} ${(wy + 17 * Math.sin(w)).toFixed(1)}`, a = (i * Math.PI) / 2; return `<path class="f${f} rand" d="M${wx} ${wy}L${p(a)}A17 17 0 0 1 ${p(a + Math.PI / 2)}Z"/>`; }).join("");
        const s = bild(el, 340, 180, "Karte von Österreich mit vier Besatzungszonen", `${ZONEN.map(([f, d, n, l, b]) => { const [x, y] = px([l, b]).split(" "); return `<g class="zone"><path class="f${f} rand" d="${d}"/>${T(x, y, n, `mitte fett ${f === "d" ? "" : `auf${f}`}`)}</g>`; }).join("")}<g pointer-events="none">${LAND.map((p) => `<path class="lt punktiert zart" d="${weg(p)}"/>`).join("")}</g><g class="zone wien duenn"><circle cx="${wx}" cy="${wy}" r="19" class="fp"/>${viertel}<circle cx="${wx}" cy="${wy}" r="6" class="fp rand"/></g><path id="r" class="lt fett" pointer-events="none"/>`);
        const z = zeile(el);
        zeile(el, "Vereinfachte Karte. Gepunktet sind die Grenzen der Bundesländer.");
        const nimm = (i) => {
          $$(s, ".zone").forEach((g, j) => setze(g, { opacity: i === j || j === 4 ? 1 : 0.6 }));
          setze($(s, "#r"), { d: i < 4 ? ZONEN[i][1] : `M${wx - 19} ${wy}a19 19 0 1 0 38 0a19 19 0 1 0 -38 0` });
          z.innerHTML = i < 4 ? ZONEN[i][5] : "<b>Wien:</b> vier Sektoren, dazu in der Mitte der gemeinsam verwaltete 1. Bezirk.";
        };
        tippbar(s, ".zone", nimm); nimm(3);
      },
    },
    {
      h: "Zehn Jahre bis zur Einigung",
      t: ["Ab 1947 wurde über einen Vertrag verhandelt, 1949 war er fast fertig. Dann blockierte der Kalte Krieg zwischen Ost und West die Einigung, und jahrelang ging kaum etwas weiter.",
        "Die Wende kam im Frühling 1955 in Moskau. Österreich versprach, dauerhaft neutral zu bleiben, so wie die Schweiz. Dafür stimmte die Sowjetunion dem Vertrag und dem Abzug ihrer Truppen zu."],
      g(el) {
        const st = [["1945", "Der Krieg ist vorbei. Am Tisch der vier Mächte liegt die Landkarte."], ["1947", "Die Verhandlungen beginnen. Österreich wird nur angehört, am Tisch sitzt es nicht."], ["1949", "Der Text ist fast fertig. Dann kommt der <b>Kalte Krieg</b> dazwischen."], ["1954", "In Berlin sitzt Österreich <b>gleichberechtigt</b> am Tisch. Eine Einigung gibt es nicht."], ["April 1955", "Im <b>Moskauer Memorandum</b> einigen sich Österreich und die Sowjetunion."], ["15. Mai 1955", "Unterzeichnung im Belvedere. Außenminister Figl sagt: „Österreich ist frei!“"]];
        const wo = [[40, 1], [104, 1], [236, 1], [300, 1]];
        const s = bild(el, 340, 196, "Verhandlungstisch mit den vier Mächten und Österreich", `${kopf("m0", "d", "USA")}${kopf("m1", "c", "GB")}${kopf("m2", "b", "F")}${kopf("m3", "a", "SU")}<path id="leer" class="leer" d="M146 70V34Q146 16 164 16H176Q194 16 194 34V70"/><g id="o1">${kopf("x1", "l", "Ö")}</g>
          <path class="fd rand" d="M26 74H314L336 156H4Z"/><path class="fd rand" d="M4 156H336V170H4Z"/>
          <g id="land" transform="translate(110 88) scale(.36)">${ZONEN.map(([f, d]) => `<path class="f${f} rand" d="${d}"/>`).join("")}</g>
          <g id="doc"><path class="fp rand" d="M146 84H194L204 150H136Z"/>${[0, 1, 2, 3, 4].map((i) => `<path class="lt sv-text" d="M${152 - i * 1.4} ${94 + i * 8}H${188 + i * 1.4}"/>`).join("")}<circle id="siegel" cx="188" cy="139" r="8" class="fa rand voll"/><path id="sign" class="lt" d="M144 140c4 -8 7 -8 6 0s6 1 8 -4 5 6 10 2"/></g>
          <path id="riss" class="la sehrfett" d="M262 70L246 96L272 112L250 140L268 170"/><g id="o2">${kopf("x2", "l", "Ö")}</g>`);
        wo.forEach(([x], i) => setze($(s, `#m${i}`), { transform: `translate(${x} 24)` }));
        setze($(s, "#o1"), { transform: "translate(170 24)" }); setze($(s, "#o2"), { transform: "translate(58 142)" });
        const an = (id, ja) => setze($(s, id), { opacity: ja ? 1 : 0 });
        const z = zeile(el);
        regler(el, { name: "Station", min: 0, max: 5, wert: 0, text: (i) => st[i][0] }, (i) => {
          an("#land", i === 0); an("#doc", i > 0); an("#o1", i > 2); an("#o2", i === 1 || i === 2); an("#leer", i < 3); an("#riss", i === 2); an("#siegel", i === 5); an("#sign", i === 5);
          $$(s, ".sv-text").forEach((l, j) => setze(l, { opacity: j < [0, 1, 4, 4, 5, 5][i] ? 1 : 0 }));
          [0, 1, 2, 3].forEach((j) => setze($(s, `#m${j}`), { opacity: i === 4 && j < 3 ? 0.35 : 1 }));
          z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`;
        });
        zeile(el, "Schematisch.");
      },
    },
    {
      h: "Zwei Papiere, oft verwechselt",
      t: ["Der Staatsvertrag machte Österreich wieder zum freien Land. Die Besatzungstruppen mussten gehen. Er verbietet einen Anschluss an Deutschland und schützt die Rechte der slowenischen und kroatischen Volksgruppen.",
        "Von Neutralität steht darin kein Wort. Sie steht in einem eigenen Verfassungsgesetz, das Österreichs Parlament gut fünf Monate nach der Unterzeichnung selbst beschlossen hat. Was gehört wohin?"],
      g(el) {
        const k = [["Österreich ist immerwährend neutral", 1, "Neutralität"], ["Kein Anschluss an Deutschland", 0, "Anschlussverbot"], ["Kein Beitritt zu Militärbündnissen", 1, "Kein Bündnis"], ["Rechte für Slowenen und Kroaten", 0, "Volksgruppen"], ["Keine fremden Militärstützpunkte", 1, "Keine Basen"], ["Besatzungstruppen müssen abziehen", 0, "Truppenabzug"]];
        const x = [8, 176]; let nr = 0;
        const s = bild(el, 340, 236, "Zwei Dokumente, in die sechs Sätze einsortiert werden", `<g id="k"><path class="fc rand" d="M14 6H326V46H182L170 58L158 46H14Z"/><text id="kt" x="170" y="31" class="mitte aufc fett"></text></g>
          ${x.map((X, i) => `<g class="papier"><path class="fp rand" d="M${X} 68H${X + 138}L${X + 156} 86V230H${X}Z"/><path class="fd rand" d="M${X + 138} 68V86H${X + 156}Z"/>${i ? `<path class="fa" d="M${X + 1} 100H${X + 155}V104H${X + 1}ZM${X + 1} 109H${X + 155}V113H${X + 1}Z"/>` : `<path class="ld dick" d="M${X + 12} 106H${X + 144}"/><path class="fa rand" d="M${X + 124} 206L${X + 118} 227L${X + 128} 221L${X + 138} 227L${X + 132} 206Z"/><circle cx="${X + 128}" cy="202" r="12" class="fc rand"/>`}${T(X + 12, 92, i ? "Gesetz" : "Vertrag", "mittel fett")}<g class="sv-ablage"></g></g>`).join("")}`);
        const z = zeile(el);
        const zeig = () => {
          $$(s, ".sv-ablage").forEach((g, i) => { g.innerHTML = k.slice(0, nr).filter((e) => e[1] === i).map((e, j) => `<path class="lb fett" d="M${x[i] + 13} ${127 + j * 23}l5 6l9 -12"/>${T(x[i] + 34, 134 + j * 23, e[2])}`).join(""); });
          $(s, "#kt").textContent = nr < 6 ? k[nr][0] : "Alles einsortiert"; kn.hidden = nr < 6;
        };
        const kn = knopf(el, "Noch einmal", () => { nr = 0; zeig(); z.innerHTML = los; }), los = "Tipp auf das Papier, zu dem der Zettel gehört.";
        tippbar(s, ".papier", (i) => {
          if (nr > 5) return;
          const gut = k[nr][1] === i; if (gut) nr++;
          zeig();
          z.innerHTML = nr > 5 ? "<b>Fertig.</b> Alles zur Neutralität steht im Gesetz, nichts davon im Vertrag." : gut ? "<b>Passt.</b> Und der nächste?" : `<b>Nein,</b> das steht im ${i ? "Vertrag" : "Gesetz"}.`;
        });
        zeig(); z.innerHTML = los;
      },
    },
    {
      h: "Warum der 26. Oktober",
      t: ["Der Staatsvertrag trat am 27. Juli 1955 in Kraft. Ab da hatten die fremden Truppen 90 Tage Zeit, das Land zu verlassen. Die Frist endete am 25. Oktober.",
        "Am Tag darauf beschloss der Nationalrat das Neutralitätsgesetz: keine Militärbündnisse und keine fremden Stützpunkte im Land. Genau daran erinnert der 26. Oktober. Zum Nationalfeiertag wurde er erst zehn Jahre später, 1965."],
      g(el) {
        const lkw = (x) => `<g transform="translate(${x} 0)"><path class="fb rand" d="M0 146V120Q0 112 8 112H34Q42 112 42 120V146Z"/><path class="ld" d="M14 113V145M28 113V145"/><path class="fb rand" d="M42 124H54L62 136V146H42Z"/><path class="fp rand" d="M46 128H53L58 136H46Z"/><circle cx="12" cy="148" r="7" class="fl"/><circle cx="50" cy="148" r="7" class="fl"/></g>`;
        const s = bild(el, 340, 190, "Kalenderblatt, abziehende Lastwagen und eine Fahne", `<g class="zu"></g><path class="lt dick" d="M0 156H340"/>
          <g id="l">${lkw(136)}${lkw(206)}${lkw(276)}</g>
          <g id="f"><path class="lt fett" d="M250 154V26"/><path class="fa rand" d="M252 28q19 -9 38 0t38 0v18q-19 9 -38 0t-38 0Z"/><path class="fp rand" d="M252 46q19 -9 38 0t38 0v18q-19 9 -38 0t-38 0Z"/><path class="fa rand" d="M252 64q19 -9 38 0t38 0v18q-19 9 -38 0t-38 0Z"/></g>
          <g id="g"><rect x="150" y="66" width="72" height="88" class="fp rand"/>${T(186, 104, "§", "riesig mitte")}<path class="lt" d="M162 118H210M162 128H210M162 138H196"/></g>
          <rect x="0" y="12" width="126" height="176" class="fgp"/><rect x="10" y="22" width="106" height="124" rx="6" class="fp rand"/><path id="kk" class="fd rand" d="M10 54V28Q10 22 16 22H110Q116 22 116 28V54Z"/><text id="mo" x="63" y="44" class="mitte fett"></text><text id="ta" x="63" y="112" class="riesig mitte"></text>${T(63, 136, "1955", "klein mitte")}<path class="lt dick" d="M34 14V30M92 14V30"/>
          <rect x="10" y="168" width="320" height="12" rx="6" class="fd"/><rect id="b" x="10" y="168" height="12" rx="6" class="fb"/>`);
        const z = zeile(el);
        regler(el, { name: "Seit 27. Juli", min: 0, max: 91, wert: 0, text: (d) => `${d} ${d === 1 ? "Tag" : "Tage"}` }, (d) => {
          const t = new Date(Date.UTC(1955, 6, 27 + d));
          $(s, "#ta").textContent = t.getUTCDate(); $(s, "#mo").textContent = ["Juli", "August", "September", "Oktober"][t.getUTCMonth() - 6];
          setze($(s, "#kk"), { class: `${d > 90 ? "fa" : d === 90 ? "fc" : "fd"} rand` }); setze($(s, "#mo"), { class: `mitte fett ${d > 90 ? "aufa" : d === 90 ? "aufc" : ""}` });
          setze($(s, "#l"), { transform: `translate(${d * 2.45} 0)` }); setze($(s, "#b"), { width: Math.max(12, (Math.min(d, 90) / 90) * 320) });
          ["#f", "#g"].forEach((i) => setze($(s, i), { opacity: d > 90 ? 1 : 0 }));
          z.innerHTML = d > 90 ? "<b>26. Oktober:</b> Der Nationalrat beschließt das Neutralitätsgesetz." : d === 90 ? "<b>25. Oktober:</b> Die Frist ist um." : d ? `Noch <b>${90 - d} ${90 - d === 1 ? "Tag" : "Tage"}</b> bis zum Ende der Frist.` : "<b>27. Juli:</b> Der Staatsvertrag tritt in Kraft, die Frist beginnt.";
        });
        zeile(el, "Vereinfacht. Wann welche Truppe abzog, zeigt die Grafik nicht.");
      },
    },
  ],
  paare: [["Moskauer Memorandum", "Einigung mit der Sowjetunion im April 1955"], ["Belvedere", "Dort wurde der Staatsvertrag unterschrieben"], ["Anschlussverbot", "Keine Vereinigung mit Deutschland"], ["Neutralitätsgesetz", "Kein Militärbündnis, beschlossen am 26. Oktober"]],
  merk: "Der Staatsvertrag vom 15. Mai 1955 beendete die Besatzung. Die Neutralität kam am 26. Oktober als eigenes Gesetz dazu, und daran erinnert der Nationalfeiertag.",
  frage: { f: "Woran erinnert der Nationalfeiertag am 26. Oktober?", a: ["An die Unterzeichnung im Belvedere", "An den Abzug des letzten Besatzungssoldaten", "An den Beschluss des Neutralitätsgesetzes"], r: 2, w: "Unterschrieben wurde schon im Mai, und die Frist für die Truppen endete am 25. Oktober. Am 26. beschloss der Nationalrat die Neutralität." },
  quellen: [
    ["bpb: Österreich unterzeichnet Staatsvertrag", "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/309806/vor-65-jahren-oesterreich-unterzeichnet-staatsvertrag/"],
    ["Parlament: Der Staatsvertrag und sein langer Weg", "https://www.parlament.gv.at/aktuelles/news/Der-Staatsvertrag-und-sein-langer-Weg-durchs-Parlament/"],
    ["Parlament: Was ist der Staatsvertrag von Wien?", "https://www.parlament.gv.at/fachinfos/rlw/Was-ist-der-Staatsvertrag-von-Wien"],
    ["bpb: Gesetz über die immerwährende Neutralität", "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/572074/26-oktober-1955-gesetz-ueber-die-immerwaehrende-neutralitaet-oesterreichs/"],
    ["Austria-Forum: Besatzung 1945 bis 1955", "https://austria-forum.org/af/AEIOU/Besatzung_1945-1955"],
    ["Wien Geschichte Wiki: Truppenstärken im Dezember 1945 (Summe selbst gerechnet)", "https://www.geschichtewiki.wien.gv.at/Besatzungszeit"],
  ],
};
