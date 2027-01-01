import { $, $$, bild, zeile, regler, wahl, lauf, ruhig, setze, tippbar, zahl, grenze, T } from "../grafik.js";

/* ---- Bausteine, die überall gleich aussehen ---- */
const f1 = (v) => Number(v).toFixed(1), rad = (g) => (g * Math.PI) / 180;
const sat = (f) => `<rect x="-24" y="-6" width="14" height="12" class="fc rand"/><rect x="10" y="-6" width="14" height="12" class="fc rand"/><path class="ld" d="M-17 -6V6M17 -6V6"/><rect x="-10" y="-9" width="20" height="17" rx="3" class="${f} rand"/><path class="fp rand" d="M-6 14Q0 6 6 14Z"/>`;
const handy = (x, y, g = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${g})"><rect x="-10" y="-36" width="20" height="36" rx="4" class="fl"/><rect x="-7" y="-32" width="14" height="26" class="fgp"/><circle cy="-19" r="4" class="fa"/></g>`;
const mensch = (x, y, k = "b") => `<g transform="translate(${x} ${y})"><circle cy="-43" r="8" class="fp rand"/><path class="f${k} rand" d="M-9 -14V-26Q-9 -34 0 -34T9 -26V-14ZM-8 -14H8V0H2V-10H-2V0H-8Z"/></g>`;
const pin = (x, y, g = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${g})"><path class="fa rand voll" d="M0 0C-13 -18 -15 -25 -15 -31a15 15 0 0 1 30 0C15 -25 13 -18 0 0Z"/><circle cy="-31" r="6" class="fp"/></g>`;
const frage = (x, y) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="13" class="fp rand"/>${T(f1(x), f1(y + 5), "?", "mitte fett")}`;
// Schallbogen, nach links offen gezeichnet
const bogen = (x, y, r, k = "lb dick") => `<path class="${k}" d="M${f1(x + r * 0.3)} ${f1(y - r)}Q${f1(x - r * 0.55)} ${f1(y)} ${f1(x + r * 0.3)} ${f1(y + r)}"/>`;

/* ---- Stadtplan für Teil 2: 84 Einheiten sind 500 Meter ---- */
const M = 500 / 84, K = [102, 116], B = [233.6, 116], r1 = 84, r2 = 100.8, r3 = 67.2, O = [156, 51.65], U = [156, 180.35], R = [U[0] + r3 * Math.cos(rad(25)), U[1] + r3 * Math.sin(rad(25))];
const plan = (id) => `<clipPath id="gps-${id}"><rect width="340" height="236" rx="10"/></clipPath>`, grund = `<rect width="340" height="236" class="fd"/><path class="lp sehrfett" d="M-6 84Q80 70 156 92T350 60M62 -6Q76 90 44 150T60 242M290 -6Q262 90 300 150T286 242"/>`;
const kirche = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})"><path class="fp rand" d="M-16 14V-2L2 -10L16 -2V14Z"/><path class="fp rand" d="M-16 14V-10H-4V14Z"/><path class="fa rand" d="M-18 -10L-10 -26L-2 -10Z"/><path class="lt dick" d="M-10 -34V-26M-13 -31H-7"/></g>`;
const bahnhof = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})"><rect x="-14" y="-18" width="28" height="30" rx="7" class="fb rand"/><rect x="-9" y="-13" width="18" height="11" rx="2" class="fp rand"/><circle cx="-7" cy="5" r="2.600" class="fl"/><circle cx="7" cy="5" r="2.600" class="fl"/><path class="lt dick" d="M-9 12L-14 19M9 12L14 19M-12 17H12"/></g>`;
const rathaus = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})"><path class="fc rand" d="M-20 -4L0 -18L20 -4Z"/><path class="fp rand" d="M-17 -4H17V14H-17Z"/><path class="lt dick" d="M-9 -2V13M0 -2V13M9 -2V13"/></g>`;
const weit = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export const karte = {
  id: "gps", kat: "technik", titel: "Wie weiß GPS, wo ich bin?", kurz: "GPS",
  deckel: `<circle cx="76" cy="128" r="58" class="fb rand"/><path class="fd" d="M34 106q16 -28 42 -26t28 18q-12 22 -38 20t-32 -12ZM82 136q22 -6 32 8t-14 28 -22 -10 4 -26Z"/><path class="fa rand" d="M70 138C48 108 44 98 44 86a26 26 0 0 1 52 0C96 98 92 108 70 138Z"/><circle cx="70" cy="86" r="10" class="fp rand"/><path class="lc fett" d="M140 80A35 35 0 0 1 118 60M136 93A49 49 0 0 1 105 66"/><g transform="translate(150 46) rotate(35)"><rect x="-46" y="-13" width="28" height="26" class="fc rand"/><rect x="18" y="-13" width="28" height="26" class="fc rand"/><rect x="-18" y="-18" width="36" height="36" rx="5" class="fa rand"/></g>`,
};

export default {
  einstieg: "Dein Handy findet dich unter freiem Himmel meist auf ein paar Meter genau. Dabei schickt es für GPS nichts ins All. Es hört nur zu und schaut auf die Uhr. Wie kann das reichen?",
  schaetz: { f: "Eine Uhr geht nur eine Millionstelsekunde falsch. Um wie viele Meter verschätzt sich GPS dann bei der Entfernung?", min: 0, max: 1000, schritt: 10, r: 300, e: "Meter", w: "Rund 300 Meter. So weit kommt ein Funksignal in einer Millionstelsekunde. Warum die Uhr so wichtig ist, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Woher kennt das Handy die Entfernung?",
      schritte: [
        {
          h: "Beim Gewitter machst du es selbst",
          t: ["Es blitzt, und du zählst die Sekunden bis zum Donner. So schätzt du, wie weit das Gewitter weg ist. Den Blitz siehst du praktisch sofort. Der Donner braucht Zeit, denn Schall schafft in drei Sekunden etwa einen Kilometer.",
            "Zählst du bis sechs, ist das Gewitter also rund zwei Kilometer entfernt. Aus Zeit wird Entfernung. Genau so misst auch GPS."],
          g(el) {
            const s = bild(el, 340, 200, "Gewitterwolke, der Donner läuft zu einer Person", `<g class="zu"></g><path class="lt fett" d="M-4 166H344"/>${mensch(40, 164)}<g id="w"><path id="b" class="fc rand" d="M4 62L-14 106H0L-8 150L20 92H6L16 62Z"/><path class="fd rand" d="M-34 64Q-46 62 -44 48T-26 36Q-22 18 -2 20T24 34Q44 34 44 50T30 64Z"/></g><g id="d"></g><path id="l" class="lt"/><text id="k" y="193" class="mitte fett"></text>`);
            const z = zeile(el); let n = 3, t0 = 0, jetzt = 0;
            const mal = (t) => { jetzt = t; const q = ruhig() ? n * 0.6 : (t - t0) % (n + 1.6), x = 40 + 17.5 * n, da = q >= n; setze($(s, "#b"), { opacity: q < 0.35 || ruhig() ? 1 : 0.15 }); $(s, "#d").innerHTML = da ? bogen(62, 126, 16, "la fett") + bogen(74, 126, 22, "la fett") : bogen(x - ((x - 62) * q) / n, 126, 18, "lb fett"); const neu = da ? `<b>Donner!</b> ${n} ${n === 1 ? "Sekunde" : "Sekunden"} nach dem Blitz.` : `Geblitzt hat es. Der Donner ist noch unterwegs: <b>${Math.floor(q)}</b>`; if (mal.alt !== neu) z.innerHTML = mal.alt = neu; };
            regler(el, { name: "Sekunden bis zum Donner", min: 4, max: 14, wert: 6, text: (w) => `${w}` }, (w) => { n = w; t0 = jetzt; const x = 40 + 17.5 * w; setze($(s, "#w"), { transform: `translate(${x} 0)` }); setze($(s, "#l"), { d: `M40 178H${x}M40 173V183M${x} 173V183` }); const k = $(s, "#k"); setze(k, { x: 40 + (x - 40) / 2 }); k.textContent = `${zahl(w * 0.343, 1)} km`; mal(jetzt); });
            lauf(el, mal);
            zeile(el, "Der Bogen ist der Donner. Er läuft hier in echter Zeit.");
          },
        },
        {
          h: "Ohne Blitz muss der Ruf die Uhrzeit sagen",
          t: ["Beim Gewitter sagt dir der Blitz, wann du zu zählen beginnst. Was, wenn es keinen gibt? Dann hilft ein Freund mit Uhr. Er steht auf einem Hügel und ruft: „Es ist genau 12 Uhr!“",
            "Zeigt deine Uhr schon drei Sekunden nach 12, wenn du das hörst, war der Ruf drei Sekunden unterwegs. Der Freund ist also einen Kilometer weg. Das klappt nur, wenn beide Uhren genau gleich gehen. Merk dir das für Teil 2."],
          g(el) {
            const uhr = (id, x, y) => `<rect x="${x - 47}" y="${y}" width="94" height="32" rx="7" class="fp rand"/><text id="${id}" x="${x}" y="${y + 22}" class="mittel mitte fett">12:00:00</text>`;
            const s = bild(el, 340, 208, "Freund auf einem Hügel ruft die Uhrzeit, du schaust auf deine Uhr", `<g class="zu"></g><path class="lt fett" d="M-4 200H344"/>${mensch(54, 198)}${uhr("u", 54, 76)}${T(54, 68, "deine Uhr", "klein mitte")}<g id="f"><path class="fd rand" d="M-44 200Q-16 150 0 150T44 200Z"/>${mensch(0, 152, "a")}<path class="fp rand" d="M-52 42H52V78H8L0 91L-6 78H-52Z"/>${T(0, 66, "12:00:00", "mittel mitte fett")}</g><g id="r"></g>`), z = zeile(el);
            let x = 200; lauf(el, (t) => { $(s, "#r").innerHTML = [0, 1, 2].map((i) => { const q = (t * 0.25 + i / 3) % 1, X = x - 22 - q * (x - 100); return bogen(X, 126 + q * 30, 9 + q * 6, "lb fett"); }).join(""); });
            regler(el, { name: "Entfernung", min: 1, max: 4, wert: 1, text: (w) => `${w} km` }, (w) => { x = 138 + w * 37; setze($(s, "#f"), { transform: `translate(${x} 0)` }); $(s, "#u").textContent = `12:00:${String(w * 3).padStart(2, "0")}`; z.innerHTML = `Der Ruf kommt an, wenn deine Uhr 12:00:${String(w * 3).padStart(2, "0")} zeigt. Er war <b>${w * 3} Sekunden</b> unterwegs.`; });
          },
        },
        {
          h: "Satelliten rufen ohne Pause",
          t: ["Bei GPS sind die Freunde <b>Satelliten</b>. Rund 30 davon kreisen um die Erde. Jeder funkt ununterbrochen, wie spät es bei ihm ist und wo er gerade fliegt.",
            "Dein Handy antwortet nicht, es hört nur zu. Der Satellit weiß also gar nicht, dass es dich gibt. Darum können beliebig viele Handys gleichzeitig mithören, und darum funktioniert GPS auch im Funkloch. Nur die Landkarte muss dann schon am Handy gespeichert sein."],
          g(el) {
            const X = [50, 130, 210, 290], ein = [true, false, false, false];
            const s = bild(el, 340, 222, "Ein Satellit funkt die Uhrzeit, unten sind vier Handys zum Antippen", `<g class="zu"></g><g id="w"></g><path class="lt fett" d="M-4 208H344"/><g transform="translate(82 42) scale(1.500)">${sat("fa")}</g><path class="fp rand" d="M150 12H322V62H150V46L128 42L150 34Z"/>${T(236, 32, "Ich bin hier. Es ist", "klein mitte")}<text id="u" x="236" y="53" class="mittel mitte fett"></text>${X.map((x) => `<g class="h"><rect x="${x - 36}" y="122" width="72" height="92" fill="transparent"/><rect x="${x - 21}" y="130" width="42" height="74" rx="8" class="fl"/><rect x="${x - 16}" y="138" width="32" height="56" rx="2" class="sch"/><text x="${x}" y="171" class="klein mitte fett"></text></g>`).join("")}`), z = zeile(el);
            const mal = () => { const n = ein.filter(Boolean).length; $$(s, ".h").forEach((h, i) => { const a = ein[i]; setze($(h, ".sch"), { class: `sch ${a ? "fb" : "fd"}` }); const t = $(h, "text"); setze(t, { class: `klein mitte fett ${a ? "aufb" : ""}` }); t.textContent = a ? "hört" : "aus"; }); z.innerHTML = n ? `<b>${n} ${n === 1 ? "Handy hört" : "Handys hören"}</b> zu. Der Satellit merkt davon nichts.` : "Keiner hört zu. Der Satellit <b>ruft trotzdem</b> weiter."; };
            tippbar(s, ".h", (i) => { ein[i] = !ein[i]; mal(); }); mal();
            lauf(el, (t) => { $(s, "#w").innerHTML = [0, 1, 2, 3].map((i) => { const q = (t * 0.22 + i / 4) % 1; return `<circle cx="82" cy="52" r="${f1(20 + q * 250)}" class="lb dick" opacity="${f1(1 - q * 0.7)}"/>`; }).join(""); $(s, "#u").textContent = `12:00:${String(Math.floor(t) % 60).padStart(2, "0")}`; });
            zeile(el, "Tipp die Handys an. Echte Satelliten wiederholen ihren Ruf viel öfter.");
          },
        },
        {
          h: "Der Ruf ist so schnell wie Licht",
          t: ["Der Ruf ist Funk, kein Schall. Und Funk ist so schnell wie Licht: rund 300.000 Kilometer pro Sekunde. In einer einzigen Sekunde käme er mehr als siebenmal um die Erde.",
            "Die Satelliten fliegen zwar in 20.200 Kilometer Höhe. Trotzdem ist ihr Ruf in weniger als einer Zehntelsekunde da. Das Handy vergleicht: Wann wurde gerufen, und wie spät ist es jetzt? Je größer der Unterschied, desto weiter weg ist der Satellit."],
          g(el) {
            // Echte Verhältnisse: Erdradius 6.371 km, Bahnradius 26.571 km
            const E = 6371, H = 26571, k = 40 / E, X = 74, Y = 226; let sx = 0, sy = 0, zeit = 0;
            const s = bild(el, 340, 226, "Ein Satellit wandert vom Himmel über dir bis zum Horizont, die Stoppuhr zeigt die Laufzeit", `<g class="zu"></g>
              <path class="ld punktiert" d="M${X} ${Y - H * k}A${H * k} ${H * k} 0 0 1 ${X + H * k} ${Y}"/>
              <circle cx="${X}" cy="${Y}" r="40" class="fb rand"/><path class="fd" d="M52 206q10 -12 24 -8t12 12q-8 8 -20 5t-16 -9Z"/>
              <path id="w" class="lb dick punktiert"/><g id="q" class="voll"></g>${handy(X, 187)}<g id="s">${sat("fa")}</g>
              <rect x="281" y="4" width="12" height="12" class="fd rand"/><path class="lt fett" d="M314 24L320 18"/><circle cx="287" cy="52" r="38" class="fp rand"/><circle cx="287" cy="52" r="31" class="ld dick"/><path id="b" class="la fett"/><text id="t" x="287" y="57" class="mitte fett"></text><text id="m" x="287" y="110" class="mitte fett"></text>`);
            const z = zeile(el);
            const punkte = () => { $(s, "#q").innerHTML = [0, 1, 2].map((i) => { const q = (zeit * 0.6 + i / 3) % 1; return `<circle cx="${f1(sx + (X - sx) * q)}" cy="${f1(sy + (168 - sy) * q)}" r="5" class="fb rand"/>`; }).join(""); };
            regler(el, { name: "Ruf unterwegs", min: 67, max: 86, wert: 72, text: (w) => `${w} ms` }, (w) => {
              const d = w * 299.792, c = grenze((E * E + H * H - d * d) / (2 * E * H), -1, 1), a = Math.acos(c), km = Math.max(20200, Math.round(d / 100) * 100), e = (w / 100) * 2 * Math.PI;
              sx = X + H * k * Math.sin(a); sy = Y - H * k * Math.cos(a);
              setze($(s, "#s"), { transform: `translate(${f1(sx)} ${f1(sy)})` }); setze($(s, "#w"), { d: `M${f1(sx)} ${f1(sy)}L${X} 168` });
              setze($(s, "#b"), { d: `M287 21A31 31 0 1 1 ${f1(287 + 31 * Math.sin(e))} ${f1(52 - 31 * Math.cos(e))}` });
              $(s, "#t").textContent = `${w} ms`; $(s, "#m").textContent = `${zahl(km)} km`;
              z.innerHTML = w === 67 ? "Der Satellit steht <b>genau über dir</b>. Näher kommt er nicht." : w === 86 ? "Der Satellit steht <b>ganz tief am Himmel</b>, so weit weg wie möglich." : "Je länger der Ruf braucht, desto <b>weiter weg</b> ist der Satellit."; punkte();
            });
            lauf(el, (t) => { zeit = t; punkte(); });
            zeile(el, "1 ms ist eine Tausendstelsekunde. Erde und Flugbahn sind im richtigen Verhältnis gezeichnet.");
          },
        },
        {
          h: "Darum muss die Uhr so genau gehen",
          t: ["So ein schneller Ruf hat einen Haken. Geht die Uhr auch nur ein bisschen falsch, liegt die Entfernung weit daneben. Ein Fehler von einer Millionstelsekunde macht schon 300 Meter aus, das sind fast drei Fußballfelder.",
            "Deshalb fliegen in den Satelliten <b>Atomuhren</b> mit. Das sind die genauesten Uhren, die es gibt. Sie gehen auf wenige Milliardstelsekunden richtig. Dann bleibt vom Fehler nur etwa ein Meter."],
          g(el) {
            const s = bild(el, 340, 168, "Neun Fußballfelder nebeneinander, ein Punkt rutscht weg", `<g class="zu"></g>${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${20 + i * 34} 84)"><rect width="34" height="26" class="fd rand"/><path class="lt" d="M17 0V26M0 8H5V18H0M34 8H29V18H34"/><circle cx="17" cy="13" r="5" class="lt"/></g>`).join("")}<path id="l" class="la fett"/><g id="p"></g>${mensch(20, 82)}<path class="lt" d="M20 116V126M${20 + 97} 116V126M${20 + 194} 116V126M${20 + 291} 116V126"/>${T(6, 142, "Du", "klein fett")}${T(117, 142, "300 m", "klein mitte")}${T(214, 142, "600 m", "klein mitte")}${T(311, 142, "900 m", "klein mitte")}`), z = zeile(el);
            regler(el, { name: "Uhr geht falsch um", min: 0, max: 3, schritt: 0.1, wert: 0.3, text: (w) => `${zahl(w, 1)} Millionstel` }, (w) => { const x = 20 + w * 97; $(s, "#p").innerHTML = w ? pin(x, 97) : ""; setze($(s, "#l"), { d: w ? `M20 97H${f1(x)}` : "M0 0" }); z.innerHTML = w ? `Das Handy verschätzt sich um <b>${zahl(Math.round(w * 30) * 10)} Meter</b>.` : "Die Uhr geht genau richtig. Die Entfernung <b>stimmt</b>."; });
            zeile(el, "Gemeint ist eine Millionstelsekunde. Ein Fußballfeld ist rund 105 Meter lang.");
          },
        },
      ],
      merk: "Jeder Satellit ruft ständig die Uhrzeit. Dein Handy schaut, wie verspätet der Ruf ankommt, und rechnet daraus aus, wie weit der Satellit weg ist.",
      frage: { f: "Zwei Satelliten rufen im selben Moment. Der Ruf von A ist früher bei dir als der von B. Warum?", a: ["A funkt schneller als B", "A ist näher bei dir als B", "A hat die bessere Uhr als B"], r: 1, w: "Alle Rufe sind gleich schnell unterwegs. Kommt einer früher an, war sein Weg kürzer." },
    },
    {
      titel: "Wie wird daraus ein Ort?",
      schritte: [
        {
          h: "Eine Entfernung ergibt einen Kreis",
          t: ["Dein Handy weiß jetzt, wie weit ein Satellit weg ist. Aber in welche Richtung? Das verrät der Ruf nicht. Probieren wir es zuerst am Stadtplan.",
            "Jemand sagt dir nur: „Ich bin 500 Meter von der Kirche entfernt.“ Wo suchst du? Nördlich, südlich, überall rundherum könnte das stimmen. Alle möglichen Stellen zusammen bilden einen Kreis, und in der Mitte steht die Kirche."],
          g(el) {
            const s = bild(el, 340, 236, "Stadtplan mit Kirche, eine Person geht im Kreis rundherum", `${plan("a")}<g clip-path="url(#gps-a)">${grund}<g transform="translate(68 8)"><path id="k" class="la fett"/><path id="l" class="lt dick punktiert"/>${kirche(...K)}<g id="m"></g></g></g>`), z = zeile(el);
            regler(el, { name: "Rundherum gehen", min: 0, max: 360, schritt: 5, wert: 100, text: () => "" }, (w) => {
              const P = (g) => [K[0] + r1 * Math.cos(rad(g)), K[1] + r1 * Math.sin(rad(g))], p = P(w);
              setze($(s, "#k"), { d: w ? `M${Array.from({ length: Math.ceil(w / 5) + 1 }, (_, i) => P(Math.min(w, i * 5)).map(f1).join(" ")).join("L")}` : "M0 0" }); setze($(s, "#l"), { d: `M${K.join(" ")}L${f1(p[0])} ${f1(p[1])}` }); $(s, "#m").innerHTML = pin(p[0], p[1], 0.7);
              z.innerHTML = w < 360 ? "Hier sind es <b>500 Meter</b> bis zur Kirche. Geh weiter." : "Überall 500 Meter. Alle Stellen zusammen ergeben einen <b>Kreis</b>.";
            });
          },
        },
        {
          h: "Zwei Kreise lassen zwei Stellen übrig",
          t: ["Ein Hinweis reicht also nicht. Du fragst nach und bekommst einen zweiten: „Zum Bahnhof sind es 600 Meter.“ Um den Bahnhof gibt es nun ebenfalls einen Kreis.",
            "Beides zugleich stimmt nur dort, wo sich die zwei Kreise kreuzen. Aus einem ganzen Kreis voller Möglichkeiten sind damit zwei Stellen geworden. Wander einmal auf dem Kreis um die Kirche und such sie."],
          g(el) {
            const s = bild(el, 340, 236, "Stadtplan mit Kirche und Bahnhof und zwei Kreisen", `${plan("b")}<g clip-path="url(#gps-b)">${grund}<circle cx="${K[0]}" cy="${K[1]}" r="${r1}" class="la fett"/><circle cx="${B[0]}" cy="${B[1]}" r="${r2}" class="lb fett"/><path id="l" class="lt dick punktiert"/>${kirche(...K)}${bahnhof(...B)}<g id="o"></g><g id="m"></g></g>`), z = zeile(el), da = new Set();
            regler(el, { name: "Rundherum gehen", min: 0, max: 360, schritt: 5, wert: 120, text: () => "" }, (w) => {
              const p = [K[0] + r1 * Math.cos(rad(w)), K[1] + r1 * Math.sin(rad(w))], m = Math.round((weit(p, B) * M) / 10) * 10; if (w === 50 || w === 310) da.add(w);
              setze($(s, "#l"), { d: `M${B.join(" ")}L${f1(p[0])} ${f1(p[1])}` }); $(s, "#o").innerHTML = [...da].map((g) => frage(...(g === 50 ? U : O))).join(""); $(s, "#m").innerHTML = pin(p[0], p[1], 0.7);
              z.innerHTML = m === 600 ? `<b>600 Meter</b> zum Bahnhof: passt! ${da.size < 2 ? "Es gibt noch eine zweite Stelle." : "Beide Stellen gefunden."}` : `Zum Bahnhof sind es hier ${zahl(m)} Meter, also <b>zu ${m > 600 ? "weit" : "nah"}</b>.`;
            });
          },
        },
        {
          h: "Der dritte Kreis entscheidet",
          t: ["Zwei Stellen sind noch immer eine zu viel. Ein dritter Hinweis macht Schluss mit dem Raten: „Zum Rathaus sind es 400 Meter.“",
            "Von der einen Stelle aus stimmt das, von der anderen nicht. Übrig bleibt genau ein Ort, an dem alle drei Entfernungen passen. Das ist der ganze Trick. Keiner der drei Hinweise hat eine Richtung enthalten, und trotzdem weißt du jetzt, wo die Person steht."],
          g(el) {
            const s = bild(el, 340, 236, "Stadtplan mit Kirche, Bahnhof und Rathaus, zwei Stellen zum Antippen", `${plan("c")}<g clip-path="url(#gps-c)">${grund}<circle cx="${K[0]}" cy="${K[1]}" r="${r1}" class="la fett"/><circle cx="${B[0]}" cy="${B[1]}" r="${r2}" class="lb fett"/><circle id="c" cx="${f1(R[0])}" cy="${f1(R[1])}" r="${r3}" class="lc fett" opacity="0"/><path id="l" class="lt dick punktiert"/>${kirche(...K)}${bahnhof(...B)}${rathaus(...R)}${[O, U].map((p) => `<g class="o"><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="26" fill="transparent"/><g class="i"></g></g>`).join("")}</g>`), z = zeile(el, "Nur eine Stelle ist <b>400 Meter vom Rathaus</b> weg. Tipp auf beide Fragezeichen.");
            const mal = (n) => [O, U].forEach((p, i) => { $$(s, ".i")[i].innerHTML = n === 1 && i === 1 ? pin(p[0], p[1]) : n === i ? `<circle cx="${p[0]}" cy="${p[1]}" r="13" class="fp rand"/><path class="la fett" d="M${p[0] - 6} ${p[1] - 6}l12 12m0 -12l-12 12"/>` : frage(...p); });
            mal(-1);
            tippbar(s, ".o", (i) => { const p = [O, U][i]; mal(i); setze($(s, "#c"), { opacity: 1 }); setze($(s, "#l"), { d: `M${f1(R[0])} ${f1(R[1])}L${f1(p[0])} ${f1(p[1])}` }); z.innerHTML = i ? "Von hier sind es <b>400 Meter</b>: passt. Hier kreuzen sich alle drei Kreise." : `Von hier wären es <b>${zahl(Math.round((weit(O, R) * M) / 50) * 50)} Meter</b>: passt nicht. Probier die andere Stelle.`; });
          },
        },
        {
          h: "Am Himmel sind es Ballons",
          t: ["Bei GPS sind nicht Kirche und Bahnhof die Punkte, sondern Satelliten. Sie hängen hoch über dir. Darum wird aus dem Kreis ein riesiger Ballon rund um den Satelliten. Jede Stelle auf seiner Hülle ist gleich weit weg.",
            "Wo der Ballon die Erde schneidet, ist am Boden wieder ein Kreis. Ab da geht alles wie am Stadtplan: Drei Satelliten, drei Ballons, und am Boden passt nur ein Ort."],
          g(el) {
            const E = [112, 152], r = 82, L = 196, nl = Math.hypot(0.66, -0.5, 0.5), n = [0.66 / nl, -0.5 / nl, 0.5 / nl], S = [E[0] + L * n[0], E[1] + L * n[1]];
            const u0 = Math.hypot(n[1], n[0]), u = [-n[1] / u0, n[0] / u0, 0], v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
            const s = bild(el, 340, 240, "Ein Satellit mit einem durchsichtigen Ballon, der die Erde schneidet", `<g class="zu"></g><circle cx="${E[0]}" cy="${E[1]}" r="${r}" class="fb rand"/><path class="fd" d="M52 128q12 -36 46 -42t46 20q-4 24 -30 30t-30 20 -32 -28ZM118 168q26 -12 46 4t-14 44 -32 -14 0 -34Z"/><circle id="b" cx="${f1(S[0])}" cy="${f1(S[1])}" class="fa zart"/><circle id="b2" cx="${f1(S[0])}" cy="${f1(S[1])}" class="la dick"/><path id="c" class="la sehrfett"/><path id="l" class="lt dick punktiert"/><g transform="translate(${f1(S[0])} ${f1(S[1])})">${sat("fa")}</g>`), z = zeile(el);
            regler(el, { name: "Entfernung", min: 0, max: 64, schritt: 2, wert: 30, text: (g) => `${zahl(Math.round(Math.sqrt(6371 ** 2 + 26571 ** 2 - 2 * 6371 * 26571 * Math.cos(rad(g))) / 100) * 100)} km` }, (g) => {
              const d = Math.sqrt(r * r + L * L - 2 * r * L * Math.cos(rad(g))), c = r * Math.cos(rad(g)), q = r * Math.sin(rad(g));
              setze($(s, "#b"), { r: f1(d) }); setze($(s, "#b2"), { r: f1(d) }); let weg = "", war = false, naechst = null;
              for (let i = 0; i <= 120; i++) { const a = (i * Math.PI) / 60, p = [0, 1, 2].map((j) => c * n[j] + q * (Math.cos(a) * u[j] + Math.sin(a) * v[j])); if (p[2] >= -0.5) { weg += `${war ? "L" : "M"}${f1(E[0] + p[0])} ${f1(E[1] + p[1])}`; war = true; if (i === 30 || !naechst) naechst = p; } else war = false; }
              setze($(s, "#c"), { d: g ? weg : `M${f1(E[0] + c * n[0])} ${f1(E[1] + c * n[1])}h.1` }); setze($(s, "#l"), { d: `M${f1(S[0])} ${f1(S[1])}L${f1(E[0] + naechst[0])} ${f1(E[1] + naechst[1])}` });
              z.innerHTML = g === 0 ? "Der Ballon berührt die Erde nur <b>in einem Punkt</b>, genau unter dem Satelliten." : "Der Ballon schneidet die Erde. Auf der dicken Linie könntest du sein: <b>wieder ein Kreis</b>.";
            });
            zeile(el, "Der Satellit ist viel zu nah gezeichnet, sonst passt er nicht ins Bild.");
          },
        },
        {
          h: "Der vierte Satellit stellt deine Uhr",
          t: ["Eines fehlt noch. Im Satelliten steckt eine Atomuhr, in deinem Handy nur eine gewöhnliche. Geht sie falsch, sind alle Entfernungen um gleich viel falsch. Das kann das Handy an drei Ballons aber nicht erkennen, denn die treffen sich meist trotzdem irgendwo.",
            "Erst ein vierter verrät es: Er geht am Treffpunkt der anderen vorbei. Das Handy rechnet nun aus, bei welcher Uhrzeit alle vier zusammenpassen. So hat es den Ort und die genaue Zeit."],
          g(el) {
            const p = [190, 108], S = [[62, 50], [292, 62], [140, 212]]; let f = 0;
            const r = (i) => weit(p, S[i]) + f;
            const treffen = (i, j) => { const a = S[i], b = S[j], D = weit(a, b), q = (r(i) ** 2 - r(j) ** 2 + D * D) / (2 * D), h2 = r(i) ** 2 - q * q; if (h2 < 0) return null; const h = Math.sqrt(h2), dx = (b[0] - a[0]) / D, dy = (b[1] - a[1]) / D; return [1, -1].map((v) => [a[0] + q * dx - v * h * dy, a[1] + q * dy + v * h * dx]).sort((m, n) => weit(m, p) - weit(n, p))[0]; };
            const s = bild(el, 340, 240, "Drei Satelliten mit Kreisen, die sich nur bei richtiger Uhrzeit in einem Punkt treffen", `<clipPath id="gps-d"><rect width="340" height="240" rx="10"/></clipPath><g clip-path="url(#gps-d)"><rect width="340" height="240" class="fd"/>${S.map(([x, y], i) => `<circle id="k${i}" cx="${x}" cy="${y}" class="l${"abc"[i]} fett"/>`).join("")}<g id="o" class="voll"></g></g>${S.map(([x, y], i) => `<g transform="translate(${x} ${y})">${sat(`f${"abc"[i]}`)}</g>`).join("")}`), z = zeile(el);
            regler(el, { name: "Handyuhr stellen", min: -10, max: 10, wert: -4, text: (w) => (w < 4 ? "geht nach" : w > 4 ? "geht vor" : "stimmt genau") }, (w) => {
              f = (w - 4) * 3; S.forEach((_, i) => setze($(s, `#k${i}`), { r: f1(Math.max(1, r(i))) }));
              $(s, "#o").innerHTML = f === 0 ? pin(p[0], p[1]) : [[0, 1], [1, 2], [0, 2]].map(([i, j]) => treffen(i, j)).filter(Boolean).map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" class="fl"/>`).join("");
              z.innerHTML = f === 0 ? "Jetzt treffen sich alle in <b>einem Punkt</b>. Ort gefunden, Uhr gestellt." : f < 0 ? "Alle Entfernungen sind zu kurz. Es gibt <b>keinen Punkt</b>, der auf allen drei Kreisen liegt." : "Alle Entfernungen sind zu lang. Es gibt <b>keinen Punkt</b>, der auf allen drei Kreisen liegt.";
            });
            zeile(el, "Flach gezeichnet, da fällt der Fehler schon beim dritten Kreis auf. Im Raum braucht es den vierten.");
          },
        },
      ],
      merk: "Jede Entfernung ergibt einen Kreis, auf dem du sein könntest. Wo sich drei kreuzen, bist du. Der vierte Satellit gleicht aus, dass deine Handyuhr nicht ganz genau geht.",
      frage: { f: "Angenommen, in deinem Handy steckt selbst eine perfekte Atomuhr. Wie viele Satelliten reichen dann für den Ort am Boden?", a: ["Nur noch einer", "Weiterhin vier", "Nur noch drei"], r: 2, w: "Der vierte ist nur nötig, um den Fehler der Handyuhr zu finden. Ohne diesen Fehler genügen drei Ballons, die sich am Boden an einem Ort treffen." },
    },
    {
      titel: "Warum liegt es manchmal daneben?",
      schritte: [
        {
          h: "Häuser machen den Weg länger",
          t: ["GPS misst, wie lange ein Ruf vom Satelliten bis zu dir braucht. Dabei nimmt das Handy an, dass er geradeaus kommt. In einer engen Gasse steht aber oft ein Haus im Weg. Dann prallt der Ruf an der Wand gegenüber ab, wie ein Echo.",
            "Der Umweg kostet Zeit. Dein Handy denkt: Der Ruf kommt spät, also ist der Satellit weiter weg. So kann der Punkt auf die falsche Straßenseite rutschen."],
          g(el) {
            const px = 190, py = 205;
            const s = bild(el, 340, 226, "Gasse mit zwei Häusern, ein Satellit funkt direkt oder über die Hauswand zum Handy", `<g class="zu"></g><g id="s">${sat("fa")}</g><path id="w" class="lb fett"/><path id="n" class="lt dick punktiert"/>
              <rect x="-4" y="84" width="94" height="126" class="fd rand"/><path class="fc rand" d="M-4 84L40 58L98 84Z"/><rect x="250" y="120" width="94" height="90" class="fd rand"/><path class="fl" d="M244 120H344V112H250Z"/>
              ${[0, 1, 2].map((r) => [14, 44].map((x) => `<rect x="${x}" y="${100 + r * 34}" width="16" height="20" class="fp rand"/>`).join("")).join("")}${[0, 1].map((r) => [268, 300].map((x) => `<rect x="${x}" y="${134 + r * 36}" width="16" height="20" class="fp rand"/>`).join("")).join("")}
              <path class="lt sehrfett" d="M-4 212H344"/>${handy(px, py)}<g id="x"><path class="la fett" d="M-8 -8L8 8M8 -8L-8 8"/></g><circle id="k" r="6" class="fa rand voll"/>`), z = zeile(el);
            regler(el, { name: "Satellit steht", min: 34, max: 80, wert: 72, text: (w) => (w > 62 ? "hoch am Himmel" : w > 44 ? "schräg" : "tief") }, (e) => {
              const a = rad(e), X = px + 140 * Math.cos(a), Y = py - 185 * Math.sin(a), ziel = py - 19, beiX = (x0, x) => ziel + ((Y - ziel) * (x - x0)) / (X - x0), direkt = beiX(px, 250) < 113, sp = 180 - px, spiegel = !direkt && beiX(sp, 250) < 113, wy = beiX(sp, 90);
              setze($(s, "#s"), { transform: `translate(${f1(X)} ${f1(Y)}) scale(.9)` }); setze($(s, "#w"), { d: direkt ? `M${f1(X)} ${f1(Y)}L${px} ${ziel}` : spiegel ? `M${f1(X)} ${f1(Y)}L90 ${f1(wy)}L${px} ${ziel}` : "M0 0" });
              const hy = Math.max(118, beiX(px, 250)); setze($(s, "#n"), { d: direkt ? "M0 0" : `M${px} ${ziel}L250 ${f1(hy)}` }); setze($(s, "#x"), { transform: `translate(250 ${f1(hy)})`, opacity: direkt ? 0 : 1 }); setze($(s, "#k"), { cx: 90, cy: f1(wy), opacity: spiegel ? 1 : 0 });
              z.innerHTML = direkt ? "<b>Freie Sicht.</b> Der Ruf kommt auf dem kürzesten Weg." : spiegel ? "Der gerade Weg ist versperrt. Der Ruf kommt nur <b>mit Umweg</b> über die Wand." : "Zu tief: Von diesem Satelliten kommt <b>gar nichts</b> an.";
            });
            zeile(el, "Schieb den Satelliten tiefer. Schematisch, in Wirklichkeit ist er viel weiter weg.");
          },
        },
        {
          h: "Der Kreis zeigt, wie unsicher es ist",
          t: ["Der Ruf kommt bei dir nur ganz schwach an. Durch freie Luft macht das nichts, durch dicke Mauern schon. Im Keller hört dein Handy die Satelliten meist gar nicht mehr.",
            "Die Karten-App zeigt dir das. Rund um deinen Punkt zeichnet sie oft einen blassen Kreis. Er hat nichts mit den Kreisen aus Teil 2 zu tun, sondern bedeutet: Du bist wahrscheinlich irgendwo hier drin. Je größer er ist, desto unsicherer ist sich das Handy."],
          g(el) {
            const S = [[22, 66], [52, 32], [90, 16], [128, 18], [164, 36], [192, 68]], Z = [[104, 172]], frei = [[1, 1, 1, 1, 1, 1], [0, 0, 1, 1, 0, 0], [0, 0, 0, 0, 0, 0]], dach = [0, 84, 92];
            const s = bild(el, 340, 224, "Links ein Ort mit Satelliten darüber, rechts die Karten-App am Handy", `<g class="zu"></g><path class="lt fett" d="M-4 206H218"/>
              <g class="o"><path class="fd rand" d="M8 206V176Q8 160 22 160T36 176V206ZM170 206V182Q170 166 184 166T198 182V206Z"/></g>
              <g class="o"><path class="fd rand" d="M0 206V84H80V206ZM130 206V84H212V206Z"/><path class="fp rand" d="M16 100H32V120H16ZM48 100H64V120H48ZM16 142H32V162H16ZM48 142H64V162H48ZM146 100H162V120H146ZM180 100H196V120H180ZM146 142H162V162H146ZM180 142H196V162H180Z"/></g>
              <g class="o"><path class="fd" d="M-4 92H218V206H164V112H44V206H-4Z"/><path class="lt dick" d="M-4 92H218M44 206V112H164V206"/></g><g id="r"></g>${S.map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.62)">${sat("fa")}</g>`).join("")}${handy(...Z[0].map((v, i) => v + (i ? 32 : 0)))}
              <rect x="232" y="28" width="100" height="180" rx="14" class="fl"/><clipPath id="gps-e"><rect x="240" y="42" width="84" height="148" rx="3"/></clipPath><g clip-path="url(#gps-e)"><rect x="240" y="42" width="84" height="148" class="fd"/><path class="lp sehrfett" d="M236 92L330 76M262 36V200M236 158L330 148"/><circle id="k" cx="282" cy="118" class="fa zart"/><circle id="k2" cx="282" cy="118" class="la dick"/><circle cx="282" cy="118" r="7" class="fa rand voll"/></g>`), z = zeile(el);
            wahl(el, ["Wiese", "Gasse", "Keller"], (i) => {
              $$(s, ".o").forEach((g, j) => setze(g, { opacity: i === j ? 1 : 0 })); const r = [12, 26, 62][i]; setze($(s, "#k"), { r }); setze($(s, "#k2"), { r });
              $(s, "#r").innerHTML = S.map(([x, y], j) => { const an = frei[i][j], Y = an ? 172 : dach[i] - 2, X = f1(x + ((104 - x) * (Y - y)) / (172 - y)); return `<path class="${an ? "lb dick" : "ld dick"} punktiert" d="M${x} ${y + 10}L${X} ${Y}"/>`; }).join("");
              z.innerHTML = ["Freier Himmel: Alle Rufe kommen an, der Kreis ist <b>klein</b>.", "Häuser verdecken Satelliten. Der Kreis wird <b>größer</b>.", "Durch die Decke kommt nichts. Der Kreis wird <b>riesig</b>."][i];
            });
            zeile(el, "Schematisch. Die Kreisgrößen sind ein Beispiel.");
          },
        },
        {
          h: "Dann helfen WLAN und Handymasten",
          t: ["Warum zeigt dein Handy im Einkaufszentrum trotzdem ungefähr den richtigen Platz? Weil es noch andere Rufe hört: von Handymasten und von jedem WLAN in der Nähe. Dafür muss es nicht einmal verbunden sein.",
            "Firmen wie Google haben Karten, auf denen steht, wo welcher Mast und welches WLAN ist. Dein Handy schaut nach: Ich höre das WLAN vom Bäcker und das vom Schuhgeschäft, also bin ich zwischen den beiden."],
          g(el) {
            const s = bild(el, 340, 224, "Plan eines Einkaufszentrums mit Handy, Mast und WLAN", `<clipPath id="gps-f"><rect width="340" height="224" rx="10"/></clipPath><g clip-path="url(#gps-f)"><rect width="340" height="224" class="fd"/><path class="fp rand" d="M84 28H320V200H84Z"/><path class="lt" d="M84 82H142V28M198 28V82H320M84 148H142V200M214 200V148H320"/><circle id="k" cx="196" cy="116" class="fa zart"/><circle id="k2" cx="196" cy="116" class="la dick"/></g>
              <g id="m"><path class="lt fett" d="M40 204L48 118L56 204M43 176H53M45 150H51"/><circle cx="48" cy="112" r="7" class="fb rand voll"/><path class="lb dick" d="M34 98Q27 112 34 126M62 98Q69 112 62 126M24 90Q13 112 24 134M72 90Q83 112 72 134"/></g>
              <g id="w">${[[232, 62], [150, 172]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path class="lb fett" d="M-16 -12Q0 -26 16 -12M-9 -4Q0 -12 9 -4"/><circle cy="4" r="4.500" class="fb rand voll"/></g>`).join("")}</g>${handy(196, 134)}<text id="q" x="196" y="86" class="gross mitte hof">?</text>`), z = zeile(el);
            wahl(el, ["Nichts", "Masten", "WLAN"], (i) => { const r = [0, 92, 36][i]; setze($(s, "#k"), { r }); setze($(s, "#k2"), { r, opacity: r ? 1 : 0 }); setze($(s, "#m"), { opacity: i > 0 ? 1 : 0.15 }); setze($(s, "#w"), { opacity: i > 1 ? 1 : 0.15 }); setze($(s, "#q"), { opacity: i ? 0 : 1 }); z.innerHTML = ["Kein Satellit, sonst keine Hilfe: <b>keine Ahnung</b>, wo du bist.", "Der Mast reicht weit. Damit ist nur das <b>ungefähre Gebiet</b> klar.", "WLAN reicht nicht weit. Hörst du es, bist du <b>ganz in der Nähe</b>."][i]; });
            zeile(el, "Schematisch. Die Kreisgrößen sind ein Beispiel.");
          },
        },
        {
          h: "Oben gehen Uhren schneller",
          t: ["Ein Fehler wäre viel schlimmer als alle Häuser. Die Atomuhren in den Satelliten sind zwar extrem genau. Trotzdem laufen sie anders als Uhren bei uns, denn dort oben vergeht die Zeit ein bisschen schneller.",
            "Das klingt verrückt, ist aber gemessen. Albert Einstein hat es vorhergesagt: Je weiter weg von der Erde, desto schneller läuft eine Uhr. Das hohe Tempo der Satelliten bremst sie wieder etwas. Übrig bleiben 38 Millionstelsekunden pro Tag."],
          g(el) {
            const uhr = (x, y, id) => `<g transform="translate(${x} ${y})"><circle r="40" class="fp rand"/><path id="${id}v" class="fa"/>${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((w) => `<path class="lt" transform="rotate(${w})" d="M0 -37V-31"/>`).join("")}<path id="${id}" class="lt fett" d="M0 0V-29"/><circle r="4" class="fl"/></g>`;
            const s = bild(el, 340, 224, "Eine Uhr im Satelliten und eine auf der Erde im Vergleich", `<g class="zu"></g><path class="fb rand" d="M-20 224Q170 158 360 224V250H-20Z"/>${handy(74, 200)}<g transform="translate(74 48) scale(1.500)">${sat("fa")}</g>${uhr(170, 48, "o")}${uhr(170, 148, "u")}<text id="t" x="224" y="44" class="mittel fett"></text>${T(224, 62, "Millionstel vor", "klein")}${T(224, 152, "unten", "klein")}`), z = zeile(el);
            regler(el, { name: "Vergangene Zeit", min: 0, max: 7, wert: 1, text: (w) => `${w} ${w === 1 ? "Tag" : "Tage"}` }, (w) => { const a = w * 12; setze($(s, "#o"), { transform: `rotate(${a})` }); setze($(s, "#ov"), { d: w ? `M0 0V-29A29 29 0 0 1 ${f1(29 * Math.sin(rad(a)))} ${f1(-29 * Math.cos(rad(a)))}Z` : "M0 0" }); $(s, "#t").textContent = `${w * 38}`; z.innerHTML = w ? `Die Uhr im Satelliten geht <b>${w * 38} Millionstelsekunden</b> vor.` : "Beide Uhren sind gerade <b>gleich gestellt</b>."; });
            zeile(el, "Der Vorsprung am Zifferblatt ist stark übertrieben.");
          },
        },
        {
          h: "Darum stellt man sie absichtlich falsch",
          t: ["Klingt nach nichts? Eine Millionstelsekunde macht 300 Meter aus, das weißt du aus Teil 1. Schon nach einem Tag wäre die gemessene Entfernung also um gut elf Kilometer falsch.",
            "Die Lösung ist einfach. Man stellt die Uhren schon am Boden so ein, dass sie eine Spur zu langsam gehen. Oben laufen sie dann genau richtig. Dieser Fehler ist damit erledigt. Übrig bleiben vor allem kleinere, etwa die Umwege zwischen den Häusern."],
          g(el) {
            let tage = 1, art = 0;
            const s = bild(el, 340, 196, "Du stehst links, der Fehler in der gemessenen Entfernung wird jeden Tag größer", `<g class="zu"></g><g transform="translate(108 30) scale(1.250)">${sat("fa")}</g><text id="u" x="152" y="35" class="fett"></text>
              <path class="lt sehrfett" d="M-4 146H344"/><path class="lp punktiert" d="M-4 146H344"/>${[0, 20, 40, 60, 80].map((k) => `<path class="lt" d="M${34 + k * 3.4} 152V162"/>${T(34 + k * 3.4, 180, k ? `${k} km` : "Du", `klein mitte ${k ? "" : "fett"}`)}`).join("")}${mensch(34, 142)}<path id="l" class="la fett"/><g id="p"></g>`), z = zeile(el);
            const mal = () => {
              const km = art ? 0 : tage * 38e-6 * 299792, x = 34 + km * 3.4;
              $(s, "#p").innerHTML = pin(x, km ? 142 : 90, 1.1); setze($(s, "#l"), { d: km ? `M34 146H${f1(x)}` : "M0 0" }); $(s, "#u").textContent = art ? "Uhr geht oben richtig" : "Uhr geht oben zu schnell";
              z.innerHTML = art ? "Am Boden zu langsam eingestellt, oben genau richtig. <b>Kein Fehler.</b>" : tage ? `Die Entfernung wäre um rund <b>${zahl(km, 0)} Kilometer</b> falsch.` : "Am Anfang stimmt noch alles.";
            };
            wahl(el, ["Normale Uhr", "Angepasste Uhr"], (i) => { art = i; mal(); });
            regler(el, { name: "Vergangene Zeit", min: 0, max: 7, wert: 1, text: (w) => `${w} ${w === 1 ? "Tag" : "Tage"}` }, (w) => { tage = w; mal(); });
            zeile(el, "Gezeigt ist der Fehler der Entfernung zum Satelliten, nicht der am Standort.");
          },
        },
      ],
      paare: [["Kreis am Stadtplan", "Alle Stellen mit derselben Entfernung"], ["Vierter Satellit", "Verrät, dass die Handyuhr falsch geht"], ["Hauswand", "Schickt den Ruf auf einen Umweg"], ["WLAN in der Nähe", "Hilft, wo kein Satellit zu hören ist"]],
      merk: "Kommt ein Ruf über einen Umweg oder gar nicht an, liegt GPS daneben. Drinnen helfen WLAN und Masten. Dass Uhren oben schneller gehen, ist schon ausgeglichen.",
      frage: { f: "Du sitzt im Boot mitten auf einem großen See. Kein Haus, kein WLAN, kein Handynetz. Wie gut ist GPS hier?", a: ["Sehr gut, denn der Himmel ist frei", "Schlecht, denn es fehlt das WLAN", "Unbrauchbar, denn es fehlt ein Mast"], r: 0, w: "GPS braucht nur die Satelliten. Auf dem See steht nichts im Weg und nichts lenkt die Rufe um. WLAN und Masten sind nur ein Ersatz für drinnen." },
    },
  ],
  quellen: [
    ["NIST: Measure Your Location Using GPS (Höhe, Atomuhren, Messprinzip)", "https://www.nist.gov/node/1875741"],
    ["GPS.gov: How GPS Works", "https://www.gps.gov/multimedia/poster/poster.txt"],
    ["Scientific American: How do GPS devices work?", "https://www.scientificamerican.com/article/how-do-gps-devices-work/"],
    ["Google: Standortdaten, WLAN und Mobilfunkmasten", "https://policies.google.com/technologies/location-data?hl=de"],
    ["Google Maps Hilfe: der Kreis um den Punkt", "https://support.google.com/maps/answer/2839911?hl=en"],
    ["Wikipedia: Error analysis for the GPS (Umwege, Gang der Uhren)", "https://en.wikipedia.org/wiki/Error_analysis_for_the_Global_Positioning_System"],
    ["Laufzeiten, Stadtplan und Kilometerfehler: eigene Rechnung", ""],
  ],
};
