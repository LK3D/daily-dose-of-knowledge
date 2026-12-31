import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, zahl, T } from "../grafik.js";

export const bogen = () => { const p = []; [[52, 20], [70, 27], [88, 34], [106, 41], [124, 61]].forEach(([r, n]) => { for (let i = 0; i < n; i++) { const w = Math.PI - (Math.PI * i) / (n - 1); p.push([170 + r * 1.22 * Math.cos(w), 146 - r * Math.sin(w), w]); } }); return p.sort((a, b) => b[2] - a[2]); };

// Vereinfachte Umrisse der Bundesländer und ungefähre Lage ihrer Regionalwahlkreise.
const LAND = [
  ["Burgenland", "M325 63L316 71L306 74L301 81L293 83L291 92L292 103L286 107L281 115L285 124L280 133L285 141L292 134L299 130L301 118L299 109L308 105L308 97L298 90L307 86L313 90L326 89L326 78L329 70Z", [[313, 80], [292, 121]]],
  ["Kärnten", "M191 135L181 130L168 127L153 130L142 128L148 142L154 147L144 155L157 157L171 160L184 162L199 164L214 167L221 170L230 163L240 155L237 145L234 134L223 134L216 130L201 137Z", [[164, 144], [185, 147], [206, 151], [226, 147]]],
  ["Niederösterreich", "M226 35L238 23L238 8L247 10L262 15L276 19L285 24L297 25L308 22L320 32L316 43L321 57L325 63L316 71L306 74L301 81L293 83L291 92L292 103L286 107L278 100L273 93L262 87L249 81L241 87L228 86L224 74L216 67L218 57L230 59L239 57L237 49L232 41Z", [[253, 27], [288, 33], [310, 41], [262, 54], [236, 73], [283, 75], [282, 88]]],
  ["Oberösterreich", "M150 71L145 64L153 58L159 53L168 51L173 42L175 35L188 37L190 24L199 30L210 36L226 35L232 41L237 49L239 57L230 59L218 57L216 67L224 74L228 86L218 94L209 94L198 90L188 89L184 99L180 103L176 97L174 88L167 86L169 81L167 73L159 68Z", [[208, 42], [208, 54], [172, 57], [187, 66], [207, 80]]],
  ["Salzburg", "M144 92L147 99L156 103L158 94L154 88L152 80L150 71L159 68L167 73L169 81L167 86L174 88L176 97L180 103L178 107L186 115L196 121L188 129L191 135L181 130L168 127L153 130L142 128L134 125L123 128L119 128L117 115L129 115L131 110L143 104L138 99Z", [[158, 82], [166, 97], [157, 117]]],
  ["Steiermark", "M240 155L237 145L234 134L223 134L216 130L201 137L191 135L188 129L196 121L186 115L178 107L180 103L184 99L188 89L198 90L209 94L218 94L228 86L241 87L249 81L262 87L273 93L278 100L286 107L281 115L285 124L280 133L285 141L281 153L266 151L256 155Z", [[220, 108], [245, 136], [257, 127], [274, 122]]],
  ["Tirol", "M38 110L48 107L49 98L67 103L71 108L82 108L88 102L98 96L113 94L120 95L123 88L134 93L144 92L138 99L143 104L131 110L129 115L117 115L119 128L103 134L92 133L76 138L72 147L61 145L50 141L46 133L39 141L34 141L37 124L39 116ZM123 128L134 125L142 128L148 142L154 147L144 155L129 150L126 143L119 137Z", [[58, 122], [77, 125], [88, 115], [117, 103], [134, 139]]],
  ["Vorarlberg", "M34 141L25 133L13 129L14 121L10 116L16 108L11 102L19 100L22 96L28 100L34 108L38 110L39 116L37 124Z", [[23, 109], [27, 124]]],
  ["Wien", "M280 57A16 16 0 1 0 312 57A16 16 0 1 0 280 57Z", [[296, 57], ...[0, 1, 2, 3, 4, 5].map((i) => [296 + 9 * Math.cos(i * 1.0472), 57 + 9 * Math.sin(i * 1.0472)])]],
];

export const karte = {
  id: "nationalrat", kat: "politik", titel: "Wie wählt Österreich?", kurz: "Wahl",
  deckel: `<path class="fp rand" d="M62 14H138V92H62Z"/><circle cx="100" cy="46" r="21" class="fd rand"/><path class="la fett" d="M89 35L111 57M111 35L89 57"/><path class="fb rand" d="M30 96H170V182H30Z"/><path class="fa rand" d="M18 78H182V102H18Z"/><path class="fl" d="M54 85H146V92H54Z"/><path class="fp rand" d="M80 122H120V160H80Z"/><path class="lt dick" d="M90 134H110M90 147H110"/>`,
};

export default {
  einstieg: "Du machst ein Kreuzerl, und am Ende sitzen 183 Leute im Nationalrat. Dazwischen wird dreimal gerechnet.",
  schaetz: { f: "Wie viele Stimmen steckten 2024 rechnerisch hinter einem einzigen Sitz im Nationalrat?", min: 0, max: 100000, schritt: 100, r: 26700, e: "Stimmen", w: "Knapp 4,9 Millionen gültige Stimmen, geteilt durch 183 Sitze." },
  schritte: [
    {
      h: "Drei Runden bis zum Sitz",
      t: ["Der Nationalrat wird spätestens alle fünf Jahre gewählt. In Österreich gilt das Verhältniswahlrecht: Wer 20 Prozent der Stimmen hat, soll auch ungefähr 20 Prozent der Sitze bekommen.",
        "Verteilt wird in drei Runden. Zuerst in 39 Regionalwahlkreisen, dann in den neun Bundesländern und zum Schluss auf Bundesebene. In der letzten Runde wird ausgeglichen, was vorher ungenau war."],
      g(el) {
        const r = [["39", "Wahlkreise", "Wer in einer Region genug Stimmen hat, bekommt dort ein <b>Direktmandat</b>, auch Grundmandat genannt."], ["9", "Bundesländer", "Reststimmen werden <b>im Bundesland</b> zusammengezählt. 2024 waren danach 148 von 183 Sitzen vergeben."], ["1", "Bund", "Hier wird <b>ausgeglichen</b>. 2024 kamen so noch 35 Sitze dazu, dann waren es 183."]]; let runde = 0, wer = -1;
        const s = bild(el, 340, 178, "Karte von Österreich mit Bundesländern und Regionalwahlkreisen", `${LAND.map(([, d]) => `<path class="land" d="${d}"/>`).join("")}<g class="voll" style="pointer-events:none">${LAND.map(([, , p]) => p.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.400"/>`).join("")).join("")}</g><text id="n" x="12" y="48" class="riesig"></text><text id="w" x="12" y="78"></text>`);
        const z = zeile(el);
        const mal = () => { $$(s, ".land").forEach((p, i) => setze(p, { class: `land tipp rand ${i === wer ? "fa" : ["fd", "fb", "fc"][runde]}` })); $$(s, "circle").forEach((c) => setze(c, { class: runde ? "fl" : "fa rand", opacity: [1, 0.35, 0][runde] })); };
        regler(el, { name: "Runde", min: 0, max: 2, wert: 0, text: (i) => `${i + 1} von 3` }, (i) => { runde = i; $(s, "#n").textContent = r[i][0]; $(s, "#w").textContent = r[i][1]; z.innerHTML = r[i][2]; mal(); });
        const u = zeile(el, "Tipp auch auf ein Bundesland. Karte vereinfacht, Wien vergrößert.");
        tippbar(s, ".land", (i) => { wer = wer === i ? -1 : i; mal(); u.innerHTML = wer < 0 ? "Tipp auf ein Bundesland. Karte vereinfacht, Wien vergrößert." : `<b>${LAND[i][0]}</b> hat ${LAND[i][2].length} der 39 Regionalwahlkreise.`; });
      },
    },
    {
      h: "Vier Prozent oder draußen",
      t: ["Damit nicht unzählige Kleinstparteien im Parlament sitzen, gibt es eine Hürde. Eine Partei braucht bundesweit mindestens vier Prozent der Stimmen oder ein Direktmandat in einer Region.",
        "Wer beides verfehlt, bekommt keinen einzigen Sitz. Diese Stimmen sind dann im Nationalrat nicht vertreten."],
      g(el) {
        let w = 3.2, dm = 0;
        const s = bild(el, 340, 184, "Mauer bei vier Prozent vor dem Parlament", `<path class="fd rand" d="M196 70L262 36L328 70Z"/><path class="fd rand" d="M202 70H322V80H202ZM202 142H322V152H202Z"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path class="fp rand" d="M${206 + i * 20.4} 80h10v62h-10Z"/>`).join("")}<path class="ld dick" d="M16 160H326"/>${[1, 2, 3, 4, 5, 6, 7, 8].map((p) => T(18 + p * 37, 178, p % 2 ? "" : `${p} %`, "klein mitte")).join("")}
          <path class="fl" d="M158 72H174V160H158Z"/><g id="tor"><path class="fgp rand" d="M154 160V122A12 12 0 0 1 178 122V160Z"/></g><path id="weg" class="lb fett punktiert"/>
          <g id="m"><circle cy="-40" r="10" class="fa rand voll"/><path class="lt fett" d="M0 -29V-12M0 -12L-8 0M0 -12L8 0M0 -24L-11 -17M0 -24L11 -30"/><path id="karte" class="fc rand" d="M4 -44H22V-30H4Z"/></g>`);
        const z = zeile(el);
        const mal = () => {
          const x = 18 + w * 37, auf = w >= 3.6 && w <= 4.4 && !(dm && w < 4), sitze = Math.round((w / 100) * 183), drin = w >= 4 || dm;
          setze($(s, "#m"), { transform: `translate(${dm && w < 4 ? Math.min(x, 138) : x} ${auf ? 72 : 158})` });
          setze($(s, "#tor"), { opacity: dm }); setze($(s, "#karte"), { opacity: dm }); setze($(s, "#m circle"), { class: `${drin ? "fa" : "fd"} rand voll` });
          setze($(s, "#weg"), { d: dm && w < 4 ? `M${Math.min(x, 138) + 18} 136H258` : "" });
          z.innerHTML = w >= 4 ? `<b>Drin.</b> Das wären grob ${sitze} Sitze.${dm ? " Das Direktmandat hätte es gar nicht gebraucht." : ""}` : dm ? `<b>Drin,</b> obwohl vier Prozent fehlen. Das Direktmandat öffnet das Tor, und es gibt grob ${sitze} Sitze.` : "<b>Draußen.</b> Kein einziger Sitz, diese Stimmen sind nicht vertreten.";
        };
        regler(el, { name: "Stimmenanteil", min: 1, max: 8, schritt: 0.1, wert: 3.2, text: (x) => `${zahl(x, 1)} %` }, (x) => { w = x; mal(); });
        wahl(el, ["Nur Stimmen", "Mit Mandat"], (i) => { dm = i; mal(); });
      },
    },
    {
      h: "Teilen durch eins, zwei, drei",
      t: ["In der letzten Runde rechnet man nach dem Belgier Victor d’Hondt. Man teilt die Stimmen jeder Partei durch 1, 2, 3, 4 und so weiter. Die höchsten Zahlen bekommen die Sitze.",
        "Probier es mit drei erfundenen Parteien und zehn Sitzen. Verschieb die Stimmen und schau, wann ein Sitz wandert."],
      g(el) {
        const v = [420, 310, 170], f = ["a", "b", "c"]; let k = 10, kn;
        const s = bild(el, 340, 232, "Tabelle mit geteilten Stimmenzahlen und zehn Sesseln", `${[1, 2, 3, 4, 5, 6, 7, 8].map((d, i) => T(22, 43 + i * 20, `: ${d}`, "klein mitte")).join("")}${f.map((q, i) => `<rect x="${46 + i * 98}" y="4" width="92" height="22" class="f${q} rand"/>${T(92 + i * 98, 20, `Partei ${"ABC"[i]}`, `klein mitte auf${q}`)}`).join("")}<g id="g"></g><g id="s"></g>`);
        const z = zeile(el);
        const mal = () => {
          const q = v.flatMap((x, i) => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((d) => [x / d, i, d])).sort((a, b) => b[0] - a[0]).slice(0, k), sitz = [0, 1, 2].map((i) => q.filter((x) => x[1] === i).length), neu = q[k - 1];
          $(s, "#g").innerHTML = v.map((x, i) => [1, 2, 3, 4, 5, 6, 7, 8].map((d) => { const an = d <= sitz[i], X = 46 + i * 98, Y = 28 + (d - 1) * 20; return `<rect x="${X}" y="${Y}" width="92" height="18" class="${an ? `f${f[i]}` : "fd"} rand"/>${T(X + 46, Y + 14, zahl(x / d), `mitte ${an ? `auf${f[i]} fett` : ""}`)}`; }).join("")).join("") + (k < 10 ? `<path class="lt fett" d="M${46 + neu[1] * 98} ${28 + (neu[2] - 1) * 20}h92v18h-92Z"/>` : "");
          $(s, "#s").innerHTML = Array.from({ length: 10 }, (_, i) => `<g transform="translate(${30 + i * 31} 212)" class="voll"><path class="${q[i] ? `f${f[q[i][1]]}` : "fd"} rand" d="M-9 -16H9V0H12V8H-12V0H-9Z"/><path class="lt" d="M-9 0H9M-9 8V16M9 8V16"/></g>`).join("");
          z.innerHTML = k < 10 ? `Sitz ${k}: Die höchste freie Zahl ist ${zahl(neu[0])}. Er geht an <b>Partei ${"ABC"[neu[1]]}</b>.` : `Sitze: A <b>${sitz[0]}</b>, B <b>${sitz[1]}</b>, C <b>${sitz[2]}</b>`;
          if (kn) kn.textContent = k < 10 ? "Nächster Sitz" : "Sitz für Sitz auszählen";
        };
        ["Stimmen A", "Stimmen B", "Stimmen C"].forEach((t, i) => regler(el, { name: t, min: 100, max: 500, schritt: 10, wert: v[i], text: (w) => w }, (w) => { v[i] = w; k = 10; mal(); }));
        kn = knopf(el, "Sitz für Sitz auszählen", () => { k = k < 10 ? k + 1 : 1; mal(); });
      },
    },
    {
      h: "Wer mit wem?",
      t: ["Bei der Wahl im September 2024 kamen fünf Parteien hinein: FPÖ mit 57 Sitzen, ÖVP mit 51, SPÖ mit 41, NEOS mit 18 und Grüne mit 16.",
        "Für die meisten Beschlüsse braucht es eine Mehrheit, bei voller Anwesenheit sind das 92 Sitze. Weil keine Partei allein so viele hat, müssen sich mehrere zusammentun. Tipp Parteien an und zähl nach."],
      g(el) {
        const p = [["FPÖ", 57, "b"], ["ÖVP", 51, "nacht"], ["SPÖ", 41, "a"], ["NEOS", 18, "c"], ["Grüne", 16, "l"]], an = new Set();
        const s = bild(el, 340, 214, "183 Sitze nach Parteien", `<g class="voll">${bogen().map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="fd"/>`).join("")}</g><text id="t" x="170" y="140" class="riesig mitte"></text>${p.map(([n, k], i) => `<g class="b"><rect x="${4 + i * 67}" y="168" width="64" height="42" rx="6" class="fd rand"/>${T(36 + i * 67, 186, n, "klein mitte")}${T(36 + i * 67, 203, k, "mitte fett")}</g>`).join("")}`);
        const z = zeile(el);
        const mal = () => { const c = $$(s, "circle"); let o = 0, sum = 0; p.forEach(([, k, f], i) => { for (let j = 0; j < k; j++) setze(c[o + j], { class: an.has(i) ? `f${f}` : "fd" }); o += k; if (an.has(i)) sum += k; const g = $$(s, ".b")[i]; setze(g.children[0], { class: `${an.has(i) ? "fl" : "fd"} rand` }); setze(g.children[1], { class: `klein mitte ${an.has(i) ? "aufl" : ""}` }); setze(g.children[2], { class: `mitte fett ${an.has(i) ? "aufl" : ""}` }); }); $(s, "#t").textContent = sum; z.innerHTML = !an.size ? "Noch keine Partei ausgewählt." : sum >= 92 ? `<b>Mehrheit</b> mit ${sum} von 183 Sitzen.` : `Noch keine Mehrheit, es fehlen <b>${92 - sum}</b>.`; };
        tippbar(s, ".b", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(); }); mal();
        zeile(el, "Nur Rechnen, ob sich die Parteien auch einigen, steht auf einem anderen Blatt.");
      },
    },
  ],
  paare: [["Direktmandat", "wird in einer der 39 Regionen gewonnen"], ["Vierprozenthürde", "Mindestanteil der Stimmen in ganz Österreich"], ["d’Hondt", "teilt Stimmen durch 1, 2, 3 und so weiter"], ["92 Sitze", "sind mehr als die Hälfte von 183"]],
  merk: "183 Sitze werden in drei Runden verteilt. Hinein kommt, wer vier Prozent oder ein Direktmandat hat, und am Ende sollen Sitze und Stimmen möglichst gut zusammenpassen.",
  frage: { f: "Eine Partei hat bundesweit 3,5 Prozent, aber ein Direktmandat in einer Region. Kommt sie hinein?", a: ["Ja, das Direktmandat reicht", "Nein, unter vier Prozent geht nichts", "Nur, wenn die anderen Parteien zustimmen"], r: 0, w: "Vier Prozent oder ein Direktmandat, eines von beiden genügt." },
  quellen: [["oesterreich.gv.at: Nationalratswahl 2024", "https://www.oesterreich.gv.at/de/themen/transparenz_und_partizipation_in_der_demokratie/demokratie-und-wahlen/wahlen/4/Nationalratswahl-2024/Allgemeines-Nationalratswahl-2024"], ["Innenministerium: Endgültiger Mandatsspiegel 2024", "https://www.bmi.gv.at/412/nationalratswahlen/nationalratswahl_2024/files/endgueltiger_mandatsspiegel_bf_24102024.pdf"], ["Parlament: Der Weg zum Nationalratsmandat", "https://www.parlament.gv.at/fachinfos/rlw/Wie-fuehrt-der-Weg-zum-Nationalratsmandat"], ["ORF: Grundmandat und Vierprozenthürde", "https://orf.at/nrwahl24/stories/3369353/"], ["Salzburg24: Endergebnis der Nationalratswahl 2024", "https://www.salzburg24.at/themen/wahlen-in-salzburg/nationalratswahl/endergebnis-der-nationalratswahl-2024-ist-amtlich-art-281011"], ["Stimmen pro Sitz: eigene Rechnung", ""]],
};
