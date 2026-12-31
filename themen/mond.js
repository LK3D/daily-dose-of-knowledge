import { $, $$, bild, zeile, regler, wahl, setze, zahl, tippbar, T } from "../grafik.js";

const PHASEN = ["Neumond", "Zunehmende Sichel", "Zunehmender Halbmond", "Zunehmender Mond", "Vollmond", "Abnehmender Mond", "Abnehmender Halbmond", "Abnehmende Sichel"];
// Etwas im Bild mit dem Finger ziehen. bei(x, y) bekommt die Stelle in Bildkoordinaten.
const ziehen = (s, g, bei) => {
  g.classList.add("tipp"); g.style.touchAction = "none";
  const da = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); bei(p.x, p.y); };
  g.addEventListener("pointerdown", (e) => g.setPointerCapture(e.pointerId));
  g.addEventListener("pointermove", (e) => { if (g.hasPointerCapture(e.pointerId)) da(e); });
};
// Beleuchteter Teil, von der Nordhalbkugel aus gesehen. a = 0 Neumond, 0.5 Vollmond.
const mondpfad = (a, x, y, r) => {
  const w = a * 2 * Math.PI, k = Math.cos(w), zu = a <= 0.5;
  return `M${x} ${y - r}A${r} ${r} 0 0 ${zu ? 1 : 0} ${x} ${y + r}A${Math.abs(k) * r} ${r} 0 0 ${(k > 0) === zu ? 0 : 1} ${x} ${y - r}Z`;
};

export const karte = {
  id: "mond", kat: "weltall", titel: "Warum hat der Mond Phasen?", kurz: "Mondphasen",
  deckel: `<circle cx="100" cy="100" r="74" class="fnacht rand"/><path class="fc" d="${mondpfad(0.17, 100, 100, 72)}"/><circle cx="148" cy="72" r="8" class="fd zart"/><circle cx="154" cy="112" r="12" class="fd zart"/><path class="fa" d="M28 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3ZM178 160l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>`,
};

export default {
  einstieg: "Sichel, halb, voll, weg. Viele glauben, das sei der Schatten der Erde. Stimmt aber nicht.",
  schaetz: { f: "Wie viel Prozent der Mondkugel beleuchtet die Sonne bei Neumond?", min: 0, max: 100, schritt: 5, r: 50, e: "%", w: "Genau die Hälfte, so wie an jedem anderen Tag. Bei Neumond schaut die helle Seite nur von uns weg." },
  schritte: [
    {
      h: "Eine Hälfte ist immer hell",
      t: ["Die Sonne beleuchtet immer genau eine Hälfte des Mondes, so wie bei der Erde. Nur eine Finsternis unterbricht das kurz.",
        "Was sich ändert, ist unser Blickwinkel. Der Mond wandert um die Erde, und wir sehen mal mehr, mal weniger von der hellen Seite. Schieb den Mond einmal um die Erde."],
      g(el) {
        const s = bild(el, 340, 206, "Mond kreist um die Erde, daneben der Anblick von der Erde", `<g class="zu"></g>
          <circle cx="-12" cy="102" r="42" class="fc rand"/>${[30, 66, 102, 138, 174].map((y) => { const x = Math.abs(y - 102) < 50 ? 36 : 14; return `<path class="lc dick" d="M${x} ${y}H${x + 18}l-6 -4M${x + 18} ${y}l-6 4"/>`; }).join("")}${T(4, 200, "Sonnenlicht", "klein")}
          <circle cx="136" cy="102" r="70" class="ld punktiert"/><path id="b" class="lt punktiert"/><circle cx="136" cy="102" r="18" class="fb rand"/>${T(136, 107, "Erde", "klein mitte aufb")}
          <g id="m"><circle r="26" fill="transparent"/><circle r="13" class="fnacht"/><path class="fc" d="M0 -13A13 13 0 0 0 0 13Z"/><circle r="13" class="lt"/></g>
          <circle cx="282" cy="96" r="50" class="fnacht rand"/><path id="p" class="fc"/>${[[264, 78, 7], [296, 72, 5], [270, 112, 9], [302, 104, 6], [288, 126, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="fd zart"/>`).join("")}${T(278, 172, "Blick von der Erde", "klein mitte")}`);
        const z = zeile(el);
        const r = regler(el, { name: "Tag", min: 0, max: 29, wert: 4, text: (w) => w }, (w) => {
          const a = w / 29.5, x = Math.PI + a * 2 * Math.PI, c = Math.cos(x), d = -Math.sin(x);
          setze($(s, "#m"), { transform: `translate(${136 + 70 * c} ${102 + 70 * d})` });
          setze($(s, "#b"), { d: `M${136 + 24 * c} ${102 + 24 * d}L${136 + 54 * c} ${102 + 54 * d}` });
          setze($(s, "#p"), { d: mondpfad(a, 282, 96, 48) });
          z.innerHTML = `<b>${PHASEN[Math.round(a * 8) % 8]}</b>, ${Math.round(50 * (1 - Math.cos(a * 2 * Math.PI)))} % beleuchtet`;
        });
        ziehen(s, $(s, "#m"), (x, y) => { const a = (Math.atan2(102 - y, x - 136) / Math.PI / 2 + 1.5) % 1; r.setzen(Math.min(29, Math.round(a * 29.5))); });
        zeile(el, "Du kannst auch den kleinen Mond direkt herumziehen.");
      },
    },
    {
      h: "Zunehmend oder abnehmend?",
      t: ["Von Neumond zu Neumond vergehen 29,5 Tage. Für eine Runde um die Erde braucht der Mond zwar nur 27,3 Tage. Aber in der Zeit ist auch die Erde ein Stück um die Sonne weitergewandert, und das muss er noch aufholen.",
        "Merkhilfe für bei uns: Ist die rechte Seite hell, nimmt der Mond zu. Ist die linke Seite hell, nimmt er ab. Auf der Südhalbkugel ist es genau umgekehrt."],
      g(el) {
        // Vier Monde: bei 1 und 3 ist rechts hell, bei 2 und 4 links.
        const m = [[46, 50, 0.13], [130, 40, 0.64], [214, 48, 0.37], [296, 40, 0.87]]; let ort = 0, da = [];
        const s = bild(el, 340, 196, "Vier Monde am Nachthimmel zum Antippen", `<g class="zu"></g><rect width="340" height="196" class="fnacht"/><g class="voll">${[[14, 14], [88, 20], [90, 92], [172, 16], [174, 98], [254, 14], [256, 90], [328, 96], [10, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" class="fc"/>`).join("")}</g>
          <g id="o1"><path class="fd rand" d="M-4 200V160L44 118L82 152L140 108L198 158L250 122L296 154L344 128V200Z"/><path class="fp rand" d="M44 118L30 130L40 133L48 129L57 130ZM140 108L122 122L134 128L143 122L157 123ZM250 122L236 132L247 137L255 131L264 133Z"/><path class="fb rand" d="M-4 200V182Q80 158 170 178T344 172V200Z"/><path class="fp rand" d="M226 164H258V184H226Z"/><path class="fa rand" d="M220 166L242 150L264 166Z"/><rect x="236" y="170" width="11" height="9" class="fc"/><g class="fnacht"><path d="M58 186L68 158L78 186ZM80 188L89 164L98 188Z"/></g></g>
          <g id="o2"><path class="fa rand" d="M62 172C70 134 88 124 116 124H232C262 124 274 140 284 172Z"/><path class="lt" d="M112 132Q104 148 106 166M146 130V166M184 130Q188 148 184 166M222 132Q234 148 234 166"/><path class="fd rand" d="M-4 200V174Q90 162 170 170T344 168V200Z"/><path class="fb rand" d="M18 186a10 9 0 0 1 20 0ZM292 190a12 11 0 0 1 24 0ZM150 192a8 7 0 0 1 16 0Z"/></g>
          ${m.map(([x, y, a]) => `<g class="k"><rect x="${x - 40}" y="${y - 32}" width="80" height="86" fill="transparent"/><circle cx="${x}" cy="${y}" r="26" class="fnacht"/><path class="fc" d="${mondpfad(a, x, y, 26)}"/><circle cx="${x}" cy="${y}" r="26" class="ld"/><text x="${x}" y="${y + 44}" class="mitte aufnacht"></text></g>`).join("")}`);
        const z = zeile(el), land = () => (ort ? "Australien" : "Österreich"), zu = (i) => (i % 2 === 0) !== !!ort;
        const mal = () => { [1, 2].forEach((k) => setze($(s, `#o${k}`), { opacity: ort === k - 1 ? 1 : 0 })); $$(s, ".k").forEach((g, i) => { $(g, "text").textContent = da[i] ? (zu(i) ? "nimmt zu" : "nimmt ab") : ""; setze($$(g, "circle")[1], { class: da[i] ? `${zu(i) ? "la" : "ld"} fett` : "ld" }); }); };
        wahl(el, ["Österreich", "Australien"], (i) => { ort = i; da = []; mal(); z.innerHTML = `Du schaust in <b>${land()}</b> in den Himmel. Welche zwei Monde nehmen gerade zu? Tipp sie an.`; });
        tippbar(s, ".k", (i) => {
          da[i] = true; mal();
          const seite = i % 2 ? "links" : "rechts", alle = [0, 1, 2, 3].filter(zu).every((k) => da[k]);
          z.innerHTML = zu(i) ? `Stimmt. <b>${seite === "links" ? "Links" : "Rechts"} hell</b> heißt in ${land()}: Er nimmt zu.${alle ? (ort ? " Beide gefunden." : " Beide gefunden, probier jetzt Australien.") : ""}` : `Nein. <b>${seite === "links" ? "Links" : "Rechts"} hell</b> heißt in ${land()}: Er nimmt ab.`;
        });
        zeile(el, "Vier verschiedene Nächte in einem Bild.");
      },
    },
    {
      h: "Immer dasselbe Gesicht",
      t: ["Wir sehen immer dieselbe Seite des Mondes. Er dreht sich aber schon, nur eben genau einmal pro Umlauf. So bleibt uns immer dieselbe Hälfte zugewandt.",
        "Das ist kein Zufall. Die Schwerkraft der Erde hat seine Drehung über lange Zeit so weit gebremst, bis beides gleich lang dauerte. Die Rückseite ist übrigens nicht dunkel, sie bekommt genauso viel Sonne."],
      g(el) {
        // Mondkugel von der Erde aus. l = Länge in Grad (0 schaut im echten Leben immer zu uns), y = Höhe, r = Größe
        const flecken = [[-24, -12, 6, "fl"], [24, -12, 6, "fl"], [-62, 14, 7, "fd"], [58, 20, 5, "fd"], [0, -34, 5, "fd"], [110, -8, 8, "fd"], [150, 14, 10, "fd"], [180, -18, 12, "fd"], [215, 10, 8, "fd"], [250, -20, 7, "fd"]];
        let tag = 0, art = 0;
        const s = bild(el, 340, 214, "Mond kreist um die Erde, daneben der Blick von der Erde", `<circle cx="106" cy="107" r="78" class="ld punktiert"/><circle cx="106" cy="107" r="24" class="fb rand"/><path class="fd" d="M92 98q8 -10 16 -5t9 9q-8 6 -14 3t-11 -7ZM106 116q8 -3 11 3t-5 7 -6 -10Z"/>
          <path id="l" class="lt punktiert"/><g id="m"><circle r="22" class="fc rand"/><circle cx="-10" cy="-8" r="2.600" class="fl"/><circle cx="-10" cy="8" r="2.600" class="fl"/><path class="lt dick" d="M-16 -5Q-19 0 -16 5"/></g>
          <circle cx="276" cy="98" r="52" class="fc rand"/><g id="f"></g>${T(276, 176, "Blick von der Erde", "klein mitte")}`);
        const z = zeile(el);
        const mal = () => {
          const w = (-tag * 2 * Math.PI) / 27.3, d = art ? -w : 0, x = Math.cos(w), y = Math.sin(w), R = 50;
          setze($(s, "#m"), { transform: `translate(${106 + 78 * x} ${107 + 78 * y}) rotate(${art ? 0 : (w * 180) / Math.PI})` });
          setze($(s, "#l"), { d: `M${106 + 30 * x} ${107 + 30 * y}L${106 + 52 * x} ${107 + 52 * y}` });
          const lage = (l, h) => { const b = Math.sqrt(R * R - h * h), a = (l * Math.PI) / 180 - d; return [276 + b * Math.sin(a), 98 + h, Math.cos(a)]; };
          const mund = Array.from({ length: 13 }, (_, i) => lage(-24 + i * 4, 14 + 7 * Math.cos(((i - 6) / 6) * 1.3))).filter((p) => p[2] > 0.05);
          $(s, "#f").innerHTML = flecken.map(([l, h, r, k]) => { const [X, Y, c] = lage(l, h); return c > 0.08 ? `<ellipse cx="${X.toFixed(1)}" cy="${Y}" rx="${(r * c).toFixed(1)}" ry="${r}" class="${k} ${k === "fd" ? "rand" : ""}"/>` : ""; }).join("") + (mund.length > 1 ? `<path class="lt fett" d="M${mund.map(([X, Y]) => `${X.toFixed(1)} ${Y.toFixed(1)}`).join("L")}"/>` : "");
          z.innerHTML = !art ? "Eine Drehung pro Umlauf: Das <b>Gesicht</b> schaut immer zur Erde." : Math.cos(d) < -0.3 ? "Ohne Eigendrehung würden wir jetzt die <b>Rückseite</b> sehen." : "Ohne Eigendrehung wandert das <b>Gesicht</b> zur Seite.";
        };
        wahl(el, ["Echt", "Ohne Drehung"], (i) => { art = i; mal(); });
        regler(el, { name: "Mond wandern lassen", min: 0, max: 27, wert: 3, text: (w) => `Tag ${w}` }, (w) => { tag = w; mal(); });
        zeile(el, "Links von oben gesehen, das Gesicht ist zum Merken dazugemalt.");
      },
    },
    {
      h: "Wann doch ein Schatten fällt",
      t: ["Der Erdschatten spielt nur bei einer Mondfinsternis mit. Dafür müssen Sonne, Erde und Mond genau in einer Linie stehen.",
        "Das passiert nicht jeden Monat, weil die Mondbahn um etwa 5 Grad gekippt ist. Meistens zieht der Vollmond knapp über oder unter dem Schatten vorbei."],
      g(el) {
        const st = [[24, 176], [66, 222], [98, 180], [120, 208], [226, 186], [254, 220], [286, 178], [318, 206]];
        const s = bild(el, 340, 232, "Seitenansicht mit Erdschatten und Mond, darunter der Blick zum Himmel", `<g class="zu"></g>
          <circle cx="-14" cy="80" r="64" class="fc rand"/>${T(5, 84, "Sonne", "klein aufc")}<path class="lc" d="M54 58L132 60M54 102L132 100"/><path class="fnacht" d="M150 58L340 68V92L150 102Z"/><circle cx="150" cy="80" r="22" class="fb rand"/>${T(150, 85, "Erde", "klein mitte aufb")}${T(212, 84, "Schatten", "klein aufnacht")}
          <path class="ld punktiert" d="M300 8V152"/><g id="m"><circle r="7" class="fc rand voll"/></g>
          <rect y="164" width="340" height="68" class="fnacht"/><g class="voll">${st.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" class="fc"/>`).join("")}</g>${T(10, 202, "Am Himmel", "klein aufnacht")}
          <clipPath id="mond-kl"><circle cx="172" cy="198" r="28"/></clipPath><circle cx="172" cy="198" r="28" class="fc"/><g clip-path="url(#mond-kl)"><circle cx="160" cy="188" r="7" class="fd zart"/><circle cx="182" cy="206" r="9" class="fd zart"/><circle cx="184" cy="184" r="4" class="fd zart"/><circle id="r" cx="172" cy="198" r="29" class="fa"/><circle id="k" r="58" class="fnacht"/></g><circle cx="172" cy="198" r="28" class="ld"/>`);
        const z = zeile(el);
        regler(el, { name: "Höhe über der Linie", min: -5, max: 5, schritt: 0.5, wert: 4, text: (w) => `${zahl(w, 1).replace("-", "−")}°` }, (w) => {
          const ganz = Math.abs(w) <= 0.5, halb = Math.abs(w) === 1;
          setze($(s, "#m"), { transform: `translate(300 ${80 - w * 14})` });
          setze($(s, "#m circle"), { class: `${ganz ? "fa" : "fc"} rand voll` });
          setze($(s, "#r"), { opacity: ganz ? 1 : 0 }); setze($(s, "#k"), { opacity: ganz ? 0 : 1, cx: 172, cy: 198 + w * 58 });
          z.innerHTML = ganz ? "<b>Mondfinsternis!</b> Der Mond steht ganz im Erdschatten und leuchtet rötlich." : halb ? "<b>Teilweise Finsternis:</b> Der Schatten erwischt nur ein Stück." : "Ganz normaler <b>Vollmond</b>, der Schatten geht vorbei.";
        });
        zeile(el, "Winkel und Abstände sind nicht maßstäblich.");
      },
    },
  ],
  paare: [["Neumond", "Die helle Hälfte schaut von uns weg"], ["Vollmond", "Wir sehen die ganze helle Hälfte"], ["Zunehmender Mond", "In Österreich ist die rechte Seite hell"], ["Mondfinsternis", "Der Mond steht im Schatten der Erde"]],
  merk: "Die Sonne beleuchtet immer eine Mondhälfte. Die Phasen entstehen, weil wir sie im Lauf von 29,5 Tagen aus verschiedenen Winkeln sehen, nicht durch den Schatten der Erde.",
  frage: {
    f: "Am Abend siehst du in Österreich eine Sichel, die rechts leuchtet. Was heißt das?",
    a: ["Der Mond nimmt ab", "Der Mond nimmt zu", "Die Erde wirft gerade ihren Schatten darauf"],
    r: 1, w: "Rechts hell heißt auf der Nordhalbkugel: zunehmend.",
  },
  quellen: [
    ["NASA: Top Moon Questions", "https://science.nasa.gov/moon/top-moon-questions/"],
    ["NASA: Moon Phases", "https://science.nasa.gov/moon/moon-phases"],
    ["NASA: Moon in Motion", "https://moon.nasa.gov/moon-in-motion/overview"],
  ],
};
