import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, T } from "../grafik.js";

const TAU = 2 * Math.PI, rad = (g) => (g * Math.PI) / 180;
// So sieht man den Mond aus Österreich. a = 0 Neumond, 0.25 rechts hell, 0.5 Vollmond, 0.75 links hell.
const mondpfad = (a, x, y, r) => {
  const w = a * TAU, k = Math.cos(w), zu = a <= 0.5;
  return `M${x} ${y - r}A${r} ${r} 0 0 ${zu ? 1 : 0} ${x} ${y + r}A${(Math.abs(k) * r).toFixed(2)} ${r} 0 0 ${(k > 0) === zu ? 0 : 1} ${x} ${y - r}Z`;
};

export const karte = {
  id: "mond", kat: "weltall", titel: "Warum hat der Mond Phasen?", kurz: "Mondphasen",
  deckel: `<circle cx="100" cy="100" r="74" class="fnacht rand"/><path class="fc" d="${mondpfad(0.17, 100, 100, 72)}"/><circle cx="148" cy="72" r="8" class="fd zart"/><circle cx="154" cy="112" r="12" class="fd zart"/><path class="fa" d="M28 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3ZM178 160l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>`,
};

/* ---- Bausteine, die in allen Bildern gleich aussehen ---- */
const KUPFER = "#B4532F"; // die echte Farbe einer Mondfinsternis
const lampe = (x, y) => `<g transform="translate(${x} ${y})"><path class="lc dick" d="${[0, 45, 90, 135, 180, 225, 270, 315].map((w) => `M${(20 * Math.cos(rad(w))).toFixed(1)} ${(20 * Math.sin(rad(w))).toFixed(1)}L${(26 * Math.cos(rad(w))).toFixed(1)} ${(26 * Math.sin(rad(w))).toFixed(1)}`).join("")}"/><circle r="15" class="fc rand"/><path class="lt" d="M-6 4L-3 -5L0 4L3 -5L6 4"/></g>`;
// Ball oder Mond von oben oder von der Seite, das Licht kommt von links
const kugel = (r, id = "") => `<g${id ? ` id="${id}"` : ""}><circle r="${r}" class="fnacht"/><path class="fc" d="M0 ${-r}A${r} ${r} 0 0 0 0 ${r}Z"/><circle r="${r}" class="lt"/></g>`;
// Ein Mensch von oben, die Nase zeigt im Bild nach unten (bei Drehung 0)
const mensch = (id) => `<g id="${id}"><path class="fp rand" d="M-4 6L0 14L4 6Z"/><ellipse rx="20" ry="9" class="fb rand"/><circle r="8" class="fp rand"/></g>`;
const erde = (x, y, r, text = 1) => `<circle cx="${x}" cy="${y}" r="${r}" class="fb rand"/>${text ? T(x, y + 4, "Erde", "klein mitte aufb") : ""}`;
const flecken = (x, y, r) => `<g class="zart">${[[-0.36, -0.36, 0.15], [0.28, -0.48, 0.1], [-0.22, 0.34, 0.19], [0.42, 0.16, 0.13], [0.1, 0.62, 0.1]].map(([a, b, c]) => `<circle cx="${(x + a * r).toFixed(1)}" cy="${(y + b * r).toFixed(1)}" r="${(c * r).toFixed(1)}" class="fl"/>`).join("")}</g>`;
// Der Blick zum Mond. Der helle Teil kommt über setze($(s, "#id"), { d: mondpfad(...) })
const blick = (x, y, r, id) => `<circle cx="${x}" cy="${y}" r="${r}" class="fnacht"/><path id="${id}" class="fc"/>${flecken(x, y, r)}<circle cx="${x}" cy="${y}" r="${r}" class="lt"/>`;
const sterne = (p) => `<g class="voll">${p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700" class="fc"/>`).join("")}</g>`;

export default {
  einstieg: "Sichel, halb, voll, weg. Viele glauben, das sei der Schatten der Erde. Stimmt aber nicht. Ein Ball und eine Lampe genügen, um es zu verstehen.",
  schaetz: { f: "In manchen Nächten ist der Mond gar nicht zu sehen, obwohl keine Wolke da ist. Wie viel Prozent der Mondkugel beleuchtet die Sonne dann?", min: 0, max: 100, schritt: 5, r: 50, e: "%", w: "Genau die Hälfte, so wie an anderen Tagen auch. Die helle Seite schaut dann nur von uns weg. Warum, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Warum sehen wir manchmal nur eine Sichel?",
      schritte: [
        {
          h: "Der Mond leuchtet wie ein Ball im Lampenlicht",
          t: ["Stell dir ein finsteres Zimmer mit einer einzigen Lampe vor. Du hältst einen Ball in der Hand. Er leuchtet nicht selbst, trotzdem siehst du ihn: Die Lampe strahlt ihn an.",
            "Genauso ist es am Himmel. Der Mond ist eine Kugel aus Gestein, ganz ohne eigenes Licht. Seine Lampe ist die Sonne. Ball und Lampe begleiten uns jetzt durch alle drei Teile."],
          g(el) {
            const s = bild(el, 340, 190, "Eine Lampe strahlt einen Ball an, im Weltall strahlt die Sonne den Mond an", `<g class="zu"></g><rect width="340" height="190" class="fnacht"/><path id="k" class="fc" d="M54 88L250 48V146Z"/>
              <g id="z"><path class="lp dick" d="M54 0V52"/><path class="fa rand" d="M26 76Q30 50 54 50T82 76Z"/><circle id="b" cx="54" cy="84" r="12" class="fc"/><path id="h" class="fd" d="M232 194V172Q206 160 196 138Q196 130 204 132Q218 148 250 149T296 132Q304 130 304 138Q294 160 268 172V194Z"/></g>
              <g id="w">${sterne([[120, 24], [176, 40], [316, 30], [150, 164], [320, 158], [214, 16]])}<circle id="o" cx="-4" cy="95" r="58" class="fc"/></g>
              <g id="m"><circle cx="250" cy="97" r="46" class="fnacht"/><path class="fc" d="M250 51A46 46 0 0 0 250 143Z"/></g><g id="f">${flecken(250, 97, 46)}</g><circle id="r" cx="250" cy="97" r="46" class="ld"/>`);
            const z = zeile(el);
            let all = 0, l = 7;
            const mal = () => {
              const v = Math.min(1, l / 8);
              setze($(s, "#k"), { opacity: (v * 0.16).toFixed(2), d: all ? "M46 62L250 51V143L46 128Z" : "M54 88L250 51V143Z" }); setze($(s, "#m"), { opacity: v ? 0.25 + 0.75 * v : 0 }); setze($(s, "#r"), { opacity: (v * 0.7).toFixed(2) });
              setze($(s, "#b"), { opacity: 0.12 + 0.88 * v }); setze($(s, "#o"), { opacity: 0.08 + 0.92 * v }); setze($(s, "#h"), { opacity: (0.08 + 0.92 * v).toFixed(2) });
              setze($(s, "#z"), { opacity: all ? 0 : 1 }); setze($(s, "#w"), { opacity: all ? 1 : 0 }); setze($(s, "#f"), { opacity: all && v ? 1 : 0 });
              z.innerHTML = all ? (v ? "Die Sonne strahlt den Mond an. <b>Nur darum</b> sehen wir ihn." : "Ohne Sonne wäre der Mond <b>unsichtbar</b>.") : v ? "Die Lampe strahlt den Ball an. <b>Nur darum</b> siehst du ihn." : "Lampe aus: Der Ball ist noch da, aber <b>unsichtbar</b>.";
            };
            wahl(el, ["Zimmer", "Weltall"], (i) => { all = i; mal(); });
            regler(el, { name: "Licht", min: 0, max: 8, wert: 8, text: (w) => (w === 0 ? "aus" : w < 5 ? "schwach" : "hell") }, (w) => { l = w; mal(); });
          },
        },
        {
          h: "Eine Hälfte ist hell, die andere finster",
          t: ["Die Lampe steht auf einer Seite. Ihr Licht trifft nur die Hälfte vom Ball, die zu ihr schaut. Die andere Hälfte bleibt finster, denn ums Eck scheint das Licht nicht.",
            "Dreh den Ball, so viel du willst: Hell ist weiterhin die Seite bei der Lampe. Beim Mond ist es gleich. Eine Hälfte ist hell, auch wenn du nur eine dünne Sichel siehst. Wo ist dann der Rest?"],
          g(el) {
            const s = bild(el, 340, 180, "Ein Ball dreht sich im Licht einer Lampe", `${lampe(36, 90)}<path class="lc dick" d="M78 50H124l-8 -5M124 50l-8 5M78 90H118l-8 -5M118 90l-8 5M78 130H124l-8 -5M124 130l-8 5"/><g transform="translate(222 90)"><circle r="76" class="fnacht"/><path class="fc" d="M0 -76A76 76 0 0 0 0 76Z"/><circle r="76" class="lt dick"/><g id="d"><path class="ld punktiert" d="M0 -70V70M-70 0H70"/><path class="fa rand" d="M0 -66L5 -53L19 -52L8 -43L12 -29L0 -37L-12 -29L-8 -43L-19 -52L-5 -53Z"/></g></g>`);
            const z = zeile(el);
            regler(el, { name: "Ball drehen", min: 0, max: 360, schritt: 5, wert: 300, text: (w) => `${w}°` }, (w) => {
              setze($(s, "#d"), { transform: `rotate(${w})` }); const k = Math.sin(rad(w));
              z.innerHTML = `Der Stern ist ${Math.abs(k) < 0.25 ? "gerade an der Grenze" : k < 0 ? "jetzt im Hellen" : "jetzt im Finstern"}. Hell bleibt die <b>Seite bei der Lampe</b>.`;
            });
            zeile(el, "Von oben gesehen. Der Stern ist ein Aufkleber, damit du die Drehung siehst.");
          },
        },
        {
          h: "Es kommt darauf an, wo du stehst",
          t: ["Leg den Ball auf einen Tisch und geh um ihn herum. Von der Lampe aus siehst du die ganze helle Hälfte. Von der anderen Seite siehst du nur die finstere. Dazwischen siehst du von beiden ein Stück.",
            "Am Ball hat sich dabei nichts geändert. Geändert hat sich nur dein Blick. Das ist schon das ganze Geheimnis hinter den Formen des Mondes."],
          g(el) {
            const s = bild(el, 340, 196, "Ein Mensch geht um einen beleuchteten Ball herum, rechts sieht man seinen Blick", `${lampe(27, 98)}<path id="l" class="ld punktiert"/><g transform="translate(140 98)">${kugel(25)}</g>${mensch("p")}${blick(282, 88, 48, "b")}${T(282, 162, "Das siehst du", "klein mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Dein Platz", min: 0, max: 360, schritt: 5, wert: 120, text: () => "" }, (w) => {
              const x = -Math.cos(rad(w)), y = Math.sin(rad(w)), R = 64, a = (0.5 + w / 360) % 1;
              setze($(s, "#p"), { transform: `translate(${(140 + R * x).toFixed(1)} ${(98 + R * y).toFixed(1)}) rotate(${270 - w})` });
              setze($(s, "#l"), { d: `M${(140 + 48 * x - 14 * y).toFixed(1)} ${(98 + 48 * y + 14 * x).toFixed(1)}L${(140 - 24 * y).toFixed(1)} ${(98 + 24 * x).toFixed(1)}M${(140 + 48 * x + 14 * y).toFixed(1)} ${(98 + 48 * y - 14 * x).toFixed(1)}L${(140 + 24 * y).toFixed(1)} ${(98 - 24 * x).toFixed(1)}` });
              setze($(s, "#b"), { d: mondpfad(a, 282, 88, 48) });
              const h = (1 + Math.cos(rad(w))) / 2;
              z.innerHTML = h > 0.97 ? "Du stehst bei der Lampe: Der Ball ist für dich <b>ganz hell</b>." : h < 0.03 ? "Du stehst dahinter: Der Ball ist für dich <b>ganz finster</b>." : h < 0.3 ? "Du siehst fast nur die finstere Hälfte. Hell ist nur ein <b>dünner Rand</b>." : h < 0.7 ? "Von der Seite siehst du etwa <b>halb und halb</b>." : "Du siehst den <b>Großteil</b> der hellen Hälfte.";
            });
            zeile(el, "Links von oben gesehen.");
          },
        },
        {
          h: "Beim Mond bleibst du stehen und der Ball wandert",
          t: ["Wir auf der Erde stehen in der Mitte, der Mond wandert um uns herum. Probier es daheim: Halte den Ball mit gestrecktem Arm und dreh dich langsam im Kreis.",
            "Hältst du ihn fast vor die Lampe, schaut seine helle Hälfte von dir weg. Du siehst nur einen dünnen hellen Rand. Das ist die <b>Sichel</b>. Drehst du dich weiter, siehst du mehr. All diese Formen heißen <b>Mondphasen</b>."],
          g(el) {
            const s = bild(el, 340, 204, "Der Ball wandert um dich herum, rechts sieht man deinen Blick", `<g class="zu"></g><circle cx="136" cy="102" r="68" class="ld punktiert"/><g id="z">${lampe(26, 102)}<path id="arm" class="lb sehrfett"/>${mensch("p")}</g><g id="w"><circle cx="-22" cy="102" r="52" class="fc rand"/>${erde(136, 102, 20)}</g><g id="m">${kugel(14)}</g>${blick(282, 88, 46, "b")}<text id="t" x="282" y="162" class="klein mitte fett"></text>`);
            const z = zeile(el);
            let all = 0, w = 40;
            const mal = () => {
              const x = -Math.cos(rad(w)), y = Math.sin(rad(w)), a = (w / 360) % 1, h = (1 - Math.cos(rad(w))) / 2, d = all ? "Der Mond" : "Der Ball";
              setze($(s, "#z"), { opacity: all ? 0 : 1 }); setze($(s, "#w"), { opacity: all ? 1 : 0 });
              setze($(s, "#m"), { transform: `translate(${(136 + 68 * x).toFixed(1)} ${(102 + 68 * y).toFixed(1)})` }); setze($(s, "#p"), { transform: `translate(136 102) rotate(${90 - w})` });
              setze($(s, "#arm"), { d: `M${(136 + 10 * x - 14 * y).toFixed(1)} ${(102 + 10 * y + 14 * x).toFixed(1)}L${(136 + 56 * x).toFixed(1)} ${(102 + 56 * y).toFixed(1)}` });
              setze($(s, "#b"), { d: mondpfad(a, 282, 88, 46) }); $(s, "#t").textContent = all ? "Das sehen wir" : "Das siehst du";
              z.innerHTML = h < 0.03 ? `${d} zeigt dir nur die <b>finstere Hälfte</b>.` : h > 0.97 ? `${d} zeigt dir die <b>ganze helle Hälfte</b>.` : h < 0.3 ? `Fast vor der ${all ? "Sonne" : "Lampe"}: nur ein dünner Rand, die <b>Sichel</b>.` : h < 0.7 ? "Seitlich von dir: etwa <b>halb hell, halb finster</b>." : "Fast gegenüber: <b>beinahe ganz hell</b>.";
            };
            wahl(el, ["Zimmer", "Weltall"], (i) => { all = i; mal(); });
            regler(el, { name: "Einmal im Kreis", min: 0, max: 360, schritt: 5, wert: 40, text: () => "" }, (v) => { w = v; mal(); });
            zeile(el, "Links von oben gesehen. Im Zimmer halte den Ball etwas über deinen Kopf, sonst fällt auf einer Seite dein Schatten darauf.");
          },
        },
        {
          h: "Der Schatten der Erde ist es nicht",
          t: ["Viele glauben, die Erde wirft einen Schatten auf den Mond, und darum fehlt ein Stück. Aber ein Schatten fällt auf die Seite, die von der Lampe weg zeigt.",
            "Als Sichel steht der Mond ungefähr in Richtung Sonne. Der Erdschatten zeigt genau in die andere Richtung und kann ihn nicht treffen. Was dir fehlt, ist also bloß die finstere Hälfte vom Mond selbst."],
          g(el) {
            const s = bild(el, 340, 200, "Sonne, Erde mit Schatten und der Mond an drei Stellen", `<g class="zu"></g><circle cx="-14" cy="100" r="52" class="fc rand"/><circle cx="146" cy="100" r="74" class="ld punktiert"/><path class="fnacht" d="M146 80L344 88V112L146 120Z"/>${T(250, 105, "Erdschatten", "klein mitte aufnacht")}${erde(146, 100, 20)}<g id="m">${kugel(13)}</g>${blick(300, 42, 28, "b")}${T(262, 46, "Unser Blick", "klein ende fett")}`);
            const z = zeile(el), A = [0.1, 0.25, 0.41];
            wahl(el, ["Sichel", "Halbmond", "Fast voll"], (i) => {
              const w = A[i] * 360; setze($(s, "#m"), { transform: `translate(${(146 - 74 * Math.cos(rad(w))).toFixed(1)} ${(100 + 74 * Math.sin(rad(w))).toFixed(1)})` }); setze($(s, "#b"), { d: mondpfad(A[i], 300, 42, 28) });
              z.innerHTML = ["Der Mond steht links bei der Sonne, der Schatten zeigt nach rechts. <b>Keine Berührung.</b>", "Auch der Halbmond ist <b>weit weg</b> vom Schatten.", "Der Mond kommt dem Schatten näher, bleibt aber <b>daneben</b>."][i];
            });
            zeile(el, "Größen und Abstände stimmen nicht. Nur bei ganz vollem Mond kann der Schatten ihn treffen, dazu kommen wir in Teil 3.");
          },
        },
      ],
      merk: "Die Sonne beleuchtet eine Hälfte vom Mond. Wie viel wir davon sehen, hängt davon ab, wo er gerade steht. Bei der Sichel schaut die helle Hälfte fast ganz von uns weg.",
      frage: { f: "Daheim siehst du nur eine dünne Sichel. Zur selben Zeit fliegt ein Raumschiff hinter den Mond. Was sieht man von dort aus?", a: ["Auch nur eine dünne Sichel", "Einen fast ganz hellen Mond", "Einen ganz finsteren Mond"], r: 1, w: "Die helle Hälfte ist ja da, sie schaut nur von dir weg. Von der anderen Seite aus sieht man sie fast ganz." },
    },
    {
      titel: "Warum dauert es einen Monat?",
      schritte: [
        {
          h: "Eine Runde, alle Formen",
          t: ["Denk an den Ball im Zimmer mit der einen Lampe: Du hältst ihn mit gestrecktem Arm und drehst dich einmal im Kreis. Der Mond macht es genauso. Er läuft um die Erde, und wir schauen von innen zu.",
            "Zeigt er uns nur die finstere Hälfte, ist <b>Neumond</b>. Sehen wir die ganze helle Hälfte, ist <b>Vollmond</b>. Von einem Neumond zum nächsten vergehen 29,5 Tage. Daher kommt auch unser Wort Monat."],
          g(el) {
            const cx = 200, cy = 116, N = ["Neumond", "Sichel", "Halbmond", "Mehr als halb", "Vollmond", "Mehr als halb", "Halbmond", "Sichel"], P = N.map((_, i) => [cx - 92 * Math.cos((i / 8) * TAU), cy + 92 * Math.sin((i / 8) * TAU)]);
            const s = bild(el, 340, 232, "Der Mond läuft um die Erde, außen sammeln sich seine Formen", `<g class="zu"></g><circle cx="-10" cy="116" r="56" class="fc rand"/><circle cx="${cx}" cy="${cy}" r="52" class="ld punktiert"/>${erde(cx, cy, 20)}${P.map(([x, y], i) => `<g class="i"><circle cx="${x}" cy="${y}" r="17" class="fnacht"/>${i ? `<path class="fc" d="${mondpfad(i / 8, +x.toFixed(1), +y.toFixed(1), 17)}"/>` : ""}<circle cx="${x}" cy="${y}" r="17" class="lt"/></g>`).join("")}<g id="m">${kugel(11)}</g>`);
            const z = zeile(el);
            regler(el, { name: "Tag", min: 0, max: 29.5, schritt: 0.5, wert: 11.5, text: (w) => (w === 29.5 ? "29,5" : Math.floor(w)) }, (w) => {
              const a = (w / 29.5) * TAU, k = Math.round((w / 29.5) * 8) % 8;
              setze($(s, "#m"), { transform: `translate(${(cx - 52 * Math.cos(a)).toFixed(1)} ${(cy + 52 * Math.sin(a)).toFixed(1)})` });
              $$(s, ".i").forEach((g, i) => { setze(g, { opacity: (w / 29.5) * 8 >= i - 0.5 ? 1 : 0.14 }); setze(g.lastElementChild, { class: i === k ? "la fett" : "lt" }); });
              z.innerHTML = w >= 29.5 ? "<b>Runde fertig:</b> wieder Neumond. Von vorne." : `Tag ${Math.floor(w)}: <b>${N[k]}</b>`;
            });
            zeile(el, "Innen siehst du den Mond von oben. Außen steht, wie er von der Erde aus gerade wirkt.");
          },
        },
        {
          h: "Er ist weit weg, darum lässt er sich Zeit",
          t: ["Warum schafft er nicht jeden Tag eine Runde? Die Erde zieht alles an, darum fällt ein Ball hinunter. Was knapp über ihr kreist, muss rasen, um nicht zu fallen. Die Raumstation braucht nur 90 Minuten pro Runde.",
            "Der Mond ist fast tausendmal so weit oben. Dort zieht die Erde nur mehr schwach. Also genügt ein gemütliches Tempo, und der Weg ist auch noch viel länger. Darum dauert seine Runde rund vier Wochen."],
          g(el) {
            const R = [32, 64, 98], V = [92, 37, 12.2], cx = 170, cy = 112;
            const s = bild(el, 340, 224, "Raumstation, Fernsehsatellit und Mond kreisen um die Erde", `${R.map((r) => `<circle class="b ld punktiert" cx="${cx}" cy="${cy}" r="${r}"/>`).join("")}<circle cx="${cx}" cy="${cy}" r="20" class="fb rand"/>${T(cx, cy + 4, "Erde", "klein mitte aufb")}
              <g class="k"><rect x="-10" y="-4" width="20" height="8" class="fa rand voll"/><path class="lt" d="M-5 -4V4M5 -4V4"/></g><g class="k"><rect x="-13" y="-4" width="26" height="8" class="fa rand voll"/><circle r="6" class="fp rand"/></g><g class="k"><circle r="12" class="fc rand"/>${flecken(0, 0, 12)}</g>`);
            const z = zeile(el), W = [1.2, 0.4, 2.6], K = $$(s, ".k");
            lauf(el, (t) => K.forEach((g, i) => { const w = W[i] - (t * V[i]) / R[i]; setze(g, { transform: `translate(${(cx + R[i] * Math.cos(w)).toFixed(1)} ${(cy + R[i] * Math.sin(w)).toFixed(1)})` }); }));
            regler(el, { name: "Wer kreist da?", min: 0, max: 2, wert: 0, text: (i) => ["Raumstation", "TV-Satellit", "Mond"][i] }, (i) => {
              $$(s, ".b").forEach((b, j) => setze(b, { class: i === j ? "b la dick" : "b ld punktiert" }));
              z.innerHTML = ["Rund 400 Kilometer über uns: <b>90 Minuten</b> pro Runde.", "Rund 36.000 Kilometer über uns: <b>ein Tag</b> pro Runde.", "Rund 384.000 Kilometer weit weg: <b>gut 27 Tage</b> pro Runde."][i];
            });
            zeile(el, "Das Tempo ist im richtigen Verhältnis, Abstände und Größen nicht. Bis zum nächsten Neumond braucht der Mond zwei Tage länger als für seine Runde, weil auch die Erde inzwischen weiterläuft.");
          },
        },
        {
          h: "Die helle Seite schaut zur Sonne",
          t: ["Stell dich nach Sonnenuntergang hin und schau nach Süden. Die Sonne ist gerade rechts von dir im Westen verschwunden. Von dort wird der Mond angestrahlt, also ist seine rechte Seite hell.",
            "Jeden Abend steht er ein Stück weiter links, und wir sehen mehr von der hellen Hälfte. Er ist <b>zunehmend</b>. Rund zwei Wochen nach Neumond ist er voll und geht links im Osten gerade auf."],
          g(el) {
            const ort = (d) => { const e = (d / 29.5) * TAU; return [170 + 136 * Math.cos(e), 160 - 122 * Math.sin(e), 43 * Math.cos(e)]; };
            const M = (d, o) => { const [x, y, r] = ort(d); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})" opacity="${o}"><circle r="17" class="fnacht"/><path class="fc" d="${mondpfad(d / 29.5, 0, 0, 17)}"/><circle r="17" class="ld"/></g>`; };
            const s = bild(el, 340, 204, "Abendhimmel Richtung Süden, der Mond wandert von Abend zu Abend nach links", `<g class="zu"></g><rect width="340" height="204" class="fnacht"/><circle cx="326" cy="166" r="52" class="fc zart"/><circle cx="326" cy="166" r="30" class="fc"/>${sterne([[20, 24], [70, 60], [118, 84], [230, 96], [200, 120], [140, 130]])}<g id="m"></g><path class="fb rand" d="M-4 170Q80 158 170 168T344 164V208H-4Z"/>${T(8, 194, "Osten", "klein fett aufb")}${T(170, 194, "Süden", "klein mitte fett aufb")}${T(332, 194, "Westen", "klein ende fett aufb")}`);
            const z = zeile(el);
            regler(el, { name: "Abende nach Neumond", min: 2, max: 14, wert: 5, text: (w) => w }, (w) => {
              $(s, "#m").innerHTML = [2, 4, 6, 8, 10, 12].filter((d) => d <= w - 2).map((d) => M(d, 0.3)).join("") + M(w, 1);
              z.innerHTML = w < 6 ? "Nahe bei der Sonne: eine <b>Sichel</b>, rechts hell." : w < 9 ? "Hoch im Süden: etwa <b>Halbmond</b>, rechts hell." : w < 14 ? "Weit weg von der Sonne: <b>mehr als halb voll</b>." : "Der Sonne gegenüber: <b>Vollmond</b>. Er geht gerade auf.";
            });
            zeile(el, "Vereinfacht. Die Zeit ist jedes Mal kurz nach Sonnenuntergang. Blass: frühere Abende.");
          },
        },
        {
          h: "Klammer zu heißt zunehmend",
          t: ["Nach dem Vollmond läuft der Mond weiter und kommt der Sonne von der anderen Seite her wieder näher. Jetzt ist seine linke Seite hell, und wir sehen jeden Tag weniger. Er ist <b>abnehmend</b>.",
            "So merkst du es dir: Ist der helle Rand gebogen wie eine Klammer zu, also <b>)</b>, dann ist er zunehmend. Ist er gebogen wie eine Klammer auf, also <b>(</b>, dann ist er abnehmend."],
          g(el) {
            const m = [[46, 62, 0.13], [130, 48, 0.64], [212, 62, 0.36], [294, 48, 0.87]], da = [];
            const s = bild(el, 340, 176, "Vier Monde zum Antippen", `<g class="zu"></g><rect width="340" height="176" class="fnacht"/>${sterne([[14, 14], [88, 20], [172, 14], [254, 104], [328, 110], [90, 120]])}${m.map(([x, y, a]) => `<g class="k"><rect x="${x - 41}" y="${y - 44}" width="82" height="122" fill="transparent"/><path class="fc" d="${mondpfad(a, x, y, 26)}"/><circle cx="${x}" cy="${y}" r="26" class="ld"/><path class="la sehrfett" opacity="0" d="${a < 0.5 ? `M${x + 18} ${y - 31}A36 36 0 0 1 ${x + 18} ${y + 31}` : `M${x - 18} ${y - 31}A36 36 0 0 0 ${x - 18} ${y + 31}`}"/><text x="${x}" y="${y + 58}" class="klein mitte fett aufnacht"></text></g>`).join("")}<path class="fb rand" d="M-4 150Q80 138 170 148T344 144V180H-4Z"/>`);
            const z = zeile(el, "Welche zwei werden gerade <b>voller</b>? Tipp sie an.");
            tippbar(s, ".k", (i) => {
              const zu = i % 2 === 0; da[i] = 1; const g = $$(s, ".k")[i]; $(g, ".sehrfett").setAttribute("opacity", 1); $(g, "text").textContent = zu ? "nimmt zu" : "nimmt ab";
              z.innerHTML = zu ? `<b>Stimmt.</b> Rechts hell, wie eine Klammer zu.${da[0] && da[2] ? " Beide gefunden." : ""}` : "<b>Nein.</b> Links hell, wie eine Klammer auf: Er nimmt ab.";
            });
            zeile(el, "Vier verschiedene Nächte in einem Bild. Die Regel gilt für Österreich und überall weit nördlich vom Äquator. In Australien ist es umgekehrt.");
          },
        },
        {
          h: "Jeden Tag geht er später auf",
          t: ["Bei Neumond steht der Mond in Richtung Sonne und geht mit ihr auf und unter. Danach läuft er weiter. Darum geht er jeden Tag später auf, im Schnitt um rund 50 Minuten.",
            "Bei Vollmond steht er der Sonne gegenüber. Geht sie unter, geht er auf und leuchtet die ganze Nacht. Der abnehmende Halbmond kommt erst um Mitternacht. Ihn siehst du oft noch am Vormittag, blass am hellen Himmel."],
          g(el) {
            const P = [["Zunehmender Halbmond", 0.25, "geht zu Mittag auf und gegen Mitternacht unter."], ["Vollmond", 0.5, "geht am Abend auf und am Morgen unter."], ["Abnehmender Halbmond", 0.75, "geht um Mitternacht auf und zu Mittag unter."]];
            let p = 1, h = 21;
            const s = bild(el, 340, 200, "Himmel Richtung Süden mit Sonne und Mond", `<g class="zu"></g><rect width="340" height="200" class="fgp"/><g id="n"><rect width="340" height="200" class="fnacht"/>${sterne([[30, 30], [70, 60], [120, 18], [200, 30], [250, 62], [300, 24], [24, 96], [160, 74]])}</g><path class="ld punktiert" d="M34 160A136 122 0 0 1 306 160"/>
              <g id="s"><circle r="17" class="fc rand"/><path class="lc fett" d="M0 -24V-27M0 24V27M-24 0H-27M24 0H27M-17 -17L-19 -19M17 -17L19 -19M-17 17L-19 19M17 17L19 19"/></g><g id="m"><circle id="k" r="17" class="fnacht"/><path id="l" class="fc"/><circle r="17" class="ld"/></g>
              <path class="fb rand" d="M-4 170Q80 158 170 168T344 164V204H-4Z"/>${T(8, 192, "Osten", "klein fett aufb")}${T(170, 192, "Süden", "klein mitte fett aufb")}${T(332, 192, "Westen", "klein ende fett aufb")}`);
            const z = zeile(el), mal = () => {
              const w = ((h - 6) / 12) * Math.PI, wm = w - P[p][1] * TAU, ort = (v) => `translate(${(170 - 136 * Math.cos(v)).toFixed(1)} ${(160 - 122 * Math.sin(v)).toFixed(1)})`, n = Math.min(1, Math.max(0, 0.5 - Math.sin(w) * 4));
              setze($(s, "#n"), { opacity: n.toFixed(2) }); setze($(s, "#k"), { opacity: n.toFixed(2) });
              setze($(s, "#s"), { transform: ort(w), opacity: Math.sin(w) > -0.3 ? 1 : 0 }); setze($(s, "#m"), { transform: `${ort(wm)} rotate(${(-43 * Math.cos(wm)).toFixed(1)})`, opacity: Math.sin(wm) > -0.3 ? 1 : 0 });
              setze($(s, "#l"), { d: mondpfad(P[p][1], 0, 0, 17) });
              z.innerHTML = `<b>${P[p][0]}:</b> ${P[p][2]} ${Math.sin(wm) < -0.05 ? "Jetzt ist er <b>nicht zu sehen</b>." : ""}`;
            };
            wahl(el, ["Nimmt zu", "Voll", "Nimmt ab"], (i) => { p = i; mal(); }, 1);
            regler(el, { name: "Uhrzeit", min: 0, max: 24, schritt: 0.5, wert: 21, text: (w) => `${Math.floor(w)}:${w % 1 ? "30" : "00"}` }, (w) => { h = w; mal(); });
            zeile(el, "Vereinfacht für einen Tag, an dem die Sonne um 6 Uhr auf- und um 18 Uhr untergeht. Im Sommer verschiebt sich alles, auch durch die Sommerzeit.");
          },
        },
      ],
      merk: "Der Mond läuft in einem Monat einmal um die Erde, dabei sehen wir alle Formen. Rechts hell heißt bei uns zunehmend, links hell heißt abnehmend.",
      frage: { f: "Um 7 Uhr früh siehst du am Himmel einen halben Mond. Links ist er hell. Wie schaut er in ein paar Tagen aus?", a: ["Er ist dann beinahe voll", "Er ist dann genau gleich", "Er ist dann eine Sichel"], r: 2, w: "Links hell, wie eine Klammer auf: Er nimmt ab. Also wird er schmaler, bis Neumond ist." },
    },
    {
      titel: "Wann fällt doch ein Schatten?",
      schritte: [
        {
          h: "Hinter deinem Kopf ist es finster",
          t: ["Aus Teil 1 weißt du: Die Sichel kommt nicht vom Schatten der Erde. Aber es gibt ihn. Denk wieder an das Zimmer mit der einen Lampe. Dein Kopf wirft einen Schatten, und der zeigt genau von der Lampe weg.",
            "Auch die Erde wirft so einen Schatten. Er reicht weit ins Weltall hinaus, viel weiter als bis zum Mond. Sehen kannst du ihn aber erst, wenn etwas hineinkommt."],
          g(el) {
            const s = bild(el, 340, 212, "Eine Lampe wandert um einen Kopf, der Schatten zeigt von ihr weg", `<g class="zu"></g><circle cx="130" cy="106" r="76" class="ld punktiert"/><g transform="translate(274 106)">${kugel(18, "b")}</g><path id="w" class="fnacht" opacity=".82"/><g transform="translate(130 106) rotate(-90)">${mensch("p")}</g><g id="l">${lampe(0, 0)}</g>`);
            const z = zeile(el);
            regler(el, { name: "Lampe", min: -180, max: 180, schritt: 5, wert: -50, text: () => "" }, (w) => {
              const x = -Math.cos(rad(w)), y = Math.sin(rad(w)), lx = 130 + 76 * x, ly = 106 + 76 * y, P = (a, b) => `${(130 - a * x - b * y).toFixed(1)} ${(106 - a * y + b * x).toFixed(1)}`;
              setze($(s, "#l"), { transform: `translate(${lx.toFixed(1)} ${ly.toFixed(1)})` }); setze($(s, "#w"), { d: `M${P(0, 18)}L${P(300, 30)}L${P(300, -30)}L${P(0, -18)}Z` });
              setze($(s, "#b"), { transform: `rotate(${((Math.atan2(ly - 106, lx - 274) * 180) / Math.PI - 180).toFixed(1)})` });
              const ab = Math.abs(w) < 90 ? Math.abs(144 * Math.sin(rad(w))) : 999;
              z.innerHTML = ab < 7 ? "Lampe, Kopf und Ball in einer Linie: <b>Der Schatten trifft den Ball.</b>" : ab < 41 ? "Der Schatten streift den Ball schon." : "Der Schatten zeigt <b>von der Lampe weg</b>. Der Ball bekommt nichts ab.";
            });
            zeile(el, "Von oben gesehen. Schieb die Lampe herum, bis der Ball im Schatten liegt.");
          },
        },
        {
          h: "Mondfinsternis: Der Mond taucht in den Schatten",
          t: ["Steht der Ball genau gegenüber der Lampe, fällt dein Schatten darauf. Am Himmel geht das nur bei Vollmond, denn nur dann steht der Mond hinter der Erde. Das ist eine <b>Mondfinsternis</b>.",
            "Ganz schwarz wird er dabei meistens nicht, sondern kupferrot. Die Luft rund um die Erde lenkt ein wenig Licht in den Schatten. Und zwar das rote, das du vom Abendrot kennst."],
          g(el) {
            const X = 288, Y = 92, R = 36;
            const s = bild(el, 340, 190, "Der Mond wandert durch den Erdschatten, rechts sieht man unseren Blick", `<g class="zu"></g><path class="lc dick" d="M4 74H34l-7 -5M34 74l-7 5M4 92H34l-7 -5M34 92l-7 5M4 110H34l-7 -5M34 110l-7 5"/>${T(2, 52, "Sonnenlicht", "klein")}<path class="fnacht" d="M76 67L228 72V112L76 117Z"/>${erde(76, 92, 25)}${T(108, 96, "Schatten", "klein aufnacht")}<path class="ld punktiert" d="M194 30V154"/><g id="m">${kugel(8)}</g><circle id="r" r="8" fill="${KUPFER}" class="rand"/>
              <rect x="240" y="34" width="100" height="116" rx="8" class="fnacht"/><clipPath id="mond-t3b"><circle cx="${X}" cy="${Y}" r="${R}"/></clipPath><circle cx="${X}" cy="${Y}" r="${R}" class="fc"/><circle id="v" cx="${X}" cy="${Y}" r="${R}" fill="${KUPFER}"/>${flecken(X, Y, R)}<g clip-path="url(#mond-t3b)"><circle id="k" cy="${Y}" r="${R * 2.6}" class="fnacht"/></g><circle cx="${X}" cy="${Y}" r="${R}" class="ld"/>${T(X + 2, 170, "Unser Blick", "klein mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Mond", min: -6, max: 6, schritt: 0.2, wert: -2.6, text: (d) => (Math.abs(d) <= 1.6 ? "mitten im Schatten" : d < 0 ? "vorher" : "nachher") }, (d) => {
              const ganz = Math.abs(d) <= 1.61, teil = !ganz && Math.abs(d) < 3.6, t = `translate(194 ${(92 - 8 * d).toFixed(1)})`;
              setze($(s, "#m"), { transform: t }); setze($(s, "#r"), { transform: t, opacity: ganz ? 1 : 0 }); setze($(s, "#v"), { opacity: ganz ? 1 : 0 }); setze($(s, "#k"), { cx: (X + R * d).toFixed(1), opacity: ganz ? 0 : 1 });
              z.innerHTML = ganz ? "Ganz im Schatten: Der Mond schimmert <b>kupferrot</b>." : teil ? `Ein Stück liegt ${d < 0 ? "schon" : "noch"} im Schatten. Diesmal ist es <b>wirklich der Erdschatten</b>.` : `${d < 0 ? "Noch ist es" : "Vorbei. Es ist wieder"} ein ganz normaler <b>Vollmond</b>.`;
            });
            zeile(el, "Links von oben gesehen. Größen und Abstände sind nicht maßstäblich.");
          },
        },
        {
          h: "Sonnenfinsternis: Der Mond wirft den Schatten",
          t: ["Es geht auch umgekehrt. Halte den Ball genau vor die Lampe: Er verdeckt sie, und sein Schatten fällt auf dein Gesicht. Schiebt sich der Mond so vor die Sonne, ist <b>Sonnenfinsternis</b>. Das geht nur bei Neumond.",
            "Der Mond ist viel kleiner als die Erde. Darum trifft sein dunkler Schatten nur einen schmalen Streifen. Nur dort wird es mitten am Tag finster. Rundherum fehlt bloß ein Stück der Sonne."],
          g(el) {
            const s = bild(el, 340, 224, "Der Mond wandert zwischen Sonne und Erde durch, unten sieht man die Sonne von der Erde aus", `<g class="zu"></g><circle cx="20" cy="62" r="36" class="fc rand"/><path id="w" class="fnacht"/>${erde(264, 62, 34)}<g id="m">${kugel(14)}</g><circle cx="230" cy="62" r="5" class="fa rand voll"/><path class="ld punktiert" d="M150 6V122"/>
              <rect x="0" y="140" width="340" height="84" rx="8" class="fd"/><rect id="n" x="0" y="140" width="340" height="84" rx="8" class="fnacht"/><circle id="h" cx="170" cy="182" r="40" class="fc zart"/><circle cx="170" cy="182" r="30" class="fc rand"/><circle id="v" cy="182" r="32.5" class="fnacht"/>`);
            const z = zeile(el);
            regler(el, { name: "Mond", min: -40, max: 40, schritt: 1, wert: -15, text: (m) => (Math.abs(m) < 2 ? "genau davor" : m < 0 ? "vorher" : "nachher") }, (m) => {
              const voll = Math.abs(m) < 2, nah = Math.abs(m) < 30;
              setze($(s, "#m"), { transform: `translate(150 ${62 + m})` }); setze($(s, "#w"), { d: `M150 ${48 + m}L234 ${(62 + m * 1.64).toFixed(1)}L150 ${76 + m}Z` });
              setze($(s, "#v"), { cx: (170 - 2.1 * m).toFixed(1), opacity: nah ? 1 : 0 }); setze($(s, "#n"), { opacity: voll ? 1 : 0 }); setze($(s, "#h"), { opacity: voll ? 0.6 : 0 });
              z.innerHTML = voll ? "Der Schatten trifft den Punkt auf der Erde. Dort ist es jetzt <b>finster</b>." : nah ? "Der Mond verdeckt <b>ein Stück</b> der Sonne." : "Der Mond steht neben der Sonne. Die Sonne ist <b>ganz zu sehen</b>.";
            });
            zeile(el, "Oben von oben gesehen, unten der Blick vom markierten Punkt aus. Nicht maßstäblich.");
          },
        },
        {
          h: "Meistens geht der Schatten daneben",
          t: ["Vollmond ist jeden Monat. Warum also nicht auch jeden Monat Mondfinsternis? Halte den Ball gegenüber der Lampe ein Stück höher als deinen Kopf. Schon fällt dein Schatten darunter durch.",
            "Auch der Mond läuft nicht genau auf gleicher Höhe, seine Bahn ist um rund 5 Grad gekippt. Das klingt nach wenig. Aber der Erdschatten ist dort draußen schmal, und der Mond zieht meistens drüber oder drunter vorbei."],
          g(el) {
            const s = bild(el, 340, 236, "Seitenansicht mit Erdschatten und Mond, darunter der Blick zum Himmel", `<g class="zu"></g><circle cx="-18" cy="80" r="62" class="fc rand"/>${T(3, 84, "Sonne", "klein aufc")}<path class="fnacht" d="M140 56L340 70V90L140 104Z"/>${erde(140, 80, 24)}${T(178, 84, "Erdschatten", "klein aufnacht")}<path class="ld punktiert" d="M300 8V152"/><g id="m">${kugel(7)}</g><circle id="r" r="7" fill="${KUPFER}" class="rand"/>
              <rect y="164" width="340" height="72" rx="8" class="fnacht"/>${sterne([[24, 178], [90, 222], [110, 180], [236, 220], [286, 180], [318, 208]])}<clipPath id="mond-t3d"><circle cx="170" cy="200" r="29"/></clipPath><circle cx="170" cy="200" r="29" class="fc"/><circle id="v" cx="170" cy="200" r="29" fill="${KUPFER}"/>${flecken(170, 200, 29)}<g clip-path="url(#mond-t3d)"><circle id="k" cx="170" r="62" class="fnacht"/></g><circle cx="170" cy="200" r="29" class="ld"/>`);
            const z = zeile(el);
            regler(el, { name: "Höhe des Mondes", min: -5, max: 5, schritt: 0.5, wert: 3.5, text: (w) => (w === 0 ? "genau gleich" : w > 0 ? "höher" : "tiefer") }, (w) => {
              const ganz = w === 0, teil = !ganz && Math.abs(w) <= 1, t = `translate(300 ${80 - w * 14})`;
              setze($(s, "#m"), { transform: t }); setze($(s, "#r"), { transform: t, opacity: ganz ? 1 : 0 }); setze($(s, "#v"), { opacity: ganz ? 1 : 0 }); setze($(s, "#k"), { opacity: teil ? 1 : 0, cy: 200 + Math.sign(w) * (25 + 50 * Math.abs(w)) });
              z.innerHTML = ganz ? "Auf gleicher Höhe: <b>Mondfinsternis</b>." : teil ? "Knapp: Der Schatten erwischt nur <b>ein Stück</b>." : `Der Mond zieht <b>${w > 0 ? "drüber" : "drunter"}</b> vorbei. Ein ganz normaler Vollmond.`;
            });
            zeile(el, "Von der Seite gesehen, unten der Blick zum Himmel. Nicht maßstäblich.");
          },
        },
        {
          h: "Ungefähr zweimal im Jahr passt es",
          t: ["Eine Hälfte der gekippten Mondbahn liegt höher, die andere tiefer. Dazwischen liegen zwei Stellen auf gleicher Höhe wie die Erde. Die Erde läuft um die Sonne, ihr Schatten dreht sich mit. Etwa alle sechs Monate zeigt er auf so eine Stelle.",
            "Dann kann es bei Vollmond eine Mondfinsternis geben und bei Neumond eine Sonnenfinsternis. Beispiel 2. August 2027: In Österreich verdeckt der Mond am Vormittag rund die Hälfte der Sonne. Hinschauen nur mit Finsternisbrille!"],
          g(el) {
            const X = 170, Y = 122, B = 76, r = 28;
            const s = bild(el, 340, 244, "Die Erde läuft um die Sonne, um sie herum die gekippte Mondbahn", `<circle cx="${X}" cy="${Y}" r="${B}" class="ld punktiert"/><circle cx="${X}" cy="${Y}" r="24" class="fc rand"/>${T(X, Y + 4, "Sonne", "klein mitte aufc")}<g id="e"><path id="w" class="fnacht"/><path class="la fett" d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0"/><path class="lb fett" d="M${-r} 0A${r} ${r} 0 0 0 ${r} 0"/><circle cx="${-r}" r="6" class="fp rand voll"/><circle cx="${r}" r="6" class="fp rand voll"/><circle r="10" class="fb rand"/></g><path class="la fett" d="M6 16H24"/>${T(30, 20, "Bahn höher", "klein")}<path class="lb fett" d="M6 34H24"/>${T(30, 38, "Bahn tiefer", "klein")}<circle cx="15" cy="53" r="6" class="fp rand voll"/>${T(30, 57, "gleich hoch", "klein")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 12, schritt: 0.5, wert: 1.5, text: (m) => `${Math.floor(m)}${m % 1 ? "½" : ""} ${m === 1 ? "Monat" : "Monate"}`.replace(/^0½/, "½") }, (m) => {
              const f = 60 + 30 * m, c = Math.cos(rad(f)), q = -Math.sin(rad(f)), P = (a, b) => `${(a * c - b * q).toFixed(1)} ${(a * q + b * c).toFixed(1)}`;
              setze($(s, "#e"), { transform: `translate(${(X + B * c).toFixed(1)} ${(Y + B * q).toFixed(1)})` }); setze($(s, "#w"), { d: `M${P(0, 9)}L${P(42, 5)}L${P(42, -5)}L${P(0, -9)}Z` });
              z.innerHTML = Math.abs(q) < 0.3 ? "Der Schatten zeigt auf eine Stelle <b>auf gleicher Höhe</b>: Finsternis möglich." : `Der Schatten zeigt dorthin, wo der Mond <b>${q < 0 ? "höher" : "tiefer"}</b> läuft. Er geht daneben.`;
            });
            zeile(el, "Von oben gesehen, stark vereinfacht. Die gekippte Bahn dreht sich selbst langsam, darum verschieben sich die Termine von Jahr zu Jahr.");
          },
        },
      ],
      paare: [["Neumond", "Die helle Hälfte schaut von uns weg"], ["Vollmond", "Wir sehen die ganze helle Hälfte"], ["Mondfinsternis", "Der Mond steht im Schatten der Erde"], ["Sonnenfinsternis", "Der Schatten vom Mond fällt auf die Erde"]],
      merk: "Bei der Mondfinsternis steht der Mond im Schatten der Erde. Bei der Sonnenfinsternis fällt sein Schatten auf uns. Meist geht der Schatten daneben, weil die Mondbahn gekippt ist.",
      frage: { f: "Jemand erzählt: „Gestern war Halbmond, und heute Nacht ist eine Mondfinsternis.“ Kann das stimmen?", a: ["Nein, dafür braucht es Vollmond", "Ja, wenn die Erde im Weg steht", "Nein, dafür braucht es Neumond"], r: 0, w: "Nur bei Vollmond steht der Mond dort, wo der Schatten der Erde hinfällt. Vom Halbmond bis dorthin dauert es noch mindestens rund eine Woche." },
    },
  ],
  quellen: [
    ["NASA: Top Moon Questions", "https://science.nasa.gov/moon/top-moon-questions/"],
    ["NASA: Moon Phases", "https://science.nasa.gov/moon/moon-phases"],
    ["NASA: Moon in Motion", "https://moon.nasa.gov/moon-in-motion/overview"],
    ["VOL.AT: Sonnenfinsternis am 2. August 2027", "https://www.vol.at/sonnenfinsternis-des-jahrzehnts-in-oesterreich-nur-partiell/11705753"],
    ["Umlaufzeiten, Auf- und Untergänge, Bedeckung am 2. August 2027 (46 bis 55 Prozent der Fläche): nachgerechnet", ""],
  ],
};
