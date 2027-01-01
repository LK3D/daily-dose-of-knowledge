import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, grenze, pfeil, zahl, T } from "../grafik.js";

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ----
   Licht ist überall la, Meldungen ans Gehirn sind lb/fb. Der Baum hat echte Farben. */
const f1 = (n) => n.toFixed(1), GRUEN = "#4f9a55", BRAUN = "#8a5a33", ROT = "#d9483b";
// Baum, 120 hoch: Mitte bei 0, Spitze bei -60, Fuß bei 60
const baum = (rand = 1) => `<path d="M-8 60L-5 0H5L8 60Z" fill="${BRAUN}" ${rand ? 'class="rand"' : ""}/><path d="M0 -60C16 -60 24 -48 30 -34C40 -18 30 4 10 6H-10C-30 4 -40 -18 -30 -34C-24 -48 -16 -60 0 -60Z" fill="${GRUEN}" ${rand ? 'class="rand"' : ""}/>`;
// Auge von der Seite, schaut nach links, Radius 22
const auge = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="22" class="fp rand"/><path class="fb rand" d="M-17 -14Q-27 0 -17 14Q-12 0 -17 -14Z"/><ellipse cx="-20" rx="2.5" ry="6" class="fl"/></g>`;
// Finsteres Zimmer mit Loch in der linken Wand (x = 180, y = 100 ± g) und heller Wand rechts
const zimmer = (id) => `<clipPath id="auge-zimmer"><rect x="184" y="16" width="138" height="172"/></clipPath><rect x="180" y="14" width="154" height="176" class="fnacht rand"/><rect x="322" y="14" width="12" height="176" class="fp rand"/><path id="${id}" class="fd rand"/><path class="lt dick" d="M6 190H334"/>`;
const wand = (g) => `M174 14H186V${f1(100 - g)}H174ZM174 ${f1(100 + g)}H186V190H174Z`;
// Bild an der Rückwand: aus vielen leicht verschobenen Kopien, R = Größe des Flecks, hell von 0 bis 1
const V = Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, b = Math.sqrt((i + 0.5) / 22); return [b * Math.cos(a), b * Math.sin(a)]; });
const abbild = (R, hell) => { const n = R < 1 ? 1 : V.length, o = 1 - (1 - hell) ** (1 / n); return V.slice(0, n).map(([a, b]) => `<g opacity="${o.toFixed(3)}" transform="translate(${f1(284 + (n > 1 ? a * R * 0.8 : 0))} ${f1(100 + (n > 1 ? b * R : 0))}) scale(-.84)">${baum(0)}</g>`).join(""); };
const misch = (a, b, q) => `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - q) + parseInt(b.slice(i, i + 2), 16) * q)).join(",")})`;
// Zapfen und Stäbchen: voll = wie stark die Zelle meldet (0 bis 1)
const ZF = ["#d9483b", "#3f9f4c", "#3f7fd6"];
const zapfen = (x, y, i, voll) => `<g transform="translate(${x} ${y})"><rect x="-15" y="-62" width="30" height="62" rx="5" class="fgp"/><rect x="-15" y="${f1(-62 * voll)}" width="30" height="${f1(62 * voll)}" rx="5" fill="${ZF[i]}"/><rect x="-15" y="-62" width="30" height="62" rx="5" fill="none" stroke="${ZF[i]}" stroke-width="3"/></g>`;
// Dinge mit Farbe: Name, Farbe, Antwort der drei Zapfen, Text, Zeichnung
const OBST = [
  ["Tomate", ROT, [0.85, 0.2, 0.1], "Nur die Sorte <b>Rot</b> meldet viel.", (c) => `<circle r="21" cy="3" fill="${c}" class="rand"/><path class="lt dick" d="M0 -16V-25M-9 -14L0 -17L9 -14"/>`],
  ["Zitrone", "#f5cf3a", [0.92, 0.85, 0.12], "<b>Rot und Grün</b> melden beide viel. Das ergibt Gelb.", (c) => `<path d="M-27 0Q-20 -4 -17 -10Q0 -26 17 -10Q20 -4 27 0Q20 4 17 10Q0 26 -17 10Q-20 4 -27 0Z" fill="${c}" class="rand"/>`],
  ["Blatt", GRUEN, [0.3, 0.75, 0.2], "Die Sorte <b>Grün</b> meldet am meisten.", (c) => `<path d="M-22 20Q-26 -18 22 -24Q24 20 -22 20Z" fill="${c}" class="rand"/><path class="lt dick" d="M-26 26L10 -12"/>`],
  ["Blaue Tasse", "#3f7fd6", [0.12, 0.35, 0.88], "Die Sorte <b>Blau</b> meldet am meisten.", (c) => `<path d="M12 -10H20Q27 -10 27 0T18 11H12" fill="none" class="rand" style="stroke-width:5px"/><path d="M-22 -17H14V10Q14 20 4 20H-12Q-22 20 -22 10Z" fill="${c}" class="rand"/>`],
  ["Ei", "#fbfaf5", [0.92, 0.92, 0.92], "Alle drei melden <b>gleich viel</b>. Das siehst du als Weiß.", (c) => `<path d="M0 -24C12 -24 19 -4 19 6A19 19 0 0 1 -19 6C-19 -4 -12 -24 0 -24Z" fill="${c}" class="rand"/>`],
];
// Landschaft für das Mosaik: liefert zu jedem Punkt die Farbe
const LAND = (x, y) => {
  const im = (a, b, c, d) => x > a && x < c && y > b && y < d, um = (a, b, r) => Math.hypot(x - a, y - b) < r;
  if (um(288, 34, 20)) return "#ffd23f";
  if (um(42, 54, 5) || um(64, 68, 5) || um(50, 80, 5)) return ROT;
  if (um(52, 62, 30)) return GRUEN;
  if (im(46, 88, 58, 128)) return BRAUN;
  if (y > 42 && y < 82 && Math.abs(x - 170) < (y - 42) * 1.35) return "#b5533c";
  if (im(162, 100, 180, 130)) return "#5a3a22";
  if (im(138, 92, 152, 108) || im(190, 92, 204, 108)) return "#5f86a8";
  if (im(128, 82, 212, 130)) return "#f6e7c4";
  if (um(276, 121, 8) || um(304, 121, 8)) return "#23272e";
  if (im(280, 96, 300, 104)) return "#dff0fa";
  if (im(262, 104, 318, 120) || im(274, 92, 306, 106)) return "#3f6fc4";
  return y > 128 ? "#8cbf6a" : "#bfe0f5";
};

export const karte = { id: "auge", kat: "koerper", titel: "Wie sieht das Auge?", kurz: "Auge", deckel: `<path class="lt sehrfett" d="M40 66L24 44M70 48L60 22M100 42V14M130 48L140 22M160 66L176 44"/><path class="fp rand" d="M8 108C44 42 156 42 192 108C156 172 44 172 8 108Z"/><circle cx="100" cy="106" r="44" class="fb rand"/>${Array.from({ length: 16 }, (_, i) => { const w = i * 0.3927; return `<path class="lt" d="M${(100 + 26 * Math.cos(w)).toFixed(1)} ${(106 + 26 * Math.sin(w)).toFixed(1)}L${(100 + 39 * Math.cos(w)).toFixed(1)} ${(106 + 39 * Math.sin(w)).toFixed(1)}"/>`; }).join("")}<circle cx="100" cy="106" r="22" class="fl"/><circle cx="113" cy="92" r="9" class="fp"/>` };

export default {
  einstieg: "Schau dich kurz um. Alles wirkt scharf, aufrecht und lückenlos. In Wahrheit steht das Bild in deinem Auge auf dem Kopf, genau siehst du nur einen kleinen Fleck, und an einer Stelle siehst du gar nichts.",
  schaetz: { f: "Wie viele Millionen Sehzellen sitzen in einem Auge?", min: 0, max: 200, schritt: 1, r: 97, e: "Millionen", w: "Im Schnitt rund 97 Millionen winzige Zellen, die auf Licht reagieren. Oft liest man auch von 126 Millionen. Was sie melden und warum es zwei Arten davon gibt, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Wie kommt ein Bild ins Auge?",
      schritte: [
        {
          h: "Von jedem Ding kommt Licht zu dir",
          t: ["Geh in ein Zimmer ohne Fenster und dreh das Licht ab. Du siehst nichts, obwohl alles noch da ist. Zum Sehen braucht es also Licht, das von den Dingen zu dir kommt.",
            "Eine Lampe strahlt einen Apfel an. Der wirft einen Teil des Lichts zurück, in alle möglichen Richtungen. Ein kleines bisschen davon trifft dein Auge. Nur wie wird daraus ein Bild vom Apfel? Licht allein ist ja noch kein Bild."],
          g(el) {
            const s = bild(el, 340, 196, "Licht geht von der Lampe zum Apfel und von dort in alle Richtungen, auch ins Auge", `<g class="zu"></g><rect id="n" x="-4" y="-4" width="348" height="204" class="fnacht"/><path class="lt dick" d="M62 -4V16"/><path class="fd rand" d="M36 44Q40 16 62 16T88 44Z"/><circle id="b" cx="62" cy="46" r="10" class="fc rand"/><path id="l1" class="la fett"/><g id="l2"></g><g transform="translate(150 132)"><path class="lt fett" d="M0 -22Q2 -34 10 -38"/><path d="M0 -20C14 -32 34 -22 30 4C27 24 14 32 0 26C-14 32 -27 24 -30 4C-34 -22 -14 -32 0 -20Z" fill="${ROT}" class="rand"/></g>${auge(296, 96, 1.2)}`);
            const z = zeile(el), R = [[296 - 26, 98], [212, 20], [128, 12], [30, 104], [70, 190], [236, 188]];
            const strahl = (a, b, c, d, q) => (q <= 0 ? "" : `M${a} ${b}L${f1(a + (c - a) * q)} ${f1(b + (d - b) * q)}`);
            regler(el, { name: "Weg des Lichts", min: 0, max: 20, wert: 5, text: (w) => (w === 0 ? "Lampe aus" : w < 9 ? "zum Apfel" : w < 20 ? "vom Apfel weg" : "im Auge") }, (w) => {
              setze($(s, "#b"), { class: w ? "fc rand" : "fd rand" }); setze($(s, "#n"), { opacity: w ? 0 : 0.55 });
              setze($(s, "#l1"), { d: strahl(69, 56, 128, 112, grenze(w / 8, 0, 1)) });
              const q = grenze((w - 8) / 12, 0, 1);
              $(s, "#l2").innerHTML = R.map(([x, y], i) => { const k = Math.hypot(x - 150, y - 132), a = 150 + ((x - 150) * 33) / k, b = 132 + ((y - 132) * 31) / k; return `<path class="la ${i ? "dick" : "fett"}" d="${strahl(f1(a) * 1, f1(b) * 1, x, y, q)}"/>`; }).join("");
              z.innerHTML = w === 0 ? "Ohne Licht ist der Apfel da, aber <b>nicht zu sehen</b>." : w < 9 ? "Die Lampe strahlt den <b>Apfel</b> an." : w < 20 ? "Der Apfel wirft Licht <b>in viele Richtungen</b> zurück." : "Ein kleiner Teil davon landet im <b>Auge</b>.";
            });
            zeile(el, "Gezeichnet sind nur ein paar Strahlen. In echt sind es unzählige.");
          },
        },
        {
          h: "Ein Loch macht aus Licht ein Bild",
          t: ["Halt ein weißes Blatt vor einen Baum. Es trifft zwar Licht vom Baum auf, aber du siehst kein Bild. Auf jeder Stelle des Blatts mischt sich das Licht vom ganzen Baum.",
            "Jetzt denk dir ein finsteres Zimmer mit einem kleinen Loch in der Wand. Licht läuft gerade. Von der Baumspitze trifft es durch das Loch nur mehr eine Stelle, und zwar ganz unten. Vom Fuß des Baums kommt es oben an. So entsteht an der Rückwand ein Bild, und es steht auf dem Kopf."],
          g(el) {
            const s = bild(el, 340, 200, "Baum, Wand mit Loch und verkehrtes Bild im finsteren Zimmer", `<clipPath id="auge-loch"><rect id="c" x="200" width="134"/></clipPath><g transform="translate(56 130)">${baum()}</g>${zimmer("w")}<g clip-path="url(#auge-loch)" id="b"></g><path id="l" class="la fett"/><circle id="p" r="7" class="fa rand voll"/><circle id="q" r="7" class="fa rand voll"/>`);
            const z = zeile(el); let von = 1e3, bis = -1e3;
            setze($(s, "#w"), { d: wand(4) }); $(s, "#b").innerHTML = `<g transform="translate(284 75) scale(-.84)">${baum(0)}</g>`;
            regler(el, { name: "Punkt am Baum", min: 0, max: 20, wert: 19, text: (w) => (w < 4 ? "Fuß" : w < 17 ? "Mitte" : "Spitze") }, (w) => {
              const y = 190 - 6 * w, yb = 100 - (y - 100) * 0.84; von = Math.min(von, yb); bis = Math.max(bis, yb);
              setze($(s, "#l"), { d: `M56 ${y}L284 ${f1(yb)}` }); setze($(s, "#p"), { cx: 56, cy: y }); setze($(s, "#q"), { cx: 284, cy: f1(yb) }); setze($(s, "#c"), { y: f1(von - 5), height: f1(bis - von + 10) });
              z.innerHTML = bis - von > 98 ? "Das ganze Bild ist da, und es <b>steht auf dem Kopf</b>." : w > 16 ? "Licht von der <b>Spitze</b> landet <b>unten</b>. Fahr den ganzen Baum ab." : w < 4 ? "Licht vom <b>Fuß</b> landet <b>oben</b>. Fahr den ganzen Baum ab." : "Jeder Punkt am Baum bekommt <b>seine eigene Stelle</b> an der Wand.";
            });
            zeile(el, "Damit du es siehst, steht das Bild hier knapp vor der Rückwand.");
          },
        },
        {
          h: "Kleines Loch finster, großes unscharf",
          t: ["Durch ein kleines Loch kommt nur wenig Licht. Das Bild ist scharf, aber finster. Also machst du das Loch größer. Jetzt ist es hell, aber alles verschwimmt.",
            "Warum? Das Licht von der Baumspitze hat im großen Loch viele Wege. Es trifft nicht mehr nur einen Punkt an der Wand, sondern einen ganzen Fleck. Genauso geht es jedem anderen Punkt am Baum. Die Flecken überlappen sich, und das Bild wird zu Brei. Ein Auge braucht aber beides: hell und scharf."],
          g(el) {
            const s = bild(el, 340, 200, "Je größer das Loch, desto heller und verschwommener das Bild", `<g transform="translate(56 130)">${baum()}</g>${zimmer("w")}<g clip-path="url(#auge-zimmer)"><g id="b" transform="translate(0 -25)"></g></g><path id="k" class="fa" opacity=".4"/><path id="l" class="la dick"/>`);
            const z = zeile(el);
            regler(el, { name: "Loch", min: 1, max: 10, wert: 1, text: (w) => (w < 3 ? "klein" : w < 7 ? "mittel" : "groß") }, (w) => {
              const g = 1 + w * 2.1, y = (r) => 100 + r + ((100 + r - 70) * 104) / 124;
              setze($(s, "#w"), { d: wand(g) }); $(s, "#b").innerHTML = abbild(w === 1 ? 0 : g * 1.84, 0.22 + w * 0.07);
              const o = y(-g), u = y(g); setze($(s, "#k"), { d: `M56 70L180 ${f1(100 - g)}L284 ${f1(o)}V${f1(u)}L180 ${f1(100 + g)}Z` }); setze($(s, "#l"), { d: `M56 70L284 ${f1(o)}M56 70L284 ${f1(u)}` });
              z.innerHTML = w < 2 ? "Ein schmaler Strahl, ein Punkt: Das Bild ist <b>scharf, aber finster</b>." : w < 7 ? "Mehr Licht, aber aus dem Punkt wird ein <b>Fleck</b>." : "<b>Hell, aber verschwommen.</b> Die Spitze landet auf einem großen Fleck.";
            });
            zeile(el, "Der Keil zeigt das Licht, das von der Baumspitze kommt.");
          },
        },
        {
          h: "Eine Linse sammelt das Licht wieder ein",
          t: ["Die Lösung: Man setzt in das große Loch ein durchsichtiges, gewölbtes Stück, eine <b>Linse</b>. Du kennst sie von der Lupe. Sie knickt das Licht, und zwar so, dass sich die Strahlen dahinter wieder treffen.",
            "Alles Licht von der Baumspitze landet damit wieder auf einem einzigen Punkt. Das Bild ist hell und scharf, nur verkehrt bleibt es. Die Wölbung muss aber passen. Ist die Linse zu flach oder zu rund, treffen sich die Strahlen zu spät oder zu früh."],
          g(el) {
            const s = bild(el, 340, 200, "Linse im Loch, die Strahlen von der Baumspitze treffen sich dahinter", `<g class="zu"></g><g transform="translate(56 130)">${baum()}</g>${zimmer("w")}<g clip-path="url(#auge-zimmer)"><g id="b" transform="translate(0 -25)"></g></g><ellipse id="i" cx="180" cy="100" ry="24" class="fc rand"/><path id="l" class="la dick"/>`);
            const z = zeile(el); setze($(s, "#w"), { d: wand(24) });
            regler(el, { name: "Wölbung der Linse", min: 0, max: 10, wert: 0, text: (w) => (w < 5 ? "zu flach" : w === 5 ? "passt" : "zu rund") }, (w) => {
              const v = 1 / (1 / 104 + (w - 5) * 0.0011), yf = 100 + (v * 30) / 124;
              setze($(s, "#i"), { rx: 5 + w * 1.1 });
              setze($(s, "#l"), { d: [-20, 0, 20].map((r) => `M56 70L180 ${100 + r}L284 ${f1(100 + r + ((yf - 100 - r) * 104) / v)}`).join("") });
              $(s, "#b").innerHTML = abbild(w === 5 ? 0 : 24 * Math.abs(1 - 104 / v), 0.95);
              z.innerHTML = w < 5 ? "Zu flach: Die Strahlen würden sich <b>erst hinter der Wand</b> treffen." : w === 5 ? "<b>Passt.</b> Alle Strahlen treffen sich in einem Punkt, das Bild ist hell und scharf." : "Zu rund: Die Strahlen treffen sich <b>zu früh</b> und laufen wieder auseinander.";
            });
            zeile(el, "Gezeichnet sind drei Strahlen von der Baumspitze.");
          },
        },
        {
          h: "Dein Auge ist so ein Zimmer",
          t: ["Jetzt kennst du den Bauplan schon. Das Loch ist die <b>Pupille</b>, der schwarze Punkt in der Mitte. Dahinter sitzt die Linse. Die Rückwand heißt <b>Netzhaut</b>. Dort landet das Bild, winzig und auf dem Kopf.",
            "Die Linse im Auge ist weich. Schaust du in die Nähe, wird sie runder, schaust du in die Ferne, flacher. Halt einen Finger knapp vors Gesicht und schau abwechselnd auf ihn und auf die Wand dahinter. Scharf ist immer nur eines von beiden."],
          g(el) {
            const te = ["<b>Pupille:</b> das Loch. Im Dunkeln geht sie weiter auf, damit mehr Licht hineinkommt.", "<b>Linse:</b> Sie ändert ihre Wölbung und stellt so scharf.", "<b>Netzhaut:</b> die Rückwand. Hier steht der Baum auf dem Kopf."];
            const s = bild(el, 340, 204, "Auge von der Seite im Schnitt mit Pupille, Linse und Netzhaut", `<g class="zu"></g><g transform="translate(32 100) scale(.9)">${baum()}</g><circle cx="222" cy="100" r="84" class="fp rand"/><path class="fp rand" d="M149 58C120 74 120 126 149 142"/><path class="la dick" d="M32 46L272 139.2M32 154L272 60.8"/><g transform="translate(272 100) scale(-.653)">${baum(0)}</g>
              <g class="t"><rect x="122" y="52" width="32" height="96" fill="none" pointer-events="all"/><path class="fb rand" d="M147 56L156 84L148 88L140 66ZM147 144L156 116L148 112L140 134Z"/><path id="m0" class="la fett" d="M150 92V108"/></g>
              <g class="t"><rect x="156" y="58" width="34" height="84" fill="none" pointer-events="all"/><ellipse id="m1" cx="171" cy="100" rx="13" ry="30" class="fc rand"/></g>
              <g class="t"><rect x="254" y="26" width="60" height="148" fill="none" pointer-events="all"/><path id="m2" class="lt fett" d="M262 32A79 79 0 0 1 262 168"/></g>
              ${T(112, 184, "Pupille", "klein mitte fett")}${T(186, 200, "Linse", "klein mitte fett")}${T(298, 198, "Netzhaut", "klein mitte fett")}<path class="ld" d="M118 172L145 112M184 188L174 134M296 186L296 150"/>`);
            const z = zeile(el), nimm = (i) => { setze($(s, "#m0"), { class: i === 0 ? "la sehrfett" : "lt dick" }); setze($(s, "#m1"), { class: `${i === 1 ? "fa" : "fc"} rand` }); setze($(s, "#m2"), { class: i === 2 ? "la sehrfett" : "lt fett" }); z.innerHTML = te[i]; };
            tippbar(s, ".t", nimm); nimm(2);
            zeile(el, "Tipp die Teile an. Vereinfacht: Auch die klare, gewölbte Haut ganz vorne knickt das Licht, sogar stärker als die Linse.");
          },
        },
      ],
      merk: "Das Auge ist ein finsteres Zimmer mit Loch. Durch die Pupille kommt Licht, die Linse macht das Bild scharf, und es landet verkehrt auf der Netzhaut.",
      frage: { f: "Du schaust in so ein finsteres Zimmer mit Loch. Draußen fliegt ein Vogel nach oben. Was macht er im Bild an der Wand?", a: ["Er fliegt auch im Bild nach oben", "Er bleibt im Bild an einer Stelle", "Er fliegt im Bild nach unten"], r: 2, w: "Licht läuft gerade durch das Loch. Was draußen weiter oben ist, landet an der Wand weiter unten." },
    },
    {
      titel: "Wie wird aus Licht ein Bild im Kopf?",
      schritte: [
        {
          h: "Millionen kleine Melder",
          t: ["In Teil 1 ist das Bild auf der Netzhaut gelandet, der Rückwand im Auge. Sie ist dicht besetzt mit <b>Sehzellen</b>, fast 100 Millionen. Stell dir jede als Melder am Telefon vor.",
            "Jeder Melder hat seinen festen Platz und sieht nur einen winzigen Punkt vom Bild. Er sagt auch nur eines durch: wie viel Licht gerade bei ihm ankommt. Erst alle Meldungen zusammen ergeben ein Bild. Je mehr Melder, desto feiner wird es."],
          g(el) {
            const s = bild(el, 340, 166, "Landschaft aus hellen und dunklen Feldern, je mehr Felder, desto feiner", `<g id="m" shape-rendering="crispEdges"></g>`), z = zeile(el), G = [80, 40, 32, 20, 16, 10, 8, 5, 4], lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); return 0.3 * r + 0.59 * g + 0.11 * b; };
            regler(el, { name: "Sehzellen", min: 0, max: 8, wert: 1, text: (w) => zahl((320 / G[w]) * (160 / G[w])) }, (w) => {
              const g = G[w]; let o = "";
              for (let x = 0; x < 320; x += g) for (let y = 0; y < 160; y += g) { let l = 0; for (let i = 1; i < 6; i += 2) for (let j = 1; j < 6; j += 2) l += lum(LAND(x + (g * i) / 6, y + (g * j) / 6)); const c = Math.round(l / 9); o += `<rect x="${x + 10}" y="${y + 3}" width="${g + 0.2}" height="${g + 0.2}" fill="rgb(${c},${c},${c})"/>`; }
              $(s, "#m").innerHTML = o;
              z.innerHTML = w < 2 ? "Jedes Feld ist eine Sehzelle und meldet nur <b>hell oder dunkel</b>. Erkennst du etwas?" : w < 6 ? "Mehr Melder, mehr Einzelheiten. Langsam erkennt man <b>etwas</b>." : `Jetzt siehst du <b>Baum, Haus und Auto</b>.${w > 6 ? " Und das sind erst ein paar Tausend Zellen." : ""}`;
            });
            zeile(el, "Zum leichteren Erkennen richtig herum gezeichnet. Auf der Netzhaut steht das Bild auf dem Kopf.");
          },
        },
        {
          h: "Drei Sorten ergeben alle Farben",
          t: ["Ein einzelner Melder kennt keine Farbe, nur viel oder wenig. Für Farben gibt es deshalb drei Sorten. Diese Sehzellen heißen <b>Zapfen</b>. Die erste Sorte reagiert besonders auf rotes Licht, die zweite auf grünes, die dritte auf blaues.",
            "Das Gehirn vergleicht die drei. Meldet Rot viel, Grün und Blau wenig, ist das Ding rot. Melden Rot und Grün beide viel, siehst du Gelb. Eine Farbe ist also das Ergebnis eines Vergleichs."],
          g(el) {
            const D = OBST, s = bild(el, 340, 206, "Fünf Dinge zum Antippen, darunter drei Zapfen", `${D.map(([, , , , d], i) => `<g class="o"><rect x="${4 + i * 67}" y="4" width="64" height="70" rx="10" class="fgp rand"/><g transform="translate(${36 + i * 67} 39)">${d(D[i][1])}</g></g>`).join("")}<g id="z"></g>${["Rot", "Grün", "Blau"].map((n, i) => T(100 + i * 70, 198, n, "klein mitte fett")).join("")}`);
            const z = zeile(el), nimm = (i) => { $$(s, ".o").forEach((g, j) => setze(g.firstElementChild, { class: `${i === j ? "fd" : "fgp"} rand`, "stroke-width": "" , style: i === j ? "stroke-width:4px" : "" })); $(s, "#z").innerHTML = D[i][2].map((v, j) => zapfen(100 + j * 70, 180, j, v)).join(""); z.innerHTML = `<b>${D[i][0]}:</b> ${D[i][3]}`; };
            tippbar(s, ".o", nimm); nimm(0);
            zeile(el, "Tipp die Dinge an. Vereinfacht, in echt überschneiden sich die Sorten Rot und Grün stärker.");
          },
        },
        {
          h: "Im Dunkeln wird alles grau",
          t: ["Zapfen brauchen viel Licht. In der Nacht melden sie fast nichts mehr. Dann übernehmen andere Sehzellen, die <b>Stäbchen</b>. Ihnen reicht ganz wenig Licht.",
            "Warum siehst du dann keine Farben? Von den Stäbchen gibt es nur eine Sorte. Wo es nichts zu vergleichen gibt, gibt es auch keine Farbe, nur hell und dunkel. Darum sind in der Nacht alle Katzen grau. Probier es am Abend mit bunten Socken in einem fast finsteren Zimmer."],
          g(el) {
            const D = OBST.slice(0, 4), G = ["#3d4148", "#8d939c", "#4d535c", "#5f6670"];
            const s = bild(el, 340, 206, "Bunte Dinge verlieren im Dunkeln ihre Farbe, statt der Zapfen melden die Stäbchen", `<rect id="h" x="4" y="4" width="332" height="84" rx="10" class="rand"/><g id="o"></g><g id="z"></g>${T(90, 200, "Zapfen", "klein mitte fett")}${T(252, 200, "Stäbchen", "klein mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Licht", min: 0, max: 10, wert: 10, text: (w) => (w > 6 ? "heller Tag" : w > 2 ? "Dämmerung" : "Nacht") }, (w) => {
              const q = grenze(1 - (w - 1) / 7, 0, 1), za = 1 - q, st = grenze((8 - w) / 4, 0, 1);
              setze($(s, "#h"), { fill: misch("#eaf4fb", "#1b2028", 1 - w / 10) });
              $(s, "#o").innerHTML = D.map(([, c, , , d], i) => `<g transform="translate(${46 + i * 83} 46) scale(1.1)">${d(misch(c, G[i], q))}</g>`).join("");
              $(s, "#z").innerHTML = [0, 1, 2].map((j) => `<g transform="translate(${50 + j * 40} 180) scale(.9 1.1)">${zapfen(0, 0, j, za * 0.8)}</g>`).join("") + [0, 1, 2, 3, 4, 5].map((j) => `<g transform="translate(${197 + j * 22} 180)"><rect x="-7" y="-68" width="14" height="68" rx="7" class="fgp"/><rect x="-7" y="${f1(-68 * 0.8 * st)}" width="14" height="${f1(68 * 0.8 * st)}" rx="6" class="fl"/><rect x="-7" y="-68" width="14" height="68" rx="7" fill="none" class="rand"/></g>`).join("");
              z.innerHTML = w > 6 ? "Viel Licht: Die <b>Zapfen</b> melden, du siehst Farben." : w > 2 ? "Die Zapfen werden leiser, die <b>Stäbchen</b> übernehmen. Die Farben verblassen." : "Nur noch die <b>Stäbchen</b> melden. Alles ist grau.";
            });
            zeile(el, "Vereinfacht. Die Füllung zeigt, wie viel die Zellen zum Bild beitragen. Im Auge sind es rund 20-mal mehr Stäbchen als Zapfen.");
          },
        },
        {
          h: "Ins Gehirn kommt kein Bild",
          t: ["Die Meldungen laufen durch ein Kabel aus Nervenfasern hinten aus dem Auge hinaus. Es heißt <b>Sehnerv</b>. Durch dieses Kabel läuft kein Licht und auch kein fertiges Bild. Es sind nur schwache elektrische Signale.",
            "Sie kommen ganz hinten im Kopf an, in einem Teil des Gehirns, der fürs Sehen da ist. Dort wird ausgewertet: Wo ist eine Kante? Was bewegt sich? Welche Farbe ist das? Erst jetzt siehst du etwas. Das Auge sammelt nur, sehen tut das Gehirn."],
          g(el) {
            const s = bild(el, 340, 212, "Kopf von der Seite, Signale laufen vom Auge zum hinteren Teil des Gehirns", `<g class="zu"></g><path class="fd rand" d="M128 216V184Q96 190 92 174L94 160Q84 156 88 148L76 138Q72 132 82 122Q88 112 86 92C88 36 140 12 196 14C262 16 304 60 298 116Q294 154 262 170V216Z"/><path id="g" class="fp rand" d="M124 92C112 56 150 34 192 34C244 34 282 66 278 104C276 128 250 136 226 128C200 142 168 128 152 118C136 118 126 106 124 92Z"/><path id="h" class="rand" d="M246 58C270 72 282 90 278 106C276 126 254 134 234 129Q252 96 246 58Z"/><path class="lt" d="M150 62Q166 52 178 64T206 62M164 92Q180 82 192 94T222 88"/>
              <path id="n" class="lt fett" d="M122 108C160 118 210 124 254 102"/>${auge(104, 104, 0.86)}<g id="p" class="voll"></g><g id="l"></g>`);
            const z = zeile(el), n = $(s, "#n"), L = n.getTotalLength();
            regler(el, { name: "Weg", min: 0, max: 20, wert: 3, text: (w) => (w < 7 ? "vor dem Auge" : w < 17 ? "im Sehnerv" : "im Gehirn") }, (w) => {
              const licht = w < 7, da = w > 16;
              $(s, "#l").innerHTML = licht ? pfeil(8 + w * 2, 104, 30 + w * 8.5, 104, "la fett", 12) : "";
              $(s, "#p").innerHTML = !licht && !da ? [0, 1, 2].map((i) => { const k = grenze((w - 7) / 9 - i * 0.09, 0, 1), q = n.getPointAtLength(L * k); return `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="7" class="fb rand"/>`; }).join("") : "";
              setze($(s, "#h"), { class: `${da ? "fb" : "fp"} rand` });
              z.innerHTML = licht ? "Draußen ist es noch <b>Licht</b>." : !da ? "Die Sehzellen haben aus dem Licht <b>elektrische Signale</b> gemacht." : "Hinten im Gehirn werden die Meldungen ausgewertet. <b>Jetzt siehst du.</b>";
            });
            zeile(el, "Schematisch. Unterwegs gibt es noch eine Schaltstelle, sie ist hier weggelassen.");
          },
        },
        {
          h: "Warum du nicht verkehrt siehst",
          t: ["Das Bild auf der Netzhaut steht auf dem Kopf. Warum merkst du davon nichts? Weil niemand in deinem Kopf sitzt und dieses Bild anschaut. Im Gehirn kommen ja nur Meldungen an.",
            "Und das Gehirn kann jede Meldung einem Platz zuordnen. Melden die Sehzellen ganz unten im Auge etwas Grünes, heißt das: Draußen ist oben etwas Grünes. So kommt jede Meldung gleich an die richtige Stelle. Du siehst die Welt aufrecht."],
          g(el) {
            const s = bild(el, 340, 214, "Links das verkehrte Bild auf der Netzhaut, rechts setzt das Gehirn es richtig zusammen", `<clipPath id="auge-hirn"><rect id="c" x="200" y="0" width="136"/></clipPath><rect x="8" y="26" width="120" height="156" rx="8" class="fp rand"/><g transform="translate(68 104) scale(-1.2)">${baum()}</g><rect x="212" y="26" width="120" height="156" rx="8" class="fp rand"/><g clip-path="url(#auge-hirn)"><g transform="translate(272 104) scale(1.2)">${baum()}</g></g><rect id="a" x="8" width="120" height="26" class="lb fett"/><rect id="b" x="212" width="120" height="26" class="lb fett"/><g id="p"></g>${T(68, 16, "Netzhaut", "klein mitte fett")}${T(272, 16, "im Gehirn", "klein mitte fett")}${T(170, 206, "unten wird oben", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Meldungen", min: 1, max: 6, wert: 1, text: (w) => `${w} von 6` }, (w) => {
              const a = 26 + (6 - w) * 26, b = 26 + (w - 1) * 26;
              setze($(s, "#a"), { y: a }); setze($(s, "#b"), { y: b }); setze($(s, "#c"), { height: b + 26 }); $(s, "#p").innerHTML = pfeil(134, a + 13, 204, b + 13, "lb fett", 13);
              z.innerHTML = w === 1 ? "Die Zellen ganz <b>unten</b> melden Grün. Im Gehirn heißt das: <b>oben</b> ist Grün." : w < 6 ? "Reihe für Reihe kommt jede Meldung <b>an ihren richtigen Platz</b>." : "Alles zugeordnet: Der Baum steht <b>aufrecht</b>.";
            });
            zeile(el, "Nur ein Denkmodell. Im Gehirn entsteht nirgends wirklich ein gemaltes Bild.");
          },
        },
      ],
      merk: "Sehzellen melden nur, wie viel Licht bei ihnen ankommt. Zapfen liefern die Farben, Stäbchen das Sehen im Dunkeln. Erst das Gehirn macht daraus das, was du siehst.",
      frage: { f: "Ein Tier hat in den Augen nur eine einzige Sorte Sehzellen. Was kann es vermutlich nicht?", a: ["Farben unterscheiden", "Hell von dunkel trennen", "Bewegungen erkennen"], r: 0, w: "Farbe entsteht erst durch den Vergleich verschiedener Sorten. Mit nur einer Sorte gibt es bloß viel oder wenig Licht, wie bei deinen Stäbchen in der Nacht." },
    },
    {
      titel: "Was siehst du alles nicht?",
      schritte: [
        {
          h: "Genau siehst du nur einen Fleck",
          t: ["Dein Blick ist wie eine Taschenlampe im finsteren Zimmer. Genau erkennst du nur, was im Lichtkegel liegt. Dieser Fleck ist klein, ungefähr so groß wie dein Daumennagel am ausgestreckten Arm.",
            "Rundherum siehst du schon auch etwas, aber nur grob. Glaubst du nicht? Mach den Versuch im Bild. Schau fest auf den Punkt und versuch, die Buchstaben daneben zu lesen, ohne hinzuschauen. Je weiter weg sie sind, desto schlechter geht es."],
          g(el) {
            const s = bild(el, 340, 96, "Punkt links, daneben drei Buchstaben in wählbarem Abstand", `<circle cx="26" cy="48" r="8" class="fa rand voll"/><text id="t" y="55" class="mittel mitte fett" style="letter-spacing:4px"></text>`);
            const z = zeile(el), AB = "AEFHKLNRSTXZ"; let uhr = 0, x = 90;
            const neu = () => { const a = [...AB].sort(() => Math.random() - 0.5); $(s, "#t").textContent = a.slice(0, 3).join(""); };
            neu();
            regler(el, { name: "Abstand", min: 0, max: 10, wert: 1, text: (w) => (w < 3 ? "nah" : w < 7 ? "weiter weg" : "weit weg") }, (w) => { clearTimeout(uhr); x = 70 + w * 23; setze($(s, "#t"), { x }); if (!$(s, "#t").textContent.trim()) neu(); z.innerHTML = "Schau auf den <b>Punkt</b> und drück auf „Neue Buchstaben“."; });
            knopf(el, "Neue Buchstaben", () => { clearTimeout(uhr); $(s, "#t").textContent = ""; z.innerHTML = "Schau <b>nur auf den Punkt</b>. Gleich kommen neue Buchstaben."; uhr = setTimeout(() => { if (!el.isConnected) return; neu(); z.innerHTML = "Kannst du sie lesen, <b>ohne hinzuschauen</b>? Schieb sie dann weiter weg."; }, 1500); });
          },
        },
        {
          h: "Am Rand teilen sich viele eine Leitung",
          t: ["Warum ist das so? Aus Teil 2 kennst du die Sehzellen. Jede meldet dem Gehirn, wie viel Licht bei ihr ankommt. In der Mitte der Netzhaut hat jede ihre eigene Leitung. Das Gehirn weiß also genau, von wo die Meldung kommt.",
            "Weiter außen hängen bis zu 50 Sehzellen gemeinsam an einer Leitung. Meldet sich eine davon, erfährt das Gehirn nur: Irgendwo in dieser Gruppe war Licht. Wo genau, geht verloren. Darum ist das Bild am Rand grob."],
          g(el) {
            const X = (i) => 20 + i * 25, grp = (i) => (i < 5 ? [0, 4] : i > 7 ? [8, 12] : [i, i]);
            const s = bild(el, 340, 214, "Sehzellen mit Leitungen: in der Mitte hat jede eine eigene, außen teilen sich fünf eine", `<g id="l"></g>${Array.from({ length: 13 }, (_, i) => `<rect class="z fp rand" x="${X(i) - 9}" y="46" width="18" height="34" rx="8"/>`).join("")}<path id="s" class="fa rand" d="M-6 2H6V20H13L0 38L-13 20H-6Z"/><g id="u"></g>${T(170, 208, "Das erfährt das Gehirn", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Licht trifft", min: 0, max: 12, wert: 1, text: (w) => (w < 5 || w > 7 ? "den Rand" : "die Mitte") }, (w) => {
              const g = grp(w);
              setze($(s, "#s"), { transform: `translate(${X(w)} 2)` }); $$(s, ".z").forEach((c, i) => setze(c, { class: `z ${i === w ? "fa" : "fp"} rand` }));
              $(s, "#l").innerHTML = Array.from({ length: 13 }, (_, i) => { const [a, b] = grp(i), m = (X(a) + X(b)) / 2, an = i === w; return `<path class="${an ? "lb fett" : "lt"}" d="M${X(i)} 80V${a === b ? 160 : 92}L${m} ${a === b ? 160 : 124}V160"/>`; }).sort((a, b) => a.includes("fett") - b.includes("fett")).join("");
              $(s, "#u").innerHTML = [[0, 4], [5, 5], [6, 6], [7, 7], [8, 12]].map(([a, b]) => `<rect x="${X(a) - 10}" y="160" width="${X(b) - X(a) + 20}" height="28" rx="5" class="${a === g[0] ? "fb" : "fp"} rand"/>`).join("");
              z.innerHTML = g[0] === g[1] ? "Eigene Leitung: Das Licht war <b>genau hier</b>." : "Gemeinsame Leitung: Das Licht war <b>irgendwo in dieser Gruppe</b>.";
            });
            zeile(el, "Vereinfacht mit fünf statt bis zu 50 Zellen je Leitung.");
          },
        },
        {
          h: "Deine Augen springen ständig",
          t: ["Warum kommt dir trotzdem alles scharf vor? Weil du die Taschenlampe dauernd weiterbewegst. Deine Augen springen von einer Stelle zur nächsten, ohne dass du daran denkst. Das Gehirn baut aus den scharfen Stücken ein Ganzes.",
            "Die Sprünge selbst blendet es aus. Schau im Spiegel abwechselnd in dein linkes und in dein rechtes Auge: Du siehst keine Bewegung. Wer neben dir steht, sieht sie sofort."],
          g(el) {
            const s = bild(el, 340, 166, "Landschaft, nur rund um den Blickpunkt fein", `<g id="m" shape-rendering="crispEdges"></g><circle id="k" cy="88" r="29" class="lt dick"/>`), z = zeile(el);
            regler(el, { name: "Blick", min: 30, max: 310, schritt: 5, wert: 170, text: (w) => (w < 100 ? "links" : w < 235 ? "Mitte" : "rechts") }, (b) => {
              let o = "";
              const teil = (x, y, g) => {
                const d = Math.hypot(x + g / 2 - b, y + g / 2 - 88);
                if (g > 2.5 && d < [0, 30, 46, 76, 140][Math.round(Math.log2(g / 2.5))] + g * 0.4) { const h = g / 2; teil(x, y, h); teil(x + h, y, h); teil(x, y + h, h); teil(x + h, y + h, h); return; }
                const c = [0, 0, 0]; for (let i = 1; i < 6; i += 2) for (let j = 1; j < 6; j += 2) { const f = LAND(x + (g * i) / 6, y + (g * j) / 6); [1, 3, 5].forEach((q, n) => { c[n] += parseInt(f.slice(q, q + 2), 16) / 9; }); }
                o += `<rect x="${x}" y="${y + 3}" width="${g + 0.3}" height="${g + 0.3}" fill="rgb(${c.map(Math.round).join(",")})"/>`;
              };
              for (let x = 10; x < 330; x += 40) for (let y = 0; y < 160; y += 40) teil(x, y, 40);
              $(s, "#m").innerHTML = o; setze($(s, "#k"), { cx: b });
              z.innerHTML = b < 90 ? "Jetzt erkennst du die <b>Äpfel am Baum</b>, den Rest nur grob." : b > 245 ? "Jetzt erkennst du das <b>Auto</b>, den Rest nur grob." : "Nur <b>im Kreis</b> ist das Bild fein. Wandere mit dem Blick, dann kennst du bald alles.";
            });
            zeile(el, "Vereinfacht. In echt wird es nach außen hin fließend gröber.");
          },
        },
        {
          h: "An einer Stelle siehst du gar nichts",
          t: ["Irgendwo muss der Sehnerv, also das Kabel zum Gehirn, aus dem Auge hinaus. Genau dort ist kein Platz für Sehzellen. Diese Stelle heißt <b>blinder Fleck</b>.",
            "So findest du ihn: Linkes Auge zu, mit dem rechten fest auf das Kreuz schauen. Halt das Handy etwa 40 Zentimeter weg und komm langsam näher. Meistens verschwindet der Punkt irgendwo zwischen 20 und 10 Zentimetern. Gehst du noch näher, taucht er wieder auf."],
          g(el) {
            const s = bild(el, 340, 132, "Kreuz und Punkt für den Versuch", `<path id="k" class="lt fett"/><circle id="p" cy="66" r="13" class="fa"/>`), z = zeile(el);
            wahl(el, ["Rechtes Auge", "Linkes Auge"], (i) => { const k = i ? 296 : 44; setze($(s, "#k"), { d: `M${k - 14} 66H${k + 14}M${k} 52V80` }); setze($(s, "#p"), { cx: i ? 48 : 292 }); z.innerHTML = `${i ? "Rechtes" : "Linkes"} Auge zu, das ${i ? "linke" : "rechte"} schaut <b>nur auf das Kreuz</b>. Komm langsam näher und achte nebenbei auf den Punkt.`; });
            zeile(el, "Auf einem größeren Bildschirm brauchst du mehr Abstand.");
          },
        },
        {
          h: "Das Gehirn malt das Loch zu",
          t: ["Ist der Punkt verschwunden, siehst du dort kein schwarzes Loch, sondern einfach den Hintergrund. Das Gehirn bekommt von dieser Stelle keine Meldung. Also tut es so, als wäre dort dasselbe wie rundherum.",
            "Im Alltag fällt das nicht auf. Hast du beide Augen offen, sieht das zweite, was dem ersten entgeht. Was du siehst, ist also kein Foto. Dein Gehirn baut es zusammen: aus kleinen scharfen Flecken, vielen Sprüngen und ein bisschen Raten."],
          g(el) {
            const himmel = (y) => `<rect x="4" y="${y}" width="332" height="84" rx="8" fill="#bfe0f5" class="rand"/>${[30, 120, 262].map((x, i) => `<path d="M${x} ${y + 72}q0 -10 12 -10q4 -10 16 -8q14 -2 14 10q10 0 8 8Z" fill="#fff"/>`).join("")}`, vogel = (id) => `<g id="${id}"><path transform="scale(.75)" d="M-20 -8Q-8 -14 0 0Q8 -14 20 -8Q8 -6 0 8Q-8 -6 -20 -8Z" fill="#23272e"/></g>`;
            const s = bild(el, 340, 220, "Oben fliegt ein Vogel, unten sieht man, was davon im Kopf ankommt", `<clipPath id="auge-fleck"><path clip-rule="evenodd" d="M0 120H340V220H0ZM176 170a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z"/></clipPath>${T(6, 14, "Das ist da", "klein fett")}${himmel(20)}${vogel("a")}<circle cx="206" cy="58" r="30" fill="none" stroke="#23272e" stroke-width="2.5" stroke-dasharray="5 5"/>${T(6, 126, "Das siehst du", "klein fett")}${himmel(132)}<g clip-path="url(#auge-fleck)">${vogel("b")}</g>`);
            const z = zeile(el);
            regler(el, { name: "Vogel", min: 0, max: 23, wert: 4, text: (w) => (w < 11 ? "noch davor" : w < 19 ? "beim Kreis" : "vorbei") }, (w) => {
              const x = 28 + w * 12, d = Math.abs(x - 206), weg = d < 15;
              setze($(s, "#a"), { transform: `translate(${x} 58)` }); setze($(s, "#b"), { transform: `translate(${x} 170)` });
              z.innerHTML = weg ? "Der Vogel ist da, aber du siehst <b>nur Himmel</b>. Das Gehirn hat das Loch zugemalt." : d < 46 ? "Der Vogel berührt den blinden Fleck. Was darin liegt, <b>fehlt dir</b>." : x < 206 ? "Der Kreis ist dein blinder Fleck. Lass den Vogel <b>hineinfliegen</b>." : "Der Vogel ist vorbei am blinden Fleck und <b>wieder zu sehen</b>.";
            });
            zeile(el, "Gezeichnet für ein einzelnes Auge, das stillhält.");
          },
        },
      ],
      paare: [["Pupille", "Das Loch, durch das Licht ins Auge kommt"], ["Zapfen", "Melden Farben, brauchen aber viel Licht"], ["Stäbchen", "Sehen auch im Dunkeln, aber ohne Farbe"], ["Blinder Fleck", "Hier geht das Kabel zum Gehirn hinaus"]],
      merk: "Genau siehst du nur in der Mitte, und wo der Sehnerv hinausgeht, gar nichts. Die Augen springen ständig, und das Gehirn füllt auf, was fehlt.",
      frage: { f: "Ein Auge ist zu. Auf einer gestreiften Tapete klebt ein kleiner Knopf, genau in deinem blinden Fleck. Was siehst du dort?", a: ["Einen verschwommenen Knopf", "Einfach weiter Streifen", "Ein kleines schwarzes Loch"], r: 1, w: "Von dieser Stelle kommt keine Meldung. Das Gehirn füllt sie mit dem auf, was rundherum ist, also mit Streifen." },
    },
  ],
  quellen: [
    ["Planet Wissen: Der Aufbau des Auges", "https://www.planet-wissen.de/natur/sinne/sehen/index.html"],
    ["Curcio und andere (1990): Human photoreceptor topography", "https://pubmed.ncbi.nlm.nih.gov/2324310/"],
    ["OpenStax Anatomy and Physiology: Sensory Perception, Kapitel Sehen", "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception"],
    ["Helsana: Das Auge, Aufbau und Funktion", "https://www.helsana.ch/de/blog/koerper/koerperwissen/auge-aufbau.html"],
    ["Strahlengang und Abstand beim Versuch mit dem blinden Fleck: eigene Rechnung", ""],
  ],
};
