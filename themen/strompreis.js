import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, zahl, ruhig, grenze, T } from "../grafik.js";

export const karte = {
  id: "strompreis", kat: "geld", titel: "Wie entsteht der Strompreis?", kurz: "Strompreis",
  deckel: `<path class="lt sehrfett" d="M100 58C100 34 112 18 138 20"/><path class="fb rand" d="M100 34L158 82V182H42V82Z"/><circle cx="100" cy="64" r="10" class="fp rand"/><path class="fc rand" d="M112 82L70 134H96L86 174L132 118H104Z"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const BIRNE = "M-13 -4a13 13 0 1 1 26 0C13 4 7 7 7 13H-7C-7 7 -13 4 -13 -4Z";
const birne = (x, y, g = 1) => `<g class="birne" transform="translate(${x} ${y}) scale(${g})"><circle cy="-4" r="28" class="fc gl" opacity="0"/><path class="fp rand" d="${BIRNE}"/><path class="fc hl" d="${BIRNE}" opacity="0"/><rect x="-7" y="13" width="14" height="9" class="fd rand"/></g>`;
const hell = (g, w) => { setze($(g, ".gl"), { opacity: (w * 0.45).toFixed(2) }); setze($(g, ".hl"), { opacity: w.toFixed(2) }); };
// Radfahrer, der ein Rad im Ständer dreht. Nullpunkt ist die Kurbel, das Hinterrad treibt einen Dynamo.
const radler = (x, y, g = 1) => `<g class="radler" transform="translate(${x} ${y}) scale(${g})"><path class="lt dick" d="M-72 36L-58 0L-44 36"/><circle cx="-58" r="30" class="fp rand"/><g class="sp"><path class="lt" d="M-30 0H30M0 -30V30"/></g><circle cx="62" r="34" class="fp rand"/><circle cx="62" r="3" class="fl"/>
  <path class="lt b1" style="stroke-width:7" opacity=".35"/><path class="lt dick" d="M-58 0L-16 -46L40 -50M-20 -58L0 0H-58M0 0L40 -50L62 0M40 -50L38 -66H52"/><path class="lt fett" d="M-30 -58H-10"/><path class="lt fett ku"/><path class="lt b0" style="stroke-width:8"/><path class="lb" style="stroke-width:13" d="M-16 -68L12 -98"/><path class="lb" style="stroke-width:7" d="M14 -96L28 -74L48 -68"/><circle cx="25" cy="-116" r="12" class="fp rand"/><circle cx="25" cy="-116" r="12" class="fa rot" opacity="0"/><path class="fl" d="M12 -119A13 13 0 0 1 38 -119Z"/><rect x="-42" y="18" width="16" height="14" rx="3" class="fc rand"/></g>`;
const tritt = (g, w) => {
  const b = (w * Math.PI) / 180, bein = (v) => { const x = 14 * Math.cos(v), y = 14 * Math.sin(v), dx = x + 16, dy = y + 62, d = Math.hypot(dx, dy), l = (1600 - 1764 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, 1600 - l * l)); return `M-16 -62L${(-16 + (dx * l + dy * h) / d).toFixed(1)} ${(-62 + (dy * l - dx * h) / d).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`; };
  setze($(g, ".sp"), { transform: `translate(-58 0) rotate(${(w * 2).toFixed(1)})` }); setze($(g, ".b0"), { d: bein(b) }); setze($(g, ".b1"), { d: bein(b + Math.PI) });
  setze($(g, ".ku"), { d: `M${(-14 * Math.cos(b)).toFixed(1)} ${(-14 * Math.sin(b)).toFixed(1)}L${(14 * Math.cos(b)).toFixed(1)} ${(14 * Math.sin(b)).toFixed(1)}` });
};
const kiste = (x, y, k) => `<g transform="translate(${x} ${y})">${[-11, 0, 11].map((a) => `<ellipse cx="${a}" cy="-11" rx="8" ry="7" class="fp rand voll"/>`).join("")}<rect x="-23" y="-8" width="46" height="22" rx="2" class="${k} rand"/><path class="lt" d="M-23 3H23"/></g>`;
const bauer = (x, y) => `<g transform="translate(${x} ${y})"><path class="fd rand" d="M-18 34V26Q-18 13 0 13T18 26V34Z"/><circle r="11" class="fp rand"/><path class="fl" d="M-18 -5H18V-8H10Q10 -18 0 -18T-10 -8H-18Z"/></g>`;
const muenzen = (x, y, n, k = "fc rand", h = 8) => Array.from({ length: n }, (_, i) => `<rect x="${x - 19}" y="${y - (i + 1) * h}" width="38" height="${h}" rx="3" class="${k}"/>`).join("");
const FLUEGEL = (r, k) => [0, 120, 240].map((g) => `<path class="${k} rand" transform="rotate(${g})" d="M${-r * 0.09} 0L${-r * 0.15} ${-r * 0.3}L0 ${-r}L${r * 0.12} ${-r * 0.3}L${r * 0.09} 0Z"/>`).join("");
const flamme = (x, y, g) => `<path transform="translate(${x} ${y}) scale(${g})" class="fa rand" d="M1 -14C3 -6 10 -3 9 5a9 9 0 0 1 -18 0C-9 0 -5 -1 -4 -6C-2 -4 0 -6 1 -14Z"/>`;
const gas = (zwei) => `<path class="fd rand" d="M6 26V-26H18V26"/><rect x="-24" y="-4" width="44" height="30" class="fd rand"/>${zwei ? flamme(-12, 13, 0.75) + flamme(7, 13, 0.75) : flamme(-2, 13, 0.75)}`;
// Kraftwerke, je etwa 50 breit, Boden bei y = 26. Eine Münze steht für 10 Euro.
const WERK = [
  ["Wind", 1, `<path class="fp rand" d="M-2 -8H2L4 26H-4Z"/><g transform="translate(0 -8)">${FLUEGEL(20, "fb")}</g><circle cy="-8" r="3" class="fl"/>`, "Der Wind ist gratis. Ein bisschen mehr Strom kostet <b>fast nichts</b>."],
  ["Sonne", 1, `<circle cx="14" cy="-18" r="8" class="fc rand voll"/><path class="fb rand" d="M-25 22L-15 -4H19L25 22Z"/><path class="lt" d="M-20 9H22M-3 -4L-8 22M8 -4L9 22"/>`, "Die Sonne schickt das Licht gratis. Auch hier kostet mehr Strom <b>fast nichts</b>."],
  ["Fluss", 2, `<path class="fb rand" d="M-25 -12H-4V26H-25Z"/><path class="fd rand" d="M-6 -22H3L10 26H-6Z"/><path class="lb fett" d="M8 20q5 -6 9 0t9 0"/>`, "Das Wasser fließt von selbst. Verlangt wird <b>nur wenig</b>."],
  ["Gas neu", 7, gas(0), "Das Gas muss gekauft werden. Das macht jede Portion Strom <b>teuer</b>."],
  ["Gas alt", 11, gas(1), "Braucht für dieselbe Portion Strom <b>mehr Gas</b> als ein neues. Das ist am teuersten."],
];
const X5 = (i) => 34 + i * 68;
const werk = (i, x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})">${WERK[i][2]}</g>`;
const mast = (x, y) => `<path class="lt dick" d="M${x - 11} ${y}L${x} ${y - 62}L${x + 11} ${y}M${x - 16} ${y - 50}H${x + 16}M${x - 6} ${y - 26}L${x + 8} ${y - 14}M${x + 6} ${y - 26}L${x - 8} ${y - 14}"/>`;

export default {
  stand: "1. Jänner 2027",
  einstieg: "Weht viel Wind, wird Strom an der Börse oft billig. Auf deiner Rechnung merkst du davon meist wenig. Warum das so ist, klären wir Schritt für Schritt. Wir beginnen bei einem Fahrrad.",
  schaetz: { f: "Von 100 Euro auf der Stromrechnung: Wie viel zahlst du ungefähr nur fürs Liefern, also für Leitungen und Zähler?", min: 0, max: 100, schritt: 1, r: 33, e: "Euro", w: "Rund ein Drittel der Rechnung geht an das Stromnetz (Stand November 2026). Was sonst noch draufsteht, siehst du in Teil 3." },
  teile: [
    {
      titel: "Warum muss Strom sofort verbraucht werden?",
      schritte: [
        {
          h: "Strom wird genau jetzt gemacht",
          t: ["Denk an ein altes Fahrrad mit Dynamo. Solange du trittst, leuchtet die Lampe. Hörst du auf, wird es finster. Das Licht gibt es nur, weil sich in diesem Moment jemand anstrengt.",
            "Mit der Lampe daheim ist es genauso. In den Leitungen liegt kein Vorrat. Der Strom wird in dem Moment gemacht, in dem du ihn brauchst, in einem <b>Kraftwerk</b>. Es ist der Radfahrer, der für dich tritt."],
          g(el) {
            const s = bild(el, 340, 186, "Jemand tritt auf einem Rad im Ständer, ein Kabel führt zu einer Lampe", `<path class="lt dick" d="M104 162V178H290V120"/>${radler(132, 134)}${birne(290, 98, 1.35)}`), z = zeile(el);
            let v = 0, w = 20, vorher = 0;
            lauf(el, (t) => { w += (t - vorher) * v * 42; vorher = t; tritt(s, w); });
            regler(el, { name: "Treten", min: 0, max: 8, wert: 0, text: (x) => (x === 0 ? "gar nicht" : x < 4 ? "langsam" : "schnell") }, (x) => { v = x; hell($(s, ".birne"), x / 8); z.innerHTML = x ? "Es leuchtet, <b>solange getreten wird</b>." : "Niemand tritt: <b>finster</b>. Schieb den Regler nach rechts."; });
          },
        },
        {
          h: "Jede Lampe macht das Treten schwerer",
          t: ["Kommt eine zweite Lampe dazu, geht das Treten schwerer. Denn jede Lampe holt sich ihre Kraft aus deinen Beinen. Mehr Licht heißt also: fester treten.",
            "Alle Leitungen, die Kraftwerke und Häuser verbinden, nennt man <b>Stromnetz</b>. Dort gilt dasselbe. Schaltest du den Föhn ein, muss irgendwo ein Kraftwerk ein klein wenig mehr leisten. Bei einem Föhn fällt das nicht auf. Bei hunderttausenden gleichzeitig schon."],
          g(el) {
            const P = [[244, 56], [306, 56], [244, 126], [306, 126]];
            const s = bild(el, 340, 186, "Rad mit Dynamo und vier Lampen", `<path class="lt dick" d="M72 162V178H275V86M244 76V86H306V76M244 146V156H306V146"/>${radler(100, 134)}<g id="t">${[[2, -128], [-4, -112], [6, -98], [50, -130]].map(([x, y]) => `<path class="fb rand voll" opacity="0" transform="translate(${100 + x} ${134 + y})" d="M0 -6C3 -1 4 1 4 3a4 4 0 0 1 -8 0C-4 1 -3 -1 0 -6Z"/>`).join("")}</g>${P.map(([x, y]) => birne(x, y, 0.95)).join("")}`), z = zeile(el);
            lauf(el, (t) => tritt(s, 20 + t * 150));
            regler(el, { name: "Lampen", min: 0, max: 4, wert: 1, text: (x) => x }, (n) => {
              $$(s, ".birne").forEach((g, i) => { hell(g, i < n ? 0.9 : 0); }); $$(s, "#t path").forEach((p, i) => setze(p, { opacity: i < (n - 1) * 1.4 ? 1 : 0 })); setze($(s, ".rot"), { opacity: (n * 0.22).toFixed(2) });
              z.innerHTML = ["Keine Lampe, das Rad läuft <b>fast von allein</b>.", "Eine Lampe: Das geht <b>leicht</b>.", "Zwei Lampen: Man <b>spürt</b> es.", "Drei Lampen: Jetzt wird es <b>anstrengend</b>.", "Vier Lampen: Gleiches Tempo, aber <b>viel mehr Kraft</b>."][n];
            });
          },
        },
        {
          h: "Kraft und Verbrauch müssen gleich sein",
          t: ["Trittst du zu schwach für deine Lampen, wird das Rad langsamer. Trittst du zu fest, wird es schneller. Nur wenn beides zusammenpasst, bleibt das Tempo gleich.",
            "Auch das Stromnetz hat so ein Tempo: 50 Takte pro Sekunde, das sind 50 <b>Hertz</b>. Darauf ist alles gebaut. Weicht es zu weit ab, müssen Teile des Netzes abgeschaltet werden. Darum muss in jedem Moment so viel Strom entstehen, wie gerade verbraucht wird."],
          g(el) {
            const s = bild(el, 340, 190, "Rad mit Dynamo, daneben eine Anzeige für das Tempo und fünf Lampen", `<path class="lt dick" d="M70 165V180H326M198 162V180M230 162V180M262 162V180M294 162V180M326 162V180"/>${radler(92, 140, 0.88)}<path class="fp rand" d="M214 82A50 50 0 0 1 314 82Z"/><path class="fb rand" d="M264 82L253.600 33.100A50 50 0 0 1 274.400 33.100Z"/><path id="n" class="la fett" d="M0 0V-42"/><circle cx="264" cy="82" r="6" class="fl"/>${T(264, 22, "50 Hertz", "klein mitte fett")}${T(206, 102, "langsam", "klein")}${T(328, 102, "schnell", "klein ende")}${[0, 1, 2, 3, 4].map((i) => birne(198 + i * 32, 144, 0.62)).join("")}`), z = zeile(el);
            let n = 4, k = 2, w = 20, vorher = 0;
            lauf(el, (t) => { w += (t - vorher) * (170 + (k - n) * 34); vorher = t; tritt(s, w); });
            const mal = () => { const d = k - n; setze($(s, "#n"), { transform: `translate(264 82) rotate(${d * 17})` }); $$(s, ".birne").forEach((g, i) => hell(g, i < n ? 0.9 : 0)); z.innerHTML = d < 0 ? "Zu wenig Kraft für so viele Lampen: Das Rad wird <b>langsamer</b>." : d > 0 ? "Zu viel Kraft für so wenige Lampen: Das Rad wird <b>schneller</b>." : "<b>Passt genau.</b> Das Tempo bleibt gleich."; };
            regler(el, { name: "Lampen", min: 1, max: 5, wert: 4, text: (x) => x }, (x) => { n = x; mal(); });
            regler(el, { name: "Tretkraft", min: 1, max: 5, wert: 2, text: (x) => x }, (x) => { k = x; mal(); });
            zeile(el, "Stark übertrieben. Im echten Netz sind die Abweichungen winzig.");
          },
        },
        {
          h: "Viele treten gemeinsam",
          t: ["Im Stromnetz tritt nicht einer allein, sondern viele Kraftwerke zusammen. In der Nacht brauchen wir wenig, am Abend viel. Also kommen Kraftwerke dazu oder machen Pause.",
            "Zum Glück sind wir berechenbar. Man weiß schon am Vortag ungefähr, wie viel gebraucht wird, und plant danach. Für den kleinen Rest stehen Kraftwerke bereit, die rasch nachregeln. In Österreich passt darauf die Firma Austrian Power Grid auf."],
          g(el) {
            const an = [1, 1, 1, 0, 0]; let n = 2, w = [0, 50, 100, 20, 70], vorher = 0;
            const s = bild(el, 340, 216, "Oben fünf Häuser, unten fünf Radfahrer zum Antippen, dazwischen die Anzeige für das Tempo", `${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(${X5(i)} 36)"><path class="fd rand" d="M-24 30V-4L0 -26L24 -4V30Z"/><rect x="-14" y="2" width="11" height="13" class="fe rand"/><rect x="4" y="2" width="11" height="13" class="fe rand"/></g>`).join("")}<path class="lt dick" d="M6 66H334"/><rect x="60" y="98" width="220" height="14" rx="7" class="fp rand"/><rect x="152" y="98" width="36" height="14" class="fb rand"/><path id="n" class="fa rand" d="M-8 -14H8L0 0Z"/>${T(170, 130, "50 Hertz", "klein mitte fett")}${T(60, 130, "langsam", "klein")}${T(280, 130, "schnell", "klein ende")}${[0, 1, 2, 3, 4].map((i) => `<g class="r"><rect x="${X5(i) - 33}" y="146" width="66" height="70" fill="none" pointer-events="all"/>${radler(X5(i) + 1, 196, 0.34)}</g>`).join("")}`), z = zeile(el);
            const r = $$(s, ".r");
            lauf(el, (t) => { r.forEach((g, i) => { if (an[i]) w[i] += (t - vorher) * 170; tritt(g, w[i]); }); vorher = t; });
            const mal = () => {
              const k = an.reduce((a, b) => a + b, 0), d = k - n; r.forEach((g, i) => setze($(g, ".radler"), { opacity: an[i] ? 1 : 0.3 }));
              $$(s, ".fe").forEach((f, i) => setze(f, { class: `${i < n * 2 ? "fc" : "fl"} rand fe` })); setze($(s, "#n"), { transform: `translate(${170 + d * 22} 97)` });
              z.innerHTML = `${n} ${n === 1 ? "Haus braucht" : "Häuser brauchen"} Strom, ${k} ${k === 1 ? "tritt" : "treten"}. ${d ? `<b>Zu ${d > 0 ? "viel" : "wenig"} Strom.</b> ${d > 0 ? "Schick jemanden in die Pause." : "Tipp noch jemanden an."}` : "<b>Passt genau.</b>"}`;
            };
            tippbar(s, ".r", (i) => { an[i] = 1 - an[i]; mal(); });
            wahl(el, ["Nacht", "Mittag", "Abend"], (i) => { n = [1, 3, 5][i]; mal(); }, 2);
          },
        },
        {
          h: "Speicher sind ein Umweg",
          t: ["Kann man Strom wirklich nicht aufheben? Doch, aber nur über einen Umweg. Ist zu viel Strom da, pumpt man damit Wasser in einen See am Berg. Fehlt Strom, rinnt es wieder hinunter und treibt ein Kraftwerk an. Das heißt <b>Pumpspeicher</b>.",
            "Batterien nehmen den Umweg über Chemie. Ein Teil geht dabei verloren, und irgendwann ist jeder Speicher voll oder leer. Das meiste wird deshalb weiterhin sofort verbraucht."],
          g(el) {
            const see = (x0, x1, y, tief, f) => { const h = tief * f, q = 10 * (1 - f); return `M${x0 + q} ${y + tief - h}H${x1 - q}L${x1 - 12} ${y + tief}H${x0 + 12}Z`; };
            const s = bild(el, 340, 212, "Zwei Seen am Berg, dazwischen ein Rohr mit Pumpe und Turbine", `<path class="fd rand" d="M0 212V60L26 44H30L42 82H110L122 44H126L150 74L214 156L236 170H238L250 200H322L334 170H340V212Z"/><path id="o" class="fb rand"/><path id="u" class="fb rand"/><path class="lt" style="stroke-width:13" d="M120 78L216 172L246 186"/><path class="lp" style="stroke-width:8" d="M120 78L216 172L246 186"/><g id="w" class="voll"></g><circle cx="216" cy="172" r="16" class="fc rand"/><path id="t" class="lt dick" d="M-10 0H10M0 -10V10"/><text id="g" x="250" y="40" class="mittel mitte fett"></text><text id="g2" x="250" y="62" class="klein mitte"></text>`), z = zeile(el);
            let ab = 0, f = 0.45, vorher = 0, dreh = 0, lage = "";
            const text = () => { const voll = !ab && f >= 0.99, leer = ab && f <= 0.11, neu = `${ab}${voll}${leer}`; if (neu === lage) return; lage = neu; $(s, "#g").textContent = voll || leer ? "Stillstand" : ab ? "Kraftwerk" : "Pumpe"; $(s, "#g2").textContent = voll ? "oben ist es voll" : leer ? "oben ist es leer" : ab ? "macht Strom" : "braucht Strom"; z.innerHTML = voll ? "Der obere See ist <b>voll</b>. Mehr lässt sich hier nicht aufheben." : leer ? "Der obere See ist <b>leer</b>. Jetzt müssen andere Kraftwerke ran." : ab ? "Das Wasser rinnt hinunter und <b>macht Strom</b>." : "Der Strom, der zu viel ist, <b>pumpt Wasser hinauf</b>."; };
            lauf(el, (t) => {
              const d = t - vorher; vorher = t; const alt = f; f = grenze(f + (ab ? -1 : 1) * d * 0.09, 0.1, 1); const l = alt !== f; if (l) dreh += (ab ? 1 : -1) * d * 200;
              setze($(s, "#o"), { d: see(32, 120, 50, 32, f) }); setze($(s, "#u"), { d: see(240, 332, 174, 26, 1.1 - f) }); setze($(s, "#t"), { transform: `translate(216 172) rotate(${dreh.toFixed(0)})` });
              $(s, "#w").innerHTML = l || !t ? [0, 1, 2, 3].map((i) => { let u = (t * 0.5 + i / 4) % 1; if (!ab) u = 1 - u; return `<circle cx="${(124 + u * 80).toFixed(1)}" cy="${(82 + u * 78).toFixed(1)}" r="4" class="fb rand"/>`; }).join("") : ""; text();
            });
            wahl(el, ["Zu viel Strom", "Zu wenig Strom"], (i) => { ab = i; if (ruhig()) { f = i ? 0.3 : 0.8; setze($(s, "#o"), { d: see(32, 120, 50, 32, f) }); setze($(s, "#u"), { d: see(240, 332, 174, 26, 1.1 - f) }); } text(); });
          },
        },
      ],
      merk: "Strom wird in dem Moment gemacht, in dem du ihn brauchst. Kraftwerke und Verbrauch müssen darum ständig gleich stark sein. Speicher helfen dabei, sind aber ein Umweg.",
      frage: { f: "In der Halbzeit schalten hunderttausende Leute gleichzeitig den Wasserkocher ein. Kein Kraftwerk zieht nach. Was passiert?", a: ["Das Tempo im Netz sinkt unter 50 Hertz", "Nichts, in den Leitungen ist genug Vorrat", "Das Tempo steigt, weil mehr Strom fließt"], r: 0, w: "Jeder Wasserkocher bremst ein wenig, wie eine weitere Lampe am Fahrrad. Tritt niemand fester, wird das Netz langsamer. Deshalb stehen Kraftwerke bereit, die schnell nachhelfen." },
    },
    {
      titel: "Wer bestimmt den Preis?",
      schritte: [
        {
          h: "Gekauft wird zuerst das Billigste",
          t: ["In Teil 1 kamen Kraftwerke dazu, wenn mehr Strom gebraucht wurde. Aber welche, und zu welchem Preis? Stell dir dafür einen kleinen Markt vor. Fünf Bauern verkaufen Erdäpfel, jeder hat eine Kiste.",
            "Alle Kisten sind gleich gut. Aber jeder Bauer verlangt mindestens, was ihn die Kiste gekostet hat, und das ist verschieden viel. Das Dorf nimmt zuerst die billigste, dann die nächste. Die teuren kommen nur dran, wenn viel gebraucht wird."],
          g(el) {
            const P = [9, 3, 14, 2, 4], folge = [...P].sort((a, b) => a - b);
            const s = bild(el, 340, 152, "Fünf Bauern mit je einer Kiste Erdäpfel und einem Preisschild", `<g id="g"></g>`), z = zeile(el);
            regler(el, { name: "Das Dorf braucht", min: 1, max: 5, wert: 2, text: (n) => `${n} ${n === 1 ? "Kiste" : "Kisten"}` }, (n) => {
              $(s, "#g").innerHTML = P.map((p, i) => { const j = folge.indexOf(p), an = j < n; return `<g opacity="${an ? 1 : 0.4}">${bauer(X5(i), 26)}${kiste(X5(i), 76, j === n - 1 ? "fa" : an ? "fb" : "fd")}<rect x="${X5(i) - 25}" y="104" width="50" height="28" rx="5" class="fgp rand"/>${T(X5(i), 123, `${p} €`, "mitte fett")}</g>`; }).join("");
              z.innerHTML = n === 1 ? `Eine Kiste reicht. Das Dorf nimmt die um <b>${folge[0]} Euro</b>.` : `Zuletzt kommt die Kiste um <b>${folge[n - 1]} Euro</b> dazu.`;
            });
            zeile(el, "Erfundene Preise. Das ist vorerst nur, was jeder mindestens verlangt.");
          },
        },
        {
          h: "Die letzte Kiste macht den Preis",
          t: ["Braucht das Dorf vier Kisten, muss es auch die um 9 Euro nehmen. Das spricht sich herum. Warum sollte der Bauer daneben seine gleich gute Kiste dann um 2 Euro hergeben?",
            "Also verlangen auch die billigeren jetzt 9 Euro. Der Preis richtet sich nach der letzten Kiste, die noch gebraucht wird. Den billigen Bauern bleibt dadurch etwas übrig. Der fünfte mit seinen 14 Euro verkauft heute nichts."],
          g(el) {
            const P = [2, 3, 4, 9, 14], B = 150;
            const s = bild(el, 340, 218, "Dieselben Kisten nach Preis gereiht, darüber Münzstapel und eine Linie für den Preis", `<g id="g" class="duenn"></g><path class="lt dick" d="M4 ${B}H336"/><path id="l" class="la fett"/><text id="t" x="6" y="18" class="fett"></text>`), z = zeile(el);
            regler(el, { name: "Das Dorf braucht", min: 1, max: 5, wert: 4, text: (n) => `${n} ${n === 1 ? "Kiste" : "Kisten"}` }, (n) => {
              const p = P[n - 1];
              $(s, "#g").innerHTML = P.map((q, i) => { const an = i < n; return `<g opacity="${an ? 1 : 0.35}">${an && q < p ? `<rect x="${X5(i) - 19}" y="${B - p * 8}" width="38" height="${(p - q) * 8}" class="fc zart"/>` : ""}${muenzen(X5(i), B, q)}${kiste(X5(i), 178, i === n - 1 ? "fa" : an ? "fb" : "fd")}${T(X5(i), 212, `${q} €`, "mitte")}</g>`; }).join("");
              setze($(s, "#l"), { d: `M4 ${B - p * 8}H${X5(n - 1) + 26}` }); $(s, "#t").textContent = `Jede Kiste kostet ${p} €`;
              z.innerHTML = n === 1 ? "Nur einer verkauft, zu <b>seinem Preis</b>." : `Der letzte verlangt ${p} Euro, also bekommen <b>alle ${p} Euro</b>.`;
            });
            zeile(el, "Erfundene Preise. Blasse Fläche: was den billigeren Bauern übrig bleibt.");
          },
        },
        {
          h: "Bei Strom stehen Kraftwerke in der Reihe",
          t: ["Für Strom gibt es so einen Markt wirklich: die <b>Strombörse</b>. Statt Bauern bieten dort Kraftwerke an. Jedes verlangt ungefähr, was es kostet, noch eine Portion Strom mehr zu machen.",
            "Da gibt es große Unterschiede. Wind, Sonne und Flüsse sind gratis. Ein Gaskraftwerk muss sein Gas kaufen, und ein altes braucht davon mehr als ein neues. So ergibt sich wieder eine Reihe, vom Billigsten zum Teuersten."],
          g(el) {
            const B = 128, s = bild(el, 340, 208, "Fünf Kraftwerke, darüber Münzstapel für ihre Kosten", `<path class="lt dick" d="M4 ${B}H336"/>${WERK.map(([n, k], i) => `<g class="k"><rect x="${X5(i) - 33}" y="10" width="66" height="196" fill="none" pointer-events="all"/><g class="duenn m">${muenzen(X5(i), B, k, "fc rand", 9)}</g>${werk(i, X5(i), 162)}${T(X5(i), 204, n, "klein mitte")}</g>`).join("")}`), z = zeile(el);
            const nimm = (i) => { $$(s, ".k").forEach((g, j) => { $$(g, ".m rect").forEach((r) => setze(r, { class: `${i === j ? "fa" : "fc"} rand` })); setze($(g, "text"), { class: `klein mitte${i === j ? " fett" : ""}` }); }); z.innerHTML = `<b>${WERK[i][0]}, ${WERK[i][1] * 10} Euro:</b> ${WERK[i][3]}`; };
            tippbar(s, ".k", nimm); nimm(0);
            zeile(el, "Tipp die Kraftwerke an. Eine Münze steht für 10 Euro. Erfundene Preise für gleich große Portionen. In Europa gibt es auch Kohle- und Atomkraftwerke.");
          },
        },
        {
          h: "Das letzte Kraftwerk macht den Preis",
          t: ["Ab jetzt läuft es wie am Markt. Gekauft wird der Reihe nach, bis genug Strom da ist. Das letzte Kraftwerk, das noch gebraucht wird, macht den Preis für alle. Die Börse rechnet das sogar genau so aus.",
            "Oft ist das ein Gaskraftwerk. Dann bekommt auch der Windpark dessen Preis, obwohl er fast nichts verlangt hätte. Mit dem Unterschied zahlt er zum Beispiel den Bau der Windräder. Ob ihm dabei zu viel bleibt, ist politisch umstritten."],
          g(el) {
            const B = 134, s = bild(el, 340, 214, "Kraftwerke der Reihe nach, mit Münzstapeln und einer Linie für den Preis", `<g id="g" class="duenn"></g><path class="lt dick" d="M4 ${B}H336"/><path id="l" class="la fett"/><text id="t" x="6" y="18" class="fett"></text>${WERK.map(([n], i) => `<g class="w">${werk(i, X5(i), 168)}${T(X5(i), 210, n, "klein mitte")}</g>`).join("")}`), z = zeile(el);
            regler(el, { name: "Stromverbrauch", min: 1, max: 5, wert: 3, text: (n) => ["sehr gering", "gering", "mittel", "hoch", "sehr hoch"][n - 1] }, (n) => {
              const p = WERK[n - 1][1]; $$(s, ".w").forEach((g, i) => setze(g, { opacity: i < n ? 1 : 0.3 }));
              $(s, "#g").innerHTML = WERK.map(([, q], i) => `<g opacity="${i < n ? 1 : 0.3}">${i < n && q < p ? `<rect x="${X5(i) - 19}" y="${B - p * 9}" width="38" height="${(p - q) * 9}" class="fc zart"/>` : ""}${muenzen(X5(i), B, q, i === n - 1 ? "fa rand" : "fc rand", 9)}</g>`).join("");
              setze($(s, "#l"), { d: `M4 ${B - p * 9}H${X5(n - 1) + 26}` }); $(s, "#t").textContent = `Preis für alle: ${p * 10} €`;
              z.innerHTML = `<b>${WERK[n - 1][0]}</b> kommt als Letztes dran. ${n === 1 ? "Mehr braucht es nicht." : `Alle bekommen <b>${p * 10} Euro</b>${n > 3 ? ", auch der Windpark" : ""}.`}`;
            });
            zeile(el, "Erfundene Preise. Blasse Fläche: was den Billigeren übrig bleibt.");
          },
        },
        {
          h: "Viel Wind schiebt Teures hinaus",
          t: ["Jetzt kommt Wind auf. Windstrom ist billig, also stellt er sich ganz vorne an. Alle anderen rutschen nach hinten, und am Ende der Reihe werden die teuersten Kraftwerke nicht mehr gebraucht.",
            "Damit ist auf einmal ein billigeres Kraftwerk das letzte, und der Preis sinkt für alle. Flaut der Wind ab, läuft es umgekehrt: Gas wird wieder gebraucht, und Strom wird teurer. Darum schwankt der Börsenpreis mit dem Wetter."],
          g(el) {
            const an = [1, 0, 0, 0], w = [10, 40, 70, 100], X = (i) => 25 + i * 41; let vorher = 0;
            const s = bild(el, 340, 234, "Vier Windräder zum Antippen, darunter die Reihe der Kraftwerke", `<path class="ld dick" d="M4 110H336"/>${an.map((_, i) => { const x = 50 + i * 80; return `<g class="r"><rect x="${x - 38}" y="4" width="76" height="110" fill="none" pointer-events="all"/><path class="fp rand" d="M${x - 3} 44H${x + 3}L${x + 6} 110H${x - 6}Z"/><g class="f"></g><circle cx="${x}" cy="44" r="5" class="fl"/></g>`; }).join("")}<rect x="4" y="142" width="165" height="52" rx="8" class="fgp rand"/><rect x="129" y="145" width="37" height="46" rx="5" class="fa"/><g id="q"></g>${T(4, 134, "wird gebraucht", "klein fett")}<text id="n" x="336" y="134" class="klein ende">nicht gebraucht</text><path class="fa rand" d="M147 196L156 205H178V231H116V205H138Z"/><text id="t" x="147" y="224" class="mitte fett aufa"></text>`), z = zeile(el);
            const f = $$(s, ".f");
            const mal = () => {
              const n = an.filter(Boolean).length, q = [...Array(n).fill(0), 1, 2, 3, 4], p = WERK[q[3]][1] * 10;
              f.forEach((g, i) => (g.innerHTML = FLUEGEL(36, an[i] ? "fb" : "fd")));
              $(s, "#q").innerHTML = q.map((k, i) => `<g opacity="${i < 4 ? 1 : 0.35}">${i === 3 ? `<rect x="${X(i) - 16}" y="148" width="32" height="40" rx="3" class="fp"/>` : ""}${werk(k, X(i), 168, 0.62)}</g>`).join("");
              $(s, "#t").textContent = `${p} €`; setze($(s, "#n"), { opacity: n ? 1 : 0 });
              z.innerHTML = ["<b>Windstill.</b> Sogar das alte Gaskraftwerk wird gebraucht, es macht den Preis.", "Das <b>alte Gaskraftwerk fällt weg</b>. Jetzt macht das neue den Preis.", "Gas wird <b>gar nicht mehr gebraucht</b>. Der Fluss macht den Preis.", "Auch der Fluss wird nicht mehr gebraucht. Strom ist <b>sehr billig</b>.", "Der Wind <b>reicht allein</b>. Strom ist sehr billig."][n];
            };
            tippbar(s, ".r", (i) => { an[i] = 1 - an[i]; mal(); }); mal();
            lauf(el, (t) => { f.forEach((g, i) => { if (an[i]) w[i] += (t - vorher) * 80; setze(g, { transform: `translate(${50 + i * 80} 44) rotate(${w[i].toFixed(1)})` }); }); vorher = t; });
            zeile(el, "Tipp auf die Windräder. Der Verbrauch bleibt hier gleich. Erfundene Preise.");
          },
        },
      ],
      merk: "An der Strombörse kommen die billigsten Kraftwerke zuerst dran. Das letzte, das noch gebraucht wird, macht den Preis für alle. Viel Wind schiebt die teuren hinaus, dann wird es billiger.",
      frage: { f: "Ein windiger Sonntag: Gas wird nicht gebraucht, das teuerste laufende Kraftwerk steht am Fluss. Welchen Preis bekommt der Windpark?", a: ["Den vom Gaskraftwerk, wie an jedem Tag", "Den vom Kraftwerk am Fluss", "Seinen eigenen, also fast gar nichts"], r: 1, w: "Es zählt das letzte Kraftwerk, das wirklich gebraucht wird. Heute ist das der Fluss, also gilt sein Preis für alle. Gas spielt nur mit, wenn es auch läuft." },
    },
    {
      titel: "Was steht auf deiner Rechnung?",
      schritte: [
        {
          h: "Es zählt, wie stark und wie lange",
          t: ["In Teil 2 ging es um den Preis an der Börse. Jetzt schauen wir heim zu dir. Im Haus zählt ein <b>Stromzähler</b> mit, wie viel du verbrauchst.",
            "Dabei kommt es auf zwei Dinge an. Wie stark ein Gerät zieht, misst man in <b>Watt</b>. Dazu kommt, wie lange es läuft. 1.000 Watt eine Stunde lang sind eine <b>Kilowattstunde</b>. Ein schwaches Gerät, das lange läuft, kann also gleich viel brauchen wie ein starkes, das kurz läuft."],
          g(el) {
            const G = [["Lampe", 10], ["Fernseher", 100], ["Föhn", 1000]], K = (i) => [136 + (i % 5) * 40, 22 + Math.floor(i / 5) * 40]; let n = 1, h = 5;
            const s = bild(el, 340, 136, "Ein Gerät und zehn Würfel, die sich füllen", `<g class="ge">${birne(58, 62, 1.8)}</g><g class="ge"><rect x="10" y="24" width="98" height="62" rx="5" class="fl"/><rect x="17" y="31" width="84" height="48" class="fb"/><path class="lt fett" d="M59 86V100M36 101H82"/></g><g class="ge"><path class="fa rand" d="M50 62H70L64 108H46Z"/><path class="fb rand" d="M16 34H74A17 17 0 0 1 74 70H16L10 64V40Z"/><path class="lt dick" d="M18 42V62M26 42V62"/><path class="lt dick" d="M55 108Q56 124 80 122"/></g>${Array.from({ length: 10 }, (_, i) => { const [x, y] = K(i); return `<rect x="${x}" y="${y}" width="34" height="34" rx="4" class="fp rand"/><rect class="fu fc" x="${x + 1}" width="32" rx="3"/>`; }).join("")}${T(235, 122, "Würfel: je 1 Kilowattstunde", "klein mitte")}`), z = zeile(el);
            hell($(s, ".birne"), 0.9);
            const mal = () => { const k = (G[n][1] * h) / 1000; $$(s, ".ge").forEach((g, i) => setze(g, { opacity: i === n ? 1 : 0 })); $$(s, ".fu").forEach((r, i) => { const v = 32 * grenze(k - i, 0, 1); setze(r, { y: K(i)[1] + 33 - v, height: v }); }); z.innerHTML = `${n === 2 ? "1.000" : G[n][1]} Watt mal ${h} ${h === 1 ? "Stunde" : "Stunden"}: <b>${zahl(k, k % 1 ? (n ? 1 : 2) : 0)} ${k === 1 ? "Kilowattstunde" : "Kilowattstunden"}</b>.`; };
            wahl(el, G.map((g) => g[0]), (i) => { n = i; mal(); }, 1);
            regler(el, { name: "Laufzeit", min: 1, max: 10, wert: 5, text: (x) => `${x} h` }, (x) => { h = x; mal(); });
            zeile(el, "Runde Beispielwerte. Was dein Gerät zieht, steht meist auf einem Pickerl.");
          },
        },
        {
          h: "Drei Teile, wie bei einer Pizza",
          t: ["Bestellst du eine Pizza, zahlst du nicht nur die Pizza. Dazu kommen die Lieferung und die Steuer. Bei der Stromrechnung ist es genauso, nur heißen die Teile anders.",
            "Der Strom selbst heißt <b>Energie</b>. Die Lieferung über die Leitungen heißt <b>Netz</b>. Der dritte Teil sind <b>Steuern und Abgaben</b>. Der Preis von der Börse steckt nur im ersten Teil. Schauen wir uns die drei einzeln an."],
          g(el) {
            const N = [["Pizza", "Lieferung", "Steuer"], ["Energie", "Netz", "Abgaben"]], W = [["Das, was du eigentlich haben willst.", "Jemand bringt sie bis zu deiner Tür.", "Ein Teil geht an den Staat."], ["Der Strom selbst. Das, was du eigentlich haben willst.", "Masten, Kabel und Zähler bringen ihn zu dir.", "Wie viel das ist, beschließt die Politik."]];
            const I = [[`<path class="fc rand" d="M-16 -12Q0 -20 16 -12L0 18Z"/><circle cx="-4" cy="-6" r="3.500" class="fa rand voll"/><circle cx="5" cy="-3" r="3.500" class="fa rand voll"/>`, `<path class="fa rand" d="M-16 -16H2V2H-16Z"/><path class="lt dick" d="M-16 8H10L16 -12H10"/><circle cx="-9" cy="12" r="6" class="fl"/><circle cx="12" cy="12" r="6" class="fl"/>`, 0], [`<g transform="translate(0 -3)"><path class="fc rand" d="${BIRNE}"/><rect x="-7" y="13" width="14" height="7" class="fd rand"/></g>`, `<g transform="translate(0 17) scale(.56)">${mast(0, 0)}</g>`, 0]].map((a) => [a[0], a[1], `<circle r="15" class="fc rand"/><path class="lt dick" d="M-5 -7H5M-5 0H5M-5 7H5"/>`]);
            const s = bild(el, 340, 184, "Eine Rechnung mit drei Zeilen zum Antippen", `<path class="fp rand" d="M62 6H278V178L266 170L254 178L242 170L230 178L218 170L206 178L194 170L182 178L170 170L158 178L146 170L134 178L122 170L110 178L98 170L86 178L74 170L62 178Z"/><g id="g">${[0, 1, 2].map((i) => `<g class="p"><rect x="72" y="${16 + i * 50}" width="196" height="44" rx="5" class="f${"cbd"[i]} rand ho"/><rect x="76" y="${20 + i * 50}" width="40" height="36" rx="4" class="fp"/><g class="ic" transform="translate(96 ${38 + i * 50})"></g><text x="192" y="${43 + i * 50}" class="mitte fett auf${"cbd"[i]}"></text></g>`).join("")}</g>`), z = zeile(el);
            let a = 0, k = 0;
            const mal = () => { $$(s, ".p").forEach((g, i) => { $(g, ".ic").innerHTML = I[a][i]; $(g, "text").textContent = N[a][i]; $(g, ".ho").style.strokeWidth = i === k ? 4 : ""; }); z.innerHTML = `<b>${N[a][k]}:</b> ${W[a][k]}`; };
            tippbar(s, ".p", (i) => { k = i; mal(); });
            wahl(el, ["Pizza", "Strom"], (i) => { a = i; mal(); });
            zeile(el, "Tipp die Zeilen an. Ihre Größe sagt nichts über den Preis.");
          },
        },
        {
          h: "Energie: Die Börse kommt später an",
          t: ["An der Börse kaufst du nicht selbst ein. Das macht dein <b>Lieferant</b>, also die Firma, mit der du den Vertrag hast. Er ist die Pizzeria. Oft verspricht er dir einen Preis, der länger gleich bleibt.",
            "Darum siehst du eine stürmische Nacht nicht auf der Rechnung. Erst wenn Strom an der Börse länger billig bleibt, werden oft auch neue Verträge billiger. Es gibt aber auch flexible Tarife, die mit der Börse mitschwanken."],
          g(el) {
            const B = 172; let w = 2, flex = 0, d = 0, vorher = 0;
            const s = bild(el, 340, 200, "Windrad, daneben ein Münzstapel für die Börse und einer für deinen Vertrag", `<path class="fp rand" d="M67 62H73L78 ${B}H62Z"/><g id="f">${FLUEGEL(50, "fb")}</g><circle cx="70" cy="62" r="6" class="fl"/><path class="lt dick" d="M4 ${B}H336"/><g id="g" class="duenn"></g><text id="a" x="184" class="mitte fett"></text><text id="b" x="284" class="mitte fett"></text>${T(184, 192, "Börse", "klein mitte")}${T(284, 192, "dein Vertrag", "klein mitte")}`), z = zeile(el);
            lauf(el, (t) => { d += (t - vorher) * w * 24; vorher = t; setze($(s, "#f"), { transform: `translate(70 62) rotate(${(d + 20).toFixed(1)})` }); });
            const mal = () => { const a = 14 - w, b = flex ? a + 2 : 12; $(s, "#g").innerHTML = muenzen(184, B, a) + muenzen(284, B, b, "fa rand"); [["#a", a], ["#b", b]].forEach(([q, v]) => { setze($(s, q), { y: B - v * 8 - 8 }); $(s, q).textContent = `${v} Cent`; }); z.innerHTML = flex ? "Dein Preis <b>geht mit der Börse mit</b>, hinauf und hinunter." : "Die Börse schwankt mit dem Wind. Dein Preis <b>bleibt gleich</b>."; };
            wahl(el, ["Fixer Preis", "Flexibel"], (i) => { flex = i; mal(); });
            regler(el, { name: "Wind", min: 0, max: 12, wert: 2, text: (x) => (x === 0 ? "windstill" : x < 5 ? "schwach" : x < 9 ? "mittel" : "stark") }, (x) => { w = x; mal(); });
            zeile(el, "Erfundene Preise pro Kilowattstunde. Flexibel heißt hier: Börse plus 2 Cent für den Lieferanten.");
          },
        },
        {
          h: "Netz: Die Straße bleibt dieselbe",
          t: ["Die Pizzeria kannst du dir aussuchen, die Straße zu deinem Haus nicht. Beim Strom ist es auch so: Den Lieferanten kannst du wechseln. Masten und Kabel gehören aber dem <b>Netzbetreiber</b> deiner Gegend, und der bleibt.",
            "Weil er keine Konkurrenz hat, legt eine Behörde fest, was er verlangen darf: die E-Control. Dieser Teil macht rund ein Drittel der Rechnung aus (Stand November 2026)."],
          g(el) {
            const X = [58, 170, 282], N = ["A", "B", "C"]; let k = 0;
            const s = bild(el, 340, 226, "Oben drei Lieferanten zum Antippen, unten die Leitung vom Kraftwerk zum Haus", `<path id="w" class="la dick punktiert"/>${X.map((x, i) => `<g class="l"><rect x="${x - 44}" y="2" width="88" height="70" fill="none" pointer-events="all"/><rect x="${x - 34}" y="24" width="68" height="44" class="fp rand ho"/><path class="fd rand da" d="M${x - 40} 26L${x - 34} 8H${x + 34}L${x + 40} 26Z"/>${T(x, 54, N[i], "mittel mitte fett")}</g>`).join("")}
              ${werk(0, 30, 172)}${mast(112, 198)}${mast(190, 198)}<path class="lb fett" d="M34 168Q70 166 96 148Q150 168 174 148Q230 172 272 164"/><g id="e" class="voll"></g><path class="fd rand" d="M272 198V158L298 134L324 158V198Z"/><rect x="290" y="170" width="16" height="28" class="fp rand"/><path class="lt dick" d="M4 198H336"/><g id="m"><circle r="10" class="fc rand voll"/><text y="5" class="mitte fett">€</text></g>${T(150, 220, "Netz: immer dasselbe", "klein mitte fett")}`), z = zeile(el);
            const P = [[34, 168], [96, 148], [174, 148], [272, 164]], tief = [4, 10, 8];
            lauf(el, (t) => {
              const u = (t * 0.4 + 0.5) % 1, x = X[k]; setze($(s, "#m"), { transform: `translate(${(298 + (x - 298) * u).toFixed(1)} ${(132 - 60 * u).toFixed(1)})` });
              $(s, "#e").innerHTML = [0, 1, 2, 3, 4].map((i) => { const v = ((t * 0.25 + i / 5) % 1) * 3, j = Math.floor(v), q = v - j, [a, b] = [P[j], P[j + 1]]; return `<circle cx="${(a[0] + (b[0] - a[0]) * q).toFixed(1)}" cy="${(a[1] + (b[1] - a[1]) * q + tief[j] * 4 * q * (1 - q)).toFixed(1)}" r="4" class="fc rand"/>`; }).join("");
            });
            const nimm = (i) => { k = i; $$(s, ".l").forEach((g, j) => setze($(g, ".da"), { class: `${i === j ? "fa" : "fd"} rand da` })); setze($(s, "#w"), { d: `M298 132L${X[i]} 72` }); z.innerHTML = `Du zahlst die Energie bei <b>Lieferant ${N[i]}</b>. Leitung und Strom sind dieselben.`; };
            tippbar(s, ".l", nimm); nimm(0);
            zeile(el, "Tipp oben einen anderen Lieferanten an. Kleine Punkte: der Strom. Stark vereinfacht.");
          },
        },
        {
          h: "Warum die Rechnung nur wenig sinkt",
          t: ["Bleiben die Steuern und Abgaben. Auf die ganze Rechnung kommt Umsatzsteuer, dazu gibt es eigene Abgaben auf Strom. Wie hoch sie sind, beschließt die Politik, und das ändert sich immer wieder.",
            "Jetzt siehst du, warum viel Wind nicht gleich eine kleine Rechnung macht. Er drückt nur einen der drei Teile. Selbst wenn die Energie um die Hälfte billiger wird, zahlst du noch deutlich mehr als die halbe Rechnung."],
          g(el) {
            const M = 1.2, O = 32, teil = (x, v) => { let y = O; return v.map((h, i) => { const H = h * M, r = `<rect x="${x}" y="${y.toFixed(1)}" width="104" height="${H.toFixed(1)}" class="f${"cbd"[i]} rand"/>${T(x + 52, (y + H / 2 + 4).toFixed(1), ["Energie", "Netz", "Abgaben"][i], `klein mitte auf${"cbd"[i]}`)}`; y += H; return r; }).join(""); };
            const s = bild(el, 340, 206, "Zwei Rechnungen nebeneinander, vorher und jetzt", `${teil(44, [42, 33, 25])}${T(96, 22, "100 €", "mitte fett")}${T(96, 202, "vorher", "klein mitte")}<g id="g"></g><text id="t" x="244" y="22" class="mitte fett"></text>${T(244, 202, "jetzt", "klein mitte")}`), z = zeile(el);
            regler(el, { name: "Preis für Energie", min: -50, max: 50, schritt: 10, wert: -50, text: (w) => (w ? `${w > 0 ? "+" : "−"}${Math.abs(w)} %` : "wie vorher") }, (w) => {
              const e = (42 * w) / 100, v = [42 + e, 33, 25 + e * 0.2], g = v[0] + v[1] + v[2], d = Math.round(g - 100); $(s, "#g").innerHTML = teil(192, v); $(s, "#t").textContent = `${Math.round(g)} €`;
              z.innerHTML = w ? `Die Energie wird ${Math.abs(w)} Prozent ${w < 0 ? "billiger" : "teurer"}, die ganze Rechnung nur <b>${Math.abs(d)} Prozent</b>.` : "Beide Rechnungen sind gleich hoch.";
            });
            zeile(el, "Rechenbeispiel. Das Drittel für das Netz ist belegt, 42 Euro für Energie und 25 Euro für Abgaben sind angenommen.");
          },
        },
      ],
      paare: [["Kilowattstunde", "1.000 Watt, eine Stunde lang"], ["Strombörse", "Das letzte Kraftwerk macht dort den Preis"], ["Lieferant", "Von ihm kaufst du, ihn kannst du wechseln"], ["Netzbetreiber", "Bringt den Strom zu dir, ist vorgegeben"]],
      merk: "Deine Rechnung hat drei Teile: den Strom selbst, das Netz und die Abgaben. Der Börsenpreis steckt nur im ersten Teil, und dort kommt er oft erst später an.",
      frage: { f: "In einer stürmischen Nacht kostet Strom an der Börse null. Du hast einen flexiblen Tarif und lädst dein Elektroauto. Ist das gratis?", a: ["Ja, denn null mal irgendwas ist null", "Nein, flexible Tarife sind davon ausgenommen", "Nein, Netz und Abgaben fallen trotzdem an"], r: 2, w: "Die Börse wirkt nur auf den Energieteil. Die Leitung wird trotzdem benützt, und auch Abgaben fallen an. Viele Lieferanten verrechnen außerdem einen Aufschlag." },
    },
  ],
  quellen: [
    ["EnBW: Merit-Order, die Reihenfolge der Kraftwerke", "https://www.enbw.com/unternehmen/themen/kohleausstieg/merit-order.html"],
    ["News: Das Merit-Order-Prinzip", "https://www.news.at/a/merit-order-prinzip"],
    ["Austrian Power Grid: Netzfrequenz", "https://markttransparenz.apg.at/en/markt/Markttransparenz/Netzregelung/Netzfrequenz"],
    ["E-Control: Tätigkeitsbericht 2026, Anteil der Netzentgelte", "https://www.e-control.at/documents/1785851/0/EC_TB26_10.03_barriere_END.cleaned.pdf"],
    ["News, 10. November 2026: Wer die Netzentgelte festlegt", "https://www.news.at/buergerservice/netzentgelte-erklaert"],
    ["Tiroler Tageszeitung, 11. November 2026: Netzanteil und Abgaben", "https://www.tt.com/artikel/30946640/strom-nullsummenspiel-fuer-haushalte-50-euro-sparen-49-euro-zahlen"],
    ["Markt, Preise, Geräte und Rechnungsbeispiel: eigene Rechnung mit erfundenen Werten", ""],
  ],
};
