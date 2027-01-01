import { $, $$, bild, zeile, regler, wahl, setze, tippbar, zahl, T } from "../grafik.js";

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

/* ---- Bausteine, die in mehreren Bildern gleich aussehen. Eine Murmel ist eine Stimme oder ein Packen Stimmen. ---- */
const F = ["a", "b", "c"], ABC = ["A", "B", "C"];
const murmel = (x, y, k = "a", r = 7) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" class="f${k} rand voll"/>`;
const sessel = (x, y, k, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})" class="voll"><path class="${k} rand" d="M-9 -16H9V0H12V8H-12V0H-9Z"/><path class="lt" d="M-9 0H9M-9 8V16M9 8V16"/></g>`;
const kopf = (x, y, k, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${k} rand" d="M-13 12Q-13 -1 0 -1T13 12Z"/><circle cy="-8" r="7" class="fp rand"/></g>`;
const saal = (klasse) => `<g class="voll">${bogen().map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="${klasse(i)}"/>`).join("")}</g>`;
// Verteilt Sitze nach d'Hondt: Jeder Sitz geht an die höchste Zahl Stimmen / (Sitze + 1).
const teile = (v, n) => { const s = v.map(() => 0); for (let i = 0; i < n; i++) { const q = v.map((x, j) => x / (s[j] + 1)); s[q.indexOf(Math.max(...q))]++; } return s; };
// Erfundene Wahl mit 13 Parteien, Stimmen von 100
const KLEIN = [27, 22, 15, 11, 9, 6, 3, 2, 1, 1, 1, 1, 1];
// Ein Päckchen aus sechs Plätzen zu je 5.000 Stimmen: Das ist der Preis für einen Sitz.
const paeckchen = (x, y, voll, k = "a") => `<rect x="${x}" y="${y}" width="56" height="40" rx="6" class="${voll >= 6 ? "fc" : "fp"} rand"/>${[0, 1, 2, 3, 4, 5].map((i) => (i < voll ? murmel(x + 11 + (i % 3) * 17, y + 29 - Math.floor(i / 3) * 17, k) : `<circle cx="${x + 11 + (i % 3) * 17}" cy="${y + 29 - Math.floor(i / 3) * 17}" r="6" class="leer"/>`)).join("")}`;

export default {
  stand: "1. Jänner 2027",
  einstieg: "Du machst ein Kreuzerl, und am Ende sitzen 183 Leute im Nationalrat. Was passiert dazwischen? Wir gehen dem Kreuzerl einfach nach.",
  schaetz: { f: "Wie viele Stimmen steckten bei der Wahl 2024 rechnerisch hinter einem einzigen Sitz im Nationalrat?", min: 0, max: 100000, schritt: 100, r: 26700, e: "Stimmen", w: "Knapp 4,9 Millionen gültige Stimmen, geteilt durch 183 Sitze. Wie aus Stimmen Sitze werden, kommt in Teil 3." },
  teile: [
    {
      titel: "Was passiert mit deinem Kreuzerl?",
      schritte: [
        {
          h: "183 Leute stimmen für alle ab",
          t: ["In Österreich leben gut neun Millionen Menschen. Alle über jedes Gesetz abstimmen zu lassen, wäre sehr aufwendig. Darum wählen wir Leute, die das für uns tun. Sie heißen <b>Abgeordnete</b>, und es sind 183.",
            "Zusammen sind sie der <b>Nationalrat</b>. Spätestens alle fünf Jahre wird er neu gewählt. Aus Millionen Kreuzerln müssen also 183 Sitze werden. Wie das geht, schauen wir uns jetzt an."],
          g(el) {
            const s = bild(el, 340, 168, "183 Sitze im Halbkreis, die sich mit den Stimmen füllen", `${saal(() => "fd")}<text id="n" x="170" y="140" class="riesig mitte"></text>${T(170, 162, "Sitze", "klein mitte")}`);
            const z = zeile(el), c = $$(s, "circle");
            regler(el, { name: "Gültige Stimmen", min: 0, max: 49, wert: 15, text: (w) => `${zahl(w / 10, 1)} Millionen` }, (w) => { const n = Math.round((w / 49) * 183); c.forEach((k, i) => setze(k, { class: i < n ? "fa" : "fd" })); $(s, "#n").textContent = n; z.innerHTML = w === 49 ? "So war es 2024: Aus rund 4,9 Millionen Stimmen wurden <b>183 Sitze</b>." : w ? "Viele, viele Stimmen werden zu <b>wenigen Sitzen</b>." : "Noch keine Stimme, <b>noch kein Sitz</b>."; });
          },
        },
        {
          h: "Dein Kreuzerl gehört einer Partei",
          t: ["Auf dem Stimmzettel stehen Parteien. Eine <b>Partei</b> ist eine Gruppe von Leuten, die in der Politik Ähnliches wollen und gemeinsam antreten. Bei einer davon machst du dein Kreuzerl.",
            "Stell dir deine Stimme wie eine Murmel vor. Für jede Partei steht ein Glas bereit, und deine Murmel fällt in eines davon. Nach der Wahl wird gezählt, wie viele Murmeln in jedem Glas liegen."],
          g(el) {
            const X = [64, 170, 276], n = [4, 4, 4], s = bild(el, 340, 226, "Stimmzettel mit drei Parteien, darunter drei Gläser mit Murmeln", `<rect x="14" y="4" width="312" height="74" rx="4" class="fp rand"/>${X.map((x, i) => `<g class="p" aria-label="Kreuzerl bei Partei ${ABC[i]}"><rect x="${x - 48}" y="8" width="96" height="66" fill="none" pointer-events="all"/>${T(x, 28, `Partei ${ABC[i]}`, "klein mitte fett")}<circle cx="${x}" cy="53" r="15" class="fp rand"/><path class="lt fett x" d="M${x - 8} 45L${x + 8} 61M${x + 8} 45L${x - 8} 61" opacity="0"/></g>`).join("")}<g id="m"></g>${X.map((x, i) => `<path class="lt dick" d="M${x - 36} 98V190Q${x - 36} 200 ${x - 26} 200H${x + 26}Q${x + 36} 200 ${x + 36} 190V98"/><text id="n${i}" x="${x}" y="221" class="klein mitte fett"></text>`).join("")}`);
            const z = zeile(el); let wer = -1;
            const mal = () => { $(s, "#m").innerHTML = n.map((k, j) => Array.from({ length: k }, (_, i) => murmel(X[j] - 24 + (i % 4) * 16, 190 - Math.floor(i / 4) * 16, F[j], i === k - 1 && j === wer ? 8.5 : 7)).join("")).join(""); n.forEach((k, j) => { $(s, `#n${j}`).textContent = `${k} Stimmen`; }); $$(s, ".x").forEach((x, j) => setze(x, { opacity: j === wer ? 1 : 0 })); };
            tippbar(s, ".p", (i) => { wer = i; if (n[i] >= 20) n.fill(4); n[i]++; mal(); z.innerHTML = `Dein Kreuzerl zählt für <b>Partei ${ABC[i]}</b>. Ihr Glas hat eine Murmel mehr.`; }); mal(); z.innerHTML = "<b>Tipp auf einen Kreis</b> am Stimmzettel.";
            zeile(el, "Erfundene Parteien. Gültig ist ein Zettel nur mit einer Partei.");
          },
        },
        {
          h: "Gezählt wird zuerst in deiner Gegend",
          t: ["Die Gläser stehen nicht alle an einem Ort. Österreich ist in 39 Gegenden geteilt, die <b>Wahlkreise</b>. Jeder hat eigene Gläser, und dort werden die ersten Sitze vergeben.",
            "Für einen Sitz braucht es viele Murmeln. Was übrig bleibt, wandert weiter: Es wird im ganzen Bundesland zusammengelegt und zum Schluss in ganz Österreich. So zählt deine Stimme auch dann noch, wenn sie im Wahlkreis nicht gereicht hat. Eine Bedingung gibt es dafür, die kommt in Teil 2."],
          g(el) {
            const r = [["39", "Wahlkreise", "Zuerst zählt jeder <b>Wahlkreis</b> für sich. 2024 waren danach 80 von 183 Sitzen vergeben."], ["9", "Bundesländer", "Dann legt jedes <b>Bundesland</b> zusammen, was übrig ist. 2024 waren danach 148 Sitze vergeben."], ["1", "Österreich", "Zuletzt zählt <b>ganz Österreich</b> gemeinsam. Jetzt sind alle 183 Sitze vergeben."]];
            const s = bild(el, 340, 178, "Karte von Österreich mit Bundesländern und Punkten für die Wahlkreise", `${LAND.map(([, d]) => `<path class="land" d="${d}"/>`).join("")}<g class="voll">${LAND.map(([, , p]) => p.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.400"/>`).join("")).join("")}</g><text id="n" x="12" y="48" class="riesig"></text><text id="w" x="12" y="78"></text>`);
            const z = zeile(el);
            regler(el, { name: "Runde", min: 0, max: 2, wert: 0, text: (i) => `${i + 1} von 3` }, (i) => { $(s, "#n").textContent = r[i][0]; $(s, "#w").textContent = r[i][1]; z.innerHTML = r[i][2]; $$(s, ".land").forEach((p) => setze(p, { class: `land ${i === 2 ? "fa" : i ? "fb" : "fd"}`, stroke: "var(--l)", "stroke-width": i === 2 ? 0.4 : 1.6 })); $$(s, "circle").forEach((c) => setze(c, { class: "fa rand", opacity: i ? 0 : 1 })); });
            zeile(el, "Jeder Punkt ist ein Wahlkreis. Karte vereinfacht, Wien vergrößert.");
          },
        },
        {
          h: "Wer den Sitz bekommt, sagt die Liste",
          t: ["Angenommen, eine Partei hat in deinem Wahlkreis zwei Sitze gewonnen. Wer darf sich hinsetzen? Das hat die Partei schon vor der Wahl festgelegt, mit einer nummerierten <b>Liste</b>.",
            "Vergeben wird von oben nach unten. Bei zwei Sitzen kommen Platz 1 und Platz 2 dran, Platz 3 geht leer aus. Darum ist es für die Leute so wichtig, wie weit oben sie stehen."],
          g(el) {
            const s = bild(el, 340, 216, "Liste mit fünf Personen, daneben die gewonnenen Sitze", `<rect x="10" y="4" width="128" height="208" rx="4" class="fp rand"/>${[0, 1, 2, 3, 4].map((i) => T(30, 32 + i * 41, `${i + 1}.`, "fett mitte")).join("")}<g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Gewonnene Sitze", min: 0, max: 5, wert: 2, text: (w) => w }, (w) => {
              $(s, "#p").innerHTML = [0, 1, 2, 3, 4].map((i) => { const y = 26 + i * 41, auf = i < w; return `${auf ? `<path class="lt punktiert" d="M88 ${y}H232"/><path class="lt" d="M226 ${y - 5}L233 ${y}L226 ${y + 5}"/>${sessel(272, y + 4, "fa", 1.15)}` : ""}${kopf(auf ? 272 : 66, auf ? y - 2 : y, auf ? "fc" : "fd", auf ? 0.95 : 1.05)}`; }).join("");
              z.innerHTML = w === 0 ? "Kein Sitz gewonnen: <b>Niemand</b> von dieser Liste kommt hier dran." : w === 1 ? "Ein Sitz: Nur <b>Platz 1</b> darf sich hinsetzen." : w === 5 ? "Fünf Sitze: <b>Alle</b> auf dieser kurzen Liste kommen dran." : `${w} Sitze: Platz 1 ${w === 2 ? "und" : "bis"} ${w} sind dran, <b>Platz ${w + 1} geht leer aus</b>.`;
            });
            zeile(el, "Erfundene Liste einer Partei.");
          },
        },
        {
          h: "Mit einem Namen hilfst du jemandem vor",
          t: ["Gefällt dir jemand weiter unten besser? Dann gib dieser Person eine <b>Vorzugsstimme</b>: Du kreuzt zusätzlich ihren Namen an. Sie muss aber zu der Partei gehören, die du wählst.",
            "Machen das genug Leute, rückt sie auf der Liste nach vorne. Im Wahlkreis braucht es dafür 14 von 100 Stimmen ihrer Partei. Auch für die Listen von Bundesland und Österreich darfst du je einen Namen hinschreiben."],
          g(el) {
            const s = bild(el, 340, 216, "Liste mit fünf Personen, daneben ein Messbalken für Vorzugsstimmen", `<rect x="10" y="4" width="196" height="208" rx="4" class="fp rand"/>${[0, 1, 2, 3, 4].map((i) => T(30, 32 + i * 41, `${i + 1}.`, "fett mitte")).join("")}${[0, 1, 2, 3, 4].map((i) => `<g class="wer">${kopf(66, 0, i === 3 ? "fa" : "fd", 1.05)}${i === 3 ? T(90, 5, "Deine Wahl", "klein fett") : `<path class="ld dick" d="M92 1H${[168, 156, 178, 0, 162][i]}"/>`}</g>`).join("")}<rect x="256" y="8" width="36" height="180" class="fd rand"/><rect id="v" x="256" width="36" class="fa rand"/><path class="lt dick" d="M246 62H302"/>${T(305, 67, "14", "fett")}${T(274, 207, "Vorzugsstimmen", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Von 100 Stimmen der Partei", min: 0, max: 20, wert: 8, text: (w) => w }, (w) => {
              const auf = w >= 14, platz = auf ? [1, 2, 3, 0, 4] : [0, 1, 2, 3, 4]; $$(s, ".wer").forEach((g, i) => setze(g, { transform: `translate(0 ${26 + platz[i] * 41})` })); setze($(s, "#v"), { y: 188 - w * 9, height: Math.max(0.1, w * 9) });
              z.innerHTML = auf ? "Genug Vorzugsstimmen: Sie rückt von Platz 4 <b>auf Platz 1</b>." : `Noch zu wenig, sie bleibt <b>auf Platz 4</b>. Es fehlen ${14 - w}.`;
            });
            zeile(el, "Erfundene Liste. Hier schafft es sonst niemand über die Marke.");
          },
        },
      ],
      merk: "Dein Kreuzerl zählt für eine Partei, zuerst im Wahlkreis, dann im Bundesland, dann in ganz Österreich. Ihre Sitze gehen nach der Liste von oben nach unten. Mit Vorzugsstimmen kann jemand vorrücken.",
      frage: { f: "Eine Kandidatin bekommt in ihrem Wahlkreis sehr viele Vorzugsstimmen. Ihre Partei gewinnt dort aber keinen Sitz. Was heißt das?", a: ["Sie bekommt trotzdem einen Sitz in diesem Wahlkreis", "Sie ist vorgereiht, aber es gibt dort keinen Sitz", "Ihre Partei bekommt dafür einen Sitz extra"], r: 1, w: "Vorzugsstimmen ändern nur die Reihenfolge auf der Liste. Den Sitz selbst muss die Partei mit ihren Stimmen gewinnen." },
    },
    {
      titel: "Warum braucht es vier Prozent?",
      schritte: [
        {
          h: "Am Eingang hängt eine Messlatte",
          t: ["Bei vielen Achterbahnen steht am Eingang eine Messlatte. Wer kleiner ist, darf nicht mitfahren. So etwas gibt es auch für Parteien, die in den Nationalrat wollen.",
            "In Teil 1 hat jede Partei Stimmen gesammelt. Jetzt wird nachgemessen: Von 100 gültigen Stimmen in ganz Österreich müssen mindestens vier für sie sein. Vier von hundert sind vier Prozent. Darum heißt die Latte <b>Vier-Prozent-Hürde</b>."],
          g(el) {
            const s = bild(el, 340, 204, "Figur vor einer Messlatte mit vier Strichen", `<path class="lt dick" d="M10 190H330"/><rect x="196" y="14" width="26" height="176" rx="4" class="fp rand"/>${[1, 2, 3, 4, 5, 6].map((i) => `<path class="lt${i === 4 ? " fett" : ""}" d="M${i === 4 ? 176 : 206} ${190 - i * 27}H222"/>${T(232, 195 - i * 27, `${i} %`, i === 4 ? "fett" : "klein")}`).join("")}<g id="f"></g><path id="h" class="lt punktiert"/>`);
            const z = zeile(el);
            regler(el, { name: "Stimmen der Partei", min: 10, max: 60, wert: 28, text: (w) => `${zahl(w / 10, 1)} %` }, (w) => {
              const h = (w / 10) * 27, ok = w >= 40, R = Math.min(17, h * 0.27), k = h - 2 * R; $(s, "#f").innerHTML = `<g transform="translate(108 190)"><path class="${ok ? "fa" : "fd"} rand" d="M${-R * 1.25} 0V${-k * 0.72}Q${-R * 1.25} ${-k} 0 ${-k}T${R * 1.25} ${-k * 0.72}V0Z"/><circle cy="${-h + R}" r="${R}" class="fp rand"/></g>`; setze($(s, "#h"), { d: `M108 ${190 - h}H196` });
              z.innerHTML = ok ? "Groß genug: Diese Partei <b>darf hinein</b>." : `Zu klein: Auf die Latte fehlen <b>${zahl(4 - w / 10, 1)} Prozent</b> aller Stimmen.`;
            });
            zeile(el, "Die Figur steht für eine erfundene Partei.");
          },
        },
        {
          h: "Knapp darunter heißt: gar nichts",
          t: ["Das Besondere an so einer Latte: Ein Fast gibt es nicht. Mit vier Prozent der Stimmen bekommt eine Partei rund sieben der 183 Sitze. Mit 3,9 Prozent bekommt sie in der Regel keinen einzigen.",
            "Leer bleiben diese Sitze trotzdem nicht. Sie gehen an die Parteien, die drinnen sind. Wer draußen bleibt, dessen Stimmen zählen beim Verteilen nicht mehr mit."],
          g(el) {
            const s = bild(el, 340, 132, "Zwölf Sessel, die sich erst ab vier Prozent füllen", `<g id="s"></g>${T(170, 124, "zwölf von 183 Sesseln", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Stimmen der Partei", min: 20, max: 60, wert: 39, text: (w) => `${zahl(w / 10, 1)} %` }, (w) => {
              const n = w >= 40 ? Math.floor(w * 0.183) : 0; $(s, "#s").innerHTML = Array.from({ length: 12 }, (_, i) => sessel(40 + (i % 6) * 52, 30 + Math.floor(i / 6) * 50, i < n ? "fa" : "fb", 1.25)).join("");
              z.innerHTML = n ? `<b>Rund ${n} Sitze</b> für diese Partei. Die anderen Sessel gehören den übrigen Parteien.` : `<b>Kein Sitz.</b> Alle Sessel gehen an die übrigen Parteien.${w === 39 ? " Schieb ein kleines Stück weiter." : ""}`;
            });
            zeile(el, "Eigene Rechnung, grob: Anteil mal 183. Ohne die Ausnahme im nächsten Schritt.");
          },
        },
        {
          h: "Es gibt einen zweiten Eingang",
          t: ["Manche Partei ist in ganz Österreich klein, aber in einer Gegend sehr beliebt. Für sie gibt es eine zweite Tür. Gewinnt sie in einem der 39 Wahlkreise einen Sitz, braucht sie die vier Prozent nicht.",
            "So ein Sitz aus einem Wahlkreis heißt <b>Grundmandat</b>. Mandat ist nur ein anderes Wort für Sitz. Wer eines hat, darf auch beim Zusammenlegen im Bundesland und in ganz Österreich mitmachen, so wie alle anderen."],
          g(el) {
            const s = bild(el, 340, 214, "Haus mit zwei Türen: vier Prozent und Grundmandat", `<path class="fd rand" d="M30 62L170 8L310 62Z"/><rect x="40" y="62" width="260" height="128" class="fd rand"/>${T(170, 48, "Nationalrat", "mitte fett")}${[98, 242].map((x, i) => `<path id="t${i}" class="rand" d="M${x - 30} 190V112A30 30 0 0 1 ${x + 30} 112V190Z"/><g id="z${i}"><path class="lt" d="M${x - 10} 84V190M${x + 10} 84V190"/><circle cx="${x + 20}" cy="142" r="4" class="fl voll"/></g>${T(x, 77, ["ab 4 %", "Grundmandat"][i], "klein mitte fett")}`).join("")}<path class="lt dick" d="M6 190H334"/><g id="f"></g>`);
            const z = zeile(el); let w = 30, m = 0;
            const mal = () => {
              const a = w >= 40, x = a ? 98 : m ? 242 : 170; [a, m].forEach((auf, i) => { setze($(s, `#t${i}`), { class: `${auf ? "fp" : "fb"} rand` }); setze($(s, `#z${i}`), { opacity: auf ? 0 : 1 }); });
              $(s, "#f").innerHTML = kopf(x, a || m ? 170 : 172, a || m ? "fa" : "fp", 1.6);
              z.innerHTML = a ? (m ? "<b>Beide Türen</b> sind offen. Eine hätte gereicht." : "Vier Prozent geschafft: Die <b>linke Tür</b> ist offen.") : m ? "Unter vier Prozent, aber ein Sitz im Wahlkreis: Die <b>rechte Tür</b> ist offen." : "Beides fehlt: <b>Beide Türen bleiben zu</b>.";
            };
            regler(el, { name: "In ganz Österreich", min: 10, max: 60, wert: 30, text: (x) => `${zahl(x / 10, 1)} %` }, (x) => { w = x; mal(); });
            wahl(el, ["Kein Wahlkreis", "Ein Wahlkreis"], (i) => { m = i; mal(); });
            zeile(el, "Unten wählst du, ob die Partei in einem Wahlkreis einen Sitz gewonnen hat.");
          },
        },
        {
          h: "Dafür spricht: leichter zu Mehrheiten",
          t: ["Wozu überhaupt so eine Hürde? Denk daran, was der Nationalrat tut: Er stimmt ab. Meistens braucht es dafür mehr als die Hälfte. Sitzen dort viele kleine Gruppen, müssen sich oft mehr davon einig werden.",
            "Eine Hürde sorgt für weniger und größere Gruppen. So finde sich leichter eine Mehrheit, sagen Befürworter, und das Parlament könne verlässlicher arbeiten."],
          g(el) {
            const s = bild(el, 340, 168, "183 Sitze, aufgeteilt auf viele oder wenige Gruppen", `${saal(() => "fd")}<text id="n" x="170" y="140" class="riesig mitte"></text>${T(170, 162, "Gruppen", "klein mitte")}`);
            const z = zeile(el), c = $$(s, "circle");
            wahl(el, ["Ohne Hürde", "Mit Hürde"], (i) => {
              const v = i ? KLEIN.filter((x) => x >= 4) : KLEIN, t = teile(v, 183); let o = 0; t.forEach((k, j) => { for (let q = 0; q < k; q++) setze(c[o + q], { class: `f${["a", "b", "c", "l"][j % 4]}` }); o += k; }); $(s, "#n").textContent = v.length;
              z.innerHTML = i ? "Mit Hürde sitzen <b>6 größere Gruppen</b> im Saal." : "Ohne Hürde sitzen <b>13 Gruppen</b> im Saal, sieben davon unter vier Prozent.";
            });
            zeile(el, "Erfundenes Beispiel mit 13 Parteien. Wo die Farbe wechselt, beginnt die nächste Gruppe.");
          },
        },
        {
          h: "Dagegen spricht: Stimmen ohne Sitz",
          t: ["Kritiker sehen die andere Seite. Scheitert eine Partei an der Hürde, sind die Stimmen für sie im Nationalrat nicht vertreten. Das verzerre das Ergebnis, sagen sie, und neue Parteien hätten es schwerer.",
            "Beides hängt zusammen: Je höher die Hürde, desto weniger Gruppen, aber desto mehr Stimmen ohne Sitz. Wo die Grenze liegen soll, lässt sich nicht ausrechnen. Das ist eine politische Entscheidung. In Deutschland sind es zum Beispiel fünf Prozent."],
          g(el) {
            const s = bild(el, 340, 172, "Hundert Murmeln für hundert Stimmen, manche ohne Sitz", `<g id="m"></g><text id="a" x="86" y="164" class="mitte fett"></text><text id="b" x="254" y="164" class="mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Hürde", min: 0, max: 10, wert: 4, text: (w) => (w ? `${w} %` : "keine") }, (w) => {
              let o = 0, weg = 0, n = 0; $(s, "#m").innerHTML = KLEIN.map((k, j) => { const drin = k >= w; if (drin) n++; else weg += k; return Array.from({ length: k }, () => { const i = o++, x = 18 + Math.floor(i / 7) * 21.6, y = 16 + (i % 7) * 20; return drin ? murmel(x, y, ["a", "b", "c", "l"][j % 4], 8) : `<circle cx="${x.toFixed(1)}" cy="${y}" r="7" class="leer"/>`; }).join(""); }).join("");
              $(s, "#a").textContent = `${n} Parteien drin`; $(s, "#b").textContent = `${weg} ohne Sitz`;
              z.innerHTML = weg ? `Von 100 Stimmen sind <b>${weg} nicht vertreten</b>, das sind die leeren Kreise.` : "Jede Stimme ist vertreten, dafür sitzen <b>alle 13 Parteien</b> im Saal.";
            });
            zeile(el, "Dieselben erfundenen 13 Parteien. Eine Murmel ist eine von 100 Stimmen.");
          },
        },
      ],
      merk: "Hinein kommt, wer in ganz Österreich vier Prozent schafft oder in einem Wahlkreis einen Sitz gewinnt. Dafür spricht, dass sich leichter Mehrheiten finden. Dagegen spricht, dass Stimmen ohne Sitz bleiben.",
      frage: { f: "Eine Partei hat in ganz Österreich 3,5 Prozent, gewinnt aber in einem Wahlkreis einen Sitz. Was gilt für sie?", a: ["Sie muss draußen bleiben, es fehlt ja etwas auf vier Prozent", "Sie behält nur diesen einen Sitz und bekommt sonst keinen", "Sie ist drin und darf überall beim Verteilen mitmachen"], r: 2, w: "Vier Prozent oder ein Grundmandat, eines von beiden genügt. Danach wird die Partei beim Verteilen behandelt wie jede andere." },
    },
    {
      titel: "Wie werden Sitze verteilt?",
      schritte: [
        {
          h: "Ein Sitz hat einen Preis",
          t: ["In Teil 2 ging es darum, wer hineindarf. Jetzt werden die Sitze verteilt. Stell dir vor, ein Sitz kostet etwas, und bezahlt wird mit Stimmen.",
            "Der Preis ergibt sich aus einer Division: alle gültigen Stimmen im Bundesland geteilt durch die Sitze, die es dort zu vergeben gibt. Bei 600.000 Stimmen und 20 Sitzen kostet einer 30.000. Hat eine Partei im Wahlkreis 75.000 Stimmen, bekommt sie dafür zwei Sitze. 15.000 bleiben ihr übrig."],
          g(el) {
            const s = bild(el, 340, 128, "Murmeln füllen Päckchen, jedes volle Päckchen ergibt einen Sessel", `<g id="g"></g>`);
            const z = zeile(el);
            regler(el, { name: "Stimmen im Wahlkreis", min: 0, max: 30, wert: 15, text: (w) => zahl(w * 5000) }, (w) => {
              const n = Math.floor(w / 6), r = w % 6; $(s, "#g").innerHTML = [0, 1, 2, 3, 4].map((i) => paeckchen(6 + i * 68, 78, Math.max(0, Math.min(6, w - i * 6))) + sessel(34 + i * 68, 36, i < n ? "fa" : "fd", 1.4)).join("");
              z.innerHTML = `<b>${n === 1 ? "Ein Sitz" : n ? `${n} Sitze` : "Noch kein Sitz"}</b>, ${r ? `${zahl(r * 5000)} Stimmen bleiben übrig` : "nichts bleibt übrig"}.`;
            });
            zeile(el, "Eine Murmel sind 5.000 Stimmen. Ein volles Päckchen, also 30.000, zahlt einen Sitz. Erfundenes Beispiel.");
          },
        },
        {
          h: "Kleingeld wird zusammengelegt",
          t: ["Nach der Runde in den Wahlkreisen haben die Parteien meist Kleingeld übrig: Stimmen, die einzeln zu wenig für einen Sitz sind. Verfallen sollen sie aber nicht.",
            "In der zweiten Runde legt jede Partei, die hineindarf, zusammen, was ihr im ganzen Bundesland geblieben ist. 15.000 Stimmen hier, 20.000 da und 25.000 dort sind zusammen 60.000. Das reicht beim selben Preis für zwei weitere Sitze."],
          g(el) {
            const s = bild(el, 340, 172, "Reste aus drei Wahlkreisen, einzeln oder zusammengelegt", `<g id="g"></g>`);
            const z = zeile(el), R = [3, 4, 5], X = [28, 142, 256];
            wahl(el, ["Einzeln", "Zusammen"], (i) => {
              $(s, "#g").innerHTML = i ? [0, 1].map((j) => `${paeckchen(74 + j * 136, 90, 6)}${sessel(102 + j * 136, 46, "fa", 1.5)}`).join("") + T(170, 160, "ganzes Bundesland", "klein mitte") : R.map((n, j) => `${paeckchen(X[j], 90, n)}${sessel(X[j] + 28, 46, "fd", 1.5)}${T(X[j] + 28, 150, `Wahlkreis ${j + 1}`, "klein mitte")}${T(X[j] + 28, 167, zahl(n * 5000), "klein mitte fett")}`).join("");
              z.innerHTML = i ? "Zusammengelegt sind es zwei volle Päckchen: <b>zwei Sitze</b>." : "Jeder Rest für sich ist zu klein: <b>kein Sitz</b>.";
            });
            zeile(el, "Eine Murmel sind wieder 5.000 Stimmen. Erfundenes Beispiel.");
          },
        },
        {
          h: "Die letzte Runde geht reihum",
          t: ["Ganz am Ende wird für ganz Österreich gerechnet. Jetzt wird ein Sitz nach dem anderen vergeben. Er geht an die Partei, die gerade die höchste Zahl hat.",
            "Damit nicht jedes Mal die größte gewinnt, schrumpft ihre Zahl mit jedem Sitz. Nach dem ersten zählt nur mehr die Hälfte ihrer Stimmen, nach dem zweiten ein Drittel, dann ein Viertel. So kommen auch die anderen dran. Dieses Teilen durch 1, 2, 3 heißt <b>d’Hondt</b>, nach einem Belgier."],
          g(el) {
            const V = [100, 80, 30], X = [60, 170, 280], s = bild(el, 340, 236, "Drei Parteien mit Säulen, die nach jedem Sitz schrumpfen", `${X.map((x, i) => `<rect x="${x - 34}" y="30" width="68" height="110" class="fgp rand"/><rect id="r${i}" x="${x - 34}" width="68" class="f${F[i]} rand"/><text id="n${i}" x="${x}" class="mittel mitte fett"></text>${T(x, 162, `Partei ${ABC[i]}`, "klein mitte fett")}<text id="d${i}" x="${x}" y="179" class="klein mitte"></text>`).join("")}<g id="p"></g><g id="s"></g>`);
            const z = zeile(el);
            regler(el, { name: "Vergebene Sitze", min: 0, max: 6, wert: 0, text: (w) => `${w} von 6` }, (w) => {
              const t = teile(V, w), q = V.map((v, i) => v / (t[i] + 1)), m = q.indexOf(Math.max(...q)), alt = w ? teile(V, w - 1).findIndex((k, i) => k !== t[i]) : -1;
              q.forEach((v, i) => { const h = v * 1.1; setze($(s, `#r${i}`), { y: 140 - h, height: h }); $(s, `#n${i}`).textContent = zahl(Math.round(v)); setze($(s, `#n${i}`), { y: v > 88 ? 24 : 134 - h }); $(s, `#d${i}`).textContent = t[i] ? `${V[i]} : ${t[i] + 1}` : `${V[i]} Stimmen`; });
              $(s, "#p").innerHTML = w < 6 ? `<path class="fl" d="M${X[m] - 54} 76L${X[m] - 38} 86L${X[m] - 54} 96Z"/>` : ""; $(s, "#s").innerHTML = t.map((n, i) => Array.from({ length: n }, (_, k) => sessel(X[i] + (k - (n - 1) / 2) * 30, 212, `f${F[i]}`, 1.05)).join("")).join("");
              z.innerHTML = `${w ? `Sitz ${w} ging an ${ABC[alt]}. ` : ""}${w < 6 ? `Jetzt hat <b>${ABC[m]}</b> die höchste Zahl und bekommt den nächsten.` : `Fertig: <b>A ${t[0]}, B ${t[1]}, C ${t[2]}</b>.`}`;
            });
            zeile(el, "Erfundenes Beispiel mit nur sechs Sitzen, Zahlen gerundet.");
          },
        },
        {
          h: "So passen Stimmen und Sitze zusammen",
          t: ["Diese letzte Rechnung macht man gleich für alle 183 Sitze. Was eine Partei in den ersten zwei Runden schon bekommen hat, wird abgezogen. Nur was noch fehlt, kommt dazu.",
            "So gleicht die letzte Runde aus, was vorher ungenau war. Wer ungefähr ein Viertel der Stimmen hat, soll auch ungefähr ein Viertel der Sitze bekommen. Das nennt man <b>Verhältniswahl</b>. Ein bisschen gerundet wird trotzdem, denn halbe Sitze gibt es nicht."],
          g(el) {
            const s = bild(el, 340, 142, "Zwei Balken: Anteile an den Stimmen und an den Sitzen", `${T(10, 18, "Von 100 Stimmen", "klein fett")}${T(10, 88, "Von 183 Sitzen", "klein fett")}<g id="g"></g>`);
            const z = zeile(el);
            regler(el, { name: "Stimmen für A", min: 10, max: 60, wert: 25, text: (w) => `${w} von 100` }, (w) => {
              const b = Math.round((100 - w) * 0.6), v = [w, b, 100 - w - b], t = teile(v, 183);
              $(s, "#g").innerHTML = [[v, 100, 26], [t, 183, 96]].map(([q, n, y]) => { let x = 10; return q.map((k, i) => { const B = (k / n) * 320, r = `<rect x="${x.toFixed(1)}" y="${y}" width="${B.toFixed(1)}" height="36" class="f${F[i]} rand"/>${T((x + B / 2).toFixed(1), y + 23, `${B > 50 ? `${ABC[i]} ` : ""}${k}`, `mitte fett auf${F[i]}`)}`; x += B; return r; }).join(""); }).join("");
              z.innerHTML = `A hat ${w} Prozent der Stimmen und <b>${t[0]} Sitze</b>. Das sind ${zahl((t[0] / 183) * 100, 1)} Prozent.`;
            });
            zeile(el, "Erfundene Parteien, eigene Rechnung mit allen 183 Sitzen.");
          },
        },
        {
          h: "Allein reicht es selten",
          t: ["Nun sitzen alle 183. Für die meisten Beschlüsse braucht es mehr als die Hälfte. Sind alle da, sind das 92 Stimmen. So viele Sitze hat bei der Wahl 2024 keine Partei allein bekommen.",
            "Dann tun sich meist mehrere zusammen und regieren gemeinsam. Das heißt <b>Koalition</b>. Wer mit wem, steht auf keinem Stimmzettel, es wird nach der Wahl verhandelt. Seit März 2025 regieren ÖVP, SPÖ und NEOS gemeinsam."],
          g(el) {
            const p = [["FPÖ", 57], ["ÖVP", 51], ["SPÖ", 41], ["NEOS", 18], ["Grüne", 16]], an = new Set();
            const s = bild(el, 340, 226, "183 Sitze nach Parteien, zum Zusammenzählen", `${saal(() => "fd")}<text id="t" x="170" y="140" class="riesig mitte"></text>${T(170, 165, "von 183", "klein mitte")}${p.map(([n, k], i) => `<g class="b" aria-label="${n}: ${k} Sitze"><rect x="${4 + i * 67}" y="176" width="64" height="44" rx="6" class="fd rand"/>${T(36 + i * 67, 195, n, "klein mitte")}${T(36 + i * 67, 213, k, "mitte fett")}</g>`).join("")}`);
            const z = zeile(el), c = $$(s, ".voll circle");
            const mal = () => { let o = 0, sum = 0; p.forEach(([, k], i) => { const ja = an.has(i); for (let j = 0; j < k; j++) setze(c[o + j], { class: ja ? "fa" : "fd" }); o += k; if (ja) sum += k; const g = $$(s, ".b")[i]; setze(g, { "aria-pressed": ja }); setze(g.children[0], { class: `${ja ? "fa" : "fd"} rand` }); setze(g.children[1], { class: `klein mitte ${ja ? "aufa" : ""}` }); setze(g.children[2], { class: `mitte fett ${ja ? "aufa" : ""}` }); }); $(s, "#t").textContent = sum; z.innerHTML = !sum ? "<b>Tipp Parteien an</b> und such eine Mehrheit." : sum >= 92 ? `<b>Mehr als die Hälfte</b>, das reicht rechnerisch.` : `Auf 92 fehlen noch <b>${92 - sum}</b>.`; };
            tippbar(s, ".b", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(); }); mal();
            zeile(el, "Ergebnis der Wahl vom September 2024, nach Größe gereiht. Ob sich Parteien einigen, zeigt die Rechnung nicht.");
          },
        },
      ],
      paare: [["Wahlkreis", "Eine von 39 Gegenden, dort wird zuerst gezählt"], ["Vorzugsstimme", "Hilft einer Person auf der Liste nach vorne"], ["Grundmandat", "Öffnet die Tür auch unter vier Prozent"], ["Koalition", "Mehrere Parteien, die gemeinsam regieren"]],
      merk: "Sitze werden mit Stimmen bezahlt, zuerst im Wahlkreis, dann mit den Resten im Bundesland. Die letzte Runde gleicht aus, damit Stimmen und Sitze zusammenpassen.",
      frage: { f: "Letzte Runde: A hat 100 Stimmen und schon einen Sitz. B hat 60 Stimmen und noch keinen. Wer bekommt den nächsten?", a: ["B, denn 60 ist mehr als 50", "A, denn 100 ist mehr als 60", "Keiner, beide sind gleichauf"], r: 0, w: "A hat schon einen Sitz, also zählt nur mehr die Hälfte: 100 geteilt durch 2 ist 50. B hat noch die vollen 60 und ist damit vorne." },
    },
  ],
  quellen: [
    ["Parlament: Der Weg zum Nationalratsmandat", "https://www.parlament.gv.at/fachinfos/rlw/Wie-fuehrt-der-Weg-zum-Nationalratsmandat"],
    ["Innenministerium: Endgültiger Mandatsspiegel 2024", "https://www.bmi.gv.at/412/nationalratswahlen/nationalratswahl_2024/files/endgueltiger_mandatsspiegel_bf_24102024.pdf"],
    ["ORF: Grundmandat und Vierprozenthürde", "https://orf.at/nrwahl24/stories/3369353/"],
    ["SIAK-Journal: Verfassungsgerichtshof zur Vier-Prozent-Hürde", "https://www.bmi.gv.at/104/wissenschaft_und_forschung/siak-journal/siak-journal-ausgaben/jahrgang_2008/files/stein_4_2008.pdf"],
    ["bpb: 60 Jahre Fünf-Prozent-Hürde in Deutschland (Gründe und Kritik)", "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/163866/60-jahre-fuenf-prozent-huerde/"],
    ["Salzburg24: Endergebnis der Nationalratswahl 2024", "https://www.salzburg24.at/themen/wahlen-in-salzburg/nationalratswahl/endergebnis-der-nationalratswahl-2024-ist-amtlich-art-281011"],
    ["ORF, 23. Dezember 2026: Regierung zieht Bilanz", "https://orf.at/stories/3451849/"],
    ["ORF: Angelobung der neuen Bundesregierung", "https://orf.at/stories/3386514/"],
    ["Stimmen pro Sitz, Preisbeispiele und erfundene Wahlen: eigene Rechnung", ""],
  ],
};
