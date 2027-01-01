import { $, $$, bild, zeile, regler, wahl, setze, tippbar, lauf, pfeil, grenze, T } from "../grafik.js";

// Laubblatt, das am Ansatz (x, y) hängt und nach rechts (oder links) zeigt
const blatt = (x, y, g, w = 0, links = false, farbe = `class="fb rand"`) => `<g transform="translate(${x} ${y}) scale(${links ? -g : g} ${g}) rotate(${w})"><path ${farbe} d="M0 0C10 -28 44 -36 72 -24C62 4 28 16 0 0Z"/><path class="lt" d="M0 0L54 -17M18 -6L27 -20M34 -11L44 -24M24 -8L37 1"/></g>`;
const strahlen = (x, y, r, l) => Array.from({ length: 10 }, (_, i) => { const w = i * 0.628, c = Math.cos(w), d = Math.sin(w); return `<path ${l} d="M${(x + c * r * 1.36).toFixed(1)} ${(y + d * r * 1.36).toFixed(1)}L${(x + c * r * 1.72).toFixed(1)} ${(y + d * r * 1.72).toFixed(1)}"/>`; }).join("");

export const karte = { id: "photosynthese", kat: "natur", titel: "Was macht ein Baum mit dem Licht?", kurz: "Photosynthese", deckel: `${strahlen(58, 56, 25, `class="lc fett"`)}<circle cx="58" cy="56" r="25" class="fc rand"/><path class="fl" d="M14 182Q100 150 186 182Z"/><path class="lb sehrfett" d="M102 172V84"/>${blatt(102, 142, 1.12, 2, true)}${blatt(102, 118, 1.15, -8)}${blatt(102, 92, 0.72, -46)}` };

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ----
   Echte Farben: Blatt, Holz, Sonne, Wasser. Sauerstoff: b. Kohlenstoff: l. Wasserstoff: p. Zucker: a. */
const GRUEN = "#4CA83C", BRAUN = "#AD7B50", GELB = "#FFC933", BLAU = "#5AA9EA", HELL = `style="stroke:${GELB}"`;
const reihe = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const sonne = (x, y, r) => `${strahlen(x, y, r, `class="lt dick" ${HELL}`)}<circle cx="${x}" cy="${y}" r="${r}" fill="${GELB}" class="rand"/>`;
const baum = (x, y, g) => `<g transform="translate(${x} ${y}) scale(${g})"><path fill="${BRAUN}" class="rand" d="M-9 0L-6 -64H6L9 0Z"/><path fill="${GRUEN}" class="rand" d="M-32 -56C-54 -60 -52 -90 -33 -90C-32 -118 4 -124 14 -106C36 -114 54 -94 43 -78C54 -62 38 -52 24 -56Z"/></g>`;
const kugel = (x, y, r, f) => `<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" class="f${f} rand voll"/>`;
const co2 = (x, y, g = 1) => kugel(x - 9 * g, y, 6 * g, "b") + kugel(x + 9 * g, y, 6 * g, "b") + kugel(x, y, 5.5 * g, "l");
const o2 = (x, y, g = 1) => kugel(x - 6 * g, y, 7 * g, "b") + kugel(x + 6 * g, y, 7 * g, "b");
const wasser = (x, y, g = 1) => kugel(x - 11 * g, y + 9 * g, 7 * g, "p") + kugel(x + 11 * g, y + 9 * g, 7 * g, "p") + kugel(x, y, 12 * g, "b");
const tropfen = (x, y, g = 1) => `<path fill="${BLAU}" class="rand voll" transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) scale(${g})" d="M0 -11C5 -3 8 0 8 4A8 8 0 0 1 -8 4C-8 0 -5 -3 0 -11Z"/>`;
const zucker = (x, y, r = 9) => `<path class="fa rand voll" d="M${Array.from({ length: 6 }, (_, i) => `${(x + r * Math.cos(i * 1.0472)).toFixed(1)} ${(y + r * Math.sin(i * 1.0472)).toFixed(1)}`).join("L")}Z"/>`;
const ader = (x, y, g) => `<g transform="translate(${x} ${y}) scale(${g})"><path fill="${GRUEN}" class="rand" d="M0 0C34 -62 176 -66 228 -6C176 46 42 52 0 0Z"/><path class="lt" d="M0 0C70 -8 150 -10 212 -5M52 -5L76 -33M50 -4L78 24M104 -8L130 -36M102 -8L132 22M152 -8L174 -28M150 -8L176 16"/></g>`;
const glas = (x, y, b, h, voll = 0.85) => `<path fill="${BLAU}" opacity=".55" d="M${x + 3} ${y + h * (1 - voll)}H${x + b - 3}V${y + h - 3}H${x + 3}Z"/><path class="lt dick" d="M${x} ${y}V${y + h}H${x + b}V${y}"/>`;
const lupe = (x, y) => `<path class="lt sehrfett" d="M${x + 26} ${y + 28}L${x + 42} ${y + 46}"/><circle cx="${x}" cy="${y}" r="35" class="fp rand"/>${[[-14, -14, 20], [11, -17, -30], [22, 4, 60], [-2, 6, 0], [-20, 14, -50], [8, 23, 25]].map(([a, b, w]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="8" ry="5" fill="${GRUEN}" class="rand voll" transform="rotate(${w} ${x + a} ${y + b})"/>`).join("")}`;

export default {
  einstieg: "Aus einem winzigen Samen wird ein Baum, der mehrere Tonnen wiegt. Woher kommt das alles? Gegessen hat er ja nichts. Er baut sich mit Licht selbst, und einen Teil vom Material atmest du gerade aus.",
  schaetz: { f: "Ein Baum wächst fünf Jahre im Topf und wird dabei rund 75 Kilo schwerer. Um wie viel wird die Erde im Topf leichter?", min: 0, max: 5000, schritt: 20, r: 60, e: "Gramm", w: "Nur um rund 60 Gramm. Das hat ein Forscher vor ungefähr 400 Jahren wirklich nachgewogen. Woher die 75 Kilo kommen, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Wovon wächst ein Baum?",
      schritte: [
        {
          h: "Unter dem Baum fehlt nichts",
          t: ["Denk dir einen Baum wie ein Haus. Wer baut, braucht Material. Für mehrere Tonnen Holz muss also irgendwer mehrere Tonnen Material liefern.",
            "Naheliegend wäre die Erde, denn dort steckt der Baum ja drin. Aber dann müsste rund um jeden alten Baum ein tiefes Loch sein. Da ist keines. Die Lieferung muss von woanders kommen."],
          g(el) {
            let erde = 1, j = 40;
            const s = bild(el, 340, 220, "Ein Baum wächst, der Boden darunter bekommt ein Loch oder bleibt gleich", `<g class="zu"></g><g id="b"></g>`);
            const z = zeile(el);
            const mal = () => {
              const g = 0.2 + j / 100 * 1.05, loch = erde ? j * 0.62 : 0, w = 40 + j * 0.9;
              $(s, "#b").innerHTML = `${baum(170, 148 + loch, g)}<path fill="${BRAUN}" class="rand" d="M-4 148H${170 - w}C${170 - w * 0.5} 148 ${170 - w * 0.5} ${148 + loch} 170 ${148 + loch}S${170 + w * 0.5} 148 ${170 + w} 148H344V224H-4Z"/>${loch ? "" : `<path d="M-4 148H344" fill="none" stroke="${GRUEN}" stroke-width="7"/>`}`;
              z.innerHTML = erde ? (j && j < 30 ? "Mit dem Baum müsste auch <b>das Loch wachsen</b>." : j ? "So müsste es ausschauen, wenn er aus Erde wäre: <b>ein riesiges Loch</b>." : "Ganz am Anfang ist noch kein Loch zu erwarten.") : `So ist es wirklich: Der Baum wächst, aber da ist <b>kein Loch</b>.`;
            };
            wahl(el, ["Aus Erde?", "Wirklich"], (i) => { erde = !i; mal(); });
            regler(el, { name: "Alter", min: 0, max: 100, schritt: 5, wert: 40, text: (w) => `${w} Jahre` }, (w) => { j = w; mal(); });
          },
        },
        {
          h: "Einer hat es nachgewogen",
          t: ["Vor ungefähr 400 Jahren pflanzte der Forscher Jan Baptist van Helmont eine kleine Weide in einen Topf. Vorher wog er die Erde. Dann bekam der Baum fünf Jahre lang nur Wasser.",
            "Am Ende wog er alles noch einmal. Der Baum war rund 75 Kilo schwerer. In der Erde fehlten aber nur rund 60 Gramm, weniger als eine Tafel Schokolade. Aus der Erde kam das Holz also nicht."],
          g(el) {
            const s = bild(el, 340, 216, "Weide im Topf, daneben zwei Schilder mit dem Gewicht von Baum und Erde", `<g id="b"></g><path class="fd rand" d="M44 150H156L144 210H56Z"/><path class="fd rand" d="M38 140H162V154H38Z"/><path fill="${BRAUN}" class="rand" d="M48 140Q100 130 152 140Z"/><g id="w"></g>
              <rect x="190" y="26" width="140" height="66" rx="8" class="fp rand"/>${T(260, 48, "Baum", "mitte")}<text id="t0" x="260" y="76" class="mittel mitte fett"></text><rect x="190" y="126" width="140" height="66" rx="8" class="fp rand"/>${T(260, 148, "Erde", "mitte")}<text id="t1" x="260" y="176" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Jahre", min: 0, max: 5, wert: 0 }, (w) => {
              $(s, "#b").innerHTML = baum(100, 140, 0.22 + w * 0.17);
              $(s, "#w").innerHTML = w && w < 5 ? [0, 1, 2].map((i) => tropfen(138 + i * 11, 100 + i * 13, 0.8)).join("") : "";
              $(s, "#t0").textContent = w === 5 ? "+ 75 Kilo" : w ? "wächst" : "gewogen"; $(s, "#t1").textContent = w === 5 ? "− 60 Gramm" : w ? "im Topf" : "gewogen";
              z.innerHTML = !w ? "Baum und Erde sind gewogen. Jetzt heißt es warten." : w < 5 ? "Er gießt, <b>sonst nichts</b>." : "Der Baum ist viel schwerer, die Erde <b>fast gleich schwer</b>.";
            });
            zeile(el, "Gerundet und aus alten Pfund umgerechnet.");
          },
        },
        {
          h: "Der Ofen verrät, woraus Holz ist",
          t: ["Van Helmont dachte, der Baum bestehe nur aus Wasser. Das war bloß ein Teil der Antwort. Den Rest zeigt der Ofen: Ein großes Scheit verbrennt, und übrig bleibt ein bisschen Asche. Nur dieses bisschen stammt aus der Erde.",
            "Alles andere ist beim Rauchfang hinaus, als Wasserdampf und als unsichtbares Gas. Das Gas heißt <b>Kohlendioxid</b>. Auch du atmest es aus. Zu diesen zwei Dingen wird Holz beim Verbrennen, und aus ihnen ist es entstanden."],
          g(el) {
            const s = bild(el, 340, 226, "Ein Scheit im Ofen, darüber steigen Kohlendioxid und Wasserdampf auf", `<g id="g"></g><path class="fd rand" d="M70 112H132V84H156V112H218V216H70Z"/><rect x="88" y="134" width="112" height="66" rx="4" class="fnacht"/><g id="h"></g><g transform="translate(246 128)">${co2(14, 0, 1)}</g>${T(246, 154, "Kohlendioxid", "klein")}${tropfen(260, 184, 1)}${T(246, 208, "Wasserdampf", "klein")}`);
            const z = zeile(el), P = Array.from({ length: 12 }, (_, i) => [90 + [1, 2, 0, 3][i % 4] * 36 + (Math.floor(i / 4) % 2 ? 12 : -4), 66 - Math.floor(i / 4) * 25]);
            regler(el, { name: "Verbrannt", min: 0, max: 100, schritt: 5, wert: 50, text: (w) => (w === 100 ? "alles" : `${w} %`) }, (w) => {
              const q = 1 - w / 100, n = Math.round(w * 0.12);
              $(s, "#h").innerHTML = `${w ? `<path class="fl" style="fill:#B9B4AE" d="M${144 - 8 - w * 0.14} 197Q144 ${194 - w * 0.09} ${144 + 8 + w * 0.14} 197Z"/>` : ""}${q > 0.02 ? `<rect x="${144 - 42 * Math.sqrt(q)}" y="${196 - 24 * Math.sqrt(q)}" width="${84 * Math.sqrt(q)}" height="${24 * Math.sqrt(q)}" rx="4" fill="${BRAUN}" class="rand"/>` : ""}${w && q > 0.02 ? [-22, 0, 22].map((x) => `<path fill="${GELB}" class="rand" d="M${144 + x * Math.sqrt(q) - 8} ${197 - 22 * Math.sqrt(q)}q-3 -12 8 -24q11 12 8 24Z"/>`).join("") : ""}`;
              $(s, "#g").innerHTML = P.slice(0, n).map(([x, y], i) => (i % 2 ? tropfen(x, y, 0.9) : co2(x, y, 0.95))).join("");
              z.innerHTML = !w ? "Ein Scheit Holz. Zünd es mit dem Regler an." : w < 100 ? "Das Scheit wird kleiner, und <b>oben fliegt es davon</b>." : "Unten ein Häufchen Asche, <b>der Rest ist in der Luft</b>.";
            });
            zeile(el, "Schematisch. Kohlendioxid und Wasserdampf sind in Wirklichkeit beide unsichtbar.");
          },
        },
        {
          h: "Luft von oben, Wasser von unten",
          t: ["Damit kennst du die zwei Lieferungen. Kohlendioxid ist überall in der Luft. Die Blätter lassen es durch winzige Öffnungen herein. Das Wasser saugen die Wurzeln aus dem Boden, der Stamm leitet es hinauf.",
            "Im Blatt treffen sich die beiden. Dort ist die Baustelle. Kommt eine der zwei Lieferungen nicht, geht dort nichts weiter."],
          g(el) {
            let was = 0;
            const s = bild(el, 340, 224, "Ein großes Blatt, von oben kommt Kohlendioxid, von unten Wasser", `<g class="zu"></g><path fill="${BRAUN}" class="rand" d="M-4 178H344V230H-4Z"/><path class="lt dick" d="M58 180C58 196 40 200 30 212M58 180C60 198 76 202 90 212M58 180V218"/><path fill="none" stroke="${GRUEN}" stroke-width="16" stroke-linecap="round" d="M58 180C52 150 52 130 76 104"/>${ader(74, 104, 1.05)}<g id="p"></g><g id="z"></g><text id="l" x="200" y="18" class="klein mitte hof">Kohlendioxid</text><text id="w" x="80" y="160" class="klein">Wasser</text>`);
            const z = zeile(el);
            lauf(el, (t) => {
              const auf = (q) => { const k = 1 - q; return [k * k * k * 58 + 3 * k * k * q * 52 + 3 * k * q * q * 52 + q * q * q * 76, k * k * k * 212 + 3 * k * k * q * 160 + 3 * k * q * q * 130 + q * q * q * 104]; };
              $(s, "#p").innerHTML = (was !== 1 ? [0, 1, 2, 3].map((i) => { const q = (t * 0.25 + i * 0.27 + 0.1) % 1; return co2(130 + i * 46, 32 + q * 62, 0.95); }).join("") : "") + (was !== 0 ? [0, 1, 2].map((i) => { const [x, y] = auf((t * 0.25 + i / 3 + 0.12) % 1); return tropfen(x, y, 0.85); }).join("") : "");
            });
            wahl(el, ["Luft", "Wasser", "Beides"], (i) => {
              was = i; setze($(s, "#l"), { opacity: i === 1 ? 0 : 1 }); setze($(s, "#w"), { opacity: i === 0 ? 0 : 1 });
              $(s, "#z").innerHTML = i === 2 ? [[170, 118], [214, 114], [254, 110]].map(([x, y]) => zucker(x, y, 12)).join("") : "";
              z.innerHTML = ["Kohlendioxid ist da, aber das Wasser fehlt. <b>Nichts passiert.</b>", "Wasser ist da, aber das Kohlendioxid fehlt. <b>Nichts passiert.</b>", "Jetzt wird gebaut. Im Blatt entstehen <b>lauter gleiche Stücke</b>. Was das ist, kommt gleich."][i];
            });
            zeile(el, "Schematisch. Licht braucht es auch noch, darum geht es in Teil 2.");
          },
        },
        {
          h: "Aus Zucker wird Holz",
          t: ["Was das Blatt aus den zwei Lieferungen baut, ist <b>Zucker</b>. Denk an einen Ziegel: klein, und man kann viel daraus machen. Hängt der Baum sehr viele Zuckerziegel aneinander, entsteht eine lange, zähe Faser. Aus vielen Fasern wird Holz.",
            "Süß schmeckt das nicht mehr, weil die Ziegel fest verbaut sind. Ein Holztisch war also einmal Luft und Wasser. Aus der Erde kamen nur ein paar Mineralstoffe, und davon reicht wenig."],
          g(el) {
            const s = bild(el, 340, 176, "Sechsecke hängen sich zu Ketten zusammen und werden zu Holz", `<rect id="h" x="8" y="8" width="324" height="160" rx="14" fill="${BRAUN}" class="rand"/><g id="k"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zuckerziegel", min: 1, max: 50, wert: 7, text: (w) => w }, (w) => {
              const P = (i) => [35 + (i % 10) * 30, 32 + Math.floor(i / 10) * 28];
              setze($(s, "#h"), { opacity: w < 11 ? 0 : ((w - 10) / 40).toFixed(2) });
              $(s, "#k").innerHTML = reihe(Math.ceil(w / 10), (r) => `<path class="lt fett" d="M35 ${32 + r * 28}H${35 + (Math.min(10, w - r * 10) - 1) * 30}"/>`) + reihe(w, (i) => zucker(...P(i), 11));
              z.innerHTML = w === 1 ? "Ein einzelner Ziegel: <b>Zucker</b>, in Wasser löslich und süß." : w <= 10 ? "Aneinandergehängt werden sie zur <b>Faser</b>." : w < 50 ? "Eine Faser legt sich neben die andere. Es wird <b>fest</b>." : "Viele Fasern nebeneinander: <b>Holz</b>.";
            });
            zeile(el, "Stark vereinfacht. Echte Fasern bestehen aus Tausenden Ziegeln, und im Holz steckt noch ein Klebstoff, den der Baum ebenfalls aus Zucker macht.");
          },
        },
      ],
      merk: "Ein Baum wächst vor allem aus Luft und Wasser. Seine Blätter bauen aus Kohlendioxid und Wasser Zucker, und daraus wird Holz. Die Erde liefert nur ganz wenig.",
      frage: { f: "In manchen Glashäusern wächst Salat ganz ohne Erde. Woher kommt das meiste Material für seine Blätter?", a: ["Aus dem Dünger im Gießwasser", "Aus dem Wasser und der Luft", "Aus dem Licht der Lampen"], r: 1, w: "Auch Salat baut aus Kohlendioxid und Wasser Zucker. Vom Dünger braucht er nur kleine Mengen. Licht ist kein Material. Was es stattdessen macht, erfährst du in Teil 2." },
    },
    {
      titel: "Was macht das Licht dabei?",
      schritte: [
        {
          h: "Material allein baut noch nichts",
          t: ["In Teil 1 hat das Blatt aus Kohlendioxid und Wasser Zucker gebaut. Beides hast du vielleicht gerade vor dir stehen: Die Bläschen im prickelnden Mineralwasser sind Kohlendioxid.",
            "Trotzdem wird dein Glas nicht süß, auch wenn du wochenlang wartest. Es ist wie auf einer Baustelle: Liegt das Material nur herum, entsteht kein Haus. Jemand muss arbeiten, und Arbeit braucht Energie."],
          g(el) {
            const s = bild(el, 340, 190, "Links ein Glas Mineralwasser, rechts ein Blatt, beide in der Sonne", `${sonne(170, 30, 15)}${glas(28, 50, 78, 112)}${[[50, 140], [84, 120], [62, 100], [82, 84], [48, 118]].map(([x, y]) => kugel(x, y, 4, "p")).join("")}${T(67, 184, "Mineralwasser", "klein mitte")}${ader(144, 112, 0.82)}${T(238, 184, "Blatt", "klein mitte")}<g id="z"></g>`);
            const z = zeile(el);
            regler(el, { name: "Warten", min: 0, max: 10, wert: 3, text: (w) => (w === 1 ? "1 Tag" : `${w} Tage`) }, (w) => {
              $(s, "#z").innerHTML = reihe(w, (i) => zucker(186 + (i % 5) * 25, 98 + Math.floor(i / 5) * 22, 9));
              z.innerHTML = w ? "Im Blatt sammelt sich Zucker. Im Glas ist <b>noch immer keiner</b>." : "Gleiches Material, gleiche Sonne. Warte ein paar Tage.";
            });
            zeile(el, "Schematisch, die Zahl der Ziegel ist nur ein Beispiel.");
          },
        },
        {
          h: "Licht reißt das Wasser auseinander",
          t: ["Ein Wasserteilchen besteht aus drei Stücken: einmal <b>Sauerstoff</b> und zweimal <b>Wasserstoff</b>. Für den Zucker braucht das Blatt den Wasserstoff. Der hängt aber fest, wie an einem starken Magneten.",
            "Ihn loszureißen kostet Energie, und die kommt vom Licht. Erst danach kann das Blatt ihn mit dem Kohlendioxid zu Zucker verbauen. Licht ist also kein Material. Es ist die Arbeitskraft auf der Baustelle."],
          g(el) {
            const s = bild(el, 340, 196, "Ein Wasserteilchen aus drei Kugeln, Licht zieht die zwei kleinen weg", `<g id="l"></g><g id="p"></g>${T(170, 190, "Wasserstoff", "klein mitte")}${T(170, 40, "Sauerstoff", "klein mitte hof")}<g id="a"></g>`);
            const z = zeile(el);
            regler(el, { name: "Licht gesammelt", min: 0, max: 10, wert: 3, text: (w) => (!w ? "keines" : w < 5 ? "ein wenig" : w < 8 ? "mehr" : "genug") }, (w) => {
              const los = w >= 8, d = los ? 104 + (w - 8) * 6 : 40 + w * 4, x = d * 0.86, y = 82 + d * 0.5;
              $(s, "#l").innerHTML = w ? sonne(28, 28, 13) + reihe(Math.min(w, 8), (i) => `<circle cx="${52 + i * 9}" cy="${38 + i * 4.5}" r="4.500" fill="${GELB}" class="rand voll"/>`) : "";
              $(s, "#p").innerHTML = `${los ? "" : [-1, 1].map((v) => `<path class="lt ${w < 5 ? "fett" : "dick"}" d="M170 82L${170 + v * x} ${y}"/>`).join("")}${kugel(170, 82, 30, "b")}${kugel(170 - x, y, 18, "p")}${kugel(170 + x, y, 18, "p")}`;
              $(s, "#a").innerHTML = `<path class="lt" d="M134 186L${170 - x + 12} ${Math.min(178, y + 20)}M206 186L${170 + x - 12} ${Math.min(178, y + 20)}"/>`;
              z.innerHTML = !w ? "Ohne Licht hält das Wasserteilchen <b>fest zusammen</b>." : !los ? "Es kommt Licht dazu, aber es reicht <b>noch nicht</b>." : "<b>Losgerissen.</b> Der Wasserstoff ist frei für den Zucker.";
            });
            zeile(el, "Vereinfacht. Im Blatt läuft das in vielen kleinen Schritten ab.");
          },
        },
        {
          h: "Das Blatt fängt das Licht ein",
          t: ["Warum reißt die Sonne dann nicht auch das Wasser in deinem Glas auseinander? Weil ihr Licht dort fast ungehindert durchgeht, wie durch ein Fenster. Was durchgeht, kann nicht arbeiten.",
            "Das Blatt hat einen Fänger: einen Farbstoff, das <b>Blattgrün</b>. Es hält das Licht fest und gibt die Energie weiter. In den Wurzeln gibt es normalerweise keines, darum entsteht dort auch kein Zucker."],
          g(el) {
            let was = 0;
            const s = bild(el, 340, 212, "Lichtteilchen von der Sonne treffen auf ein Glas Wasser oder auf ein Blatt", `<path class="lt dick" d="M10 200H330"/>${sonne(40, 36, 17)}<g id="o"></g><g id="l"></g>`);
            const z = zeile(el);
            lauf(el, (t) => {
              $(s, "#l").innerHTML = reihe(9, (i) => {
                const q = (t * 0.22 + i / 9) % 1, k = (i * 4) % 9, zx = 146 + k * 17, zy = 196, e = was ? grenze(q, 0, 0.56) : q, a = 62 + (zx + 30 - 62) * e, b = 50 + (zy - 50) * e;
                return `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${was && q > 0.56 ? (6 * (1 - (q - 0.56) / 0.5)).toFixed(1) : 6}" fill="${GELB}" class="rand voll"/>`;
              });
            });
            wahl(el, ["Glas Wasser", "Blatt"], (i) => {
              was = i; $(s, "#o").innerHTML = i ? ader(104, 142, 0.98) : glas(134, 84, 156, 114, 0.88);
              z.innerHTML = i ? "Das Licht <b>bleibt im Blatt</b> stecken. Mit einem Teil seiner Energie entsteht Zucker." : "Das Licht geht durch und trifft unten auf den Tisch. <b>Im Wasser bleibt fast nichts.</b>";
            });
            zeile(el, "Schematisch. Ganz alles fängt auch ein Blatt nicht. Ein anderer Name für Blattgrün ist Chlorophyll.");
          },
        },
        {
          h: "Grün ist das, was übrig bleibt",
          t: ["Sonnenlicht ist eine Mischung aus vielen Farben, das siehst du am Regenbogen. Rotes und blaues Licht schluckt das Blatt fast ganz. Vom grünen Licht kommt mehr wieder heraus.",
            "Dieses grüne Licht landet in deinem Auge, und deshalb schaut das Blatt grün aus. Du siehst also gerade das Licht, das es nicht geschluckt hat."],
          g(el) {
            const F = ["#E23B3B", "#2FC24F", "#2F62D9"], N = ["roten", "grünen", "blauen"], R = [2, 5, 2];
            const s = bild(el, 340, 210, "Zwanzig farbige Lichtteilchen treffen auf ein Blatt, einige kommen heraus und fliegen ins Auge", `<g id="t"></g>${ader(24, 142, 1.05)}<path class="fp rand" d="M262 52C276 30 322 30 336 52C322 72 276 72 262 52Z"/><circle id="i" cx="299" cy="51" r="13" class="rand"/><circle cx="299" cy="51" r="6" class="fl"/>${T(299, 92, "dein Auge", "klein mitte")}<g id="l"></g>`);
            const z = zeile(el);
            wahl(el, ["Rot", "Grün", "Blau"], (i) => {
              const f = F[i], p = (x, y) => `<circle cx="${x}" cy="${y}" r="6.500" fill="${f}" stroke="#fff" stroke-width="1.500"/>`, drin = 20 - R[i];
              $(s, "#t").innerHTML = `<path fill="${f}" opacity=".3" d="M66 40L96 24L214 96L66 110Z"/><g transform="translate(50 20) rotate(52)"><rect x="-26" y="-10" width="36" height="20" rx="3" class="fl"/><path class="fd rand" d="M10 -10L26 -18V18L10 10Z"/><path fill="${f}" d="M26 -16H31V16H26Z"/></g>`;
              $(s, "#l").innerHTML = reihe(drin, (k) => p(74 + (k % 9) * 17 + (k > 8 ? 4 : 0), 126 + Math.floor(k / 9) * 26)) + reihe(R[i], (k) => p(198 + k * (i === 1 ? 14 : 34), 98 - k * (i === 1 ? 10 : 24)));
              setze($(s, "#i"), { fill: f });
              z.innerHTML = `Von 20 ${N[i]} Lichtteilchen kommen <b>${i === 1 ? "ungefähr 5" : "nur 2"}</b> wieder heraus.${i === 1 ? " Mehr als bei den anderen." : ""}`;
            });
            zeile(el, "Vereinfacht nach Messwerten für gewöhnliche Blätter. Auch vom Grün schluckt das Blatt also das meiste.");
          },
        },
        {
          h: "Die Sonne steckt jetzt im Zucker",
          t: ["Ist der Zucker fertig, ist die Energie vom Licht nicht weg. Ein Teil davon steckt im Zucker. Der Ziegel ist also zugleich ein Vorrat an Energie, und die lässt sich wieder herausholen.",
            "Verbrennst du Holz, spürst du sie als Wärme. Isst du Brot, bewegt sie deine Muskeln. Beides war vorher Sonnenlicht. Dieses Bauen mit Licht hat einen Namen: <b>Photosynthese</b>."],
          g(el) {
            let wo = 0, was = 0;
            const X = [50, 170, 288];
            const s = bild(el, 340, 168, "Links die Sonne, in der Mitte Holz oder Brot, rechts Feuer oder ein Mensch am Rad", `<g id="e"></g>${sonne(50, 72, 20)}${pfeil(96, 72, 122, 72, "lt dick", 9)}${pfeil(216, 72, 242, 72, "lt dick", 9)}<g id="m"></g>${T(50, 158, "Licht", "klein mitte fett")}${T(170, 158, "Zucker", "klein mitte fett")}<text id="t" x="288" y="158" class="klein mitte fett"></text>`);
            const z = zeile(el);
            const mal = () => {
              $(s, "#e").innerHTML = `<circle cx="${X[wo]}" cy="72" r="48" fill="${GELB}" opacity=".45"/>`;
              $(s, "#m").innerHTML = (was ? `<path fill="${BRAUN}" class="rand" d="M132 94Q126 56 170 56Q214 56 208 94Q170 102 132 94Z"/><path class="lt" d="M148 64L154 76M166 60L171 73M185 62L190 74"/>` : `<rect x="132" y="56" width="76" height="40" rx="5" fill="${BRAUN}" class="rand"/><path class="lt" d="M140 66H182M150 86H200"/>`) + [150, 170, 190].map((x) => zucker(x, 84, 8)).join("")
                + (was ? `<circle cx="266" cy="98" r="15" class="lt dick"/><circle cx="312" cy="98" r="15" class="lt dick"/><path class="la dick" d="M266 98L280 74H302L312 98M280 74L290 98L302 74M290 98H266M302 74L299 64H307"/><path class="lt fett" d="M279 70L285 46L301 64M279 70L292 80L288 96"/><circle cx="288" cy="34" r="9" class="fp rand"/>` : `<path fill="${GELB}" class="rand" d="M262 104Q252 76 276 56Q276 70 284 72Q280 46 300 32Q298 54 310 66Q322 84 312 104Z"/><path class="fp rand" d="M276 104Q272 88 288 76Q302 90 298 104Z"/>`);
              $(s, "#t").textContent = was ? "Bewegung" : "Wärme";
              z.innerHTML = ["Die Energie kommt als <b>Licht</b> von der Sonne.", `Das Blatt hat Zucker gebaut. Jetzt steckt sie <b>${was ? "im Brot, gemacht aus Getreide" : "im Holz"}</b>.`, was ? "Dein Körper zerlegt den Zucker. Sie wird zu <b>Bewegung</b> und Wärme." : "Das Holz brennt. Sie kommt als <b>Wärme</b> und Licht heraus."][wo];
            };
            wahl(el, ["Ofen", "Radtour"], (i) => { was = i; mal(); });
            regler(el, { name: "Energie verfolgen", min: 0, max: 2, wert: 0, text: (w) => ["Start", "gespeichert", "wieder frei"][w] }, (w) => { wo = w; mal(); });
          },
        },
      ],
      merk: "Licht ist die Arbeitskraft: Es liefert die Energie, um Wasser zu zerlegen und daraus mit Kohlendioxid Zucker zu bauen. Das Blattgrün fängt das Licht ein.",
      frage: { f: "Im stockdunklen Keller hat eine Pflanze Luft und Wasser. Warum baut sie trotzdem keinen Zucker?", a: ["Weil Licht ein Teil vom Zucker ist", "Weil es dort unten zu kalt ist", "Weil die Energie zum Bauen fehlt"], r: 2, w: "Das Material wäre da. Aber ohne Licht kann die Pflanze das Wasser nicht zerlegen, und die Baustelle steht still." },
    },
    {
      titel: "Woher kommt unser Sauerstoff?",
      schritte: [
        {
          h: "Auf der Baustelle bleibt etwas übrig",
          t: ["In Teil 2 hat das Blatt Wasserteilchen zerlegt. Den Wasserstoff braucht es für den Zucker. Der Sauerstoff bleibt dabei übrig, so wie auf jeder Baustelle Reste bleiben.",
            "Je zwei Stück Sauerstoff hängen sich aneinander, und das Blatt lässt sie hinaus in die Luft. Genau den atmen wir ein. Er kommt also aus dem Wasser und ist für das Blatt zuerst einmal Abfall."],
          g(el) {
            const s = bild(el, 340, 222, "Links vier Wasserteilchen, oben rechts der übrige Sauerstoff, unten rechts der Wasserstoff für den Zucker", `${T(66, 18, "Wasser", "mitte fett")}<rect x="182" y="28" width="150" height="66" rx="10" class="leer"/>${T(257, 18, "hinaus in die Luft", "klein mitte fett")}<rect x="182" y="136" width="150" height="76" rx="10" fill="${GRUEN}" class="rand"/>${T(257, 126, "für den Zucker", "klein mitte fett")}${pfeil(132, 98, 172, 70, "lt dick", 10)}${pfeil(132, 134, 172, 162, "lt dick", 10)}<g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zerlegt", min: 0, max: 4, wert: 1, text: (w) => `${w} von 4` }, (w) => {
              $(s, "#p").innerHTML = reihe(4, (i) => { const x = 38 + (i % 2) * 58, y = 70 + Math.floor(i / 2) * 76; return i < w ? `<circle cx="${x}" cy="${y}" r="20" class="leer"/>` : wasser(x, y, 1.35); })
                + reihe(w, (i) => kugel(216 + Math.floor(i / 2) * 64 + (i % 2) * 26, 61, 15, "b")) + reihe(w * 2, (i) => kugel(205 + (i % 4) * 35, 158 + Math.floor(i / 4) * 32, 9.5, "p"));
              z.innerHTML = !w ? "Ganzes Wasser: ein großes Stück Sauerstoff, zwei kleine Wasserstoff." : w % 2 ? "Ein Stück Sauerstoff <b>wartet noch</b> auf ein zweites." : `Die großen Kugeln sind übrig und hängen sich <b>zu zweit</b> zusammen.`;
            });
          },
        },
        {
          h: "Den Abfall kann man sehen",
          t: ["An Land merkst du davon nichts. Unter Wasser schon: Leuchtest du eine Wasserpflanze kräftig an, steigen nach einiger Zeit kleine Bläschen auf. Darin steckt der Sauerstoff.",
            "Mit mehr Licht werden es mehr. Denn mehr Licht heißt mehr Energie, mehr zerlegtes Wasser und damit mehr Reste. Im Dunkeln hört es auf: kein Zucker, kein Abfall."],
          g(el) {
            let L = 5;
            const s = bild(el, 340, 220, "Eine Lampe beleuchtet eine Wasserpflanze im Glas, Bläschen steigen auf", `<path id="k" fill="${GELB}" d="M84 46L176 62V204H150L70 74Z"/><g transform="translate(66 50) rotate(38)"><path class="fd rand" d="M-20 -14H10L24 -26V26L10 14H-20Z"/></g><path class="lt fett" d="M50 42L22 70V206M6 206H40"/>${glas(150, 36, 130, 170, 0.86)}<path fill="none" stroke="${GRUEN}" stroke-width="5" stroke-linecap="round" d="M214 203C206 170 222 150 212 112"/>${[[213, 186], [212, 164], [216, 142], [213, 122]].map(([x, y], i) => blatt(x, y, 0.52, -4, i % 2 === 0, `fill="${GRUEN}" class="rand"`) + blatt(x, y - 6, 0.48, -10, i % 2 === 1, `fill="${GRUEN}" class="rand"`)).join("")}<g id="b"></g>`);
            const z = zeile(el);
            lauf(el, (t) => { $(s, "#b").innerHTML = reihe(L, (i) => { const q = (t * 0.24 + i * 0.382 + 0.1) % 1, a = 182 + ((i * 37) % 66); return kugel(a + 4 * Math.sin(q * 12 + i), 176 - ((i * 23) % 50) - q * (110 - ((i * 23) % 50)), 4 + q * 2.5, "b"); }); });
            regler(el, { name: "Licht", min: 0, max: 10, wert: 5, text: (w) => (!w ? "aus" : w < 4 ? "schwach" : w < 8 ? "mittel" : "hell") }, (w) => {
              L = w; setze($(s, "#k"), { opacity: (w * 0.05).toFixed(2) });
              z.innerHTML = !w ? "Licht aus: <b>keine Bläschen</b>." : w < 4 ? "Wenig Licht, <b>wenige Bläschen</b>." : w < 8 ? "Mehr Licht, <b>mehr Bläschen</b>." : "Viel Licht, <b>viele Bläschen</b>.";
            });
            zeile(el, "Schematisch. Irgendwann hilft noch mehr Licht nicht mehr, dann ist das Blatt ausgelastet.");
          },
        },
        {
          h: "In der Nacht braucht der Baum selbst welchen",
          t: ["Auch ein Baum braucht Energie zum Leben. Er holt sie wie du: Er zerlegt einen Teil seines Zuckers wieder und verbraucht dabei Sauerstoff. Das macht er Tag und Nacht.",
            "Am Tag fällt das nicht auf, weil er viel mehr Sauerstoff abgibt, als er selbst braucht. In der Nacht fehlt das Licht zum Bauen. Dann nimmt er nur. Solange der Baum wächst, bleibt insgesamt etwas übrig."],
          g(el) {
            const s = bild(el, 340, 214, "Ein Baum bei Tag oder Nacht, rechts Pfeile für abgegebenen und verbrauchten Sauerstoff", `<clipPath id="photo-him"><rect width="156" height="210" rx="10"/></clipPath><g clip-path="url(#photo-him)"><rect id="h" width="156" height="210"/><g id="g"></g><path fill="${GRUEN}" d="M0 178H156V210H0Z"/></g>${baum(78, 184, 1)}${T(174, 30, "gibt ab", "fett")}<g id="a"></g>${T(174, 138, "verbraucht", "fett")}<g id="v"></g>`);
            const z = zeile(el);
            regler(el, { name: "Uhrzeit", min: 0, max: 24, wert: 12, text: (w) => `${w} Uhr` }, (w) => {
              const l = Math.max(0, Math.sin(((w - 6) / 12) * Math.PI)), n = w > 6 && w < 18 ? Math.round(l * 5) : 0, tag = w > 6 && w < 18, q = tag ? (w - 6) / 12 : ((w + 6) % 24) / 12;
              setze($(s, "#h"), { fill: tag ? "#BFE2F7" : "#1B2A55" });
              $(s, "#g").innerHTML = tag ? `<circle cx="${22 + q * 112}" cy="${52 - 28 * Math.sin(q * Math.PI)}" r="13" fill="${GELB}" class="rand"/>` : `<circle cx="${22 + q * 112}" cy="${52 - 28 * Math.sin(q * Math.PI)}" r="10" fill="#F4F1DC"/>${[[16, 84], [60, 14], [140, 70], [104, 20], [30, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.800" fill="#F4F1DC"/>`).join("")}`;
              $(s, "#a").innerHTML = n ? pfeil(174, 52, 330, 52, "lb fett", 12) + reihe(n, (i) => o2(188 + i * 32, 80, 1)) : T(174, 62, "nichts", "");
              $(s, "#v").innerHTML = pfeil(330, 160, 174, 160, "lt fett", 12) + o2(188, 188, 1);
              z.innerHTML = !n ? "Kein Licht, keine Baustelle. Der Baum <b>nimmt nur</b>." : n === 1 ? "Schwaches Licht. Es hebt sich <b>ungefähr auf</b>." : "Viel Licht. Er gibt <b>viel mehr ab</b>, als er braucht.";
            });
            zeile(el, "Eine Doppelkugel steht für Sauerstoff. Vereinfacht, die Mengen sind nur ein Beispiel.");
          },
        },
        {
          h: "Die Hälfte entsteht im Meer",
          t: ["Nicht nur Bäume bauen mit Licht Zucker. Im Meer schweben winzige Algen und Bakterien, die das auch können. Die meisten sind so klein, dass du sie nur unter dem Mikroskop siehst. Aber es sind unvorstellbar viele.",
            "Zusammen machen sie ungefähr die Hälfte vom Sauerstoff, der auf der Erde neu entsteht. Die andere Hälfte kommt vom Land, aus Wäldern, Wiesen und Feldern."],
          g(el) {
            const an = [0, 0];
            const s = bild(el, 340, 222, "Links Land mit Bäumen, rechts das Meer mit einer Lupe auf winzige Algen", `<g class="zu"></g>
              <g class="q"><rect width="170" height="222" fill="none" pointer-events="all"/><path fill="${GRUEN}" class="rand" d="M-4 158Q90 140 186 170V226H-4Z"/>${baum(42, 168, 0.72)}${baum(112, 172, 0.58)}${T(84, 206, "Land", "mitte fett")}</g>
              <g class="q"><rect x="170" width="170" height="222" fill="none" pointer-events="all"/><path fill="${BLAU}" class="rand" d="M166 128Q186 120 208 128T252 128T296 128T344 128V226H186Q182 170 166 166Z"/>${lupe(270, 162)}${T(212, 206, "Meer", "mitte fett")}</g><g id="o" pointer-events="none"></g>`);
            const z = zeile(el);
            const mal = () => {
              $(s, "#o").innerHTML = [[24, 0], [194, 1]].map(([x, i]) => (an[i] ? reihe(5, (k) => o2(x + k * 31, i ? 92 - (k % 2) * 24 : 52 - (k % 2) * 24, 1)) : "")).join("");
              z.innerHTML = an[0] && an[1] ? "Beide zusammen: 5 vom Land, 5 aus dem Meer. <b>Halbe-halbe.</b>" : an[0] ? "Das Land macht <b>5 von 10</b>. Tipp jetzt aufs Meer." : an[1] ? "Die winzigen Algen in der Lupe machen <b>5 von 10</b>. Tipp jetzt aufs Land." : "Tipp aufs Land und aufs Meer.";
            };
            tippbar(s, ".q", (i) => { an[i] = 1 - an[i]; mal(); }); an[0] = 1; mal();
            zeile(el, "Jede Doppelkugel ist Sauerstoff. Genau messen lässt sich das nicht, die Schätzungen schwanken.");
          },
        },
        {
          h: "Wir atmen aus einem uralten Vorrat",
          t: ["Ersticken wir also, wenn ein Wald brennt? Nein. Was Wald und Meer neu machen, wird dort fast alles gleich wieder verbraucht: von Tieren, Pilzen, Bakterien und den Pflanzen selbst.",
            "Nur ein winziger Rest ist jedes Mal übrig geblieben, das aber viele Millionen Jahre lang. So ist ein riesiger Vorrat entstanden. Heute ist ungefähr jedes fünfte Teilchen der Luft Sauerstoff, und fast alles davon war einmal Abfall beim Zuckerbauen."],
          g(el) {
            const s = bild(el, 340, 196, "Hundert Teilchen Luft, davon immer mehr Sauerstoff, darunter Pfeile für neu gemacht und verbraucht", `<g id="p"></g>${lupe(166, 148)}<path class="lb sehrfett" d="M92 186V128M76 142L92 126L108 142"/><path class="lt sehrfett" d="M248 126V184M232 170L248 186L264 170" style="stroke-width:8"/>${T(68, 160, "neu", "ende")}${T(272, 160, "verbraucht", "klein")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 7, wert: 2, text: (w) => (!w ? "ganz am Anfang" : w === 7 ? "heute" : "Jahrmillionen später") }, (w) => {
              const n = w * 3;
              $(s, "#p").innerHTML = reihe(100, (i) => kugel(18 + (i % 20) * 16, 14 + Math.floor(i / 20) * 20, 6, (i * 37) % 100 < n ? "b" : "d"));
              z.innerHTML = !n ? "Noch kein Sauerstoff in der Luft." : w < 7 ? `Jedes Mal bleibt ein klein wenig übrig. Jetzt sind <b>${n} von 100</b> Teilchen Sauerstoff.` : "<b>21 von 100</b> Teilchen sind Sauerstoff. Das ist der Vorrat, den wir atmen.";
            });
            zeile(el, "Stark vereinfacht. In Wirklichkeit ging es nicht so gleichmäßig, und seit Millionen Jahren bleibt der Anteil etwa gleich.");
          },
        },
      ],
      paare: [["Kohlendioxid", "Material für den Zucker, aus der Luft"], ["Blattgrün", "fängt das Licht ein"], ["Zucker", "Ziegel, in dem Energie steckt"], ["Sauerstoff", "bleibt vom zerlegten Wasser übrig"]],
      merk: "Unser Sauerstoff bleibt übrig, wenn Pflanzen und winzige Algen mit Licht Wasser zerlegen. In der Luft hat sich davon über Millionen Jahre ein riesiger Vorrat gesammelt.",
      frage: { f: "Angenommen, ab morgen baut keine Pflanze und keine Alge mehr Zucker. Was geht uns zuerst aus?", a: ["Das Essen", "Die Atemluft", "Das Wasser"], r: 0, w: "Der Sauerstoff in der Luft ist ein riesiger Vorrat und reicht noch sehr lange. Unser Essen kommt aber aus dem, was Pflanzen heuer bauen, auch das Futter für die Tiere." },
    },
  ],
  quellen: [
    ["Planet Wissen: Die Fotosynthese der Bäume", "https://www.planet-wissen.de/natur/pflanzen/pflanzen-fotosynthese-100.html"],
    ["College of Saint Benedict: Van Helmonts Versuch mit der Weide", "https://faculty.csbsju.edu/SSAUPE/biol115/van_helmont.htm"],
    ["Chemie.de: Photosynthese", "https://www.chemie.de/lexikon/Photosynthese.html"],
    ["Universität Tokio: Why are leaves green?", "https://www.u-tokyo.ac.jp/focus/en/features/z1304_00243.html"],
    ["NOAA: How much oxygen comes from the ocean?", "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"],
    ["PBS: Woher der Sauerstoff in der Luft kommt", "https://www.pbs.org/newshour/science/no-the-amazon-fires-wont-deplete-the-earths-oxygen-supply-heres-why"],
  ],
};
