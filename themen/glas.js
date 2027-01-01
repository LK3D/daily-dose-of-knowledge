import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, wuerfel, grenze, T } from "../grafik.js";

export const karte = {
  id: "glas", kat: "gemacht", titel: "Wie wird Glas gemacht?", kurz: "Glas",
  deckel: `<path class="fb rand" d="M50 16H82V58C82 72 104 78 104 104V174Q104 184 94 184H38Q28 184 28 174V104C28 78 50 72 50 58Z"/><path class="fa rand" d="M46 10H86V28H46Z"/><path class="lp fett" d="M42 108V164M42 98V97"/><path class="fd rand" d="M98 92H180L170 176Q169 184 160 184H118Q109 184 108 176Z"/><path class="fc rand" d="M102 122H176L170 174Q169 179 160 179H118Q109 179 108 174Z"/><path class="lp fett" d="M118 132L122 164"/>`,
};

/* ---- Echte Farben der Stoffe und Bausteine, die in mehreren Bildern gleich aussehen ---- */
const SAND = "#E8C98F", GLUT = "#FF8A2B", GLAS = "#BFE6DF", ZUCKERL = "#F2B33D", ZINN = "#AEB6C2", WASSER = "#8FCBEA";
const misch = (a, b, q) => `#${[1, 3, 5].map((i) => { const u = parseInt(a.slice(i, i + 2), 16), v = parseInt(b.slice(i, i + 2), 16); return Math.round(u + (v - u) * grenze(q, 0, 1)).toString(16).padStart(2, "0"); }).join("")}`;
const flammen = (x, y, n, t, g) => Array.from({ length: n }, (_, i) => { const X = x + i * 24, h = g * (20 + 5 * Math.sin(t * 8 + i * 2)); return `<path fill="${i % 2 ? "#FFD23F" : "#F2542D"}" d="M${X - 10} ${y}Q${X - 10} ${(y - h * 0.4).toFixed(1)} ${X} ${(y - h).toFixed(1)}Q${X + 10} ${(y - h * 0.4).toFixed(1)} ${X + 10} ${y}Z"/>`; }).join("");
// Thermometer mit Grad von 0 bis 2000
const thermo = (x, marken) => `<rect x="${x - 8}" y="18" width="16" height="132" rx="8" class="fp rand"/><rect id="q" x="${x - 4}" width="8" class="fa"/><circle cx="${x}" cy="156" r="13" class="fa rand"/>${marken.map(([g, t, k]) => `<path class="lt" d="M${x + 8} ${150 - g * 0.064}h7"/>${t.map((u, i) => T(x + 18, 154 - g * 0.064 + i * 14, u, `klein ${k || ""}`)).join("")}`).join("")}`;
const grad = (s, g) => setze($(s, "#q"), { y: 150 - g * 0.064, height: g * 0.064 + 2 });
// Netz aus Sandteilchen: 6 mal 4 Stück, dazwischen Verbindungen
const NETZ = Array.from({ length: 24 }, (_, i) => [30 + (i % 6) * 36, 30 + Math.floor(i / 6) * 40]);
const BAND = NETZ.flatMap((_, i) => [...(i % 6 < 5 ? [[i, i + 1]] : []), ...(i < 18 ? [[i, i + 6]] : [])]);
const LOS = [7, 20, 29, 13, 3, 24, 34, 16, 10, 31, 1, 22];
const koerner = (P) => P.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${SAND}" class="rand voll"/>`).join("");
const baender = (P, weg = []) => `<path class="lt dick" d="${BAND.map(([a, b], i) => (weg.includes(i) ? "" : `M${P[a].map((v) => v.toFixed(1)).join(" ")}L${P[b].map((v) => v.toFixed(1)).join(" ")}`)).join("")}"/>`;
const augenform = (x, y, an = true) => `<g transform="translate(${x} ${y})"><path class="fp rand" d="M-24 0Q0 -26 24 0Q0 26 -24 0Z"/><circle r="10" class="${an ? "fb" : "fd"} rand"/><circle r="4" class="fl"/></g>`;
const baum = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><rect x="-6" y="14" width="12" height="38" fill="#9A6A3C" class="rand"/><path fill="#5FA845" class="rand" d="M-28 8A18 18 0 0 1 -20 -22A20 20 0 0 1 20 -22A18 18 0 0 1 28 8Q20 22 0 20Q-20 22 -28 8Z"/></g>`;

export default {
  einstieg: "Durch Sand kann man nicht durchschauen, durch Glas schon. Dabei ist Glas zum größten Teil genau das: geschmolzener Sand. Was passiert da im Ofen?",
  schaetz: { f: "Ab wie viel Grad schmilzt reiner Quarzsand?", min: 200, max: 3000, schritt: 50, r: 1700, e: "Grad", w: "Erst bei rund 1700 Grad. Wie man trotzdem mit weniger Hitze auskommt, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Wie wird aus Sand Glas?",
      schritte: [
        {
          h: "Glas ist geschmolzener Sand",
          t: ["Gib Zucker in eine Pfanne und mach sie heiß. Die weißen Körner schmelzen und rinnen zu einer klaren, goldbraunen Masse zusammen. Lässt du sie auskühlen, hast du ein hartes Zuckerl.",
            "Glas entsteht im Grunde genauso, nur mit Sand statt Zucker. Die Körner schmelzen, rinnen ineinander und erstarren danach als ein einziges Stück. Warum man da durchschauen kann, klären wir in Teil 2."],
          g(el) {
            const r = wuerfel(5), K = Array.from({ length: 52 }, (_, i) => [88 + (i % 13) * 13.6 + (Math.floor(i / 13) % 2) * 5 + r() * 3, 128 - Math.floor(i / 13) * 13 - r() * 3]); let art = 0, w = 1, t = 0;
            const s = bild(el, 340, 184, "Topf über dem Feuer, darin schmelzen Körner", `<g id="f"></g><path class="fp" d="M74 40H266V124Q266 138 252 138H88Q74 138 74 124Z"/><path class="lb fett" d="M100 104H240M100 116H240M100 128H240"/><g id="k" class="duenn"></g><path id="m" class="rand"/><path class="lt fett" d="M74 40V124Q74 138 88 138H252Q266 138 266 124V40"/>`);
            const z = zeile(el), feuer = () => { $(s, "#f").innerHTML = w > 0 && w < 7 ? flammen(98, 176, 7, t, 1.1) : ""; };
            const mal = () => {
              const q = grenze((w - 1) / 4, 0, 1), kalt = grenze((w - 6) / 3, 0, 1), klar = art ? GLAS : ZUCKERL, h = 42 * q;
              $(s, "#k").innerHTML = q < 1 ? `<path fill="${art ? SAND : "#FFFFFF"}" opacity="${(1 - q).toFixed(2)}" d="M76 ${88 + 6 * q}H264V124Q264 136 252 136H88Q76 136 76 124Z"/>` + K.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${(y + (132 - y) * q * 0.5).toFixed(1)}" r="${(8 * (1 - q * 0.8)).toFixed(1)}" fill="${art ? SAND : "#FFFFFF"}" class="rand"/>`).join("") : "";
              setze($(s, "#m"), q ? { d: `M76 ${136 - h}H264V124Q264 136 252 136H88Q76 136 76 124Z`, fill: misch(art ? GLUT : ZUCKERL, klar, kalt), opacity: (0.85 - 0.35 * kalt).toFixed(2) } : { d: "M0 0", opacity: 0 });
              z.innerHTML = w === 0 ? `Kalt: lauter einzelne <b>Körner</b>. Die Streifen dahinter sind verdeckt.` : q < 1 ? "Die Körner <b>schmelzen</b> und rinnen zusammen." : w < 7 ? "Alles ist flüssig. <b>Kein Korn ist mehr übrig.</b>" : w < 10 ? "Das Feuer ist aus, die Masse wird <b>zäh</b>." : `Hart und klar, <b>ein einziges Stück</b>. Du siehst die Streifen dahinter.`; feuer();
            };
            lauf(el, (q) => { t = q; feuer(); });
            wahl(el, ["Zucker", "Sand"], (i) => { art = i; mal(); });
            regler(el, { name: "Ablauf", min: 0, max: 10, wert: 0, text: (v) => (v === 0 ? "kalt" : v < 7 ? "Feuer an" : v < 10 ? "auskühlen" : "fertig") }, (v) => { w = v; mal(); });
            zeile(el, "Schematisch. Sand braucht viel mehr Hitze als Zucker, dazu gleich mehr.");
          },
        },
        {
          h: "Sand braucht enorme Hitze",
          t: ["Für Zucker reicht die Herdplatte. Reiner Quarzsand schmilzt erst bei rund 1700 Grad. Ein Backrohr schafft etwa 250.",
            "Der Grund steckt im Inneren. Sand besteht aus winzigen Teilchen, die einander fest halten, wie Knoten in einem Netz. Hitze heißt: Die Teilchen zappeln. Flüssig wird der Sand erst, wenn sie so stark zappeln, dass das Netz nachgibt. Und dieses Netz ist besonders fest."],
          g(el) {
            const s = bild(el, 340, 178, "Netz aus Sandteilchen, daneben ein Thermometer", `<g id="n"></g>${thermo(262, [[1700, ["1700°"], "fett"], [250, ["Backrohr"]]])}`), z = zeile(el); let g = 250, t = 0;
            const mal = () => { const a = 0.6 + (g / 1700) * 4.4, fl = g >= 1700, P = NETZ.map(([x, y], i) => fl ? [x + 15 * Math.sin(t * 1.1 + i * 2.1), y + 12 * Math.cos(t * 0.9 + i * 1.3)] : [x + a * Math.sin(t * 9 + i * 2.1), y + a * Math.cos(t * 8 + i * 1.3)]); $(s, "#n").innerHTML = (fl ? baender(P, BAND.map((_, i) => i).filter((i) => (i + Math.floor(t * 1.5)) % 4)) : baender(P)) + koerner(P); };
            lauf(el, (q) => { t = q; mal(); });
            regler(el, { name: "Hitze", min: 0, max: 2000, schritt: 50, wert: 250, text: (w) => `${w} °C` }, (w) => { g = w; grad(s, w); mal(); z.innerHTML = w < 400 ? "Die Teilchen zittern nur ein wenig. <b>Das Netz hält.</b>" : w < 1700 ? "Sie zappeln stärker, aber das Netz <b>hält noch immer</b>." : "Jetzt <b>gibt das Netz nach</b>. Die Teilchen gleiten aneinander vorbei: flüssig."; });
            zeile(el, "Teilchen riesig vergrößert und vereinfacht.");
          },
        },
        {
          h: "Soda macht das Netz lockerer",
          t: ["1700 Grad sind teuer. Darum mischt man <b>Soda</b> dazu, ein weißes Pulver, das du vielleicht als Waschsoda kennst. Teilchen davon drängen sich ins Netz. An diesen Stellen halten die Sandteilchen einander nicht mehr fest.",
            "Ein Netz mit Löchern gibt früher nach. Je nach Mischung wird die Masse dann schon bei etwa 1300 bis 1600 Grad flüssig. Das ist noch immer sehr heiß, spart aber viel Energie."],
          g(el) {
            const s = bild(el, 340, 178, "Netz aus Sandteilchen mit Löchern durch Soda, daneben ein Thermometer", `<g id="n"></g>${thermo(262, [[1700, ["nur Sand"]]])}<text id="g" x="280" class="klein fett"></text>`), z = zeile(el); let n = 0, t = 0;
            const mal = () => { const weg = LOS.slice(0, n * 2), P = NETZ.map(([x, y], i) => [x + 1.5 * Math.sin(t * 5 + i * 2.1), y + 1.5 * Math.cos(t * 4 + i * 1.3)]); $(s, "#n").innerHTML = baender(P, weg) + koerner(P) + weg.map((b) => { const [p, q] = BAND[b].map((i) => P[i]); return `<circle cx="${((p[0] + q[0]) / 2).toFixed(1)}" cy="${((p[1] + q[1]) / 2).toFixed(1)}" r="7" class="fa rand voll"/>`; }).join(""); };
            lauf(el, (q) => { t = q; mal(); });
            regler(el, { name: "Soda", min: 0, max: 6, wert: 0, text: (w) => (w === 0 ? "keines" : w < 3 ? "wenig" : w < 6 ? "mehr" : "viel") }, (w) => { n = w; const g = 1700 - w * 66; grad(s, g); setze($(s, "#g"), { y: 154 - g * 0.064 + (w ? 8 : 0), opacity: w > 1 ? 1 : 0 }); $(s, "#g").textContent = "mit Soda"; mal(); z.innerHTML = w === 0 ? "Ohne Soda ist das Netz <b>dicht</b>. Es braucht die volle Hitze." : w < 6 ? "Die Sodateilchen machen <b>Löcher ins Netz</b>. Es schmilzt früher." : "Viele Löcher: Jetzt reichen etwa <b>1300 Grad</b>."; });
            zeile(el, "Die kleinen Kugeln sind das Soda. Vereinfacht, die Zwischenwerte sind nur ungefähr.");
          },
        },
        {
          h: "Kalk macht es wasserfest",
          t: ["Soda hat einen Haken. Glas nur aus Sand und Soda löst sich in Wasser nach und nach auf, wie ein Zuckerl im Mund. Für ein Trinkglas wäre das keine gute Idee.",
            "Dagegen hilft <b>Kalk</b>, also gemahlener Kalkstein. Er festigt das lockere Netz wieder, und Wasser kann ihm kaum noch etwas anhaben. Sand, Soda und Kalk sind die Hauptzutaten fast aller Fenster, Flaschen und Trinkgläser."],
          g(el) {
            const s = bild(el, 340, 176, "Ein Trinkglas steht in einem Becken mit Wasser", `<path fill="${WASSER}" d="M62 40H278V160H62Z"/><g id="g"></g><path class="lt fett" d="M62 18V160H278V18"/>`), z = zeile(el); let kalk = 0, w = 3; const r = wuerfel(9), P = Array.from({ length: 34 }, () => [78 + r() * 184, 52 + r() * 98]);
            const mal = () => {
              const q = kalk ? 0 : w / 10, k = 1 - 0.85 * q;
              $(s, "#g").innerHTML = `<g class="voll">${P.slice(0, Math.round(34 * q)).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" class="fp"/>`).join("")}</g>${q < 1 ? `<g transform="translate(170 158) scale(${k.toFixed(2)})" opacity="${(1 - q * 0.5).toFixed(2)}"><path fill="${GLAS}" class="rand" d="M-34 -92H34L${26 - q * 10} 0H${-26 + q * 10}Z"/><path class="lt" d="M-20 -78L-15 -14"/></g>` : ""}`;
              z.innerHTML = w === 0 ? "Frisch ins Wasser gestellt." : kalk ? "Mit Kalk: Das Glas bleibt, <b>wie es ist</b>." : w < 10 ? "Ohne Kalk: Das Glas <b>wird immer weniger</b>." : "Ohne Kalk: <b>Aufgelöst.</b> Das Glas hat sich im Wasser verteilt.";
            };
            wahl(el, ["Ohne Kalk", "Mit Kalk"], (i) => { kalk = i; mal(); });
            regler(el, { name: "Zeit im Wasser", min: 0, max: 10, wert: 3, text: (v) => (v === 0 ? "Anfang" : v < 5 ? "einige Zeit" : v < 10 ? "lange" : "sehr lange") }, (v) => { w = v; mal(); });
            zeile(el, "Schematisch. Wie schnell es geht, hängt von Mischung und Temperatur ab.");
          },
        },
        {
          h: "Weich lässt es sich formen",
          t: ["Wasser wird bei null Grad zu Eis, an einem festen Punkt. Glas hat so einen Punkt nicht. Beim Abkühlen wird es nur immer zäher: zuerst wie Honig, dann wie Kaugummi, am Ende steinhart.",
            "In der weichen Zeit dazwischen kann man es blasen, ziehen und pressen. So bekommen Flaschen und Trinkgläser ihre Form. Die glatte Fensterscheibe braucht einen eigenen Trick, der kommt in Teil 3."],
          g(el) {
            let w = 5, g = 0, k; const s = bild(el, 340, 176, "Glasbläserpfeife mit einer Blase aus Glas", `<g id="b"></g><path class="lt sehrfett" d="M-6 80H118"/><rect x="18" y="71" width="44" height="18" rx="5" class="fd rand"/>`), z = zeile(el);
            const mal = (was = "") => {
              const weich = w > 3 && w < 8, R = 22 + g * 9, f = misch(GLUT, GLAS, (w - 2) / 7), x = 112 + R;
              $(s, "#b").innerHTML = w <= 3 ? `<path fill="${f}" class="rand" d="M110 66H150Q176 70 174 96Q172 120 176 ${138 + (3 - w) * 8}Q166 ${156 + (3 - w) * 6} 156 ${138 + (3 - w) * 8}Q160 112 146 98Q130 94 110 94Z"/>` : `<circle cx="${x}" cy="80" r="${R}" fill="${f}" class="rand"/>${g ? `<circle cx="${x}" cy="80" r="${R - 9 + g}" class="fp" opacity=".55"/>` : ""}<path class="lp fett" d="M${x - R * 0.45} ${80 - R * 0.5}Q${x - R * 0.2} ${80 - R * 0.72} ${x + R * 0.1} ${80 - R * 0.72}"/>`;
              z.innerHTML = was || (w <= 3 ? "Wie Honig: Es <b>rinnt von der Pfeife</b>. Noch zu heiß zum Blasen." : weich ? (g === 5 ? "Schön rund. <b>Lass es jetzt auskühlen.</b>" : "Wie Kaugummi: Jetzt lässt es sich <b>formen</b>.") : "Steinhart. Die Form <b>bleibt</b>.");
            };
            regler(el, { name: "Auskühlen", min: 0, max: 10, wert: 5, text: (v) => (v <= 3 ? "sehr heiß" : v < 8 ? "weich" : "hart") }, (v) => { w = v; if (w <= 3) g = 0; mal(); });
            k = knopf(el, "Blasen", () => { if (w > 3 && w < 8) { if (g < 5) g++; mal(); } else mal(w <= 3 ? "Die Luft geht durch, alles <b>tropft davon</b>." : "Da <b>rührt sich nichts</b> mehr. Heiz es wieder auf."); });
          },
        },
      ],
      merk: "Glas ist geschmolzener Sand. Soda lässt ihn früher schmelzen, Kalk macht das Glas wasserfest. Beim Abkühlen wird es langsam zäh und erstarrt schließlich als ein einziges Stück.",
      frage: { f: "In einer Glashütte ist das Soda aus. Im Ofen liegt nur Sand bei 1400 Grad. Was passiert?", a: ["Er schmilzt, das Glas wird aber trüb", "Er schmilzt nicht, es ist zu wenig heiß", "Er schmilzt und löst sich in Wasser auf"], r: 1, w: "Ohne Soda ist das Netz im Sand dicht. Es gibt erst bei rund 1700 Grad nach." },
    },
    {
      titel: "Warum kann man durch Glas durchschauen?",
      schritte: [
        {
          h: "Licht muss gerade durchkommen",
          t: ["Draußen vor dem Fenster steht ein Baum. Licht prallt von ihm ab und fliegt geradeaus in dein Auge. So siehst du ihn. Was kann dazwischen schiefgehen?",
            "Ein Holzbrett schluckt das Licht oder wirft es zurück. Vom Baum siehst du nichts. Butterbrotpapier lässt es zwar durch, lenkt es aber in alle Richtungen ab. Dann siehst du nur hellen Nebel. Glas darf das Licht also weder ablenken noch schlucken."],
          g(el) {
            const s = bild(el, 340, 190, "Licht fliegt von einem Baum durch eine Platte zum Auge", `${baum(44, 124)}<g id="l"></g><g id="p"></g>${augenform(304, 138)}<g id="b"></g>${T(286, 92, "du siehst", "klein mitte")}`), z = zeile(el);
            wahl(el, ["Brett", "Papier", "Glas"], (i) => {
              const an = [[70, 96], [74, 116], [70, 136]], y = [113.8, 125.1, 136.8];
              $(s, "#l").innerHTML = an.map(([a, b], j) => `<path class="la dick" d="M${a} ${b}L160 ${y[j]}${i === 2 ? `L282 138` : ""}"/>`).join("") + (i === 1 ? y.map((v, j) => [-64, -30, 8, 40, 66].map((w) => { const q = ((w + j * 9) * Math.PI) / 180; return `<path class="la" d="M172 ${v}l${(52 * Math.cos(q)).toFixed(1)} ${(52 * Math.sin(q)).toFixed(1)}"/>`; }).join("")).join("") : "");
              $(s, "#p").innerHTML = `<rect x="158" y="16" width="16" height="164" fill="${["#B98552", "#F4EFE2", GLAS][i]}" ${i === 2 ? 'fill-opacity=".7"' : ""} class="rand"/>`;
              $(s, "#b").innerHTML = `<circle cx="286" cy="44" r="36" fill="${["#B98552", "#F4EFE2", "#BEE3F5"][i]}" class="rand"/>${i === 2 ? baum(286, 40, 0.62) : ""}`;
              z.innerHTML = ["Das Brett <b>lässt nichts durch</b>. Du siehst nur Holz.", "Das Papier <b>lenkt das Licht ab</b>. Der Baum ist nicht mehr zu erkennen.", "Das Licht kommt <b>gerade durch</b>. Du siehst den Baum."][i];
            });
          },
        },
        {
          h: "Jede Oberfläche lenkt Licht ab",
          t: ["Nimm ein klares Zuckerl und zerstoß es. Das Pulver ist weiß, und du siehst nicht mehr durch. Dabei ist jeder Krümel für sich noch klar. Was hat sich geändert?",
            "Aus einem Stück sind tausende geworden, und jeder Krümel hat eigene Oberflächen. An jeder ändert das Licht ein wenig die Richtung oder prallt ab. Bei einer stört das kaum. Bei hunderten hintereinander ist vom geraden Weg nichts übrig. Deshalb ist auch Sand undurchsichtig."],
          g(el) {
            const s = bild(el, 340, 184, "Licht trifft auf ein Zuckerl, das immer feiner zerstoßen wird", `<g class="zu"></g><g id="k"></g><g id="l"></g>${augenform(308, 92)}`), z = zeile(el), S = [1, 2, 3, 5, 7, 10];
            regler(el, { name: "Zerstoßen", min: 0, max: 5, wert: 0, text: (i) => ["ganz", "große Brocken", "Brocken", "Krümel", "feine Krümel", "Pulver"][i] }, (i) => {
              const n = S[i], m = Math.max(1, Math.round(n * 0.8)), r = wuerfel(17 + i), b = 150 / n, h = 128 / m, d = Math.min(b, h) * 0.18, E = Array.from({ length: (n + 1) * (m + 1) }, (_, j) => { const x = j % (n + 1), y = Math.floor(j / (n + 1)); return [90 + x * b + (x && x < n ? (r() - 0.5) * 2 * d : 0), 28 + y * h + (y && y < m ? (r() - 0.5) * 2 * d : 0)]; });
              const q = Math.min(3, b * 0.1), e = (x, y, dx, dy) => { const p = E[y * (n + 1) + x]; return `${(p[0] + (i ? dx * q : 0)).toFixed(1)} ${(p[1] + (i ? dy * q : 0)).toFixed(1)}`; };
              let k = ""; for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) k += `M${e(x, y, 1, 1)}L${e(x + 1, y, -1, 1)}L${e(x + 1, y + 1, -1, -1)}L${e(x, y + 1, 1, -1)}Z`;
              $(s, "#k").innerHTML = `<path fill="${misch(ZUCKERL, "#FFFFFF", i / 3)}" ${i < 2 ? 'fill-opacity=".75"' : ""} class="rand" d="${k}"/>`;
              let an = 0; $(s, "#l").innerHTML = [62, 92, 122].map((y0) => {
                let x = 90, y = y0, a = 0, p = `M6 ${y0}H90`, raus = false;
                for (let j = 0; j < n && !raus; j++) { const nx = x + b * Math.cos(a), ny = y + b * Math.sin(a); if (ny < 30 || ny > 154) { raus = true; p += `l${(46 * Math.cos(a)).toFixed(1)} ${(46 * Math.sin(a)).toFixed(1)}`; break; } x = nx; y = ny; p += `L${x.toFixed(1)} ${y.toFixed(1)}`; if (i && j < n - 1) a = grenze(a + (r() - 0.5) * (1.1 + i * 0.45), -2.6, 2.6); if (x < 92) { raus = true; p += `l-40 ${(40 * Math.tan(a - Math.PI)).toFixed(1)}`; } }
                if (!raus) { const X = 276, Y = y + (X - x) * Math.tan(a); if (Math.abs(a) < 1.2 && Math.abs(Y - 92) < 42) an++; p += Math.abs(a) < 1.2 ? `L${X} ${Y.toFixed(1)}` : `l${(40 * Math.cos(a)).toFixed(1)} ${(40 * Math.sin(a)).toFixed(1)}`; }
                return `<path class="la dick" d="${p}"/>`;
              }).join("");
              z.innerHTML = i === 0 ? "Ein Stück: Das Licht fliegt <b>gerade durch</b>." : i < 3 ? "Ein paar Oberflächen: Das Licht <b>knickt ab</b>." : "Viele Oberflächen: Das Licht geht <b>kreuz und quer</b>. Das Zuckerl wirkt jetzt weiß.";
            });
            zeile(el, "Nur drei Lichtstrahlen und wenige Krümel gezeichnet. Echtes Pulver hat viel mehr.");
          },
        },
        {
          h: "Im Glas gibt es keine Körner",
          t: ["Beim Schmelzen rinnen die Sandkörner ineinander, und die Oberflächen dazwischen verschwinden. Übrig bleiben zwei: die vordere und die hintere der Scheibe.",
            "Beim Auskühlen könnten wieder Körner wachsen. Das kennst du von altem Honig, der trüb wird. Beim Glas passiert das normalerweise nicht. Es wird so rasch zäh, dass sich die Teilchen nicht mehr ordnen können. Sie bleiben einfach, wo sie gerade sind. Fest ist es trotzdem."],
          g(el) {
            const V = [[[72, 16], [176, 16], [160, 84], [72, 96]], [[180, 16], [268, 16], [268, 74], [164, 84]], [[72, 100], [160, 88], [184, 156], [72, 156]], [[164, 88], [268, 78], [268, 156], [188, 156]]], W = [0.2, 0.75, 1.15, -0.2];
            const drin = (P, x, y, m) => P.every((a, i) => { const b = P[(i + 1) % 4], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) / l > m; });
            const ordnung = V.flatMap((P, k) => { const mx = P.reduce((u, p) => u + p[0], 0) / 4, my = P.reduce((u, p) => u + p[1], 0) / 4, c = Math.cos(W[k]), d = Math.sin(W[k]), o = []; for (let i = -6; i < 7; i++) for (let j = -6; j < 7; j++) { const x = mx + (i * c - j * d) * 17, y = my + (i * d + j * c) * 17; if (drin(P, x, y, 7)) o.push([x, y]); } return o; });
            const r = wuerfel(8), wirr = []; for (let v = 0; v < 2500 && wirr.length < 84; v++) { const p = [81 + r() * 178, 25 + r() * 122]; if (wirr.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > 14)) wirr.push(p); }
            const s = bild(el, 340, 172, "Teilchen in Sandkörnern, in der Schmelze und im Glas, Licht geht durch", `<g id="g"></g><g id="p"></g><path id="l" class="la fett"/>${augenform(308, 86)}`), z = zeile(el); let art = 0, t = 0;
            const punkte = () => { $(s, "#p").innerHTML = (art ? wirr : ordnung).map(([x, y], i) => { const a = art === 1 ? 5 : 0; return `<circle cx="${(x + a * Math.sin(t * 1.6 + i * 2.1)).toFixed(1)}" cy="${(y + a * Math.cos(t * 1.3 + i * 1.7)).toFixed(1)}" r="5.500" fill="${SAND}" class="rand voll"/>`; }).join(""); };
            lauf(el, (q) => { if (art === 1) { t = q; punkte(); } });
            wahl(el, ["Sand", "Schmelze", "Glas"], (i) => {
              art = i; punkte();
              $(s, "#g").innerHTML = i ? `<rect x="72" y="16" width="196" height="140" fill="${i === 1 ? GLUT : GLAS}" class="rand"/>` : V.map((P) => `<path d="M${P.map((p) => p.join(" ")).join("L")}Z" class="fp rand"/>`).join("");
              setze($(s, "#l"), { d: i ? "M4 62H280M4 110H280" : "M4 62H72L166 84L196 156L204 168M4 110H72L161 92L140 16L136 4" });
              z.innerHTML = ["Vier Körner. An jeder Grenze <b>knickt das Licht ab</b>.", "Geschmolzen: Alles rinnt durcheinander, <b>keine Grenzen mehr</b>.", "Erstarrt mitten im Durcheinander. <b>Fest, aber ohne Körner.</b>"][i];
            });
            zeile(el, "Stark vergrößert. In einem echten Korn sind unvorstellbar viele Teilchen.");
          },
        },
        {
          h: "Glas schluckt kaum Licht",
          t: ["Bleibt die zweite Gefahr, das Schlucken. Licht kommt in winzigen Päckchen an. Manche Stoffe schlucken so ein Päckchen, aber nur, wenn es für ihre Teilchen die passende Stärke hat.",
            "Für die Teilchen im Glas sind die Päckchen von sichtbarem Licht zu schwach. Es passiert nichts, das Licht fliegt weiter. Unsichtbares <b>UV-Licht</b> von der Sonne hat stärkere Päckchen. Davon bleibt ein Teil im Fenster hängen."],
          g(el) {
            const L = [["Rot", "#E5352B", 6], ["Grün", "#2FA84F", 8], ["Blau", "#2F6BE0", 10], ["starkes UV", "#8E4FD0", 14]]; let n = 0, t = 0;
            const s = bild(el, 340, 168, "Lichtpäckchen fliegen auf eine Glasscheibe zu", `<g class="zu"></g><rect x="152" y="8" width="44" height="152" fill="${GLAS}" class="rand"/><g id="t"></g><g id="p"></g>`), z = zeile(el);
            const mal = () => {
              const uv = n === 3; let an = [0, 0, 0, 0];
              $(s, "#p").innerHTML = [0, 1, 2, 3].map((r) => [0, 1, 2].map((i) => { const x = ((((t * 70 + i * 124 + r * 57) % 372) + 372) % 372) - 16; if (uv && x > 168) { if (x < 200) an[r] = 1; return ""; } return `<circle cx="${x.toFixed(1)}" cy="${30 + r * 36}" r="${L[n][2]}" fill="${L[n][1]}" class="rand"/>`; }).join("")).join("");
              $(s, "#t").innerHTML = an.map((a, r) => `<circle cx="${(174 + (a ? 4 * Math.sin(t * 40) : 0)).toFixed(1)}" cy="${30 + r * 36}" r="${a ? 14 : 9}" ${a ? 'class="fc rand voll"' : `fill="${SAND}" class="rand voll"`}/>`).join("");
            };
            lauf(el, (q) => { t = q; mal(); });
            regler(el, { name: "Licht", min: 0, max: 3, wert: 1, text: (i) => L[i][0] }, (i) => { n = i; mal(); z.innerHTML = i < 3 ? "Sichtbares Licht ist zu schwach. Es fliegt <b>einfach durch</b>." : "Diese Päckchen sind stark genug. Die Teilchen <b>schlucken sie</b>."; });
            zeile(el, "Größere Kugel heißt stärkeres Päckchen. Schematisch. Schwächeres UV-Licht kommt durch Fensterglas durch.");
          },
        },
      ],
      merk: "Im Glas gibt es innen keine Körner, an deren Oberflächen das Licht abgelenkt wird. Und sichtbares Licht wird kaum geschluckt. Also kommt es gerade durch.",
      frage: { f: "Du reibst eine Fensterscheibe mit Schleifpapier ab. Sie wird weiß und trüb. Warum?", a: ["Das Glas schluckt jetzt fast das ganze Licht", "Im Glas sind durch das Reiben Körner gewachsen", "Viele kleine Kratzer lenken das Licht ab"], r: 2, w: "Aus einer glatten Oberfläche sind viele kleine, schiefe geworden. Innen ist das Glas so klar wie vorher. Viele matte Badfenster funktionieren genauso." },
    },
    {
      titel: "Wie wird eine Scheibe so glatt?",
      schritte: [
        {
          h: "Ein Tisch ist nie glatt genug",
          t: ["In Teil 1 hast du gesehen, wie Sand, Soda und Kalk zu Glas schmelzen. Jetzt soll daraus eine Scheibe werden. Gießt du die Masse auf einen Tisch, drückt sich jede Unebenheit in die Unterseite. Auch eine Walze hinterlässt Spuren.",
            "Durch so eine Scheibe siehst du alles verzerrt. Früher musste man gute Scheiben daher mühsam schleifen und polieren. Gesucht war also eine Unterlage, die von selbst ganz glatt ist."],
          g(el) {
            const s = bild(el, 340, 168, "Glas auf einem unebenen Tisch, daneben der Blick durch die Scheibe", `<path id="t" class="fd rand"/><path id="g" class="rand" fill="${GLAS}"/><rect x="234" y="24" width="92" height="112" fill="#BEE3F5" class="rand"/><path id="h" fill="#F3D9B1" class="rand"/><path id="d" fill="#C8553D" class="rand"/><path id="w" class="lt dick"/><rect x="234" y="24" width="92" height="112" fill="none" class="lt fett"/>${T(280, 160, "Blick durch", "klein mitte")}${T(116, 160, "Tisch", "klein mitte")}`), z = zeile(el);
            regler(el, { name: "Tisch", min: 0, max: 5, wert: 3, text: (w) => (w === 0 ? "vollkommen glatt" : w < 3 ? "fast glatt" : "uneben") }, (w) => {
              const f = (x) => 92 + w * 1.5 * (Math.sin(x / 9) + 0.6 * Math.sin(x / 4.3 + 1)), P = Array.from({ length: 91 }, (_, i) => `${16 + i * 2.2} ${f(16 + i * 2.2).toFixed(1)}`), v = (x, y) => `${(x + w * Math.sin(y / 7 + x / 30)).toFixed(1)} ${(y + w * 0.6 * Math.sin(x / 6)).toFixed(1)}`, zug = (Q) => Q.flatMap(([a, b], i) => { const [c, d] = Q[(i + 1) % Q.length]; return Array.from({ length: 10 }, (_, j) => v(a + ((c - a) * j) / 10, b + ((d - b) * j) / 10)); }).join("L");
              setze($(s, "#t"), { d: `M16 140L${P.join("L")}L214 140Z` }); setze($(s, "#g"), { d: `M16 66H214L${[...P].reverse().join("L")}Z` });
              setze($(s, "#h"), { d: `M${zug([[252, 78], [308, 78], [308, 124], [252, 124]])}Z` }); setze($(s, "#d"), { d: `M${zug([[246, 78], [280, 46], [314, 78]])}Z` }); setze($(s, "#w"), { d: `M${zug([[272, 96], [288, 96], [288, 112], [272, 112]])}Z` });
              z.innerHTML = w === 0 ? "Nur ein vollkommen glatter Tisch gäbe ein <b>klares Bild</b>. So einen gibt es nicht." : w < 3 ? "Schon kleine Unebenheiten <b>verziehen das Haus</b> dahinter." : "Die Unterseite übernimmt jeden Buckel. Das Haus wirkt <b>wellig</b>.";
            });
            zeile(el, "Stark übertrieben gezeichnet.");
          },
        },
        {
          h: "Glas schwimmt wie ein Fettauge",
          t: ["Schau in eine klare Suppe. Oben schwimmen flache, glatte Fettaugen. Niemand hat sie glatt gestrichen. Eine ruhige Flüssigkeit ist von selbst eben, und was darauf schwimmt, breitet sich flach aus.",
            "Genau so macht man Fensterglas. Die geschmolzene Masse rinnt auf ein Bad aus flüssigem Zinn und schwimmt dort. Oben und unten wird sie von selbst eben. Das Ergebnis heißt <b>Floatglas</b>, vom englischen Wort für schwimmen."],
          g(el) {
            let art = 0, w = 1; const s = bild(el, 340, 170, "Ein Klecks breitet sich auf einer Flüssigkeit flach aus", `<g id="b"></g><path id="k" class="rand"/>`), z = zeile(el);
            const mal = () => {
              const q = w / 10, B = 40 + 78 * q, H = 1500 / B, o = 86 - H * 0.7, u = 86 + H * 0.5, e = Math.min(H * 0.6, 22);
              $(s, "#b").innerHTML = art ? `<path fill="${ZINN}" d="M36 86H304V150H36Z"/><path class="lt fett" d="M36 62V150H304V62"/>${T(170, 138, "flüssiges Zinn", "klein mitte").replace("<text", '<text style="fill:#1B2230"')}` : `<path fill="#F0CF7A" d="M34 86H306Q296 154 222 156H118Q44 154 34 86Z"/><path class="lt fett" d="M28 62Q32 154 118 156H222Q308 154 312 62"/>${T(170, 138, "Suppe", "klein mitte").replace("<text", '<text style="fill:#1B2230"')}`;
              setze($(s, "#k"), { fill: art ? GLUT : "#FFF0B0", d: `M${170 - B + e} ${o}H${170 + B - e}Q${170 + B} ${o} ${170 + B} 86Q${170 + B} ${u} ${170 + B - e} ${u}H${170 - B + e}Q${170 - B} ${u} ${170 - B} 86Q${170 - B} ${o} ${170 - B + e} ${o}Z` });
              z.innerHTML = w < 3 ? `Ein dicker Klecks ${art ? "Glas" : "Fett"}, gerade erst hineingeronnen.` : w < 8 ? "Er <b>breitet sich aus</b>, ganz von selbst." : `Flach und eben, oben wie unten. <b>Niemand hat nachgeholfen.</b>`;
            };
            wahl(el, ["Suppe", "Glasfabrik"], (i) => { art = i; mal(); });
            regler(el, { name: "Abwarten", min: 0, max: 10, wert: 1, text: (v) => (v < 3 ? "am Anfang" : v < 8 ? "kurz danach" : "fertig") }, (v) => { w = v; mal(); });
            zeile(el, "Von der Seite gesehen, Dicke stark übertrieben.");
          },
        },
        {
          h: "Warum gerade Zinn?",
          t: ["Die Flüssigkeit darunter muss schwerer sein als Glas, sonst geht es unter. Sie muss die Hitze aushalten, Wasser würde sofort verdampfen. Und sie muss flüssig bleiben, bis das Glas fest ist. Eisen wäre da längst hart.",
            "Zinn kann alles drei. Es ist schon ab 232 Grad flüssig. Das Glas kühlt auf dem Bad ab und ist bei etwa 600 Grad fest genug, dass man es abheben kann. Das Zinn darunter ist dann noch immer flüssig."],
          g(el) {
            let art = 0, g = 1000, t = 0; const s = bild(el, 340, 182, "Heißes Glas über einem Becken mit Wasser, Eisen oder Zinn", `<g id="u"></g><g id="d"></g><g id="g"></g><path class="lt fett" d="M40 70V164H300V70"/>`), z = zeile(el);
            const dampf = () => { $(s, "#d").innerHTML = art ? "" : [0, 1, 2, 3, 4, 5].map((i) => { const q = ((ruhig() ? 1 : t) * 0.5 + i * 0.37) % 1, x = 66 + i * 42; return `<path class="ld fett" opacity="${(1 - q).toFixed(2)}" d="M${x} ${(96 - q * 62).toFixed(1)}q-9 -9 0 -17t0 -17"/><circle cx="${x + 12}" cy="${(160 - q * 58).toFixed(1)}" r="5" class="fp rand voll"/>`; }).join(""); };
            const mal = () => {
              const fest = g <= 600, f = misch(GLAS, GLUT, (g - 550) / 450), hoch = art === 2 && fest ? 18 : 0;
              $(s, "#u").innerHTML = art === 0 ? `<rect x="42" y="100" width="256" height="62" fill="${WASSER}"/>` : art === 1 ? `<path fill="#7C828C" class="rand" d="M42 96L70 92L96 98L128 91L160 97L196 92L226 98L262 91L298 96V162H42Z"/>` : `<rect x="42" y="92" width="256" height="70" fill="${ZINN}"/><path class="lt" d="M42 92H298"/>`;
              $(s, "#g").innerHTML = art === 0 ? `<g transform="rotate(7 170 138)"><rect x="80" y="128" width="180" height="18" rx="5" fill="${f}" class="rand"/></g>` : art === 1 ? `<path fill="${f}" class="rand" d="M80 76H260V92L226 98L196 92L160 97L128 91L96 98L80 95Z"/>` : `<rect x="80" y="${80 - hoch}" width="180" height="18" rx="${fest ? 2 : 6}" fill="${f}" class="rand"/>${hoch ? `<path class="la fett" d="M170 52V26M160 36L170 26L180 36"/>` : ""}`;
              z.innerHTML = art === 0 ? "Wasser <b>kocht weg</b>, und das Glas geht unter." : art === 1 ? "Eisen ist hier schon <b>hart und uneben</b>, wieder nur ein Tisch." : fest ? "Glas fest, Zinn noch flüssig: <b>Abheben geht</b>." : "Das Glas <b>schwimmt</b> und kühlt langsam ab."; dampf();
            };
            lauf(el, (q) => { t = q; dampf(); });
            wahl(el, ["Wasser", "Eisen", "Zinn"], (i) => { art = i; mal(); });
            regler(el, { name: "Hitze", min: -1000, max: -600, schritt: 50, wert: -1000, text: (v) => `${-v} °C` }, (v) => { g = -v; mal(); });
          },
        },
        {
          h: "Ein Band, das nicht aufhört",
          t: ["Vorne rinnt ständig neues Glas auf das Zinn. Hinten ziehen Rollen das fest gewordene Glas heraus. So entsteht eine einzige endlose Scheibe.",
            "Ließe man das Glas in Ruhe, würde es etwa sieben Millimeter dick. Auch ein Fettauge breitet sich ja nicht beliebig weit aus. Ziehen die Rollen schneller, wird das Band dünner. Mit dem Tempo stellt man also ein, wie dick die Scheibe wird."],
          g(el) {
            let v = 4, h = 8, ph = 0, vor = 0;
            const s = bild(el, 340, 164, "Glasband schwimmt auf Zinn und wird von Rollen gezogen", `<g class="zu"></g><defs><linearGradient id="glas-band" x1="0" x2="1"><stop offset="0" stop-color="${GLUT}"/><stop offset=".7" stop-color="${GLAS}"/></linearGradient></defs><rect x="58" y="86" width="170" height="54" fill="${ZINN}" class="rand"/><path class="fd rand" d="M4 14H54V72H4Z"/><path class="fnacht rand" d="M12 26H46V64H12Z"/><g id="f"></g><path fill="${GLUT}" class="rand" d="M46 52H72V86H62V64H46Z"/><path id="g" fill="url(#glas-band)" class="rand"/><g id="m"></g><g id="r"></g>${T(143, 160, "flüssiges Zinn", "klein mitte")}${T(286, 160, "Rollen", "klein mitte")}`), z = zeile(el);
            lauf(el, (t) => {
              ph += (t - vor) * v * 9; vor = t; $(s, "#f").innerHTML = flammen(20, 64, 2, t, 0.9);
              $(s, "#m").innerHTML = [0, 1, 2, 3, 4, 5].map((i) => `<path class="lt" d="M${(70 + ((ph + i * 46) % 276)).toFixed(1)} ${(86 - h / 2).toFixed(1)}h10"/>`).join("");
              $(s, "#r").innerHTML = [252, 286, 320].map((x) => `<g transform="translate(${x} 101) rotate(${((ph / 15) * 57.3).toFixed(1)})"><circle r="15" class="fp rand"/><path class="lt dick" d="M0 0V-12"/></g>`).join("");
            });
            regler(el, { name: "Rollen ziehen", min: 1, max: 10, wert: 4, text: (w) => (w < 3 ? "langsam" : w < 7 ? "mittel" : "schnell") }, (w) => { v = w; h = 36 / (w + 1); setze($(s, "#g"), { d: `M62 ${86 - h}H346V86H62Z` }); z.innerHTML = w < 3 ? "Langsam gezogen: ein <b>dickes</b> Band." : w < 7 ? "Mittleres Tempo: <b>mitteldickes</b> Glas." : "Schnell gezogen: ein <b>dünnes</b> Band."; });
            zeile(el, "Schematisch. Echte Anlagen sind viel länger und das Glas ist viel dünner.");
          },
        },
        {
          h: "Langsam auskühlen, sonst springt es",
          t: ["Zum Schluss muss das Band auskühlen, und zwar langsam. Außen wird Glas nämlich schneller kalt als innen, und Kaltes zieht sich zusammen. Geht das zu schnell, zerrt es außen am heißen Kern, und das Glas springt.",
            "Darum fährt das Band durch einen langen <b>Kühlofen</b>, in dem es nur nach und nach kälter wird. Erst danach schneidet man es. Bruch und Reste kommen einfach zurück in die Schmelze."],
          g(el) {
            const s = bild(el, 340, 160, "Glasscheibe im Schnitt, außen kälter als innen", `<g id="g"></g>`), z = zeile(el);
            regler(el, { name: "Abkühlen", min: 0, max: 10, wert: 2, text: (w) => (w < 4 ? "langsam" : w < 8 ? "schnell" : "viel zu schnell") }, (w) => {
              const kern = misch("#FFC48F", GLUT, w / 8), haut = misch("#FFC48F", "#8EC5E8", w / 8), bruch = w > 7, L = w * 7, P = (x, y, r) => `<path class="lt dick" d="M${x} ${y}h${r * L}m${-r * 8} -7l${r * 8} 7l${-r * 8} 7"/>`;
              const teil = (d, x0, x1) => `<path d="M${x0} 30H${x1}${d}H${x0}Z" class="rand" fill="${haut}"/>`;
              $(s, "#g").innerHTML = bruch ? `<g transform="translate(-6 0) rotate(-3 90 80)"><path fill="${haut}" class="rand" d="M34 32H166L178 56L160 80L176 104L164 128H34Z"/><path fill="${kern}" d="M35 56H177L160 80L176 104H35Z"/></g><g transform="translate(6 0) rotate(3 250 80)"><path fill="${haut}" class="rand" d="M306 32H172L184 56L166 80L182 104L170 128H306Z"/><path fill="${kern}" d="M305 56H184L166 80L182 104H305Z"/></g>` : `<rect x="34" y="32" width="272" height="96" fill="${haut}" class="rand"/><rect x="35" y="56" width="270" height="48" fill="${kern}"/>${w > 1 ? [44, 116].map((y) => P(54, y, 1) + P(286, y, -1)).join("") : ""}${T(170, 85, w > 3 ? "innen heiß" : "fast gleich warm", "mitte").replace("<text", '<text style="fill:#1B2230"')}`;
              z.innerHTML = bruch ? "<b>Gesprungen.</b> Außen hat es sich zu stark zusammengezogen." : w < 4 ? "Außen und innen sind fast gleich warm. <b>Alles bleibt ganz.</b>" : "Außen ist es kälter und <b>zieht sich zusammen</b>. Der Kern macht noch nicht mit.";
            });
            zeile(el, "Schnitt durch die Scheibe, stark verdickt. Die Pfeile zeigen, wohin es die äußere Schicht zieht.");
          },
        },
      ],
      paare: [["Soda", "Lässt den Sand früher schmelzen"], ["Kalk", "Macht das Glas wasserfest"], ["Floatglas", "Ist auf flüssigem Zinn geschwommen"], ["Kühlofen", "Verhindert, dass die Scheibe springt"]],
      merk: "Flüssiges Glas schwimmt auf flüssigem Zinn und wird dabei von selbst eben. Rollen ziehen es als endloses Band heraus. Dann kühlt es langsam aus, damit es nicht springt.",
      frage: { f: "Jemand will das Zinn einsparen und gießt Scheiben auf eine polierte Stahlplatte. Was geht schief?", a: ["Jeder feine Kratzer der Platte drückt sich ab", "Auf Stahl wird das Glas gar nicht mehr hart", "Das Glas bleibt auf Stahl für immer trüb"], r: 0, w: "Eine feste Platte hat immer kleine Unebenheiten, und weiches Glas übernimmt sie. Eine ruhige Flüssigkeit ist dagegen von selbst eben." },
    },
  ],
  quellen: [
    ["Baunetz Wissen: Glasherstellung im Floatverfahren", "https://www.baunetzwissen.de/glas/fachwissen/herstellung-eigenschaften/glasherstellung-floatverfahren-8246336"],
    ["Umweltbundesamt: Factsheet Flachglas", "https://www.umweltbundesamt.de/sites/default/files/medien/3521/dokumente/factsheet_flachglas_fi_barrierefrei.pdf"],
    ["Penn State University: Why is Glass Transparent?", "https://courses.ems.psu.edu/matse81/node/2154"],
  ],
};
