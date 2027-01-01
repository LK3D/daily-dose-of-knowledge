import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, wuerfel, zahl, ruhig, T } from "../grafik.js";

const TAU = 2 * Math.PI;
// Glatte geschlossene Form durch Punkte
const rund = (p) => p.map((_, i) => { const q = (j) => p[(i + j + p.length) % p.length], [a, b, c, d] = [q(-1), q(0), q(1), q(2)], f = (x) => x.toFixed(1); return `${i ? "" : `M${f(b[0])} ${f(b[1])}`}C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)} ${f(c[1] - (d[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }).join("") + "Z";
const OBEN = [[4, -4], [26, -40], [66, -58], [86, -44], [74, -12], [38, 6]], UNTEN = [[4, 2], [36, 6], [62, 18], [60, 48], [38, 62], [14, 34]];
const RIPPEN = [[60, -48], [78, -34], [66, -10], [52, 20], [52, 44], [34, 54]];
/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Falter von oben, g = Größe, kn = wie zerknittert (0 bis 1)
const falter = (x, y, g, kn = 0, rippe = "lt", dreh = 0) => {
  const f = (a) => a.map(([u, v], i) => { const k = 1 - kn * 0.62, n = i % 2 ? 1 - kn * 0.3 : 1 + kn * 0.15; return [u * k * n, v * k * n + kn * 12]; }), fl = (a, k) => `<path class="${k} rand" d="${rund(f(a))}"/>`;
  const seite = `${fl(UNTEN, "fc")}${fl(OBEN, "fa")}${f(RIPPEN).map(([u, v]) => `<path class="${rippe}" d="M4 0L${(u * 0.94).toFixed(1)} ${(v * 0.94).toFixed(1)}"/>`).join("")}${kn < 0.05 ? `<circle cx="66" cy="-40" r="7" class="fp rand"/><circle cx="46" cy="38" r="6" class="fb rand"/>` : ""}`;
  return `<g transform="translate(${x} ${y}) rotate(${dreh}) scale(${g})">${seite}<g transform="scale(-1 1)">${seite}</g><path class="lt dick" d="M-2 -24C-6 -38 -14 -46 -20 -48M2 -24C6 -38 14 -46 20 -48"/><rect x="-5" y="-26" width="10" height="66" rx="5" class="fl"/><circle cy="-24" r="7" class="fl"/></g>`;
};
// Raupe, schaut nach rechts, Füße auf y = 0. r = Dicke der Ringe, haut = nur die leere Hülle
const RING = [0, 1, 2, 3, 4, 5, 6].map((i) => [-66 + i * 21, -16 - 6 * Math.sin(i * 1.05)]);
const raupe = (x, y, g, { haut = 0, r = 15, dreh = 0, kopf = r + 2 } = {}) => `<g transform="translate(${x} ${y}) rotate(${dreh}) scale(${g})">${RING.map(([u, v], i) => haut ? `<circle cx="${u}" cy="${v}" r="${r}" class="leer" style="vector-effect:non-scaling-stroke"/>` : `<path class="lt dick" d="M${u - 4} ${v + 10}V3M${u + 5} ${v + 10}V3"/><circle cx="${u}" cy="${v}" r="${r}" class="${i % 2 ? "fc" : "fa"} rand"/>`).join("")}${haut ? "" : `<path class="lt dick" d="M78 -36L74 -48M88 -35L94 -46"/><circle cx="82" cy="-20" r="${kopf}" class="fl"/><circle cx="88" cy="-24" r="3.600" class="fp"/>`}</g>`;
// Puppe hängt mit dem schmalen Ende oben, der Kopf ist unten. Höhe 164, Breite 88
const PUPPE = "M0 0C6 14 24 28 34 58C46 92 44 130 30 150L20 164L10 154H-10L-20 164L-30 150C-44 130 -46 92 -34 58C-24 28 -6 14 0 0Z";
const puppe = (x, y, g, innen = "", k = "fb") => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${k} rand" d="${PUPPE}"/>${innen || `<path class="lt" d="M-33 58Q0 72 33 58M-40 82Q0 96 40 82M-41 106Q0 120 41 106M-20 158C-26 130 -14 116 0 114M20 158C26 130 14 116 0 114"/>`}</g>`;
const ast = (x1 = -6, x2 = 346, y = 8) => `<path class="lt sehrfett" d="M${x1} ${y}H${x2}"/>`;
const blatt = (x, y, g, biss = "") => `<g transform="translate(${x} ${y}) scale(${g})"><path d="M-80 10C-50 -34 40 -42 82 0C40 42 -50 44 -80 10Z" fill="#4FA64B" class="rand"/><path class="lt" d="M-80 10Q0 -4 82 0M-30 4L-42 -16M10 0L0 -24M-20 4L-10 28M24 0L36 22"/>${biss}</g>`;
const BREI = (n, saat, form) => { const r = wuerfel(saat), o = []; while (o.length < n) { const x = -44 + r() * 88, y = r() * 160; if (form(x, y)) o.push([x, y, 2.4 + r() * 2.6]); } return o; };
const INNEN = BREI(70, 21, (x, y) => (x / 36) ** 2 + ((y - 98) / 56) ** 2 < 0.95);

export const karte = { id: "schmetterling", kat: "natur", titel: "Wie wird aus der Raupe ein Falter?", kurz: "Schmetterling", deckel: falter(100, 104, 1.05) };

export default {
  einstieg: "Eine Raupe kriecht, kaut Blätter und hat keine Flügel. Wenige Wochen später fliegt dasselbe Tier als Falter davon. Wie geht das? Erst fressen, dann umbauen, dann aufpumpen.",
  schaetz: { f: "Die Raupe des Monarchfalters frisst höchstens zwei Wochen lang. Auf das Wievielfache ihres Gewichts kommt sie dabei?", min: 0, max: 5000, schritt: 100, r: 2000, e: "Mal so schwer", w: "Auf rund das 2.000-Fache. Bei einem Baby mit dreieinhalb Kilo wären das sieben Tonnen. Wozu das gut ist, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Warum frisst die Raupe so viel?",
      schritte: [
        {
          h: "Ein Tier mit zwei Aufgaben",
          t: ["Aus dem Ei eines Schmetterlings schlüpft kein kleiner Schmetterling, sondern eine <b>Raupe</b>. Später wird sie zur <b>Puppe</b>, und aus der kommt der Falter. Alle drei sind dasselbe Tier, nur verschieden alt.",
            "Die Arbeit ist aufgeteilt: Die Raupe frisst und wächst. Der Falter fliegt, sucht einen Partner und legt Eier. Wachsen kann er nicht mehr. Sein ganzer Körper muss also vorher fertig werden."],
          g(el) {
            const p = [[170, 46], [290, 116], [170, 186], [50, 116]], tx = ["Das <b>Ei</b> klebt meist auf einer Pflanze, die der Raupe schmeckt.", "Die <b>Raupe</b> frisst und wächst. Nur in dieser Zeit wird das Tier größer.", "Die <b>Puppe</b> frisst nichts. In ihr wird umgebaut.", "Der <b>Falter</b> fliegt und legt neue Eier. Dann geht es von vorne los."];
            const pf = (x, y, w) => `<path class="lt dick" transform="translate(${x} ${y}) rotate(${w})" d="M-13 0H12M4 -8L12 0L4 8"/>`;
            const s = bild(el, 340, 234, "Kreislauf aus Ei, Raupe, Puppe und Falter", `${pf(236, 72, 32)}${pf(236, 160, 148)}${pf(104, 160, 212)}${pf(104, 72, 328)}${p.map(([x, y], i) => `<g class="k"><circle cx="${x}" cy="${y}" r="43" class="fd rand"/>${[`${blatt(x, y + 2, 0.36)}<ellipse cx="${x}" cy="${y - 4}" rx="6" ry="8" class="fp rand"/>`, raupe(x - 4, y + 8, 0.37), puppe(x, y - 34, 0.33), falter(x, y - 4, 0.36)][i]}${T(x, y + 32, ["Ei", "Raupe", "Puppe", "Falter"][i], "klein mitte fett")}</g>`).join("")}`);
            const z = zeile(el), nimm = (i) => { $$(s, ".k").forEach((g, j) => setze(g.firstElementChild, { class: `${i === j ? "fp" : "fd"} rand ${i === j ? "fett" : ""}` })); z.innerHTML = tx[i]; };
            tippbar(s, ".k", nimm); nimm(1);
          },
        },
        {
          h: "Die Raupe legt einen Vorrat an",
          t: ["Viele Falter trinken nur Nektar. Das ist vor allem Zuckerwasser: gut als Treibstoff zum Fliegen, aber kaum Material für einen Körper. Flügel, lange Beine und große Augen kann man daraus nicht bauen.",
            "Dieses Material holt sich die Raupe aus den Blättern. Sie frisst also nicht nur für sich, sondern schon für den Falter, der sie einmal sein wird. Darum legt sie in kurzer Zeit so gewaltig zu."],
          g(el) {
            const biss = [[-82, 10, 24], [-60, 24, 22], [-58, -12, 24], [-38, 26, 23], [-38, 4, 22], [-32, -22, 24], [-10, 28, 22], [-12, -2, 24]], rand = [-80, -58, -40, -36, -22, -16, -10, 6, 12];
            const s = bild(el, 340, 196, "Raupe frisst ein Blatt, darunter füllt sich eine Kiste mit Bausteinen", `<g class="zu"></g><g id="b"></g><g id="r"></g><rect x="92" y="146" width="240" height="40" rx="5" class="fd rand"/>${T(84, 171, "Vorrat", "ende fett")}<g id="v"></g>`);
            const z = zeile(el);
            regler(el, { name: "Fressen", min: 0, max: 8, wert: 2, text: (w) => (w === 0 ? "frisch geschlüpft" : w < 8 ? "frisst" : "satt") }, (w) => {
              $(s, "#b").innerHTML = blatt(236, 82, 1.2, biss.slice(0, w).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="fgp"/>`).join(""));
              const g = 0.16 + w * 0.078; $(s, "#r").innerHTML = raupe(236 + 1.2 * rand[w] - 97 * g, 92 + 22 * g, g);
              $(s, "#v").innerHTML = Array.from({ length: w * 2 }, (_, i) => `<rect x="${99 + (i % 8) * 28.5}" y="${i < 8 ? 168 : 151}" width="26" height="14" class="f${"abc"[i % 3]} rand"/>`).join("");
              z.innerHTML = w === 0 ? "Winzig klein und noch <b>kein Vorrat</b>." : w < 8 ? "Das Blatt wird weniger, der <b>Vorrat wächst</b>." : "Die Raupe ist groß, und die <b>Kiste ist voll</b>.";
            });
            zeile(el, "Schematisch. Die Kiste trägt sie natürlich in ihrem Körper.");
          },
        },
        {
          h: "Die Haut wächst nicht mit",
          t: ["So schnell zu wachsen bringt ein Problem. Die Raupe hat keine Knochen. Gestützt wird sie von außen, von ihrer festen Haut. Denk an eine Ritterrüstung: Sie hält dich zusammen, aber sie wächst nicht.",
            "Ein Kind in einer Rüstung hätte bald ein Problem, und die Raupe hat es auch. Sie frisst und wird innen immer dicker, die Haut außen bleibt gleich groß. Nach ein paar Tagen ist sie prall gefüllt."],
          g(el) {
            const s = bild(el, 340, 132, "Raupe wächst in ihrer festen Haut", `<g id="r"></g><g transform="translate(164 108) scale(1.5)">${RING.map(([u, v]) => `<circle cx="${u}" cy="${v}" r="17" fill="none" class="lt dick"/>`).join("")}</g>`);
            const z = zeile(el);
            regler(el, { name: "Fressen", min: 0, max: 10, wert: 2, text: (w) => (w < 5 ? "viel Platz" : w < 9 ? "wird eng" : "zu eng") }, (w) => { $(s, "#r").innerHTML = raupe(164, 108, 1.5, { r: 9 + w * 0.78, kopf: 17 }); z.innerHTML = w < 5 ? "Die Ringe außen sind die Haut. Innen ist noch <b>Platz</b>." : w < 9 ? "Die Raupe wird dicker, die Haut <b>bleibt gleich</b>." : "Jetzt geht <b>nichts mehr hinein</b>."; });
            zeile(el, "Stark übertrieben gezeichnet.");
          },
        },
        {
          h: "Also raus aus der alten Haut",
          t: ["Wer aus einer Rüstung herauswächst, braucht eine größere. Die Raupe macht sie sich selbst: Unter der alten Haut entsteht schon eine neue, noch weich und faltig.",
            "Dann reißt die alte auf, und die Raupe kriecht heraus. Solange die neue Haut weich ist, dehnt sie sich. Danach wird auch sie fest, und drinnen ist wieder Platz zum Fressen. Das nennt man <b>Häutung</b>. Meist passiert es vier- bis fünfmal."],
          g(el) {
            const nm = ["zu eng", "neue Haut", "aufgerissen", "draußen", "gedehnt"], tx = ["Die alte Haut ist <b>zu eng</b>.", "Darunter wächst eine <b>neue Haut</b>, noch weich und faltig.", "Die alte Haut <b>reißt vorne auf</b>.", "Die Raupe ist draußen, die leere Haut <b>bleibt liegen</b>.", "Die neue Haut dehnt sich und wird fest. Jetzt ist <b>wieder Platz</b>."];
            const s = bild(el, 340, 130, "Raupe kriecht aus ihrer alten Haut", `<g class="zu"></g><path class="lt dick" d="M-4 112H344"/><g id="r"></g>`);
            const z = zeile(el);
            regler(el, { name: "Häutung", min: 0, max: 4, wert: 0, text: (w) => nm[w] }, (w) => {
              const huelle = `<g transform="translate(84 108) scale(.9)">${RING.map(([u, v], i) => (w >= 2 && i === 6 ? "" : `<circle cx="${u}" cy="${v}" r="17" fill="none" class="${w >= 3 ? "ld" : "lt"} dick"/>`)).join("")}</g>`;
              const falten = w === 1 ? `<g transform="translate(84 108) scale(.9)">${RING.map(([u, v]) => `<path class="lp dick" d="M${u - 7} ${v - 9}L${u - 2} ${v - 3}L${u - 7} ${v + 3}L${u - 2} ${v + 9}"/>`).join("")}</g>` : "";
              $(s, "#r").innerHTML = (w >= 3 ? huelle : "") + raupe([84, 84, 122, 240, 222][w], 108, [0.9, 0.9, 0.9, 0.9, 1.12][w], { r: 15.5 }) + falten + (w < 3 ? huelle : "");
              z.innerHTML = tx[w];
            });
          },
        },
        {
          h: "Die letzte Häutung bringt etwas Neues",
          t: ["Irgendwann ist der Vorrat groß genug. Die Raupe hört auf zu fressen und sucht sich einen ruhigen Platz. Viele Tagfalter hängen sich kopfüber an einen Zweig.",
            "Dann reißt die Haut ein letztes Mal. Darunter kommt diesmal keine größere Raupe hervor, sondern die Puppe. Ab jetzt wird nichts mehr gefressen. Alles für den Umbau ist schon da, und deshalb musste die Raupe so viel fressen."],
          g(el) {
            const nm = ["satt", "hängt sich an", "Haut reißt", "Puppe"], tx = ["Sie ist ausgewachsen und <b>frisst nicht mehr</b>.", "Sie hält sich mit dem Hinterende fest, der <b>Kopf ist unten</b>.", "Die Haut reißt am Kopf auf und rutscht nach oben.", "Die alte Haut ist weg. Da hängt die <b>Puppe</b>."];
            const s = bild(el, 340, 196, "Raupe hängt sich an einen Zweig und wird zur Puppe", `<g class="zu"></g><path class="lt sehrfett" d="M-6 46H346"/><g id="r"></g>`);
            const z = zeile(el);
            regler(el, { name: "Ablauf", min: 0, max: 3, wert: 0, text: (w) => nm[w] }, (w) => {
              $(s, "#r").innerHTML = [raupe(170, 41, 0.75), raupe(157, 112, 0.8, { dreh: 90 }), puppe(170, 48, 0.82) + `<g transform="translate(170 48)">${[0, 1, 2].map((i) => `<circle cy="${10 + i * 13}" r="${14 + i * 6}" class="${i % 2 ? "fc" : "fa"} rand"/>`).reverse().join("")}</g>`, puppe(170, 48, 0.82)][w];
              z.innerHTML = tx[w];
            });
            zeile(el, "Vereinfacht. Manche Arten verpuppen sich am Boden, andere spinnen sich vorher ein.");
          },
        },
      ],
      merk: "Die Raupe frisst das Material für den späteren Falter. Weil ihre Haut nicht mitwächst, muss sie sich mehrmals häuten. Bei der letzten Häutung kommt die Puppe hervor.",
      frage: { f: "Auf der Wiese fliegt ein auffallend kleiner Schmetterling. Ist das ein Baby?", a: ["Ja, er muss sich erst noch häuten", "Nein, gewachsen wird nur als Raupe", "Ja, er wächst noch bis zum Herbst"], r: 1, w: "Die Jungen sind die Raupen. Wer fliegt, ist schon erwachsen und wird nicht mehr größer. Es gibt eben kleine und große Arten." },
    },
    {
      titel: "Was passiert in der Puppe?",
      schritte: [
        {
          h: "Dieselben Steine, ein neuer Plan",
          t: ["Die Raupe hat sich vollgefressen und hängt jetzt als Puppe da. So weit waren wir in Teil 1. Von außen sieht man kaum etwas. Innen wird heftig gearbeitet.",
            "Stell dir ein Auto aus Spielzeugsteinen vor, und du willst ein Flugzeug. Neue Steine bekommst du nicht. Also zerlegst du das Auto und baust mit denselben Steinen etwas anderes. Genau vor dieser Aufgabe steht die Puppe, denn fressen kann sie nicht."],
          g(el) {
            const A = [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [1, 4], [5, 4]], B = [[3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [0, 2], [1, 2], [2, 2], [4, 2], [5, 2], [6, 2], [2, 5], [4, 5]];
            const H = [[-0.6, 5], [0.5, 5], [1.6, 5], [2.7, 5], [3.8, 5], [4.9, 5], [6, 5], [0, 4], [1.2, 4], [2.3, 4], [3.5, 4], [4.6, 4], [1.8, 3], [3, 3]], W = [12, -9, 6, -14, 9, -5, 14, -11, 8, 17, -7, 12, -16, 10], K = 25;
            const s = bild(el, 340, 176, "Ein Auto aus Steinen wird zerlegt und zum Flugzeug gebaut", `<g id="g">${A.map((_, i) => `<rect x="-12.500" y="-12.500" width="25" height="25" rx="3" class="f${"abc"[i % 3]} rand"/>`).join("")}</g><text id="t" x="334" y="20" class="ende fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Umbau", min: 0, max: 100, schritt: 2, wert: 0, text: (w) => (w < 15 ? "Auto" : w < 40 ? "wird zerlegt" : w < 60 ? "Einzelteile" : w < 85 ? "wird gebaut" : "Flugzeug") }, (w) => {
              const a = Math.min(1, w / 45), b = Math.max(0, (w - 55) / 45);
              $$(s, "#g rect").forEach((q, i) => { const m = (k) => (A[i][k] + (H[i][k] - A[i][k]) * a) * (1 - b) + B[i][k] * b; setze(q, { rx: i > 11 && w < 40 ? 12.5 : 3, transform: `translate(${(95 + m(0) * K).toFixed(1)} ${(24 + m(1) * K).toFixed(1)}) rotate(${(W[i] * a * (1 - b)).toFixed(1)})` }); });
              $(s, "#t").textContent = w < 15 ? "wie die Raupe" : w > 85 ? "wie der Falter" : "";
              z.innerHTML = w < 15 ? "Ein Auto aus 14 Steinen." : w < 40 ? "Das Auto wird <b>zerlegt</b>." : w < 60 ? "Alles in Einzelteilen. <b>Kein Stein geht verloren.</b>" : w < 85 ? "Aus den Teilen wird <b>etwas Neues</b>." : "Ein Flugzeug aus <b>denselben 14 Steinen</b>.";
            });
          },
        },
        {
          h: "Zuerst wird die Raupe zerlegt",
          t: ["Vieles an der Raupe braucht der Falter nicht mehr, etwa die starken Kauwerkzeuge, die Stummelfüße und die Muskeln zum Kriechen. Das wird jetzt abgebaut.",
            "Dafür sorgen Säfte, ähnlich denen, die in deinem Bauch das Essen zerlegen. Die Puppe verdaut also einen großen Teil von sich selbst. Übrig bleibt ein dicker Brei. Der ist kein Abfall, sondern das Baumaterial: die losen Steine aus unserem Vergleich."],
          g(el) {
            const s = bild(el, 340, 204, "Aufgeschnittene Puppe, innen löst sich die Raupe auf", `<g class="zu"></g>${ast()}<g transform="translate(170 12) scale(1.14)"><path class="fd rand" d="${PUPPE}"/><g id="r" transform="translate(-13 88) scale(.72)"></g><g id="b">${INNEN.map(([x, y, r], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="f${"abc"[i % 3]} voll rand"/>`).join("")}</g></g>`);
            $(s, "#r").innerHTML = raupe(0, 0, 1, { dreh: 90 });
            const z = zeile(el);
            regler(el, { name: "Abbau", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "Anfang" : w < 10 ? "läuft" : "fertig") }, (w) => {
              setze($(s, "#r"), { opacity: (1 - w / 10).toFixed(2) }); $$(s, "#b circle").forEach((c, i) => setze(c, { opacity: i < w * 7 ? 1 : 0 }));
              z.innerHTML = w === 0 ? "Die Raupe steckt noch fast ganz in der Puppe, Kopf nach unten." : w < 10 ? "Stück für Stück wird sie <b>aufgelöst</b>." : "Ein großer Teil ist jetzt <b>Brei</b>, also loses Baumaterial.";
            });
            zeile(el, "Blick ins Innere, stark vereinfacht. Ein paar Teile bleiben heil, dazu gleich mehr.");
          },
        },
        {
          h: "Kleine Bautrupps haben gewartet",
          t: ["Brei allein baut nichts. Irgendwer muss wissen, was daraus werden soll. Das wissen kleine Gruppen von Zellen. Zellen sind die winzigen lebenden Teile, aus denen dein Körper genauso besteht. Viele davon entstehen schon im Ei und reisen in der Raupe mit.",
            "Jede Gruppe ist für einen Körperteil zuständig: eine für einen Flügel, eine für ein Auge, eine für ein Bein. Die Säfte lösen sie nicht auf. Diese Bautrupps heißen <b>Imaginalscheiben</b>."],
          g(el) {
            const o = [["Fühler", 12, 30, "Daraus werden die langen <b>Fühler</b>.", 62, 158], ["Augen", -12, 30, "Hier entstehen die großen <b>Augen</b>.", 280, 158], ["Flügel", 20, 80, "Das werden die <b>Flügel</b>. Sie bleiben vorerst klein und gefaltet.", 62, 84], ["Beine", -20, 80, "Daraus wachsen die langen, dünnen <b>Beine</b>.", 280, 84]];
            const ziel = [0, 0, 0, 0], ist = [0, 0, 0, 0], M = (i) => [170 - o[i][1] * 1.14, 190 - o[i][2] * 1.14];
            const s = bild(el, 340, 208, "Aufgeschnittene Puppe mit vier Zellgruppen zum Antippen", `<g class="zu"></g>${ast()}<g transform="translate(170 12) scale(1.14)"><path class="fd rand" d="${PUPPE}"/><g id="m"></g></g><g id="t" transform="translate(170 190) rotate(180) scale(1.04)"></g>${o.map((_, i) => { const [x, y] = M(i); return `<g class="k"><circle cx="${x}" cy="${y}" r="22" fill="transparent"/><circle cx="${x}" cy="${y}" r="12" class="fp rand"/>${[[-4, 3], [4, 3], [0, -4]].map(([u, v]) => `<circle cx="${x + u}" cy="${y + v}" r="3.600" class="fl voll"/>`).join("")}</g>`; }).join("")}<g id="n"></g>`);
            const z = zeile(el, "Vier runde Zellgruppen im Brei. <b>Tipp sie an.</b>");
            const mal = () => {
              const [a, b, c, d] = ist, voll = (a + b + c + d) / 4, teil = (v, x, y, i) => (v > 0.02 ? `<g transform="translate(${x} ${y}) scale(${v.toFixed(3)})">${i}</g>` : "");
              $(s, "#m").innerHTML = INNEN.map(([x, y, r], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="f${"abc"[i % 3]} voll rand" opacity="${i / 70 < 1 - voll ? 1 : 0}"/>`).join("");
              $(s, "#t").innerHTML = `${voll > 0.98 ? `<rect x="-8" y="26" width="16" height="106" rx="8" class="fl"/><circle cy="24" r="14" class="fl"/>` : ""}${teil(c, 0, 42, `<path class="fa rand" d="M-9 -2C-40 6 -40 50 -24 84C-10 74 -4 36 -9 -2ZM9 -2C40 6 40 50 24 84C10 74 4 36 9 -2Z"/><path class="lt" d="M-12 4C-28 26 -28 54 -24 76M12 4C28 26 28 54 24 76"/>`)}${teil(d, 0, 50, `<path class="lp fett" d="M-4 0L-12 34L-6 76M4 0L12 34L6 76"/><path class="lt" d="M-4 0L-12 34L-6 76M4 0L12 34L6 76"/>`)}${teil(b, 0, 24, `<circle cx="-11" r="9" class="fc rand"/><circle cx="11" r="9" class="fc rand"/><circle cx="-11" r="3" class="fl"/><circle cx="11" r="3" class="fl"/>`)}${teil(a, 0, 18, `<path class="lt dick" d="M-4 -4C-18 2 -26 22 -26 44M4 -4C18 2 26 22 26 44"/>`)}`;
              $$(s, ".k").forEach((g, i) => setze(g, { opacity: 1 - ist[i], "pointer-events": ziel[i] ? "none" : "auto" }));
              $(s, "#n").innerHTML = o.map(([n, , , , x, y], i) => (ist[i] > 0.6 ? T(x, y, n, "mitte fett") : "")).join("");
            };
            tippbar(s, ".k", (i) => { ziel[i] = 1; if (ruhig()) ist[i] = 1; mal(); z.innerHTML = `${o[i][3]}${ziel.every(Boolean) ? " Der Brei ist <b>verbaut</b>." : ""}`; });
            lauf(el, () => { if (ist.some((v, i) => Math.abs(ziel[i] - v) > 0.004)) { ist.forEach((v, i) => { ist[i] = ziel[i] - v < 0.006 ? ziel[i] : v + (ziel[i] - v) * 0.07; }); mal(); } });
            mal();
            zeile(el, "Vereinfacht. In Wirklichkeit gibt es für jeden Flügel und jedes Bein eine eigene Gruppe.");
          },
        },
        {
          h: "Aus fünfzig Zellen werden fünfzigtausend",
          t: ["Wie wird aus so einer kleinen Gruppe ein ganzer Flügel? Die Zellen teilen sich. Aus einer werden zwei, aus zwei werden vier. Das Material dafür holen sie sich aus dem Brei.",
            "Zahlen dazu kennt man von der Fruchtfliege, die sich ähnlich verwandelt. Dort beginnt ein Flügel mit rund 50 Zellen. Am Ende sind es mehr als 50.000. Das klingt nach unglaublich viel, dafür reichen aber schon zehn Verdopplungen."],
          g(el) {
            const r = wuerfel(5), form = rund(OBEN.map(([x, y]) => [x * 2.1, y * 2.1 + 130])), innen = (x, y) => { let d = false; for (let i = 0, j = OBEN.length - 1; i < OBEN.length; j = i++) { const [a, b] = OBEN[i], [c, e] = OBEN[j]; if (b > y !== e > y && x < ((c - a) * (y - b)) / (e - b) + a) d = !d; } return d; }, P = [];
            while (P.length < 360) { const x = 8 + r() * 76, y = -56 + r() * 58; if (innen(x, y)) P.push([x * 2.1, y * 2.1 + 130]); }
            const s = bild(el, 340, 156, "Ein Flügel wächst, weil sich seine Zellen teilen", `<path class="leer" transform="translate(4 0)" d="${form}"/><g id="f" class="duenn"></g><text id="n" x="334" y="82" class="gross ende"></text>${T(334, 102, "Zellen", "ende")}`);
            const z = zeile(el);
            regler(el, { name: "Verdopplungen", min: 0, max: 10, wert: 3 }, (w) => {
              const g = 0.14 + 0.86 * (w / 10) ** 1.3, n = Math.round(10 * 1.43 ** w);
              $(s, "#f").innerHTML = `<g transform="translate(${(4 + 12 * (1 - g)).toFixed(1)} ${(118 * (1 - g)).toFixed(1)}) scale(${g.toFixed(3)})"><path class="fa" d="${form}"/>${P.slice(0, n).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3.4 / g ** 0.55).toFixed(1)}" class="fc rand"/>`).join("")}</g>`;
              $(s, "#n").textContent = zahl(50 * 2 ** w);
              z.innerHTML = w === 0 ? "Am Anfang ist es nur ein <b>winziger Fleck</b>." : w < 10 ? "Jedes Mal werden es <b>doppelt so viele</b>." : "Zehnmal verdoppelt, und der <b>Flügel ist fertig</b>.";
            });
            zeile(el, "Eigene Rechnung: 50 mal 2, zehnmal hintereinander. Gezeichnet sind viel weniger Zellen.");
          },
        },
        {
          h: "Nicht alles wird zu Brei",
          t: ["Oft hört man, in der Puppe sei nur Suppe. Das stimmt nicht ganz. Forschende haben lebende Puppen über Tage hinweg mit Röntgenstrahlen durchleuchtet. Die Röhrchen, durch die das Tier atmet, waren schon nach zwölf Stunden zu sehen. Auch der Darm blieb und wurde nur umgeformt.",
            "Teile der Nerven überstehen den Umbau bei manchen Arten ebenfalls. Hier hinkt also unser Vergleich: Das Auto wird nie ganz zerlegt. Ein paar wichtige Stücke bleiben stehen."],
          g(el) {
            const teile = [`<path class="lb fett" d="M0 20V140M0 44L-20 58M0 44L20 58M0 66L-30 82M0 66L30 82M0 90L-32 108M0 90L32 108M0 114L-24 134M0 114L24 134"/>`, `<path class="fa rand" d="M-7 24C-4 50 -18 66 -15 88C-13 104 -6 108 -4 140H4C6 108 13 104 15 88C18 66 4 50 7 24Z"/>`, `<path class="lt fett" d="M0 30V132"/>${[46, 64, 82, 100].map((y) => `<circle cy="${y}" r="5" class="fc rand voll"/>`).join("")}<circle cx="-8" cy="136" r="10" class="fc rand"/><circle cx="8" cy="136" r="10" class="fc rand"/>`];
            const s = bild(el, 340, 204, "Aufgeschnittene Puppe mit Teilen, die erhalten bleiben", `<g class="zu"></g>${ast()}<g transform="translate(170 12) scale(1.14)"><path class="fd rand" d="${PUPPE}"/>${INNEN.map(([x, y, r]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="fp voll rand" opacity=".45"/>`).join("")}<g id="g"></g></g>`);
            const z = zeile(el);
            wahl(el, ["Atmung", "Darm", "Nerven"], (i) => { $(s, "#g").innerHTML = teile[i]; z.innerHTML = ["Feine Röhrchen bringen <b>Luft</b> in den Körper. Sie bleiben und werden ausgebaut.", "Der <b>Darm</b> bleibt auch. Er wird umgeformt, denn Nektar verdaut man anders als Blätter.", "Teile der <b>Nerven</b> bleiben bei manchen Arten fast unverändert."][i]; });
            zeile(el, "Schematisch. Der Kopf ist unten.");
          },
        },
      ],
      merk: "In der Puppe wird ein großer Teil der Raupe zu Brei. Kleine Zellgruppen, die schon in der Raupe dabei waren, bauen daraus Flügel, Augen und Beine. Einiges bleibt auch stehen.",
      frage: { f: "Ein Gedankenversuch: Einer Raupe fehlen die kleinen Zellgruppen für die Flügel. Was kommt später aus der Puppe?", a: ["Ein ganz normaler Falter", "Noch einmal eine Raupe", "Ein Falter ohne Flügel"], r: 2, w: "Baumaterial wäre genug da. Aber ohne den passenden Bautrupp macht niemand Flügel daraus. Die anderen Gruppen arbeiten trotzdem weiter." },
    },
    {
      titel: "Wie wird daraus ein Flieger?",
      schritte: [
        {
          h: "Die Flügel sind da, aber zusammengelegt",
          t: ["In Teil 2 ist in der Puppe ein Falter entstanden. Nur ist es dort eng. Große, glatte Flügel hätten keinen Platz. Sie liegen eng gefaltet am Körper, so wie ein Zelt im Sackerl.",
            "Nach ein paar Wochen reißt die Hülle auf, bei manchen Arten erst nach dem Winter. Der Falter klettert heraus und hält sich fest, sodass die Flügel frei hängen. Sie sind klein, weich und zerknittert. Fliegen kann er damit nicht."],
          g(el) {
            const nm = ["Puppe", "Riss", "halb heraußen", "geschlüpft"], tx = ["Noch ist alles <b>eng verpackt</b>.", "Unten beim Kopf <b>reißt die Hülle</b> auf.", "Kopf voran schiebt sich der Falter heraus.", "Er hält sich an der leeren Hülle fest. Die Flügel sind noch <b>zerknittert</b>."];
            const riss = `<path class="fl" d="M0 96L-7 112L5 124L-6 138L3 154H-3L-12 138L-3 124L-14 112Z" transform="translate(4 0)"/>`, leerH = "M0 0C6 14 24 28 34 58C42 82 43 100 40 116L26 106L14 120L0 108L-14 120L-26 106L-40 116C-43 100 -42 82 -34 58C-24 28 -6 14 0 0Z";
            const huelle = (g) => `<g transform="translate(170 12) scale(${g})"><path class="fb rand" d="${leerH}"/><path class="lt" d="M-33 58Q0 72 33 58M-40 82Q0 96 40 82"/></g>`;
            const s = bild(el, 340, 214, "Falter schlüpft aus der Puppe", `<g class="zu"></g>${ast()}<g id="r"></g>`);
            const z = zeile(el);
            regler(el, { name: "Schlüpfen", min: 0, max: 3, wert: 0, text: (w) => nm[w] }, (w) => { $(s, "#r").innerHTML = [puppe(170, 12, 1), puppe(170, 12, 1, `<path class="lt" d="M-33 58Q0 72 33 58M-40 82Q0 96 40 82"/>${riss}`), falter(170, 138, 1, 1, "lt", 180) + huelle(1), huelle(0.9) + falter(170, 136, 1.25, 1)][w]; z.innerHTML = tx[w]; });
          },
        },
        {
          h: "Der Falter pumpt seine Flügel auf",
          t: ["Ein Zelt spannst du mit Stangen auf. Der Falter macht es mit Druck. Durch seine Flügel ziehen sich feine Röhrchen, die <b>Adern</b>. In die presst er Flüssigkeit aus seinem Körper.",
            "Die Röhrchen werden prall und strecken sich, so wie ein Gartenschlauch, wenn du das Wasser aufdrehst. Dabei ziehen sie die dünne Flügelhaut glatt. Die Flügel wachsen also nicht, sie falten sich nur auf. Pump mit."],
          g(el) {
            let n = 0, ist = 1; const N = 4;
            const s = bild(el, 340, 206, "Falter entfaltet beim Pumpen die Flügel", `<g id="f"></g>`);
            const z = zeile(el), tx = ["Die Flügel sind noch <b>zerknittert</b>.", "Die Flüssigkeit schießt in die <b>Adern</b>.", "Die Adern strecken sich, die Falten werden weniger.", "Fast glatt.", "<b>Ganz entfaltet.</b> Aber noch weich und feucht."];
            const mal = () => { $(s, "#f").innerHTML = falter(170, 112, 1.5, ist, n ? "lb dick" : "lt"); };
            lauf(el, () => { const soll = 1 - n / N; if (Math.abs(ist - soll) > 0.002) { ist += (soll - ist) * 0.1; if (Math.abs(ist - soll) <= 0.004) ist = soll; mal(); } });
            const k = knopf(el, "Pumpen", () => { n = n >= N ? 0 : n + 1; if (ruhig()) ist = 1 - n / N; k.textContent = n === N ? "Noch einmal" : "Pumpen"; z.innerHTML = tx[n]; mal(); });
            z.innerHTML = tx[0]; mal();
            zeile(el, "Die dicken Linien in den Flügeln sind die gefüllten Adern.");
          },
        },
        {
          h: "Erst trocken und steif trägt der Flügel",
          t: ["Warum fliegt er nicht gleich los? Probier einmal, mit einem nassen Blatt Papier zu wedeln. Es knickt weg und schiebt kaum Luft. Zum Fliegen muss ein Flügel aber Luft nach unten drücken. Das geht nur, wenn er steif ist.",
            "Darum zieht der Falter die Flüssigkeit wieder in den Körper zurück und wartet. Die Flügel trocknen und werden fest. Die Adern sind jetzt die Zeltstangen. Oft dauert das einige Stunden."],
          g(el) {
            const s = bild(el, 340, 190, "Falter von vorne, er schlägt mit weichen oder festen Flügeln", `<path class="lt dick" d="M10 178H330"/><path class="lb dick" d="M170 178V160M170 170Q158 166 156 156M170 172Q182 168 184 158"/><g id="f"><path id="l" class="fa rand"/><path id="r" class="fa rand"/><ellipse rx="9" ry="15" class="fl"/><circle cy="-17" r="9" class="fl"/><path class="lt dick" d="M-3 -24C-6 -34 -12 -38 -17 -39M3 -24C6 -34 12 -38 17 -39"/></g><g id="p"></g>`);
            const z = zeile(el);
            let w = 0, h = 0;
            const mal = (t) => {
              const f = w / 4, schlag = Math.sin(t * (4 + 5 * f)), auf = (14 + 34 * f) * schlag, knick = 46 * (1 - f) ** 1.2;
              h += ((w === 4 ? 1 : 0) - h) * 0.05; if (ruhig()) h = w === 4 ? 1 : 0;
              const fl = (k) => `M${6 * k} -6Q${52 * k} ${(-20 - auf * 0.7).toFixed(1)} ${(110 - 26 * (1 - f)) * k} ${(-14 - auf + knick).toFixed(1)}Q${62 * k} ${(4 - auf * 0.5 + knick * 0.25).toFixed(1)} ${6 * k} 6Z`;
              setze($(s, "#l"), { d: fl(-1) }); setze($(s, "#r"), { d: fl(1) });
              setze($(s, "#f"), { transform: `translate(170 ${(144 - 58 * h - 5 * h * schlag).toFixed(1)})` });
              $(s, "#p").innerHTML = h > 0.6 ? [-1, 1].map((k) => `<path class="lc fett" d="M${170 + k * 70} 126V156M${170 + k * 70 - 8} 148L${170 + k * 70} 157L${170 + k * 70 + 8} 148"/>`).join("") + T(170, 140, "Luft", "mitte fett") : "";
            };
            lauf(el, mal);
            regler(el, { name: "Wartezeit", min: 0, max: 4, wert: 0, text: (x) => ["gerade aufgepumpt", "feucht", "fast trocken", "gleich fertig", "trocken und fest"][x] }, (x) => { w = x; if (ruhig()) mal(0.3); z.innerHTML = x === 0 ? "Die Flügel sind weich und <b>knicken weg</b>." : x < 4 ? "Schon steifer, aber zum Abheben <b>reicht es noch nicht</b>." : "Jetzt drücken sie Luft nach unten, und der Falter <b>hebt ab</b>."; });
            zeile(el, "Schematisch, von vorne gesehen.");
          },
        },
        {
          h: "Der Staub am Finger sind Schuppen",
          t: ["Vielleicht hast du schon einmal einen Falter berührt und hattest dann bunten Staub am Finger. Das ist kein Schmutz. Es sind winzige <b>Schuppen</b>, jede nur rund einen Zehntelmillimeter lang.",
            "Sie liegen auf dem Flügel wie Dachziegel, eine Reihe über der anderen. Die Flügelhaut darunter hat kaum Farbe. Das Muster entsteht erst durch die Schuppen, wie ein Mosaik aus vielen kleinen Steinen. Geh näher heran."],
          g(el) {
            const ziegel = Array.from({ length: 7 }, (_, q) => Array.from({ length: 13 }, (_, i) => { const x = i * 29 - (q % 2) * 14.5 - 4, y = 176 - q * 30, d = Math.hypot(x + 14 - 170, (y + 18 - 100) * 1.15); return `<path class="${d < 74 ? "fp" : "fa"} rand" d="M${x} ${y + 50}V${y + 10}Q${x + 4} ${y - 2} ${x + 9} ${y + 3}Q${x + 14.5} ${y - 7} ${x + 20} ${y + 3}Q${x + 25} ${y - 2} ${x + 29} ${y + 10}V${y + 50}Z"/>`; }).join("")).reverse().join("");
            const s = bild(el, 340, 200, "Vom ganzen Falter bis zu den einzelnen Schuppen", `<g class="zu"></g><g id="f"></g><g id="z">${ziegel}</g>`);
            const z = zeile(el);
            regler(el, { name: "Näher heran", min: 0, max: 100, schritt: 2, wert: 0, text: (w) => (w < 30 ? "freies Auge" : w < 70 ? "nah" : "Lupe") }, (w) => {
              const q = w / 100, g = 1.4 * 7 ** q, hin = Math.min(1, q * 1.8);
              $(s, "#f").innerHTML = falter(170 - 66 * g * hin, 104 - 4 * hin + 40 * g * hin, g); setze($(s, "#z"), { opacity: Math.max(0, Math.min(1, (w - 60) / 25)).toFixed(2) });
              z.innerHTML = w < 30 ? "Mit freiem Auge wirkt der Flügel <b>glatt</b>." : w < 70 ? "Wir zielen auf den runden Fleck oben am Flügel." : "Der Fleck besteht aus lauter <b>einzelnen Schuppen</b>.";
            });
            zeile(el, "Schematisch. In Wirklichkeit sind es viel mehr und viel kleinere Schuppen.");
          },
        },
        {
          h: "Lose Schuppen können Leben retten",
          t: ["Warum kleben die Schuppen nicht fest? Weil es dem Falter hilft. Fliegt er in ein Spinnennetz, bleiben die Schuppen am Faden hängen, nicht der Flügel. So zappelt er sich meist frei und lässt nur etwas Staub zurück.",
            "Damit ist der Flieger fertig: Flügel auspacken, aufpumpen, trocknen lassen, und obendrauf ein Kleid aus Schuppen. Jetzt sucht er sich einen Partner. Bald kleben irgendwo neue Eier auf einem Blatt, und alles beginnt von vorne."],
          g(el) {
            const C = [124, 100], R = [24, 48, 72, 96], W = Array.from({ length: 10 }, (_, i) => (i * TAU) / 10 + 0.15), P = (r, a) => `${(C[0] + r * Math.cos(a)).toFixed(1)} ${(C[1] + r * Math.sin(a)).toFixed(1)}`, rn = wuerfel(8);
            const staub = Array.from({ length: 26 }, (_, i) => { const a = rn() * TAU, r = R[i % 3]; return `<circle cx="${(C[0] + r * Math.cos(a)).toFixed(1)}" cy="${(C[1] + r * Math.sin(a)).toFixed(1)}" r="3.600" class="${i % 2 ? "fa" : "fc"} rand voll"/>`; });
            const s = bild(el, 340, 202, "Falter in einem Spinnennetz", `<g class="zu"></g>${W.map((a) => `<path class="lt" d="M${P(0, a)}L${P(128, a)}"/>`).join("")}${R.map((r) => `<path class="lt" d="M${W.map((a) => P(r, a)).join("L")}Z"/>`).join("")}<g id="s"></g><g id="f"></g>`);
            const z = zeile(el);
            let lose = 1, w = 0, weg = 0;
            const mal = (t) => { const ziel = lose ? w / 10 : 0; weg = ruhig() ? ziel : weg + (ziel - weg) * 0.12; const zap = w && weg < 0.9 ? 5 * Math.sin(t * 22) * (w / 10) : 0; $(s, "#f").innerHTML = falter(C[0] + 130 * weg, C[1] - 12 * weg, 0.82, 0, "lt", (zap + 14 * weg).toFixed(1)); };
            const sag = () => { $(s, "#s").innerHTML = lose ? staub.slice(0, Math.round(w * 2.6)).join("") : ""; z.innerHTML = w === 0 ? "Der Falter klebt im Netz. Lass ihn <b>zappeln</b>." : !lose ? "Säßen die Schuppen fest, käme er <b>nicht los</b>." : w < 10 ? "Die Schuppen lösen sich und <b>bleiben am Faden kleben</b>." : "Er ist <b>frei</b>. Am Netz bleibt nur bunter Staub."; if (ruhig()) mal(0); };
            lauf(el, mal);
            regler(el, { name: "Zappeln", min: 0, max: 10, wert: 0, text: (x) => (x === 0 ? "gar nicht" : x < 10 ? "fest" : "sehr fest") }, (x) => { w = x; sag(); });
            wahl(el, ["Schuppen lose", "Schuppen fest"], (i) => { lose = !i; sag(); });
            zeile(el, "Feste Schuppen sind ein Gedankenversuch. Manchmal gewinnt trotzdem die Spinne.");
          },
        },
      ],
      paare: [["Raupe", "Frisst und sammelt das Baumaterial"], ["Imaginalscheibe", "Zellgruppe, aus der ein Körperteil wird"], ["Adern", "Röhrchen, die den Flügel aufspannen"], ["Schuppen", "Winzige Ziegel, die den Flügel färben"]],
      merk: "Der Falter schlüpft mit zusammengelegten Flügeln. Er pumpt Flüssigkeit in die Adern, bis sie glatt sind. Erst wenn sie trocken und steif sind, tragen sie ihn.",
      frage: { f: "Ein frisch geschlüpfter Falter steckt in einer engen Schachtel. Er kann die Flügel nicht ausbreiten, während sie trocknen. Was droht ihm?", a: ["Die Flügel werden zerknittert fest", "Die Flügel wachsen erst viel später", "Die Flügel werden wieder zu Brei"], r: 0, w: "Aufspannen geht nur, solange die Flügel weich sind. Sind sie einmal fest, bleiben sie, wie sie sind. Wie ein Zelt, das im Sackerl steif wird." },
    },
  ],
  quellen: [
    ["Journey North: Gewicht der Monarchraupe", "https://journeynorth.org/jnorth/tm/monarch/LarvaGrowthMass.html"],
    ["Stiftung Natur und Umwelt Rheinland-Pfalz: Alter Falter (Häutung, Puppe, Flügel, Schuppen)", "https://snu.rlp.de/fileadmin/snu/4_Mediathek/PDF/Broschueren/Handreichung_Entdeckeheft_AlterFalter_final.pdf"],
    ["Scientific American: How Does a Caterpillar Turn into a Butterfly?", "https://www.scientificamerican.com/article/caterpillar-butterfly-metamorphosis-explainer/"],
    ["Lowe u. a. 2013: Blick in die lebende Puppe (Röntgenbilder)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3673169"],
    ["Florida Museum: A monarch metamorphosis", "https://www.floridamuseum.ufl.edu/science/a-monarch-metamorphosis/"],
    ["Baby mit sieben Tonnen, zehn Verdopplungen: eigene Rechnung", ""],
  ],
};
