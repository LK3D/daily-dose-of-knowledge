import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, wuerfel, pfeil, T } from "../grafik.js";

export const karte = {
  id: "stahl", kat: "gemacht", titel: "Wie wird Stahl gemacht?", kurz: "Stahl",
  deckel: `<g transform="translate(4 20) scale(.9) rotate(32 92 70)"><path class="fd rand" d="M34 34H150L136 118Q92 132 48 118Z"/><path class="fb rand" d="M28 26H156V44H28Z"/><path class="lt dick" d="M46 74H138M48 92H136"/></g><path class="fc rand" d="M132 74C150 76 155 92 155 110V152H139V114C139 102 134 94 126 92Z"/><path class="fl" d="M96 140H194V188H96Z"/><path class="fc rand" d="M108 140H182V166H108Z"/>${[[120, 122], [172, 124], [184, 104], [166, 94], [112, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="fa rand"/>`).join("")}`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const ROST = "#A8562B"; // echte Farbe von Rost und Erz
const zu = (e, x, y, mehr = "") => { e.style.transform = `translate(${x}px,${y}px)${mehr}`; };
const weich = (s = 0.35) => `style="transition:transform ${s}s ease-in-out"`;
// Teilchen: Eisen groß, Sauerstoff klein, Kohlenstoff dunkel, Wasserstoff winzig
const ART = { fe: ["fa", 11, "Eisen"], o: ["fb", 6.5, "Sauerstoff"], c: ["fl", 8, "Kohlenstoff"], h: ["fp", 4.5, "Wasserstoff"] };
const punkt = (k, x, y) => `<circle cx="${x}" cy="${y}" r="${ART[k][1]}" class="${ART[k][0]} rand voll"/>`;
const legende = (x, y, wer) => wer.map((k, i) => `${punkt(k, x, y + i * 21)}${T(x + 16, y + 4 + i * 21, ART[k][2], "klein")}`).join("");
// Vier Eisen und sechs Sauerstoff, also zweimal Fe2O3. Je Schritt gehen zwei Sauerstoff weg.
const FEST = [[-17.5, -17.5], [17.5, -17.5], [-17.5, 17.5], [17.5, 17.5]];
const OX = [[35, -17.5], [17.5, 0], [0, -17.5], [0, 17.5], [-17.5, 0], [-35, 17.5]];
const schar = (k, n) => `<g class="${k}">${Array.from({ length: n }, () => `<g ${weich()}>${punkt(k, 0, 0)}</g>`).join("")}</g>`;
const teilchen = (mit = "c") => schar("fe", 4) + schar("o", 6) + (mit === "h" ? schar("h", 12) : mit === "c" ? schar("c", 3) : "");
// n = wie viele Paare schon weg sind, warte(j) und weg(j) = wo der Partner steht, bevor und nachdem er abgeklatscht hat
const ordne = (s, n, warte, weg, sicht = 1) => {
  $$(s, ".fe > g").forEach((g, i) => { const k = n === 3 ? 0.66 : 1; zu(g, FEST[i][0] * k, FEST[i][1] * k); });
  const h = $(s, ".h"), d = h ? 20 : 13;
  $$(s, ".o > g").forEach((g, i) => { const p = Math.floor(i / 2), ab = p < n, w = weg(p); zu(g, ...(ab ? [w[0] + (i % 2 ? d : -d), w[1]] : OX[i])); setze(g, { opacity: ab ? sicht : 1 }); });
  $$(s, ".c > g").forEach((g, j) => { zu(g, ...(j < n ? weg(j) : warte(j))); setze(g, { opacity: j < n ? sicht : 1 }); });
  $$(s, ".h > g").forEach((g, i) => { const p = Math.floor(i / 4), q = Math.floor(i / 2) % 2, v = i % 2 ? 1 : -1, w = p < n ? weg(p) : warte(p); zu(g, ...(p < n ? [w[0] + (q ? d : -d) + v * 7, w[1] + 7] : [w[0] + q * 24 + v * 4.5, w[1]])); });
};
const zappeln = (s, t, a) => $$(s, ".fe circle, .o circle, .c circle").forEach((q, j) => setze(q, { cx: (a * Math.sin(t * 9 + j * 2.1)).toFixed(1), cy: (a * Math.cos(t * 8 + j * 1.7)).toFixed(1) }));
const lupe = (x, y, r, innen) => `<g transform="translate(${x} ${y})"><circle r="${r}" class="fgp rand"/>${innen}<circle r="${r}" fill="none" class="lt dick"/></g>`;
const stein = (x, y, g = 1, w = 0) => `<path fill="${ROST}" class="rand" transform="translate(${x} ${y}) rotate(${w}) scale(${g})" d="M-30 12L-24 -14L-4 -24L20 -16L31 6L18 22L-16 23Z"/>`;
const kohle = (x, y, g = 1, w = 0) => `<path class="fl rand" transform="translate(${x} ${y}) rotate(${w}) scale(${g})" d="M-11 4L-7 -9L6 -11L12 2L5 10L-6 11Z"/>`;
// Abklatschen im Großen: einmal mit Kohlenstoff (Teil 1), einmal zum Vergleich mit Wasserstoff (Teil 3)
const tanzbild = (el, titel, mit) => bild(el, 340, 190, titel, `${T(6, 29, mit === "h" ? "Dampf" : "Gas", "klein")}<path class="ld" d="M6 52H334"/><g id="t" transform="translate(84 122)">${teilchen(mit)}</g>${legende(246, 100, ["fe", "o", mit])}`);
const tanze = (s, n) => ordne($(s, "#t"), n, (j) => [$(s, ".h") ? 94 : 104, -36 + j * 34], (j) => [($(s, ".h") ? 8 : -8) + j * 82, -98]);

// Ein Stück Eisen von innen: Reihen von Teilchen, dazwischen Kohlenstoff
const PLATZ = (() => { const r = wuerfel(11), p = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) p.push([x, y, r()]); return p.sort((a, b) => a[2] - b[2]); })();
const gitter = (n, schub = 0, riss = 0) => {
  const S = 26, ab = (x) => (riss && x > 2 ? 24 : 0), y0 = (x) => (riss && x > 2 ? 6 : 0);
  return `${[0, 1, 2, 3].map((y) => [0, 1, 2, 3, 4, 5].map((x) => punkt("fe", x * S + (3 - y) * schub + ab(x), y * S + y0(x))).join("")).join("")}${PLATZ.slice(0, n).map(([x, y]) => `<circle cx="${(x + 0.5) * S + (2.5 - y) * schub + (x > 2 ? ab(x) : 0)}" cy="${(y + 0.5) * S + (x > 2 ? y0(x) : 0)}" r="6" class="fl voll"/>`).join("")}`;
};

export default {
  einstieg: "Das Eisen in Autos, Brücken und Löffeln war einmal Stein. Wie kommt es da heraus? Wir fangen bei etwas an, das du kennst: beim Rost.",
  schaetz: { f: "Ein Verfahren ist nach Linz und Donawitz benannt. Wie viel Prozent des Stahls weltweit werden so gemacht?", min: 0, max: 100, schritt: 1, r: 69, e: "%", w: "Im Jahr 2025 waren es gut 69 Prozent. Was man in Linz anders gemacht hat, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Wie holt man Eisen aus Stein?",
      schritte: [
        {
          h: "Rost ist Eisen mit Sauerstoff",
          t: ["Lass einen Eisennagel im Regen liegen. Nach ein paar Wochen ist er braun und bröselig. Was ist passiert? In der Luft ist <b>Sauerstoff</b>, das Gas, das wir zum Atmen brauchen.",
            "Ist es feucht, hängt sich der Sauerstoff an das Eisen und lässt nicht mehr los. Die zwei zusammen sind kein Metall mehr. Sie sind Rost."],
          g(el) {
            const s = bild(el, 340, 160, "Ein Nagel rostet, in der Lupe hängt sich Sauerstoff ans Eisen", `<g id="r" class="lb dick">${[[30, 20], [62, 34], [98, 16], [130, 32], [158, 18]].map(([x, y]) => `<path class="lb dick" d="M${x} ${y}l-4 12"/>`).join("")}</g>
              <path class="fd rand" d="M14 76H24V90H146L168 98L146 106H24V120H14Z"/><g id="f">${[[40, 98, 9], [88, 94, 8], [124, 101, 8], [64, 102, 10], [106, 99, 11], [20, 98, 9], [146, 98, 9], [78, 99, 12]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.35}" ry="${Math.min(7.5, r * 0.8)}" fill="${ROST}"/>`).join("")}</g><path class="lt" d="M14 76H24V90H146L168 98L146 106H24V120H14Z"/><path class="lt" d="M140 92L206 62"/>${lupe(262, 64, 58, teilchen(""))}${legende(206, 148, ["fe"])}${punkt("o", 268, 148)}${T(280, 152, "Sauerstoff", "klein")}`);
            const z = zeile(el), frei = [[36, -36], [16, -46], [-8, -42], [-30, -36], [-46, -14], [-46, 10]];
            regler(el, { name: "Wochen im Regen", min: 0, max: 8, wert: 0 }, (w) => {
              const n = Math.min(6, w), k = 0.64 + 0.36 * Math.min(1, w / 2);
              $$(s, "#f ellipse").forEach((e, i) => setze(e, { opacity: i < w ? 1 : 0 }));
              $$(s, ".fe > g").forEach((g, i) => zu(g, FEST[i][0] * k, FEST[i][1] * k + 4));
              $$(s, ".o > g").forEach((g, i) => zu(g, ...(i < n ? [OX[i][0] * k, OX[i][1] * k + 4] : frei[i])));
              z.innerHTML = w === 0 ? "Blankes Eisen. Der <b>Sauerstoff</b> ist schon da, hängt aber noch nicht dran." : w < 6 ? "Der Sauerstoff <b>setzt sich fest</b>. Der Nagel wird fleckig." : "Jetzt hält sich alles aneinander fest. Das ist <b>Rost</b>.";
            });
            zeile(el, "Vereinfacht. Zum Rosten braucht es auch Wasser, und etwas davon bleibt im Rost.");
          },
        },
        {
          h: "Eisenerz ist so etwas wie Rost",
          t: ["Blankes Eisen findet man im Boden kaum. Man findet Steine, in denen das Eisen schon lange am Sauerstoff hängt. So ein Stein heißt <b>Eisenerz</b>. Oft ist er rostbraun.",
            "Kann man ihn nicht einfach zerschlagen? Leider nein. Auch im kleinsten Körnchen halten die zwei einander fest. Selbst Schmelzen trennt sie nicht. Wer Eisen will, muss den Sauerstoff loswerden."],
          g(el) {
            const s = bild(el, 340, 168, "Ein Stück Eisenerz wird zerkleinert, in der Lupe bleibt alles verbunden", `<path class="ld dick" d="M6 128H186"/><g id="e"></g><path id="l" class="lt"/>${lupe(262, 64, 58, teilchen(""))}${punkt("fe", 206, 148)}${T(222, 152, "Eisen", "klein")}${punkt("o", 268, 148)}${T(280, 152, "Sauerstoff", "klein")}`);
            const z = zeile(el), r = wuerfel(5), korn = Array.from({ length: 110 }, () => { const x = (r() + r() - 1) * 74; return [96 + x, 126 - r() * 34 * (1 - Math.abs(x) / 78), 0.12 + r() * 0.06, r() * 360]; });
            const st = [[[96, 92, 1.55, 0]], [[52, 108, 0.85, 20], [104, 104, 0.95, -30], [150, 112, 0.66, 60]], [[34, 117, 0.45, 0], [66, 116, 0.5, 40], [100, 115, 0.52, 80], [134, 117, 0.45, 20], [163, 119, 0.36, 90], [50, 99, 0.42, 130], [84, 96, 0.44, 200], [118, 98, 0.42, 10], [100, 80, 0.36, 70]], korn];
            ordne(s, 0, () => [0, 0], () => [0, 0]);
            regler(el, { name: "Zerkleinern", min: 0, max: 3, wert: 0, text: (w) => ["ganz", "zerschlagen", "gebrochen", "gemahlen"][w] }, (w) => {
              $(s, "#e").innerHTML = `<g class="${w === 3 ? "duenn" : ""}">${st[w].map((q) => stein(...q)).join("")}</g>`; setze($(s, "#l"), { d: `M${[118, 116, 110, 104][w]} ${[86, 100, 82, 104][w]}L206 64` });
              z.innerHTML = w === 0 ? "Ein Stein. Innen hängt <b>Eisen an Sauerstoff</b>." : w < 3 ? "Kleinere Steine, aber in der Lupe ist <b>alles wie vorher</b>." : "Sogar im Staub halten sie <b>noch immer zusammen</b>.";
            });
          },
        },
        {
          h: "Kohlenstoff klatscht ab",
          t: ["Stell dir einen Ball vor. Eisen und Sauerstoff tanzen eng umschlungen. Da kommt ein Dritter und klatscht ab: Er nimmt den Sauerstoff mit, und das Eisen steht allein da.",
            "Dieser Dritte ist <b>Kohlenstoff</b>. Aus ihm besteht Kohle zum größten Teil. Ist es heiß genug, zieht er stärker am Sauerstoff als das Eisen. Zusammen werden die zwei ein Gas und fliegen davon. Übrig bleibt Eisen."],
          g(el) {
            const s = tanzbild(el, "Kohlenstoff holt den Sauerstoff vom Eisen weg", "c"), z = zeile(el);
            regler(el, { name: "Abklatschen", min: 0, max: 3, wert: 0, text: (w) => `${w}-mal` }, (w) => { tanze(s, w); z.innerHTML = ["Eisen und Sauerstoff tanzen zusammen. Der <b>Kohlenstoff</b> wartet.", "Der erste Kohlenstoff zieht ab und nimmt <b>zwei Sauerstoff</b> mit.", "Der zweite auch. Am Eisen hängt nur noch wenig.", "Aller Sauerstoff ist weg. Unten bleibt <b>blankes Eisen</b>."][w]; });
            zeile(el, "Vereinfacht. Ein Kohlenstoff nimmt hier gleich zwei Sauerstoff mit, das ist das Gas CO2.");
          },
        },
        {
          h: "Abgeklatscht wird erst in der Hitze",
          t: ["Warum wird dann nicht jeder Stein neben einem Stück Kohle zu Eisen? Weil im Kalten alle Teilchen fest auf ihrem Platz sitzen. Niemand kann abklatschen.",
            "Hitze bedeutet: Die Teilchen zappeln. Je heißer, desto wilder. Erst dann kommen sie voneinander los. Praktisch ist, dass die Kohle selbst brennt. Sie macht also zwei Arbeiten: Sie heizt, und sie holt den Sauerstoff."],
          g(el) {
            const s = bild(el, 340, 194, "Erz und Kohle im Feuer, in der Lupe zappeln die Teilchen", `<g id="f"></g><g id="h">${stein(56, 116, 0.8)}${stein(108, 118, 0.75, 60)}${kohle(82, 120, 1.3)}${kohle(32, 128, 1, 30)}${kohle(132, 126, 1.1, 70)}${stein(82, 92, 0.62, 150)}${kohle(60, 92, 0.9)}${kohle(105, 92, 0.9, 50)}</g><g id="p"><path class="fc rand" d="M22 138Q20 120 50 122Q82 112 114 122Q146 120 142 138Z"/></g><path class="fd rand" d="M12 138H152L140 164H24Z"/><path class="lt" d="M116 108L190 84"/>${lupe(262, 72, 66, `<g id="t" transform="translate(-12 4)">${teilchen("c")}</g>`)}${punkt("fe", 180, 160)}${T(195, 164, "Eisen", "klein")}${punkt("o", 244, 160)}${T(255, 164, "Sauerstoff", "klein")}${punkt("c", 180, 183)}${T(195, 187, "Kohlenstoff", "klein")}`);
            const z = zeile(el); let w = 0;
            const flamme = (t) => { const k = w / 10; $(s, "#f").innerHTML = w < 2 ? "" : [[46, 0], [82, 1], [118, 2]].map(([x, i]) => { const h = k * (74 + (i === 1 ? 22 : 0) + 6 * Math.sin(t * 7 + i * 2)); return `<path class="fa" d="M${x - 24} 132Q${x - 20} ${132 - h * 0.5} ${x + 3 * Math.sin(t * 5 + i)} ${128 - h}Q${x + 22} ${132 - h * 0.5} ${x + 24} 132Z"/>`; }).join(""); };
            lauf(el, (t) => { zappeln(s, t, w < 2 ? 0 : w * 0.32); flamme(t); });
            regler(el, { name: "Hitze", min: 0, max: 10, wert: 0, text: (x) => (x < 2 ? "kalt" : x < 6 ? "heiß" : x < 9 ? "glühend" : "weiß glühend") }, (x) => {
              w = x; flamme(0); const n = x < 7 ? 0 : x < 8 ? 1 : x < 10 ? 2 : 3;
              ordne($(s, "#t"), n, (j) => [56, -30 + j * 25], (j) => [-24 + j * 30, -100], 0);
              setze($(s, "#h"), { opacity: n === 3 ? 0 : 1 }); setze($(s, "#p"), { opacity: n === 3 ? 1 : 0 });
              z.innerHTML = x < 2 ? "Kalt. Alle sitzen fest, <b>nichts passiert</b>." : x < 7 ? "Die Teilchen <b>zappeln</b>, halten aber noch zusammen." : n < 3 ? "Jetzt wird <b>abgeklatscht</b>. Der Sauerstoff zieht als Gas ab." : "Fertig: <b>flüssiges Eisen</b>, ganz ohne Sauerstoff.";
            });
            zeile(el, "Schematisch.");
          },
        },
        {
          h: "Der Hochofen macht das im Großen",
          t: ["Im Stahlwerk steht dafür ein Turm, der <b>Hochofen</b>. Von oben kommen abwechselnd Erz und Koks hinein. <b>Koks</b> ist vorbehandelte Kohle, fast reiner Kohlenstoff. Von unten bläst man heiße Luft dazu, damit er kräftig brennt.",
            "Jeder Brocken rutscht langsam tiefer. Dabei wird er heißer und verliert seinen Sauerstoff. Unten sammelt sich flüssiges Eisen und rinnt heraus."],
          g(el) {
            const s = bild(el, 340, 236, "Schnitt durch einen Hochofen, ein Brocken Erz wandert nach unten", `<clipPath id="stahl-ofen"><path d="M70 22H122L146 142L130 170V216H62V170L46 142Z"/></clipPath>
              <path class="fd rand" d="M64 14H128L154 142L138 172V224H54V172L38 142Z"/><g clip-path="url(#stahl-ofen)"><rect x="30" y="20" width="132" height="200" class="fc"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="30" y="${22 + i * 17}" width="132" height="17" ${i % 2 || i > 6 ? 'class="fl"' : `fill="${ROST}"`}/>`).join("")}</g>
              ${pfeil(4, 160, 42, 160)}${pfeil(188, 160, 150, 160)}${T(4, 146, "Luft", "klein")}<path class="lc sehrfett" d="M56 210H26V222"/><path class="fl" d="M8 220H44L40 236H12Z"/>${T(4, 30, "Erz", "klein")}${T(4, 48, "Koks", "klein")}<path class="lt" d="M28 26L66 30M36 44H62"/>
              <path id="l" class="lt"/><g id="b" ${weich(0.3)}></g>${lupe(262, 78, 64, `<g id="t">${teilchen("")}</g>`)}${legende(220, 166, ["fe", "o"])}`);
            const z = zeile(el);
            regler(el, { name: "Weg nach unten", min: 0, max: 10, wert: 0, text: (w) => (w < 4 ? "oben" : w < 8 ? "Mitte" : w < 10 ? "unten" : "draußen") }, (w) => {
              const n = w < 4 ? 0 : w < 6 ? 1 : w < 7 ? 2 : 3, x = w === 10 ? 26 : 96, y = w === 10 ? 214 : 32 + w * 19;
              ordne($(s, "#t"), n, () => [0, 0], () => [0, -110], 0);
              $(s, "#b").innerHTML = `<circle r="17" class="fp rand"/>${w < 8 ? stein(0, 0, 0.42, w * 25) : `<path class="fc rand voll" d="M0 -11Q9 1 8 5A8 8 0 0 1 -8 5Q-9 1 0 -11Z"/>`}`;
              zu($(s, "#b"), x, y); setze($(s, "#l"), { d: w === 10 ? "" : `M113 ${y}L${200} ${Math.min(118, Math.max(50, y))}` });
              z.innerHTML = w < 4 ? "Oben wird der Brocken erst <b>warm</b>. Der Sauerstoff hängt noch fest." : w < 7 ? "Hier wird <b>abgeklatscht</b>. Der Sauerstoff zieht nach oben ab." : w < 8 ? "Der Sauerstoff ist weg. Es ist <b>Eisen</b>, aber noch fest." : w < 10 ? "Unten ist es am heißesten. Das Eisen wird <b>flüssig</b>." : "<b>Flüssiges Eisen</b> rinnt in die Pfanne.";
            });
            zeile(el, "Vereinfacht. Den Sauerstoff holt meist ein Gas aus dem Koks. Übriges Gestein schmilzt auch und fehlt hier im Bild.");
          },
        },
      ],
      merk: "Eisenerz ist Eisen, das an Sauerstoff hängt. In großer Hitze nimmt der Kohlenstoff aus der Kohle den Sauerstoff mit, und das Eisen bleibt übrig.",
      frage: { f: "Ein Ofen ist heiß genug, aber es liegt nur Erz drin und kein Koks. Was kommt heraus?", a: ["Flüssiges Eisen, denn die Hitze reicht", "Kein Eisen, der Sauerstoff bleibt dran", "Ein fester Block aus blankem Eisen"], r: 1, w: "Hitze allein genügt nicht. Ohne Kohlenstoff ist niemand da, der den Sauerstoff mitnimmt." },
    },
    {
      titel: "Warum reicht Eisen nicht?",
      schritte: [
        {
          h: "Das Eisen aus dem Hochofen bricht",
          t: ["Aus dem Hochofen von Teil 1 rinnt flüssiges Eisen. Kühlt es ab, ist es hart. Trotzdem kann man daraus kein Auto bauen. Haust du drauf, zerspringt es wie ein Häferl. Man sagt dazu <b>spröde</b>.",
            "Schuld ist der Kohlenstoff. Im Ofen lag das Eisen mitten im Koks und hat etwas davon aufgenommen, rund vier Kilo auf hundert Kilo Eisen. Metall mit so viel Kohlenstoff heißt <b>Roheisen</b>."],
          g(el) {
            const s = bild(el, 340, 168, "Hammer schlägt auf einen Metallstab", `<path class="fl" d="M76 122L92 154H60ZM264 122L280 154H248Z"/><path class="ld dick" d="M30 156H310"/><g id="b"></g><g id="h" ${weich(0.22)}><path class="la sehrfett" d="M10 -22L84 -36"/><path class="fl" d="M-20 -44H16V0H-20Z"/></g>`);
            const z = zeile(el); let art = 0, hin = 0, kn;
            const mal = () => {
              const y = 104, weg = hin && !art;
              $(s, "#b").innerHTML = weg ? `<path class="fd rand" d="M56 ${y}H156L164 ${y + 5}L154 ${y + 11}L160 ${y + 18}H56Z" transform="rotate(14 74 ${y + 18})"/><path class="fd rand" d="M284 ${y}H174L182 ${y + 6}L172 ${y + 12}L178 ${y + 18}H284Z" transform="rotate(-14 266 ${y + 18})"/>${[[150, 66], [190, 62], [206, 84], [130, 84]].map(([a, b]) => `<path class="fd rand" d="M${a} ${b}l8 -5 5 8 -8 5Z"/>`).join("")}` : `<path class="fd rand" d="M56 ${y}Q170 ${y + hin * 60} 284 ${y}V${y + 18}Q170 ${y + 18 + hin * 60} 56 ${y + 18}Z"/>`;
              zu($(s, "#h"), 172, hin ? y + (art ? 30 : 24) : 54, hin ? "" : " rotate(14deg)");
              z.innerHTML = !hin ? `Ein Stab aus <b>${art ? "Stahl" : "Roheisen"}</b>. Was passiert beim Draufhauen?` : art ? "Stahl <b>biegt sich</b>, bleibt aber ganz." : "Roheisen <b>zerbricht</b>.";
              if (kn) kn.textContent = hin ? "Neuer Stab" : "Draufhauen";
            };
            wahl(el, ["Roheisen", "Stahl"], (i) => { art = i; hin = 0; mal(); });
            kn = knopf(el, "Draufhauen", () => { hin = hin ? 0 : 1; mal(); });
          },
        },
        {
          h: "Eisen biegt sich, weil Reihen rutschen",
          t: ["Nimm einen Stapel Spielkarten und schieb oben seitlich an. Die Karten rutschen übereinander. Der Stapel wird schief, aber er fällt nicht auseinander.",
            "In reinem Eisen ist es ähnlich. Seine Teilchen liegen in ordentlichen Reihen, wie Karten in einem Stapel. Drückst du fest genug, rutscht eine Reihe über die andere. Deshalb gibt das Metall nach und verbiegt sich, statt zu brechen."],
          g(el) {
            const s = bild(el, 340, 142, "Kartenstapel und Eisenteilchen werden schräg geschoben", `<path class="ld dick" d="M6 112H334"/><g id="k"></g><g id="e"></g><path id="p" class="la fett"/>${T(70, 134, "Kartenstapel", "klein mitte")}${T(252, 134, "Eisen von innen", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Schieben", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "gar nicht" : w < 5 ? "leicht" : "fest") }, (w) => {
              $(s, "#k").innerHTML = Array.from({ length: 8 }, (_, i) => `<rect x="${14 + (7 - i) * w * 0.8}" y="${24 + i * 11}" width="76" height="9" rx="2" class="fp rand"/>`).join("");
              $(s, "#e").innerHTML = [0, 1, 2, 3].map((y) => [0, 1, 2, 3].map((x) => punkt("fe", 186 + x * 22 + (3 - y) * w * 2.2, 34 + y * 22)).join("")).join("");
              setze($(s, "#p"), { d: `M${14 + w * 5.6} 12H${46 + w * 5.6}m-8 -7l8 7l-8 7M${178 + w * 6.6} 12H${210 + w * 6.6}m-8 -7l8 7l-8 7`, opacity: w ? 1 : 0.3 });
              z.innerHTML = w === 0 ? "Links Karten, rechts Eisenteilchen. Beides liegt in <b>Reihen</b>." : w < 10 ? "Jede Reihe <b>rutscht</b> ein Stück über die untere." : "Alles ist schief, aber <b>nichts ist gerissen</b>.";
            });
            zeile(el, "Vereinfacht. Im echten Eisen rutschen Reihen nur an einzelnen Stellen, aber davon gibt es sehr viele.");
          },
        },
        {
          h: "Kohlenstoff klebt die Reihen fest",
          t: ["Jetzt gib zwischen die Karten ein paar Tupfer Kleber. Der Stapel wird steifer, lässt sich aber noch ein wenig verschieben. So wirkt Kohlenstoff: Er steckt zwischen den Eisenteilchen und bremst das Rutschen.",
            "Ein bisschen davon macht das Eisen also fester. Das ist gut. Bei sehr viel kann nichts mehr nachgeben. Drückst du dann, bleibt nur ein Ausweg: Es reißt. Genau das ist spröde."],
          g(el) {
            const s = bild(el, 340, 150, "Eisenreihen mit Kohlenstoff dazwischen werden verschoben", `<g id="e"></g><path class="la fett" d="M62 14H104m-8 -7l8 7l-8 7M222 138H180m8 -7l-8 7l8 7"/><path id="r" class="lt dick" d="M143 20L149 44L140 64L150 88L142 122"/>${legende(258, 118, ["c"])}`);
            const z = zeile(el), N = [0, 1, 2, 3, 5, 7, 11, 13, 15], V = [22, 17, 13, 9, 6, 3, 0, 0, 0];
            regler(el, { name: "Kohlenstoff", min: 0, max: 8, wert: 0, text: (w) => (w === 0 ? "keiner" : w < 4 ? "wenig" : w < 6 ? "mehr" : "viel zu viel") }, (w) => {
              const riss = w > 5; $(s, "#e").innerHTML = `<g transform="translate(${riss ? 64 : 62} 34)">${gitter(N[w], V[w], riss)}</g>`; setze($(s, "#r"), { opacity: riss ? 1 : 0 });
              z.innerHTML = w === 0 ? "Die Reihen rutschen leicht. Das Eisen ist <b>weich</b>." : w < 4 ? "Derselbe Druck, aber die Reihen rutschen weniger. Das Eisen ist <b>fester</b>." : w < 6 ? "Kaum noch Bewegung: sehr <b>hart</b>." : "Nichts rutscht mehr. Das Stück <b>reißt</b>.";
            });
            zeile(el, "Stark vereinfacht. Bei viel Kohlenstoff entstehen im Eisen eigene harte oder brüchige Körnchen.");
          },
        },
        {
          h: "Linz bläst Sauerstoff hinein",
          t: ["Der Kohlenstoff muss also wieder heraus. Dabei hilft der Trick aus Teil 1: Kohlenstoff und Sauerstoff tun sich gern zusammen. Man bläst reinen Sauerstoff auf das flüssige Roheisen. Er packt den Kohlenstoff, und beide fliegen als Gas davon.",
            "Rostet das Eisen dabei nicht? Kaum, denn in dieser Hitze holt sich der Sauerstoff lieber den Kohlenstoff. In Linz machte man das 1952 erstmals im großen Stil, dann in Donawitz. Daher der Name <b>LD-Verfahren</b>."],
          g(el) {
            let m = 0, zt = 0; const r = wuerfel(23), bl = Array.from({ length: 14 }, () => [r(), r(), 0.7 + r() * 0.5]), kp = Array.from({ length: 24 }, (_, i) => [78 + (i % 6) * 22 + r() * 12, 146 + Math.floor(i / 6) * 15 + r() * 7, r()]).sort((a, b) => a[2] - b[2]);
            const s = bild(el, 340, 226, "Gefäß mit flüssigem Roheisen, von oben bläst ein Rohr Sauerstoff hinein", `<g class="zu"></g><path class="fd rand" d="M88 66H192L226 104V178C226 204 196 218 140 218S54 204 54 178V104Z"/><path class="fc rand" d="M62 134H218V176C218 198 190 210 140 210S62 198 62 176Z"/><g id="k">${kp.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" class="fl voll"/>`).join("")}</g><g id="b" class="voll"></g>
              <g id="l" ${weich()}><path class="lt sehrfett" d="M140 -80V92"/><path id="o" class="lb fett punktiert" d="M140 102V130M132 102L122 130M148 102L158 130"/></g>${legende(252, 84, ["o", "c"])}<path class="fc rand" d="M244 118h16v16h-16Z"/>${T(268, 130, "flüssiges", "klein")}${T(268, 145, "Eisen", "klein")}`);
            const z = zeile(el);
            const rege = (t) => {
              zt = t; const an = m > 0 && m < 10, n = an ? Math.ceil(13 * (1 - Math.abs(m - 5) / 7)) : 0;
              $(s, "#b").innerHTML = bl.slice(0, n).map(([x, p, v]) => { const q = (t * v * 0.5 + p) % 1, X = 140 + (x < 0.5 ? -1 : 1) * (16 + Math.abs(x - 0.5) * (110 - q * 60)), Y = 150 - q * 138; return `<g opacity="${Math.min(1, (1 - q) * 2.5).toFixed(2)}"><circle cx="${(X - 6).toFixed(1)}" cy="${Y.toFixed(1)}" r="5" class="fb rand"/><circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="6" class="fl"/></g>`; }).join("");
            };
            lauf(el, rege);
            regler(el, { name: "Blasen", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "noch nicht" : w < 10 ? "läuft" : "fertig") }, (w) => {
              m = w; const da = Math.max(1, Math.round(24 * (1 - w / 10))); $$(s, "#k circle").forEach((q, i) => setze(q, { opacity: i < da ? 1 : 0 }));
              const weg = w === 0 || w === 10; zu($(s, "#l"), 0, weg ? -50 : 0); setze($(s, "#o"), { opacity: weg ? 0 : 1 });
              z.innerHTML = w === 0 ? "Roheisen mit <b>viel Kohlenstoff</b>. Senk das Rohr ab." : w < 10 ? "Sauerstoff packt Kohlenstoff, beide steigen als <b>Gas</b> auf." : "Fast aller Kohlenstoff ist weg. Jetzt ist es <b>Stahl</b>."; rege(zt);
            });
            zeile(el, "Vereinfacht. Ein kleiner Teil vom Eisen verbrennt doch mit.");
          },
        },
        {
          h: "Auf die Menge kommt es an",
          t: ["<b>Stahl</b> ist also nichts anderes als Eisen mit wenig Kohlenstoff, höchstens rund zwei Prozent. Meistens ist es viel weniger.",
            "Wie viel genau, hängt davon ab, was daraus werden soll. Eine Autotür muss sich in Form drücken lassen, da bleibt fast nichts drin. Ein Messer soll hart sein, also etwas mehr. Eine Gusspfanne liegt über der Grenze. Sie ist kein Stahl und kann brechen, wenn sie auf den Boden fällt."],
          g(el) {
            const ding = ["<path class='fd rand' d='M-52 50V4L-26 -44H40V50Z'/><path class='fp rand' d='M-38 0L-18 -34H30V0Z'/><path class='lt dick' d='M12 14H28'/>", "<g transform='rotate(-24)'><path class='fd rand' d='M-62 8C-36 22 0 22 12 16V-10H-62Z'/><path class='fb rand' d='M12 -11H58Q66 3 58 17H12Z'/></g>", "<path class='fl' d='M-56 -8H26V6Q26 24 10 24H-40Q-56 24 -56 6Z'/><path class='lt sehrfett' d='M28 -4L62 -16'/>"];
            const s = bild(el, 340, 142, "Ein Gegenstand und daneben das Metall von innen", `<g id="d" transform="translate(74 70)"></g><path class="lt" d="M142 70H164"/><g id="e" transform="translate(184 30)"></g>`);
            const z = zeile(el);
            wahl(el, ["Autotür", "Messer", "Pfanne"], (i) => { $(s, "#d").innerHTML = ding[i]; $(s, "#e").innerHTML = gitter([1, 4, 13][i]); z.innerHTML = ["Fast kein Kohlenstoff: <b>weicher Stahl</b>, der sich gut formen lässt.", "Etwas mehr Kohlenstoff: <b>harter Stahl</b>, der scharf bleibt.", "Viel Kohlenstoff: <b>Gusseisen</b>. Hart, aber spröde."][i]; });
            zeile(el, "Schematisch. Messer werden zusätzlich durch Erhitzen und schnelles Abkühlen gehärtet.");
          },
        },
      ],
      merk: "Eisen aus dem Hochofen hat zu viel Kohlenstoff und bricht. Beim LD-Verfahren bläst man Sauerstoff darauf, der den Kohlenstoff mitnimmt. So entsteht Stahl.",
      frage: { f: "Beim Blasen dreht jemand den Sauerstoff viel zu früh ab. Was bekommt er?", a: ["Metall, das beim Hämmern bricht", "Metall, das viel zu weich ist", "Metall, das sofort verrostet"], r: 0, w: "Es war noch zu wenig Sauerstoff da. Ein großer Teil vom Kohlenstoff steckt noch drin und hält die Reihen fest." },
    },
    {
      titel: "Wie wird daraus ein Auto oder ein Löffel?",
      schritte: [
        {
          h: "Erst wird gegossen",
          t: ["Nach Teil 2 ist der Stahl fertig, aber noch flüssig wie eine glühende Suppe. Damit man ihn angreifen und weiterschicken kann, muss er zuerst fest werden.",
            "Dazu gießt man ihn in eine Form, so wie Teig in eine Kuchenform. Er kühlt ab, wird fest und kommt als dicker Block heraus. Der ist noch weit weg von Auto oder Löffel, aber ein guter Anfang."],
          g(el) {
            const cx = 110, cy = 64, s = bild(el, 340, 206, "Flüssiger Stahl wird in eine Form gegossen", `<clipPath id="stahl-topf"><path d="M-30 -28H30V22Q30 30 22 30H-22Q-30 30 -30 22Z"/></clipPath><path id="st" class="lc sehrfett"/><path class="ld dick" d="M30 198H310"/><rect id="f" x="104" width="84" class="fc"/><path class="fd rand" d="M92 108H104V186H188V108H200V198H92Z"/>
              <g id="p"><path class="fd rand" d="M-36 -28H36V24Q36 36 24 36H-24Q-36 36 -36 24Z"/><g clip-path="url(#stahl-topf)"><rect x="-30" y="-28" width="60" height="60" class="fnacht"/><g id="g"><rect id="n" x="-70" width="140" height="120" class="fc"/></g></g></g><g id="b"><rect x="226" y="120" width="84" height="76" rx="3" class="fc rand"/>${T(268, 112, "Block", "klein mitte")}</g>`);
            const z = zeile(el), g = Math.PI / 180;
            regler(el, { name: "Gießen", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "voller Topf" : w < 10 ? `${w * 10} %` : "fertig") }, (w) => {
              const q = w === 0 ? 0 : w === 10 ? 104 : 20 + (w - 1) * 8.5, S = Math.sin(q * g), C = Math.cos(q * g), ly = 36 * S - 28 * C, lx = 36 * C + 28 * S, h = 76 * w / 10;
              setze($(s, "#p"), { transform: `translate(${cx} ${cy}) rotate(${q})` }); setze($(s, "#g"), { transform: `rotate(${-q})` }); setze($(s, "#n"), { y: w === 0 ? -14 : w === 10 ? 60 : ly });
              setze($(s, "#f"), { y: 186 - h, height: Math.max(0.1, h), opacity: w === 10 ? 0 : 1 }); setze($(s, "#st"), { d: w > 0 && w < 10 ? `M${cx + lx - 1} ${cy + ly + 3}V${184 - h}` : "" }); setze($(s, "#b"), { opacity: w === 10 ? 1 : 0 });
              z.innerHTML = w === 0 ? "Im Topf ist <b>flüssiger Stahl</b>. Kipp ihn." : w < 10 ? "Der Stahl rinnt in die Form und <b>füllt sie</b>." : "Außen ist er <b>fest</b>, aber er glüht noch. Der Block kommt heraus.";
            });
            zeile(el, "Vereinfacht. In großen Werken gießt man meist einen endlosen Strang und schneidet ihn in Stücke.");
          },
        },
        {
          h: "Dann wird gewalzt wie Nudelteig",
          t: ["Aus einem dicken Block wird keine Autotür. Man braucht etwas Dünnes. Also macht man es wie mit Nudelteig in der Nudelmaschine: Der Block kommt zwischen zwei schwere <b>Walzen</b>, die ihn flacher drücken.",
            "Einmal reicht nicht. Bei jedem Durchgang wird er dünner und dafür länger. Weil Stahl nachgibt statt zu brechen, geht das gut, und glühend ist er noch weicher. Am Ende liegt ein langes <b>Blech</b> da."],
          g(el) {
            const N = 5, D = [60, 44, 30, 18, 10, 5], B = 118; let n = 0, dreh = 0, kn;
            const s = bild(el, 340, 184, "Walzen drücken einen glühenden Block flach", `<path class="ld dick" d="M4 166H336"/>${[26, 64, 220, 264, 308].map((x) => `<path class="ld dick" d="M${x} 138V166"/><circle cx="${x}" cy="${B + 11}" r="10" class="fd rand"/>`).join("")}<path id="b" class="fc rand"/>${[0, 1].map(() => `<g class="r" ${weich(0.4)}><g ${weich(0.4)}><circle r="29" class="fd rand"/><circle r="7" class="fl"/><path class="lt dick" d="M0 -13V-22M11 7L19 11M-11 7L-19 11"/></g></g>`).join("")}`);
            const z = zeile(el);
            const mal = () => {
              const h = D[n], v = D[Math.max(0, n - 1)], lang = n ? 184 + n * 30 : 92;
              setze($(s, "#b"), { d: n ? `M4 ${B - v}H112Q128 ${B - v} 142 ${B - h}H${lang}V${B}H4Z` : `M12 ${B - 60}H${lang}V${B}H12Z` });
              [B - D[n || 1] - 30, B + 30].forEach((y, i) => { const e = $$(s, ".r")[i]; zu(e, 142, y); e.firstElementChild.style.transform = `rotate(${(i ? 1 : -1) * dreh * 120}deg)`; });
              z.innerHTML = !n ? "Ein dicker, glühender <b>Block</b>. Schick ihn durch die Walzen." : n < N ? `Durchgang ${n} von ${N}: <b>dünner und länger</b>.` : "Fertig ist das <b>Blech</b>.";
              if (kn) kn.textContent = n === N ? "Neuer Block" : "Einmal durchwalzen";
            };
            mal(); kn = knopf(el, "Einmal durchwalzen", () => { n = n === N ? 0 : n + 1; dreh++; mal(); });
            zeile(el, "Schematisch. Die Zahl der Durchgänge ist ein Beispiel.");
          },
        },
        {
          h: "Die Presse gibt die Form",
          t: ["Jetzt geht es zu wie beim Keksebacken. Zuerst sticht man das passende Stück aus dem Blech aus. Es ist noch ganz flach. Dann kommt es in eine <b>Presse</b>.",
            "Oben ist ein Buckel, unten eine passende Mulde. Fährt die Presse zu, muss das Blech die Form annehmen. So entsteht die Wölbung einer Autotür, und so bekommt auch der Löffel seine Mulde. Andere Form, gleiche Idee."],
          g(el) {
            const ding = [(f) => `<path class="fd rand" d="M-50 62V4L-24 -50H42V62Z"/><path class="fp rand" d="M-36 0L-16 -38H30V0Z"/>${f ? `<path class="lt dick" d="M-42 20H34M-42 48H34"/><path class="lt fett" d="M12 32H26"/>` : ""}`, (f) => `<path class="fd rand" d="M0 -66C20 -66 25 -42 22 -26C19 -11 7 -6 5 4L9 58Q9 66 0 66Q-9 66 -9 58L-5 4C-7 -6 -19 -11 -22 -26C-25 -42 -20 -66 0 -66Z"/>${f ? `<path class="lt dick" d="M-14 -22C-18 -38 -12 -56 0 -57M-7 -15L-4 -12"/><path class="lt" d="M0 16V54"/>` : ""}`];
            const s = bild(el, 340, 190, "Eine Presse drückt Blech in Form, rechts das Werkstück", `<path class="fl" d="M26 126H62L74 150H138L150 126H186V176H26Z"/><path id="b" class="fp rand"/><g id="o"><path class="fl" d="M26 0H186V-40H26Z"/><path class="fl" d="M68 -1H144L134 20H78Z"/></g><path class="lt" d="M196 100H216"/><g id="d" transform="translate(278 94)"></g>`);
            const z = zeile(el); let art = 0, w = 0;
            const mal = () => {
              const u = 122 - (10 - w) * 6.6, t = Math.max(0, Math.min(22, u + 20 - 122));
              setze($(s, "#o"), { transform: `translate(0 ${u - 4})` }); setze($(s, "#b"), { d: `M34 118H66L78 ${118 + t}H134L146 118H178V125H150L138 ${125 + t}H74L62 125H34Z` }); $(s, "#d").innerHTML = ding[art](w === 10);
              z.innerHTML = w < 7 ? `Ein flaches Stück Blech, zugeschnitten für <b>${art ? "einen Löffel" : "eine Autotür"}</b>.` : w < 10 ? "Der Buckel drückt das Blech <b>in die Mulde</b>." : art ? "Der <b>Löffel</b> hat seine Mulde." : "Die <b>Autotür</b> hat ihre Form.";
            };
            wahl(el, ["Autotür", "Löffel"], (i) => { art = i; mal(); });
            regler(el, { name: "Presse", min: 0, max: 10, wert: 0, text: (v) => (v === 0 ? "offen" : v < 10 ? "fährt zu" : "zu") }, (v) => { w = v; mal(); });
            zeile(el, "Schematisch, links im Schnitt. Echte Werkzeuge haben genau die Form des Teils.");
          },
        },
        {
          h: "Chrom hält den Rost vom Löffel fern",
          t: ["Stahl ist großteils Eisen, also rostet er. Ein Auto schützt man mit Lack. Aber ein Löffel? Da mischt man schon in den flüssigen Stahl ein anderes Metall: <b>Chrom</b>. Etwa jedes zehnte Teilchen reicht.",
            "Auch Chrom verbindet sich mit Sauerstoff. Nur wird daraus nichts Bröseliges, sondern eine hauchdünne, dichte Haut. Durch sie kommt kein weiterer Sauerstoff. Oft ist noch Nickel dabei, das hilft mit. Solcher Stahl heißt <b>rostfrei</b>, im Alltag meist Edelstahl."],
          g(el) {
            const S = 24, r = wuerfel(9), wirr = Array.from({ length: 60 }, () => [r() - 0.5, r() - 0.5]), cr = (x, y) => (x * 3 + y * 5) % 8 === 1;
            const s = bild(el, 340, 186, "Oberfläche von Stahl von der Seite, darüber Sauerstoff", `<g class="zu"></g><g id="m"></g><g id="h"></g><g id="l"></g>${punkt("fe", 14, 174)}${T(29, 178, "Eisen", "klein")}<circle cx="96" cy="174" r="11" class="fc rand voll"/>${T(111, 178, "Chrom", "klein")}${punkt("o", 180, 174)}${T(191, 178, "Sauerstoff", "klein")}`);
            const z = zeile(el); let art = 0, w = 0;
            lauf(el, (t) => { $(s, "#l").innerHTML = Array.from({ length: 7 }, (_, i) => punkt("o", (26 + i * 48 + 10 * Math.sin(t * 0.9 + i * 2)).toFixed(1), (20 + (i % 2) * 14 + 8 * Math.sin(t * 1.6 + i * 1.7)).toFixed(1))).join(""); });
            const mal = () => {
              const kerbe = (x, y) => art === 2 && ((y === 0 && x > 4 && x < 9) || (y === 1 && x > 5 && x < 8)), tief = art ? 0 : Math.min(3, w / 2.6);
              let m = "", haut = "";
              for (let y = 0; y < 4; y++) for (let x = 0; x < 15; x++) {
                if (kerbe(x, y)) continue;
                const X = 8 + x * S, Y = 74 + y * S, rost = y + 0.35 * Math.abs(wirr[x][0]) * 2 < tief, d = wirr[(x + y * 14) % 60];
                m += rost ? `<circle cx="${X}" cy="${Y}" r="17" fill="${ROST}" opacity=".55"/>${punkt("fe", (X + d[0] * 5).toFixed(1), (Y + d[1] * 5).toFixed(1))}${punkt("o", X + 12, (Y - 9 + d[0] * 6).toFixed(1))}` : art && cr(x, y) ? `<circle cx="${X}" cy="${Y}" r="11" class="fc rand voll"/>` : punkt("fe", X, Y);
              }
              const oben = [...Array(28)].map((_, i) => [2 + i * 12.5, 58]), k = art === 2 ? [...oben.filter(([x]) => x < 122 || x > 222), [126, 69], [130, 81], [148, 86], [152, 98], [164, 109], [178, 109], [190, 98], [195, 86], [212, 81], [217, 69]] : oben;
              if (art) k.forEach(([x, y], i) => { const neu = art === 2 && i >= oben.filter(([q]) => q < 122 || q > 222).length; if (neu ? w >= 3 : art === 2 || w >= 1) haut += `<circle cx="${x}" cy="${y}" r="6" class="${i % 2 ? "fc" : "fb"} rand voll"/>`; });
              $(s, "#m").innerHTML = m; $(s, "#h").innerHTML = haut;
              z.innerHTML = [w === 0 ? "Blankes Eisen ohne Schutz." : w < 7 ? "Der Rost ist bröselig. Der Sauerstoff kommt <b>immer tiefer</b>." : "Der Rost <b>frisst sich weiter</b> und hört nicht auf.", w === 0 ? "Chrom ist überall <b>im Stahl verteilt</b>." : "Sauerstoff und Chrom bilden eine <b>dichte Haut</b>. Danach ist Schluss.", w < 3 ? "Ein Kratzer reißt die Haut auf." : "Unter dem Kratzer ist auch Chrom. Die Haut <b>wächst von selbst nach</b>."][art];
            };
            wahl(el, ["Eisen", "Chrom", "Kratzer"], (i) => { art = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 8, wert: 0, text: () => "" }, (x) => { w = x; mal(); });
            zeile(el, "Schematisch. Steht 18/10 am Löffel, sind rund 18 Prozent Chrom und 10 Prozent Nickel drin.");
          },
        },
        {
          h: "Der Haken ist das Gas",
          t: ["Erinnere dich an Teil 1: Der Kohlenstoff nimmt den Sauerstoff mit, und beide fliegen als Gas davon. Dieses Gas ist <b>CO2</b>. Es heizt das Klima auf, und beim Stahl entsteht sehr viel davon.",
            "Darum sucht man einen anderen Partner. <b>Wasserstoff</b> kann auch abklatschen, und statt CO2 entsteht dann Wasserdampf. In Linz baut man dafür gerade eine Versuchsanlage. Sie soll bis Ende 2027 in Betrieb gehen."],
          g(el) {
            const box = document.createElement("div"), z0 = document.createElement("div"); el.append(box, z0);
            const z = zeile(z0); let s, art = 0, n = 0;
            const mal = () => { tanze(s, n); z.innerHTML = n === 0 ? `Eisenerz. Daneben wartet der <b>${art ? "Wasserstoff" : "Kohlenstoff"}</b>.` : n < 3 ? "Es wird abgeklatscht." : art ? "Das Eisen ist frei. Oben zieht <b>Wasserdampf</b> ab." : "Das Eisen ist frei. Oben zieht <b>CO2</b> ab."; };
            wahl(el, ["Kohlenstoff", "Wasserstoff"], (i) => { art = i; box.innerHTML = ""; s = tanzbild(box, "Kohlenstoff oder Wasserstoff holt den Sauerstoff vom Eisen", i ? "h" : "c"); mal(); });
            regler(el, { name: "Abklatschen", min: 0, max: 3, wert: 0, text: (w) => `${w}-mal` }, (w) => { n = w; mal(); });
            zeile(el, "Vereinfacht. Auch Wasserstoff zu erzeugen braucht viel Energie. Angaben zur Anlage: Betreiber, März 2026.");
          },
        },
      ],
      paare: [["Eisenerz", "Stein, in dem Eisen an Sauerstoff hängt"], ["Roheisen", "bricht, weil zu viel Kohlenstoff drin ist"], ["LD-Verfahren", "holt mit Sauerstoff den Kohlenstoff heraus"], ["Chrom", "macht den Löffel rostfrei"]],
      merk: "Flüssiger Stahl wird zu Blöcken gegossen, zu Blech gewalzt und in Form gepresst. Beim Löffel ist Chrom beigemischt. Es bildet eine dichte Haut gegen Rost.",
      frage: { f: "Bei einem alten Fahrradlenker sitzt das Chrom nur außen als dünne Schicht. Er bekommt einen tiefen Kratzer. Was passiert?", a: ["Die Haut wächst wie beim Löffel nach", "Nichts, denn Stahl rostet nur innen", "Im Kratzer beginnt der Stahl zu rosten"], r: 2, w: "Beim Löffel steckt Chrom im ganzen Stahl, darum bildet sich die Haut neu. Unter der Schicht am Lenker ist keines mehr. Dort kommt der Sauerstoff an das Eisen." },
    },
  ],
  quellen: [
    ["Lernhelfer: Eisen- und Stahlherstellung", "https://www.lernhelfer.de/schuelerlexikon/chemie/artikel/eisen-stahlherstellung"],
    ["Lernhelfer: Roheisen, Eigenschaften und Verwendung", "https://www.lernhelfer.de/schuelerlexikon/chemie/artikel/roheisen-eigenschaften-und-verwendung"],
    ["voestalpine: 60 Jahre LD-Verfahren", "https://www.voestalpine.com/group/en/group/overview/commitment/60-years-of-the-linz-donawitz-process"],
    ["worldsteel: World Steel in Figures 2026", "https://worldsteel.org/data/world-steel-in-figures/world-steel-in-figures-2026/"],
    ["Informationsstelle Edelstahl Rostfrei: Was ist Edelstahl Rostfrei?", "https://www.edelstahl-rostfrei.de/downloads/ISER/Was_ist_Edelstahl_Rostfrei_20120829.pdf"],
    ["Informationsstelle Edelstahl Rostfrei: Merkblatt 821", "https://www.edelstahl-rostfrei.de/fileadmin/user_upload/ISER/downloads/MB_821.pdf"],
    ["voestalpine: Factsheet Hy4Smelt, März 2026", "https://www.voestalpine.com/group/static/sites/group/.downloads/de/presse/20260330_FactSheet_Hy4Smelt_DE.pdf"],
  ],
};
