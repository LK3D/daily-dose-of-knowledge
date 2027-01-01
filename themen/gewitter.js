import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, wuerfel, grenze, ruhig, zahl, pfeil, T } from "../grafik.js";

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Wolke aus Kreisen mit gemeinsamem Umriss
const wolke = (k, f = "fd") => k.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="${f} rand"/>`).join("") + k.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 0.6}" class="${f}"/>`).join("");
const blitz = (x1, y1, x2, y2, s = 5) => { const r = wuerfel(s), n = 6; return `M${x1} ${y1}` + Array.from({ length: n }, (_, i) => { const p = (i + 1) / n; return `L${(x1 + (x2 - x1) * p + (i < n - 1 ? (r() - 0.5) * 26 : 0)).toFixed(1)} ${(y1 + (y2 - y1) * p).toFixed(1)}`; }).join(""); };
const strahl = (d) => `<path class="lt" style="stroke-width:10" d="${d}"/><path class="lc" style="stroke-width:6" d="${d}"/>`;
const haus = (x, y, b = 1) => `<g transform="translate(${x} ${y}) scale(${b})"><rect x="-17" y="-24" width="34" height="24" class="fp rand"/><path class="fa rand" d="M-23 -24L0 -44L23 -24Z"/><rect x="-5" y="-15" width="10" height="15" class="fl"/></g>`;
// Der Ballon steht für einen Klumpen warme Luft, y ist seine Mitte
const ballon = (x, y, r, innen = "") => `<g transform="translate(${x} ${y})"><path class="fa rand" d="M${-r * 0.35} ${r * 1.25}L${-r * 0.94} ${r * 0.35}A${r} ${r} 0 1 1 ${r * 0.94} ${r * 0.35}L${r * 0.35} ${r * 1.25}Z"/>${innen}</g>`;
const tropfen = (x, y, g = 1) => `<path transform="translate(${x} ${y}) scale(${g})" class="fb rand voll" d="M0 -8Q6 0 6 3A6 6 0 0 1 -6 3Q-6 0 0 -8Z"/>`;
// Zwölf feste Plätze im Ballon mit Halbmesser 1
const PLATZ = [[-0.5, -0.5], [0.05, -0.7], [0.55, -0.45], [-0.7, 0], [-0.2, -0.2], [0.3, -0.05], [0.72, 0.05], [-0.4, 0.35], [0.05, 0.35], [0.5, 0.45], [-0.12, 0.8], [0.2, 0.9]];
const plus = (x, y) => `<g transform="translate(${x} ${y})"><circle r="8" class="fp rand voll"/><path class="lt dick" d="M-4 0H4M0 -4V4"/></g>`;
const minus = (x, y) => `<g transform="translate(${x} ${y})"><circle r="8" class="fl rand voll"/><path class="lp dick" d="M-4 0H4"/></g>`;
const kristall = (x, y, r, innen = "") => `<g transform="translate(${x} ${y})"><path class="fp rand" d="M0 ${-r}L${r * 0.87} ${-r / 2}V${r / 2}L0 ${r}L${-r * 0.87} ${r / 2}V${-r / 2}Z"/>${innen}</g>`;
const graupel = (x, y, r, innen = "") => `<g transform="translate(${x} ${y})"><circle r="${r}" class="fb rand"/>${innen}</g>`;
const P = '<path class="lt dick" d="M-5 0H5M0 -5V5"/>', M = '<path class="lt dick" d="M-5 0H5"/>';
const GROSS = [[50, 130, 40], [44, 84, 36], [70, 48, 34], [118, 36, 32], [170, 32, 30], [222, 36, 32], [270, 48, 34], [296, 84, 36], [290, 130, 40], [240, 146, 34], [190, 150, 34], [140, 150, 34], [94, 146, 34], [110, 92, 56], [170, 92, 60], [230, 92, 56]];

export const karte = {
  id: "gewitter", kat: "weltall", titel: "Wie entsteht ein Gewitter?", kurz: "Gewitter",
  deckel: `${wolke([[56, 86, 32], [92, 60, 38], [134, 72, 34], [156, 94, 26], [104, 92, 30], [40, 98, 22]], "fnacht")}<path class="fc rand" d="M108 100L74 146H98L84 188L134 132H108L126 100Z"/>`,
};

export default {
  einstieg: "An einem schwülen Sommertag wächst eine Wolke höher als der höchste Berg der Welt. Dann blitzt es, dann kracht es. Was passiert da oben, und was solltest du unten tun?",
  schaetz: { f: "Wie heiß wird die Luft in einem Blitz?", min: 0, max: 60000, schritt: 1000, r: 30000, e: "Grad", w: "Rund 30.000 Grad. Das ist etwa fünfmal so heiß wie die Oberfläche der Sonne. Was die Hitze mit dem Donner zu tun hat, erfährst du in Teil 3." },
  teile: [
    {
      titel: "Warum wächst so eine Wolke?",
      schritte: [
        {
          h: "Warme Luft steigt auf",
          t: ["Ein Heißluftballon fliegt, weil die Luft in ihm wärmer ist als die Luft rundherum. Warme Luft dehnt sich aus. Ein Teil passt nicht mehr hinein, und der Rest wiegt weniger. Darum steigt der Ballon.",
            "An einem Sommertag geht das auch ohne Ballon. Die Sonne heizt den Boden, und der Boden heizt die Luft darüber. Ein großer Klumpen warme Luft löst sich und steigt. Stell ihn dir als unsichtbaren Ballon vor."],
          g(el) {
            const s = bild(el, 340, 210, "Ein Heißluftballon hebt ab, wenn die Luft darin warm wird", `<path class="lt dick" d="M10 200H330"/><g id="b"></g>`);
            const z = zeile(el);
            regler(el, { name: "Luft im Ballon", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "wie draußen" : w < 6 ? "wärmer" : "viel wärmer") }, (w) => {
              const n = 12 - Math.round(w * 0.5), y = 122 - Math.max(0, w - 5) * 11, r = 50;
              const raus = PLATZ.slice(n).map((_, i) => `<circle cx="${170 + (i % 2 ? 1 : -1) * (54 + i * 14)}" cy="${y + 62 - (i % 3) * 12}" r="5" class="fp rand voll"/>`).join(""), drin = PLATZ.filter((_, i) => (i * 5) % 12 < n);
              $(s, "#b").innerHTML = `${raus}<path class="lt" d="M${170 - 17} ${y + 62}L160 ${y + 64}M${170 + 17} ${y + 62}L180 ${y + 64}"/><rect x="158" y="${y + 62}" width="24" height="15" rx="2" class="fc rand"/>${ballon(170, y, r, drin.map(([a, b]) => `<circle cx="${a * 42}" cy="${b * 42}" r="5" class="fp rand voll"/>`).join(""))}`;
              z.innerHTML = w === 0 ? "Innen und außen gleich warm: Er <b>bleibt am Boden</b>." : w < 6 ? "Luft dehnt sich aus, ein Teil muss hinaus. Der Ballon wird <b>leichter</b>." : "Jetzt ist er leicht genug: <b>Er steigt</b>.";
            });
            zeile(el, "Die Punkte stehen für die Luft, die am Anfang im Ballon ist.");
          },
        },
        {
          h: "Beim Steigen wird sie kälter",
          t: ["Weiter oben drückt weniger Luft von außen auf unseren Ballon. Darum wird er größer. Und wenn Luft sich so ausdehnt, kühlt sie ab. Das spürst du an einem Fahrradreifen: Die Luft, die herauszischt, ist kühl.",
            "Irgendwann ist unser Ballon nur noch so warm wie die Luft rundherum. Dann steigt er nicht weiter. Bei trockener Luft ist deshalb oft bald Schluss. Für ein Gewitter fehlt noch etwas: ein Brenner."],
          g(el) {
            const s = bild(el, 340, 226, "Ein Klumpen warme Luft steigt, wird größer und kälter", `<path class="lt dick" d="M10 214H330"/>${[0, 500, 1000, 1500].map((h) => `<path class="ld" d="M58 ${212 - h * 0.075}H68"/>${T(54, (h ? 216 : 208) - h * 0.075, h ? `${zahl(h)} m` : "Boden", "klein ende")}`).join("")}<path class="ld" d="M68 212V80"/><g id="b"></g>`);
            const z = zeile(el);
            regler(el, { name: "Höhe", min: 0, max: 1400, schritt: 100, wert: 500, text: (w) => `${zahl(w)} m` }, (w) => {
              const r = 27 + w * 0.0095, y = 212 - w * 0.075 - r * 1.25, innen = Math.round(30 - w / 100), aus = Math.round(25 - w * 0.0065);
              $(s, "#b").innerHTML = `${ballon(150, y, r, T(0, 6, `${innen}°`, "mitte mittel fett aufa"))}${T(222, y - 4, "rundherum", "klein")}${T(222, y + 15, `${aus}°`, "mittel fett")}`;
              z.innerHTML = innen > aus ? `Der Ballon ist um <b>${innen - aus} Grad wärmer</b> als die Luft rundherum. Er steigt.` : "Innen und außen <b>gleich warm</b>. Hier bleibt er stehen.";
            });
            zeile(el, "Rechenbeispiel. Trockene Luft verliert beim Steigen etwa ein Grad je 100 Meter.");
          },
        },
        {
          h: "Unsichtbares Wasser wird zur Wolke",
          t: ["In der Luft steckt Wasser, das du nicht siehst. Es ist ein Gas und heißt <b>Wasserdampf</b>. An schwülen Tagen ist besonders viel davon da.",
            "Kühlt Luft ab, kann nicht mehr so viel Wasser als Dampf in ihr bleiben. Der Rest wird zu Tröpfchen. Du kennst das von der kalten Flasche, die im Sommer außen nass wird. Steigt unser Ballon hoch genug, passiert es in ihm drin. Die vielen Tröpfchen sind die Wolke."],
          g(el) {
            const s = bild(el, 340, 226, "Im steigenden Ballon werden aus Wasserdampf Tropfen", `<path class="lt dick" d="M10 218H330"/><path class="ld dick punktiert" d="M16 104H324"/>${T(324, 96, "ab hier Tropfen", "klein ende")}<g id="w"></g><g id="b"></g>`);
            const z = zeile(el);
            regler(el, { name: "Höhe", min: 0, max: 10, wert: 2, text: (w) => (w === 0 ? "am Boden" : w < 6 ? "tief" : "hoch") }, (w) => {
              const y = 158 - w * 9.4, r = 38 + w * 0.9, n = w < 6 ? 0 : (w - 5) * 2;
              $(s, "#w").innerHTML = n ? `<g opacity="${(n / 10).toFixed(1)}">${wolke([[64, y + 22, 24], [82, y - 12, 26], [112, y - 36, 26], [150, y - 34, 25], [178, y - 8, 27], [194, y + 24, 22], [130, y + 26, 40]])}</g>` : "";
              $(s, "#b").innerHTML = ballon(130, y.toFixed(1), r, PLATZ.map(([a, b], i) => { const q = (i * 5) % 12 < n; return q ? tropfen(a * r * 0.86, b * r * 0.86, 0.95) : `<circle cx="${a * r * 0.86}" cy="${b * r * 0.86}" r="2.4" class="fp"/>`; }).join(""));
              z.innerHTML = n === 0 ? "Lauter <b>Wasserdampf</b>, hier als kleine Punkte. In echt siehst du ihn nicht." : n < 10 ? "Es ist kalt genug: Aus Dampf werden <b>Tröpfchen</b>." : "Viele Tröpfchen zusammen: Das ist eine <b>Wolke</b>.";
            });
          },
        },
        {
          h: "Jeder Tropfen heizt nach",
          t: ["Wasser verdampfen kostet Wärme. Darum frierst du, wenn du nass aus dem See kommst. Wird der Dampf wieder zu Tropfen, kommt diese Wärme zurück.",
            "Das ist der Brenner, der uns gefehlt hat. Jeder neue Tropfen heizt unseren Ballon ein bisschen nach. Er bleibt wärmer als die Luft rundherum und steigt weiter. Weil er steigt, entstehen neue Tropfen. So treibt sich die Wolke selbst an."],
          g(el) {
            const s = bild(el, 340, 236, "Je feuchter die Luft, desto höher steigt sie", `<path class="lt dick" d="M10 228H330"/><g id="w"></g><g id="b"></g>`);
            const z = zeile(el), Z = [[164, 0], [116, 1], [56, 3]]; let i = 0, y = 190, letzt = null;
            const mal = () => {
              const [, f] = Z[i], k = []; for (let v = 138, j = 0; v > y - 6; v -= 18, j++) k.push([122 - (j % 2) * 6, v, 23], [170, v - 6, 36], [218 + (j % 2) * 6, v, 23]);
              $(s, "#w").innerHTML = f && y < 142 ? wolke(k) : "";
              $(s, "#b").innerHTML = `${y < 142 && f ? [-1, 0, 1].slice(f === 1 ? 1 : 0, f === 1 ? 2 : 3).map((j) => `<path transform="translate(${170 + j * 13} ${y + 62}) scale(1.15)" class="fc rand" d="M0 0Q-11 -7 0 -25Q11 -7 0 0Z"/>`).join("") : ""}${ballon(170, y.toFixed(1), 27, f && y < 142 ? tropfen(-10, -6) + tropfen(10, -8) + tropfen(0, 10) : "")}`;
            };
            lauf(el, () => { const d = Z[i][0] - y; if (Math.abs(d) < 0.4 && letzt === i) return; y += grenze(d * 0.06, -1.6, 1.6); if (Math.abs(d) < 0.4) letzt = i; mal(); });
            wahl(el, ["trocken", "feucht", "schwül"], (w) => { i = w; letzt = null; y = ruhig() ? Z[i][0] : 190; mal(); z.innerHTML = ["Kaum Tropfen, <b>kein Brenner</b>. Der Ballon bleibt bald stehen.", "Einige Tropfen heizen nach. Es reicht für eine <b>kleine Wolke</b>.", "Sehr viel Dampf, <b>viel Wärme</b>. Die Wolke schießt in die Höhe."][w]; });
            zeile(el, "Die Flammen stehen für die Wärme, die beim Entstehen der Tropfen frei wird. Brennen tut in der Wolke nichts.");
          },
        },
        {
          h: "Oben stößt sie an einen Deckel",
          t: ["So wächst aus einer kleinen Wolke ein riesiger Turm. Bei uns wird er zwölf Kilometer hoch und mehr. Der höchste Berg der Welt hat nicht einmal neun.",
            "Irgendwo dort oben wird die Luft rundherum nicht mehr kälter. Unser Ballon ist dann nicht mehr wärmer als sie, und der Aufstieg endet. Die Wolke kann nur noch zur Seite und wird oben breit. Das ist die fertige <b>Gewitterwolke</b>."],
          g(el) {
            const km = 15, b = 212;
            const s = bild(el, 340, 226, "Eine Wolke wächst neben dem höchsten Berg der Welt", `<path class="ld" d="M44 ${b - 13 * km}V${b}"/>${[0, 3, 6, 9, 12].map((k) => `<path class="ld" d="M40 ${b - k * km}H48"/>${T(36, b - k * km + 4, k ? `${k} km` : "0", "klein ende")}`).join("")}
              <path class="ld dick punktiert" d="M52 ${b - 12.9 * km}H336"/>${T(336, b - 12.9 * km + 14, "Deckel", "klein ende")}<path class="fp rand" d="M232 ${b}L262 ${b - 74}L274 ${b - 66}L298 ${b - 8.85 * km}L316 ${b - 88}L324 ${b - 92}L338 ${b - 40}V${b}Z"/><path class="lt" d="M284 ${b - 104}L295 ${b - 110}L302 ${b - 100}L310 ${b - 108}"/><g id="w"></g><path class="lt dick" d="M48 ${b}H338"/>`);
            const z = zeile(el);
            regler(el, { name: "Wolke reicht bis", min: 3, max: 13, wert: 4, text: (w) => `${w} km` }, (w) => {
              const o = b - w * km, k = [], r = wuerfel(7), m = Math.min(w, 12.9), oo = b - m * km;
              for (let y = b - 2 * km, i = 0; y >= o + 14; y -= 13, i++) { const n = i < 2 ? 4 : 3; for (let j = 0; j < n; j++) k.push([146 + (j - (n - 1) / 2) * 27 + (r() - 0.5) * 12, y, (i ? 17 : 13) + r() * (i ? 6 : 3)]); }
              k.push([132, oo + 16, 16], [158, oo + 15, 15], [182, oo + 18, 13], [112, oo + 18, 13]);
              if (w > 11) for (let j = 1; j <= (w - 11) * 3; j++) k.push([182 + j * 15, oo + 19 - j * 1.1, 18 - j * 1.1], [114 - j * 8, oo + 17 - j * 1.1, 16 - j * 1.1]);
              $(s, "#w").innerHTML = wolke(k);
              z.innerHTML = w < 6 ? "Noch ist die Wolke klein." : w < 9 ? "Der Turm wächst und wächst." : w < 12 ? "Die Wolke ist <b>höher als der höchste Berg</b> der Welt." : w < 13 ? "Am <b>Deckel</b> angekommen, sie weicht zur Seite aus." : "Oben breit, unten schmal: eine fertige <b>Gewitterwolke</b>.";
            });
            zeile(el, "Der Berg rechts ist der Mount Everest. Wie hoch der Deckel liegt, ändert sich mit Ort und Jahreszeit.");
          },
        },
      ],
      merk: "Warme, feuchte Luft steigt auf wie ein Ballon. Oben wird ihr Wasserdampf zu Tropfen und gibt dabei Wärme ab. Diese Wärme heizt nach, und die Wolke wächst immer weiter.",
      frage: { f: "Ein Tag ist sehr heiß, aber die Luft ist staubtrocken. Wird daraus leicht ein Gewitter?", a: ["Nein, der Brenner in der Wolke fehlt", "Ja, es kommt nur auf die Hitze an", "Ja, trockene Luft steigt viel höher"], r: 0, w: "Die heiße Luft steigt zwar auf, kühlt dabei aber ab. Ohne viel Wasserdampf entstehen kaum Tropfen, und es kommt keine Wärme nach. Der Aufstieg endet früh." },
    },
    {
      titel: "Woher kommt der Blitz?",
      schritte: [
        {
          h: "Reiben trennt Plus und Minus",
          t: ["Du gehst mit Socken über einen Teppich, greifst zur Türschnalle, und zack: ein Funke. In allen Dingen stecken zwei Sorten <b>Ladung</b>, Plus und Minus. Normalerweise ist von beiden gleich viel da, und du merkst nichts.",
            "Beim Reiben wandert etwas Minus von einem zum anderen. Jetzt hat der eine zu viel davon und der andere zu wenig. Man sagt: Beide sind geladen."],
          g(el) {
            const s = bild(el, 340, 190, "Ein Fuß mit Socke reibt über einen Teppich", `<rect x="14" y="128" width="312" height="42" class="fd rand"/><path class="lt dick" d="${Array.from({ length: 24 }, (_, i) => `M${20 + i * 13} 170v9`).join("")}"/><g id="t"></g><g id="f"></g>`);
            const z = zeile(el), voll = [[108, 102], [128, 102], [148, 102], [168, 102], [188, 102], [208, 102], [98, 82], [118, 82], [138, 82], [158, 82]], oben = [[106, 20], [128, 20], [106, 40], [128, 40], [117, 60]];
            regler(el, { name: "Schritte", min: 0, max: 5, wert: 2 }, (n) => {
              $(s, "#t").innerHTML = Array.from({ length: 10 }, (_, i) => { const x = 36 + i * 29.6, k = i >> 1; return i % 2 ? (k < n ? `<circle cx="${x}" cy="149" r="8" class="leer"/>` : minus(x, 149)) : plus(x, 149); }).join("");
              setze($(s, "#f"), { transform: `translate(${(n % 2) * 22} 0)` });
              $(s, "#f").innerHTML = `<path class="fc rand" d="M86 4H148V62Q216 70 228 92Q234 118 212 118H100Q84 118 84 100Z"/>${voll.map(([x, y], i) => (i % 2 ? minus(x, y) : plus(x, y))).join("")}${oben.slice(0, n).map(([x, y]) => minus(x, y)).join("")}`;
              z.innerHTML = n === 0 ? "Überall gleich viel Plus und Minus. <b>Nichts ist geladen.</b>" : `Die Socke hat <b>${n} Minus zu viel</b>, dem Teppich ${n === 1 ? "fehlt es" : "fehlen sie"}.`;
            });
            zeile(el, "Vereinfacht. Welche Seite das Minus bekommt, hängt vom Material ab.");
          },
        },
        {
          h: "In der Wolke stoßen Eiskörner zusammen",
          t: ["In der Gewitterwolke aus Teil 1 ist es weit oben eisig kalt. Dort gibt es leichte <b>Eiskristalle</b> und schwerere Eiskügelchen, den <b>Graupel</b>. Der Wind wirbelt sie herum, und sie stoßen ständig zusammen.",
            "Dann passiert etwas Ähnliches wie am Teppich: Meist bleibt dabei etwas Minus am Graupel hängen. Dem Eiskristall fehlt es. Er fliegt mit mehr Plus als Minus davon."],
          g(el) {
            const s = bild(el, 340, 220, "Ein Eiskristall stößt gegen ein Graupelkorn", `<g class="zu"></g>${T(222, 196, "Graupel", "mitte")}<g id="g"></g><g id="k"></g><g id="m"></g>`);
            const z = zeile(el), A = [66, 164], B = [149, 122], C = [62, 46];
            regler(el, { name: "Flug des Kristalls", min: 0, max: 100, schritt: 5, wert: 15, text: (w) => (w < 45 ? "vorher" : w < 60 ? "Stoß" : "nachher") }, (w) => {
              const q = w < 50 ? w / 50 : (w - 50) / 50, [u, v] = w < 50 ? [A, B] : [B, C], x = u[0] + (v[0] - u[0]) * q, y = u[1] + (v[1] - u[1]) * q, e = grenze((w - 45) / 15, 0, 1);
              $(s, "#g").innerHTML = graupel(222, 108, 62, plus(-26, -28) + plus(26, 24) + minus(24, -26) + minus(-22, 30));
              $(s, "#k").innerHTML = kristall(x.toFixed(1), y.toFixed(1), 32, plus(-11, -11) + plus(11, 11) + minus(-11, 11)) + T(x.toFixed(1), (y < 80 ? y + 48 : y + 44 > 214 ? 214 : y + 48).toFixed(1), x > 100 ? "" : "Eiskristall", "klein mitte hof");
              $(s, "#m").innerHTML = minus((x + 11 + (222 - x - 11) * e).toFixed(1), (y - 11 + (108 - y + 11) * e).toFixed(1));
              z.innerHTML = w < 45 ? "Vorher: Beide haben <b>gleich viel</b> Plus und Minus." : w < 60 ? "Beim Stoß <b>wechselt ein Minus</b> die Seite." : "Nachher: Der Graupel hat ein Minus <b>zu viel</b>, der Eiskristall eines <b>zu wenig</b>.";
            });
            zeile(el, "Stark vergrößert und vereinfacht.");
          },
        },
        {
          h: "Der Wind sortiert sie",
          t: ["Aus Teil 1 weißt du: In der Wolke strömt Luft kräftig nach oben. Die leichten Eiskristalle nimmt sie mit. Der schwere Graupel bleibt zurück oder sinkt ab.",
            "Mit den Körnern wandert die Ladung. So sammelt sich oben in der Wolke Plus und unten Minus. Das misst man auch. Wie es genau dazu kommt, ist aber noch nicht völlig geklärt, sagt der österreichische Blitzdienst ALDIS. Die Eiskörner sind die gängige Erklärung."],
          g(el) {
            const r = wuerfel(31), K = Array.from({ length: 16 }, (_, i) => { const a = i % 2, j = i >> 1; return { a, m: [62 + (i % 8) * 31, 74 + (i > 7 ? 38 : 0) + (r() - 0.5) * 14], z: [72 + (j % 4) * 64 + (j > 3 ? 32 : 0) - (j > 3 ? 8 : 0), a ? (j > 3 ? 58 : 32) : (j > 3 ? 130 : 156)] }; });
            const s = bild(el, 340, 196, "In der Wolke trennen sich Eiskristalle und Graupel", `${wolke(GROSS)}<g id="p"></g><g id="k"></g>`);
            const z = zeile(el);
            regler(el, { name: "Der Wind bläst", min: 0, max: 10, wert: 2, text: (w) => (w === 0 ? "noch nicht" : w < 5 ? "kurz" : w < 9 ? "länger" : "lange") }, (w) => {
              const q = w / 10; $(s, "#k").innerHTML = K.map(({ a, m, z: e }) => { const x = (m[0] + (e[0] - m[0]) * q).toFixed(1), y = (m[1] + (e[1] - m[1]) * q).toFixed(1); return a ? kristall(x, y, 13, P) : graupel(x, y, 12, M); }).join("");
              $(s, "#p").innerHTML = w ? [88, 170, 252].map((x) => pfeil(x, 114, x, 78, "la dick", 9)).join("") : "";
              z.innerHTML = w < 2 ? "Alles durcheinander. Plus und Minus <b>gleichen sich aus</b>." : w < 8 ? "Die leichten Kristalle ziehen nach oben, der schwere Graupel sinkt ab." : "Sortiert: <b>oben Plus, unten Minus</b>.";
            });
            zeile(el, "Sechsecke sind Eiskristalle, Kreise sind Graupel.");
          },
        },
        {
          h: "Dann springt der Funke über",
          t: ["Plus und Minus ziehen einander an. Dazwischen liegt aber Luft, und die lässt Ladung normalerweise nicht durch. So ist es auch zwischen deinem Finger und der Türschnalle.",
            "Je mehr Ladung sich sammelt, desto stärker ziehen die zwei Seiten. Irgendwann hält die Luft nicht mehr stand. Die Ladung schießt hindurch, ein riesiger Funke: der <b>Blitz</b>. Viele Blitze bleiben dabei in der Wolke, zwischen oben und unten."],
          g(el) {
            const s = bild(el, 340, 196, "In der Wolke sammelt sich Ladung, bis es blitzt", `${wolke(GROSS)}<g id="k"></g><g id="b">${strahl(blitz(150, 62, 188, 134, 9))}</g>`);
            const z = zeile(el); let w = 3, t0 = 0, jetzt = 0;
            const mal = () => setze($(s, "#b"), { opacity: w < 9 ? 0 : ruhig() || ((jetzt - t0) * 1.6) % 2 < 1.5 ? 1 : 0 });
            lauf(el, (t) => { jetzt = t; mal(); });
            regler(el, { name: "Ladung", min: 1, max: 10, wert: 3, text: (v) => (v < 4 ? "wenig" : v < 7 ? "viel" : v < 9 ? "sehr viel" : "zu viel") }, (v) => {
              w = v; t0 = jetzt; const n = Math.min(8, v); $(s, "#k").innerHTML = Array.from({ length: n }, (_, j) => { const i = [3, 4, 2, 5, 1, 6, 0, 7][j], x = 65 + i * 30; return plus(x, 36 + (i % 2) * 14) + minus(x, 146 + (i % 2) * 14); }).join("");
              mal(); z.innerHTML = v < 4 ? "Ein bisschen Zug. Die Luft hält leicht stand." : v < 9 ? "Plus und Minus ziehen <b>immer stärker</b>. Noch hält die Luft." : "Die Luft hält nicht mehr stand: <b>Es blitzt.</b>";
            });
          },
        },
        {
          h: "Manchmal trifft er den Boden",
          t: ["Das viele Minus unten in der Wolke wirkt bis zum Boden. Minus stößt anderes Minus weg, also bleibt im Boden darunter mehr Plus übrig. Nun ziehen Wolke und Boden einander an.",
            "Der Blitz tastet sich in Stufen hinunter. Auf dem letzten Stück springt er oft zu dem, was am höchsten hinaufragt: ein Turm, ein Baum, ein Mensch auf freiem Feld. Merk dir das, es wird in Teil 3 wichtig."],
          g(el) {
            const s = bild(el, 340, 236, "Ein Blitz wächst in Stufen von der Wolke zum Boden", `<g class="zu"></g>${wolke([[30, 26, 34], [76, 22, 36], [124, 24, 36], [172, 22, 38], [220, 24, 36], [268, 22, 36], [312, 26, 34]])}${[60, 104, 148, 192, 236, 280].map((x) => minus(x, 40)).join("")}<rect x="-4" y="200" width="348" height="40" class="fd rand"/>${[30, 74, 118, 162, 206, 250, 294].map((x) => plus(x, 219)).join("")}
              ${haus(52, 200, 0.95)}<g><rect x="137" y="176" width="10" height="24" class="fp rand"/>${wolke([[128, 168, 14], [156, 168, 14], [142, 154, 15]], "fb")}</g><g id="t"><rect x="230" y="148" width="28" height="52" class="fp rand"/><path class="fa rand" d="M224 148L244 116L264 148Z"/><circle cx="244" cy="164" r="7" class="fl"/></g><g id="b"></g>`);
            const z = zeile(el), W = [[196, 50], [211, 62], [190, 72], [207, 82], [196, 90]]; let turm = true, w = 3;
            const mal = () => {
              const ziel = turm ? [244, 116] : [142, 140], ecke = turm ? "L224 98L216 106" : "L168 104L178 116", p = W.slice(0, Math.min(w, 4) + 1), d = `M${p.map((q) => q.join(" ")).join("L")}`, da = w > 4;
              setze($(s, "#t"), { opacity: turm ? 1 : 0 });
              $(s, "#b").innerHTML = da ? strahl(`${d}${ecke}L${ziel.join(" ")}`) : w ? `<path class="lt fett" d="${d}"/>` : "";
              z.innerHTML = w === 0 ? "Oben Minus, im Boden Plus. Noch hält die Luft dazwischen." : da ? `Verbunden! Er trifft <b>${turm ? "den Turm" : "den Baum"}</b>, den höchsten Punkt hier. Jetzt erst wird es hell.` : `Stufe ${w}: Der Blitz <b>tastet sich hinunter</b>. Das kann dein Auge nicht sehen.`;
            };
            wahl(el, ["Mit Turm", "Ohne Turm"], (i) => { turm = !i; mal(); });
            regler(el, { name: "Weg nach unten", min: 0, max: 5, wert: 3, text: (v) => (v === 5 ? "Einschlag" : v ? `Stufe ${v}` : "Start") }, (v) => { w = v; mal(); });
            zeile(el, "Nicht maßstäblich. Der höchste Punkt ist oft das Ziel, aber nicht immer.");
          },
        },
      ],
      merk: "Eiskörner stoßen zusammen und tauschen dabei Ladung. Der Wind trägt Plus nach oben, Minus bleibt unten. Wird es zu viel, springt ein riesiger Funke über: der Blitz.",
      frage: { f: "In einer Wolke stoßen viele Eiskörner zusammen, aber kein Wind bläst nach oben. Was fehlt für den Blitz?", a: ["Nichts, die Stöße allein genügen", "Die Hitze, die den Funken anzündet", "Das Trennen in oben und unten"], r: 2, w: "Durch die Stöße haben die Körner zwar Ladung, aber Plus und Minus schweben durcheinander und gleichen sich aus. Erst wenn sie weit voneinander getrennt sind, kann ein großer Funke überspringen." },
    },
    {
      titel: "Was ist der Donner, und was sollst du tun?",
      schritte: [
        {
          h: "Donner ist ein Knall aus heißer Luft",
          t: ["Stich in einen Luftballon: Es knallt, weil die Luft schlagartig nach außen schießt. Beim Donner ist es ähnlich. Nur ist der Auslöser kein Stich, sondern Hitze.",
            "Der Blitz aus Teil 2 heizt die Luft auf seinem Weg auf rund 30.000 Grad. Sie dehnt sich blitzschnell aus und stößt die Luft rundherum weg. Dieser Stoß läuft weiter bis zu deinem Ohr. Das ist der <b>Donner</b>. Zuerst also der Blitz, dann der Knall."],
          g(el) {
            const s = bild(el, 340, 200, "Vom Blitz läuft ein Stoß durch die Luft bis zum Ohr", `<g class="zu"></g><g id="r"></g><g id="l" class="duenn"></g><g id="b"></g><path class="fp rand" d="M334 62Q300 54 296 88Q294 104 304 114Q308 122 306 132Q310 146 334 142"/><path class="lt dick" d="M326 78Q310 78 311 94Q318 98 313 110"/>`);
            const z = zeile(el), L = []; for (let x = 4; x < 300; x += 12) for (let y = 14; y < 200; y += 24) L.push([x, y]);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 1, text: (w) => (w === 0 ? "vorher" : w === 1 ? "Blitz" : w < 10 ? "gleich danach" : "am Ohr") }, (w) => {
              const R = w < 1 ? 0 : 12 + (w - 1) * 24.5, heiss = w < 1 ? 0 : 9 + w * 2.5, schub = (s) => (s < 0 ? 0 : s < 30 ? (s / 30) * 20 : 20 * Math.exp((30 - s) / 30));
              $(s, "#l").innerHTML = L.map(([x, y]) => { const d = x - 76, a = Math.abs(d), n = w > 1 ? Math.max(a + schub(R - a), heiss + 4) : a; return `<circle cx="${(76 + Math.sign(d || 1) * n).toFixed(1)}" cy="${y}" r="3" class="fb"/>`; }).join("");
              $(s, "#r").innerHTML = w ? `<rect x="${76 - heiss}" y="0" width="${2 * heiss}" height="200" class="fa" opacity="${(0.6 - w * 0.04).toFixed(2)}"/>${w > 1 ? [-1, 1].map((v) => `<rect x="${76 + v * (R - 8) - 13}" y="0" width="26" height="200" class="fc" opacity=".45"/>`).join("") : ""}` : "";
              $(s, "#b").innerHTML = w === 1 ? strahl(blitz(84, 0, 70, 200, 12)) : "";
              z.innerHTML = w === 0 ? "Die Luft ist ruhig und überall gleich dicht." : w === 1 ? "<b>Blitz:</b> Die Luft in der Mitte wird unvorstellbar heiß." : w < 10 ? "Die heiße Luft hat die andere angestoßen. Der <b>Stoß läuft weiter</b>, dort stehen die Punkte eng." : "Der Stoß erreicht dein Ohr: <b>Es donnert.</b>";
            });
            zeile(el, "Schematisch, die Punkte stehen für Luft. Weit läuft nur der Stoß, die heiße Luft bleibt nahe beim Blitz.");
          },
        },
        {
          h: "Zähl die Sekunden bis zum Donner",
          t: ["Blitz und Donner entstehen praktisch zugleich. Das Licht ist sofort bei dir. Der Schall ist viel langsamer: Für einen Kilometer braucht er rund drei Sekunden.",
            "Zähl also vom Blitz bis zum Donner und teile durch drei. Das Ergebnis sind die Kilometer. Werden die Sekunden von Mal zu Mal weniger, kommt das Gewitter auf dich zu."],
          g(el) {
            const X = (k) => 38 + k * 26;
            const s = bild(el, 340, 196, "Schallwelle läuft vom Blitz zum Haus", `<g class="zu"></g><path id="d" class="lb dick"/><path id="e" class="lb"/><rect x="0" y="156" width="340" height="40" class="fgp"/><path class="lt dick" d="M0 156H340"/><g id="w">${wolke([[-26, 44, 18], [-6, 30, 22], [20, 34, 20], [32, 48, 14], [4, 48, 18]], "fnacht")}<path id="b" class="fc rand" d="M4 58L-12 104H0L-8 156L16 92H4L12 58Z"/></g><g id="h">${haus(X(0) - 12, 156, 0.9)}</g>
              ${[0, 2, 4, 6, 8, 10].map((k) => `<path class="lt" d="M${X(k)} 156v7"/>${T(X(k), 180, k === 10 ? "10 km" : k, "klein mitte")}`).join("")}<text id="t" x="24" y="24" class="gross"></text>`);
            const z = zeile(el);
            let sek = 9, start = 0, jetzt = 0;
            const mal = () => {
              const x = X(sek / 3), t = ruhig() ? sek * 0.6 : (jetzt - start) % (sek + 3), R = Math.min(t, sek) * 8.67, da = t >= sek, bogen = (q) => (q > 2 ? `M${x} ${130 - q}A${q} ${q} 0 0 0 ${x} ${130 + q}` : "");
              setze($(s, "#b"), { opacity: t < 0.5 || ruhig() ? 1 : 0.22 }); setze($(s, "#d"), { d: da ? "" : bogen(R) }); setze($(s, "#e"), { d: da ? "" : bogen(R - 9) });
              setze($(s, "#h"), { transform: da && t < sek + 1 ? `translate(${(Math.sin(t * 60) * 1.6).toFixed(1)} 0)` : "" });
              setze($(s, "#t"), { x: x < 180 ? 326 : 16, class: `gross ${x < 180 ? "ende" : ""}` }); $(s, "#t").textContent = da ? "Donner" : `${Math.floor(t)} s`;
            };
            lauf(el, (t) => { jetzt = t; mal(); });
            regler(el, { name: "Sekunden bis zum Donner", min: 3, max: 30, schritt: 3, wert: 9, text: (w) => w }, (w) => { sek = w; start = jetzt; setze($(s, "#w"), { transform: `translate(${X(w / 3)} 0)` }); mal(); z.innerHTML = `${w} geteilt durch 3: Das Gewitter ist rund <b>${zahl(w / 3)} Kilometer</b> weg.`; });
            zeile(el, "Die Schallwelle läuft hier in echter Geschwindigkeit. Zähl mit.");
          },
        },
        {
          h: "Ab 30 Sekunden heißt es: hinein",
          t: ["Zählst du nur noch 30 Sekunden, ist das Gewitter etwa zehn Kilometer weg. Das klingt weit, aber der nächste Blitz kann viel näher einschlagen als der letzte. Der Blitzdienst ALDIS rät: Such ab da sofort Schutz.",
            "Hinaus solltest du erst wieder 30 Minuten nach dem letzten Blitz, auch wenn es nicht mehr regnet. Zweimal 30 also, das merkt man sich leicht."],
          g(el) {
            const S = [60, 45, 30, 15, 3, 15, 30, 45], W = [-150, -128, -110, -92, 0, 92, 110, 128, 160, 200, 240, 280];
            const s = bild(el, 340, 212, "Ein Gewitter zieht über ein Haus, daneben eine Uhr", `<g class="zu"></g><path class="lt dick" d="M0 196H340"/><g id="w">${wolke([[-26, 44, 18], [-6, 30, 22], [20, 34, 20], [32, 48, 14], [4, 48, 18]], "fnacht")}<path id="b" class="fc rand" d="M4 62L-12 102H0L-8 146L16 92H4L12 62Z"/></g>
              <rect x="120" y="130" width="100" height="66" class="fp rand"/><path class="fa rand" d="M106 130L170 92L234 130Z"/><rect x="132" y="146" width="34" height="34" class="fd rand"/><rect x="180" y="150" width="28" height="46" class="fl"/><g id="m"></g><text id="u" x="12" y="186" class="mittel fett hof"></text>`);
            const z = zeile(el);
            const person = (x, y, g) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="fb rand" d="M-13 0V-12Q-13 -23 0 -23T13 -12V0Z"/><circle cy="-32" r="9" class="fp rand voll"/></g>`;
            regler(el, { name: "Uhrzeit", min: 0, max: 11, wert: 0, text: (w) => `${15 + Math.floor(w / 6)}:${w % 6}0 Uhr` }, (w) => {
              const drin = w >= 2 && w < 10, blitzt = w < 8, x = 170 + W[w];
              setze($(s, "#w"), { transform: `translate(${x} ${w === 4 ? -14 : 0})` }); setze($(s, "#b"), { opacity: blitzt && w !== 4 ? 1 : 0 });
              $(s, "#m").innerHTML = drin ? person(149, 180, 0.8) : person(258, 196, 1.15); $(s, "#u").textContent = drin ? "drinnen" : "draußen";
              z.innerHTML = w < 2 ? `${S[w]} Sekunden bis zum Donner. Mach dich <b>jetzt schon auf den Heimweg</b>.` : w === 2 ? "30 Sekunden: <b>Jetzt hinein.</b>" : w === 4 ? "3 Sekunden: Das Gewitter ist fast über dir. Drinnen bleiben." : w < 7 ? `${S[w]} Sekunden. Drinnen bleiben.` : w === 7 ? "45 Sekunden. Das war der <b>letzte Blitz</b>, ab jetzt zählen die Minuten." : w < 10 ? `Seit ${(w - 7) * 10} Minuten kein Blitz. <b>Noch warten.</b>` : w === 10 ? "30 Minuten ohne Blitz: <b>Du kannst wieder hinaus.</b>" : "Das Gewitter ist vorbei.";
            });
            zeile(el, "Ausgedachtes Beispiel. Achte immer auch auf aktuelle Wetterwarnungen.");
          },
        },
        {
          h: "Ins Haus oder ins Auto",
          t: ["Am sichersten ist ein Haus mit Blitzableiter. Auch ohne ist es drinnen besser als draußen. Ein geschlossenes Auto aus Metall schützt ebenfalls, denn der Strom fließt außen über das Blech in den Boden.",
            "Du weißt aus Teil 2: Der Blitz springt oft zum höchsten Punkt. Also weg von Gipfeln, Masten und einzelnen Bäumen. Und sofort heraus aus dem Wasser, denn dort bist du gar nicht geschützt."],
          g(el) {
            const O = [["Gipfel", 0, 52, 62, "Der höchste Punkt in der Gegend. Meide Gipfel und Grate."], ["Badesee", 0, 100, 178, "Sofort heraus und einen sicheren Ort an Land suchen."], ["Haus", 1, 172, 92, "Der Blitzableiter führt den Strom in den Boden. Duschen und baden erst danach."], ["Auto", 1, 236, 146, "Der Strom fließt außen über das Blech ab. Drinnen bleiben."], ["Einzelner Baum", 0, 304, 74, "Nie darunter warten. ALDIS rät zu etwa zehn Metern Abstand."]];
            const s = bild(el, 340, 214, "Landschaft mit Gipfel, See, Haus, Auto und Baum", `
              <g class="o"><path class="fd rand" d="M0 150L52 72L74 100L88 90L128 150Z"/><path class="lt dick" d="M52 72V54M46 60H58"/></g>
              <path class="lt dick" d="M0 150H340"/>
              <g class="o"><ellipse cx="100" cy="186" rx="72" ry="20" class="fb rand"/><circle cx="100" cy="178" r="6" class="fp rand voll"/><path class="lp dick" d="M84 186q8 -5 16 0t16 0"/></g>
              <g class="o"><rect x="146" y="118" width="52" height="32" class="fp rand"/><path class="fa rand" d="M138 118L172 94L206 118Z"/><rect x="164" y="130" width="14" height="20" class="fl"/><path class="lt dick" d="M172 94V84M203 118V150"/></g>
              <g class="o"><rect x="196" y="140" width="80" height="46" class="fgp" opacity="0"/><path class="fc rand" d="M200 178V166L210 162L220 148H250L262 162L274 166V178Z"/><path class="fp rand" d="M217 162L224 152H234V162ZM239 162V152H248L255 162Z"/><circle cx="216" cy="178" r="7" class="fl"/><circle cx="258" cy="178" r="7" class="fl"/></g>
              <g class="o"><rect x="299" y="118" width="10" height="34" class="fp rand"/>${wolke([[292, 106, 15], [316, 106, 15], [304, 90, 17]], "fb")}</g>
              <g id="m">${wolke([[-30, 14, 16], [-8, 8, 18], [18, 10, 18], [36, 16, 13]], "fnacht")}</g><path id="b" class="lc fett"/><g id="u"></g>`);
            const z = zeile(el);
            const nimm = (i) => { const [n, gut, x, y, w] = O[i], wx = grenze(x, 50, 290); setze($(s, "#m"), { transform: `translate(${wx} 8)` }); setze($(s, "#b"), { d: blitz(wx, 32, x, y - 2, 3 + i) });
              $(s, "#u").innerHTML = `<g transform="translate(${x + (i === 4 ? -40 : 34)} ${Math.max(y, 60)})"><circle r="13" class="${gut ? "fl" : "fp"} rand voll"/><path class="${gut ? "lp" : "lt"} dick" d="${gut ? "M-6 0L-2 5L6 -5" : "M-5 -5L5 5M5 -5L-5 5"}"/></g>`;
              z.innerHTML = `<b>${n}, ${gut ? "geschützt" : "gefährlich"}:</b> ${w}`; };
            tippbar(s, ".o", nimm); nimm(4);
            zeile(el, "Tipp auf Gipfel, See, Haus, Auto und Baum. Nach ALDIS und Zivilschutz.");
          },
        },
        {
          h: "Nur im Notfall: klein machen",
          t: ["Weit und breit kein Haus und kein Auto? Ganz sicher bist du dann nirgends. ALDIS und der Zivilschutz raten für den Notfall: in eine Mulde hocken, klein machen, Füße geschlossen. Gruppen sollen sich verteilen.",
            "Warum die Füße? Schlägt es in der Nähe ein, läuft der Strom im Boden auseinander. Stehst du breit, kann ein Teil durch ein Bein hinauf und durchs andere hinunter. Mit geschlossenen Füßen ist diese Gefahr kleiner."],
          g(el) {
            const s = bild(el, 340, 214, "Strom breitet sich nach einem Einschlag im Boden aus", `<g class="zu"></g><rect x="-4" y="150" width="348" height="70" class="fd rand"/><g id="w"></g>${strahl(blitz(62, -6, 62, 150, 8))}<g id="p"></g>`);
            const z = zeile(el); let hock = 0;
            lauf(el, (t) => { $(s, "#w").innerHTML = [0, 1, 2, 3, 4, 5].map((i) => { const R = ((t * 22 + i * 46) % 276) + 6, a = 1 - R / 290; return `<path class="la dick" opacity="${a.toFixed(2)}" d="M${62 - R} 152A${R} ${R * 0.55} 0 0 0 ${62 + R} 152"/>`; }).join(""); });
            wahl(el, ["Breit stehen", "Hocken"], (i) => {
              hock = i;
              $(s, "#p").innerHTML = hock ? `<path class="fb rand" d="M232 142Q224 112 246 104Q266 104 268 124L262 142Z"/><circle cx="256" cy="93" r="13" class="fp rand"/><path class="lt fett" d="M262 124H240L246 148M262 124"/><path class="fl" d="M236 142H262V150H236Z"/>` : `<path class="lt" style="stroke-width:11" d="M246 96L214 146M250 96L282 146"/><path class="fl" d="M204 142H224V150H204ZM274 142H294V150H274Z"/><path class="fb rand" d="M230 100V62Q230 50 248 50T266 62V100Z"/><circle cx="248" cy="34" r="14" class="fp rand"/><path class="la fett" d="M213 150L246 99H250L283 150M274 144L284 151L286 139"/>`;
              z.innerHTML = hock ? "Füße beisammen: Für den Strom gibt es <b>kaum einen Umweg</b> durch dich. Sicher bist du trotzdem nicht." : "Zwischen den Füßen liegt ein Stück Boden. Ein Teil vom Strom kann den <b>Weg durch die Beine</b> nehmen.";
            });
            zeile(el, "Vereinfacht. Die Hocke ist nur der letzte Ausweg, ein Haus oder Auto ist viel besser.");
          },
        },
      ],
      paare: [["Wasserdampf", "wird zu Tropfen und gibt dabei Wärme ab"], ["Graupel", "schwerere Eiskörner, tragen meist Minus"], ["Donner", "Stoß von schlagartig erhitzter Luft"], ["30 Minuten", "so lange nach dem letzten Blitz warten"]],
      merk: "Der Blitz heizt die Luft schlagartig auf, das hörst du als Donner. Sekunden durch drei sind die Kilometer. Bei 30 Sekunden hinein, erst 30 Minuten nach dem letzten Blitz hinaus.",
      frage: { f: "Du gehst spazieren, es ist noch trocken. Ein Blitz, und zwölf Sekunden später donnert es. Was tust du?", a: ["Weitergehen, es regnet noch nicht", "Sofort in ein Haus oder ein Auto", "Unter einem großen Baum warten"], r: 1, w: "Zwölf durch drei ist vier: Das Gewitter ist nur rund vier Kilometer weg, also weit unter den 30 Sekunden. Ob es schon regnet, spielt keine Rolle. Ein großer Baum ragt hoch hinauf und ist gefährlich." },
    },
  ],
  quellen: [
    ["ALDIS: Blitzentstehung (Höhe, Ladung, Stufen, 30.000 Grad, Schall)", "https://www.aldis.at/fileadmin/userdaten/aldis/presse/Presse_Meldungen/2020_06_04_ALDIS_Blitzentstehung.pdf"],
    ["ALDIS: Schutz und Informationen (30 Sekunden, 30 Minuten, Verhalten)", "https://www.aldis.at/fileadmin/userdaten/aldis/presse/Presse_Meldungen/2020_06_04_ALDIS_blitze_schutz-und-infos.pdf"],
    ["Zivilschutzverband Steiermark: Gewitter", "https://www.zivilschutz.steiermark.at/wp-content/uploads/Gewitter.pdf"],
    ["Oberösterreichischer Zivilschutz: Gewitter", "https://www.land-oberoesterreich.gv.at/Mediendateien/Formulare/Dokumente_BH_RI/Gewitter.PDF"],
    ["ZAMG und Land Steiermark: Gewitter und Hagel (Wärme aus Wasserdampf)", "https://www.umwelt.steiermark.at/cms/dokumente/10727839_16178332/9584a26d/5_GEWITTER%20UND%20HAGEL%20-%20Vers_2.0.pdf"],
    ["WetterOnline: Gewitter", "https://www.wetteronline.de/wetterlexikon/gewitter"],
    ["WetterOnline: Blitze", "https://www.wetteronline.de/wetterlexikon/blitze"],
    ["Temperaturen des steigenden Luftpakets: eigene Rechnung", ""],
  ],
};
