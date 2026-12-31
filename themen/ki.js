import { $, $$, bild, zeile, regler, knopf, setze, tippbar, wuerfel, zahl, T } from "../grafik.js";

const apfel = (f = "fa") => `<path class="lt dick" d="M0 -9Q0 -17 4 -21"/><path class="${f} rand" d="M0 -10C-6 -15 -18 -13 -17 1C-16 13 -7 18 0 15C7 18 16 13 17 1C18 -13 6 -15 0 -10Z"/>`;
const birne = (f = "fc") => `<path class="lt dick" d="M0 -21Q1 -28 5 -31"/><path class="${f} rand" d="M0 -23C-9 -23 -7 -11 -11 -4C-18 4 -16 18 0 18C16 18 18 4 11 -4C7 -11 9 -23 0 -23Z"/>`;
const ART = ["Apfel", "Birne"], ZEICHEN = [apfel, birne];

// 24 erfundene Früchte [Breite, Höhe, ist Birne], dazu ein echtes Training mit Gradientenabstieg
const r = wuerfel(35), streu = () => (r() + r() + r() - 1.5) / 1.5;
const OBST = Array.from({ length: 24 }, (_, i) => (i % 2 ? [0.36 + streu() * 0.5, 0.7 + streu() * 0.38, 1] : [0.62 + streu() * 0.5, 0.32 + streu() * 0.4, 0]));
const LAUF = (() => {
  let w = [-2, -1.6, 1.9]; const p = [];
  for (let k = 0; k <= 40; k++) {
    const g = [0, 0, 0], falsch = []; let e = 0;
    OBST.forEach(([x, y, t], i) => { const q = 1 / (1 + Math.exp(-(w[0] * x + w[1] * y + w[2]))); e -= Math.log(t ? q : 1 - q); if (q > 0.5 !== !!t) falsch.push(i); g[0] += (q - t) * x; g[1] += (q - t) * y; g[2] += q - t; });
    p.push({ w, e: e / 24, falsch }); w = w.map((v, i) => v - (3.2 * g[i]) / 24);
  }
  return p;
})();

const SAETZE = ["Die Katze trinkt Milch", "Die Katze trinkt Wasser", "Die Katze schläft", "Die Kuh trinkt Wasser", "Die Oma trinkt Kaffee", "Die Oma trinkt Wasser", "Die Oma liest Zeitung", "Die Kuh frisst Gras"];

export const karte = {
  id: "ki", kat: "technik", titel: "Wie lernt eine künstliche Intelligenz?", kurz: "KI",
  deckel: `<rect x="80" y="156" width="40" height="22" class="fd rand"/><rect x="22" y="106" width="20" height="34" rx="6" class="fc rand"/><rect x="158" y="106" width="20" height="34" rx="6" class="fc rand"/><rect x="36" y="76" width="128" height="88" rx="20" class="fb rand"/><circle cx="74" cy="114" r="15" class="fp rand"/><circle cx="126" cy="114" r="15" class="fp rand"/><circle cx="77" cy="116" r="6" class="fl"/><circle cx="129" cy="116" r="6" class="fl"/><path class="lt fett" d="M78 144Q100 156 122 144"/><path class="fl" d="M58 58V80Q100 96 142 80V58Z"/><path class="fa rand" d="M100 18L184 50L100 82L16 50Z"/><path class="lt fett" d="M100 50L166 62V96"/><circle cx="166" cy="100" r="8" class="fc rand voll"/>`,
};

export default {
  einstieg: "Einer lernenden KI erklärt niemand, was ein Apfel ist. Sie sieht Beispiele, rät oft daneben und bessert sich dabei immer wieder ein kleines Stück.",
  schaetz: { f: "Das Sprachmodell GPT-3 kam 2020 heraus. Wie viele Milliarden Stellschrauben hat es?", min: 0, max: 300, schritt: 5, r: 175, e: "Milliarden", w: "175 Milliarden. Keine davon stellt ein Mensch ein. Das macht der Computer beim Training selbst, in vielen kleinen Schritten." },
  schritte: [
    {
      h: "Beispiele statt Regeln",
      t: ["Ein normales Programm folgt Regeln, die jemand hineingeschrieben hat. Aber welche Regel beschreibt einen Apfel? Rot, grün oder gelb, groß oder klein, manchmal angebissen. Da kommt man an kein Ende.",
        "Lernende Programme gehen es umgekehrt an. Sie bekommen viele Beispiele, oft samt richtiger Antwort, und suchen das Muster selbst. Was in den Beispielen fehlt, kennen sie auch nicht."],
      g(el) {
        const b = [[0, 1, -6], [1, 0.95, 5], [0, 0.86, 8], [1, 1.05, -7], [0, 1.08, 0], [1, 0.86, 10]], an = new Set();
        const s = bild(el, 340, 222, "Sechs Früchte als Beispiele, darunter ein Computer, der eine neue Frucht errät", `${b.map(([a, g, w], i) => `<g class="b"><rect x="${5 + i * 55.4}" y="6" width="51" height="78" rx="7" class="fd rand"/><g transform="translate(${30.5 + i * 55.4} ${a ? 42 : 38}) rotate(${w}) scale(${g})">${ZEICHEN[a]()}</g>${T(30.5 + i * 55.4, 77, ART[a], "klein mitte")}</g>`).join("")}
          <ellipse cx="66" cy="190" rx="50" ry="10" class="fp rand"/><g transform="translate(66 166) scale(1.2)">${birne("fc")}</g>${T(66, 217, "Was ist das?", "klein mitte")}<path class="lt dick" d="M124 158H166M158 150L166 158L158 166"/>
          <rect x="184" y="104" width="146" height="90" rx="8" class="fl"/><rect x="192" y="112" width="130" height="74" rx="3" class="fp"/><path class="fl" d="M242 194H272L280 208H234Z"/><g id="a"></g><text id="t" x="257" y="180" class="mitte fett"></text>`);
        const z = zeile(el);
        const mal = () => {
          const arten = new Set([...an].map((i) => b[i][0])), tipp = arten.has(1) ? 1 : arten.has(0) ? 0 : -1;
          $$(s, ".b").forEach((g, i) => { setze(g.children[0], { class: `${an.has(i) ? "fb" : "fd"} rand` }); setze(g.lastElementChild, { class: `klein mitte ${an.has(i) ? "aufb fett" : ""}` }); });
          $(s, "#a").innerHTML = tipp < 0 ? T(257, 152, "?", "riesig mitte") : `<g transform="translate(257 145) scale(.9)">${ZEICHEN[tipp]()}</g>`;
          $(s, "#t").textContent = tipp < 0 ? "" : ART[tipp];
          z.innerHTML = tipp < 0 ? "Noch <b>kein Beispiel</b> gesehen, also keine Ahnung." : arten.size > 1 ? "Es kennt jetzt beide Sorten und liegt <b>richtig</b>." : tipp ? "Richtig, aber nur weil es <b>nichts anderes</b> kennt." : "<b>Falsch.</b> Es kennt nur Äpfel, also ist alles ein Apfel.";
        };
        tippbar(s, ".b", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(); }); mal();
        zeile(el, "Tipp oben auf Früchte, um sie dem Computer zu zeigen. Vereinfachtes Beispiel.");
      },
    },
    {
      h: "Ein Neuron zählt gewichtet zusammen",
      t: ["Viele KI-Systeme bestehen aus künstlichen Neuronen. So ein Neuron bekommt Zahlen, nimmt jede mit einem Gewicht mal und zählt alles zusammen. Ist die Summe groß genug, springt es an.",
        "Das Gewicht sagt, wie wichtig eine Eingabe ist. Es darf auch negativ sein und dagegen sprechen. Stell das Neuron so ein, dass der Schirm nur bei Wolken ohne Sonne aufgeht."],
      g(el) {
        const an = [1, 1], w = [2, 2], auf = (a, b) => a * w[0] + b * w[1] >= 3, minus = (v) => String(v).replace("-", "−");
        const s = bild(el, 340, 204, "Ein Neuron mit zwei Eingaben steuert einen Regenschirm", `<path id="l0" d="M78 52L166 92"/><path id="l1" d="M78 152L166 112"/><path id="l2" d="M208 102H248"/>
          <g class="e"><rect x="8" y="16" width="72" height="72" rx="10" class="rand"/><path class="fp rand" d="M26 66a11 11 0 0 1 1 -22a16 16 0 0 1 30 -3a13 13 0 0 1 6 25Z"/></g>
          <g class="e"><rect x="8" y="116" width="72" height="72" rx="10" class="rand"/><path class="lt dick" d="M44 128v5M44 171v5M20 152h5M63 152h5M27 135l4 4M57 165l4 4M61 135l-4 4M31 165l-4 4"/><circle cx="44" cy="152" r="13" class="fp rand"/></g>
          <circle id="n" cx="186" cy="102" r="30" class="rand"/><text id="u" x="186" y="110" class="gross mitte"></text>${T(186, 152, "Summe", "klein mitte")}
          <text id="g0" x="128" y="58" class="mitte fett"></text><text id="g1" x="128" y="158" class="mitte fett"></text>
          <g id="auf"><path class="lt dick" d="M292 96V150q0 9 9 9t9 -9"/><path class="fa rand" d="M250 100a42 42 0 0 1 84 0q-7 -8 -14 0q-7 -8 -14 0q-7 -8 -14 0q-7 -8 -14 0q-7 -8 -14 0q-7 -8 -14 0Z"/><path class="lt dick" d="M292 58v-8"/></g>
          <g id="zu"><path class="lt dick" d="M292 140v12q0 9 9 9t9 -9M292 58v-8"/><path class="fd rand" d="M292 56L303 136L292 144L281 136Z"/><path class="lt" d="M292 56V142"/></g>`);
        const z = zeile(el), z2 = zeile(el);
        const mal = () => {
          const sum = an[0] * w[0] + an[1] * w[1], ja = sum >= 3, gut = [[0, 0, 0], [1, 0, 1], [0, 1, 0], [1, 1, 0]].filter(([a, b, x]) => auf(a, b) === !!x).length;
          $$(s, ".e").forEach((g, i) => { setze(g, { opacity: an[i] ? 1 : 0.45 }); setze(g.children[0], { class: `${an[i] ? "fb" : "fd"} rand` }); });
          [0, 1].forEach((i) => { const l = $(s, `#l${i}`); setze(l, { class: w[i] < 0 ? "la" : "lb", opacity: an[i] ? 1 : 0.35 }); l.style.strokeWidth = 1 + Math.abs(w[i]) * 2; $(s, `#g${i}`).textContent = `× ${minus(w[i])}`; });
          setze($(s, "#l2"), { class: ja ? "la sehrfett" : "ld dick" }); setze($(s, "#n"), { class: `${ja ? "fa" : "fd"} rand` }); setze($(s, "#u"), { class: `gross mitte ${ja ? "aufa" : ""}` }); $(s, "#u").textContent = minus(sum);
          setze($(s, "#auf"), { opacity: ja ? 1 : 0 }); setze($(s, "#zu"), { opacity: ja ? 0 : 1 });
          z.innerHTML = gut === 4 ? "<b>Geschafft.</b> Es passt bei allen vier Wetterlagen." : `Passt bei <b>${gut} von 4</b> Wetterlagen. Ab Summe 3 geht der Schirm auf.`;
        };
        z2.textContent = "Tipp auf Wolke und Sonne, um sie ein- und auszuschalten.";
        tippbar(s, ".e", (i) => { an[i] ^= 1; mal(); });
        ["Gewicht der Wolke", "Gewicht der Sonne"].forEach((n, i) => regler(el, { name: n, min: -5, max: 5, wert: 2, text: minus }, (v) => { w[i] = v; mal(); }));
        el.append(z2);
      },
    },
    {
      h: "Fehler messen, ein bisschen drehen",
      t: ["Beim Lernen dreht niemand von Hand. Am Anfang stehen die Gewichte irgendwo, und das Ergebnis ist entsprechend schlecht. Der Computer misst, wie groß der Fehler ist, und verstellt jedes Gewicht ein Stückchen so, dass er kleiner wird.",
        "Das ist wie Absteigen im Nebel: Du siehst das Tal nicht, spürst aber, wo es bergab geht. Hier lernt eine Linie, Äpfel und Birnen zu trennen."],
      g(el) {
        const X = 12, Y = 8, B = 214, H = 200, px = (x) => X + x * B, py = (y) => Y + H - y * H, ex = (k) => 246 + k * 2.1, ey = (e) => 150 - e * 92;
        const seite = (w, vz) => { const f = ([x, y]) => vz * (w[0] * x + w[1] * y + w[2]), e = [[0, 0], [1, 0], [1, 1], [0, 1]], o = []; e.forEach((p, i) => { const q = e[(i + 1) % 4], a = f(p), b = f(q); if (a >= 0) o.push(p); if (a * b < 0) { const t = a / (a - b); o.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } }); return o; };
        const pfad = (o) => (o.length ? `M${o.map(([x, y]) => `${px(x).toFixed(1)} ${py(y).toFixed(1)}`).join("L")}Z` : "");
        const s = bild(el, 340, 226, "Eine Linie trennt Äpfel und Birnen nach Breite und Höhe, daneben die Fehlerkurve", `<rect x="${X}" y="${Y}" width="${B}" height="${H}" class="fp rand"/><path id="fa" class="fa zart"/><path id="fc" class="fc zart"/><path id="l" class="lt fett"/><rect x="${X}" y="${Y}" width="${B}" height="${H}" class="lt"/>
          <g class="duenn">${OBST.map(([x, y, t]) => `<g transform="translate(${px(x).toFixed(1)} ${py(y).toFixed(1)}) scale(.5)">${ZEICHEN[t]()}</g>`).join("")}</g><g id="f"></g>
          ${T(226, 222, "breiter", "klein ende")}${T(16, 22, "höher", "klein hof")}${T(286, 40, "Fehler", "klein mitte")}<path class="lt" d="M244 52V152H334"/><path id="k" class="la dick"/><circle id="p" r="6" class="fa rand voll"/>${T(288, 170, "Runden", "klein mitte")}`);
        const z = zeile(el);
        regler(el, { name: "Lernrunden", min: 0, max: 40, wert: 0 }, (k) => {
          const { w, e, falsch } = LAUF[k], o = seite(w, 1), l = o.filter(([x, y]) => Math.abs(w[0] * x + w[1] * y + w[2]) < 1e-9);
          setze($(s, "#fc"), { d: pfad(o) }); setze($(s, "#fa"), { d: pfad(seite(w, -1)) }); setze($(s, "#l"), { d: l.length > 1 ? pfad(l) : "" });
          $(s, "#f").innerHTML = falsch.map((i) => `<circle cx="${px(OBST[i][0]).toFixed(1)}" cy="${(py(OBST[i][1]) - 1).toFixed(1)}" r="14" class="lt dick"/>`).join("");
          setze($(s, "#k"), { d: `M${LAUF.slice(0, k + 1).map((q, j) => `${ex(j).toFixed(1)} ${ey(q.e).toFixed(1)}`).join("L")}` }); setze($(s, "#p"), { cx: ex(k), cy: ey(e) });
          z.innerHTML = falsch.length ? `<b>${falsch.length} von 24</b> Früchten ${falsch.length === 1 ? "liegt" : "liegen"} auf der falschen Seite.` : "<b>Alle 24</b> Früchte liegen richtig.";
        });
        zeile(el, "Erfundene Früchte, aber echt gerechnet. Eingekreist ist, was falsch liegt.");
      },
    },
    {
      h: "Sprachmodelle raten das nächste Wort",
      t: ["Ein Chatbot hat riesige Mengen Text gesehen. Er rechnet aus, welches Wortstück als nächstes am besten passt, hängt es an und beginnt von vorne. So wächst ein ganzer Satz.",
        "Dabei zählt, was wahrscheinlich klingt, nicht was wahr ist. Deshalb kommen manchmal erfundene Angaben heraus, sogenannte Halluzinationen. Bei wichtigen Dingen lohnt sich also ein Blick in eine echte Quelle."],
      g(el) {
        const s = bild(el, 340, 236, "Ein kleines Sprachmodell baut einen Satz aus acht Übungssätzen", `<path class="fp rand" d="M6 6H334V46L326 42L318 46L310 42L302 46L294 42L286 46L278 42L270 46L262 42L254 46L246 42L238 46L230 42L222 46L214 42L206 46L198 42L190 46L182 42L174 46L166 42L158 46L150 42L142 46L134 42L126 46L118 42L110 46L102 42L94 46L86 42L78 46L70 42L62 46L54 42L46 46L38 42L30 46L22 42L14 46L6 42Z"/><text id="t" x="18" y="31" class="mittel fett"></text><g id="w"></g><path class="ld" d="M6 164H334"/>${SAETZE.map((x, i) => `<text x="${i % 2 ? 176 : 8}" y="${181 + Math.floor(i / 2) * 17}" class="klein u">${x}.</text>`).join("")}`);
        const z = zeile(el); let satz = ["Die"];
        const mal = () => {
          const nach = {}; let n = 0; const letzt = satz[satz.length - 1];
          SAETZE.forEach((x) => { const a = x.split(" "), i = a.indexOf(letzt); if (i >= 0 && a[i + 1]) { nach[a[i + 1]] = (nach[a[i + 1]] || 0) + 1; n += 1; } });
          const l = Object.entries(nach).sort((a, b) => b[1] - a[1]), jetzt = satz.join(" "), echt = SAETZE.includes(jetzt);
          $(s, "#t").textContent = n ? `${jetzt} …` : `${jetzt}.`;
          $(s, "#w").innerHTML = n ? l.map(([x, k], i) => `<g class="n"><rect x="6" y="${54 + i * 35}" width="328" height="31" rx="6" class="fd rand"/>${T(16, 74 + i * 35, x)}<rect x="92" y="${61 + i * 35}" width="${(170 * k) / n}" height="17" class="fa rand"/>${T(326, 74 + i * 35, `${k} von ${n}`, "ende fett")}</g>`).join("") : `<g transform="translate(170 92)">${echt ? '<path class="lb sehrfett" d="M-22 0L-6 16L24 -18"/>' : T(0, 16, "?", "riesig mitte")}</g>${T(170, 146, echt ? "Steht so in den Übungssätzen" : "Steht in keinem Übungssatz", "mitte")}`;
          $$(s, ".u").forEach((u, i) => setze(u, { class: `klein u ${SAETZE[i] === jetzt ? "fett" : ""}`, opacity: (` ${SAETZE[i]} `).includes(` ${letzt} `) ? 1 : 0.45 }));
          tippbar(s, ".n", (i) => { satz.push(l[i][0]); mal(); });
          z.innerHTML = n ? `Was kommt nach <b>„${letzt}“</b>? Tipp auf ein Wort.` : echt ? "Diesmal ist ein <b>echter Satz</b> herausgekommen." : "Klingt glatt, ist aber <b>neu zusammengewürfelt</b>. Ob es stimmt, weiß das Modell nicht.";
        };
        mal(); zeile(el, "Winziges Modell: Es zählt nur, wie oft ein Wort in den acht Übungssätzen im Bild folgt.");
        knopf(el, "Neuer Satz", () => { satz = ["Die"]; mal(); });
      },
    },
  ],
  paare: [["Gewicht", "sagt, wie wichtig eine Eingabe ist"], ["Training", "üben, Fehler messen, ein wenig verstellen"], ["Sprachmodell", "sagt das nächste Wortstück voraus"], ["Halluzination", "klingt überzeugend, ist aber erfunden"]],
  merk: "Eine KI rät, misst den Fehler und verstellt ihre Gewichte ein kleines Stück, immer und immer wieder. Sprachmodelle sagen so das nächste Wortstück voraus und können dabei falsch liegen.",
  frage: { f: "Was ändert sich in einem neuronalen Netz, wenn es lernt?", a: ["Die Regeln, die jemand hineinschreibt", "Die Gewichte in den Neuronen", "Die Beispiele, bis sie dazupassen"], r: 1, w: "Beispiele und Rechenweg bleiben gleich. Verstellt werden nur die Gewichte, und zwar so, dass der Fehler kleiner wird." },
  quellen: [["Max-Planck-Institut für Informatik: Folien zu maschinellem Lernen", "https://www.mpi-inf.mpg.de/fileadmin/inf/d1/teaching/winter19/Ideen/Folien/ML2019Part2.pdf"], ["Google: Was ist ein Large Language Model?", "https://developers.google.com/machine-learning/crash-course/llm/transformers?hl=de"], ["SRF: KI-Glossar", "https://www.srf.ch/wissen/kuenstliche-intelligenz/ki-glossar-wichtige-begriffe-rund-um-ki-einfach-erklaert"], ["Brown u. a.: Language Models are Few-Shot Learners (GPT-3)", "https://arxiv.org/abs/2005.14165"], ["Trennlinie und Wortmodell: eigene Rechnung mit erfundenen Beispielen", ""]],
};
