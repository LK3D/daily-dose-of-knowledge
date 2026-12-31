import { $, $$, bild, zeile, regler, wahl, setze, tippbar, grenze, T } from "../grafik.js";

// Das A als Zeichnung: t = 0 Ochsenkopf, 1 Aleph, 2 Alpha, 3 A. Immer dieselben drei Striche, überblendet und gedreht.
const mix = (a, b, t) => a.map((p, i) => p.map((v, k) => v + (b[i][k] - v) * t));
const strich = (a, b, n) => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / (n - 1), a[1] + ((b[1] - a[1]) * i) / (n - 1)]);
const BEIN = [[[-58, -86], [-88, -66], [-76, -38], [-40, -32], [-34, 4], [-22, 42], [0, 62]], strich([-54, -60], [0, 62], 7), strich([-46, -62], [0, 62], 7), strich([-49, -58], [0, 62], 7)];
const QUER = [[[-40, -32], [0, -42], [40, -32]], strich([-74, -4], [74, -4], 3), strich([-32, -26], [27, -10], 3), strich([-34, -22], [34, -22], 3)];
const stand = (l, t) => { const i = Math.min(2, Math.floor(t)); return mix(l[i], l[i + 1], t - i); };
const f1 = (n) => n.toFixed(1);
// weiche Linie durch alle Punkte
const glatt = (p) => p.slice(1).reduce((d, b, i) => { const a = p[i], v = p[i - 1] ?? a, n = p[i + 2] ?? b; return `${d}C${f1(a[0] + (b[0] - v[0]) / 6)} ${f1(a[1] + (b[1] - v[1]) / 6)} ${f1(b[0] - (n[0] - a[0]) / 6)} ${f1(b[1] - (n[1] - a[1]) / 6)} ${f1(b[0])} ${f1(b[1])}`; }, `M${f1(p[0][0])} ${f1(p[0][1])}`);
const zeichen = (t, k = 1) => {
  const L = stand(BEIN, t), R = L.map(([x, y]) => [-x, y]), Q = stand(QUER, t), ochs = grenze(1 - t * 1.8, 0, 1), rom = grenze(t - 2, 0, 1), b = (w) => `style="stroke-width:${f1(w * k)}px"`;
  return `<g transform="rotate(${f1(90 * Math.min(t, 2))})">${ochs ? `<g opacity="${ochs.toFixed(2)}"><path class="fd" d="${glatt([...L.slice(3), ...R.slice(3).reverse().slice(1)])}Q0 -44 ${f1(L[3][0])} ${f1(L[3][1])}Z"/><path class="fd lt" ${b(4)} d="M-44 -26C-62 -30 -76 -20 -80 -6C-64 -2 -50 -8 -42 -18ZM44 -26C62 -30 76 -20 80 -6C64 -2 50 -8 42 -18Z"/><circle cx="-17" cy="-6" r="5.500" class="fl"/><circle cx="17" cy="-6" r="5.500" class="fl"/><circle cx="-7" cy="46" r="3" class="fl"/><circle cx="7" cy="46" r="3" class="fl"/></g>` : ""}
    <path class="lt" ${b(8 + 7 * rom)} d="${glatt(L)}"/><path class="lt" ${b(8 - 2 * rom)} d="${glatt(R)}"/><path class="lt" ${b(8 - 2 * rom)} d="${glatt(Q)}"/>${rom ? `<path class="lt" opacity="${rom.toFixed(2)}" ${b(6)} d="M-68 -64H-32M34 -64H66"/>` : ""}</g>`;
};

// Vereinfachte Küsten aus Längen- und Breitengraden.
const px = ([l, b]) => [(l - 8) * 11, (44.9 - b) * 13.6];
const land = (p) => `M${p.map((q) => px(q).map(f1).join(" ")).join("L")}Z`;
const KUESTEN = [
  [[7, 46], [7, 44.2], [8.9, 44.4], [9.8, 44.05], [10.3, 43.55], [10.5, 42.95], [11.1, 42.4], [12.25, 41.75], [13.5, 41.22], [14.2, 40.8], [14.9, 40.5], [15.3, 40.03], [16.1, 38.9], [15.65, 38], [16.1, 37.93], [16.6, 38.4], [17.15, 39], [16.6, 39.65], [16.9, 40.4], [17.9, 40.25], [18.37, 39.8], [18.5, 40.15], [18, 40.65], [16.9, 41.13], [15.95, 41.55], [16.18, 41.85], [15.2, 41.95], [14.2, 42.48], [13.5, 43.62], [12.6, 44.05], [12.3, 44.6], [12.4, 46]],
  [[13.6, 46], [13.9, 44.8], [14.9, 44.9], [15.2, 44.1], [16.4, 43.5], [18.1, 42.6], [19.4, 41.85], [19.4, 40.4], [20, 39.7], [20.75, 38.95], [21.3, 38.35], [22.9, 38.15], [22.9, 37.95], [21.7, 38.2], [21.15, 37.85], [21.7, 36.9], [22.4, 36.5], [22.8, 36.8], [23.15, 36.5], [22.95, 37.3], [23.45, 37.45], [23.2, 37.9], [23.6, 37.9], [24.05, 37.65], [24, 38.2], [22.95, 38.9], [23.3, 39.2], [22.65, 39.9], [22.7, 40.5], [23.3, 40.2], [24.3, 40.15], [23.85, 40.7], [24.4, 40.9], [25.9, 40.85], [26.2, 40.1], [27.5, 40.97], [28.9, 41], [28.2, 41.6], [27.6, 42.5], [27.95, 43.2], [28.7, 44], [28.7, 46]],
  [[29.2, 41.2], [31.4, 41.3], [33.3, 42], [35.1, 42.05], [36.3, 41.4], [37.5, 41], [40, 41], [40, 26], [35.6, 26], [34.8, 28.1], [34.95, 29.5], [34.45, 28.2], [34.25, 27.75], [33.6, 28.15], [33.2, 28.7], [32.6, 29.9], [32.3, 29.6], [32.7, 28.8], [33.3, 28], [34, 26], [7, 26], [7, 36.9], [9.85, 37.3], [10.3, 36.85], [11.05, 37.05], [10.6, 36.4], [11.1, 35.2], [10.1, 33.9], [11.1, 33.4], [13.2, 32.9], [15.2, 32.35], [16.6, 31.2], [19.2, 30.3], [20.05, 31], [20.05, 32.1], [21.6, 32.93], [23.2, 32.4], [25.2, 31.55], [27.25, 31.37], [29, 30.85], [31, 31.6], [32.3, 31.27], [33.8, 31.13], [34.4, 31.5], [34.97, 32.83], [35.65, 34.12], [35.75, 35.5], [36.15, 36.6], [34.6, 36.75], [33.9, 36.25], [32.8, 36.03], [32, 36.53], [30.7, 36.87], [30.5, 36.3], [29.1, 36.6], [27.4, 36.7], [27.2, 37.7], [26.3, 38.3], [26.9, 38.5], [26.8, 39.4], [26.1, 39.5], [26.3, 40.05], [27.8, 40.4], [29.4, 40.6]],
  [[12.45, 37.9], [13.3, 38.2], [15.6, 38.27], [15.1, 37.4], [15.1, 36.68], [12.9, 37.55]], [[8.2, 40.9], [9.2, 41.25], [9.8, 40.5], [9.55, 39.15], [8.9, 38.9], [8.4, 39.2]], [[8.6, 42.4], [9.4, 43], [9.55, 42.1], [9.2, 41.4], [8.7, 41.7]], [[23.55, 35.5], [25.1, 35.35], [26.3, 35.25], [26.2, 35], [24.8, 34.95], [23.55, 35.25]], [[32.3, 35.05], [33, 35.35], [34.55, 35.7], [33.95, 35.05], [32.9, 34.6]],
].map((p) => `<path class="fd rand" d="${land(p)}"/>`).join("");

export const karte = {
  id: "alphabet", kat: "geschichte", titel: "Woher kommt unser Alphabet?", kurz: "Alphabet",
  deckel: `<g transform="translate(100 104) scale(1.08)"><path class="fa rand" d="M-42 -34L-26 40Q0 82 26 40L42 -34Q0 -52 -42 -34Z"/><path class="fc rand" d="M-40 -32C-66 -34 -92 -52 -66 -92C-70 -64 -54 -54 -30 -50ZM40 -32C66 -34 92 -52 66 -92C70 -64 54 -54 30 -50Z"/><path class="fa rand" d="M-43 -26C-66 -30 -80 -18 -84 0C-66 4 -50 -4 -39 -12ZM43 -26C66 -30 80 -18 84 0C66 4 50 -4 39 -12Z"/><circle cx="-18" cy="-8" r="7" class="fl"/><circle cx="18" cy="-8" r="7" class="fl"/><path class="fp rand" d="M-20 34Q0 20 20 34Q20 62 0 62T-20 34Z"/><circle cx="-8" cy="44" r="3.500" class="fl"/><circle cx="8" cy="44" r="3.500" class="fl"/></g>`,
};

export default {
  einstieg: "Dreh ein großes A auf den Kopf. Siehst du die Hörner? Unser erster Buchstabe war einmal ein Ochse, und mehr als 3.500 Jahre später schreibst du immer noch damit.",
  schaetz: { f: "Wie viele Buchstaben hatte das Alphabet der Phönizier, von dem unseres abstammt?", min: 2, max: 100, schritt: 1, r: 22, e: "Buchstaben", w: "Nur 22, und alle standen für Mitlaute. Wer Hieroglyphen lesen wollte, musste viel mehr Zeichen kennen." },
  schritte: [
    {
      h: "Ein Ochse wird zum A",
      t: ["Am Anfang stand ein gezeichneter Ochsenkopf. Über die Jahrhunderte wurde er immer einfacher: erst nur noch ein Dreieck mit zwei Strichen für die Hörner, dann drei gerade Linien.",
        "Dabei drehte er sich. Bei den Phöniziern lag er auf der Seite, bei den Griechen stand er schließlich auf den Hörnern. Zieh den Ochsen durch die Zeit."],
      g(el) {
        const st = [["Ochsenkopf", "<b>Ochsenkopf:</b> Solche Zeichen gab es vermutlich ab etwa 1850 v. Chr. Gefunden wurden sie unter anderem am Sinai."], ["Aleph", "<b>Aleph</b> bei den Phöniziern, um 1000 v. Chr. Das Wort heißt Ochse."], ["Alpha", "<b>Alpha</b> bei den Griechen, ab etwa 800 v. Chr. Anfangs lag es noch auf der Seite."], ["A", "<b>A</b> bei den Römern. Die beiden Beine sind die alten Hörner."]];
        const s = bild(el, 340, 240, "Ein Ochsenkopf verwandelt sich Schritt für Schritt in ein A", `<g id="g" transform="translate(170 94)"></g>${[0, 1, 2, 3].map((i) => `<g class="mini" transform="translate(${50 + i * 80} 212)"><circle r="25" class="fp"/><g transform="translate(0 ${[3, 0, 1, 1][i]}) scale(.2)">${zeichen(i, 1.7)}</g></g>`).join("")}<path class="ld" d="M80 212H100M160 212H180M240 212H260"/>`);
        const z = zeile(el);
        zeile(el, "Schematisch. Die Zeichen sahen je nach Ort und Zeit etwas anders aus.");
        regler(el, { name: "Zeit", min: 0, max: 3, schritt: 0.02, wert: 0, text: (t) => st[Math.round(t)][0] }, (t) => {
          $(s, "#g").innerHTML = zeichen(t); const n = Math.round(t);
          $$(s, ".mini").forEach((m, i) => { setze(m.firstElementChild, { class: `${i === n ? "fc rand" : "fp"}` }); setze(m, { opacity: i === n ? 1 : 0.55 }); });
          z.innerHTML = st[n][1];
        });
      },
    },
    {
      h: "Nur der erste Laut zählt",
      t: ["Der Trick dahinter ist genial einfach. Ein Bild steht nicht mehr für die ganze Sache, sondern nur für den ersten Laut ihres Namens. Das Haus hieß bet, also bedeutet das Bild vom Haus einfach B.",
        "Damit reichen gut zwanzig Zeichen für jedes Wort der Sprache, statt für jedes Ding ein eigenes Bild zu brauchen. Tipp auf die Bilder, dann siehst du, was aus ihnen geworden ist."],
      g(el) {
        const d = [
          ["Haus", "bet", "B", `<path class="fa rand" d="M-42 -8L0 -44L42 -8Z"/><rect x="-32" y="-8" width="64" height="44" class="fp rand"/><rect x="-9" y="8" width="18" height="28" class="fb rand"/><rect x="14" y="2" width="12" height="12" class="fc rand"/>`, "M34 36V-34H-34V36H10V8", "<b>Haus</b> hieß bet. Gezeichnet wurde der Grundriss mit dem Eingang. Der erste Laut ist das <b>B</b>."],
          ["Kamel", "gimel", "G", `<path class="fc rand" d="M-40 -34Q-46 -40 -38 -43H-26Q-18 -42 -19 -34L-17 -12Q-14 -8 -8 -14Q4 -42 18 -14Q34 -14 37 2L40 14L36 16L33 6L32 38H24L22 12H-6L-8 38H-16L-17 10Q-30 6 -29 -16L-31 -31Z"/><circle cx="-31" cy="-36" r="2" class="fl"/>`, "M-26 36L4 -34L30 8", "Den Namen <b>gimel</b> deutet man meist als Kamel. Manche Forscher sehen im Zeichen eher ein Wurfholz. Der erste Laut ist das <b>G</b>."],
          ["Wasser", "mem", "M", `<path class="lb sehrfett" d="M-42 -26q10.500 -14 21 0t21 0 21 0 21 0M-42 0q10.500 -14 21 0t21 0 21 0 21 0M-42 26q10.500 -14 21 0t21 0 21 0 21 0"/>`, "M-42 14L-28 -14L-14 14L0 -14L14 14L28 -14L42 14", "<b>Wasser</b> hieß mem. In den Zacken vom <b>M</b> siehst du heute noch die Wellen."],
        ];
        const an = [0, 0, 0];
        const s = bild(el, 340, 178, "Haus, Kamel und Wasser verwandeln sich in B, G und M", d.map((_, i) => `<g class="k"><rect x="${4 + i * 114}" y="6" width="104" height="166" rx="8" class="fd rand"/><g transform="translate(${56 + i * 114} 66)"></g><text x="${56 + i * 114}" y="136" class="mitte mittel fett"></text><g transform="translate(${56 + i * 114} 156)">${[-14, 0, 14].map((x) => `<circle cx="${x}" r="4" class="voll"/>`).join("")}</g></g>`).join(""));
        const z = zeile(el);
        zeile(el, "Bild, altes Zeichen, heutiger Buchstabe. Zeichen vereinfacht.");
        const mal = (i) => { const [bildname, name, b, svg, alt] = d[i], g = $$(s, ".k")[i], a = an[i]; g.children[1].innerHTML = a === 0 ? svg : a === 1 ? `<path class="lt sehrfett" d="${alt}"/>` : `<text x="0" y="30" class="mitte fett" style="font-size:84px">${b}</text>`; g.children[2].textContent = [bildname, name, b === "G" ? "und C" : "heute"][a]; $$(g.children[3], "circle").forEach((c, j) => setze(c, { class: `${j === a ? "fl" : "fp"} rand voll` })); };
        const nimm = (i) => { $$(s, ".k").forEach((g, j) => setze(g.firstElementChild, { class: `rand ${i === j ? "fgp" : "fd"}` })); z.innerHTML = d[i][5]; };
        tippbar(s, ".k", (i) => { an[i] = (an[i] + 1) % 3; mal(i); nimm(i); });
        [0, 1, 2].forEach(mal); nimm(0);
      },
    },
    {
      h: "Hase, Hose oder Haus?",
      t: ["Die Phönizier schrieben nur Mitlaute. Die Selbstlaute dachte man sich beim Lesen dazu. In ihrer Sprache ging das gut, im Deutschen wäre es oft ein Ratespiel.",
        "Auch die Griechen brauchten mehr. Einige phönizische Zeichen standen für Laute, die es im Griechischen nicht gab. Aleph war so einer, ein Knacken in der Kehle. Also verwendeten sie diese Zeichen für Vokale. So bekam das A seinen Klang."],
      g(el) {
        const w = [["H", "S"], ["H", "a", "S", "e"], ["H", "o", "S", "e"], ["H", "a", "u", "S"]];
        const bilder = [
          `<path class="fc rand" d="M-12 -20C-26 -52 -18 -62 -11 -56C-4 -50 -4 -34 -3 -24C0 -40 6 -58 13 -54C20 -48 10 -30 6 -20C16 -14 18 0 8 6C30 12 34 44 20 50H-18C-32 44 -26 14 -8 6C-20 0 -20 -14 -12 -20Z"/><circle cx="-6" cy="-9" r="2.500" class="fl"/><circle cx="6" cy="-9" r="2.500" class="fl"/><circle cx="27" cy="40" r="8" class="fp rand"/><path class="lt" d="M-3 0H3L0 3ZM-8 50V36M8 50V36"/>`,
          `<path class="fb rand" d="M-26 -46H26L32 50H8L0 -10L-8 50H-32Z"/><path class="lt" d="M-26 -34H26M0 -34V-10M-24 -34Q-20 -20 -28 -16M24 -34Q20 -20 28 -16"/>`,
          `<path class="fp rand" d="M-32 -10H32V50H-32Z"/><path class="fa rand" d="M-42 -8L0 -48L42 -8Z"/><rect x="-9" y="20" width="18" height="30" class="fc rand"/><rect x="-26" y="2" width="14" height="14" class="fb rand"/><rect x="12" y="2" width="14" height="14" class="fb rand"/>`,
        ];
        const s = bild(el, 340, 214, "Die Buchstaben H und S mit verschiedenen Vokalen und die Bilder dazu", `<g id="w"></g>${bilder.map((b, i) => `<g class="b" transform="translate(${58 + i * 112} 156)">${b}</g>`).join("")}`);
        const z = zeile(el);
        wahl(el, ["nur HS", "a + e", "o + e", "a + u"], (i) => {
          const n = w[i].length, x0 = 170 - (n * 52 - 8) / 2;
          $(s, "#w").innerHTML = w[i].map((b, k) => { const v = b === b.toLowerCase(), x = x0 + k * 52; return `<rect x="${x}" y="10" width="44" height="54" rx="5" class="${v ? "fa" : "fp"} rand"/><text x="${x + 22}" y="48" class="mitte fett ${v ? "aufa" : ""}" style="font-size:32px">${b.toUpperCase()}</text>`; }).join("");
          $$(s, ".b").forEach((g, k) => setze(g, { opacity: !i || k === i - 1 ? 1 : 0.18 }));
          z.innerHTML = ["Ohne Vokale passen <b>alle drei</b> Bilder.", "Mit A und E ist es eindeutig der <b>Hase</b>.", "Mit O und E ist es die <b>Hose</b>.", "Mit A und U ist es das <b>Haus</b>."][i];
        });
      },
    },
    {
      h: "Einmal übers Mittelmeer",
      t: ["Zu den ältesten bekannten Zeichen gehören die vom Sinai. Geschrieben haben sie Menschen, die eine semitische Sprache sprachen. Die Phönizier, daheim im heutigen Libanon, übernahmen die Idee. Mit ihnen kam sie rund ums Mittelmeer.",
        "Von den Griechen kam sie nach Italien, zuerst zu den Etruskern, dann zu den Römern. Mit deren Reich verbreitete sie sich in weiten Teilen Europas. Selbst das Wort erzählt davon: Alpha und Beta ergeben Alphabet."],
      g(el) {
        const o = [[33.45, 29.1, "Sinai", "ab ca. 1850 v. Chr.", 0, "Bilder werden zu Lauten. Wie alt die Zeichen genau sind, ist umstritten."], [35.65, 34.1, "Phönizien", "um 1000 v. Chr.", 1, "22 Zeichen, nur Mitlaute, geschrieben von rechts nach links."], [23.4, 38.4, "Griechenland", "ab ca. 800 v. Chr.", 2, "Jetzt gibt es auch eigene Zeichen für Vokale."], [11.6, 42.75, "Etrusker", "in Mittelitalien", 2.4, "Sie übernehmen die griechischen Buchstaben und geben sie weiter."], [12.6, 41.8, "Rom", "von den Etruskern gelernt", 3, "Das lateinische Alphabet entsteht. Wir schreiben heute noch damit."]];
        const p = o.map((q) => px(q)), zug = [[p[0], [310, 180], p[1]], [p[1], [262, 138], p[2]], [p[2], [150, 118], p[3]], [p[3], [38, 40], p[4]]];
        const ort = (i, t) => { const [a, m, b] = zug[i]; return [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * m[k] + t * t * b[k]); };
        const s = bild(el, 340, 236, "Karte vom östlichen Mittelmeer mit dem Weg des Alphabets", `<g class="zu"></g>${[[150, 158], [128, 86], [236, 150], [84, 70], [196, 128]].map(([x, y]) => `<path class="lb" d="M${x} ${y}q5 -5 10 0t10 0"/>`).join("")}${KUESTEN}<path id="weg" class="la fett"/>${p.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.500" class="fp rand voll"/>`).join("")}<g id="m"><circle r="20" class="fc rand"/><g id="z" transform="scale(.155)"></g></g>
          <rect x="8" y="176" width="212" height="54" rx="6" class="fgp rand"/><text id="n" x="18" y="198" class="mittel fett"></text><text id="d" x="18" y="219"></text>`);
        const z = zeile(el);
        zeile(el, "Vereinfachte Karte mit heutigen Küsten. Der genaue Weg ist schematisch.");
        regler(el, { name: "Station", min: 0, max: 4, schritt: 0.02, wert: 0, text: (t) => o[Math.round(t)][2] }, (t) => {
          const i = Math.min(3, Math.floor(t)), r = t - i, n = Math.round(t), hier = ort(i, r);
          let d = `M${p[0].map(f1).join(" ")}`;
          for (let j = 0; j <= i; j++) for (let k = 1; k <= 12; k++) d += `L${ort(j, (j < i ? 1 : r) * (k / 12)).map(f1).join(" ")}`;
          setze($(s, "#weg"), { d }); setze($(s, "#m"), { transform: `translate(${f1(grenze(hier[0], 22, 318))} ${f1(grenze(hier[1], 22, 212))})` });
          $(s, "#z").innerHTML = zeichen(o[i][4] + (o[i + 1][4] - o[i][4]) * r, 2);
          $(s, "#n").textContent = o[n][2]; $(s, "#d").textContent = o[n][3]; z.innerHTML = o[n][5];
        });
      },
    },
  ],
  paare: [["Aleph", "Ochse, daraus wurde das A"], ["Bet", "Haus, daraus wurde das B"], ["Mem", "Wasser, daraus wurde das M"], ["Vokale", "Diese Zeichen kamen erst bei den Griechen dazu"]],
  merk: "Viele unserer Buchstaben waren einmal Bilder. Vom Bild blieb nur der erste Laut seines Namens, und die Griechen machten daraus auch Vokale.",
  frage: { f: "Wie wurde aus dem Ochsenzeichen ein A?", a: ["Die Griechen nutzten das freie Zeichen für einen Vokal", "Das griechische Wort für Ochse beginnt mit einem A", "Die Römer erfanden für das alte Bild einen neuen Klang"], r: 0, w: "Aleph stand für ein Knacken in der Kehle, das es im Griechischen nicht gab. Das Zeichen war frei, und ein Zeichen für A fehlte." },
  quellen: [
    ["Dictionary.com: The letter A", "https://www.dictionary.com/articles/a"],
    ["DeWiki: A", "https://dewiki.de/Lexikon/A"],
    ["Herbert E. Brekle: Vom Rinderkopf zum ABC", "https://epub.uni-regensburg.de/16735/1/Rinderkopf.pdf"],
    ["Duolingo Blog: Entstehung des Alphabets", "https://blog.duolingo.com/entstehung-des-alphabets/"],
    ["Wikipedia: Gimel", "https://en.wikipedia.org/wiki/Gimel"],
  ],
};
