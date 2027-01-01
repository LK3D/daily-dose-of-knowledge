import { $, $$, bild, zeile, regler, wahl, lauf, setze, grenze, pfeil, wuerfel, kurve, zahl, T } from "../grafik.js";

export const karte = {
  id: "flugzeug", kat: "technik", titel: "Warum fliegt ein Flugzeug?", kurz: "Flugzeug",
  deckel: `<path class="lb fett" d="M22 150Q70 128 100 146T178 140M40 176Q84 158 112 172T166 168"/><g transform="rotate(-18 100 84)"><path class="fb rand" d="M96 74L64 30H50L66 74Z"/><path class="fc rand" d="M40 76L18 42H34L62 74Z"/><path class="fp rand" d="M22 84Q26 68 50 68H142Q172 68 186 86Q176 102 142 102H52Q30 100 22 84Z"/><path class="fa rand" d="M118 88L70 138H52L74 88Z"/><path class="lt fett" d="M154 76L168 84"/></g>`,
};

/* ---- Gerechnete Strömung um einen gewölbten Flügel (Joukowski-Profil, ohne Reibung), Sehne etwa 4 Einheiten ---- */
const E = 0.1, K = 0.13, R = Math.hypot(1 + E, K), B = Math.asin(K / R), rad = (g) => (g * Math.PI) / 180;
const dreh = (x, y, w) => [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)];
const abbild = (x, y, a) => { const n = x * x + y * y; return dreh(x + x / n, y - y / n, -a); };
const rand = (t, a, r = R) => abbild(-E + r * Math.cos(t), K + r * Math.sin(t), a);
const fluegel = (a) => Array.from({ length: 73 }, (_, i) => rand((i / 72) * 2 * Math.PI, a));
// Geschwindigkeit an einer Stelle: Richtung und Betrag, weit weg vom Flügel ist der Betrag 1
const tempo = (a) => {
  const G = 2 * R * Math.sin(a + B), c = Math.cos(a), s = Math.sin(a);
  return (x, y) => {
    const dx = x + E, dy = y - K, n = dx * dx + dy * dy, ix = dx / n, iy = -dy / n, i2x = ix * ix - iy * iy, i2y = 2 * ix * iy;
    const ux = c - R * R * (c * i2x - s * i2y) - G * iy, uy = -s - R * R * (c * i2y + s * i2x) + G * ix, r = x * x + y * y, jx = 1 - (x * x - y * y) / (r * r), jy = (2 * x * y) / (r * r), j = jx * jx + jy * jy || 1e-6;
    return [ux / j, -uy / j, Math.hypot(ux, uy) / Math.sqrt(j)];
  };
};
function linie(a, y0, xa = -4.5, xe = 4.5) {
  let [zx, zy] = dreh(xa, y0, a);
  const p = (zx * zx - zy * zy) / 4 - 1, q = (zx * zy) / 2, m = Math.hypot(p, q); let wx = Math.sqrt((m + p) / 2), wy = Math.sqrt((m - p) / 2) * (q < 0 ? -1 : 1);
  if (wx * zx + wy * zy < 0) { wx = -wx; wy = -wy; }
  let x = zx / 2 + wx, y = zy / 2 + wy, t = 0; const v = tempo(a), aus = [];
  for (let i = 0; i < 400; i++) {
    const d = abbild(x, y, a); aus.push([d[0], d[1], t]); if (d[0] > xe) break;
    const k = v(x, y), h = 0.06 / Math.max(k[2], 0.02), l = v(x + (k[0] * h) / 2, y + (k[1] * h) / 2); x += l[0] * h; y += l[1] * h; t += h;
  }
  return aus;
}
const bei = (l, wert, k = 2) => { let i = 1; while (i < l.length - 1 && l[i][k] < wert) i++; const a = l[i - 1], b = l[i], p = grenze((wert - a[k]) / (b[k] - a[k] || 1), 0, 1); return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p]; };
// Höhe, auf der sich die Luft teilt: darüber geht sie oben vorbei, darunter unten
const stau = (a) => { let u = -3, o = 2; for (let i = 0; i < 16; i++) { const m = (u + o) / 2; if (bei(linie(a, m), 0, 0)[1] > 0.1) o = m; else u = m; } return (u + o) / 2; };
// Im Bild fliegt alles nach rechts, die Luft kommt also von rechts
const S = 39, zuX = (x) => 170 - x * S, pfad = (l, cy) => l.map(([x, y], i) => `${i ? "L" : "M"}${zuX(x).toFixed(1)} ${(cy - y * S).toFixed(1)}`).join("");
const punkte = (l, t, cy) => l.map((k, n) => { const e = k[k.length - 1][2]; let o = ""; for (let u = (t * 1.5 + n * 0.37) % 1.1; u < e; u += 1.1) { const [x, y] = bei(k, u); o += `<circle cx="${zuX(x).toFixed(1)}" cy="${(cy - y * S).toFixed(1)}" r="3.200" class="fb"/>`; } return o; }).join("");

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Luft ist immer Farbe b, Flügel und Hand sind c, was nach oben hebt ist a, das Gewicht ist Tinte.
const druck = (x, y, w, L) => L < 2 ? "" : `<path class="fb rand voll" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(1)})" d="M0 0L${-Math.min(9, L * 0.6)} -6V-2.500H${-L}V2.500H${-Math.min(9, L * 0.6)}V6Z"/>`; // Spitze bei x/y
const flugzeug = (hr = 0, rad = false) => `${rad ? `<path class="lt dick" d="M-16 14V26M40 12V26"/><circle cx="-16" cy="28" r="6" class="fl"/><circle cx="40" cy="28" r="6" class="fl"/>` : ""}<path class="fd rand" d="M-54 -6L-74 -44H-56L-32 -10Z"/><path class="fp rand" d="M-76 -2Q-70 -14 -46 -14H44Q66 -13 76 2Q66 16 44 16H-30Q-60 14 -76 -2Z"/><path class="${hr ? "fa" : "fc"} rand" transform="rotate(${hr} -64 2)" d="M-63 -2L-84 1V4L-63 6Z"/><path class="fc rand" d="M-38 -2L-64 -2V6L-38 2Z"/><path class="fc rand" d="M24 4L-22 22H-38L-10 4Z"/><path class="lt dick" d="M58 -6L68 -1"/><g class="voll">${[-30, -18, -6, 6, 18, 30, 42].map((k) => `<circle cx="${k}" cy="-5" r="2.500" class="fl"/>`).join("")}</g>`;
const wolke = `<path class="fd" d="M-24 8Q-34 8 -32 -1Q-30 -8 -20 -7Q-16 -18 -3 -15Q8 -20 14 -9Q28 -11 29 0Q29 8 20 8Z"/>`;

export default {
  einstieg: "Ein Flugzeug ist tonnenschwer, und unter ihm ist nichts als Luft. Was hält es oben? Du hast es wahrscheinlich schon einmal mit der eigenen Hand gespürt.",
  schaetz: { f: "Ein voll beladener Airbus A380 wiegt 575 Tonnen. Wie viel davon trägt jeder Quadratmeter Flügel?", min: 0, max: 2000, schritt: 10, r: 680, e: "Kilo", w: "Das sind ungefähr neun Erwachsene auf jedem Quadratmeter. Wie Luft so viel tragen kann, siehst du jetzt." },
  teile: [
    {
      titel: "Was hält das Flugzeug oben?",
      schritte: [
        {
          h: "Luft ist nicht nichts",
          t: ["Luft sieht man nicht, darum vergisst man leicht, dass sie ein Stoff ist wie Wasser. Sie besteht aus winzigen Teilchen, und die wiegen etwas.",
            "Ein Würfel Luft, einen Meter lang, breit und hoch, wiegt rund 1,2 Kilo. Das ist so viel wie fünf Packerl Butter. Bei Sturm spürst du, wie fest Luft schieben kann. Auf so etwas kann man sich also stützen, man muss es nur richtig anstellen."],
          g(el) {
            const r = wuerfel(5), pk = Array.from({ length: 26 }, () => [-38 + r() * 76, -78 + r() * 72]);
            const s = bild(el, 340, 216, "Waage mit einem Würfel Luft und Packerln Butter", `<path class="lt fett" d="M170 30V200M130 202H210"/><path id="b" class="lt sehrfett"/><circle cx="170" cy="30" r="8" class="fl"/>
              <g id="l"><path class="lt" d="M0 0L-48 110H48Z"/><rect x="-42" y="28" width="84" height="82" class="fgp rand"/><g class="voll" transform="translate(0 110)">${pk.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.200" class="fb"/>`).join("")}</g><path class="lt dick" d="M-54 111H54"/></g>
              <g id="r"><path class="lt" d="M0 0L-48 110M0 0L48 110"/><g id="u"></g><path class="lt dick" d="M-54 111H54"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Butter", min: 0, max: 8, wert: 2, text: (n) => `${n} Packerl` }, (n) => {
              const w = rad(grenze((n * 0.25 - 1.2) * 14, -11, 11)), x = 104 * Math.cos(w), y = 104 * Math.sin(w);
              setze($(s, "#b"), { d: `M${170 - x} ${30 - y}L${170 + x} ${30 + y}` }); setze($(s, "#l"), { transform: `translate(${170 - x} ${30 - y})` }); setze($(s, "#r"), { transform: `translate(${170 + x} ${30 + y})` });
              $(s, "#u").innerHTML = Array.from({ length: n }, (_, i) => `<rect x="${i % 2 ? 1 : -37}" y="${92 - Math.floor(i / 2) * 17}" width="36" height="17" rx="2" class="fc rand"/>`).join("");
              z.innerHTML = n < 5 ? "Der Würfel voll Luft ist noch <b>schwerer</b>. Leg Butter nach." : n === 5 ? "Fast genau gleich. Der Würfel Luft wiegt so viel wie <b>fünf Packerl Butter</b>." : "Jetzt ist die Butter <b>schwerer</b> als die Luft.";
            });
            zeile(el, "Gedachte Waage, nicht maßstäblich. Ein Packerl hat 250 Gramm.");
          },
        },
        {
          h: "Halt die Hand aus dem Autofenster",
          t: ["Bei Fahrt bläst dir Luft entgegen. Hältst du die Hand flach hinein, schneidet sie einfach durch. Kippst du sie so, dass die vordere Kante höher steht, reißt es sie hinauf.",
            "Schau dabei auf die Luft. Die schräge Hand ist ihr im Weg und lenkt sie nach unten. Die Luft geht hinunter, die Hand geht hinauf. Genau dieser Tausch hält auch ein Flugzeug oben."],
          g(el) {
            const H = 38;
            const s = bild(el, 340, 196, "Hand im Fahrtwind, von den Fingerspitzen her gesehen", `<g class="zu"></g><path class="fd" d="M-10 200V86Q0 72 24 66L62 22Q70 12 86 12H236Q250 12 260 22L300 68L350 78V200Z"/><path class="fgp rand" d="M70 128V72L100 34Q106 28 116 28H226Q234 28 240 34L272 72V128Z"/><path id="l" class="ld"/><g id="d" class="voll"></g><g id="h"><path class="fc rand" d="M${H} 0Q${H + 2} -9 ${H - 10} -9H${-H + 8}Q${-H - 2} -9 ${-H} 0Q${-H - 2} 9 ${-H + 8} 9H${H - 10}Q${H + 2} 9 ${H} 0Z"/><path class="lt" d="M-19 -9V9M0 -9V9M19 -9V9"/></g>`);
            const z = zeile(el); let w = 12, hy = 78;
            const weg = (x, o) => { const a = rad(w), vorn = hy - H * Math.sin(a), q = 170 + H * Math.cos(a) - x, F = q < 0 ? 0 : q < 2 * H ? q * Math.tan(a) : 2 * H * Math.tan(a) + (q - 2 * H) * Math.tan(a) * 0.6; return vorn + o + F * Math.exp(-Math.abs(o) / 130); };
            const reihen = [-62, -38, -15, 15, 38, 62];
            const mal = (t) => { $(s, "#d").innerHTML = reihen.map((o, n) => { let q = ""; for (let x = 352 - ((t * 90 + n * 17) % 44); x > -10; x -= 44) q += `<circle cx="${x.toFixed(1)}" cy="${weg(x, o).toFixed(1)}" r="3.200" class="fb"/>`; return q; }).join(""); };
            lauf(el, mal);
            regler(el, { name: "Hand kippen", min: -20, max: 28, wert: 12, text: (v) => (v === 0 ? "flach" : `${Math.abs(v)}° ${v > 0 ? "vorne höher" : "vorne tiefer"}`) }, (v) => {
              w = v; hy = 88 - v * 0.9;
              setze($(s, "#h"), { transform: `translate(170 ${hy}) rotate(${-v})` }); setze($(s, "#l"), { d: reihen.map((o) => kurve((x) => weg(x, o), -6, 346, 44)).join("") }); mal(0);
              z.innerHTML = v === 0 ? "Flach gehalten: Die Luft geht <b>geradeaus</b> weiter, die Hand bleibt, wo sie ist." : v > 0 ? "Die Luft wird <b>hinunter</b> gelenkt, die Hand geht <b>hinauf</b>." : "Andersherum: Die Luft geht <b>hinauf</b>, die Hand <b>hinunter</b>.";
            });
            zeile(el, "Blick auf die Fingerspitzen. Das Auto fährt nach rechts, die Luft kommt von rechts.");
          },
        },
        {
          h: "Wer hinunter drückt, wird hinauf gedrückt",
          t: ["Warum geht die Hand hinauf, wenn die Luft hinuntergeht? Probier es am Sessel: Stütz dich mit beiden Händen auf die Sitzfläche und drück fest hinunter. Du hebst dich.",
            "Der Sessel drückt nämlich genauso fest zurück. Das ist immer so: Wer etwas wegdrückt, bekommt denselben Druck in die Gegenrichtung. Auch die Hand im Fahrtwind drückt Luft hinunter, und die Luft drückt zurück, nach oben."],
          g(el) {
            const s = bild(el, 340, 214, "Mensch stützt sich auf einem Sessel ab, zwei Pfeile zeigen den Druck", `<path class="lt" d="M10 202H330"/><path class="fd rand" d="M54 30H66V126H54Z"/><path class="fd rand" d="M54 126H168V138H54Z"/><path class="lt fett" d="M60 138V202M160 138V202"/>
              <path id="b" class="lt" stroke-width="18"/><g id="o"><rect x="82" y="58" width="36" height="66" rx="16" class="fp rand"/><circle cx="102" cy="38" r="17" class="fp rand"/></g><path id="a" class="lc sehrfett"/><circle id="h" r="7" class="fc rand voll" cx="112" cy="124"/>
              <path class="ld punktiert dick" d="M196 126H326"/><g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "So fest drückst du", min: 0, max: 10, wert: 4, text: (w) => (w === 0 ? "gar nicht" : w < 7 ? "leicht" : w < 10 ? "fest" : "sehr fest") }, (w) => {
              const h = Math.max(0, w - 6) * 4, sx = 104, sy = 72 - h, hx = 112, hy = 120, d = Math.hypot(hx - sx, hy - sy), arm = 33, k = Math.sqrt(Math.max(0, arm * arm - (d * d) / 4)), ex = (sx + hx) / 2 - (k * (hy - sy)) / d, ey = (sy + hy) / 2 + (k * (hx - sx)) / d;
              setze($(s, "#o"), { transform: `translate(0 ${-h})` }); setze($(s, "#a"), { d: `M${sx} ${sy}L${ex.toFixed(1)} ${ey.toFixed(1)}L${hx} ${hy}` });
              setze($(s, "#b"), { d: `M100 ${116 - h}L168 114V198H180`, style: "stroke-width:13" });
              const L = w * 6; $(s, "#p").innerHTML = w ? `${pfeil(230, 129, 230, 132 + L, "lt fett", 9)}${T(244, 160, "du drückst", "hof")}${pfeil(230, 123, 230, 120 - L, "la fett", 9)}${T(244, 92, "der Sessel", "hof")}${T(244, 108, "drückt zurück", "hof")}` : "";
              z.innerHTML = !w ? "Ohne Druck passiert nichts." : h ? "Der Druck zurück ist groß genug: <b>Du hebst ab</b>." : "Beide Pfeile sind <b>gleich lang</b>. Zum Abheben ist es noch zu wenig.";
            });
          },
        },
        {
          h: "Ein Flügel ist eine riesige Hand",
          t: ["Ein Flügel macht im Großen, was deine Hand im Kleinen macht. Er steht leicht schräg im Fahrtwind, lenkt Luft nach unten und wird dafür nach oben gedrückt. Steht er etwas schräger, wird der Druck stärker.",
            "Sogar die Luft, die oben über ihn streicht, zieht danach nach unten weg. Gerade dieser obere Teil ist wichtig. Warum, das klären wir in Teil 2. Die Kraft, die den Flügel hebt, heißt <b>Auftrieb</b>."],
          g(el) {
            const cy = 116; let l = [];
            const s = bild(el, 340, 214, "Luft strömt von rechts um einen Flügel und geht danach nach unten", `<g class="zu"></g><g id="l"></g><path id="f" class="fc rand"/><g id="d" class="voll"></g><g id="p"></g>`);
            const z = zeile(el), mal = (t) => { $(s, "#d").innerHTML = punkte(l, t, cy); };
            lauf(el, mal);
            regler(el, { name: "Flügel schräg stellen", min: 0, max: 12, wert: 5, text: (w) => `${w}°` }, (w) => {
              const a = rad(w), m0 = stau(a), L = Math.sin(a + B) / Math.sin(rad(12) + B); l = Array.from({ length: 10 }, (_, i) => linie(a, m0 + (i < 4 ? -0.22 - (3 - i) * 0.5 : 0.22 + (i - 4) * 0.48)));
              $(s, "#l").innerHTML = l.map((k) => `<path class="ld" d="${pfad(k, cy)}"/>`).join(""); setze($(s, "#f"), { d: `${pfad(fluegel(a), cy)}Z` });
              $(s, "#p").innerHTML = pfeil(186, cy - 12, 186, cy - 14 - 78 * L, "la fett", 12) + pfeil(34, 104, 34, 104 + 76 * L, "lb fett", 11) + T(198, cy - 78 * L + 2, "Auftrieb", "hof fett") + T(10, 92, "Luft hinunter", "hof");
              mal(0); z.innerHTML = w < 3 ? "Fast flach: wenig Luft hinunter, <b>wenig Auftrieb</b>." : w < 8 ? "Schräger: mehr Luft hinunter, <b>mehr Auftrieb</b>." : "Noch schräger: viel Luft hinunter, <b>viel Auftrieb</b>.";
            });
            zeile(el, "Der Flügel fliegt nach rechts. Strömung selbst gerechnet und vereinfacht, ohne Reibung. Auch ganz flach trägt er etwas, weil er gewölbt ist.");
          },
        },
        {
          h: "Oben bleibt, wer genug Luft wegdrückt",
          t: ["Das Gewicht zieht das Flugzeug hinunter, und zwar ständig. Also muss auch der Auftrieb ständig da sein. Die Flügel drücken in jeder Sekunde neue Luft nach unten.",
            "Sind Auftrieb und Gewicht gleich groß, bleibt das Flugzeug auf seiner Höhe. Die Luft trägt es dann wie der Sessel dich. Ein Unterschied bleibt: Der Sessel steht still. Luft weicht aus, darum braucht ein Flugzeug laufend frische. Deshalb muss es fliegen und kann nicht einfach stehen bleiben."],
          g(el) {
            const s = bild(el, 340, 218, "Flugzeug mit Pfeilen für Auftrieb und Gewicht", `<g class="zu"></g><g id="w"></g><g id="u" class="voll"></g><g id="f"></g><g id="p"></g>`);
            const z = zeile(el); let k = 1, y = 104, x = 0, vor = 0;
            $(s, "#f").innerHTML = flugzeug();
            const mal = (t) => {
              const d = Math.min(0.05, t - vor), ziel = 104 - (k - 1) * 34; vor = t; x += d * 46; y += (ziel - y) * (t ? Math.min(1, d * 2.5) : 1);
              setze($(s, "#f"), { transform: `translate(160 ${y.toFixed(1)}) rotate(${((y - ziel) * -0.35).toFixed(1)})` });
              $(s, "#w").innerHTML = [[0, 36], [150, 190], [290, 66]].map(([a, b]) => `<g transform="translate(${((((a - x) % 420) + 420) % 420 - 40).toFixed(1)} ${b})">${wolke}</g>`).join("");
              $(s, "#u").innerHTML = Array.from({ length: Math.round(k * 9) }, (_, i) => { const q = (i * 0.37 + t * 0.7) % 1; return `<circle cx="${(146 - ((i * 29) % 50) - q * 34).toFixed(1)}" cy="${(y + 26 + q * 62).toFixed(1)}" r="3.200" class="fb" opacity="${(1 - q * 0.8).toFixed(2)}"/>`; }).join("");
              $(s, "#p").innerHTML = pfeil(166, y - 4, 166, y - 4 - 46 * k, "la fett", 11) + T(178, y - 34 * k, "Auftrieb", "hof fett") + pfeil(166, y + 6, 166, y + 52, "lt fett", 11) + T(178, y + 50, "Gewicht", "hof fett");
            };
            regler(el, { name: "Luft nach unten", min: 4, max: 16, wert: 10, text: (w) => (w < 10 ? "zu wenig" : w === 10 ? "genau genug" : "mehr als nötig") }, (w) => { k = w / 10; z.innerHTML = w < 10 ? "Der Auftrieb ist kleiner als das Gewicht: Es <b>beginnt zu sinken</b>." : w === 10 ? "Beide Pfeile sind gleich lang: Es <b>bleibt auf gleicher Höhe</b>." : "Der Auftrieb ist größer als das Gewicht: Es <b>beginnt zu steigen</b>."; });
            lauf(el, mal);
            zeile(el, "Schematisch. Wie weit es steigt oder sinkt, ist nur angedeutet.");
          },
        },
      ],
      merk: "Ein Flügel lenkt Luft nach unten, und die Luft drückt ihn dafür nach oben. Diese Kraft heißt Auftrieb. Sie muss so groß sein wie das Gewicht.",
      frage: { f: "Ein Hubschrauber steht in der Luft still. Was müssen seine drehenden Blätter dafür tun?", a: ["Ihn leichter machen als die Luft ringsum", "Ständig neue Luft nach unten drücken", "Die Luft unter ihm gut festhalten"], r: 1, w: "Die Blätter sind schmale Flügel, die im Kreis laufen. Auch sie drücken Luft hinunter und werden dafür hinaufgedrückt. Darum bläst es unter einem Hubschrauber so stark." },
    },
    {
      titel: "Warum drückt die Luft oben weniger?",
      schritte: [
        {
          h: "Luft drückt auf alles",
          t: ["In Teil 1 hat die Luft den Flügel hinaufgedrückt. Aber wie drückt Luft überhaupt? Ihre Teilchen sausen herum und prallen überall an. Viele kleine Stöße zusammen nennt man <b>Druck</b>. Er ist enorm: auf jeden Quadratmeter wie zehn Tonnen Gewicht.",
            "Du merkst nichts davon, weil Luft von allen Seiten gleich fest drückt. Erst wenn sie auf einer Seite schwächer drückt, gewinnt die andere. Dann bewegt sich etwas."],
          g(el) {
            const r = wuerfel(11), N = 34, tl = Array.from({ length: 2 * N }, () => [r() * 2, r() * 2, 0.16 + r() * 0.2, 0.35 + r() * 0.5]), drei = (q) => { q = ((q % 2) + 2) % 2; return q > 1 ? 2 - q : q; };
            const s = bild(el, 340, 206, "Platte in der Luft, Teilchen stoßen von oben und unten dagegen", `<rect x="40" y="8" width="260" height="190" rx="8" class="fgp rand"/><g id="d" class="voll"></g><g id="a"></g><rect id="p" x="44" width="252" height="12" class="fc rand"/>`);
            const z = zeile(el); let k = 6, y = 97;
            const mal = (t) => { $(s, "#d").innerHTML = tl.map(([a, b, u, v], i) => { const oben = i < N; if (oben && i >= (N * k) / 10) return ""; const x = 48 + 244 * drei(a + t * u), h = drei(b + t * v), c = oben ? 14 + h * (y - 20) : y + 18 + h * (174 - y); return `<circle cx="${x.toFixed(1)}" cy="${c.toFixed(1)}" r="3.200" class="fb"/>`; }).join(""); };
            regler(el, { name: "Druck oben", min: 3, max: 10, wert: 6, text: (w) => (w === 10 ? "gleich wie unten" : w > 6 ? "etwas weniger" : "viel weniger") }, (w) => {
              k = w; y = 97 - (10 - w) * 4.5; setze($(s, "#p"), { y });
              $(s, "#a").innerHTML = [90, 170, 250].map((x) => druck(x, y - 1, 90, 4.4 * w) + druck(x, y + 13, -90, 44)).join("");
              z.innerHTML = w === 10 ? "Oben und unten gleich viel Druck: Die Platte <b>bleibt, wo sie ist</b>." : "Oben drückt weniger. Jetzt <b>gewinnt der Druck von unten</b> und schiebt die Platte hinauf.";
            });
            lauf(el, mal);
            zeile(el, "Die Platte ist unser Flügel. Stark übertrieben gezeichnet.");
          },
        },
        {
          h: "Auf der Kuppe wird man leicht",
          t: ["Wie bekommt man nun oben weniger Druck? Denk an eine Autofahrt über eine Kuppe. Im Bauch kribbelt es, und für einen Moment bist du leichter.",
            "Der Grund: Das Auto will geradeaus weiter, die Straße fällt aber unter ihm weg. Also drückt es dort nur noch wenig auf die Straße. In einer Mulde ist es umgekehrt, da presst es dich in den Sitz. Je schneller du fährst, desto stärker ist beides."],
          g(el) {
            const g = (x, m, b) => Math.exp(-(((x - m) / b) ** 2)), Y = (x) => 108 - 40 * g(x, 104, 44) + 34 * g(x, 240, 44), h = 2, kr = (x) => (Y(x + h) - 2 * Y(x) + Y(x - h)) / (h * h);
            const s = bild(el, 340, 212, "Auto fährt über eine Kuppe und durch eine Mulde", `<g class="zu"></g><path class="fc" d="${kurve(Y, -10, 350, 90)}V220H-10Z"/><path class="lt fett" d="${kurve(Y, -10, 350, 90)}"/>${T(104, 206, "Kuppe", "mitte aufc fett")}${T(240, 206, "Mulde", "mitte aufc fett")}<g id="p"></g><g id="a"><path class="fb rand" d="M-25 -7V-17Q-25 -21 -20 -21H-14L-7 -33H10L18 -21Q26 -20 26 -14V-7Z"/><path class="fp rand" d="M-8 -21L-4 -28H1V-21ZM5 -21V-28H8L12 -21Z"/><circle cx="-14" cy="-6" r="6" class="fl"/><circle cx="15" cy="-6" r="6" class="fl"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Auto fahren", min: 20, max: 320, schritt: 4, wert: 104, text: () => "" }, (x) => {
              const q = 1 - kr(x) * 18, n = x < 172 ? Math.min(q, 1.1) : Math.max(q, 0.92), w = (Math.atan2(Y(x + 12) - Y(x - 12), 24) * 180) / Math.PI;
              setze($(s, "#a"), { transform: `translate(${x} ${Y(x) - 2}) rotate(${w.toFixed(1)})` });
              $(s, "#p").innerHTML = druck(x, Y(x) + 6 + 26 * n, 90, 26 * n);
              z.innerHTML = n < 0.75 ? "Auf der Kuppe: Das Auto drückt <b>wenig</b> auf die Straße." : n > 1.3 ? "In der Mulde: Das Auto drückt <b>fest</b> auf die Straße." : "Hier drückt es ungefähr <b>normal</b>.";
            });
            zeile(el, "Der Pfeil zeigt, wie fest das Auto gerade auf die Straße drückt.");
          },
        },
        {
          h: "Die Luft fährt über den Flügel",
          t: ["Jetzt ist die Luft das Auto und der Flügel die Straße. Oben ist er gewölbt wie eine Kuppe. Auch die Luft will geradeaus weiter, und der Flügel fällt unter ihr weg. Also drückt sie dort weniger.",
            "Warum fliegt sie nicht einfach davon? Weil sonst ein leerer Raum bliebe. Die Luft darüber schiebt sie sofort wieder zum Flügel hin. So folgt sie der Wölbung und wird dabei nach unten gelenkt, wie in Teil 1."],
          g(el) {
            const a = 0.07, cy = 140, m0 = stau(a), l = Array.from({ length: 5 }, (_, i) => linie(a, m0 + 0.22 + i * 0.42)), v = tempo(a);
            const P = [22, 42, 62, 82, 102, 122, 142].map((g) => { const t = rad(g), [x, y] = rand(t, a), [x2, y2] = rand(t, a, R * 1.03), e = 1.0005 * R, V = v(-E + e * Math.cos(t), K + e * Math.sin(t))[2]; return [zuX(x), cy - y * S, (Math.atan2(-(y2 - y), -(x2 - x)) * 180) / Math.PI + 180, 1 - V * V]; });
            const s = bild(el, 340, 190, "Luft strömt über die gewölbte Oberseite, Pfeile zeigen den Druck", `<g class="zu"></g>${l.map((k) => `<path class="ld" d="${pfad(k, cy)}"/>`).join("")}<path class="fc rand" d="${pfad(fluegel(a), cy)}Z"/><g id="d" class="voll"></g><g id="p"></g>`);
            const z = zeile(el); let w = 6, weg = 0, vor = 0;
            lauf(el, (t) => { weg += ((t - vor) * w) / 6; vor = t; $(s, "#d").innerHTML = punkte(l, weg, cy); });
            regler(el, { name: "Tempo der Luft", min: 0, max: 10, wert: 6, text: (q) => (q === 0 ? "steht still" : q < 5 ? "langsam" : q < 8 ? "schnell" : "sehr schnell") }, (q) => {
              w = q; $(s, "#p").innerHTML = P.map(([x, y, r, c]) => druck(x, y - 1, r, grenze(46 * (1 + c * 0.0058 * q * q), 5, 56))).join("");
              z.innerHTML = !q ? "Ohne Bewegung drückt die Luft überall <b>gleich fest</b>." : q < 8 ? "Über der Wölbung werden die Pfeile <b>kürzer</b>." : "Über der Wölbung drückt die Luft <b>deutlich schwächer</b>.";
            });
            zeile(el, "Je kürzer der Pfeil, desto weniger Druck. Selbst gerechnet, Unterschiede übertrieben.");
          },
        },
        {
          h: "Unten ist es wie in der Mulde",
          t: ["Unter dem Flügel steht die schräge Unterseite der Luft im Weg. Dort wird sie gestaut und drückt fester, wie das Auto in der Mulde.",
            "Oben weniger, unten mehr: Dieser Unterschied ist der Auftrieb. Und die hinuntergelenkte Luft aus Teil 1? Das ist kein zweiter Grund, sondern dieselbe Sache von der anderen Seite. Die Luft drückt den Flügel hinauf, und der Flügel drückt die Luft hinunter."],
          g(el) {
            const cy = 112, GO = [22, 47, 72, 97, 122, 145], GU = [-34, -60, -86, -112, -138];
            const s = bild(el, 340, 218, "Flügel mit Druckpfeilen von oben und unten", `<path id="f" class="fc rand"/><g id="p"></g><g id="a"></g>`);
            const z = zeile(el);
            regler(el, { name: "Flügel schräg stellen", min: 0, max: 10, wert: 6, text: (w) => `${w}°` }, (w) => {
              const a = rad(w), v = tempo(a), L = Math.sin(a + B) / Math.sin(rad(10) + B);
              setze($(s, "#f"), { d: `${pfad(fluegel(a), cy)}Z` });
              $(s, "#p").innerHTML = [...GO, ...GU].map((g) => { const t = rad(g), [x, y] = rand(t, a), [x2, y2] = rand(t, a, R * 1.03), e = 1.0005 * R, V = v(-E + e * Math.cos(t), K + e * Math.sin(t))[2], c = 1 - V * V; return druck(zuX(x), cy - y * S, (Math.atan2(-(y2 - y), -(x2 - x)) * 180) / Math.PI + 180, grenze(40 * (1 + c * (c < 0 ? 0.38 : 0.9)), 6, 62)); }).join("");
              $(s, "#a").innerHTML = pfeil(304, 150, 304, 150 - 96 * L, "la fett", 12) + T(304, 170, "Auftrieb", "mitte fett hof");
              z.innerHTML = w < 2 ? "Kaum schräg: Der Unterschied ist klein, es bleibt <b>wenig Auftrieb</b>." : w < 7 ? "Oben kurze Pfeile, unten lange: Das ergibt <b>Auftrieb</b>." : "Schräger gestellt wird der Unterschied größer, also <b>mehr Auftrieb</b>.";
            });
            zeile(el, "Selbst gerechnet, Unterschiede übertrieben gezeichnet.");
          },
        },
        {
          h: "Die Luft trifft sich hinten nicht wieder",
          t: ["Vielleicht kennst du diese Erklärung: Oben ist der Weg länger, darum muss die Luft schneller sein, damit beide Hälften hinten gleichzeitig ankommen. Das ist falsch. Nichts zwingt getrennte Luft, sich wieder zu treffen.",
            "Schneller ist sie oben wirklich, aber aus einem anderen Grund: Sie strömt von vorne in den Bereich mit wenig Druck hinein und wird dabei beschleunigt. Darum ist sie sogar früher hinten als die untere."],
          g(el) {
            const a = 0.07, cy = 104, m0 = stau(a), l = Array.from({ length: 11 }, (_, i) => linie(a, m0 + (i - 4.5) * 0.34, -4, 5.1)), oben = l.map((_, i) => i > 4), hk = zuX(fluegel(a)[0][0]), ende = l[3].find(([x]) => x > 2.05)[2];
            const s = bild(el, 340, 200, "Luftteilchen starten gleichzeitig vor dem Flügel", `<g class="zu"></g><g transform="translate(28 0)">${l.map((k) => `<path class="ld" d="${pfad(k, cy)}"/>`).join("")}<path class="lt" stroke-dasharray="5 4" d="M${hk} 20V188"/><path class="fc rand" d="${pfad(fluegel(a), cy)}Z"/><g id="d"></g></g>${T(hk + 28, 14, "hinten", "klein mitte hof")}`);
            const z = zeile(el); let art = 0, zeit = 0.75;
            const mal = () => {
              const p = l.map((k) => (art ? bei(k, 0.65 + zeit * (ende - 0.65)) : bei(k, -3.4 + zeit * 5.45, 0))).map(([x, y]) => [zuX(x), cy - y * S]), teil = (o) => p.filter((_, i) => oben[i] === o), strich = (q, f, c) => `<path class="${c} fett" d="M${q.map((e) => e.map((n) => n.toFixed(1)).join(" ")).join("L")}"/><g class="voll">${q.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" class="${f} rand"/>`).join("")}</g>`;
              $(s, "#d").innerHTML = strich(teil(true), "fb", "lb") + strich(teil(false), "fp", "lt");
              z.innerHTML = zeit < 0.3 ? "Alle Teilchen starten <b>gleichzeitig</b>." : art ? (zeit < 0.85 ? "Die obere Luft zieht <b>davon</b>." : "Oben ist sie <b>längst vorbei</b>, unten kommt sie erst an.") : zeit < 0.95 ? "So wird es oft erzählt: Beide bleiben <b>gleichauf</b>." : "Angeblich kommen beide zugleich an. <b>Das stimmt nicht.</b>";
            };
            wahl(el, ["Der Irrtum", "Wirklich"], (i) => { art = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 100, wert: 75, text: (w) => (w < 5 ? "Start" : w > 95 ? "hinten" : "unterwegs") }, (w) => { zeit = w / 100; mal(); });
            zeile(el, "Vereinfachte Strömung ohne Reibung, selbst gerechnet.");
          },
        },
      ],
      merk: "Über dem Flügel muss die Luft einer Wölbung folgen, wie ein Auto über eine Kuppe, und drückt deshalb weniger. Unten drückt sie fester. Der Unterschied hebt den Flügel.",
      frage: { f: "Du bastelst einen Flügel aus flachem Karton. Der Weg ist oben und unten gleich lang. Kann er tragen?", a: ["Ja, wenn er schräg im Fahrtwind steht", "Nein, dafür muss er oben gewölbt sein", "Nein, oben ist die Luft nicht schneller"], r: 0, w: "Der längere Weg war ja nur der Irrtum. Auch ein flaches Brett lenkt Luft nach unten, wenn es schräg steht, genau wie deine Hand. Die Wölbung macht es nur besser." },
    },
    {
      titel: "Wie startet und lenkt es?",
      schritte: [
        {
          h: "Ohne Tempo kein Auftrieb",
          t: ["Denk an die Hand im Autofenster. Im Stau kannst du sie kippen, wie du willst, es passiert nichts. Erst auf der Autobahn reißt es sie richtig hinauf. So ist es auch beim Flügel: Er muss schnell durch die Luft.",
            "Dafür sind die Triebwerke da. Sie heben das Flugzeug nicht, sie schieben es nach vorne. Der Fahrtwind an den Flügeln erledigt den Rest. Verkehrsflugzeuge heben meist erst bei 250 bis 280 km/h ab."],
          g(el) {
            let v = 0, x = 0, vor = 0;
            const s = bild(el, 340, 214, "Flugzeug rollt auf der Startbahn, Pfeile zeigen Auftrieb und Gewicht", `<g class="zu"></g><rect x="-10" y="150" width="360" height="74" class="fd"/><path class="lt" d="M-10 150H350"/><g id="m"></g><g transform="translate(150 116)">${flugzeug(0, true)}</g><g id="p"></g>`);
            const z = zeile(el);
            lauf(el, (t) => { x = (x + (t - vor) * v * 1.6) % 80; vor = t; $(s, "#m").innerHTML = [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${(i * 80 - x - 40).toFixed(1)}" y="196" width="40" height="7" class="fp"/>`).join(""); });
            regler(el, { name: "Tempo", min: 0, max: 260, schritt: 10, wert: 130, text: (w) => `${w} km/h` }, (w) => {
              v = w; const L = 0.7 * (w / 260) ** 2, a = 68 * L;
              $(s, "#p").innerHTML = pfeil(152, 120, 152, 120 + 68, "lt fett", 11) + T(164, 184, "Gewicht", "fett") + (a > 5 ? pfeil(152, 108, 152, 108 - a, "la fett", Math.min(11, a * 0.6)) + T(164, 92 - a * 0.6, "Auftrieb", "fett hof") : "") + (w ? pfeil(244, 116, 308, 116, "lc fett", 11) + T(276, 104, "Schub", "mitte hof") : "");
              z.innerHTML = !w ? "Es steht. Kein Fahrtwind, <b>kein Auftrieb</b>." : w < 260 ? `Die Flügel tragen <b>${Math.round(L * 100)} Prozent</b> des Gewichts, den Rest tragen die Räder.` : "Schon <b>70 Prozent</b>. Was noch fehlt, holt der nächste Schritt.";
            });
            zeile(el, "Erfundenes Beispiel. Doppeltes Tempo heißt viermal so viel Auftrieb.");
          },
        },
        {
          h: "Eine Klappe am Heck hebt die Nase",
          t: ["Bei der Hand hilft Kippen, beim Flugzeug auch. Dafür sitzt ganz hinten eine bewegliche Klappe, das <b>Höhenruder</b>. Klappt es hinauf, lenkt es dort Luft nach oben. Also geht das Heck hinunter und die Nase hinauf.",
            "Jetzt stehen die großen Flügel schräger im Fahrtwind. Wie schräg, das heißt <b>Anstellwinkel</b>. Sie lenken mehr Luft nach unten, der Auftrieb wächst, und das Flugzeug hebt ab."],
          g(el) {
            let x = 0, vor = 0;
            const s = bild(el, 340, 222, "Flugzeug hebt die Nase, weil die Klappe am Heck hinaufgeht", `<g class="zu"></g><rect x="-10" y="176" width="360" height="56" class="fd"/><path class="lt" d="M-10 176H350"/><g id="m"></g><g id="f"></g><g id="p"></g>`);
            const z = zeile(el);
            lauf(el, (t) => { x = (x + (t - vor) * 420) % 80; vor = t; $(s, "#m").innerHTML = [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${(i * 80 - x - 40).toFixed(1)}" y="200" width="40" height="7" class="fp"/>`).join(""); });
            regler(el, { name: "Klappe am Heck", min: 0, max: 12, wert: 4, text: (w) => (w === 0 ? "gerade" : w < 7 ? "etwas hinauf" : "weit hinauf") }, (w) => {
              const L = 0.7 + w * 0.05, hoch = Math.max(0, L - 1) * 130, y = 142 - hoch, d = [-w, -16, 34], a = rad(w), dx = -66 + 16, dy = 0 - 34, hx = 150 - 16 + dx * Math.cos(a) + dy * Math.sin(a), hy = y + 34 - dx * Math.sin(a) + dy * Math.cos(a);
              $(s, "#f").innerHTML = `<g transform="translate(150 ${y}) rotate(${d.join(" ")})">${flugzeug(w * 2.6, true)}</g>`;
              $(s, "#p").innerHTML = pfeil(156, y - 6, 156, y - 8 - 66 * L, "la fett", 11) + T(168, y - 56 * L, "Auftrieb", "fett hof") + pfeil(156, y + 6, 156, y + 74, "lt fett", 11) + T(168, y + 74, "Gewicht", "fett") + (w ? pfeil(hx - 18, hy - 4, hx - 30 - w * 0.8, hy - 14 - w * 2.4, "lb dick", 9) + T(hx - 36, hy - 30 - w * 2.4, "Luft hinauf", "klein mitte hof") : "");
              z.innerHTML = !w ? "Klappe gerade, Nase unten: Die Flügel tragen erst <b>70 Prozent</b>." : w < 6 ? `Die Nase geht hinauf, die Flügel tragen schon <b>${Math.round(L * 100)} Prozent</b>.` : w === 6 ? "<b>100 Prozent:</b> Die Räder tragen nichts mehr. Ein wenig mehr, und es fliegt." : "Mehr Auftrieb als Gewicht: <b>Es hebt ab</b>.";
            });
            zeile(el, "Erfundenes Beispiel bei gleichbleibendem Tempo. Klappe übertrieben groß.");
          },
        },
        {
          h: "Zu steil, und die Luft reißt ab",
          t: ["Warum dann nicht noch steiler? Weil die Luft oben der Kurve um den Flügel nur bis zu einem gewissen Winkel folgen kann. Meist ist bei etwa 15 Grad Schluss.",
            "Dann löst sie sich und wirbelt nur mehr durcheinander. Der Auftrieb bricht ein. Das heißt <b>Strömungsabriss</b>. Dagegen hilft, was zuerst verkehrt klingt: Nase hinunter. Damit wird der Winkel wieder kleiner, und die Luft legt sich wieder an."],
          g(el) {
            const cy = 110; let l = [], ab = false;
            const s = bild(el, 340, 208, "Luft strömt um einen Flügel und löst sich bei zu steilem Winkel oben ab", `<g class="zu"></g><g id="l"></g><g id="w"></g><path id="f" class="fc rand"/><g id="d" class="voll"></g><g id="p"></g>`);
            const z = zeile(el);
            const mal = (t) => { $(s, "#d").innerHTML = punkte(l, t, cy); $(s, "#w").innerHTML = ab ? [[162, 82, 15], [118, 96, 19], [66, 110, 21]].map(([x, y, r], i) => `<path class="lb dick" transform="translate(${x} ${y}) rotate(${(-t * 150 + i * 90).toFixed(0)})" d="M0 0a${r * 0.25} ${r * 0.25} 0 0 1 ${r * 0.5} 0a${r * 0.45} ${r * 0.45} 0 0 1 ${-r * 0.9} 0a${r * 0.65} ${r * 0.65} 0 0 1 ${r * 1.3} 0"/>`).join("") : ""; };
            lauf(el, mal);
            regler(el, { name: "Anstellwinkel", min: 0, max: 22, wert: 10, text: (w) => `${w}°` }, (w) => {
              const a = rad(w), m0 = stau(a), L = w > 15 ? 0.6 - (w - 15) * 0.02 : Math.sin(a + B) / Math.sin(rad(15) + B); ab = w > 15;
              l = Array.from({ length: 11 }, (_, i) => linie(a, m0 + (i < 4 ? -0.2 - (3 - i) * 0.5 : 0.2 + (i - 4) * 0.46)));
              if (ab) l = l.map((k) => { const m = k.findIndex(([x]) => x > -1.1); if (k[0][1] < m0) return k; let g = 0; k.forEach(([, y], i) => { if (i < m + 12 && y > k[g][1]) g = i; }); const [gx, gy] = k[g]; return k.map(([x, y, t], i) => (i > g ? [x, Math.max(y, gy - (x - gx) * 0.05), t] : [x, y, t])); });
              $(s, "#l").innerHTML = l.map((k) => `<path class="ld" d="${pfad(k, cy)}"/>`).join(""); setze($(s, "#f"), { d: `${pfad(fluegel(a), cy)}Z` });
              $(s, "#p").innerHTML = pfeil(304, 168, 304, 168 - 118 * L, "la fett", 12) + T(304, 188, "Auftrieb", "mitte fett hof");
              mal(0); z.innerHTML = ab ? "<b>Strömungsabriss:</b> Oben sind nur mehr Wirbel, der Auftrieb bricht ein." : w < 10 ? "Die Luft folgt dem Flügel brav. Steiler heißt noch <b>mehr Auftrieb</b>." : "Viel Auftrieb, aber <b>nahe an der Grenze</b>.";
            });
            zeile(el, "Der Abriss ist schematisch. Der genaue Winkel hängt vom Flügel ab.");
          },
        },
        {
          h: "In die Kurve legt es sich hinein",
          t: ["Ein Auto lenkt mit Reifen, die sich am Asphalt festhalten. In der Luft gibt es nichts zum Festhalten. Darum kippt das Flugzeug zur Seite.",
            "Das machen zwei Klappen außen an den Flügeln, die <b>Querruder</b>. Geht rechts eine hinauf und links eine hinunter, trägt der linke Flügel mehr und steigt. Das Flugzeug neigt sich nach rechts. Der Auftrieb zeigt jetzt schräg und zieht es in die Rechtskurve."],
          g(el) {
            const o = (x) => 8 - (18 * x) / 92, u = (x) => 20 - (26 * x) / 92, cy = 132;
            const s = bild(el, 340, 226, "Flugzeug von hinten, geneigt, mit Pfeilen für Auftrieb und Gewicht", `<g class="zu"></g><g id="f"></g><g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Neigung", min: -35, max: 35, schritt: 5, wert: 20, text: (w) => (w ? `${Math.abs(w)}° nach ${w > 0 ? "rechts" : "links"}` : "gerade") }, (w) => {
              const a = rad(w), cx = 170 + w * 0.7, h = (Math.abs(w) / 35) * 15, r = w > 0 ? 1 : -1, L = 62 / Math.cos(a), x = cx + L * Math.sin(a), y = cy - 62;
              const kl = w ? `<path class="fa rand" d="M${r * 50} ${o(50)}L${r * 82} ${o(82)}V${o(82) - h}L${r * 50} ${o(50) - h}Z"/><path class="fa rand" d="M${-r * 50} ${u(50)}L${-r * 82} ${u(82)}V${u(82) + h}L${-r * 50} ${u(50) + h}Z"/>` : "";
              $(s, "#f").innerHTML = `<g transform="translate(${cx} ${cy}) rotate(${w})">${kl}<path class="fc rand" d="M-92 -10L0 8L92 -10V-6L0 20L-92 -6Z"/><path class="fd rand" d="M-3 -14L0 -52L3 -14Z"/><path class="fc rand" d="M-30 -22H30V-18H-30Z"/><circle r="17" class="fp rand"/></g>`;
              $(s, "#p").innerHTML = pfeil(cx, cy, cx, cy + 62, "lt fett", 11) + T(cx - 12 * r, cy + 78, "Gewicht", `${w > 0 ? "ende" : ""} hof fett`) + pfeil(cx, cy, x, y, "la fett", 11) + T(x + (w < 0 ? -8 : 8), y - 8, "Auftrieb", `${w < 0 ? "ende" : ""} hof fett`) + (w ? pfeil(cx + r * 108, cy + 58, cx + r * 136, cy + 58, "lc fett", 11) + T(cx + r * 122, cy + 46, "Kurve", "klein mitte hof") : "");
              z.innerHTML = !w ? "Gerade: Der Auftrieb zeigt genau hinauf, es geht <b>geradeaus</b>." : `Der Auftrieb zeigt schräg nach ${w > 0 ? "rechts" : "links"}. Das Flugzeug fliegt eine <b>${w > 0 ? "Rechtskurve" : "Linkskurve"}</b>.`;
            });
            zeile(el, "Blick von hinten. Vereinfacht: In Wirklichkeit gehen die Klappen wieder gerade, sobald die Neigung passt.");
          },
        },
        {
          h: "Langsam landen mit mehr Wölbung",
          t: ["Zum Landen soll ein Flugzeug langsam sein. Weniger Tempo heißt aber weniger Auftrieb, es würde zu früh sinken. Die Lösung sind große Klappen hinten an den Flügeln, die <b>Landeklappen</b>.",
            "Fahren sie aus, ist der Flügel stärker gewölbt und lenkt die Luft steiler nach unten. So trägt er auch bei wenig Tempo. Ein Jumbo setzt damit bei etwa 270 km/h auf. Ohne Klappen müssten es fast 400 sein."],
          g(el) {
            let k = 0.5, weg = 0, vor = 0;
            const s = bild(el, 340, 214, "Flügel im Querschnitt mit ausfahrbarer Klappe", `<g class="zu"></g><path id="l" class="ld"/><g id="d" class="voll"></g><g id="k"><path class="fa rand" d="M4 -5Q10 -1 4 5L-54 7Q-30 -6 4 -5Z"/></g><path class="fc rand" d="M270 92C270 76 240 68 208 70C176 72 146 84 122 96L128 101C154 98 186 106 222 106C252 106 270 102 270 92Z"/><text id="t" x="330" y="172" class="gross ende hof"></text>${T(330, 192, "so schnell muss es sein", "klein ende hof")}`);
            const z = zeile(el), R1 = [[-1, 8], [-1, 30], [-1, 52], [1, 10], [1, 32], [1, 54]];
            const Y = (x, [o, a]) => { const g = Math.exp(-(((x - 218) / 62) ** 2)) * Math.exp(-a / 60), n = Math.max(0, 250 - x), q = Math.max(0, 132 - x); return 92 + o * a + (o < 0 ? -20 * g : 10 * g) + (n * 0.07 + q * (0.08 + 0.55 * k) * (1 - Math.exp(-q / 30))) * Math.exp(-a / 150); };
            lauf(el, (t) => { weg += (t - vor) * (130 - 42 * k); vor = t; $(s, "#d").innerHTML = R1.map((r, n) => { let o = ""; for (let x = 352 - ((weg + n * 17) % 44); x > -8; x -= 44) o += `<circle cx="${x.toFixed(1)}" cy="${Y(x, r).toFixed(1)}" r="3.200" class="fb"/>`; return o; }).join(""); });
            regler(el, { name: "Landeklappen", min: 0, max: 10, wert: 5, text: (w) => (w === 0 ? "eingefahren" : w < 10 ? "halb draußen" : "ganz draußen") }, (w) => {
              k = w / 10; const v = Math.round(400 / Math.sqrt(1 + 1.19 * k) / 10) * 10;
              setze($(s, "#k"), { transform: `translate(${176 - Math.min(1, k * 2) * 54} ${94 + k * 8}) rotate(${-36 * k})` }); setze($(s, "#l"), { d: R1.map((r) => kurve((x) => Y(x, r), -6, 346, 50)).join("") });
              $(s, "#t").textContent = `${v} km/h`;
              z.innerHTML = !w ? "Klappen drinnen: wenig Wölbung, es braucht <b>viel Tempo</b>." : w < 10 ? "Mehr Wölbung, die Luft geht steiler hinunter. Es reicht <b>weniger Tempo</b>." : "Ganz draußen: Jetzt trägt der Flügel <b>auch langsam</b> genug.";
            });
            zeile(el, "Werte für einen Jumbo. Die zwei Endwerte stammen aus einer Quelle, dazwischen ist gerechnet.");
          },
        },
      ],
      paare: [["Auftrieb", "Kraft, die den Flügel nach oben drückt"], ["Anstellwinkel", "So schräg steht der Flügel im Fahrtwind"], ["Strömungsabriss", "Passiert, wenn der Flügel zu steil steht"], ["Querruder", "Neigen das Flugzeug in die Kurve"]],
      merk: "Die Triebwerke machen Tempo, die Flügel machen daraus Auftrieb. Gelenkt wird mit Klappen: Sie lenken Luft um, und der Teil, an dem sie sitzen, geht in die Gegenrichtung.",
      frage: { f: "Ein Flugzeug fliegt zu langsam und sinkt. Die Nase wird immer steiler hinaufgezogen. Was droht?", a: ["Der Auftrieb wächst einfach weiter", "Die Triebwerke ziehen es hinunter", "Die Luft löst sich oben vom Flügel"], r: 2, w: "Ab einem gewissen Winkel kann die Luft dem Flügel nicht mehr folgen, und der Auftrieb bricht ein. Dann muss die Nase hinunter, auch wenn sich das falsch anfühlt." },
    },
  ],
  quellen: [
    ["Universität Cambridge, Holger Babinsky: How do wings work?", "https://www3.eng.cam.ac.uk/outreach/Project-resources/Wind-turbine/howwingswork.pdf"],
    ["NASA: Incorrect Theory of Lift", "https://www.grc.nasa.gov/WWW/K-12/VirtualAero/BottleRocket/airplane/wrong1.html"],
    ["DLR: Das Geheimnis des Fliegens", "https://www.dlr.de/de/next/luftfahrt/faszination-fliegen/das-geheimnis-des-fliegens"],
    ["ingenieur.de: Warum fliegen Flugzeuge?", "https://www.ingenieur.de/technik/fachbereiche/rekorde/alles-physik-warum-fliegen-flugzeuge/"],
    ["Aero International: Wie schnell fliegt ein Flugzeug?", "https://www.aerointernational.de/aviation/wie-schnell-fliegt-ein-flugzeug-alle-geschwindigkeiten-im-ueberblick.html"],
    ["Planet Wissen: So startet und landet ein Flugzeug", "https://www.planet-wissen.de/technik/luftfahrt/fliegen_nach_dem_vorbild_der_natur/pwiewarumfliegteinflugzeug100.html"],
    ["Airbus: A380 Facts and Figures", "https://www.airbus.com/sites/g/files/jlcbta136/files/2022-01/EN-Airbus-A380-Facts-and-Figures-January-2022.pdf"],
    ["Last pro Quadratmeter, Gewicht und Druck der Luft (Normatmosphäre), gezeichnete Strömung: eigene Rechnung", ""],
  ],
};
