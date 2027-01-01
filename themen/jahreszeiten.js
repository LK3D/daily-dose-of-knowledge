import { $, $$, bild, zeile, regler, wahl, setze, zahl, tippbar, pfeil, T } from "../grafik.js";

const B = Math.PI / 180, TAU = 2 * Math.PI, NEIGUNG = 23.4 * B, AT = 47.5, SYDNEY = -33.9;
const MONATE = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
// Wie weit die Sonne am 21. des Monats m nördlich (plus) oder südlich (minus) vom Äquator senkrecht steht
const stand = (m) => Math.asin(Math.sin(NEIGUNG) * Math.sin(30 * (m - 3) * B)) / B;
const mittag = (breite, d) => 90 - Math.abs(breite - d);
// halber Tagbogen in Radiant, ohne Lichtbrechung in der Luft
const bogen = (breite, d) => Math.acos(Math.min(1, Math.max(-1, -Math.tan(breite * B) * Math.tan(d * B))));
const tag = (breite, d) => (24 / Math.PI) * bogen(breite, d);
const energie = (breite, d) => { const h = bogen(breite, d), f = breite * B, e = d * B; return h * Math.sin(f) * Math.sin(e) + Math.cos(f) * Math.cos(e) * Math.sin(h); };

export const karte = {
  id: "jahreszeiten", kat: "weltall", titel: "Warum ist es im Winter kalt?", kurz: "Jahreszeiten",
  deckel: `<circle cx="46" cy="152" r="20" class="fc rand"/><path class="lc sehrfett" d="M46 121V114M68 130L72 126M77 152H82M68 174L73 179M46 183V190M24 174L19 179M15 152H8M24 130L19 125"/><path class="lt sehrfett" d="M159 12L88 173"/><circle cx="124" cy="92" r="61" class="fnacht rand"/><path class="fb rand" d="M87.4 43.200A61 61 0 0 0 160.6 140.800Z"/><path class="fp rand" d="M116 31.500Q132 60 173 56A61 61 0 0 0 116 31.500Z"/><path class="lt sehrfett" d="M148.5 36L159 12"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ----
   Sonne und Licht: fc. Erde: fb. Österreich: fa. */
const strahlen = (r, l = 8) => [0, 45, 90, 135, 180, 225, 270, 315].map((g) => `M${(r * Math.cos(g * B)).toFixed(1)} ${(r * Math.sin(g * B)).toFixed(1)}L${((r + l) * Math.cos(g * B)).toFixed(1)} ${((r + l) * Math.sin(g * B)).toFixed(1)}`).join("");
const sonne = (x, y, r = 15) => `<g transform="translate(${x} ${y})"><path class="lc fett" d="${strahlen(r + 6)}"/><circle r="${r}" class="fc rand"/></g>`;
const mann = (k = "fa", g = 1) => `<g transform="scale(${g})"><path class="${k} rand voll" d="M-9 0V-9Q-9 -17 0 -17T9 -9V0Z"/><circle cy="-23.500" r="6.500" class="fp rand"/></g>`;

/* Die Erdkugel. e ist der Blickwinkel von oben in Grad, die Achse kippt im Bild immer nach rechts.
   Raum: x nach rechts, y nach hinten, z nach oben. Winkel w läuft gegen den Uhrzeigersinn, 0 ist rechts. */
const A = [Math.sin(NEIGUNG), 0, Math.cos(NEIGUNG)], Q = [Math.cos(NEIGUNG), 0, -Math.sin(NEIGUNG)];
const ort = (breite, w, e) => { const s = Math.sin(breite * B), c = Math.cos(breite * B), x = s * A[0] + c * Math.cos(w * B) * Q[0], y = c * Math.sin(w * B), z = s * A[2] + c * Math.cos(w * B) * Q[2]; return [x, -(z * Math.cos(e * B) + y * Math.sin(e * B)), z * Math.sin(e * B) - y * Math.cos(e * B)]; };
const LAND = [
  "37 10 33 12 31 20 31 32 22 37 12 43 11 51 2 45 -5 39 -15 40 -25 35 -34 26 -34 18 -22 14 -10 13 0 9 5 5 5 -5 8 -13 15 -17 21 -17 30 -10 35 -6",
  "36 -6 43 -9 44 -1 48 -4 51 3 54 9 57 9 54 14 59 24 65 24 56 14 59 6 63 8 70 20 68 42 68 70 73 80 76 105 72 130 70 160 66 185 60 165 54 137 43 132 39 127 35 129 38 118 30 122 22 114 20 106 10 107 2 103 16 96 22 90 15 80 8 77 20 73 25 66 26 57 30 49 22 60 13 45 28 34 36 36 37 28 41 28 37 23 45 13 38 16 44 9 43 4 37 -1",
  "-12 131 -11 142 -19 147 -28 153 -37 150 -38 141 -32 134 -32 125 -34 116 -26 113 -20 119 -14 127",
  "70 -160 60 -165 58 -140 48 -124 34 -120 23 -110 16 -95 8 -80 15 -84 21 -88 20 -97 29 -95 30 -84 25 -80 35 -76 45 -65 52 -56 60 -65 63 -78 54 -80 60 -94 68 -95 70 -125",
  "12 -72 5 -52 -5 -35 -23 -42 -35 -55 -54 -68 -45 -75 -18 -71 -5 -81", "60 -44 70 -22 82 -25 80 -65 70 -54",
  Array.from({ length: 24 }, (_, i) => `-70 ${i * 15}`).join(" "),
].map((t) => { const n = t.split(" ").map(Number); return n.filter((_, i) => i % 2 === 0).map((b, i) => [b, n[2 * i + 1]]); });
// Längengrad 14 (Österreich) liegt beim Winkel w
const land = (r, e, w) => LAND.map((p) => { const q = p.map(([b, l]) => ort(b, l - 14 + w, e)); if (q.every((v) => v[2] <= 0)) return ""; return `M${q.map(([x, y, t]) => { const k = t > 0 ? r : r / Math.hypot(x, y); return `${(x * k).toFixed(1)} ${(y * k).toFixed(1)}`; }).join("L")}Z`; }).join("");
const kreis = (breite, r, e, von = 0, bis = 360, hinten = false) => { let o = "", an = false; for (let i = 0; i <= 90; i++) { const [x, y, t] = ort(breite, von + ((bis - von) * i) / 90, e); if (t > 0 || hinten) { o += `${an ? "L" : "M"}${(x * r).toFixed(1)} ${(y * r).toFixed(1)}`; an = true; } else an = false; } return o; };
const kugel = (x, y, r, e) => { const [ax, ay, at] = ort(90, 0, e); return `<g id="erde" transform="translate(${x} ${y})"><path class="lt fett" d="M${-ax * r * 1.28} ${-ay * r * 1.28}L0 0"/><circle r="${r}" class="fb voll"/><path id="land" class="fp"/><path class="lp punktiert" d="${kreis(0, r, e)}"/><path id="nacht" class="fnacht" opacity="0"/><circle r="${r}" class="lt dick"/>${at >= 0 ? `<path class="lt fett" d="M${ax * r} ${ay * r}L${ax * r * 1.28} ${ay * r * 1.28}"/>` : ""}</g>`; };
// Die Sonne steht links (Dezember) oder rechts (Juni), die andere Hälfte der Kugel ist dunkel
const schatten = (s, r, links) => setze($(s, "#nacht"), { opacity: 0.68, d: `M0 ${-r}A${r} ${r} 0 0 ${links ? 1 : 0} 0 ${r}Z` });

export default {
  einstieg: "Im Jänner ist die Erde der Sonne näher als im Juli. Trotzdem frierst du genau dann. Wie das zusammenpasst, zeigen dir eine Taschenlampe, ein Globus und eine Wippe.",
  schaetz: { f: "Wie hoch steht die Sonne in Österreich am 21. Dezember zu Mittag? Genau über dir wären 90 Grad.", min: 0, max: 90, schritt: 1, r: 19, e: "Grad", w: "Nur rund 19 Grad, also knapp über dem Horizont. Am 21. Juni sind es rund 66 Grad. Was das ausmacht, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Warum ist die Sonne im Winter schwach?",
      schritte: [
        {
          h: "Schräges Licht wird dünner",
          t: ["Nimm eine Taschenlampe und leuchte senkrecht auf den Tisch. Du siehst einen kleinen, hellen Fleck. Jetzt halt sie schräg: Der Fleck wird länger und gleichzeitig dunkler.",
            "Die Lampe ist dabei nicht schwächer geworden. Es kommt gleich viel Licht heraus, aber es muss für mehr Tisch reichen. Jede einzelne Stelle bekommt deshalb weniger ab."],
          g(el) {
            const cx = 200, y = 146, b = 46, L = 92, P = Array.from({ length: 26 }, (_, i) => { const r = Math.sqrt((i + 0.5) / 26) * 0.88, w = i * 2.4; return [r * Math.cos(w), r * Math.sin(w)]; });
            const s = bild(el, 340, 184, "Taschenlampe beleuchtet einen Tisch, der Lichtfleck wird länger", `<path class="fd rand" d="M34 122H306L336 172H4Z"/><path id="k" class="fc zart"/><ellipse id="f" cx="${cx}" cy="${y}" ry="18" class="fc rand"/><g id="p" class="voll duenn">${P.map(() => `<circle r="2.600" class="fl"/>`).join("")}</g><g id="l"><rect x="-14" y="-58" width="28" height="42" rx="4" class="fa rand"/><path class="fp rand" d="M-14 -18H14L23 0H-23Z"/><rect x="-4" y="-48" width="8" height="13" rx="3" class="fp rand"/></g>`);
            const z = zeile(el), pk = $$(s, "#p circle");
            regler(el, { name: "Lampe", min: 0, max: 68, wert: 0, text: (w) => (w < 8 ? "senkrecht" : w < 45 ? "schräg" : "sehr flach") }, (w) => {
              const h = (90 - w) * B, c = Math.cos(h), n = Math.sin(h), rx = b / 2 / n, ox = cx - L * c, oy = y - L * n;
              setze($(s, "#l"), { transform: `translate(${ox} ${oy}) rotate(${-w})` });
              setze($(s, "#f"), { rx }); setze($(s, "#k"), { d: `M${ox - (b / 2) * n} ${oy + (b / 2) * c}L${ox + (b / 2) * n} ${oy - (b / 2) * c}L${cx + rx} ${y}L${cx - rx} ${y}Z` });
              pk.forEach((q, i) => setze(q, { cx: cx + P[i][0] * rx, cy: y + P[i][1] * 18 }));
              z.innerHTML = w < 8 ? "26 Lichtpunkte liegen <b>dicht beisammen</b>: hell." : w < 18 ? "Immer noch 26 Punkte. Der Fleck wird schon <b>etwas länger</b>." : `Immer noch 26 Punkte, aber auf <b>${zahl(1 / n, 1)}-mal so viel Tisch</b>.`;
            });
            zeile(el, "Die Punkte stehen für das Licht. Vereinfacht gezeichnet.");
          },
        },
        {
          h: "Im Winter kommt das Sonnenlicht schräg",
          t: ["Die Sonne ist unsere Taschenlampe. Im Juni steht sie mittags hoch am Himmel und leuchtet steil herunter. Im Dezember bleibt sie auch zu Mittag tief und leuchtet flach über den Boden.",
            "Das hast du schon oft gesehen: an deinem Schatten. Im Sommer ist er mittags kurz, im Winter lang. Ein langer Schatten heißt: Das Licht kommt schräg."],
          g(el) {
            const gy = 166, px = 158, h = 46;
            const s = bild(el, 340, 184, "Ein Mensch, sein Schatten und die Mittagssonne", `<path class="fd" d="M0 ${gy}H340V184H0Z"/><path id="t" class="fl"/><path class="lt dick" d="M0 ${gy}H340"/><path id="r" class="lc dick"/><g id="s">${sonne(0, 0, 17)}</g><g transform="translate(${px} ${gy})">${mann("fa", 1.53)}</g><text id="g" x="330" y="26" class="gross ende"></text>${T(330, 44, "Sonnenhöhe", "klein ende")}`);
            const z = zeile(el);
            regler(el, { name: "Datum", min: 6, max: 12, wert: 6, text: (w) => `21. ${MONATE[w - 1]}` }, (m) => {
              const a = mittag(AT, stand(m)), c = Math.cos(a * B), n = Math.sin(a * B), l = h * c / n, x = px - 108 * c, y = gy - h - 98 * n + 0;
              setze($(s, "#s"), { transform: `translate(${x} ${y + 6})` });
              setze($(s, "#r"), { d: `M${px - 76 * c} ${gy - h - 76 * n}L${px + l} ${gy}` });
              setze($(s, "#t"), { d: `M${px - 8} ${gy}H${px + l}L${px + l} ${gy + 7}H${px - 8}Z` });
              $(s, "#g").textContent = `${zahl(a)}°`;
              z.innerHTML = m < 8 ? "Die Sonne steht hoch, der Schatten ist <b>kurz</b>." : m < 11 ? "Die Sonne sinkt von Monat zu Monat, der Schatten <b>wird länger</b>." : "Die Sonne steht tief, der Schatten ist <b>lang</b>.";
            });
            zeile(el, "Immer zu Mittag in Österreich. Der dicke Streifen am Boden ist der Schatten.");
          },
        },
        {
          h: "Jeder Fleck Boden bekommt weniger ab",
          t: ["Jetzt setzt du beides zusammen. Leg in Gedanken ein Handtuch auf die Wiese. Im Juni prasselt das Licht mittags steil darauf. Im Dezember streift es flach darüber, und viele Strahlen landen erst daneben.",
            "Dasselbe Handtuch bekommt dann nur rund ein Drittel so viel Licht. Und weniger Licht heißt weniger Wärme. Darum wird der Boden im Winter kaum warm, auch wenn die Sonne scheint."],
          g(el) {
            const gy = 148, cx = 172, W = 120, D = 7.5;
            const s = bild(el, 340, 190, "Parallele Sonnenstrahlen treffen auf ein Handtuch", `<g class="zu"></g><g id="r"></g><rect x="-4" y="${gy}" width="348" height="46" class="fd"/><path class="lt dick" d="M-4 ${gy}H344"/><rect x="${cx - W / 2}" y="${gy - 1}" width="${W}" height="11" rx="3" class="fa rand"/><text id="n" x="${cx}" y="180" class="mitte fett"></text>`);
            const z = zeile(el);
            wahl(el, ["Juni", "Dezember"], (i) => {
              const a = (i ? 19.1 : 65.9) * B, c = Math.cos(a), n = Math.sin(a); let k = 0;
              $(s, "#r").innerHTML = Array.from({ length: 61 }, (_, j) => { const x = cx + ((j - 30) * D) / n, auf = Math.abs(x - cx) < W / 2; if (auf) k++; return `<path class="lc${auf ? " dick" : " blass"}" d="M${x.toFixed(1)} ${gy}L${(x - 420 * c).toFixed(1)} ${(gy - 420 * n).toFixed(1)}"/>`; }).join("");
              $(s, "#n").textContent = `${k} Strahlen auf dem Handtuch`;
              z.innerHTML = i ? "Flaches Licht: Nur noch <b>5 statt 15</b> Strahlen treffen das Handtuch." : "Steiles Licht: <b>15 Strahlen</b> treffen das Handtuch.";
            });
            zeile(el, "Mittagssonne in Österreich am 21. des Monats. Die Strahlen liegen in beiden Bildern gleich dicht.");
          },
        },
        {
          h: "Und sie scheint nur halb so lang",
          t: ["Die Taschenlampe steht im Winter nicht nur schräg, sie wird auch früher abgedreht. Am 21. Juni ist die Sonne bei uns fast 16 Stunden über dem Horizont. Am 21. Dezember sind es nur gut 8.",
            "Der Boden hat also nur halb so viel Zeit, um Wärme zu sammeln. Und danach kommt eine lange Nacht, in der er wieder auskühlt."],
          g(el) {
            const x = (h) => 20 + h * 12.5, hz = 124, hoch = (h, d) => Math.asin(Math.sin(AT * B) * Math.sin(d * B) + Math.cos(AT * B) * Math.cos(d * B) * Math.cos((h - 12) * 15 * B)) / B, y = (h, d) => hz - hoch(h, d) * 1.35;
            const s = bild(el, 340, 190, "Die Sonne wandert im Lauf eines Tages über den Himmel", `<g class="zu"></g><rect id="h" x="0" y="0" width="340" height="${hz}" class="fnacht" opacity="0"/><path id="b" class="lc dick punktiert"/><g id="s">${sonne(0, 0, 12)}</g><rect x="-4" y="${hz}" width="348" height="70" class="fd"/><path class="lt dick" d="M0 ${hz}H340"/>${Array.from({ length: 24 }, (_, i) => `<rect x="${x(i) + 0.75}" y="142" width="11" height="20" rx="2" class="fp rand k"/>`).join("")}${T(20, 180, "0 Uhr", "klein")}${T(170, 180, "Mittag", "klein mitte")}${T(320, 180, "24 Uhr", "klein ende")}`);
            const z = zeile(el);
            let d = 23.4, u = 12;
            const mal = () => {
              const t = tag(AT, d), auf = 12 - t / 2, ab = 12 + t / 2, da = u > auf && u < ab;
              setze($(s, "#b"), { d: Array.from({ length: 49 }, (_, i) => `${i ? "L" : "M"}${x(i / 2).toFixed(1)} ${y(i / 2, d).toFixed(1)}`).join("") });
              setze($(s, "#s"), { transform: `translate(${x(u)} ${y(u, d)})`, opacity: da ? 1 : 0 }); setze($(s, "#h"), { opacity: da ? 0 : 1 });
              $$(s, ".k").forEach((k, i) => { const m = i + 0.5; setze(k, { class: `${m > auf && m < ab ? (m < u ? "fc" : "fp") : "fnacht"} rand k` }); });
              z.innerHTML = u >= 24 ? `Den ganzen Tag gezählt: <b>${zahl(t, 1)} Stunden</b> Sonne.` : da ? "Die Sonne scheint, der Boden <b>sammelt Wärme</b>." : "Die Sonne ist unter dem Horizont, der Boden <b>kühlt aus</b>.";
            };
            regler(el, { name: "Uhrzeit", min: 0, max: 24, schritt: 0.5, wert: 12, text: (w) => `${Math.floor(w)}:${w % 1 ? "30" : "00"}` }, (w) => { u = w; mal(); });
            wahl(el, ["21. Juni", "21. Dezember"], (i) => { d = i ? -23.4 : 23.4; mal(); });
            zeile(el, "Uhrzeit nach dem Sonnenstand, um 12 steht die Sonne am höchsten. Ohne Lichtbrechung in der Luft.");
          },
        },
        {
          h: "Beides zusammen: nur ein Fünftel",
          t: ["Im Dezember ist das Licht also dünner verteilt, und es kommt kürzer. Beides verstärkt sich. An einem ganzen Dezembertag bekommt der Boden nur rund <b>ein Fünftel</b> der Sonnenenergie von einem Junitag.",
            "Da sind Wolken noch gar nicht dabei. Die Sonne selbst strahlt so stark wie im Sommer. Schwach ist nur das, was bei uns auf jedem Stück Boden ankommt."],
          g(el) {
            const max = energie(AT, 23.4);
            const s = bild(el, 340, 196, "Ein Kübel sammelt das Sonnenlicht eines Tages", `<clipPath id="jahr-kuebel"><path d="M104 66H236L222 184H118Z"/></clipPath>${sonne(170, 26, 13)}<path class="fp" d="M104 66H236L222 184H118Z"/><path id="w" class="lc"/><rect id="v" x="100" width="140" height="130" class="fc" clip-path="url(#jahr-kuebel)"/><path class="lt fett" d="M98 66H242M104 66L118 184H222L236 66"/><path class="lt" d="M244 184H252M244 125H252M244 66H252"/><text id="p" x="170" y="172" class="gross mitte hof"></text><text id="a" x="6" y="100" class="mittel fett"></text>${T(6, 116, "Sonnenhöhe", "klein")}<text id="t" x="334" y="100" class="mittel ende fett"></text>${T(334, 116, "Sonne", "klein ende")}`);
            const z = zeile(el);
            regler(el, { name: "Datum", min: 6, max: 12, wert: 6, text: (w) => `21. ${MONATE[w - 1]}` }, (m) => {
              const d = stand(m), e = energie(AT, d) / max, y = 184 - 118 * e;
              setze($(s, "#v"), { y }); setze($(s, "#w"), { d: `M170 48V${y}`, style: `stroke-width:${(13 * Math.sin(mittag(AT, d) * B)).toFixed(1)};stroke-linecap:butt` });
              $(s, "#p").textContent = `${zahl(e * 100)} %`; $(s, "#a").textContent = `${zahl(mittag(AT, d))}°`; $(s, "#t").textContent = `${zahl(tag(AT, d), 1)} h`;
              z.innerHTML = m === 6 ? "Junitag: Der Kübel ist <b>voll</b>, das sind hier 100 Prozent." : m === 12 ? "Dezembertag: Es kommt nur <b>rund ein Fünftel</b> zusammen." : "Die Sonne steht tiefer und scheint kürzer, es kommt <b>weniger zusammen</b>.";
            });
            zeile(el, "Was ein Stück Boden in Österreich an einem Tag bekommt, ohne Wolken und Luft gerechnet.");
          },
        },
      ],
      merk: "Im Winter steht die Sonne tief. Ihr Licht kommt schräg, verteilt sich auf mehr Boden und scheint nur halb so lang. Darum wird es nicht warm.",
      frage: { f: "Es ist Dezember, Mittag, die Sonne scheint. Wie bekommst du auf der Liege am meisten Sonne ab?", a: ["Lehne aufstellen, der Sonne entgegen", "Ganz flach hinlegen, so wie der Boden", "Egal, denn die Sonne selbst ist schwächer"], r: 0, w: "Mit aufgestellter Lehne trifft dich das tiefe Licht gerade statt schräg, wie die senkrechte Taschenlampe. Die Sonne selbst ist im Winter nicht schwächer." },
    },
    {
      titel: "Warum steht sie im Winter tief?",
      schritte: [
        {
          h: "Am Abstand liegt es nicht",
          t: ["Im Winter steht die Sonne tief, das war Teil 1. Aber warum? Viele denken zuerst: Wir sind dann weiter weg von ihr. Die Erde kreist ja um die Sonne, und ihre Bahn ist nicht ganz rund.",
            "Der Abstand ändert sich wirklich ein bisschen. Nur genau verkehrt: Anfang Jänner sind wir am nächsten dran, Anfang Juli am weitesten weg. Wäre das der Grund, müsstest du im Jänner schwitzen."],
          g(el) {
            const d = [["Anfang Jänner", 320, 147, "am <b>nächsten</b> dran. Und bei uns ist Winter."], ["Anfang Juli", 21, 152, "am <b>weitesten</b> weg. Und bei uns ist Sommer."]];
            const s = bild(el, 340, 150, "Erde im Jänner und im Juli, Abstand zur Sonne maßstäblich", `<ellipse cx="170.4" cy="74" rx="149.6" ry="44" class="ld punktiert"/><path id="l" class="la fett"/><circle cx="173" cy="74" r="18" class="fc rand"/><text id="t" y="62" class="mitte fett hof"></text>
              <g class="e"><rect x="270" y="14" width="70" height="130" fill="transparent"/><circle cx="320" cy="74" r="13" class="rand k"/>${T(334, 30, "Jänner", "ende fett")}<circle cx="316" cy="130" r="11" class="fp rand"/><circle cx="316" cy="113" r="7.500" class="fp rand"/><path class="fl" d="M309 106H323V104H320V97H312V104H309Z"/></g>
              <g class="e"><rect x="0" y="14" width="70" height="130" fill="transparent"/><circle cx="21" cy="74" r="13" class="rand k"/>${T(6, 30, "Juli", "fett")}<path class="fd rand" d="M15 117H33L24 141Z"/><path class="fa rand" d="M13 117A11 11 0 0 1 35 117Z"/></g>`);
            const z = zeile(el), nimm = (i) => {
              const [wann, x, km, was] = d[i];
              setze($(s, "#l"), { d: `M${i ? 154 : 192} 74H${i ? x + 14 : x - 14}` }); setze($(s, "#t"), { x: i ? 94 : 249 }); $(s, "#t").textContent = `${km} Mio. km`;
              $$(s, ".k").forEach((c, j) => setze(c, { class: `${i === j ? "fb" : "fd"} rand k` }));
              z.innerHTML = `${wann} sind wir ${was}`;
            };
            tippbar(s, ".e", nimm); nimm(0);
            zeile(el, "Tipp auf die beiden Erden. Die Abstände stimmen, die Größen nicht.");
          },
        },
        {
          h: "Die Erde steht schief wie ein Globus",
          t: ["Schau dir einen Globus an. Er steckt auf einem Stab, und dieser Stab ist schief montiert. Das ist kein Design, so ist es wirklich. Den gedachten Stab durch die Erde nennt man <b>Erdachse</b>.",
            "Um diesen Stab dreht sich die Erde einmal am Tag. Der Stab selbst bleibt dabei schief, rund 23 Grad von der Senkrechten weg. Dreh den Globus und schau auf den Stab."],
          g(el) {
            const r = 66, cx = 170, cy = 96, h = (w) => `${(cx + 82 * Math.sin(w * B)).toFixed(1)} ${(cy - 82 * Math.cos(w * B)).toFixed(1)}`;
            const s = bild(el, 340, 204, "Ein Globus auf einem schiefen Stab", `<path class="lt punktiert" d="M${cx} ${cy}V6"/><path class="lt sehrfett" d="M${h(23.4)}A82 82 0 0 1 ${h(203.4)}"/><path class="fl" d="M${cx - 8} 172H${cx + 8}V190H${cx - 8}Z"/><rect x="${cx - 46}" y="188" width="92" height="12" rx="5" class="fd rand"/>${kugel(cx, cy, r, 12)}<circle id="o" r="6.500" class="fa rand voll"/>${T(162, 20, "senkrecht", "klein ende")}${T(216, 20, "Erdachse", "klein fett")}`);
            const z = zeile(el);
            regler(el, { name: "Drehen", min: 0, max: 24, wert: 3, text: (w) => (w === 1 ? "1 Stunde" : `${w} Stunden`) }, (w) => {
              const g = 205 + w * 15, [x, y, t] = ort(AT, g, 12);
              setze($(s, "#land"), { d: land(r, 12, g) }); setze($(s, "#o"), { cx: cx + x * r, cy: cy + y * r, opacity: t > 0 ? 1 : 0 });
              z.innerHTML = w === 24 ? "Einmal herum, ein Tag ist vorbei. Der Stab steht <b>genauso schief</b> wie vorher." : t > 0 ? "Der Punkt ist Österreich. Er wandert, der <b>Stab bleibt</b>." : "Österreich ist gerade hinten. Der <b>Stab bleibt</b>, wie er ist.";
            });
          },
        },
        {
          h: "Der Stab zeigt das ganze Jahr in dieselbe Richtung",
          t: ["Stell jetzt eine Lampe mitten auf den Tisch, das ist die Sonne. Trag den Globus einmal rundherum, das ist ein Jahr. Wichtig dabei: Der Stab muss immer zur selben Wand zeigen, egal wo du gerade stehst.",
            "Genau so macht es die Erde mit ihrer Achse. Dadurch neigt sich die obere Hälfte auf der einen Seite zur Lampe hin. Ein halbes Jahr später, auf der anderen Seite, neigt sie sich von ihr weg."],
          g(el) {
            const R = 128, r = 33, my = 112, e = 30;
            const [ax, ay] = ort(90, 0, e);
            const s = bild(el, 340, 224, "Die schiefe Erde kreist um die Sonne", `<ellipse cx="170" cy="${my}" rx="${R}" ry="${R * Math.sin(e * B)}" class="ld punktiert"/><circle cx="170" cy="${my}" r="20" class="fc rand"/><g id="e"><path class="lt fett" d="M${-ax * r * 1.4} ${-ay * r * 1.4}L0 0"/><circle r="${r}" class="fb voll"/><path class="lp" d="${kreis(0, r, e)}"/><path id="t" class="fnacht" opacity=".68"/><circle r="${r}" class="lt"/><path class="lt fett" d="M${ax * r} ${ay * r}L${ax * r * 1.5} ${ay * r * 1.5}"/><circle id="o" r="5" class="fa rand voll"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Datum", min: 0, max: 12, wert: 0, text: (w) => `21. ${MONATE[(w + 11) % 12]}` }, (w) => {
              const v = w * 30 * B, sx = -Math.cos(v), sy = Math.sin(v) * Math.sin(e * B), st = Math.sin(v) * Math.cos(e * B), k = Math.abs(st) * r;
              setze($(s, "#e"), { transform: `translate(${170 + R * Math.cos(v)} ${my - R * Math.sin(v) * Math.sin(e * B)})` });
              // dunkel ist die Seite, die von der Sonne weg zeigt
              setze($(s, "#t"), { d: `M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${k.toFixed(2)} ${r} 0 0 ${st > 0 ? 1 : 0} 0 ${-r}Z`, transform: `rotate(${Math.atan2(sy, sx) / B})` });
              const q = (Math.atan2(-Math.sin(v), -Math.cos(v) * Math.cos(NEIGUNG)) / B), [ox, oy, ot] = ort(AT, q, e);
              setze($(s, "#o"), { cx: ox * r, cy: oy * r, opacity: ot > 0 ? 1 : 0 });
              const n = -Math.cos(v);
              z.innerHTML = Math.abs(n) < 0.1 ? "Die Achse zeigt weder hin noch weg: <b>Frühling oder Herbst</b>." : n > 0 ? "Oben neigt sich die Erde <b>zur Sonne hin</b>. Bei uns ist die warme Zeit." : "Oben neigt sich die Erde <b>von der Sonne weg</b>. Bei uns ist die kalte Zeit.";
              if (ot <= 0) z.innerHTML += " Österreich ist hier auf der Rückseite.";
            });
            zeile(el, "Der Punkt ist Österreich zu Mittag. Größen und Abstände stimmen nicht.");
          },
        },
        {
          h: "Weggekippt heißt: Die Sonne steht tief",
          t: ["Stell dich in Gedanken auf die Kugel, dort wo Österreich ist. Für dich ist der Boden unter den Füßen gerade. Im Dezember kippt er mit der ganzen oberen Hälfte von der Sonne weg.",
            "Das Licht streift deshalb nur flach über dich hinweg. Du siehst das als <b>tief stehende Sonne</b>. Im Juni ist der Boden zur Sonne gekippt, und sie steht hoch. Nicht die Sonne hat sich bewegt, sondern dein Boden steht anders."],
          g(el) {
            const r = 70, cx = 170, cy = 98;
            const s = bild(el, 340, 290, "Erdkugel von der Seite mit einem Menschen in Österreich, darunter seine Sicht", `<g class="zu"></g><g id="l"></g>${kugel(cx, cy, r, 0)}<g id="m"></g><rect x="0" y="266" width="340" height="24" class="fd"/><path class="lt dick" d="M0 266H340"/><g id="u"></g>${T(170, 284, "So sieht es der Mensch dort", "klein mitte")}`);
            const z = zeile(el);
            schatten(s, r, true);
            wahl(el, ["Juni", "Dezember"], (i) => {
              const a = i ? 180 : 0, [x, y] = ort(AT, a, 0), px = cx + x * r, py = cy + y * r, w = Math.atan2(x, -y) / B, d = i ? 1 : -1, h = i ? 19 : 66;
              schatten(s, r, i === 1); setze($(s, "#land"), { d: land(r, 0, a) });
              $(s, "#l").innerHTML = [28, 51, 74, 98, 122, 145, 168].map((v) => { const k = Math.sqrt(Math.max(0, r * r - (v - cy) ** 2)); return `<path class="lc dick" d="M${i ? 4 : 336} ${v}H${i ? cx - k : cx + k}"/>`; }).join("") + (i ? pfeil(4, 98, 60, 98, "lc fett", 12) : pfeil(336, 98, 280, 98, "lc fett", 12));
              $(s, "#m").innerHTML = `<path class="lc fett" d="M${i ? 4 : 336} ${py}H${px}"/><g transform="translate(${px} ${py}) rotate(${w})"><path class="lt fett" d="M-32 0H32"/>${mann("fa", 1)}</g>`;
              const c = Math.cos(h * B), n = Math.sin(h * B); // Linie von der Sonne zum Kopf
              $(s, "#u").innerHTML = `<path class="lc dick" d="M${170 - d * 46 * c} ${247 - 46 * n}L${170 - d * 12 * c} ${247 - 12 * n}"/><g transform="translate(170 266)">${mann("fa", 0.9)}</g>${sonne(170 - d * 62 * c, 247 - 62 * n, 8)}${T(170 + d * 82, 252, i ? "19 Grad, tief" : "66 Grad, hoch", "mitte fett")}`;
              z.innerHTML = i ? "Dezember: Der Boden ist weggekippt, das Licht <b>streift nur darüber</b>." : "Juni: Der Boden ist zur Sonne gekippt, das Licht kommt <b>steil</b>.";
            });
            zeile(el, "Der dicke Strich unter den Füßen ist der Boden in Österreich, zu Mittag.");
          },
        },
        {
          h: "Darum ist auch der Tag so kurz",
          t: ["Die Sonne beleuchtet immer nur eine Hälfte der Kugel. Österreich fährt jeden Tag einmal im Kreis um die Erdachse, durch die helle und durch die dunkle Hälfte.",
            "Weil die obere Hälfte im Dezember weggekippt ist, liegt der größere Teil dieser Runde im Dunkeln. Das sind die langen Nächte. Im Juni ist es umgekehrt. Die schiefe Erdachse macht also beides: tiefe Sonne und kurzen Tag."],
          g(el) {
            const r = 82, cx = 170, cy = 104, e = 52;
            const s = bild(el, 340, 204, "Erdkugel von schräg oben, Österreich fährt durch Licht und Dunkel", `<g id="l"></g>${kugel(cx, cy, r, e)}<g transform="translate(${cx} ${cy})"><path id="a" class="lt dick"/><path id="b" class="lc fett"/><circle id="o" r="7.500" class="fa rand voll"/></g>`);
            const z = zeile(el);
            let dez = 1, u = 12;
            const mal = () => {
              const t = tag(AT, dez ? -23.4 : 23.4), mitt = dez ? 180 : 0, halb = t * 7.5, w = mitt + (u - 12) * 15, [x, y] = ort(AT, w, e), da = Math.abs(u - 12) < t / 2;
              $(s, "#l").innerHTML = [44, 74, 104, 134, 164].map((v) => { const k = Math.sqrt(r * r - (v - cy) ** 2); return dez ? pfeil(4, v, cx - k - 8, v, "lc dick", 9) : pfeil(336, v, cx + k + 8, v, "lc dick", 9); }).join("");
              schatten(s, r, !!dez); setze($(s, "#land"), { d: land(r, e, w) });
              setze($(s, "#a"), { d: kreis(AT, r, e, mitt + halb, mitt + 360 - halb) }); setze($(s, "#b"), { d: kreis(AT, r, e, mitt - halb, mitt + halb) });
              setze($(s, "#o"), { cx: x * r, cy: y * r });
              z.innerHTML = `Österreich ist gerade im <b>${da ? "Hellen" : "Dunkeln"}</b>. Von 24 Stunden sind hier rund ${zahl(t)} hell.`;
            };
            wahl(el, ["Dezember", "Juni"], (i) => { dez = !i; mal(); });
            regler(el, { name: "Uhrzeit", min: 0, max: 24, wert: 12, text: (w) => `${w} Uhr` }, (w) => { u = w; mal(); });
            zeile(el, "Blick von schräg oben. Der Kreis ist der Weg, den Österreich an einem Tag fährt.");
          },
        },
      ],
      merk: "Die Erde steht schief und behält diese Richtung auf ihrem Weg um die Sonne bei. Im Dezember ist unsere Hälfte weggekippt: Die Sonne steht tief und der Tag ist kurz.",
      frage: { f: "Angenommen, die Erdachse stünde genau senkrecht. Was wäre bei uns anders?", a: ["Der Winter würde noch viel länger dauern", "Es wäre überall auf der Erde gleich warm", "Die Sonne stünde mittags immer gleich hoch"], r: 2, w: "Ohne Schieflage neigt sich nichts hin oder weg, also gäbe es kaum Jahreszeiten. Am Äquator bliebe es trotzdem wärmer, weil die Sonne dort höher steht." },
    },
    {
      titel: "Warum ist es in Australien umgekehrt?",
      schritte: [
        {
          h: "Kippt oben weg, kippt unten hin",
          t: ["Denk an eine Wippe: Geht die eine Seite hinauf, geht die andere hinunter. Mit der schiefen Erde aus Teil 2 ist es genauso. Ist die obere Hälfte von der Sonne weggekippt, ist die untere zu ihr hingekippt.",
            "Österreich liegt auf der oberen Hälfte, der <b>Nordhalbkugel</b>. Australien liegt auf der unteren, der <b>Südhalbkugel</b>. Haben wir Winter, steht die Sonne dort hoch, und es ist Sommer. Weihnachten fällt in Australien in die Badezeit."],
          g(el) {
            const r = 72, cx = 170, cy = 100;
            const s = bild(el, 340, 204, "Erdkugel von der Seite mit je einem Menschen in Österreich und Australien", `<g class="zu"></g><g id="l"></g>${kugel(cx, cy, r, 0)}<g id="m"></g><text id="n" y="30" class="mitte fett"></text><text id="n2" y="46" class="klein mitte"></text><text id="u" y="176" class="mitte fett"></text><text id="u2" y="192" class="klein mitte"></text>`);
            const z = zeile(el);
            wahl(el, ["Dezember", "Juni"], (i) => {
              const a = i ? 0 : 180, d = i ? 1 : -1;
              schatten(s, r, !i); setze($(s, "#land"), { d: land(r, 0, i ? -60 : 120) });
              $(s, "#l").innerHTML = [70, 100, 130].map((v) => { const k = Math.sqrt(r * r - (v - cy) ** 2); return i ? pfeil(336, v, cx + k + 8, v, "lc fett", 11) : pfeil(4, v, cx - k - 8, v, "lc fett", 11); }).join("");
              $(s, "#m").innerHTML = [[AT, "fa"], [SYDNEY, "fc"]].map(([b, k]) => { const [x, y] = ort(b, a, 0); return `<g transform="translate(${cx + x * r} ${cy + y * r}) rotate(${Math.atan2(x, -y) / B})"><path class="lt fett" d="M-22 0H22"/>${mann(k, 1)}</g>`; }).join("");
              [["#n", "Österreich"], ["#n2", i ? "Sommer" : "Winter"], ["#u", "Australien"], ["#u2", i ? "Winter" : "Sommer"]].forEach(([q, t]) => { setze($(s, q), { x: cx + d * 124 }); $(s, q).textContent = t; });
              z.innerHTML = i ? "Juni: Oben trifft das Licht <b>steil</b> auf, unten nur schräg." : "Dezember: Unten trifft das Licht <b>steil</b> auf, oben nur schräg.";
            });
            zeile(el, "Die Sonne steht im Dezember links, im Juni rechts. Die Erde bleibt dabei gleich schief. Vereinfacht: Bei beiden Menschen ist gerade Mittag.");
          },
        },
        {
          h: "In der Mitte der Wippe bewegt sich nichts",
          t: ["Setz dich genau in die Mitte einer Wippe: Du gehst weder hinauf noch hinunter. Diese Mitte heißt auf der Erde <b>Äquator</b>. Das ist die gedachte Linie rundherum, genau zwischen oben und unten.",
            "Dort ist der Tag das ganze Jahr rund 12 Stunden lang, und die Sonne steht mittags immer hoch. Darum gibt es am Äquator keinen Winter wie bei uns. Je weiter außen du sitzt, desto größer ist das Auf und Ab."],
          g(el) {
            const P = [[-112, AT, "fa", "Österreich"], [0, 0, "fb", "Äquator"], [80, SYDNEY, "fc", "Sydney"]];
            const s = bild(el, 340, 190, "Wippe mit drei Menschen, in der Mitte der Äquator", `<path class="fd rand" d="M170 116L192 166H148Z"/><path class="lt dick" d="M8 166H332"/><g id="w"><rect x="-142" y="-5" width="284" height="10" rx="5" class="fd rand"/>${P.map(([x, , k]) => `<g transform="translate(${x} -5)">${mann(k, 1.25)}</g>`).join("")}</g>${P.map((q, i) => `<text id="h${i}" x="${170 + q[0]}" class="mitte fett"></text>${T(170 + q[0], 184, q[3], "klein mitte")}`).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Datum", min: 0, max: 12, wert: 0, text: (w) => `21. ${MONATE[(w + 11) % 12]}` }, (w) => {
              const d = stand((w + 11) % 12 + 1), g = d * 0.72;
              setze($(s, "#w"), { transform: `translate(170 110) rotate(${g})` });
              P.forEach(([x, b], i) => { const t = $(s, `#h${i}`); t.textContent = `${zahl(tag(b, d), 1)} h`; setze(t, { y: (110 + x * Math.sin(g * B) - 52).toFixed(1) }); });
              z.innerHTML = Math.abs(d) < 1 ? "Die Wippe ist waagrecht: Überall ist der Tag <b>rund 12 Stunden</b> lang." : d > 0 ? "Bei uns sind die Tage länger, in Sydney kürzer. In der <b>Mitte bleiben es 12</b>." : "In Sydney sind die Tage länger, bei uns kürzer. In der <b>Mitte bleiben es 12</b>.";
            });
            zeile(el, "Die Zahlen zeigen, wie viele Stunden die Sonne scheint. Gerechnet ohne Lichtbrechung in der Luft.");
          },
        },
        {
          h: "Ganz außen geht die Sonne wochenlang nicht unter",
          t: ["Am äußeren Ende der Wippe ist der Ausschlag am größten. Auf der Erde sind das die Gegenden rund um den Nordpol und den Südpol. Das Nordkap in Norwegen liegt schon recht weit außen.",
            "Im Juni ist es so weit zur Sonne gekippt, dass es den ganzen Tag im Hellen bleibt, auch um Mitternacht. Das nennt man <b>Polartag</b>. Im Dezember geht die Sonne dort dafür wochenlang gar nicht auf."],
          g(el) {
            const r = 82, cx = 170, cy = 104, e = 52, NK = 71.2;
            const s = bild(el, 340, 204, "Erdkugel von schräg oben, das Nordkap fährt im Kreis um den Nordpol", `<g id="l"></g>${kugel(cx, cy, r, e)}<g transform="translate(${cx} ${cy})"><path id="a"/><circle id="o" r="7.500" class="fa rand voll"/></g>`);
            const z = zeile(el);
            let dez = 0, u = 12;
            const mal = () => {
              const mitt = dez ? 180 : 0, w = mitt + (u - 12) * 15, [x, y] = ort(NK, w, e);
              $(s, "#l").innerHTML = [44, 74, 104, 134, 164].map((v) => { const k = Math.sqrt(r * r - (v - cy) ** 2); return dez ? pfeil(4, v, cx - k - 8, v, "lc dick", 9) : pfeil(336, v, cx + k + 8, v, "lc dick", 9); }).join("");
              schatten(s, r, !!dez); setze($(s, "#land"), { d: land(r, e, w - 11.8) });
              setze($(s, "#a"), { d: kreis(NK, r, e), class: dez ? "lt dick" : "lc fett" }); setze($(s, "#o"), { cx: x * r, cy: y * r });
              z.innerHTML = dez && Math.abs(u - 12) < 2 ? `${u} Uhr: Am Nordkap <b>dämmert</b> es nur, die Sonne bleibt unter dem Horizont.` : dez ? `${u} Uhr: Das Nordkap ist im <b>Dunkeln</b>, die ganze Runde lang.` : `${u} Uhr: Das Nordkap ist im <b>Hellen</b>, ${u === 0 || u === 24 ? "sogar um Mitternacht" : "die ganze Runde lang"}.`;
            };
            wahl(el, ["Juni", "Dezember"], (i) => { dez = i; mal(); });
            regler(el, { name: "Uhrzeit", min: 0, max: 24, wert: 12, text: (w) => `${w} Uhr` }, (w) => { u = w; mal(); });
            zeile(el, "Blick von schräg oben. Der Punkt ist das Nordkap, der Kreis sein Weg an einem Tag.");
          },
        },
        {
          h: "Am heißesten ist es erst später",
          t: ["Eines passt noch nicht: Der längste Tag ist bei uns im Juni. Am heißesten ist es aber meist erst im Juli oder August. Denn Boden und Meere brauchen Zeit, bis sie warm sind.",
            "Denk an eine Badewanne. Die Sonne ist der Zulauf, der Abfluss ist die Wärme, die wieder ins All entweicht. Nach dem 21. Juni rinnt zwar schon etwas weniger herein, aber noch immer mehr als hinaus. Also steigt der Pegel weiter."],
          g(el) {
            const s = bild(el, 340, 200, "Badewanne mit Zulauf und Abfluss, der Wasserstand steht für die Wärme", `<g class="zu"></g>${sonne(46, 38, 15)}<path class="lt fett" d="M112 24V11M100 11H124"/><path class="fd rand" d="M88 22H130Q144 22 144 36V50H128V40H88Z"/>
              <clipPath id="jahr-wanne"><path d="M76 80H296L282 144Q278 156 264 156H108Q94 156 90 144Z"/></clipPath><path class="fp" d="M76 80H296L282 144Q278 156 264 156H108Q94 156 90 144Z"/><path id="ein" class="lb"/><rect id="w" x="70" width="232" height="90" class="fb" clip-path="url(#jahr-wanne)"/><path class="lt fett" d="M70 80H302M76 80L90 144Q94 156 108 156H264Q278 156 282 144L296 80"/><path id="aus" class="lb"/>
              ${T(158, 34, "Zulauf: Sonne", "klein")}${T(204, 190, "Abfluss: ins All", "klein")}<text id="m" x="226" y="70" class="mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 26, wert: 1, text: (w) => { const t = new Date(2027, 4, 21 + w * 7); return `${t.getDate()}. ${MONATE[t.getMonth()]}`; } }, (w) => {
              const t = (w * 7 - 31) / 365.25, LAG = 0.096, so = Math.cos(t * TAU), st = Math.cos((t - LAG) * TAU), auf = -Math.sin((t - LAG) * TAU);
              const y = 114 - 24 * st; setze($(s, "#w"), { y });
              // Der Pegel steigt genau dann, wenn der Zulauf dicker ist als der Abfluss
              const ab = 9 + 4.9 * st * Math.cos(LAG * TAU), zu = 9 + 4.9 * so;
              setze($(s, "#ein"), { d: `M136 50V${y}`, style: `stroke-width:${zu.toFixed(1)};stroke-linecap:butt` }); setze($(s, "#aus"), { d: "M186 158V200", style: `stroke-width:${ab.toFixed(1)};stroke-linecap:butt` });
              const gipfel = Math.abs(auf) < 0.07;
              $(s, "#m").textContent = gipfel ? "am wärmsten" : auf > 0 ? "wird wärmer" : "wird kühler";
              z.innerHTML = gipfel ? "Zulauf und Abfluss sind gleich stark: <b>Höchststand</b>." : auf > 0 ? (t > 0.01 ? "Der Zulauf lässt schon nach. Trotzdem rinnt noch mehr herein als hinaus: <b>Es wird wärmer</b>." : "Es rinnt mehr herein als hinaus: <b>Es wird wärmer</b>.") : "Jetzt rinnt mehr hinaus als herein: <b>Es wird kühler</b>.";
            });
            zeile(el, "Vereinfachtes Modell mit rund fünf Wochen Verspätung. Das echte Wetter schwankt.");
          },
        },
      ],
      paare: [["Flaches Licht", "Verteilt sich auf mehr Boden"], ["Schiefe Erdachse", "Der Grund für Sommer und Winter"], ["Äquator", "Der Tag dauert das ganze Jahr rund 12 Stunden"], ["Polartag", "Die Sonne geht auch um Mitternacht nicht unter"]],
      merk: "Die schiefe Erde wirkt wie eine Wippe: Ist der Norden zur Sonne geneigt, ist der Süden weggekippt. In der Mitte ändert sich wenig, ganz außen am meisten.",
      frage: { f: "Du fliegst im Juli nach Kapstadt, ganz im Süden von Afrika. Was erwartet dich dort?", a: ["Hochsommer, denn es ist ja Juli", "Winter, denn es liegt im Süden", "Wie immer, in Afrika gibt es keinen Winter"], r: 1, w: "Kapstadt liegt auf der Südhalbkugel, und die ist im Juli von der Sonne weggekippt. Nur rund um den Äquator ändert sich wenig, und der ist weit weg." },
    },
  ],
  quellen: [
    ["VOL.AT: Erde erreicht größten Abstand zur Sonne", "https://www.vol.at/mitten-im-sommer-erde-erreicht-groessten-abstand-zur-sonne/10294502"],
    ["DLR: Warum es im Jänner nicht warm ist", "https://www.dlr.de/de/next/raumfahrt/universum/42-astronomische-fragen/warum-war-ist-es-bei-uns-im-januar-nicht-kuschelig-warm"],
    ["Spektrum: Erde in Sonnennähe", "https://www.spektrum.de/news/erde-in-sonnennaehe-warum-die-supersonne-keinen-sommer-bringt/2303257"],
    ["wissen.de: Warum es erst im Hochsommer so richtig heiß wird", "https://www.wissen.de/warum-es-erst-im-hochsommer-so-richtig-heiss-wird"],
    ["Sonnenhöhe, Tageslänge und Tagesenergie für 47,5° Nord, Äquator, Sydney und Nordkap: eigene Rechnung", ""],
  ],
};
