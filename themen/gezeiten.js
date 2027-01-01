import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, kurve, pfeil, zahl, T } from "../grafik.js";

const TAU = 2 * Math.PI, TIDE = 24.84, SONNE = 0.46; // Stunden zwischen zwei Mondhöchstständen; Wirkung der Sonne auf die Gezeiten im Vergleich zum Mond

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const mond = (x, y, r = 22) => `<g transform="translate(${x} ${y}) scale(${r / 22})"><circle r="22" class="fc rand"/><circle cx="-8" cy="-7" r="5" class="fd zart"/><circle cx="7" cy="6" r="6.500" class="fd zart"/><circle cx="9" cy="-10" r="3" class="fd zart"/></g>`;
const erde = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" class="fd rand"/>`;
const boot = `<path class="fa rand" d="M-28 -8H28L20 9H-20Z"/><path class="lt dick" d="M0 -8V-42"/><path class="fp rand" d="M3 -40L22 -14H3Z"/>`;
// Ein Mensch, x und y sind die Füße
const mensch = (x, y, k = "a", g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="f${k} rand" d="M-7 0V-12A7 7 0 0 1 7 -12V0Z"/><circle cy="-24" r="6" class="fp rand"/></g>`;
// Wasserhülle um die Erde: höher in Richtung Mond (rechts) und genau gegenüber
const huelle = (x, y, r, hub) => Array.from({ length: 73 }, (_, i) => { const w = (i / 36) * Math.PI, R = r + hub * Math.cos(2 * w); return `${i ? "L" : "M"}${(x + R * Math.cos(w)).toFixed(1)} ${(y - R * Math.sin(w)).toFixed(1)}`; }).join("") + "Z";
// Drei Freunde auf Skateboards, vorne ist rechts beim Mond
const FREUND = ["b", "a", "b"];
const brett = (k, id) => `<g id="${id}"><path class="lt dick" d="M-17 0H17"/><circle cx="-10" cy="5" r="4" class="fl"/><circle cx="10" cy="5" r="4" class="fl"/>${mensch(0, -2, k, 1.25)}</g>`;
const uhr = (x, y, id) => `<circle cx="${x}" cy="${y}" r="36" class="fp rand"/><path class="lt" d="${Array.from({ length: 12 }, (_, i) => { const w = (i * TAU) / 12, a = i % 3 ? 31 : 28; return `M${(x + a * Math.sin(w)).toFixed(1)} ${(y - a * Math.cos(w)).toFixed(1)}L${(x + 33 * Math.sin(w)).toFixed(1)} ${(y - 33 * Math.cos(w)).toFixed(1)}`; }).join("")}"/><path id="${id}h" class="lt fett" d="M0 0V-16"/><path id="${id}m" class="la dick" d="M0 0V-25"/><circle cx="${x}" cy="${y}" r="3" class="fl"/>`;

export const karte = {
  id: "gezeiten", kat: "weltall", titel: "Wie entstehen Ebbe und Flut?", kurz: "Gezeiten",
  deckel: `<circle cx="142" cy="50" r="34" class="fc rand"/><circle cx="131" cy="41" r="7" class="fd zart"/><circle cx="153" cy="60" r="9" class="fd zart"/><rect x="38" y="62" width="22" height="122" class="fp rand"/><path class="fa" d="M38 74h22v14H38ZM38 102h22v14H38ZM38 130h22v14H38Z"/><path class="fb rand" d="M14 186V152C64 154 84 150 110 126S150 100 186 100V186Z"/><path class="lp fett" d="M82 168q11 -9 22 0t22 0 22 0 22 0"/>`,
};

export default {
  einstieg: "An der Nordsee verschwindet das Meer zweimal am Tag und kommt wieder zurück. In Italien merkst du davon fast nichts. Dabei steht über beiden derselbe Mond.",
  schaetz: { f: "Die Flut kommt jeden Tag ein Stück später als am Tag davor. Um wie viele Minuten?", min: 0, max: 120, schritt: 5, r: 50, e: "Minuten", w: "Rund 50 Minuten. Diese Verspätung verrät, wer am Meer zieht. Mehr dazu gleich in Teil 1." },
  teile: [
    {
      titel: "Wer zieht am Meer?",
      schritte: [
        {
          h: "Das Meer geht und kommt wieder",
          t: ["Zu Mittag badest du an der Nordsee. Sechs Stunden später ist das Wasser weg. Boote liegen am Trockenen, Leute spazieren am Meeresboden. Nach weiteren sechs Stunden ist alles wieder da.",
            "Sinkt das Wasser, heißt das <b>Ebbe</b>. Steigt es, heißt es <b>Flut</b>. Beides passiert an den meisten Küsten zweimal am Tag. Irgendwer schiebt da gewaltig viel Wasser hin und her. Gehen wir auf Spurensuche: Wer war es?"],
          g(el) {
            const s = bild(el, 340, 196, "Hafen an der Nordsee, das Wasser steigt und sinkt", `<g class="zu"></g><path id="w" class="fb"/><path id="o" class="lt dick"/><path class="fd rand" d="M-6 166H236V60H346V204H-6Z"/><path class="ld dick" d="M246 72V160"/><path class="lt" d="M236 84H246M236 105H246M236 126H246M236 147H246"/>${mensch(292, 60, "b")}<g id="b">${boot}</g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 12, schritt: 0.5, wert: 2, text: (h) => `${zahl(h, h % 1 ? 1 : 0)} Stunden` }, (h) => {
              const p = Math.cos((TAU * h) / 12), y = 124 - 46 * p;
              setze($(s, "#w"), { d: `M-6 ${y}H236V166H-6Z` }); setze($(s, "#o"), { d: `M-6 ${y}H236` }); setze($(s, "#b"), { transform: `translate(112 ${Math.min(y - 3, 157)})` });
              z.innerHTML = p > 0.93 ? "Das Wasser steht <b>ganz hoch</b>." : p < -0.93 ? "Das Wasser ist fast weg, das <b>Boot liegt am Boden</b>." : h < 6 ? "Das Wasser sinkt: <b>Ebbe</b>." : "Das Wasser steigt: <b>Flut</b>.";
            });
          },
        },
        {
          h: "Die Spur führt zum Mond",
          t: ["Schreib dir eine Woche lang auf, wann das Wasser am höchsten steht. Du merkst: Es ist jeden Tag rund 50 Minuten später dran. Die Sonne ist also kaum die Haupttäterin. Sie steht jeden Tag um dieselbe Zeit am höchsten.",
            "Nur einer am Himmel verspätet sich genauso: der Mond. Auch er steht jeden Tag rund 50 Minuten später ganz oben. Das Meer läuft nach seiner Uhr. Das ist kein Zufall."],
          g(el) {
            const X = [58, 170, 282], N = ["Sonne", "Mond", "Meer"];
            const s = bild(el, 340, 188, "Drei Uhren zeigen, wann Sonne, Mond und Meer am höchsten stehen", `<g transform="translate(58 26)"><path class="lc dick" d="M0 -21V-17M0 17V21M-21 0H-17M17 0H21M-15 -15L-12 -12M12 12L15 15M-15 15L-12 12M12 -12L15 -15"/><circle r="12" class="fc rand"/></g>${mond(170, 26, 16)}<path class="fb rand" d="M258 38V24q6 -9 12 0t12 0 12 0 12 0V38Z"/>${X.map((x, i) => `${uhr(x, 92, `u${i}`)}<text id="t${i}" x="${x}" y="151" class="mitte fett mittel"></text>${T(x, 174, N[i], "klein mitte")}`).join("")}`);
            const z = zeile(el);
            const mal = (i, min) => { setze($(s, `#u${i}h`), { transform: `translate(${X[i]} 92) rotate(${(min / 2) % 360})` }); setze($(s, `#u${i}m`), { transform: `translate(${X[i]} 92) rotate(${(min % 60) * 6})` }); $(s, `#t${i}`).textContent = `${Math.floor(min / 60) % 24}:${String(min % 60).padStart(2, "0")}`; };
            regler(el, { name: "Tag", min: 1, max: 7, wert: 1, text: (d) => d }, (d) => { const v = (d - 1) * 50; mal(0, 720); mal(1, 720 + v); mal(2, 840 + v); z.innerHTML = d === 1 ? "So spät ist es, wenn jeder <b>am höchsten</b> steht. Geh einen Tag weiter." : `Mond und Meer sind <b>${[v >= 60 ? `${Math.floor(v / 60)} ${v < 120 ? "Stunde" : "Stunden"}` : "", v % 60 ? `${v % 60} Minuten` : ""].filter(Boolean).join(" ")}</b> später dran als am ersten Tag. Die Sonne nicht.`; });
            zeile(el, "Beispielzeiten. Wie lang das Meer dem Mond nachhinkt, ist an jedem Hafen anders, bleibt dort aber ungefähr gleich.");
          },
        },
        {
          h: "Der Mond zieht ohne Seil",
          t: ["Aber wie kann der Mond etwas bewegen, das er nicht berührt? Lass einen Ball los: Er fällt hinunter. Die Erde zieht ihn an, ganz ohne Seil. Das nennt man <b>Anziehung</b>.",
            "Jedes Ding zieht an jedem anderen. Spürbar wird es erst bei riesigen Dingen wie der Erde oder dem Mond. Der Mond zieht also auch an uns: an den Bergen, an dir, am Meer. Berge geben kaum nach. Wasser kann fließen."],
          g(el) {
            const s = bild(el, 340, 184, "Ein Mensch lässt einen Ball fallen, auf der Erde oder auf dem Mond", `<g class="zu"></g><rect id="h" width="340" height="184" rx="8" class="fgp"/><circle id="k" cx="170" cy="560" r="420" class="fd rand"/><g id="kr"><ellipse cx="70" cy="170" rx="22" ry="5" class="fd rand"/><ellipse cx="282" cy="166" rx="16" ry="4" class="fd rand"/></g>${mensch(150, 141, "a", 2.4)}<path class="lt fett" d="M163 104L196 92"/><circle id="b" cx="206" r="10" class="fb rand"/><path id="p" class="la fett" d="M238 96V126M229 117L238 126L247 117"/>`);
            const z = zeile(el); let m = 0;
            lauf(el, (t) => { const T0 = m ? 1.36 : 0.55, q = (t % 2.4) / T0; setze($(s, "#b"), { cy: (82 + 53 * Math.min(1, q * q)).toFixed(1) }); });
            wahl(el, ["Auf der Erde", "Auf dem Mond"], (i) => { m = i; setze($(s, "#k"), { class: `${i ? "fc" : "fd"} rand` }); setze($(s, "#kr"), { opacity: i }); setze($(s, "#p"), { d: i ? "M238 104V118M229 109L238 118L247 109" : "M238 92V130M229 121L238 130L247 121" }); z.innerHTML = i ? "Auch der <b>Mond zieht</b>, nur schwächer. Der Ball fällt langsamer." : "Die <b>Erde zieht</b> den Ball zu sich."; });
          },
        },
        {
          h: "Je weiter weg, desto schwächer",
          t: ["Die Anziehung reicht weit, sogar vom Mond bis zu uns. Aber sie wird mit der Entfernung schwächer. Was näher beim Mond ist, zieht er stärker an. Was weiter weg ist, schwächer.",
            "Das gilt auch für unsere Erde. Die Seite, die gerade zum Mond schaut, ist ihm ein Stück näher als die Rückseite. Der Unterschied ist klein. Merk ihn dir trotzdem: Er ist der Schlüssel zu Teil 2."],
          g(el) {
            const s = bild(el, 340, 156, "Ein Wassertropfen in verschiedener Entfernung vom Mond, ein Pfeil zeigt die Stärke der Anziehung", `<path class="ld punktiert" d="M20 74H270"/>${mond(300, 74, 32)}<path id="l" class="lt" /><text id="e" y="146" class="klein mitte"></text><g id="d"><path class="fb rand" d="M0 -24Q17 -2 17 8A17 17 0 0 1 -17 8Q-17 -2 0 -24Z"/></g><g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Entfernung", min: 1, max: 3, schritt: 0.1, wert: 1, text: (w) => `${zahl(w, 1)}-fach` }, (w) => {
              const x = 300 - 88 * w, k = 1 / (w * w), L = 62 * k;
              setze($(s, "#d"), { transform: `translate(${x} 74)` }); $(s, "#p").innerHTML = pfeil(x, 28, x + Math.max(6, L), 28, "la fett", Math.max(5, 12 * Math.sqrt(k)));
              setze($(s, "#l"), { d: `M${x} 120V130M${x} 125H300M300 120V130` }); setze($(s, "#e"), { x: (x + 300) / 2 }); $(s, "#e").textContent = "Entfernung";
              z.innerHTML = w < 1.05 ? "Ganz nah: Der Pfeil ist lang, der Mond zieht <b>kräftig</b>." : Math.abs(w - 2) < 0.05 ? "Doppelt so weit weg, aber nur mehr ein <b>Viertel</b> der Anziehung." : w < 2 ? "Weiter weg: Der Pfeil wird <b>kürzer</b>." : "Noch weiter weg: Es zieht nur mehr <b>ganz schwach</b>.";
            });
          },
        },
        {
          h: "Die Sonne hilft ein bisschen mit",
          t: ["Der Mond ist der Haupttäter, aber er hat eine Helferin. Auch die Sonne bewegt das Meer, nur nicht einmal halb so stark. Bei Neumond und bei Vollmond helfen beide zusammen. Dann steigt das Wasser höher und sinkt tiefer als sonst.",
            "Bei Halbmond arbeiten sie gegeneinander, und der Unterschied ist kleiner. Warum sie sogar bei Vollmond zusammenhelfen, wenn sie auf verschiedenen Seiten der Erde stehen, verstehst du nach Teil 2."],
          g(el) {
            const s = bild(el, 340, 190, "Links der Mond am Himmel, rechts eine Hafenmauer mit höchstem und tiefstem Wasserstand", `<rect x="10" y="14" width="136" height="136" rx="10" class="fnacht rand"/><circle cx="78" cy="82" r="44" fill="#8891A8" opacity=".35"/><path id="m" class="fc"/><text id="n" x="78" y="174" class="mitte fett"></text><rect x="226" y="14" width="60" height="156" class="fd rand"/><rect id="u" x="166" width="60" class="fb"/><rect id="d" x="166" width="60" class="fb" opacity=".4"/><path id="l" class="la fett"/><text id="o" x="234" class="klein fett">höchster</text><text id="t" x="234" class="klein fett">tiefster</text>${T(196, 188, "Wasserstand", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Tage nach Neumond", min: 0, max: 29, wert: 5, text: (t) => t }, (t) => {
              const p = (TAU * t) / 29.5, c = Math.cos(p), hub = 44 * Math.sqrt(1 + SONNE * SONNE + 2 * SONNE * Math.cos(2 * p)), m = 92, voll = p < Math.PI;
              // beleuchteter Teil: zunehmend rechts, abnehmend links
              setze($(s, "#m"), { d: `M78 38A44 44 0 0 ${voll ? 1 : 0} 78 126A${Math.max(0.1, 44 * Math.abs(c)).toFixed(1)} 44 0 0 ${(c > 0) === voll ? 0 : 1} 78 38Z`, opacity: t === 0 || t === 29 ? 0 : 1 });
              const gr = Math.abs(c) > 0.93 ? (c > 0 ? "Neumond" : "Vollmond") : Math.abs(c) < 0.2 ? "Halbmond" : ""; $(s, "#n").textContent = gr;
              setze($(s, "#u"), { y: m + hub, height: 170 - m - hub }); setze($(s, "#d"), { y: m - hub, height: 2 * hub }); setze($(s, "#l"), { d: `M166 ${m - hub}H226M166 ${m + hub}H226` }); setze($(s, "#o"), { y: m - hub + 5 }); setze($(s, "#t"), { y: m + hub + 5 });
              z.innerHTML = gr === "Halbmond" ? "Sonne und Mond arbeiten <b>gegeneinander</b>: kleiner Unterschied." : gr ? "Sonne und Mond <b>helfen zusammen</b>: großer Unterschied." : "Dazwischen: ein <b>mittlerer</b> Unterschied.";
            });
            zeile(el, "Nicht verwechseln: Insgesamt zieht die Sonne sogar stärker an der Erde als der Mond. Warum das dem Meer wenig ausmacht, ist die Quizfrage in Teil 2.");
          },
        },
      ],
      merk: "Der Mond zieht am Meer, ganz ohne Seil. Darum kommt die Flut jeden Tag rund 50 Minuten später, genau wie er. Die Sonne hilft ein bisschen mit.",
      frage: { f: "Angenommen, der Mond wäre plötzlich weg. Was würde das Meer an der Nordsee tun?", a: ["Es würde von da an für immer stillstehen", "Es würde schwächer steigen und sinken", "Es würde langsam davonfließen"], r: 1, w: "Die Sonne wäre ja noch da. Sie allein schafft aber nicht einmal die Hälfte von dem, was der Mond schafft." },
    },
    {
      titel: "Warum kommt die Flut zweimal am Tag?",
      schritte: [
        {
          h: "Ungleicher Zug macht Abstände größer",
          t: ["Der Mond zieht am Meer, das weißt du aus Teil 1. Aber warum gibt es dann zwei Fluten am Tag und nicht eine? Dafür brauchen wir drei Freunde auf Skateboards. Sie stehen in einer Reihe.",
            "Alle werden in dieselbe Richtung gezogen, aber nicht gleich fest: der Vordere stark, der Mittlere mittel, der Hintere schwach. Schieb die Zeit weiter. Alle rollen nach vorne, und trotzdem werden beide Abstände größer."],
          g(el) {
            const s = bild(el, 340, 168, "Drei Freunde auf Skateboards werden verschieden stark nach rechts gezogen", `<path class="lt" d="M0 112H340"/><g id="p"></g>${[0, 1, 2].map((i) => brett(FREUND[i], `f${i}`)).join("")}<path id="a" class="lt dick"/>${T(170, 160, "die zwei Abstände", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "Start" : w < 6 ? "ein bisschen später" : "noch später") }, (w) => {
              const q = (w / 10) ** 2, X = [26 + 40 * q, 68 + 96 * q, 110 + 152 * q];
              X.forEach((x, i) => setze($(s, `#f${i}`), { transform: `translate(${x} 102)` })); $(s, "#p").innerHTML = X.map((x, i) => pfeil(x, 40 - (i % 2) * 18, x + [16, 34, 52][i], 40 - (i % 2) * 18, "la fett", 9)).join("");
              setze($(s, "#a"), { d: [0, 1].map((i) => `M${X[i] + 3} 128V140M${X[i] + 3} 134H${X[i + 1] - 3}M${X[i + 1] - 3} 128V140`).join("") });
              z.innerHTML = w === 0 ? "Die Pfeile zeigen, wie fest jeder gezogen wird. <b>Start!</b>" : w < 6 ? "Der Vordere ist am schnellsten, der Hintere am langsamsten." : "Alle sind nach rechts gerollt, aber <b>beide Abstände</b> sind gewachsen.";
            });
          },
        },
        {
          h: "Einer eilt voraus, einer bleibt zurück",
          t: ["Jetzt stell dich selbst auf das mittlere Brett. Schau nach vorne: Der Vordere rollt dir davon. Dreh dich um: Der Hintere bleibt zurück. Für dich sieht es aus, als würden sich beide von dir entfernen, in entgegengesetzte Richtungen.",
            "Dabei zieht niemand den Hinteren nach hinten. Auch er wird nach vorne gezogen, nur schwächer als du. Du wirst ihm davongezogen. Das ist schon der ganze Trick hinter den zwei Fluten."],
          g(el) {
            const s = bild(el, 340, 164, "Dieselben drei Freunde, einmal vom Gehsteig und einmal vom mittleren Brett aus gesehen", `<g class="zu"></g><g id="h"></g><path class="lt" d="M-4 126H344"/>${[0, 1, 2].map((i) => brett(FREUND[i], `f${i}`)).join("")}<g id="p"></g>`);
            const z = zeile(el); let mit = 1, w = 6;
            const mal = () => {
              const q = (w / 10) ** 2, X = [26 + 40 * q, 68 + 96 * q, 110 + 152 * q], v = mit ? 170 - X[1] : 0;
              $(s, "#h").innerHTML = [-90, 10, 110, 210, 310, 410].map((x) => `<g transform="translate(${x + v} 126)"><path class="ld fett" d="M0 0V-34"/><circle cy="-46" r="19" class="fd rand"/></g>`).join("");
              X.forEach((x, i) => setze($(s, `#f${i}`), { transform: `translate(${x + v} 117)` }));
              const d = 56 * q; $(s, "#p").innerHTML = mit && w ? pfeil(X[2] + v, 32, X[2] + v + Math.max(8, d), 32, "lt fett", 10) + pfeil(X[0] + v, 32, X[0] + v - Math.max(8, d), 32, "lt fett", 10) : "";
              z.innerHTML = mit ? (w ? "Du bist in der Mitte. Vorne eilt einer <b>voraus</b>, hinten bleibt einer <b>zurück</b>." : "Du bist in der Mitte. Schieb die Zeit weiter.") : "Vom Gehsteig aus rollen <b>alle nach rechts</b>, nur verschieden schnell.";
            };
            wahl(el, ["Vom Gehsteig", "Von der Mitte"], (i) => { mit = i; mal(); }, 1);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 6, text: (x) => (x === 0 ? "Start" : x < 6 ? "früh" : "später") }, (x) => { w = x; mal(); });
            zeile(el, "Die dunklen Pfeile von der Mitte aus zeigen nicht, wer zieht, sondern wohin sich die zwei für dich bewegen.");
          },
        },
        {
          h: "So entstehen zwei Flutberge",
          t: ["Tauschen wir aus. Du in der Mitte wirst die Erde. Der Vordere wird das Meer auf der Seite zum Mond, der Hintere das Meer auf der Rückseite. Und der Mond zieht: vorne am stärksten, weil es dort näher ist, hinten am schwächsten.",
            "Es passiert dasselbe: Das vordere Wasser eilt der Erde ein Stück voraus. Das hintere bleibt zurück. Von der Erde aus gesehen wölbt sich das Meer auf beiden Seiten. Das sind die zwei <b>Flutberge</b>."],
          g(el) {
            const X = [46, 134, 222], y = 88;
            const s = bild(el, 340, 196, "Drei Freunde oder die Erde mit Wasser, rechts der Mond", `${mond(310, y, 24)}<g id="e"><path class="fb rand" d="${huelle(134, y, 62, 12.5)}"/>${erde(134, y, 42)}${T(134, y + 5, "Erde", "mitte fett")}</g><g id="f">${X.map((x, i) => `<g transform="translate(${x} ${y + 24})">${brett(FREUND[i], `g${i}`)}</g>`).join("")}</g>${X.map((x, i) => pfeil(x - [9, 17, 26][i], 164, x + [9, 17, 26][i], 164, "la fett", 9)).join("")}${T(46, 190, "schwach", "klein mitte")}${T(134, 190, "mittel", "klein mitte")}${T(222, 190, "stark", "klein mitte")}${T(310, 168, "Zug des", "klein mitte")}${T(310, 184, "Mondes", "klein mitte")}`);
            const z = zeile(el);
            wahl(el, ["Freunde", "Erde und Meer"], (i) => { setze($(s, "#f"), { opacity: 1 - i }); setze($(s, "#e"), { opacity: i }); z.innerHTML = i ? "Vorne eilt das Wasser <b>voraus</b>, hinten bleibt es <b>zurück</b>: zwei Flutberge." : "Hinten, Mitte, vorne: Der Mond zieht <b>verschieden stark</b>. Tausch sie gegen Erde und Meer."; });
            zeile(el, "Stark übertrieben. Auf den Mond stürzt die Erde nicht, weil beide umeinander kreisen. Seinem Zug gibt sie dabei trotzdem ständig nach.");
          },
        },
        {
          h: "Das Wasser kommt von den Seiten",
          t: ["Hier endet der Vergleich. Die Freunde rollen immer weiter auseinander, das Wasser nicht. Die Erde hält es fest, und zwar millionenfach stärker, als der Mond es hebt. Hochheben kann er es nicht.",
            "Sein ungleicher Zug kann es aber verschieben. Von den Seiten fließt Wasser nach vorne und nach hinten zusammen, bis dort Berge entstehen. An den Seiten fehlt es, dort sind Täler. Mitten im Ozean ist so ein Berg nur rund einen halben Meter hoch."],
          g(el) {
            const cx = 142, cy = 100;
            const s = bild(el, 340, 204, "Erde mit Wasserhülle, das Wasser wandert von oben und unten nach vorne und hinten", `<path id="w" class="fb rand"/>${erde(cx, cy, 46)}${T(cx, cy + 5, "Erde", "mitte fett")}${mond(312, cy, 22)}${T(312, cy + 42, "Mond", "klein mitte")}<g id="p" class="voll"></g><g id="a"></g>`);
            const z = zeile(el);
            regler(el, { name: "Der Mond wirkt", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "noch nicht" : w < 6 ? "ein wenig" : "ganz") }, (w) => {
              const hub = 1.45 * w; setze($(s, "#w"), { d: huelle(cx, cy, 70, hub) });
              $(s, "#p").innerHTML = Array.from({ length: 28 }, (_, i) => { const a0 = ((i + 0.5) / 28) * TAU, a = a0 - 0.024 * w * Math.sin(2 * a0), R = 46 + (24 + hub * Math.cos(2 * a)) * 0.52; return `<circle cx="${(cx + R * Math.cos(a)).toFixed(1)}" cy="${(cy - R * Math.sin(a)).toFixed(1)}" r="4" class="fp rand"/>`; }).join("");
              const bogen = (v, b) => { const q = (a) => [cx + 88 * Math.cos(a), cy - 88 * Math.sin(a)], [x1, y1] = q(v), [x2, y2] = q(b), t = Math.atan2(-Math.cos(b), -Math.sin(b)) + (b > v ? 0 : Math.PI), k = (d) => `${(x2 - 11 * Math.cos(t + d)).toFixed(1)} ${(y2 - 11 * Math.sin(t + d)).toFixed(1)}`; return `<path class="la fett" d="M${x1.toFixed(1)} ${y1.toFixed(1)}A88 88 0 0 ${b > v ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}M${k(0.55)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${k(-0.55)}"/>`; };
              $(s, "#a").innerHTML = w ? [[1.38, 0.72], [1.76, 2.42], [-1.38, -0.72], [-1.76, -2.42]].map(([v, b]) => bogen(v, b)).join("") : "";
              z.innerHTML = w === 0 ? "Ohne Mond wäre das Wasser <b>überall gleich hoch</b>." : w < 6 ? "Oben und unten fließt Wasser weg, <b>vorne und hinten</b> kommt es an." : "Zwei <b>Berge</b> vorne und hinten, zwei <b>Täler</b> dazwischen.";
            });
            zeile(el, "Stark übertrieben. Die Punkte zeigen, wohin das Wasser wandert.");
          },
        },
        {
          h: "Du fährst durch beide Berge",
          t: ["Die Flutberge bleiben zum Mond ausgerichtet. Die Erde dreht sich darunter weiter, und du drehst dich mit. Bei jeder Runde kommst du durch den vorderen Berg, ein Tal, den hinteren Berg und noch ein Tal. Darum kommt die Flut zweimal.",
            "So eine Runde dauert knapp 25 Stunden statt 24, weil der Mond inzwischen ein Stück weitergewandert ist. Daher kommen die 50 Minuten Verspätung aus Teil 1."],
          g(el) {
            const s = bild(el, 340, 190, "Links die Erde von oben mit dir darauf, rechts ein Hafen", `<path class="fb rand" d="${huelle(82, 88, 57, 11.5)}"/>${erde(82, 88, 36)}<g id="d"><path class="lt dick" d="M36 0H56"/><circle cx="56" r="8" class="fa rand voll"/></g>${mond(192, 88, 14)}${T(192, 120, "Mond", "klein mitte")}${T(82, 184, "Erde von oben", "klein mitte")}
              <path id="w" class="fb"/><path id="o" class="lt dick"/><path class="fd rand" d="M226 148H336V166H226Z"/><g id="b"><g transform="scale(.9)">${boot}</g></g>${T(281, 184, "bei dir", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 25, schritt: 0.5, wert: 0, text: (h) => `${zahl(h, h % 1 ? 1 : 0)} Stunden` }, (h) => {
              const p = Math.cos((2 * TAU * h) / TIDE), y = 104 - 32 * p, g = ((360 * h) / TIDE) % 360;
              setze($(s, "#d"), { transform: `translate(82 88) rotate(${-g})` }); setze($(s, "#w"), { d: `M226 ${y}H336V148H226Z` }); setze($(s, "#o"), { d: `M226 ${y}H336` }); setze($(s, "#b"), { transform: `translate(281 ${y - 3})` });
              z.innerHTML = p > 0.75 ? `Du bist im <b>${g > 90 && g < 270 ? "hinteren" : "vorderen"} Flutberg</b>. Das Wasser steht hoch.` : p < -0.75 ? "Du bist in einem <b>Tal</b>. Das Wasser steht tief." : Math.sin((2 * TAU * h) / TIDE) > 0 ? "Das Wasser sinkt: <b>Ebbe</b>." : "Das Wasser steigt: <b>Flut</b>.";
            });
            zeile(el, "Vereinfacht. In Wirklichkeit stehen Kontinente im Weg, und das Wasser schwappt zwischen ihnen hin und her. Der Takt bleibt derselbe.");
          },
        },
      ],
      merk: "Vorne zieht der Mond stärker als an der Erde, hinten schwächer. So entstehen zwei Flutberge. Die Erde dreht dich jeden Tag durch beide.",
      frage: { f: "Die Sonne zieht insgesamt viel stärker an der Erde als der Mond. Warum macht sie trotzdem die kleineren Flutberge?", a: ["Weil sie nur bei Tag am Meer zieht", "Weil ihre Wärme viel Wasser verdunsten lässt", "Weil sie vorne und hinten fast gleich zieht"], r: 2, w: "Flutberge entstehen nur durch den Unterschied. Die Sonne ist fast 400-mal so weit weg wie der Mond. Da macht es kaum etwas aus, welche Seite der Erde näher ist. Aber auch sie macht zwei Berge, vorne und hinten. Darum hilft sie dem Mond sogar bei Vollmond." },
    },
    {
      titel: "Warum merkt man in Italien fast nichts davon?",
      schritte: [
        {
          h: "Derselbe Mond, zwei Strände",
          t: ["In Sizilien kann dein Handtuch den ganzen Tag nahe am Wasser liegen. Das Meer hebt und senkt sich dort meist um weniger als 30 Zentimeter. An der deutschen Nordseeküste sind es bis zu rund 4 Meter.",
            "Dabei zieht über beiden derselbe Mond. Und beide Strände drehen sich jeden Tag durch die zwei Flutberge, die du aus Teil 2 kennst. Am Mond liegt es also nicht. Der Unterschied muss im Meer selbst stecken."],
          g(el) {
            const u = 166, M = 30, O = [["Nordsee", 4, 8], ["Sizilien", 0.3, 176]];
            const s = bild(el, 340, 192, "Zwei Hafenmauern im gleichen Maßstab mit Menschen davor", O.map(([n, , x], i) => `<rect x="${x}" y="22" width="156" height="${u - 22}" class="fd rand"/><path class="ld" d="${[1, 2, 3, 4].map((m) => `M${x + 4} ${u - m * M}h12`).join("")}"/>${i ? "" : [1, 2, 3, 4].map((m) => T(x + 21, u - m * M + 4, `${m} m`, "klein")).join("")}<g transform="translate(${x + 116} ${u})"><path class="fa rand" d="M-9 -18V-34A9 9 0 0 1 9 -34V-18L7 0H1V-14H-1V0H-7Z"/><circle cy="-46" r="7" class="fp rand"/></g><rect id="w${i}" x="${x}" width="156" class="fb rand" opacity=".72"/>${T(x + 78, 186, n, "klein mitte fett")}`).join(""));
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 12, schritt: 0.5, wert: 2, text: (h) => `${zahl(h, h % 1 ? 1 : 0)} Stunden` }, (h) => {
              const p = (1 + Math.cos((TAU * h) / 12)) / 2; O.forEach(([, m], i) => { const q = Math.max(1, m * M * p); setze($(s, `#w${i}`), { y: u - q, height: q }); });
              z.innerHTML = p < 0.05 ? "Das Wasser steht an beiden Orten <b>am tiefsten</b>." : `Über dem tiefsten Stand: Nordsee <b>${zahl(4 * p, 1)} Meter</b>, Sizilien <b>${Math.round(30 * p)} Zentimeter</b>.`;
            });
            zeile(el, "Beide im selben Maßstab, jeweils mit einem hohen Wert.");
          },
        },
        {
          h: "Ein Flutberg braucht viel Meer",
          t: ["Ein Flutberg entsteht, weil Wasser von weit her zusammenfließt. Je länger das Meer, desto mehr kommt zusammen. Denk an eine kurze und eine lange Badewanne. Kipp beide gleich wenig: In der langen steigt das Wasser am Ende viel höher.",
            "Der Mond macht im Grunde dasselbe. Er stellt das Wasser ein winziges Stück schräg, rund 8 Zentimeter auf 1.000 Kilometer. Erst in einem riesigen Ozean wird daraus ein ordentlicher Berg."],
          g(el) {
            const s = bild(el, 340, 150, "Eine leicht gekippte Badewanne, deren Länge sich ändern lässt", `<path class="ld" d="M6 140H334"/><g id="g"><path id="w" class="fb"/><path id="v" class="lt punktiert"/><path id="h" class="la sehrfett"/><path id="r" class="lt fett"/></g>`);
            const z = zeile(el), th = (5.5 * Math.PI) / 180;
            regler(el, { name: "Länge der Wanne", min: 1, max: 10, wert: 2, text: (w) => (w < 3 ? "kurz" : w < 7 ? "mittel" : "sehr lang") }, (w) => {
              const L = 15 + w * 14, d = L * Math.tan(th);
              setze($(s, "#g"), { transform: `translate(170 76) rotate(5.5)` });
              setze($(s, "#w"), { d: `M${-L} ${d}L${L} ${-d}V38H${-L}Z` }); setze($(s, "#v"), { d: `M${-L} 0H${L}` }); setze($(s, "#h"), { d: `M${L - 5} 0V${-d}` }); setze($(s, "#r"), { d: `M${-L} -30V38H${L}V-30` });
              z.innerHTML = w < 3 ? "Kurze Wanne: Am Ende steigt das Wasser <b>kaum</b> über die alte Linie." : w < 7 ? "Länger, und das Wasser steigt am Ende <b>schon mehr</b>." : "Gleich wenig gekippt, aber am Ende steigt es <b>viel höher</b>.";
            });
            zeile(el, "Punkte: Wasserstand vor dem Kippen. Die 8 Zentimeter sind eine eigene Rechnung aus Masse und Abstand des Mondes.");
          },
        },
        {
          h: "Die Tür zum Atlantik ist zu schmal",
          t: ["Für einen großen eigenen Flutberg ist das Mittelmeer zu klein. Es könnte sich aber Wasser vom Atlantik holen, wo die Flut kräftig steigt. Dafür gibt es nur eine Tür: die Straße von <b>Gibraltar</b>. Sie ist so schmal, dass du von Spanien nach Afrika hinüberschauen kannst.",
            "Denk an zwei Wannen mit einem kleinen Loch dazwischen. Steigt das Wasser links, rinnt ein wenig nach rechts. Doch bevor es dort merklich steigt, sinkt es links schon wieder."],
          g(el) {
            const B = 126, H = 34, s = bild(el, 340, 184, "Zwei Wannen mit einem Loch dazwischen, links Atlantik, rechts Mittelmeer", `<path id="l" class="fb"/><path id="r" class="fb"/><path class="lt fett" d="M10 30V150H330V30"/><path id="t" class="lt" style="stroke-width:14;stroke-linecap:butt"/><path id="a" class="la fett"/><path id="p"/>${T(84, 176, "Atlantik", "klein mitte fett")}${T(252, 176, "Mittelmeer", "klein mitte fett")}`);
            const z = zeile(el); let v = 0.014, zeit = 0;
            const mal = (t) => { const w = (t * TAU) / 5, k = v * 9, a = 1 / Math.hypot(1, 1 / k), f = Math.atan(1 / k), y1 = 88 - H * Math.cos(w), y2 = 88 - H * a * Math.cos(w - f); setze($(s, "#l"), { d: `M10 ${y1}H170V150H10Z` }); setze($(s, "#r"), { d: `M170 ${y2}H330V150H170Z` });
              const e = (y1 < y2 ? 1 : -1), q = Math.abs(y1 - y2); setze($(s, "#p"), { class: "la fett", opacity: q < 6 ? 0 : 1, d: e > 0 ? "M150 141H192M183 133L192 141L183 149" : "M190 141H148M157 133L148 141L157 149" }); };
            lauf(el, (t) => { zeit = t; mal(t); });
            regler(el, { name: "Loch", min: 1, max: 10, wert: 1, text: (w) => (w < 3 ? "winzig, wie in echt" : w < 7 ? "mittel" : "groß") }, (w) => {
              v = 0.014 * w * w; const k = v * 9, a = H / Math.hypot(1, 1 / k), o = 132 - w * 6; setze($(s, "#t"), { d: `M170 24V${o}` }); setze($(s, "#a"), { d: `M316 ${88 - a}H330M316 ${88 + a}H330M14 ${88 - H}H28M14 ${88 + H}H28` }); mal(zeit);
              z.innerHTML = w < 3 ? "Links schwappt es kräftig, rechts bleibt es <b>fast ruhig</b>." : w < 7 ? "Größeres Loch: Rechts schwappt es <b>schon mit</b>." : "Großes Loch: Rechts steigt es <b>fast so hoch</b> wie links.";
            });
            zeile(el, "Vereinfachtes Modell. Die Striche am Rand zeigen den höchsten und den tiefsten Stand.");
          },
        },
        {
          h: "Die Nordsee hat ein großes Tor",
          t: ["Moment, die Nordsee ist doch auch kein Ozean? Stimmt, allein hätte sie ebenfalls kaum Ebbe und Flut. Aber zwischen Schottland und Norwegen ist sie ein paar hundert Kilometer weit offen. Die Flut vom Atlantik läuft einfach herein.",
            "Auf dem Weg nach Süden wird das Meer immer seichter. Das bremst die Flut vorne ab, von hinten schiebt weiter Wasser nach. So staut es sich und steigt an der Küste höher als draußen."],
          g(el) {
            const s = bild(el, 340, 178, "Seitenansicht: Die Flut läuft vom tiefen Atlantik in die seichte Nordsee bis zur Küste", `<g class="zu"></g><path id="w" class="fb"/><path id="o" class="lt dick" /><path class="fd rand" d="M-6 156L70 150L130 118L200 112L270 98L312 72L346 66V184H-6Z"/><path class="lt dick" d="M322 70V34"/><path class="fa rand" d="M314 34H330V46H314Z"/>${T(8, 24, "Atlantik", "klein fett")}${T(196, 24, "Nordsee", "klein fett mitte")}${T(334, 24, "Küste", "klein fett ende")}<g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Die Flut läuft herein", min: 0, max: 10, wert: 0, text: (w) => (w < 4 ? "draußen" : w < 8 ? "unterwegs" : "an der Küste") }, (w) => {
              const x = 40 + w * 25, h = 8 + 22 * (w / 10) ** 1.7, b = 46 - w * 1.9, f = (q) => 80 - h * Math.exp(-(((q - x) / b) ** 2));
              setze($(s, "#w"), { d: `${kurve(f, -6, 320, 90)}V178H-6Z` }); setze($(s, "#o"), { d: kurve(f, -6, 320, 90) }); $(s, "#p").innerHTML = w < 10 ? pfeil(x - 14, 42, x + 16 - w * 0.8, 42, "la fett", 9) : "";
              z.innerHTML = w < 4 ? "Über tiefem Wasser ist die Flut <b>flach und breit</b>." : w < 8 ? "Der Boden kommt näher. Die Flut wird <b>langsamer und höher</b>." : "An der Küste hat sich das Wasser <b>aufgestaut</b>.";
            });
            zeile(el, "Schematisch, Höhen stark übertrieben.");
          },
        },
        {
          h: "Ganz oben in der Adria merkst du etwas",
          t: ["In Grado oder Venedig stimmt „fast nichts“ nicht ganz. Das Wasser hebt und senkt sich dort bei Vollmond und Neumond um fast einen Meter. Auch das erklärt die Badewanne.",
            "Die Adria ist eine lange, schmale Wanne, und oben im Norden ist sie zu. Schiebst du in der Wanne das Wasser an, klettert es am Ende hinauf. Genauso schiebt das übrige Mittelmeer im Takt der Flut von Süden an. Im Norden steigt es dann am meisten."],
          g(el) {
            const s = bild(el, 340, 160, "Die Adria als lange Wanne, links der offene Süden, rechts der Norden", `<g class="zu"></g><path id="w" class="fb"/><path id="o" class="lt dick"/><path class="lt fett" d="M-8 126H316V26"/><g id="b"><g transform="scale(.72)">${boot}</g></g>${T(8, 150, "Süden, offen", "klein")}${T(326, 150, "Venedig und Grado", "klein ende fett")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 12, schritt: 0.5, wert: 0, text: (h) => `${zahl(h, h % 1 ? 1 : 0)} Stunden` }, (h) => {
              const p = Math.cos((TAU * h) / 12), f = (x) => 76 - p * (4 + 26 * (Math.max(0, x) / 316) ** 2.2);
              setze($(s, "#w"), { d: `${kurve(f, -8, 316, 50)}V126H-8Z` }); setze($(s, "#o"), { d: kurve(f, -8, 316, 50) }); setze($(s, "#b"), { transform: `translate(284 ${f(284) - 2})` });
              z.innerHTML = p > 0.6 ? "Am geschlossenen Ende ist das Wasser <b>hinaufgeklettert</b>." : p < -0.6 ? "Jetzt ist es am Ende <b>besonders tief</b>." : "Das Boot im Norden bewegt sich <b>am meisten</b>.";
            });
            zeile(el, "Schematisch, Höhen stark übertrieben.");
          },
        },
      ],
      paare: [["Ebbe", "Das Wasser sinkt"], ["Flut", "Das Wasser steigt"], ["Flutberg", "Hier ist Wasser von weit her zusammengeflossen"], ["Gibraltar", "Schmale Tür vom Atlantik ins Mittelmeer"]],
      merk: "Das Mittelmeer ist zu klein für einen großen eigenen Flutberg, und durch Gibraltar kommt zu wenig Wasser vom Atlantik. Die Nordsee dagegen ist weit offen.",
      frage: { f: "Hat der Neusiedler See Ebbe und Flut?", a: ["Keine, die man merkt, er ist zu kurz", "Ja, so stark wie die Nordsee, der Mond ist ja derselbe", "Nein, denn der Mond zieht nur Salzwasser an"], r: 0, w: "Der Mond zieht auch hier. Aber auf ein paar Dutzend Kilometern kommt fast kein Wasser zusammen, das ergibt höchstens ein paar Millimeter." },
    },
  ],
  quellen: [
    ["Planet Wissen: Ebbe und Flut (Nordsee, Verspätung, fast geschlossene Meere)", "https://www.planet-wissen.de/natur/meer/meer-gezeiten-ebbe-flut-100.html"],
    ["Wikipedia: Gezeiten (Höhe im Ozean, Anteil der Sonne, seichte Meere)", "https://de.wikipedia.org/wiki/Gezeiten"],
    ["NOAA: Our Restless Tides (zwei Flutberge, Wasser fließt seitlich zusammen, Sonne und Mond)", "https://tidesandcurrents.noaa.gov/restles3.html"],
    ["Nationalpark Wattenmeer: Gezeiten (Flut der Nordsee kommt vom Atlantik, PDF)", "https://www.nationalpark-wattenmeer.de/wp-content/uploads/2021/10/FB_Gezeiten-web.pdf"],
    ["Fachzeitschrift Ocean Science 2011: Gezeiten im Mittelmeer (Höhen, enge Zugänge, PDF)", "https://os.copernicus.org/articles/7/429/2011/os-7-429-2011.pdf"],
    ["ISPRA: Gezeiten an Italiens Küsten (Venedig und Triest am stärksten)", "https://indicatoriambientali.isprambiente.it/en/node/5089"],
    ["Schräge des Wassers, Nordsee allein, Neusiedler See, Höhen für Sizilien und Venedig aus den Teilwellen, Modell mit zwei Wannen: eigene Rechnung", ""],
  ],
};
