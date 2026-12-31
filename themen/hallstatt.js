import { $, $$, bild, zeile, regler, wahl, setze, tippbar, lauf, wuerfel, grenze, T } from "../grafik.js";

// Vereinfachte Küsten aus Längen- und Breitengraden.
const px = ([l, b]) => [(l + 13) * 5.9, (59 - b) * 8.3];
const land = (p) => `M${p.map((q) => px(q).map((n) => n.toFixed(1)).join(" ")).join("L")}Z`;
const KUESTEN = [
  [[-5.6, 36], [-6.4, 36.8], [-8.9, 37], [-9.5, 38.7], [-8.8, 41.2], [-9.2, 43.1], [-7.7, 43.8], [-3.8, 43.5], [-1.6, 43.4], [-1.2, 44.7], [-1.2, 46.1], [-2.5, 47.3], [-4.7, 48], [-4.6, 48.6], [-1.6, 48.7], [-1.8, 49.7], [0.1, 49.5], [1.6, 50.9], [3.5, 51.4], [4.6, 52.9], [7, 53.5], [8.6, 53.9], [8.1, 55.6], [8.2, 57], [10.6, 57.7], [10.9, 56.3], [9.8, 55.2], [11, 54.2], [12.5, 54.4], [14.2, 53.9], [16.5, 54.5], [18.6, 54.7], [19.4, 54.3], [20, 54.9], [21.1, 55.7], [21, 57], [22.6, 57.7], [24.2, 57], [24.4, 58.3], [23.5, 59.2], [24, 61], [47, 61], [47, 27], [-15, 27], [-10, 29.5], [-9.8, 31], [-7.6, 33.6], [-5.9, 35.8], [-2.9, 35.3], [0, 35.9], [3, 36.8], [7.5, 37], [9.8, 37.3], [11, 37], [10.2, 34.3], [11.2, 33.2], [15.2, 32.3], [19.2, 30.3], [20.1, 32], [21.7, 32.9], [25, 31.6], [29, 30.9], [31, 31.6], [34.2, 31.3], [35.1, 33], [35.9, 35.5], [36.1, 36.7], [34, 36.3], [32.5, 36.1], [30.6, 36.8], [28.2, 36.7], [26.3, 38.4], [26.9, 39.4], [26.2, 40], [28.9, 40.9], [31.4, 41.3], [35, 42], [38.5, 41], [41.5, 41.6], [39.3, 43.8], [37.3, 45], [35.4, 45], [33.6, 44.5], [32.8, 45.5], [33.5, 46.1], [30.7, 46.4], [29.6, 45.2], [28.6, 43.8], [27.7, 42.5], [28.9, 41.2], [26.1, 40.6], [24, 40.8], [22.9, 40.4], [22.9, 39.2], [24, 38], [23.1, 36.5], [21.7, 36.8], [21.2, 38.2], [19.4, 40.5], [19.5, 41.8], [16.4, 43.5], [14.8, 45], [13.7, 44.9], [13.7, 45.7], [12.3, 45.3], [12.4, 44.2], [13.6, 43.6], [14.3, 42.4], [16.1, 41.8], [18.5, 40.2], [16.9, 40.5], [17.1, 39], [15.7, 37.9], [16.1, 38.8], [15.6, 40], [14.2, 40.8], [12.3, 41.7], [10.4, 43.2], [8.9, 44.4], [7.5, 43.8], [6.2, 43.1], [4.5, 43.4], [3.1, 43.1], [3.2, 41.9], [0.7, 40.8], [-0.3, 39.4], [0.2, 38.7], [-0.7, 37.6], [-2.2, 36.7], [-4.4, 36.7]],
  [[5, 62], [5.2, 60], [5.6, 58.8], [7, 58], [8.5, 58.3], [10.5, 59.3], [11.3, 58.9], [12, 57.5], [12.9, 55.5], [14.2, 55.4], [16.3, 56.6], [16.8, 58.5], [18.8, 59.8], [18, 62]],
  [[-5.5, 50.1], [-3.5, 50.3], [1.3, 51.2], [1.7, 52.7], [0.2, 53.2], [-1.5, 55], [-2, 57.6], [-4, 57.7], [-3.2, 58.6], [-5, 58.6], [-5.6, 56.3], [-4.9, 54.8], [-3.1, 54], [-4.5, 53.2], [-4.3, 52.2], [-5.2, 51.8], [-3, 51.4]], [[-6, 52.2], [-6.1, 54.5], [-8, 55.2], [-10, 54.1], [-10.2, 52], [-8, 51.7]],
  [[12.45, 37.9], [13.3, 38.2], [15.6, 38.2], [15.1, 36.7]], [[8.2, 40.9], [9.2, 41.2], [9.7, 40.3], [9.5, 39.1], [8.5, 39]], [[8.6, 42.4], [9.4, 43], [9.5, 42], [9.1, 41.4]], [[23.5, 35.5], [26.3, 35.3], [26.2, 35], [23.5, 35.1]], [[32.3, 35], [34.5, 35.6], [33.8, 34.8], [32.6, 34.6]],
].map((p) => `<path class="fd rand" d="${land(p)}"/>`).join("");

const balken = (x, y) => `<path class="fp rand" d="M${82 + x} ${84 + y}H${98 + x}L${262 + x} ${184 + y}V${192 + y}H${248 + x}Z"/>`; // Wange der Stiege
const herz = "M0 40C-10 24 -40 14 -40 -12C-40 -36 -8 -38 0 -16C8 -38 40 -36 40 -12C40 14 10 24 0 40Z";

export const karte = {
  id: "hallstatt", kat: "geschichte", titel: "Was lag im Salzberg von Hallstatt?", kurz: "Hallstatt",
  deckel: `<path class="fd rand" d="M8 178L64 58L88 88L122 20L192 178Z"/><path class="fp rand" d="M122 20L99 66L112 60L122 74L132 58L145 72Z"/><path class="fnacht rand" d="M46 178V130Q46 86 98 86T150 130V178Z"/><path class="fc rand" d="M56 178V162H76V146H96V130H116V114H142V178Z"/><path class="fa rand" d="M72 118c-12 -10 0 -20 -2 -30c14 8 18 22 8 30Z"/>`,
};

export default {
  einstieg: "Vor mehr als 3.000 Jahren ließen Bergleute im Hallstätter Salzberg ihren Müll liegen. Heute ist genau dieser Müll ein Schatz. Fast nichts davon ist verrottet.",
  schaetz: { f: "Im Berg steht eine Holzstiege. Vor wie vielen Jahren wurden die Bäume dafür gefällt?", min: 100, max: 6000, schritt: 10, r: 3370, e: "Jahre", w: "Vor rund 3.370 Jahren, also 1344 und 1343 v. Chr. Das verraten die Jahresringe im Holz. Sie gilt als älteste Holzstiege Europas." },
  schritte: [
    {
      h: "Zwei Zeiten, zwei Bergwerke",
      t: ["Spätestens um 1500 v. Chr. wurde in Hallstatt im großen Stil Salz abgebaut. Mit Pickeln aus Bronze schlugen die Leute kleine Brocken aus dem Fels. In der späten Bronzezeit verschüttete eine Rutschung die Gruben.",
        "In der Eisenzeit ging es an anderer Stelle weiter. Jetzt lösten sie ganze Platten aus der Wand, und zwar in Herzform. Manche Blöcke wogen über 100 Kilo."],
      g(el) {
        const wand = `<path class="fd rand" d="M190 6H336V210H214L196 170L206 120L188 70Z"/>`;
        const s = bild(el, 340, 214, "Bergmann mit Pickel vor einer Salzwand", `<rect x="4" y="6" width="332" height="204" rx="6" class="fnacht"/>
          <g class="w">${wand}${[[206, 44], [224, 36], [242, 46], [260, 38], [278, 48], [296, 40], [314, 50], [226, 124], [244, 132], [262, 122], [280, 134], [298, 126], [316, 136]].map(([x, y]) => `<path class="fnacht rand" d="M${x} ${y}q5 6 4 26t-4 34q-6 -14 -5 -32t5 -28Z"/>`).join("")}<path class="fp rand" d="M160 204L166 192L176 188L184 204ZM182 204L188 190L200 186L206 204ZM170 190L178 178L190 180L192 192ZM142 204L148 196L156 198L160 204Z"/><path class="fa rand" d="M32 204Q24 166 34 146H62Q72 166 64 204Z"/><path class="fp rand" d="M36 146L40 138L48 142L54 135L60 146Z"/><path class="lt dick" d="M62 150Q80 172 65 196"/></g>
          <g class="w">${wand}<g transform="translate(272 92) scale(1.25)"><path class="fnacht rand" d="${herz}"/><path class="lp dick" d="M0 -16V40"/></g><g transform="translate(158 188) rotate(-16) scale(.55)"><path class="fp rand" d="${herz}"/></g></g>
          <path class="fd rand" d="M4 204H336V210H4Z"/><g><path class="fa rand" d="M84 204L88 152H112L118 204H106L101 172L96 204Z"/><path class="fb rand" d="M84 154L88 104Q100 94 114 104L116 154Z"/><circle cx="101" cy="82" r="14" class="fp rand"/><path class="fc rand" d="M86 80Q88 62 102 62T116 80Z"/></g>
          <g id="arm"><path class="lc sehrfett" d="M106 116L176 82"/><path id="p" class="rand" d="M166 58Q186 74 192 104L180 92Q172 76 162 66Z"/><path class="lb sehrfett" d="M104 114L136 101"/></g>
          <g transform="translate(34 46)"><path class="lc sehrfett" d="M0 30L18 10"/><path class="fa" d="M18 12c-12 -10 0 -18 -2 -28c14 8 16 20 8 28Z"/></g>`);
        const z = zeile(el);
        zeile(el, "Schematisch.");
        lauf(el, (t) => setze($(s, "#arm"), { transform: `rotate(${(-28 * Math.max(0, Math.sin(t * 2.6)) ** 2).toFixed(1)} 104 114)` }));
        wahl(el, ["Bronzezeit", "Eisenzeit"], (i) => {
          $$(s, ".w").forEach((g, j) => setze(g, { opacity: i === j ? 1 : 0 })); setze($(s, "#p"), { class: `${i ? "fd" : "fa"} rand` });
          z.innerHTML = i ? "<b>Ab etwa 800 v. Chr.:</b> große Platten in Herzform. Vom Herz im Fels bleibt eine Mulde, die man heute noch sieht." : "<b>Ab etwa 1500 v. Chr.:</b> kleine Brocken, in Säcken aus Tierhaut weggetragen.";
        });
      },
    },
    {
      h: "Salz trocknet Bakterien aus",
      t: ["Holz, Leder und Wolle verrotten normalerweise, weil Bakterien sie fressen. Im Salz geht das nicht. Es entzieht den Bakterien das Wasser, und fast alle sterben ab.",
        "Dazu kommt der Druck des Berges. Er presste den Abfall mit dem Salz zu einer dichten Masse zusammen, in die keine Luft mehr kommt. Was dort hineingeriet, blieb liegen wie eingefroren."],
      g(el) {
        const r = wuerfel(21), loch = Array.from({ length: 34 }, () => [r() * 128 - 64, r() * 112 - 58, r()]), bak = Array.from({ length: 26 }, () => [r() * 132 - 66, r() * 116 - 60, r() * 180, r()]), kri = Array.from({ length: 13 }, () => [r() * 136 - 68, r() * 120 - 62, r() * 90]);
        const schuh = `<path class="fc rand" d="M-46 -34H-14L-10 -14Q8 -6 30 0Q46 4 46 16V22H-46Z"/><path class="lt" d="M-30 -34V-10M-12 -20L-24 -12M-6 -12L-18 -4M2 -8L-8 2"/><path class="lt dick" d="M-46 22H46"/><path class="fa rand" d="M-52 38L30 34V42L-52 46ZM28 28H52Q60 38 52 50H28Z"/>`;
        const s = bild(el, 340, 208, "Lederschuh und Holzschaufel in Erde und in Salz", `<clipPath id="hallstatt-erde"><rect x="6" y="28" width="160" height="150" rx="8"/></clipPath>
          <rect x="6" y="28" width="160" height="150" rx="8" class="fd rand"/><g clip-path="url(#hallstatt-erde)"><g transform="translate(86 104)">${schuh}<g id="l"></g><g id="b" class="voll"></g></g></g>
          <rect x="174" y="28" width="160" height="150" rx="8" class="fp rand"/><g transform="translate(254 104)">${kri.map(([x, y, w]) => `<rect x="-7" y="-7" width="14" height="14" class="ld" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${w.toFixed(0)})"/>`).join("")}${schuh}<g id="t" class="voll"></g></g>
          <path class="lt" d="M14 28H158Q166 28 166 36V170Q166 178 158 178H14Q6 178 6 170V36Q6 28 14 28Z"/>${T(86, 18, "Erde", "mitte fett")}${T(254, 18, "Salz", "mitte fett")}<text id="e1" x="86" y="200" class="mitte klein"></text><text id="e2" x="254" y="200" class="mitte klein"></text>`);
        const z = zeile(el);
        zeile(el, "Vereinfachtes Beispiel. Wie schnell etwas verrottet, hängt stark vom Boden ab.");
        regler(el, { name: "Vergangene Zeit", min: 0, max: 100, wert: 0, text: (w) => (w < 8 ? "frisch verloren" : w < 40 ? "Jahre" : w < 72 ? "Jahrhunderte" : "Jahrtausende") }, (w) => {
          const weg = grenze((w - 6) / 60, 0, 1);
          $(s, "#l").innerHTML = loch.map(([x, y, q]) => { const g = grenze(weg * 1.5 - q * 0.5, 0, 1) * 25; return g > 0.5 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${g.toFixed(1)}" class="fd"/>` : ""; }).join("") + (weg >= 1 ? `<rect x="-80" y="-76" width="160" height="150" class="fd"/>` : "");
          const da = w > 78 ? 6 : Math.round(5 + weg * 21);
          $(s, "#b").innerHTML = bak.slice(0, da).map(([x, y, a]) => `<rect x="-6" y="-3" width="12" height="6" rx="3" class="fa" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)})"/>`).join("");
          $(s, "#t").innerHTML = w < 25 ? bak.slice(0, 5).map(([x, y, a]) => `<rect x="-6" y="-3" width="12" height="6" rx="3" class="fa" opacity="${(1 - w / 26).toFixed(2)}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${a.toFixed(0)}) scale(${(1 - w / 32).toFixed(2)})"/>`).join("") : "";
          $(s, "#e1").textContent = weg >= 1 ? "nichts mehr da" : weg > 0.3 ? "wird zersetzt" : "Bakterien fangen an"; $(s, "#e2").textContent = w < 25 ? "Bakterien trocknen aus" : "gut erhalten";
          z.innerHTML = w < 8 ? "Links und rechts liegt <b>dasselbe</b>: ein Lederschuh und eine Holzschaufel." : weg < 1 ? "In der Erde vermehren sich die Bakterien, im Salz <b>überlebt kaum eines</b>." : "Links ist alles weg. Rechts findet man den Schuh <b>noch heute</b>.";
        });
      },
    },
    {
      h: "Der Müll erzählt vom Alltag",
      t: ["Vor gut zwanzig Jahren stießen Archäologen in 100 Metern Tiefe auf eine fast unversehrte Stiege aus der Bronzezeit. Sie ist gebaut wie aus einem Baukasten: zwei lange Balken und dazwischen Stufen, die sich herausnehmen lassen.",
        "Dazu kommt alles, was die Leute verloren oder weggeworfen haben: Lampen, Säcke, Kleidung, sogar Essensreste. Solche Alltagsdinge bleiben sonst kaum erhalten. Tipp dich durch die Funde."],
      g(el) {
        const f = [
          ["Stiege", "acht Meter lang und 1,20 Meter breit. Da kommen zwei Leute aneinander vorbei."],
          ["Kienspäne", "dünne Holzstäbe, die als Licht brannten. Abgebrannte Reste liegen in Massen im Berg."],
          ["Tragsack", "ein Rucksack aus Tierhaut. Damit schleppten die Bergleute das Salz."],
          ["Mütze", "aus Fell und Leder. Auch Schuhe und gefärbte Stoffe kamen zum Vorschein."],
          ["Kochlöffel", "aus Holz. Sogar Essensreste und Kot der Bergleute sind erhalten."],
        ];
        const s = bild(el, 340, 236, "Stollen mit einer Holzstiege, Tragsack, Kienspänen, Mütze und Kochlöffel", `<rect x="4" y="4" width="332" height="228" rx="6" class="fnacht"/><path class="fd rand" d="M4 232V214L60 206L128 214L196 208L262 214L336 206V232ZM4 4H336V26L286 38L226 24L160 34L96 22L40 32L4 24Z"/>
          <g class="f">${balken(48, -20)}${Array.from({ length: 8 }, (_, i) => `<path class="${i % 2 ? "fp" : "fd"} rand tritt" d="M${92 + i * 19} ${92 + i * 11.4}l48 -20h17l-48 20Z"/>`).join("")}${balken(0, 0)}</g>
          <g class="f"><path class="fp rand" d="M26 204L62 124L67 126L32 207ZM38 208L58 122L63 123L44 210ZM50 210L52 120H57L56 210Z"/><path class="fa" d="M54 122c-14 -10 2 -20 -2 -32c16 8 20 24 8 32Z"/></g>
          <g class="f"><path class="lt fett" style="stroke:var(--c)" d="M326 122Q340 160 316 204"/><path class="fp rand" d="M270 130Q272 196 290 210H308Q326 196 328 130Z"/><path class="fd rand" d="M268 130Q272 116 299 116T330 130Q326 142 299 142T268 130Z"/><path class="fp rand" d="M280 129L288 118L298 126L308 116L318 129Q300 136 280 129Z"/><path class="lt" d="M283 150Q284 184 294 202M314 150Q314 184 304 202"/></g>
          <g class="f"><path class="fp rand" d="M262 78Q264 40 292 40T322 78Z"/><path class="lt" d="M292 40V78M276 46L272 78M308 46L312 78"/><path class="fd rand" d="M256 78Q292 90 328 78V88Q292 100 256 88Z"/></g>
          <g class="f"><path class="fp rand" d="M88 198L166 189V196L89 206ZM162 192Q170 178 192 180Q210 184 206 194Q198 206 176 204Q164 202 162 192Z"/><path class="lt" d="M172 192Q182 184 198 190"/></g>`);
        const z = zeile(el);
        zeile(el, "Schematisch. Die Funde stammen aus verschiedenen Stellen im Berg.");
        const nimm = (i) => {
          $$(s, ".f").forEach((g, j) => $$(g, ".rand").forEach((e) => { e.dataset.f ??= e.getAttribute("class"); setze(e, { class: i === j ? (e.dataset.f.includes("tritt") ? "fp rand tritt" : "fc rand") : e.dataset.f }); }));
          z.innerHTML = `<b>${f[i][0]}:</b> ${f[i][1]}`;
        };
        tippbar(s, ".f", nimm); nimm(0);
      },
    },
    {
      h: "Salz gegen Schätze aus der Ferne",
      t: ["Salz nennt man auch das weiße Gold, und Hallstatt wurde damit reich. Im Gräberfeld über dem Ort lagen Schmuck und Waffen, und vieles davon kam von weit her.",
        "Fast tausend dieser Gräber legte der Bergmeister Johann Georg Ramsauer ab 1846 frei. Der Fund war so bedeutend, dass Forscher die ganze ältere Eisenzeit in Mitteleuropa, etwa 800 bis 400 v. Chr., danach benannten: Hallstattzeit."],
      g(el) {
        const H = px([13.65, 47.56]);
        const o = [
          ["Salz", [13.65, 47.56], "Salz:</b> Hallstatt lieferte es, und dafür kamen Waren aus halb Europa zurück.", `<path class="fp rand" d="M-9 -4L0 -9L9 -4V6L0 11L-9 6Z"/><path class="lt" d="M-9 -4L0 1L9 -4M0 1V11"/>`, "Hallstatt", -23, 5],
          ["Bernstein", [21.5, 54], "Bernstein:</b> versteinertes Harz von der Ostsee, verarbeitet zu Schmuck.", `<path class="fc rand" d="M-9 3Q-10 -8 0 -9T10 0Q8 10 0 9T-9 3Z"/>`, "Ostsee", 38, 5],
          ["Glas", [15.6, 40.6], "Glas:</b> kam aus Italien über die Alpen.", `<path class="fb rand" d="M-9 -7H9Q9 5 2 6V9H6V11H-6V9H-2V6Q-9 5 -9 -7Z"/>`, "Italien", 40, 5],
          ["Elfenbein", [3, 33.6], "Elfenbein:</b> aus Afrika. So weit reichten die Verbindungen damals schon.", `<path class="fp rand" d="M-10 8Q8 8 10 -10Q0 -2 -11 2Z"/>`, "Afrika", 40, 5],
        ];
        const p = o.map((q) => px(q[1]));
        const s = bild(el, 340, 236, "Karte von Europa mit Handelswegen nach Hallstatt", `<g class="zu"></g>${KUESTEN}<g id="w"></g>${o.map(([, , , svg, ort, dx, dy], i) => `<g class="o" transform="translate(${p[i].map((n) => n.toFixed(1)).join(" ")})"><circle r="18" class="rand"/>${svg}<text x="${dx}" y="${dy}" class="hof fett ${i ? "" : "ende"}" style="--hof:var(--d)">${ort}</text></g>`).join("")}`);
        $$(s, ".o text").forEach((t, i) => { if (i) setze(t, { x: 23 }); });
        const z = zeile(el);
        zeile(el, "Vereinfachte Karte, die Wege sind nur angedeutet.");
        const nimm = (i) => {
          const bogen = (j) => { const [a, b] = [p[j], H], m = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.18, (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.18]; return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
          $(s, "#w").innerHTML = (i ? [i] : [1, 2, 3]).map((j) => `<path class="la fett" d="${bogen(j)}"/>`).join("");
          $$(s, ".o circle").forEach((c, j) => setze(c, { class: `${i === j ? "fa" : "fgp"} rand` }));
          z.innerHTML = `<b>${o[i][2]}`;
        };
        tippbar(s, ".o", nimm); nimm(1);
      },
    },
  ],
  paare: [["Tragsack", "Rucksack aus Tierhaut für das Salz"], ["Kienspan", "Dünnes Holz, das im Berg als Licht brannte"], ["Herzform", "So lösten sie in der Eisenzeit Salzplatten"], ["Hallstattzeit", "Ältere Eisenzeit, benannt nach dem Gräberfeld"]],
  merk: "Salz entzieht Bakterien das Wasser. Deshalb sind im Hallstätter Berg Dinge aus Holz, Leder und Wolle erhalten, die anderswo längst verrottet wären.",
  frage: { f: "Warum sind im Salzberg sogar Schuhe und Seile erhalten?", a: ["Es ist dort so heiß, dass alles rasch trocknet", "Die Bergleute haben alles sorgfältig eingelagert", "Im Salz fehlt Bakterien das Wasser zum Leben"], r: 2, w: "Ohne Bakterien verrottet kaum etwas. Heiß ist es im Berg nicht, und das meiste war einfach Abfall." },
  quellen: [
    ["NHM Wien: The salt mine in prehistoric times", "https://www.nhm-wien.ac.at/hallstatt/en/salt_mine"],
    ["NHM Wien: Pressemappe zur Stiege 2013", "https://www.nhm-wien.ac.at/jart/prj3/nhm-resp/data/uploads/Presse/Pressemappe_24_04_2013.pdf"],
    ["NHM Wien: Textilien aus den Bergwerken", "https://www.nhm-wien.ac.at/hallstatt/en/textiles/preservation/textiles_from_hallstatt_mines"],
    ["Salzburger Nachrichten: Hallstatt als Zeitkapsel", "https://www.sn.at/leben/hallstatt-zeitkapsel-der-menschheitsgeschichte-art-603448"],
    ["hallstatt.net: Die große Zeit von Hallstatt", "https://hallstatt.net/ueber-hallstatt/weltkulturerbe/themenwege-durch-das-welterbe/themenweg-hallstatt/themenweg-hallstatt-die-grosse-zeit-von-hallstatt/"],
  ],
};
