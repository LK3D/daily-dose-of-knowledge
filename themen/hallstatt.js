import { $, $$, bild, zeile, regler, wahl, setze, tippbar, lauf, wuerfel, grenze, pfeil, T } from "../grafik.js";

// Vereinfachte Küsten aus Längen- und Breitengraden.
const px = ([l, b]) => [(l + 13) * 5.9, (59 - b) * 8.3];
const land = (p) => `M${p.map((q) => px(q).map((n) => n.toFixed(1)).join(" ")).join("L")}Z`;
const KUESTEN = [
  [[-5.6, 36], [-6.4, 36.8], [-8.9, 37], [-9.5, 38.7], [-8.8, 41.2], [-9.2, 43.1], [-7.7, 43.8], [-3.8, 43.5], [-1.6, 43.4], [-1.2, 44.7], [-1.2, 46.1], [-2.5, 47.3], [-4.7, 48], [-4.6, 48.6], [-1.6, 48.7], [-1.8, 49.7], [0.1, 49.5], [1.6, 50.9], [3.5, 51.4], [4.6, 52.9], [7, 53.5], [8.6, 53.9], [8.1, 55.6], [8.2, 57], [10.6, 57.7], [10.9, 56.3], [9.8, 55.2], [11, 54.2], [12.5, 54.4], [14.2, 53.9], [16.5, 54.5], [18.6, 54.7], [19.4, 54.3], [20, 54.9], [21.1, 55.7], [21, 57], [22.6, 57.7], [24.2, 57], [24.4, 58.3], [23.5, 59.2], [24, 61], [47, 61], [47, 27], [-15, 27], [-10, 29.5], [-9.8, 31], [-7.6, 33.6], [-5.9, 35.8], [-2.9, 35.3], [0, 35.9], [3, 36.8], [7.5, 37], [9.8, 37.3], [11, 37], [10.2, 34.3], [11.2, 33.2], [15.2, 32.3], [19.2, 30.3], [20.1, 32], [21.7, 32.9], [25, 31.6], [29, 30.9], [31, 31.6], [34.2, 31.3], [35.1, 33], [35.9, 35.5], [36.1, 36.7], [34, 36.3], [32.5, 36.1], [30.6, 36.8], [28.2, 36.7], [26.3, 38.4], [26.9, 39.4], [26.2, 40], [28.9, 40.9], [31.4, 41.3], [35, 42], [38.5, 41], [41.5, 41.6], [39.3, 43.8], [37.3, 45], [35.4, 45], [33.6, 44.5], [32.8, 45.5], [33.5, 46.1], [30.7, 46.4], [29.6, 45.2], [28.6, 43.8], [27.7, 42.5], [28.9, 41.2], [26.1, 40.6], [24, 40.8], [22.9, 40.4], [22.9, 39.2], [24, 38], [23.1, 36.5], [21.7, 36.8], [21.2, 38.2], [19.4, 40.5], [19.5, 41.8], [16.4, 43.5], [14.8, 45], [13.7, 44.9], [13.7, 45.7], [12.3, 45.3], [12.4, 44.2], [13.6, 43.6], [14.3, 42.4], [16.1, 41.8], [18.5, 40.2], [16.9, 40.5], [17.1, 39], [15.7, 37.9], [16.1, 38.8], [15.6, 40], [14.2, 40.8], [12.3, 41.7], [10.4, 43.2], [8.9, 44.4], [7.5, 43.8], [6.2, 43.1], [4.5, 43.4], [3.1, 43.1], [3.2, 41.9], [0.7, 40.8], [-0.3, 39.4], [0.2, 38.7], [-0.7, 37.6], [-2.2, 36.7], [-4.4, 36.7]],
  [[5, 62], [5.2, 60], [5.6, 58.8], [7, 58], [8.5, 58.3], [10.5, 59.3], [11.3, 58.9], [12, 57.5], [12.9, 55.5], [14.2, 55.4], [16.3, 56.6], [16.8, 58.5], [18.8, 59.8], [18, 62]],
  [[-5.5, 50.1], [-3.5, 50.3], [1.3, 51.2], [1.7, 52.7], [0.2, 53.2], [-1.5, 55], [-2, 57.6], [-4, 57.7], [-3.2, 58.6], [-5, 58.6], [-5.6, 56.3], [-4.9, 54.8], [-3.1, 54], [-4.5, 53.2], [-4.3, 52.2], [-5.2, 51.8], [-3, 51.4]], [[-6, 52.2], [-6.1, 54.5], [-8, 55.2], [-10, 54.1], [-10.2, 52], [-8, 51.7]],
  [[12.45, 37.9], [13.3, 38.2], [15.6, 38.2], [15.1, 36.7]], [[8.2, 40.9], [9.2, 41.2], [9.7, 40.3], [9.5, 39.1], [8.5, 39]], [[8.6, 42.4], [9.4, 43], [9.5, 42], [9.1, 41.4]], [[23.5, 35.5], [26.3, 35.3], [26.2, 35], [23.5, 35.1]], [[32.3, 35], [34.5, 35.6], [33.8, 34.8], [32.6, 34.6]],
].map((p) => `<path class="fd rand" d="${land(p)}"/>`).join("");


/* ---- Bausteine, die in mehreren Bildern gleich aussehen ----
   Salz und Ton haben echte Farben, Wasser ist fb, Bakterien sind fa, Leder ist fc. */
const TON = "#bd8a60", SALZ = "#fbfaf5", DUNKEL = "fill:#1b2028", f1 = (n) => n.toFixed(1);
const kristall = (x, y, g = 9, w = 0) => `<rect x="${-g / 2}" y="${-g / 2}" width="${g}" height="${g}" fill="${SALZ}" class="rand" transform="translate(${f1(x)} ${f1(y)}) rotate(${w.toFixed(0)})"/>`;
const schuh = `<path class="fc rand" d="M-46 -34H-14L-10 -14Q8 -6 30 0Q46 4 46 16V22H-46Z"/><path class="lt" d="M-30 -34V-10M-12 -20L-24 -12M-6 -12L-18 -4M2 -8L-8 2"/><path class="lt dick" d="M-46 22H46"/>`;
const dampf = (x, y) => `<path class="lb dick" d="M${x} ${y}q-6 -7 0 -14t0 -14"/>`;
const spanholz = `<path class="fp rand" d="M-22 42L14 -38L19 -36L-16 45ZM-10 46L10 -40L15 -39L-4 48ZM2 48L4 -42H9L8 48Z"/>`, flamme = `<path class="fa" d="M6 -38c-14 -10 2 -20 -2 -32c16 8 20 24 8 32Z"/>`;
const kappe = `<path class="fc rand" d="M-31 6Q-32 -32 0 -32T31 6Q0 16 -31 6Z"/><path class="lt" d="M0 -32V11M-15 -27Q-20 -10 -18 9M15 -27Q20 -10 18 9"/>`;

const balken = (x, y) => `<path class="fp rand" d="M${82 + x} ${84 + y}H${98 + x}L${262 + x} ${184 + y}V${192 + y}H${248 + x}Z"/>`; // Wange der Stiege
const STIEGE = `${balken(48, -20)}${Array.from({ length: 8 }, (_, i) => `<path class="${i % 2 ? "fp" : "fd"} rand" d="M${92 + i * 19} ${92 + i * 11.4}l48 -20h17l-48 20Z"/>`).join("")}${balken(0, 0)}`;
export const karte = {
  id: "hallstatt", kat: "geschichte", titel: "Was lag im Salzberg von Hallstatt?", kurz: "Hallstatt",
  deckel: `<path class="fd rand" d="M8 178L64 58L88 88L122 20L192 178Z"/><path class="fp rand" d="M122 20L99 66L112 60L122 74L132 58L145 72Z"/><path class="fnacht rand" d="M46 178V130Q46 86 98 86T150 130V178Z"/><path class="fc rand" d="M56 178V162H76V146H96V130H116V114H142V178Z"/><path class="fa rand" d="M72 118c-12 -10 0 -20 -2 -30c14 8 18 22 8 30Z"/>`,
};

export default {
  einstieg: "Vor rund 3.000 Jahren ließen Bergleute im Salzberg von Hallstatt ihren Müll liegen: Schuhe, Mützen, sogar Essensreste. Vieles davon gibt es heute noch. Wie geht das? Und was macht Salz überhaupt in einem Berg?",
  schaetz: { f: "Im Berg steht eine Holzstiege. Vor wie vielen Jahren wurden die Bäume dafür gefällt?", min: 100, max: 6000, schritt: 10, r: 3370, e: "Jahre", w: "Vor rund 3.370 Jahren, also 1344 und 1343 v. Chr. Das verraten die Jahresringe im Holz. Warum sie nie verrottet ist, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Wie kommt Salz in einen Berg?",
      schritte: [
        {
          h: "Wasser verschwindet, Salz bleibt",
          t: ["Rühr Salz in ein Glas Wasser, leer etwas davon auf einen Teller und stell ihn in die Sonne. Nach ein paar Tagen ist der Teller trocken. Am Boden klebt eine weiße Kruste.",
            "Das Wasser ist in die Luft gegangen, es ist <b>verdunstet</b>. Das Salz kann das nicht, es bleibt liegen. Mit so einem Teller beginnt auch die Geschichte vom Salzberg. Er war nur viel größer."],
          g(el) {
            const r = wuerfel(5), P = Array.from({ length: 34 }, (_, i) => [(i + 0.5) / 34, r(), r() * 80]);
            const s = bild(el, 340, 176, "Ein Teller mit Salzwasser trocknet in der Sonne", `<circle cx="296" cy="36" r="19" class="fc rand"/><path class="lc dick" d="M296 9V3M269 36H263M277 17L273 13M315 17L319 13M323 36H329M277 55L273 59"/><path id="w" class="fb"/><g id="k" class="voll"></g><path class="fd rand" d="M34 82H52L96 144H244L288 82H306L254 158H86Z"/><g id="d"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 2, text: (w) => (w === 0 ? "gerade eingefüllt" : w < 10 ? "es verdunstet" : "trocken") }, (w) => {
              const y = 92 + 52 * (w / 10), xl = (v) => 52 + (44 * (v - 82)) / 62, a = xl(y), b = 340 - a;
              setze($(s, "#w"), { d: w === 10 ? "" : `M${f1(a)} ${f1(y)}H${f1(b)}L244 144H96Z` });
              $(s, "#k").innerHTML = P.map(([u, v, d]) => { const ky = Math.min(139, y + 7 + (137 - y - 7) * v), l = xl(ky) + 7; return kristall(l + (340 - 2 * l) * u, ky, 8, d); }).join("");
              $(s, "#d").innerHTML = w > 0 && w < 10 ? [120, 170, 220].map((x) => dampf(x, y - 8)).join("") : "";
              z.innerHTML = w === 0 ? "Salzwasser: Das Salz ist überall im Wasser verteilt." : w < 10 ? "Das Wasser geht in die Luft und wird weniger. Das Salz wird <b>nicht weniger</b>." : "Das Wasser ist weg. <b>Das ganze Salz</b> liegt noch am Teller.";
            });
            zeile(el, "Im Wasser wäre das Salz unsichtbar. Hier ist es als Kästchen gezeichnet.");
          },
        },
        {
          h: "Eine Meeresbucht als Riesenteller",
          t: ["Vor rund 250 Millionen Jahren gab es die Alpen noch nicht. Wo sich ihr Gestein bildete, war Meer. Eine Bucht war vom offenen Wasser fast abgeschnitten. Nur über eine flache Stelle kam etwas nach.",
            "In der Hitze verdunstete das Wasser in der Bucht, das Salz blieb am Boden liegen. Dann floss neues Meerwasser nach, und alles begann von vorne. Ein Teller Salzwasser gibt nur eine dünne Kruste. Viele Füllungen übereinander geben eine dicke Schicht."],
          g(el) {
            const s = bild(el, 340, 196, "Bucht neben dem Meer, am Boden wächst eine Salzschicht", `<g class="zu"></g><circle cx="296" cy="32" r="18" class="fc rand"/><path class="lc dick" d="M296 7V1M271 32H265M278 14L274 10M314 14L318 10M321 32H327"/>
              <rect x="-4" y="84" width="96" height="116" class="fb"/><rect id="w" x="92" width="252" class="fb"/><path id="sa" fill="${SALZ}" class="rand"/><path class="fd rand" d="M-4 172Q40 168 62 142Q78 92 94 92T124 176H344V200H-4Z"/><path id="f" class="lb sehrfett" d="M62 86Q96 74 124 104"/><g id="d"></g>${T(34, 74, "Meer", "mitte fett")}${T(222, 40, "Bucht", "mitte fett")}<text id="t" x="230" y="170" class="klein mitte fett" style="${DUNKEL}"></text>`);
            const z = zeile(el);
            regler(el, { name: "Füllung", min: 0, max: 99, wert: 12, text: (w) => `zum ${Math.floor(w / 20) + 1}. Mal` }, (w) => {
              const q = Math.floor(w / 20), p = (w % 20) / 19, neu = p < 0.16, h = 9 * (q + grenze((p - 0.16) * 1.3, 0, 1)), bo = 176 - h, tief = neu ? 88 : 88 + (bo - 88) * grenze((p - 0.16) / 0.84, 0, 1);
              setze($(s, "#sa"), { d: h < 1 ? "" : `M${f1(124 - h * 0.28)} ${f1(bo)}H346V178H124Z` }); setze($(s, "#w"), { y: f1(tief), height: f1(Math.max(0, 177 - tief)) }); setze($(s, "#f"), { opacity: neu ? 1 : 0 });
              $(s, "#d").innerHTML = !neu && p < 0.97 ? [170, 225, 280].map((x) => dampf(x, tief - 7)).join("") : ""; $(s, "#t").textContent = h > 20 ? "Salz" : "";
              z.innerHTML = neu ? "Vom Meer fließt <b>neues Salzwasser</b> in die Bucht." : p < 0.97 ? "Das Wasser verdunstet, am Boden sammelt sich <b>Salz</b>." : `Trocken. Die Salzschicht ist jetzt ${q ? "wieder ein Stück <b>dicker</b>" : "da, aber noch <b>dünn</b>"}.`;
            });
            zeile(el, "Vereinfacht. In echt dauerte das Millionen Jahre und lief nicht so gleichmäßig.");
          },
        },
        {
          h: "Ton macht den Deckel drauf",
          t: ["Salz löst sich in Wasser sofort wieder auf. Warum ist die Schicht dann noch da? Weil sie einen Deckel bekam. Feiner Schlamm legte sich darüber und wurde mit der Zeit zu festem Ton.",
            "Ton lässt kaum Wasser durch. Deshalb dichtet man damit auch Teiche ab, damit sie nicht auslaufen. Als später wieder das Meer darüber stand, kam das Wasser an das Salz nicht heran."],
          g(el) {
            const s = bild(el, 340, 184, "Wasser über einer Salzschicht, mit und ohne Deckel aus Ton", `<g class="zu"></g><rect id="w" x="-4" y="24" width="348" class="fb"/><path class="lp dick" d="M14 24q12 -7 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0"/><g id="k" class="voll"></g><rect id="sa" x="-4" width="348" fill="${SALZ}" class="rand"/><g id="to"><rect x="-4" y="84" width="348" height="26" fill="${TON}" class="rand"/><text x="170" y="102" class="mitte fett" style="${DUNKEL}">Ton</text></g><rect x="-4" y="156" width="348" height="34" class="fd rand"/>${T(170, 60, "Wasser", "mitte fett aufb")}<text id="t" x="170" class="mitte fett" style="${DUNKEL}">Salz</text>`);
            const z = zeile(el), r = wuerfel(8), P = Array.from({ length: 46 }, () => [r() * 330 + 5, r(), r() * 90]); let ohne = 0, w = 0;
            const mal = () => {
              const h = ohne ? 46 * (1 - w / 10) : 46, y = 156 - h;
              setze($(s, "#sa"), { y, height: Math.max(0.1, h), opacity: h < 1 ? 0 : 1 }); setze($(s, "#w"), { height: (ohne ? y : 84) - 24 }); setze($(s, "#to"), { opacity: ohne ? 0 : 1 });
              setze($(s, "#t"), { y: y + h / 2 + 5, opacity: h > 18 ? 1 : 0 });
              $(s, "#k").innerHTML = ohne ? P.slice(0, Math.round(w * 4.6)).map(([a, b, c]) => { const ky = 70 + (y - 78) * b; return ky > y - 4 ? "" : kristall(a, ky, 7, c); }).join("") : "";
              z.innerHTML = !ohne ? (w ? "Oben steht Wasser, aber es kommt <b>nicht durch</b>. Das Salz bleibt ganz." : "Der Ton liegt wie ein <b>Deckel</b> auf dem Salz. Lass Zeit vergehen.") : w === 0 ? "Ohne Deckel berührt das Wasser das Salz. Lass Zeit vergehen." : w < 10 ? "Das Salz <b>löst sich auf</b> und schwimmt davon." : "<b>Alles weg.</b> Ohne Deckel gäbe es hier kein Bergwerk.";
            };
            wahl(el, ["Mit Deckel", "Ohne Deckel"], (i) => { ohne = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 0, text: (v) => (v === 0 ? "am Anfang" : v < 6 ? "später" : "viel später") }, (v) => { w = v; mal(); });
          },
        },
        {
          h: "Der Meeresboden wird zum Berg",
          t: ["Jetzt liegt das Salz tief unter dem Meer. Wie kommt es in einen Berg? Leg ein Tuch auf den Tisch und schieb es mit beiden Händen zusammen. Es wirft Falten und wird in der Mitte hoch.",
            "So ähnlich ging es dem Meeresboden. Riesige Stücke der Erdkruste drückten ihn zusammen, ganz langsam, über Millionen Jahre. Die Schichten falteten sich, stiegen auf und nahmen das Salz mit. So entstanden die Alpen, und darum steckt heute Meersalz im Berg."],
          g(el) {
            const s = bild(el, 340, 206, "Schichten am Meeresboden werden zusammengeschoben und falten sich zu einem Berg", `<g class="zu"></g><rect id="w" x="-4" width="348" class="fb"/>${[0, 1, 2, 3].map((i) => `<path id="s${i}" class="${["fd", "", "", "fd"][i]} rand" ${i === 1 ? `fill="${SALZ}"` : i === 2 ? `fill="${TON}"` : ""}/>`).join("")}<path id="l" class="la rand"/><path id="r" class="la rand"/><text id="t1" class="klein fett" style="${DUNKEL}">Salz</text><text id="t2" class="klein fett" style="${DUNKEL}">Ton</text>`);
            const z = zeile(el), Y = [204, 172, 152, 134, 112], A = [0, 0.66, 0.84, 0.92, 1];
            regler(el, { name: "Zusammenschieben", min: 0, max: 20, wert: 0, text: (w) => (w === 0 ? "noch nicht" : w < 20 ? "es geht langsam" : "Alpen") }, (w) => {
              const q = w / 20, L = 34 + 30 * q, R = 340 - L, n = 60;
              const y = (i, u) => Y[i] - q * A[i] * (88 * Math.exp(-(((u - 0.5) / 0.24) ** 2)) + 13 * Math.sin(u * 21) * Math.exp(-(((u - 0.5) / 0.32) ** 2)));
              const rand = (i, um) => Array.from({ length: n + 1 }, (_, k) => { const u = (um ? n - k : k) / n; return `${f1(L + (R - L) * u)} ${f1(y(i, u))}`; }).join("L");
              [0, 1, 2, 3].forEach((i) => setze($(s, `#s${i}`), { d: `M${rand(i + 1)}L${rand(i, 1)}Z` }));
              setze($(s, "#w"), { y: 62 + 50 * q, height: 148 - 50 * q });
              const pf = (x, r) => `M${x} 148H${x + r * 12}V136L${x + r * 27} 155L${x + r * 12} 174V162H${x}Z`;
              setze($(s, "#l"), { d: pf(L - 31, 1), class: "fa rand" }); setze($(s, "#r"), { d: pf(R + 31, -1), class: "fa rand" });
              setze($(s, "#t1"), { x: L + 5, y: f1((y(1, 0.1) + y(2, 0.1)) / 2 + 4) }); setze($(s, "#t2"), { x: L + 5, y: f1((y(2, 0.1) + y(3, 0.1)) / 2 + 4) });
              z.innerHTML = w === 0 ? "Alles liegt flach <b>unter dem Meer</b>, das Salz zwischen den Schichten." : w < 8 ? "Von beiden Seiten wird geschoben. Der Boden <b>wirft Falten</b>." : w < 20 ? "Die Schichten ragen aus dem Meer. <b>Das Salz steigt mit auf.</b>" : "Ein Berg ist da, und in ihm steckt das <b>Salz aus dem Meer</b>.";
            });
            zeile(el, "Stark vereinfacht. In echt haben sich die Schichten auch übereinandergeschoben und vermischt.");
          },
        },
        {
          h: "Mit dem Pickel ins Innere",
          t: ["Durch das viele Schieben ist das Salz im Berg mit Ton und anderem Gestein verknetet. An der Oberfläche wäscht der Regen es aus. Wer viel Salz will, muss also hinein.",
            "In Hallstatt taten das Menschen spätestens vor 3.500 Jahren. Mit Pickeln aus Bronze, einem Metall aus Kupfer und Zinn, schlugen sie Brocken aus der Wand. Was kaputt oder verbraucht war, blieb im Berg liegen. Für uns ist das ein Glück, wie du in Teil 2 siehst."],
          g(el) {
            const P = [[206, 60], [238, 42], [272, 58], [306, 40], [218, 98], [252, 92], [288, 100], [318, 84], [208, 138], [242, 140], [276, 142], [310, 134]], stein = (x, y, k) => `<path ${k ? `class="${k} rand"` : `fill="${SALZ}" class="rand"`} d="M${x - 14} ${y + 6}L${x - 10} ${y - 10}L${x + 5} ${y - 14}L${x + 15} ${y - 2}L${x + 9} ${y + 13}L${x - 6} ${y + 14}Z"/>`;
            const H = [[140, 192], [166, 192], [192, 192], [153, 176], [179, 176], [166, 161], [218, 194], [205, 178], [192, 163], [179, 148], [231, 180], [244, 194]];
            const s = bild(el, 340, 214, "Bergmann schlägt mit dem Pickel Salzbrocken aus der Wand", `<rect x="4" y="6" width="332" height="204" rx="6" class="fnacht"/><path fill="${TON}" class="rand" d="M196 12H334V206H214L196 170L190 120L184 70Z"/><g id="p"></g><path class="fd rand" d="M4 204H336V210H4Z"/>
              <g transform="translate(-22 0)"><path class="fa rand" d="M84 204L88 152H112L118 204H106L101 172L96 204Z"/><path class="fb rand" d="M84 154L88 104Q100 94 114 104L116 154Z"/><circle cx="101" cy="82" r="14" class="fp rand"/><path class="fc rand" d="M86 80Q88 62 102 62T116 80Z"/><g id="arm"><path class="lc sehrfett" d="M106 116L176 82"/><path class="fa rand" d="M166 58Q186 74 192 104L180 92Q172 76 162 66Z"/><path class="lb sehrfett" d="M104 114L136 101"/></g></g><g id="h"></g>
              <g transform="translate(30 62) scale(.5)">${spanholz}${flamme}</g>`);
            const z = zeile(el);
            lauf(el, (t) => setze($(s, "#arm"), { transform: `rotate(${f1(-28 * Math.max(0, Math.sin(t * 2.6)) ** 2)} 104 114)` }));
            regler(el, { name: "Arbeit", min: 0, max: 12, wert: 2, text: (w) => `${w} Brocken` }, (w) => {
              $(s, "#p").innerHTML = P.map(([x, y], i) => stein(x, y, i < w ? "fnacht" : "")).join(""); $(s, "#h").innerHTML = H.slice(0, w).map(([x, y]) => stein(x, y, "")).join("");
              z.innerHTML = w === 0 ? "Die hellen Brocken in der Wand sind Salz, dazwischen steckt Ton." : w < 12 ? "Aus der Wand werden <b>Löcher</b>, am Boden wächst der Haufen." : "Hier ist alles heraus. Der Gang wird <b>tiefer in den Berg</b> getrieben.";
            });
            zeile(el, "Schematisch. Die brennenden Holzstäbe links waren ihre Lampe.");
          },
        },
      ],
      merk: "Meerwasser ist verdunstet, das Salz ist liegen geblieben. Ton hat es zugedeckt. Als die Alpen entstanden, kam es mit in den Berg.",
      frage: { f: "In einem heißen Land sperrt jemand ein flaches Becken mit Meerwasser ab. Was liegt nach einigen Wochen am Boden?", a: ["Nichts, das Salz verdunstet einfach mit", "Eine weiße Kruste aus lauter Salz", "Nur Sand, denn das Salz schwimmt oben"], r: 1, w: "Nur das Wasser geht in die Luft, das Salz bleibt. Genau so gewinnt man in warmen Ländern bis heute Meersalz." },
    },
    {
      titel: "Warum ist dort nichts verrottet?",
      schritte: [
        {
          h: "Verrotten heißt: Jemand frisst",
          t: ["In Teil 1 ließen die Bergleute Abfall im Berg liegen, auch Lederschuhe. Im Waldboden wäre so ein Schuh längst verschwunden. Aber nicht von selbst.",
            "In der Erde leben <b>Bakterien</b>. Das sind Lebewesen, so winzig, dass man sie nur im Mikroskop sieht. Dazu kommen feine Pilze. Für sie ist Leder Futter. Sie fressen, vermehren sich und fressen weiter, bis nichts mehr da ist. Die Frage ist also: Was hält sie im Salzberg davon ab?"],
          g(el) {
            const r = wuerfel(21), loch = Array.from({ length: 60 }, () => [r() * 190 - 95, r() * 128 - 74, r()]), bak = Array.from({ length: 40 }, () => [r() * 230 - 115, r() * 130 - 68, r() * 180]);
            const s = bild(el, 340, 186, "Ein Lederschuh in der Erde wird von Bakterien gefressen", `<g class="zu"></g><mask id="hallstatt-frass" maskUnits="userSpaceOnUse" x="-170" y="-90" width="340" height="180"><rect x="-170" y="-90" width="340" height="180" fill="#fff"/><g id="l"></g></mask><rect x="-4" y="26" width="348" height="164" class="fd rand"/><path d="M-4 26H344" stroke="#4f9a55" stroke-width="10"/><g class="duenn">${[24, 60, 300, 322, 42, 286, 110, 232].map((x, i) => `<circle cx="${x}" cy="${[60, 150, 70, 140, 104, 172, 176, 48][i]}" r="${5 + (i % 3) * 2}" class="fgp rand"/>`).join("")}</g><g transform="translate(170 112)"><g mask="url(#hallstatt-frass)"><g transform="scale(1.8)">${schuh}</g></g><g id="b" class="voll"></g></g>`);
            const z = zeile(el);
            regler(el, { name: "Vergangene Zeit", min: 0, max: 20, wert: 3, text: (w) => (w < 2 ? "frisch verloren" : w < 12 ? "es vergeht Zeit" : w < 20 ? "viel Zeit" : "sehr viel Zeit") }, (w) => {
              const q = w / 20;
              $(s, "#l").innerHTML = w === 20 ? `<rect x="-170" y="-90" width="340" height="180" fill="#000"/>` : loch.map(([x, y, a]) => { const g = grenze(q * 1.6 - a * 0.9, 0, 1) * 30; return g > 1 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(g)}" fill="#000"/>` : ""; }).join("");
              $(s, "#b").innerHTML = bak.slice(0, w === 20 ? 5 : 3 + Math.round(q * 37)).map(([x, y, a]) => `<rect x="-9" y="-4.5" width="18" height="9" rx="4.5" class="fa rand" transform="translate(${f1(x)} ${f1(y)}) rotate(${a.toFixed(0)})"/>`).join("");
              z.innerHTML = w < 2 ? "Ein paar Bakterien haben das <b>Futter entdeckt</b>." : w < 20 ? "Sie fressen und <b>werden immer mehr</b>. Der Schuh wird löchrig." : "<b>Aufgefressen.</b> Ohne Futter gehen auch die Bakterien zurück.";
            });
            zeile(el, "Vereinfacht. Die Bakterien sind riesig gezeichnet, in echt wären sie hier unsichtbar.");
          },
        },
        {
          h: "Salz holt Wasser heraus",
          t: ["Schneid eine Scheibe Gurke ab, streu Salz darauf und warte zehn Minuten. Auf der Scheibe stehen Wassertropfen, und sie ist weich geworden.",
            "Dieses Wasser war vorher in der Gurke. Sie besteht aus lauter winzigen Kammern, jede mit einer dünnen Haut und innen voll Wasser. Liegt außen viel Salz, zieht es das Wasser durch die Haut heraus. So etwas passiert nicht nur bei Gurken, wie du gleich siehst."],
          g(el) {
            const r = wuerfel(12), K = Array.from({ length: 22 }, () => { const a = r() * 6.28, b = Math.sqrt(r()); return [170 + 92 * b * Math.cos(a), 72 + 30 * b * Math.sin(a), r() * 90]; }), W = Array.from({ length: 15 }, (_, i) => { const a = i * 2.4, b = Math.sqrt((i + 0.5) / 15); return [170 + 100 * b * Math.cos(a), 72 + 34 * b * Math.sin(a), 0.6 + r() * 0.6]; });
            const s = bild(el, 340, 160, "Gurkenscheibe mit Salz, Wassertropfen treten aus", `<ellipse id="pf" cx="170" cy="122" class="fb"/><g id="g"><path d="M46 76V100Q52 148 170 148T294 100V76Z" fill="#3f8f4a" class="rand"/><ellipse cx="170" cy="76" rx="124" ry="48" fill="#cfe6a4" class="rand"/><ellipse cx="170" cy="76" rx="74" ry="27" fill="#b4d584"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<ellipse cx="${f1(170 + 50 * Math.cos(i * 0.785))}" cy="${f1(76 + 17 * Math.sin(i * 0.785))}" rx="7" ry="3.5" fill="#f4efcf" stroke="#7f9a4f"/>`).join("")}</g><g id="k" class="voll"></g><g id="w" class="voll"></g>`);
            const z = zeile(el);
            regler(el, { name: "Warten", min: 0, max: 10, wert: 1, text: (w) => `${w} ${w === 1 ? "Minute" : "Minuten"}` }, (w) => {
              const q = w / 10; setze($(s, "#g"), { transform: `translate(0 ${f1(10 * q)}) scale(1 ${f1(1 - 0.08 * q)})` });
              $(s, "#k").innerHTML = K.map(([x, y, a]) => kristall(x, y + 4 * q, 8 - 4 * q, a)).join("");
              $(s, "#w").innerHTML = W.map(([x, y, g], i) => { const k = grenze(q * 2 - i / 15, 0, 1) * g * 11; return k > 1 ? `<path class="fb rand" d="M${f1(x - k)} ${f1(y + 4)}Q${f1(x - k)} ${f1(y + 4 - k * 1.3)} ${f1(x)} ${f1(y + 4 - k * 1.3)}T${f1(x + k)} ${f1(y + 4)}Q${f1(x)} ${f1(y + 4 + k * 0.5)} ${f1(x - k)} ${f1(y + 4)}Z"/>` : ""; }).join("");
              setze($(s, "#pf"), { rx: 100 + 62 * q, ry: 10 + 28 * q, opacity: q > 0.5 ? 1 : 0 });
              z.innerHTML = w < 2 ? "Das Salz liegt auf der Scheibe, noch ist sie <b>trocken</b>." : w < 8 ? "Das Salz zieht Wasser heraus, <b>Tropfen</b> erscheinen." : "Die Gurke ist schlapp, denn ihr <b>fehlt das Wasser</b>.";
            });
            zeile(el, "Wie schnell es geht, hängt von Gurke und Salzmenge ab.");
          },
        },
        {
          h: "Die Bakterien trocknen aus",
          t: ["Ein Bakterium ist gebaut wie eine einzelne Kammer der Gurke: außen eine dünne Haut, innen vor allem Wasser. Liegt es im Salz, geht es ihm wie der Gurke. Das Wasser wandert hinaus, es schrumpft.",
            "Ohne Wasser kann es nicht fressen und sich nicht vermehren, die allermeisten sterben. Und wo niemand frisst, verrottet nichts. Aus demselben Grund salzt man Speck und Fisch ein: Sie halten dann länger."],
          g(el) {
            const r = wuerfel(33), K = Array.from({ length: 30 }, () => { let x, y; do { x = r() * 320 + 10; y = r() * 150 + 10; } while (Math.hypot((x - 170) / 126, (y - 85) / 64) < 1); return [x, y, r() * 90]; }), W = Array.from({ length: 26 }, () => { const a = r() * 6.28, b = Math.sqrt(r()); return [b * Math.cos(a), b * Math.sin(a), r()]; });
            const s = bild(el, 340, 172, "Ein Bakterium verliert im Salz sein Wasser und schrumpft", `<g class="zu"></g><g id="k" class="voll"></g><g id="g"><path id="f" class="la fett"/><path id="b" class="fa rand"/><path id="f2" class="lt"/></g><g id="w" class="voll"></g>`);
            const z = zeile(el); let q = 0;
            const mal = (t) => {
              const lebt = grenze(1 - q * 1.25, 0, 1), rx = 92 - 34 * q, ry = 42 - 20 * q, n = 44;
              const P = Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283, d = 1 - 0.16 * q * (0.5 + 0.5 * Math.sin(a * 9)); return `${f1(170 + rx * d * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.7)} ${f1(85 + ry * d * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.7)}`; });
              setze($(s, "#b"), { d: `M${P.join("L")}Z` });
              setze($(s, "#f"), { d: [-0.45, 0, 0.45].map((o) => `M${f1(170 - rx * 0.9)} ${f1(85 + o * ry)}${Array.from({ length: 8 }, (_, i) => `L${f1(170 - rx - i * 7)} ${f1(85 + o * (ry + i * 5) + (3 + 6 * lebt) * Math.sin(i * 1.1 - t * 9 * lebt))}`).join("")}`).join("") });
              $(s, "#w").innerHTML = W.map(([x, y, a], i) => { const raus = i / 26 < q * 0.92, k = raus ? 1.25 + 0.35 * a : 0.68; const l = Math.hypot(x, y) || 1, X = raus ? x / l : x, Y = raus ? y / l : y; return `<circle cx="${f1(170 + X * (raus ? 92 : rx) * k)}" cy="${f1(85 + Y * (raus ? 44 : ry) * k)}" r="5" class="fb rand"/>`; }).join("");
            };
            lauf(el, mal);
            let T0 = 0;
            regler(el, { name: "Salz rundherum", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "keines" : w < 6 ? "etwas" : w < 10 ? "viel" : "nur noch Salz") }, (w) => {
              q = w / 10; $(s, "#k").innerHTML = K.slice(0, w * 3).map(([x, y, a]) => kristall(x, y, 15, a)).join(""); mal(T0);
              z.innerHTML = w === 0 ? "Prall voll Wasser: Das Bakterium ist <b>munter</b>." : w < 8 ? "Das Salz zieht die <b>Wassertropfen heraus</b>, es schrumpft." : "Ausgetrocknet. Es <b>frisst nichts mehr</b>.";
            });
            zeile(el, "Schematisch. Ein paar besondere Arten halten viel Salz aus, sie sind die Ausnahme.");
          },
        },
        {
          h: "Der Berg sperrt die Luft aus",
          t: ["Dazu kommt ein zweiter Schutz. Salzgestein ist hart, gibt unter großem Druck aber langsam nach, wie ein fester Teig. Und auf den Gängen lastet der ganze Berg. Verlassene Gänge werden mit der Zeit enger und gehen zu.",
            "Der Abfall steckt dann fest im Gestein, rundherum Salz. Frische Luft kommt keine mehr dazu, und kühl ist es dort auch. Selbst wenn noch ein paar Bakterien übrig sind: Ausrichten können sie kaum mehr etwas."],
          g(el) {
            const s = bild(el, 340, 200, "Ein Gang im Salzberg wird langsam zugedrückt, der Abfall bleibt darin stecken", `<rect x="4" y="4" width="332" height="192" rx="6" fill="${TON}" class="rand"/><g class="voll">${[[26, 30], [70, 18], [118, 30], [226, 22], [280, 34], [318, 20], [22, 168], [66, 182], [122, 180], [216, 184], [272, 176], [318, 166], [24, 66], [318, 70], [20, 130], [320, 128]].map(([x, y], i) => kristall(x, y, 14, i * 23)).join("")}</g><path id="g" class="fnacht rand"/><g id="a"></g><g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Vergangene Zeit", min: 0, max: 20, wert: 0, text: (w) => (w === 0 ? "gerade verlassen" : w < 20 ? "es wird enger" : "zu") }, (w) => {
              const q = w / 20, b = 118 - 70 * q, o = 62 - 41 * q, u = 62 - 38 * q, d = 50 * (1 - q) + 4;
              setze($(s, "#g"), { d: `M${f1(170 - b)} ${f1(100 + u)}Q${f1(170 - b - 8)} ${f1(100 - o)} 170 ${f1(100 - o)}T${f1(170 + b)} ${f1(100 + u)}Z`, opacity: w === 20 ? 0 : 1 });
              $(s, "#a").innerHTML = `<g transform="translate(160 ${f1(100 + u - 23)})">${schuh}</g>${w === 20 ? `<g class="voll">${[[98, 88], [112, 122], [140, 138], [184, 140], [222, 124], [206, 80], [236, 92], [132, 62], [184, 66]].map(([x, y], i) => kristall(x, y, 13, i * 31)).join("")}</g>` : ""}`;
              const g = (x, y, a) => `<path class="la fett" transform="translate(${f1(x)} ${f1(y)}) rotate(${a})" d="M-14 0H14M4 -9L14 0L4 9"/>`;
              $(s, "#p").innerHTML = w === 20 ? "" : g(170 - b - 30, 104, 0) + g(170 + b + 30, 104, 180) + g(170, 100 - o - 18, 90);
              z.innerHTML = w === 0 ? "Ein Gang im Salzberg. Jemand hat einen <b>Schuh verloren</b>." : w < 20 ? "Der Berg drückt von allen Seiten, der Gang wird <b>enger</b>." : "Der Gang ist zu. Der Schuh steckt <b>luftdicht im Salz</b>.";
            });
            zeile(el, "Schematisch. Wie schnell es geht, ist von Stelle zu Stelle verschieden.");
          },
        },
        {
          h: "Dort liegt noch, was sonst fehlt",
          t: ["In gewöhnlicher Erde bleiben aus so alter Zeit meist nur harte Dinge übrig: Stein, Scherben, Metall. Holz, Leder, Wolle und Essen sind längst gefressen. Vom Alltag fehlt uns damit das meiste.",
            "Im Salzberg ist auch das Weiche noch da. Manche Stoffe sind sogar bis heute biegsam. Aufgepasst hat darauf niemand, es war ja Müll. Das Salz und der Berg haben einfach die Bakterien ferngehalten. Was diese Dinge verraten, kommt in Teil 3."],
          g(el) {
            const weich = [[86, 62, 1.15, schuh], [196, 56, 1.1, kappe], [278, 64, 1, `<path class="fp rand" d="M-42 24L14 -14L18 -8L-38 31ZM12 -12Q12 -32 30 -32Q46 -28 42 -12Q34 2 20 0Q12 -4 12 -12Z"/>`]];
            const hart = [`<g transform="translate(112 146)"><path fill="${TON}" class="rand" d="M-36 -14L-10 -26L22 -20L34 2L10 22L-20 16Z"/><path class="lt" d="M-26 -10L16 -14M-22 0L26 -4"/></g>`, `<g transform="translate(232 146)"><path class="fa rand" d="M-44 2Q-10 -26 44 -8L40 4Q0 -6 -38 14Z"/></g>`];
            const s = bild(el, 340, 190, "Fünf Fundstücke in Erde oder im Salz", `<rect id="b" x="4" y="4" width="332" height="182" rx="8" class="rand"/><g id="k" class="voll">${Array.from({ length: 24 }, (_, i) => kristall(16 + ((i * 71) % 312), 16 + ((i * 47) % 160), 10, i * 31)).join("")}</g><g id="w"></g>${hart.join("")}`);
            const z = zeile(el);
            wahl(el, ["Erde", "Salzberg"], (i) => {
              setze($(s, "#b"), { class: `${i ? "" : "fd "}rand`, ...(i ? { fill: TON } : {}) }); setze($(s, "#k"), { opacity: i ? 1 : 0 });
              $(s, "#w").innerHTML = weich.map(([x, y, k, d]) => `<g transform="translate(${x} ${y}) scale(${k})">${i ? d : d.replace(/class="f[a-z] rand"/, 'class="leer"').replace(/<path class="lt[^>]*>/g, "")}</g>`).join("");
              z.innerHTML = i ? "Im Salz liegt <b>alles noch da</b>: Lederschuh, Mütze, Kochlöffel, Scherbe und Pickel." : "Nur <b>Scherbe und Bronzepickel</b> sind übrig. Wo Schuh, Mütze und Löffel lagen, ist nichts mehr.";
            });
          },
        },
      ],
      merk: "Beim Verrotten fressen Bakterien. Salz zieht ihnen das Wasser heraus, und der Berg sperrt die Luft aus. Darum gibt es dort sogar noch alte Schuhe.",
      frage: { f: "Warum wird gesalzener Speck nicht so schnell schlecht wie frisches Fleisch?", a: ["Weil das Salz den Bakterien Wasser entzieht", "Weil Bakterien den salzigen Geschmack meiden", "Weil das Salz den Speck von innen her kühlt"], r: 0, w: "Im Speck passiert dasselbe wie im Salzberg. Wer kein Wasser hat, kann nicht fressen und sich nicht vermehren." },
    },
    {
      titel: "Was erzählt der Müll?",
      schritte: [
        {
          h: "Dein Mistkübel verrät dich",
          t: ["Stell dir vor, ein Fremder schaut in deinen Mistkübel. Eine Windel heißt: Da lebt wohl ein kleines Kind. Eine Fahrkarte zeigt, wo jemand war. Er hat dich nie gesehen und weiß trotzdem einiges.",
            "Genau so arbeiten <b>Archäologen</b>. Sie lesen aus alten Dingen, wie Menschen gelebt haben. Ihr Mistkübel ist hier der Salzberg, denn im Salz ist ja fast nichts verrottet. Jeder Fund ist ein Hinweis, aber noch kein Beweis."],
          g(el) {
            const f = [["Windel", "Hier lebt wohl ein <b>kleines Kind</b>."], ["Pizzakarton", "Gekocht wurde <b>an diesem Tag wohl nicht</b>."], ["Fahrkarte", "Jemand ist <b>mit dem Zug</b> gefahren."], ["Futterdose", "Wahrscheinlich gibt es eine <b>Katze</b>."]];
            const s = bild(el, 340, 200, "Mistkübel mit Windel, Pizzakarton, Fahrkarte und Futterdose", `
              <g class="f"><path class="fp rand m" d="M152 88L160 24L246 34L240 96Z"/><circle cx="202" cy="58" r="22" class="ld dick"/><path class="ld dick" d="M202 36V80M182 48L222 68"/></g>
              <g class="f"><path class="fp rand m" d="M58 44H144V64Q120 70 118 104H84Q82 70 58 64Z"/><path class="lt" d="M58 49H74V59H58M144 49H128V59H144M84 78Q101 84 118 78"/></g>
              <g class="f"><path class="fp rand m" transform="rotate(-10 130 22)" d="M100 6H162V38H100Z"/><path class="lt" transform="rotate(-10 130 22)" d="M108 16H134M108 26H126M146 6V38"/></g>
              <g class="f"><path class="fp rand m" d="M244 42H296V104H244Z"/><ellipse cx="270" cy="42" rx="26" ry="8" class="fd rand"/><path class="fl" d="M259 74Q256 62 260 54L266 60H274L280 54Q284 62 281 74Z"/></g>
              <path class="fd rand" d="M52 86H302L282 194H72Z" /><path class="fd rand" d="M44 80H310V96H44Z"/><path class="ld dick" d="M112 112L118 180M177 112V180M242 112L236 180"/>`);
            const z = zeile(el), nimm = (i) => { $$(s, ".m").forEach((p, j) => setze(p, { class: `${[1, 0, 2, 3][i] === j ? "fc" : "fp"} rand m` })); z.innerHTML = `<b>${f[i][0]}:</b> ${f[i][1]}`; };
            tippbar(s, ".f", (i) => nimm([1, 0, 2, 3][i])); nimm(0);
            zeile(el, "Tipp die Dinge an. Nachschauen kann der Fremde nicht, er kann nur schließen.");
          },
        },
        {
          h: "Späne erzählen von der Arbeit",
          t: ["Im ältesten Abfall liegen vor allem dünne, abgebrannte Holzstäbe, die <b>Kienspäne</b>. Das waren die Lampen, denn im Berg ist es stockfinster. So viele Reste heißen: Hier wurde lange und viel gearbeitet.",
            "Dazu passt eine Holzstiege, mehr als 3.300 Jahre alt. Sie ist so breit, dass zwei Leute aneinander vorbeikommen. So eine Stiege baut man nicht für einen Einzelnen. Hier waren also viele unterwegs."],
          g(el) {
            const s = bild(el, 340, 214, "Finsterer Gang, Kienspäne beleuchten eine Holzstiege und einen Tragsack", `<rect x="4" y="4" width="332" height="206" rx="6" fill="${TON}" class="rand"/><path class="fd rand" d="M4 196Q90 186 170 194T336 190V210H4Z"/>
              <g transform="translate(-8 -6)">${STIEGE}</g><path class="lc fett" d="M322 112Q334 150 312 192"/><path class="fc rand" d="M268 120Q270 184 288 198H306Q324 184 326 120Z"/><path fill="${SALZ}" class="rand" d="M276 119L286 108L296 116L306 106L318 119Q298 127 276 119Z"/>
              <rect id="n" x="4" y="4" width="332" height="206" rx="6" class="fnacht"/><g id="k"></g>`);
            const z = zeile(el);
            regler(el, { name: "Brennende Späne", min: 0, max: 4, wert: 1 }, (w) => {
              setze($(s, "#n"), { opacity: [0.97, 0.72, 0.48, 0.25, 0.04][w] }); $(s, "#k").innerHTML = [[34, 158], [196, 72], [248, 76], [300, 72]].slice(0, w).map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.66)"><circle cx="8" cy="-52" r="40" class="fc" opacity=".3"/>${spanholz}${flamme}</g>`).join("");
              z.innerHTML = w === 0 ? "Ohne Licht sieht man im Berg <b>gar nichts</b>." : w < 4 ? "Die Späne brennen ab, also braucht es <b>ständig neue</b>. Zünd mehr an." : "Jetzt siehst du die <b>breite Stiege</b> und rechts einen Sack aus Tierhaut für das Salz.";
            });
            zeile(el, "Schematisch. Die Funde stammen von verschiedenen Stellen im Berg.");
          },
        },
        {
          h: "Eine kleine Mütze erzählt von Kindern",
          t: ["Im Abfall fand man auch Mützen für Kinder. Forscher schließen daraus: Nicht nur Männer waren im Berg, auch Kinder haben dort mitgearbeitet.",
            "Und die Frauen? Nahe beim Bergwerk liegen viele Gräber aus etwas späterer Zeit. Starke Muskeln hinterlassen Spuren am Knochen. Bei den Frauen dort waren besonders jene Muskeln stark, die man zum Heben und Tragen braucht. Vielleicht trugen sie das Salz hinaus. Sicher ist das nicht."],
          g(el) {
            const s = bild(el, 340, 196, "Eine kleine Mütze wird auf verschieden großen Köpfen probiert", `<g class="zu"></g><path id="k" class="fb rand"/><g id="c"></g><g id="m" transform="translate(170 62) scale(1.25)">${kappe}</g>`);
            const z = zeile(el);
            regler(el, { name: "Wer probiert sie?", min: 0, max: 10, wert: 10, text: (w) => (w < 4 ? "ein Kind" : w < 8 ? "ein Jugendlicher" : "ein Erwachsener") }, (w) => {
              const r = 37 + w * 2.3, y = 66 + r * 0.62, a = r * 0.34, br = r * 1.5;
              $(s, "#c").innerHTML = `<ellipse cx="${f1(170 - r)}" cy="${f1(y + 4)}" rx="6" ry="9" class="fp rand"/><ellipse cx="${f1(170 + r)}" cy="${f1(y + 4)}" rx="6" ry="9" class="fp rand"/><ellipse cx="170" cy="${f1(y)}" rx="${f1(r)}" ry="${f1(r * 1.14)}" class="fp rand"/><g class="voll"><circle cx="${f1(170 - a)}" cy="${f1(y + 8)}" r="4" class="fl"/><circle cx="${f1(170 + a)}" cy="${f1(y + 8)}" r="4" class="fl"/></g><path class="lt dick" d="${w < 4 ? `M${f1(170 - a * 0.9)} ${f1(y + r * 0.55)}Q170 ${f1(y + r * 0.85)} ${f1(170 + a * 0.9)} ${f1(y + r * 0.55)}` : `M${f1(170 - a * 0.8)} ${f1(y + r * 0.66)}H${f1(170 + a * 0.8)}`}"/>`;
              const u = y + r * 1.08; setze($(s, "#k"), { d: `M${f1(170 - br)} 200Q${f1(170 - br)} ${f1(u)} 170 ${f1(u - 6)}T${f1(170 + br)} 200Z` });
              setze($(s, "#m"), { transform: `translate(170 ${f1(y - r * (w < 4 ? 0.5 : 0.62 + w * 0.03))}) scale(1.25)` });
              z.innerHTML = w < 4 ? "<b>Passt.</b> Die Mütze hat also wohl einem Kind gehört." : w < 8 ? "Sie sitzt schon <b>zu knapp</b>." : "<b>Viel zu klein.</b> Einem Erwachsenen hat sie nicht gehört. Probier weiter.";
            });
            zeile(el, "Schematisch. Die Mütze bleibt immer gleich groß, nur der Kopf ändert sich.");
          },
        },
        {
          h: "Sogar das Klo erzählt etwas",
          t: ["Ein Kochbuch hat niemand hinterlassen. Trotzdem weiß man, was gegessen wurde. Die Bergleute gingen nämlich auch im Berg aufs Klo, und das Salz hat selbst ihren Kot aufgehoben. Darin stecken Reste, die man noch erkennt.",
            "Gefunden hat man Gerste, Hirse, Bohnen und zerkaute Knochenstücke. Zusammen war das wohl ein dicker Eintopf. So etwas Ähnliches isst man in Österreich heute noch, es heißt Ritschert."],
          g(el) {
            const k = [["Gerste", "Ein Getreide, heute steckt es zum Beispiel im Bier.", `<path class="fc rand" d="M0 -11Q7 0 0 11Q-7 0 0 -11Z"/><path class="lt" d="M0 -8V8"/>`], ["Hirse", "Kleine runde Körner, auch ein Getreide.", `<circle cx="-6" cy="3" r="5" class="fc rand"/><circle cx="6" cy="3" r="5" class="fc rand"/><circle cy="-6" r="5" class="fc rand"/>`], ["Bohnen", "Sie machen lange satt.", `<path class="fb rand" d="M-10 -4Q-8 -12 2 -10Q14 -6 9 5Q5 12 -1 7Q2 0 -4 1Q-11 3 -10 -4Z"/>`], ["Knochen", "Meist von Schwein, Schaf und Ziege. Es gab also Fleisch.", `<path class="fp rand" d="M-9 -3a5 5 0 1 1 5 -6L8 4a5 5 0 1 1 -5 6Z"/>`]], an = new Set();
            const O = [[44, 76], [100, 56], [62, 128], [122, 112]];
            const s = bild(el, 340, 190, "Links ein Klumpen mit vier Resten, rechts ein Kochtopf", `<path fill="#9a6f47" class="rand" d="M14 110Q2 62 36 42Q72 14 116 26Q160 40 154 92Q160 142 118 158Q66 176 34 152Q16 136 14 110Z"/>${O.map(([x, y], i) => `<g class="z"><circle cx="${x}" cy="${y}" r="25" class="fgp rand"/><g transform="translate(${x} ${y}) scale(1.3)">${k[i][2]}</g></g>`).join("")}${pfeil(168, 96, 190, 96, "lt fett", 11)}
              <path class="lt sehrfett" d="M222 180H306"/>${[232, 250, 268, 286].map((x, i) => `<path class="fa" transform="translate(${x} 178) scale(${i % 2 ? 1 : 0.85} 1)" d="M0 0C-12 -8 -3 -18 0 -33C10 -24 15 -10 6 0Z"/>`).join("")}<path class="fl" d="M200 78H328Q334 136 300 142H228Q194 136 200 78Z"/><ellipse cx="264" cy="80" rx="64" ry="17" class="fb rand"/><g id="i"></g>${T(84, 186, "Kot im Salz", "klein mitte")}${T(264, 54, "Kochtopf", "klein mitte")}`);
            const z = zeile(el);
            const nimm = (i) => {
              an.add(i); $$(s, ".z > circle").forEach((c, j) => setze(c, { class: `${an.has(j) ? "fc" : "fgp"} rand` }));
              $(s, "#i").innerHTML = [...an].flatMap((j) => [0, 1, 2].map((n) => `<g transform="translate(${216 + ((j * 29 + n * 37) % 96)} ${75 + ((j * 5 + n * 7) % 13)}) scale(.75)">${k[j][2]}</g>`)).join("");
              z.innerHTML = `<b>${k[i][0]}:</b> ${k[i][1]}${an.size === 4 ? " <b>Der Eintopf ist fertig.</b>" : ""}`;
            };
            tippbar(s, ".z", nimm); nimm(0);
            zeile(el, "Tipp die Reste an. Die Zutaten sind belegt, das Rezept ist eine Vermutung.");
          },
        },
        {
          h: "Die Gräber erzählen vom Handel",
          t: ["Was den Menschen wertvoll war, kam nicht in den Müll, sondern mit ins Grab. In den Gräbern von Hallstatt fand man Bernstein von der Ostsee, Schmuck aus Italien und Elfenbein aus Nordafrika.",
            "Das alles kam von weit her. Bezahlt wurde es wahrscheinlich mit Salz, denn das brauchte man überall, um Essen haltbar zu machen. Der Fundort ist so wichtig, dass eine ganze Zeit nach ihm heißt: Die <b>Hallstattzeit</b> war grob vor 2.800 bis 2.400 Jahren."],
          g(el) {
            const H = px([13.65, 47.56]);
            const o = [
              ["Salz", [13.65, 47.56], "Hallstatt:</b> Von hier ging das Salz hinaus. Schmuck und Schätze kamen zurück.", `<path fill="${SALZ}" class="rand" d="M-9 -4L0 -9L9 -4V6L0 11L-9 6Z"/><path style="stroke:#1b2028;stroke-width:1.6;fill:none" d="M-9 -4L0 1L9 -4M0 1V11"/>`, "Hallstatt"],
              ["Bernstein", [21.5, 54], "Bernstein:</b> versteinertes Harz, das man an der Ostsee findet.", `<path class="fc rand" d="M-9 3Q-10 -8 0 -9T10 0Q8 10 0 9T-9 3Z"/>`, "Ostsee"],
              ["Schmuck", [15.6, 40.6], "Schmuck:</b> kam aus Italien über die Alpen.", `<circle cy="3" r="8" class="lt dick"/><path class="fa rand" d="M-5 -6L0 -12L5 -6L0 -1Z"/>`, "Italien"],
              ["Elfenbein", [3, 33.6], "Elfenbein:</b> aus Nordafrika, zum Beispiel für verzierte Schwertgriffe.", `<path class="fp rand" d="M-10 8Q8 8 10 -10Q0 -2 -11 2Z"/>`, "Nordafrika"],
            ];
            const p = o.map((q) => px(q[1]));
            const s = bild(el, 340, 236, "Karte von Europa mit Handelswegen nach Hallstatt", `<g class="zu"></g>${KUESTEN}<g id="w"></g>${o.map(([, , , svg, ort], i) => `<g class="o" transform="translate(${p[i].map(f1).join(" ")})"><circle r="18" class="rand"/>${svg}<text x="${i ? 23 : -23}" y="5" class="hof fett ${i ? "" : "ende"}" style="--hof:var(--d)">${ort}</text></g>`).join("")}`);
            const z = zeile(el);
            const nimm = (i) => {
              const bogen = (j) => { const a = p[j], b = H, m = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.18, (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.18]; return `M${f1(a[0])} ${f1(a[1])}Q${f1(m[0])} ${f1(m[1])} ${f1(b[0])} ${f1(b[1])}`; };
              $(s, "#w").innerHTML = (i ? [i] : [1, 2, 3]).map((j) => `<path class="la fett" d="${bogen(j)}"/>`).join("");
              $$(s, ".o").forEach((c, j) => setze(c.firstElementChild, { class: `${i === j ? "fa" : "fgp"} rand` }));
              z.innerHTML = `<b>${o[i][2]}`;
            };
            tippbar(s, ".o", nimm); nimm(3);
            zeile(el, "Tipp die Orte an. Vereinfachte Karte, die Wege sind nur angedeutet.");
          },
        },
      ],
      paare: [["Kienspan", "Dünnes Holz, das im Berg als Licht brannte"], ["Kleine Mütze", "Hinweis, dass auch Kinder im Berg waren"], ["Kot im Salz", "Zeigt, was die Bergleute gegessen haben"], ["Elfenbein im Grab", "Zeigt, wie weit der Handel reichte"]],
      merk: "Der Abfall im Salz zeigt den Alltag: viel Arbeit bei Spanlicht, auch Kinder im Berg, Eintopf als Essen. Die Gräber zeigen, wie weit der Handel reichte.",
      frage: { f: "Angenommen, im alten Abfall lägen viele Olivenkerne. Oliven wachsen in Hallstatt nicht. Was würdest du am ehesten daraus schließen?", a: ["Im Salz sind dort früher Olivenbäume gewachsen", "Das Salz hat die Kerne mit der Zeit gebildet", "Die Leute haben mit dem Süden gehandelt"], r: 2, w: "Was es am Ort nicht gibt, muss jemand gebracht haben. So schließt man auch beim Elfenbein auf weite Handelswege." },
    },
  ],
  quellen: [
    ["NHM Wien: The development of the salt reserves", "https://www.nhm-wien.ac.at/hallstatt/en/trading_hub/salt/development"],
    ["NHM Wien: The salt mine in prehistoric times", "https://www.nhm-wien.ac.at/hallstatt/en/salt_mine"],
    ["NHM Wien: Textiles from the Hallstatt mines (warum sie erhalten sind)", "https://www.nhm-wien.ac.at/hallstatt/en/textiles/preservation/textiles_from_hallstatt_mines"],
    ["NHM Wien: Pressemappe zur Stiege 2013", "https://www.nhm-wien.ac.at/jart/prj3/nhm-resp/data/uploads/Presse/Pressemappe_24_04_2013.pdf"],
    ["NHM Wien: Everyday life underground (Essen)", "https://www.nhm-wien.ac.at/hallstatt/en/salt_mine/hallstatt_period/everyday_life"],
    ["NHM Wien: Anthropological research at the burial site", "https://www.nhm-wien.ac.at/hallstatt/en/interdisciplinary/anthropology"],
    ["ORF.at: Rekonstruierte Bilder zeigen prähistorische Realität (Kinder, Handel)", "https://orf.at/stories/3186608"],
    ["hallstatt.net: Die große Zeit von Hallstatt", "https://hallstatt.net/ueber-hallstatt/weltkulturerbe/themenwege-durch-das-welterbe/themenweg-hallstatt/themenweg-hallstatt-die-grosse-zeit-von-hallstatt/"],
  ],
};
