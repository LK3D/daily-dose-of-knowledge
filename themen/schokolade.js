import { $, $$, bild, zeile, regler, knopf, wahl, lauf, setze, tippbar, wuerfel } from "../grafik.js";

const bohne = (x, y, w = 0, k = "fa", g = 1) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})"><ellipse rx="17" ry="11" class="${k} rand"/><path class="lt" d="M-11 0Q0 5 11 0"/></g>`;
const blatt = (x, y, w, g = 1) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})"><path class="fb rand" d="M0 0C14 -22 52 -24 74 0C52 20 14 18 0 0Z"/><path class="lt" d="M4 0H66M20 0L28 -10M20 0L28 9M36 0L45 -11M36 0L45 10M52 0L59 -8M52 0L59 7"/></g>`;

export const karte = {
  id: "schokolade", kat: "gemacht", titel: "Wie wird Schokolade gemacht?", kurz: "Schokolade",
  deckel: `<g transform="rotate(12 100 100)">${[0, 1, 2].flatMap((x) => [0, 1, 2].map((y) => (x === 2 && y === 0 ? "" : `<path class="fa rand" d="M${40 + x * 42} ${22 + y * 38}h40v36h-40Z"/><path class="lt dick" d="M${49 + x * 42} ${48 + y * 38}V${31 + y * 38}H${71 + x * 42}"/>`))).join("")}<path class="fc rand" d="M34 108L48 98L62 110L76 98L90 110L104 98L118 110L132 98L146 110L160 98L170 108V186H34Z"/><path class="fb rand" d="M34 128H170V166H34Z"/><path class="lp fett" d="M56 147H148"/></g><g transform="translate(160 30) rotate(34)"><path class="fa rand" d="M-20 -18H20V18H-20Z"/><path class="lt dick" d="M-11 9V-9H11"/></g>`,
};

export default {
  einstieg: "Eine frische Kakaobohne schmeckt bitter und kein bisschen nach Schokolade. Der Geschmack entsteht erst auf dem Weg zur Tafel.",
  schaetz: { f: "Wie viele Kakaobohnen braucht man ungefähr für eine einzige Tafel Schokolade?", min: 0, max: 200, schritt: 5, r: 40, e: "Bohnen", w: "Es sind ungefähr 30 bis 50, so viele stecken in einer einzigen Kakaofrucht." },
  schritte: [
    {
      h: "Eine Frucht, eine Tafel",
      t: ["Kakaobäume wachsen nur in den Tropen, rund um den Äquator. Ihre Früchte sehen aus wie kleine Melonen und hängen direkt am Stamm.",
        "In jeder Frucht stecken 30 bis 50 Bohnen, eingepackt in weißes, süßes Fruchtfleisch. Das ist ungefähr so viel, wie man für eine Tafel braucht. Schneid eine auf."],
      g(el) {
        const ort = [[56, 108, 10], [96, 122, -10], [50, 156, 10], [98, 172, -8], [73, 146, 0]], ab = new Set();
        const frucht = "<path class='lt fett' d='M0 -24V-32'/><path class='fa rand' d='M0 -26C15 -18 16 8 0 26C-16 8 -15 -18 0 -26Z'/><path class='lt' d='M0 -22V20M-6 -18C-10 -6 -9 6 -4 17M6 -18C10 -6 9 6 4 17'/>";
        const s = bild(el, 340, 216, "Kakaobaum mit Früchten am Stamm, daneben eine aufgeschnittene Frucht", `<g class="zu"></g><path class="ld dick" d="M4 208H336"/><path class="fd rand" d="M56 208C66 170 64 130 65 78L34 48L40 41L69 64L70 30H78L79 64L108 41L114 48L83 78C84 130 82 170 92 208Z"/>${[[34, 44, 150], [34, 44, 200], [40, 40, 250], [112, 44, 30], [112, 44, -20], [106, 40, -70], [74, 32, -128], [74, 32, -52], [74, 32, -90], [40, 46, 100], [106, 46, 80]].map(([x, y, w]) => blatt(x, y, w, 0.56)).join("")}
          ${ort.map(([x, y, w]) => `<g class="f" transform="translate(${x} ${y}) rotate(${w})"><path class="fgp leer" d="M0 -26C15 -18 16 8 0 26C-16 8 -15 -18 0 -26Z"/><g>${frucht}</g></g>`).join("")}
          <g id="z"><path class="fa rand" d="M162 74C178 26 288 14 332 74C288 134 178 122 162 74Z"/><path class="lt" d="M168 73C210 46 288 42 326 72M168 76C210 102 288 106 326 76M166 74.500H328"/></g><g id="a"><path class="fa rand" d="M162 74C178 26 288 14 332 74C288 134 178 122 162 74Z"/><path class="fp rand" d="M176 74C192 40 280 32 316 74C280 116 192 108 176 74Z"/>${[0, 1, 2, 3, 4].map((i) => bohne(200 + i * 24, 62 + Math.abs(2 - i) * 2.5, -20 + i * 6, "fc", 0.72) + bohne(200 + i * 24, 87 - Math.abs(2 - i) * 2.5, 16 - i * 5, "fc", 0.72)).join("")}</g>
          ${[0, 1, 2, 3, 4].map((i) => `<g class="t" transform="translate(${164 + i * 35} 146)">${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${(k % 2) * 14}" y="${Math.floor(k / 2) * 14}" width="14" height="14"/>`).join("")}</g>`).join("")}`);
        const z = zeile(el);
        const mal = () => {
          const n = ab.size; $$(s, ".f").forEach((g, i) => setze(g.children[1], { opacity: ab.has(i) ? 0 : 1 })); setze($(s, "#z"), { opacity: n ? 0 : 1 }); setze($(s, "#a"), { opacity: n ? 1 : 0 });
          $$(s, ".t").forEach((g, i) => [...g.children].forEach((q) => setze(q, { class: `${i < n ? "fa" : "fd"} rand` })));
          z.innerHTML = !n ? "Von außen verrät sie nichts. Tipp eine Frucht am Stamm an." : n === 1 ? "Zehn Bohnen sieht man im Schnitt, insgesamt sind es <b>30 bis 50</b>. Das reicht für eine Tafel." : `${n} Früchte sind ${n * 30} bis ${n * 50} Bohnen. Genug für ungefähr <b>${n} Tafeln</b>.`;
        };
        tippbar(s, ".f", (i) => { if (ab.has(i)) ab.delete(i); else ab.add(i); mal(); }); mal();
      },
    },
    {
      h: "Gären, trocknen, rösten",
      t: ["Nach der Ernte liegen die Bohnen mehrere Tage zugedeckt unter Bananenblättern und gären. Dabei verschwinden viele Bitterstoffe, und die Vorstufen des Aromas entstehen. Danach trocknen sie in der Sonne.",
        "In der Fabrik werden sie bei etwa 100 bis 150 Grad geröstet. Jetzt erst riecht es nach Schokolade."],
      g(el) {
        const r = wuerfel(41), haufen = Array.from({ length: 19 }, (_, i) => { const q = i < 8 ? 0 : i < 14 ? 1 : i < 18 ? 2 : 3, k = i - [0, 8, 14, 18][q], n = [8, 6, 4, 1][q]; return [170 + (k - (n - 1) / 2) * 27, 150 - q * 17, (r() - 0.5) * 50]; });
        const flach = Array.from({ length: 16 }, (_, i) => [62 + (i % 8) * 31 + (r() - 0.5) * 8, 112 + Math.floor(i / 8) * 17, (r() - 0.5) * 60]), rund = [[134, 98], [152, 99], [170, 98], [188, 99], [206, 98], [143, 111], [161, 112], [179, 111], [197, 112], [155, 124], [172, 125], [187, 123]].map(([x, y]) => [x, y, r() * 180]);
        const sack = (p, f, g = 1) => p.map(([x, y, w]) => bohne(x.toFixed(1), y.toFixed(1), w.toFixed(0), f, g)).join("");
        const st = [["<b>Frisch:</b> hell, bitter und ohne Aroma.", `<path class="ld dick" d="M20 164H320"/>${sack(haufen, "fp")}`],
          ["<b>Gären:</b> Unter Blättern werden sie milder und dunkler. Das dauert mehrere Tage.", `<path class="ld dick" d="M20 164H320"/>${sack(haufen, "fc")}${blatt(172, 82, 148, 1.7)}${blatt(168, 82, 32, 1.7)}${blatt(130, 92, 118, 1.15)}${blatt(208, 92, 62, 1.15)}${blatt(170, 74, 90, 1.15)}`],
          ["<b>Trocknen:</b> Die Sonne macht sie haltbar für die lange Reise im Schiff.", `<circle cx="284" cy="36" r="17" class="fc rand"/><path class="lc fett strahl" d="${Array.from({ length: 10 }, (_, i) => { const w = i * 0.628; return `M${(284 + 23 * Math.cos(w)).toFixed(1)} ${(36 + 23 * Math.sin(w)).toFixed(1)}L${(284 + 31 * Math.cos(w)).toFixed(1)} ${(36 + 31 * Math.sin(w)).toFixed(1)}`; }).join("")}"/><path class="fd rand" d="M50 96H290L316 142H24Z"/>${sack(flach, "fc", 0.85)}<path class="fd rand" d="M24 142H316V150H24Z"/><path class="lt fett" d="M46 150V176M294 150V176"/>`],
          ["<b>Rösten:</b> Bei etwa 100 bis 150 Grad riecht es zum ersten Mal nach <b>Schokolade</b>.", `<path class="lt fett" d="M84 172L98 128M256 172L242 128"/><circle cx="170" cy="82" r="60" class="fd rand"/><circle cx="170" cy="82" r="52" class="fp rand"/><g id="tr">${sack(rund, "fa", 0.7)}</g><g id="fl"></g><g id="du"></g>`]];
        const s = bild(el, 340, 184, "Kakaobohnen auf dem Weg vom Haufen in die Rösttrommel", `<g id="b"></g>`);
        const z = zeile(el); let i = 0, zt = 0;
        // Auch ohne Bewegung (ruhige Einstellung) sind Feuer und Duft zu sehen.
        const rege = (t) => {
          zt = t; if (i === 2) setze($(s, ".strahl"), { transform: `rotate(${(t * 14).toFixed(1)} 284 36)` });
          if (i !== 3) return;
          setze($(s, "#tr"), { transform: `rotate(${(14 * Math.sin(t * 2.2)).toFixed(1)} 170 82)` });
          $(s, "#fl").innerHTML = [0, 1, 2, 3, 4].map((k) => { const x = 114 + k * 28, h = 24 + 7 * Math.sin(t * 9 + k * 2); return `<path class="fc rand" d="M${x - 11} 178Q${x - 13} ${168 - h * 0.3} ${x} ${178 - h}Q${x + 13} ${168 - h * 0.3} ${x + 11} 178Z"/>`; }).join("");
          $(s, "#du").innerHTML = [0, 1].map((k) => `<path class="la dick" d="M${[264, 292][k]} 74q${6 * Math.cos(t * 2 + k)} -12 0 -22t0 -22"/>`).join("");
        };
        wahl(el, ["Frisch", "Blatt", "Sonne", "Ofen"], (k) => { i = k; $(s, "#b").innerHTML = st[k][1]; z.innerHTML = st[k][0]; rege(zt); });
        lauf(el, rege);
      },
    },
    {
      h: "So fein, dass du nichts spürst",
      t: ["Die gerösteten Bohnen werden geschält und gemahlen. Weil sie zur Hälfte aus Fett bestehen, der Kakaobutter, wird daraus kein Pulver, sondern ein flüssiger Brei. Dazu kommen Zucker und oft Milchpulver.",
        "Walzen zerreiben die Masse so fein, dass die Zunge keine Körner mehr spürt. Dann wird sie stundenlang warm gerührt. Das heißt Conchieren und vertreibt die letzten scharfen Aromen."],
      g(el) {
        const r = wuerfel(8), p = Array.from({ length: 460 }, () => [r() * 176 - 88, r() * 176 - 88, r() * 90, r()]);
        const s = bild(el, 340, 200, "Walzen zerreiben die Masse, die Lupe zeigt die Körner", `<clipPath id="schoko-lupe"><circle cx="238" cy="100" r="88"/></clipPath>
          <path class="fa rand" d="M22 20H84L74 46H32Z"/>${[0, 1, 2].map((i) => `<g class="w" transform="translate(${[40, 66, 40][i]} ${[72, 114, 156][i]})"><circle r="26" class="fd rand"/><path class="lt dick" d="M0 -8V-18M7 4L16 9M-7 4L-16 9"/></g>`).join("")}<path id="film" class="la" d="M53 44Q70 64 55 92Q36 106 41 118Q50 134 60 140Q74 152 60 176V192"/>
          <path class="lt" d="M70 186L172 158"/><circle cx="238" cy="100" r="88" class="fa rand"/><g id="k" class="duenn" clip-path="url(#schoko-lupe)"></g><circle cx="238" cy="100" r="88" fill="none" class="lt fett"/>`);
        const z = zeile(el); let v = 2, w0 = 0, vor = 0;
        lauf(el, (t) => { w0 += (t - vor) * 80; vor = t; $$(s, ".w").forEach((g, i) => setze(g, { transform: `translate(${[40, 66, 40][i]} ${[72, 114, 156][i]}) rotate(${(i % 2 ? -w0 : w0).toFixed(1)})` })); });
        regler(el, { name: "Walzen", min: 1, max: 10, wert: 2, text: (w) => `${w}-mal` }, (w) => { v = w; const g = 26 / w ** 0.95, n = Math.min(460, Math.round(34 * w ** 1.25)); $(s, "#film").style.strokeWidth = `${13 - w}px`; $(s, "#k").innerHTML = p.slice(0, n).map(([x, y, a, q]) => `<rect x="${(-g / 2).toFixed(1)}" y="${(-g / 2).toFixed(1)}" width="${g.toFixed(1)}" height="${(g * (0.7 + q * 0.3)).toFixed(1)}" class="${q > 0.5 ? "fc" : "fp"} rand" transform="translate(${(238 + x).toFixed(1)} ${(100 + y).toFixed(1)}) rotate(${a.toFixed(0)})"/>`).join(""); z.innerHTML = v < 4 ? "<b>Sandig.</b> Du würdest jedes Korn spüren." : v < 8 ? "Schon feiner, aber noch rau." : "<b>Zartschmelzend.</b> Die Zunge merkt keine Körner mehr."; });
        zeile(el, "Schematisch, die Lupe vergrößert stark.");
      },
    },
    {
      h: "Knacken ist eine Frage der Kristalle",
      t: ["Kakaobutter kann auf sechs verschiedene Arten fest werden. Nur eine davon, die Form fünf, glänzt, knackt beim Brechen und schmilzt erst knapp unter Körpertemperatur, also genau im Mund.",
        "Damit diese Form entsteht, wird die Schokolade gezielt abgekühlt und wieder leicht erwärmt. Das heißt Temperieren. Der weiße Belag auf alter Schokolade ist übrigens meistens nur Fett in der falschen Kristallform, kein Schimmel."],
      g(el) {
        let w = 20, ab = false, kn;
        const s = bild(el, 340, 184, "Schokoladentafel bei verschiedenen Temperaturen", `<g id="t"></g><text id="x" x="196" y="22" class="gross mitte"></text><rect x="304" y="12" width="16" height="128" rx="8" class="fp rand"/><rect id="q" x="307.500" width="9" class="fa"/><circle cx="312" cy="150" r="14" class="fa rand"/>`);
        const z = zeile(el);
        const stueck = (x, y, m) => `<rect x="${x}" y="${y}" width="44" height="40" rx="${3 + m * 15}" class="fa rand"/><path class="lp dick" opacity="${((1 - m) * 0.8).toFixed(2)}" d="M${x + 9} ${y + 30}V${y + 9}H${x + 32}"/>`;
        const mal = () => {
          const m = Math.min(1, Math.max(0, (w - 31) / 5)), h = (w - 5) * 3.1, art = w < 28 ? 0 : w < 33 ? 1 : w < 36 ? 2 : 3, teil = (von, bis) => { let o = ""; for (let x = von; x < bis; x++) for (let y = 0; y < 3; y++) o += stueck(14 + x * 46, 38 + y * 42 + m * 12, m); return o; };
          setze($(s, "#q"), { y: 138 - h, height: h });
          $(s, "#t").innerHTML = art === 3 ? `<path class="fa rand" d="M14 154C4 128 60 132 90 136S180 120 220 132S282 138 272 158S200 178 140 174S22 176 14 154Z"/><path class="lp dick" d="M44 148Q80 140 112 146"/>` : !ab ? `<g transform="translate(20 0)">${teil(0, 4)}</g>` : art === 0 ? `${teil(0, 3)}<g transform="translate(40 -6) rotate(9 180 100)">${teil(3, 4)}</g>${[[172, 172], [186, 176], [160, 178]].map(([x, y], i) => `<path class="fa rand" d="M${x} ${y}l${5 + i % 3} -3 3 5 -6 4Z"/>`).join("")}` : `${teil(0, 3)}${[56, 82, 104, 134].map((y, i) => `<path class="la sehrfett" d="M148 ${y}Q172 ${y + 26 + i * 2} 196 ${y + 14}"/>`).join("")}<g transform="translate(40 16) rotate(16 180 100)">${teil(3, 4)}</g>`;
          $(s, "#x").textContent = ab && !art ? "Knack!" : "";
          z.innerHTML = ab && art < 3 ? ["<b>Sauber gebrochen.</b> So klingt die richtige Kristallform.", "Kein Knacken. Sie <b>biegt sich</b> und zieht Fäden.", "Sie schmilzt dir <b>zwischen den Fingern</b> weg."][art] : ["Fest: glänzt und <b>knackt</b>. Brich ein Stück ab.", "Wird langsam weich.", "Schmilzt, <b>genau wie im Mund</b>.", "Flüssig, bereit für eine neue Form."][art];
          if (kn) { kn.textContent = ab ? "Neue Tafel" : "Ein Stück abbrechen"; kn.disabled = art === 3; kn.style.opacity = art === 3 ? 0.4 : 1; }
        };
        regler(el, { name: "Temperatur", min: 10, max: 40, wert: 20, text: (x) => `${x} °C` }, (x) => { w = x; mal(); });
        kn = knopf(el, "Ein Stück abbrechen", () => { ab = !ab; mal(); });
      },
    },
  ],
  paare: [["Gären", "baut unter Blättern Bitterstoffe ab"], ["Rösten", "bringt den typischen Duft"], ["Conchieren", "stundenlanges warmes Rühren"], ["Temperieren", "sorgt für Glanz und Knacken"]],
  merk: "Gären und Rösten machen das Aroma, Walzen und Rühren machen sie zart, und die richtige Kristallform lässt sie knacken und im Mund schmelzen.",
  frage: { f: "Was ist der weiße Belag auf älterer Schokolade meistens?", a: ["Schimmel, der langsam wächst", "Fett, das neu kristallisiert ist", "Staubzucker aus der Verpackung"], r: 1, w: "Wurde sie zu warm, wandert Kakaobutter an die Oberfläche und wird in der falschen Form fest. Das ist nicht schädlich, nur weniger schön." },
  quellen: [["Planet Wissen: Von der Bohne zur Tafel", "https://www.planet-wissen.de/gesellschaft/lebensmittel/schokolade/pwievonderbohnezurtafelherstellungvonschokolade100.html"], ["Ärzte Zeitung: Ohne Chemie keine Schokolade", "https://www.aerztezeitung.de/Politik/Ohne-Chemie-keine-Schokolade-365453.html"], ["Lebensmittel Praxis: Der Weg zur Schokolade", "https://lebensmittelpraxis.de/warenkunden/14480-warenverkaufskunde-edelkakao.html?start=2"], ["Wissen.de: Kakao wird zur Schokolade", "https://wissen.de/artikel/kakao-wird-zur-schokolade"]],
};
