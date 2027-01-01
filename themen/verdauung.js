import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, zahl, grenze, pfeil, T } from "../grafik.js";

/* ---- Bausteine: Stärke ist immer rund (fc), Eiweiß eckig (fb), Blut fa, die Darmwand fd ---- */
const halb = (v) => `<g class="${v < 0 ? "kl" : "kr"}"><path class="lt fett" d="M${v * 5} -9L${-v * 3.5} 11"/><circle cx="${v * 7}" cy="-13" r="4.500" class="lt dick"/></g>`;
const schere = (x, y, w = 0, g = 1) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})">${halb(-1)}${halb(1)}</g>`;
const schnipp = (s, t) => { const w = 10 + 9 * Math.sin(t * 7); $$(s, ".kl").forEach((k) => setze(k, { transform: `rotate(${-w})` })); $$(s, ".kr").forEach((k) => setze(k, { transform: `rotate(${w})` })); };
const perle = (x, y, r = 10, k = "fc") => `<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" class="${k} rand${r < 12 ? " voll" : ""}"/>`;
const eck = (x, y, r = 9, w = 0) => `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" rx="2" class="fb rand${r < 12 ? " voll" : ""}" transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) rotate(${w})"/>`;
const faden = (p, k = "lt dick") => `<path class="${k}" d="M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}"/>`;
const MAGEN = "M64 14H98V54C98 66 108 66 116 58C140 34 184 52 184 98C184 152 142 184 92 180C62 178 50 168 34 176L20 150C38 138 58 142 72 134C86 126 64 104 64 74Z";
const BRAUN = "#9A6A3F";

export const karte = {
  id: "verdauung", kat: "koerper", titel: "Was passiert mit deinem Essen?", kurz: "Verdauung",
  deckel: `<path class="fa rand" d="M64 14H98V54C98 66 108 66 116 58C140 34 184 52 184 98C184 152 142 184 92 180C62 178 50 168 34 176L20 150C38 138 58 142 72 134C86 126 64 104 64 74Z"/><path class="fc rand" d="M84 108C104 98 120 116 140 106C156 98 164 104 170 106C168 142 134 166 92 164C76 162 70 156 60 154C96 146 92 124 84 108Z"/><circle cx="118" cy="134" r="9" class="fp rand"/><circle cx="142" cy="124" r="6" class="fp rand"/><circle cx="96" cy="146" r="6" class="fp rand"/>`,
};

export default {
  einstieg: "Ein Bissen Brot ist nach ein paar Sekunden im Magen. Bis sein Rest wieder draußen ist, dauert es meist ein bis drei Tage. Was macht dein Körper so lange damit?",
  schaetz: { f: "Breite deinen Mund, Magen und Darm innen ganz glatt aus, mit jeder winzigen Falte. Wie viele Quadratmeter sind das?", min: 0, max: 300, schritt: 1, r: 32, e: "Quadratmeter", w: "Etwa 32, so groß wie ein geräumiges Wohnzimmer. Früher schätzte man viel mehr, 2014 wurde neu gemessen. Wozu so viel Fläche gut ist, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Warum muss Essen zerlegt werden?",
      schritte: [
        {
          h: "Geschluckt ist noch nicht drinnen",
          t: ["Du beißt ins Brot, kaust und schluckst. Jetzt ist es in dir, oder? Nicht ganz. Vom Mund bis zum Po läuft ein einziger langer Schlauch durch deinen Körper. Das Brot steckt nur in diesem Schlauch.",
            "Muskeln und Gehirn haben davon noch gar nichts. Sie bekommen ihr Essen aus dem Blut, und das Blut fließt außen am Schlauch vorbei. Das Brot muss also irgendwie durch die Wand vom Schlauch."],
          g(el) {
            const s = bild(el, 340, 236, "Körper von der Seite mit einem Schlauch vom Mund bis unten, daneben Blut", `<g class="zu"></g><path class="fd rand" d="M170 4C194 4 198 24 196 40C194 54 188 62 186 70C190 80 222 78 240 92C256 106 256 150 254 208H86C84 150 84 106 100 92C118 78 150 80 154 70C152 62 146 56 145 46L138 42L145 32C145 14 152 4 170 4Z"/><circle cx="160" cy="26" r="3" class="fl"/>
              <path class="lt" style="stroke-width:25px" d="M148 45Q170 44 170 66V208"/><path class="lp" style="stroke-width:22px" d="M147 45Q170 44 170 66V210"/><path class="la fett" d="M128 104V198M212 104V198"/><g id="b" class="voll">${[0, 1, 2, 3, 4, 5].map(() => `<circle r="3" class="fp"/>`).join("")}</g><path class="lt" d="M216 150H262"/>${T(266, 155, "Blut", "fett")}<path class="lt" d="M72 184H160"/>${T(66, 189, "Schlauch", "fett ende")}<circle id="x" r="9" class="fc rand voll"/>`);
            const z = zeile(el);
            lauf(el, (t) => $$(s, "#b circle").forEach((c, i) => { const p = (t * 0.18 + i / 3) % 1; setze(c, { cx: i < 3 ? 128 : 212, cy: (i < 3 ? 106 + p * 90 : 196 - p * 90).toFixed(1) }); }));
            regler(el, { name: "Bissen", min: 0, max: 100, wert: 15, text: (w) => (w < 8 ? "im Mund" : w > 96 ? "draußen" : "im Schlauch") }, (w) => {
              const q = w / 100, a = Math.min(1, q / 0.15), y = 66 + ((q - 0.15) / 0.85) * 156;
              setze($(s, "#x"), q < 0.15 ? { cx: 148 + 22 * a, cy: 45 + 21 * a * a } : { cx: 170, cy: y });
              z.innerHTML = w < 8 ? "Der Bissen ist im Mund. Im Blut: <b>nichts</b>." : w <= 96 ? "Der Bissen rutscht durch den Schlauch. Im Blut: <b>noch immer nichts</b>." : "Ohne Zerlegen käme er unten <b>einfach wieder heraus</b>.";
            });
            zeile(el, "Ein Gedankenversuch. In echt ist der Schlauch viel länger und liegt in Schlingen.");
          },
        },
        {
          h: "Die Wand lässt nur Winziges durch",
          t: ["Brot besteht zum großen Teil aus <b>Stärke</b>. Denk an eine Perlenkette: viele kleine Zuckerperlen, zu einer langen Kette aufgefädelt und verknäuelt.",
            "Der längste Teil vom Schlauch heißt Darm, und seine Wand ist wie ein Sieb. Eine einzelne Perle schlüpft durch, das ganze Knäuel nicht. Dein Körper braucht ohnehin nur die Perlen: Zucker ist sein Treibstoff. Darum muss jede Kette zuerst in einzelne Perlen zerlegt werden. Genau das ist <b>Verdauung</b>."],
          g(el) {
            const zelle = (x, w) => `<rect x="${x}" y="92" width="${w}" height="34" rx="8" class="fd rand"/><circle cx="${x + w / 2}" cy="109" r="6" class="fp rand"/>`;
            const s = bild(el, 340, 200, "Darmwand mit Lücken, oben eine Perlenkette, unten Blut", `<g class="zu"></g>${[-32, 42, 116, 190, 264, 338].map((x) => zelle(x, 50)).join("")}<rect x="-4" y="138" width="348" height="40" class="fa rand"/>${T(8, 16, "im Darm", "klein fett")}${T(8, 195, "im Blut", "klein fett")}<g id="p" class="voll"></g>`);
            const z = zeile(el), L = [30, 104, 178, 252, 326], K = [[0, -30], [20, -34], [36, -22], [34, -2], [16, 4], [-4, -8], [-22, -18], [-38, -6], [-34, 14], [-14, 18], [6, 20], [26, 20]];
            let n = 0;
            const mal = (t) => {
              if (!n) { const h = Math.abs(Math.sin(t * 1.6)), q = K.map(([x, y]) => [184 + x * 1.35 + 6 * Math.sin(t * 0.8), 54 + y * 1.2 - 5 * h]); $(s, "#p").innerHTML = faden(q) + q.map(([x, y]) => perle(x, y, 8)).join(""); return; }
              $(s, "#p").innerHTML = Array.from({ length: 10 }, (_, i) => { const p = (t * 0.16 + i / 10) % 1, l = L[(i * 2) % 5], x0 = 40 + ((i * 97) % 270), a = Math.min(1, p / 0.35), b = grenze((p - 0.35) / 0.25, 0, 1), c = grenze((p - 0.6) / 0.4, 0, 1); return perle(x0 + (l - x0) * a + c * 340, 34 + 46 * a + b * 78 + 4 * Math.sin(t * 3 + i) * (1 - a), 9); }).join("");
            };
            lauf(el, mal);
            wahl(el, ["Ganze Kette", "Einzelne Perlen"], (i) => { n = i; mal(0); z.innerHTML = i ? "Jede Perle <b>schlüpft durch</b> und schwimmt mit dem Blut davon." : "Das Knäuel stößt an und <b>bleibt im Darm</b>."; });
            zeile(el, "Vereinfacht. In echt sind es keine Löcher, sondern winzige Schleusen in der Wand.");
          },
        },
        {
          h: "Kauen macht nur Brösel",
          t: ["Den Anfang machen die Zähne. Aus einem Bissen werden viele Brösel. Aber auch im kleinsten Brösel stecken noch ganze Perlenketten, denn die sind so winzig, dass kein Zahn sie treffen kann.",
            "Wozu dann kauen? Der Speichel kommt nur außen an das Brot heran. Zerbeißt du es, entstehen neue Ränder. So erreicht er auch das Innere. Und im Speichel steckt etwas, das Ketten schneiden kann."],
          g(el) {
            const s = bild(el, 340, 196, "Ein Stück Brot, das in immer kleinere Stücke zerteilt wird", `<g id="b"></g>`), z = zeile(el);
            regler(el, { name: "Kauen", min: 1, max: 6, wert: 2, text: (n) => (n === 1 ? "1 Stück" : `${n * n} Stücke`) }, (n) => {
              const g = 9, k = 112 / n, W = 112 + (n - 1) * g, x0 = 170 - W / 2, y0 = 98 - W / 2;
              $(s, "#b").innerHTML = Array.from({ length: n * n }, (_, i) => { const x = x0 + (i % n) * (k + g), y = y0 + Math.floor(i / n) * (k + g); return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${k.toFixed(1)}" height="${k.toFixed(1)}" rx="3" class="fc"/><path class="lb fett" d="M${x} ${y}h${k}v${k}h${-k}Z"/>`; }).join("");
              z.innerHTML = n === 1 ? "Der Speichel, also die dicke Linie, kommt <b>nur außen</b> dran." : `Jetzt sind alle Ränder zusammen <b>${n}-mal so lang</b>. Überall kommt Speichel hin.`;
            });
            zeile(el, "Dicke Linie: Hier berührt Speichel das Brot.");
          },
        },
        {
          h: "Winzige Scheren im Speichel",
          t: ["Probier es aus: Kau ein Stück Brot eine Minute lang, ohne zu schlucken. Nach einer Weile schmeckt es ein bisschen süß, obwohl du keinen Zucker dazugegeben hast.",
            "Der Zucker war schon da, nur versteckt in der Kette. Im Speichel schwimmen winzige Werkzeuge, die wie Scheren arbeiten und die Kette in kurze Stücke schneiden. Solche Werkzeuge heißen <b>Enzyme</b>. Was du schmeckst, sind die abgeschnittenen Stücke."],
          g(el) {
            const s = bild(el, 340, 190, "Perlenkette, die von einer Schere zerschnitten wird, darunter ein Gesicht", `<g id="k" class="voll"></g><g id="s"></g><g transform="translate(110 138)"><circle r="42" class="fd rand"/><circle cx="-14" cy="-10" r="4" class="fl"/><circle cx="14" cy="-10" r="4" class="fl"/><path id="m" class="lt dick"/></g><text id="t" x="168" y="134" class="mittel fett"></text><text id="u" x="168" y="154" class="klein"></text>`);
            const z = zeile(el); lauf(el, (t) => schnipp(s, t));
            regler(el, { name: "Kauen", min: 0, max: 60, schritt: 5, wert: 15, text: (w) => `${w} Sekunden` }, (w) => {
              const n = Math.floor(w / 12), x = (i) => 33 + i * 25, teil = (i) => Math.min(Math.floor(i / 2), n), P = Array.from({ length: 12 }, (_, i) => [x(i) + (teil(i) - n / 2) * 4, 52 + (teil(i) < n ? (teil(i) % 2 ? 7 : -3) : 0)]);
              let o = ""; for (let i = 0; i < 11; i++) if (teil(i) === teil(i + 1)) o += faden([P[i], P[i + 1]]);
              $(s, "#k").innerHTML = o + P.map(([a, b]) => perle(a, b, 10)).join(""); const c = Math.min(n, 4) * 2 + 1; $(s, "#s").innerHTML = n < 5 ? schere((P[c][0] + P[c + 1][0]) / 2, 24) : ""; 
              setze($(s, "#m"), { d: `M-16 ${14 - n}Q0 ${14 + n * 3} 16 ${14 - n}` }); $(s, "#t").textContent = n === 0 ? "nach Brot" : n < 4 ? "etwas süß" : "süßlich"; $(s, "#u").textContent = "So schmeckt es jetzt.";
              z.innerHTML = n === 0 ? "Die Kette ist noch <b>ganz</b>." : n < 5 ? `Schon ${n === 1 ? "ein kurzes Stück ist" : `${n} kurze Stücke sind`} <b>abgeschnitten</b>.` : "Die Kette ist in <b>kurze Stücke</b> zerlegt.";
            });
            zeile(el, "Schematisch, die Sekunden sind nur ein Beispiel. Echte Ketten haben Hunderte Perlen und mehr.");
          },
        },
        {
          h: "Jede Schere kann nur eine Sorte",
          t: ["Im Essen steckt nicht nur Stärke. <b>Eiweiß</b>, etwa aus Bohnen oder Ei, ist auch eine Kette, aber aus anderen Perlen. Fett ist keine Kette, eher eine Gabel mit drei Zinken.",
            "Jede Sorte braucht ihre eigene Schere, weil nur die passende greift. Darum hat dein Körper viele verschiedene Enzyme. Was sie abschneiden, holt er sich: als Treibstoff, als Vorrat oder um daraus eigenes Eiweiß zu bauen, zum Beispiel Muskeln."],
          g(el) {
            const X = (i) => 100 + i * 36, zinke = (y) => `<path class="lt dick" d="M118 ${y}${Array.from({ length: 8 }, (_, i) => `L${140 + i * 20} ${y + (i % 2 ? 5 : -5)}`).join("")}"/>`;
            const s = bild(el, 340, 232, "Stärke, Eiweiß und Fett, eine Schere zerlegt jeweils nur eine Sorte", `${T(4, 47, "Stärke", "fett")}${T(4, 123, "Eiweiß", "fett")}${T(4, 199, "Fett", "fett")}
              <g class="reihe"><path class="lt dick naht" d="M100 42H316"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<g class="stk">${perle(X(i), 42, 12)}</g>`).join("")}</g><g class="reihe"><path class="lt dick naht" d="M100 118H316"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<g class="stk">${eck(X(i), 118, 11)}</g>`).join("")}</g>
              <g class="reihe"><path class="naht" d="M0 0"/>${[176, 194, 212].map((y) => `<g class="stk">${zinke(y)}</g>`).join("")}<rect x="96" y="166" width="22" height="56" rx="6" class="fp rand"/></g><g id="c"></g>`);
            const z = zeile(el), R = $$(s, ".reihe"); $$(s, ".stk").forEach((g) => { g.style.transition = "transform .5s"; }); lauf(el, (t) => schnipp(s, t));
            wahl(el, ["Stärke", "Eiweiß", "Fett"], (i) => {
              R.forEach((g, j) => { setze(g.firstElementChild, { opacity: i === j ? 0 : 1 }); $$(g, ".stk").forEach((k, n) => { k.style.transform = i !== j ? "" : j === 2 ? "translate(26px,0)" : `translate(0,${n % 2 ? 8 : -3}px)`; }); });
              $(s, "#c").innerHTML = i === 2 ? schere(130, 158) : [1, 3, 5].map((n) => schere(X(n) + 18, 16 + i * 76)).join(""); 
              z.innerHTML = ["Die <b>Stärke-Schere</b> macht Zuckerperlen. Das ist Treibstoff.", "Die <b>Eiweiß-Schere</b> macht andere Perlen. Daraus baut der Körper eigenes Eiweiß.", "Die <b>Fett-Schere</b> trennt Zinken ab. Sie werden Treibstoff oder Vorrat."][i];
            });
            zeile(el, "Wähl eine Schere. Stark vereinfacht, pro Sorte arbeiten meist mehrere Enzyme zusammen.");
          },
        },
      ],
      merk: "Essen ist zu groß, um durch die Darmwand ins Blut zu kommen. Die Zähne machen Brösel daraus, Enzyme schneiden die Ketten wie Scheren in einzelne Perlen. Erst die passen durch.",
      frage: { f: "Traubenzucker besteht schon aus einzelnen Zuckerperlen. Warum wirkt er schneller als Brot?", a: ["Er muss nicht erst zerschnitten werden", "Er verwandelt sich im Mund in Stärke", "Er geht schon beim Schlucken ins Blut"], r: 0, w: "Beim Brot müssen Enzyme erst die Ketten zerlegen. Traubenzucker ist schon klein genug für die Wand vom Darm. Hinkommen muss er aber auch erst." },
    },
    {
      titel: "Was macht der Magen, was der Darm?",
      schritte: [
        {
          h: "Der Magen ist ein Wartezimmer",
          t: ["In Teil 1 hast du gesehen: Enzyme schneiden Essen klein wie Scheren, damit es durch die Darmwand passt. Das dauert Stunden. Gegessen hast du aber in zwanzig Minuten.",
            "Irgendwo muss das Essen also warten, bis es drankommt. Dafür hast du den <b>Magen</b>. Er ist wie ein Wartezimmer vor der Ordination, nur dehnbar: Leer ist er etwa so groß wie deine Faust, und er wächst mit jedem Bissen mit."],
          g(el) {
            const s = bild(el, 340, 226, "Magen, der beim Essen größer wird, daneben eine Faust", `<clipPath id="verdauung-mg"><path d="${MAGEN}"/></clipPath><g id="m"><path d="${MAGEN}" class="fp rand"/><g clip-path="url(#verdauung-mg)"><rect id="f" x="0" width="200" height="200" class="fc"/></g><path d="${MAGEN}" class="lt dick"/></g>
              <g transform="translate(46 158)"><path class="fd rand" d="M-22 -14Q-22 -24 -12 -24H14Q24 -24 24 -12V10Q24 24 10 24H-8Q-22 24 -22 8Z"/><path class="lt" d="M-10 -24V-4M2 -24V-4M13 -24V-4M-22 -2Q-4 -8 6 2Q8 10 -4 10H-20"/></g>${T(46, 204, "deine Faust", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Gegessen", min: 0, max: 10, wert: 2, text: (w) => (w === 0 ? "nichts" : w < 4 ? "ein paar Bissen" : w < 8 ? "halber Teller" : "ganzer Teller") }, (w) => { const g = 0.36 + w * 0.074; setze($(s, "#m"), { transform: `translate(${224 - 102 * g} ${116 - 97 * g}) scale(${g})` }); setze($(s, "#f"), { y: w ? 128 - w * 7 : 200 }); z.innerHTML = w === 0 ? "Der leere Magen ist ungefähr <b>so groß wie deine Faust</b>." : w < 8 ? "Er <b>dehnt sich</b> und sammelt alles." : "Jetzt ist er voll. Das Essen <b>wartet</b> hier, oft zwei bis vier Stunden."; });
            zeile(el, "Schematisch, nicht genau im Maßstab.");
          },
        },
        {
          h: "Beim Warten wird es sauer",
          t: ["Im Wartezimmer passiert schon etwas. Der Magen gibt eine starke Säure dazu. Was sie macht, kennst du vielleicht aus der Küche: Roher Fisch in Zitronensaft wird weiß und fest, fast wie gekocht. Die Säure dreht die verknäuelten Eiweißketten auf.",
            "Erst dann kommen die Scheren gut hin und fangen mit dem Eiweiß an. Nebenbei tötet die Säure viele Bakterien ab. Den Magen selbst schützt eine dicke Schicht Schleim."],
          g(el) {
            const K = Array.from({ length: 13 }, (_, i) => [170 + 34 * Math.sin(i * 2.3) * (0.5 + (i % 3) * 0.28), 104 + 32 * Math.cos(i * 1.9) * (0.5 + (i % 4) * 0.2)]), A = Array.from({ length: 13 }, (_, i) => [26 + i * 24, 104 + 14 * Math.sin(i * 0.9)]), r = wuerfel(12), D = Array.from({ length: 34 }, () => [16 + r() * 308, 18 + r() * 166]).filter(([x, y]) => Math.abs(y - 104) > 42 && ![44, 106, 211].some((c) => Math.abs(x - c) < 24 && Math.abs(y - 74) < 32));
            const s = bild(el, 340, 196, "Ein Knäuel aus Eiweiß, das sich in der Säure aufdreht", `<g id="d" class="voll"></g><g id="k" class="voll"></g><g id="s"></g>`), z = zeile(el); lauf(el, (t) => schnipp(s, t));
            regler(el, { name: "Säure", min: 0, max: 10, wert: 1, text: (w) => (w < 2 ? "kaum" : w < 7 ? "mehr" : "wie im Magen") }, (w) => {
              const q = grenze((w - 1) / 6, 0, 1), cut = w > 8 ? [3, 7] : [], grp = (i) => cut.filter((c) => i > c).length, P = K.map(([x, y], i) => [x + (A[i][0] - x) * q + (cut.length ? (grp(i) - 1) * 9 : 0), y + (A[i][1] - y) * q]);
              $(s, "#d").innerHTML = D.slice(0, Math.round((D.length * w) / 10)).map(([x, y]) => `<path class="fp rand" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})" d="M0 -8C4 -2 6 0 6 3A6 6 0 0 1 -6 3C-6 0 -4 -2 0 -8Z"/>`).join("");
              let o = ""; for (let i = 0; i < 12; i++) if (grp(i) === grp(i + 1)) o += faden([P[i], P[i + 1]]); $(s, "#k").innerHTML = o + P.map(([x, y]) => eck(x, y, 9)).join("");
              $(s, "#s").innerHTML = w > 8 ? cut.map((c) => schere((P[c][0] + P[c + 1][0]) / 2, 74)).join("") : schere(44, 74);
              z.innerHTML = w < 2 ? "Das Eiweiß ist ein <b>Knäuel</b>. Die Schere findet keinen Anfang." : w < 7 ? "Die Säure <b>dreht das Knäuel auf</b>." : w <= 8 ? "Die Kette liegt <b>offen</b> da." : "Jetzt kommen die Scheren hin und <b>schneiden</b>.";
            });
            zeile(el, "Schematisch. Ein Tropfen steht für Säure.");
          },
        },
        {
          h: "Der Pförtner lässt nur Schlucke durch",
          t: ["Am Ausgang vom Magen sitzt ein Muskel, der wie ein Ring zudrückt. Er heißt wirklich <b>Pförtner</b>. Ungefähr alle 20 Sekunden knetet der Magen einmal durch, und der Pförtner lässt einen kleinen Spritzer Brei weiter, gut einen halben Teelöffel.",
            "Warum so wenig? Weil dahinter genau gearbeitet wird. Käme alles auf einmal, würde vieles unzerlegt vorbeirauschen. So geht es weiter, bis das Wartezimmer leer ist."],
          g(el) {
            let n = 0; const s = bild(el, 340, 212, "Magen mit Ringmuskel am Ausgang, daneben der Anfang vom Darm", `<g class="zu"></g><path class="lt" style="stroke-width:39px" d="M130 180C96 196 70 176 62 150S20 96 -10 110"/><path class="lp" style="stroke-width:36px" d="M130 180C96 196 70 176 62 150S20 96 -10 110"/><g transform="translate(112 14)"><clipPath id="verdauung-pf"><path d="${MAGEN}"/></clipPath><path d="${MAGEN}" class="fp rand"/><g clip-path="url(#verdauung-pf)"><rect id="f" x="0" y="70" width="200" height="200" class="fc" style="transition:y .6s"/></g><path id="u" d="${MAGEN}" class="lt fett"/><path id="r1" class="fa rand" d="M14 146L30 138L36 154L26 160Z" style="transition:transform .3s"/><path id="r2" class="fa rand" d="M42 180L28 186L22 172L32 166Z" style="transition:transform .3s"/></g>
              <g id="p" class="voll"></g>${T(8, 78, "Darm", "fett")}${T(334, 30, "Magen", "fett ende")}${T(160, 207, "Pförtner", "klein fett")}`);
            const z = zeile(el, "Der Pförtner ist zu. Im Magen wartet der Brei."), ort = [[28, 106], [46, 118], [58, 136], [64, 154], [76, 172], [94, 182], [40, 112], [70, 164]];
            const mal = () => { setze($(s, "#f"), { y: 70 + n * 6, style: `transition:y .6s;y:${70 + n * 6}px` }); $(s, "#p").innerHTML = ort.slice(0, n).map(([x, y]) => perle(x, y, 8)).join(""); };
            knopf(el, "Einmal kneten", (k) => {
              if (n >= 8) { n = 0; mal(); k.textContent = "Einmal kneten"; z.innerHTML = "Wieder voll. Der Pförtner ist zu."; return; }
              n++; mal(); const neu = $(s, "#p").lastElementChild, [x, y] = ort[n - 1];
              if (!ruhig()) { neu.animate([{ transform: `translate(${146 - x}px,${176 - y}px)` }, { transform: "none" }], { duration: 800, easing: "ease-out" }); $(s, "#u").animate([{ strokeWidth: "5px" }, { strokeWidth: "9px" }, { strokeWidth: "5px" }], { duration: 600 }); $(s, "#r1").animate([{ transform: "none" }, { transform: "translate(-5px,-9px)" }, { transform: "none" }], { duration: 800 }); $(s, "#r2").animate([{ transform: "none" }, { transform: "translate(5px,9px)" }, { transform: "none" }], { duration: 800 }); }
              z.innerHTML = n < 8 ? `${n === 1 ? "Ein Spritzer ist" : `${n} Spritzer sind`} <b>weitergekommen</b>. Dann ist wieder zu.` : "In echt braucht ein voller Magen dafür <b>einige Hundert</b> solche Runden."; if (n === 8) k.textContent = "Magen wieder füllen";
            });
            zeile(el, "Schematisch und stark abgekürzt.");
          },
        },
        {
          h: "Im Dünndarm wird es fertig geschnitten",
          t: ["Hinter dem Pförtner beginnt der <b>Dünndarm</b>, ein rund drei Meter langer, enger Schlauch. Hier passiert das Wichtigste. Gleich am Anfang kommen viele neue Scheren dazu. Sie schneiden alles fertig, Stärke, Eiweiß und Fett.",
            "Jetzt sind die Teile klein genug. Man nennt sie <b>Nährstoffe</b>. Sie wandern durch die Wand, die meisten direkt ins Blut. Viele glauben, das passiert im Magen. Dort geht aber fast nichts durch. Am Ende vom Dünndarm ist das meiste vom Essen schon abgeholt."],
          g(el) {
            const s = bild(el, 340, 196, "Ein Stück Dünndarm mit Essen, darunter Blut", `<g class="zu"></g><rect x="-6" y="4" width="352" height="13" class="fd rand"/><path class="fd rand" d="M-6 108H346V124H-6Z"/><rect x="-6" y="134" width="352" height="40" class="fa rand"/>${T(8, 191, "Blut", "klein fett")}${T(312, 34, "zum Dickdarm", "klein fett ende")}${pfeil(318, 30, 336, 30, "lt dick", 7)}<g id="p" class="voll"></g><g id="s"></g>`);
            const z = zeile(el), X = (w) => 110 + w * 1.75; lauf(el, (t) => schnipp(s, t));
            regler(el, { name: "Weg", min: 0, max: 100, wert: 10, text: (w) => (w < 30 ? "Anfang" : w < 75 ? "Mitte" : "Ende") }, (w) => {
              const gr = w < 22 ? 4 : w < 45 ? 2 : 1, cx = X(w); let o = "", b = "";
              for (let k = 0; k < 12; k++) {
                const sp = k % 4, ze = Math.floor(k / 4), aus = 52 + k * 3.6, d = grenze((w - aus) / 5, 0, 1), x = (d ? X(aus) - (w - aus) * 4 : cx) + (sp - 1.5) * 24 * (1 - d), y = 53 + ze * 20, form = ze === 1 ? eck : perle;
                if (!d && gr > 1 && sp % gr !== gr - 1) o += faden([[x, y], [x + 24, y]]);
                b += form(x, d ? y + (154 + (k % 3 - 1) * 9 - y) * d : y, 8);
              }
              const q = cx; b += `<path class="lt fett" d="M${q - 102} 73q9 -10 18 0t18 0t18 0"/>`;
              $(s, "#p").innerHTML = o + b; $(s, "#s").innerHTML = w < 45 ? [-12, 36].slice(0, w < 22 ? 2 : 1).map((a) => schere(cx + a, 32, 0, 0.8)).join("") : "";
              z.innerHTML = w < 22 ? "Am Anfang sind es noch <b>Ketten</b>, aber die Scheren sind schon da." : w < 45 ? "Die Ketten werden <b>kürzer und kürzer</b>." : w < 54 ? "Jetzt sind es <b>einzelne Perlen</b>." : w < 97 ? "Eine Perle nach der anderen geht <b>durch die Wand ins Blut</b>." : "Alles Brauchbare ist im Blut. Nur eine zähe <b>Faser</b> bleibt, mehr dazu in Teil 3.";
            });
            zeile(el, "Schematisch. Größere Fettteile nehmen einen kleinen Umweg, bevor sie ins Blut kommen.");
          },
        },
        {
          h: "Viel Wand, viele Türen",
          t: ["Stell dir vor, aus dem Wartezimmer gehen alle in einen Gang mit Türen. Gibt es nur wenige, staut es sich. Gibt es Tausende, sind alle schnell durch. Für die Perlen ist jedes Stück Wand so eine Tür.",
            "Deshalb ist der Dünndarm innen nicht glatt. Er hat Falten, auf den Falten stehen winzige Finger, die <b>Zotten</b>, und darauf noch feinere Härchen. So passt Wand für ein ganzes Zimmer in deinen Bauch."],
          g(el) {
            const st = [["glatt", 0.23, "Ein glattes Rohr hätte so viel Wand wie ein <b>kleines Handtuch</b>."], ["Falten", 0.36, "<b>Falten</b> bringen ein bisschen mehr."], ["Zotten", 2.3, "Mit den <b>Zotten</b> wird es schon so viel wie ein Bett."], ["Härchen", 30, "Mit den <b>Härchen</b> reicht es für den Boden von einem ganzen Zimmer."]];
            const wand = (n) => {
              const B = (x) => 76 - (n ? 16 * Math.cos((x * 2 * Math.PI) / 136) : 0), P = [];
              for (let x = 0; x <= 340; x += 0.5) { const y = B(x), dx = 0.5, dy = B(x + dx) - y, L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L, f = n > 1 ? 23 * (0.5 - 0.5 * Math.cos((x * 2 * Math.PI) / 11.33)) ** 0.6 : 0; P.push([x + nx * f, y + ny * f]); }
              let haar = "";
              if (n > 2) for (let i = 2, seit = 0; i < P.length - 2; i++) { const [a, b] = P[i - 1], [c, d] = P[i + 1], L = Math.hypot(c - a, d - b) || 1; seit += L / 2; if (seit > 2.8) { seit = 0; haar += `M${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)}l${(((d - b) / L) * 3.4).toFixed(1)} ${((-(c - a) / L) * 3.4).toFixed(1)}`; } }
              return `<path class="fd rand" d="M-4 112L${P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L")}L344 112Z"/><path class="lt" d="${haar || "M0 0"}"/>`;
            };
            const s = bild(el, 340, 246, "Darmwand im Schnitt, darunter ein Zimmer von oben, in dem die Fläche eingezeichnet ist", `<g class="zu"></g><g id="w"></g><rect x="-4" y="110" width="348" height="14" class="fa rand"/><rect x="206" y="138" width="120" height="100" class="fp rand"/><rect id="f" class="fd rand"/><g fill="none"><path class="lt" d="M212 144H252V164H212ZM212 144H222V164H212Z"/><circle cx="290" cy="210" r="11" class="lt"/><path class="lt" d="M270 202V218M310 202V218"/></g><path class="lp fett" d="M262 238H280"/>
              ${T(6, 164, "So viel Zimmerboden", "klein")}${T(6, 180, "ließe sich auslegen:", "klein")}<text id="t" x="6" y="214" class="gross"></text>`);
            const z = zeile(el);
            regler(el, { name: "Innenseite", min: 0, max: 3, wert: 0, text: (i) => st[i][0] }, (i) => { $(s, "#w").innerHTML = wand(i); const b = Math.sqrt(st[i][1] * 1.2) * 20, h = Math.sqrt(st[i][1] / 1.2) * 20; setze($(s, "#f"), { x: 326 - b, y: 238 - h, width: b, height: h }); $(s, "#t").textContent = `${i < 3 ? zahl(st[i][1], 1) : "rund 30"} m²`; z.innerHTML = st[i][2]; });
            zeile(el, "Oben die Wand, schematisch. Unten ein Zimmer mit 5 mal 6 Metern von oben, mit Bett und Tisch. Nur der Dünndarm gerechnet.");
          },
        },
      ],
      merk: "Der Magen sammelt das Essen, macht es sauer und gibt es in kleinen Spritzern weiter. Erst im Dünndarm geht es ins Blut. Der ist innen so gefaltet, dass viel Wand hineinpasst.",
      frage: { f: "Bei einer Krankheit verschwinden im Dünndarm viele Zotten. Was ist die Folge?", a: ["Das Essen wartet viel länger im Magen", "Die Magensäure löst kein Eiweiß mehr auf", "Es gehen weniger Nährstoffe ins Blut"], r: 2, w: "Weniger Zotten heißt weniger Wand, also weniger Türen. Geschnitten wird zwar, aber vieles rauscht vorbei. So ist es zum Beispiel bei Zöliakie." },
    },
    {
      titel: "Was passiert mit dem Rest?",
      schritte: [
        {
          h: "Übrig bleibt, wofür die Schere fehlt",
          t: ["Nach dem Dünndarm aus Teil 2 ist fast alles Brauchbare im Blut. Aber nicht alles. Vielleicht ist dir schon aufgefallen, dass die Schalen vom Mais unten wieder auftauchen.",
            "Auch solche Pflanzenfasern sind meist Ketten aus Zuckerperlen. Sie sind aber anders verknüpft, und dafür hat der Mensch keine Schere. So etwas heißt <b>Ballaststoffe</b>. Es landet im nächsten Abschnitt, dem <b>Dickdarm</b>. Der arbeitet ein bisschen wie ein Komposthaufen im Garten."],
          g(el) {
            let n = 0; const s = bild(el, 340, 176, "Eine Schere versucht, eine Kette zu schneiden", `<g id="k" class="voll"></g><g id="s"></g><g id="o"></g>`), z = zeile(el);
            const mal = (t) => {
              const p = ruhig() ? 1 : grenze((t % 4) / 2.4, 0, 1), P = Array.from({ length: 9 }, (_, i) => [42 + i * 32, 104]); let o = "";
              if (!n) { const ab = Math.floor(p * 8.99); P.forEach((q, i) => { if (i < ab) q[1] += 14 + (i % 2) * 14; }); for (let i = ab; i < 8; i++) o += faden([P[i], P[i + 1]]); $(s, "#s").innerHTML = schere(58 + Math.min(7, ab) * 32, 66, 0, 1.5); }
              else { for (let i = 0; i < 8; i++) { const a = P[i][0], h = i % 2 ? 1 : -1; o += `<path class="lt fett" d="M${a} ${104 + h * 9}Q${a + 16} ${104 + h * 26} ${a + 32} ${104 + h * 9}"/>`; } $(s, "#s").innerHTML = schere(74 + 64 * (Math.floor(p * 3.99) % 4), 52 - 10 * Math.abs(Math.sin(t * 5)), 0, 1.5); }
              $(s, "#k").innerHTML = o + P.map(([x, y]) => perle(x, y, 11)).join(""); schnipp(s, t);
            };
            lauf(el, mal);
            wahl(el, ["Brot", "Maisschale"], (i) => { n = i; mal(0); z.innerHTML = i ? "Andere Verknüpfung: Die Schere <b>rutscht ab</b>, die Faser bleibt ganz." : "Stärke: Die Schere passt, <b>Perle für Perle</b> fällt ab."; });
            zeile(el, "Schematisch. Oft sind sogar die Perlen dieselben wie in Stärke, nur die Verknüpfung ist anders.");
          },
        },
        {
          h: "Bakterien fressen mit",
          t: ["Am Komposthaufen zerlegen winzige Lebewesen das Grünzeug. In deinem Dickdarm ist es genauso: Dort leben Billionen <b>Bakterien</b>, und die haben Scheren für viele Fasern, die du nicht schneiden kannst.",
            "Davon leben sie. Du hast auch etwas davon: Was sie übrig lassen, nimmt der Darm zum Teil auf und nutzt es als Treibstoff. Nebenbei entsteht Gas. Darum hört man manchmal, dass es Bohnen gab."],
          g(el) {
            const r = wuerfel(77), F = [[72, 76, -10], [170, 122, 8], [270, 80, 8]], leer = () => F.map(() => null); let weg = leer(), jetzt = 0;
            const B0 = Array.from({ length: 21 }, (_, i) => ({ x: 28 + r() * 284, y: 58 + r() * 90, w: r() * 360, p: r() * 6.28, f: i % 3, dx: r() * 52 - 26, dy: r() * 20 - 10 })), bogen = (y, h, vor) => Array.from({ length: 5 }, (_, i) => { const a = vor ? -6 + i * 70.4 : 346 - i * 70.4, b = a + (vor ? 70.4 : -70.4); return `C${a + (b - a) * 0.15} ${y + h} ${a + (b - a) * 0.85} ${y + h} ${b} ${y}`; }).join("");
            const s = bild(el, 340, 206, "Stück Dickdarm mit Bakterien und drei Fasern", `<g class="zu"></g><path class="fd rand" d="M-6 26${bogen(26, -24, 1)}V180${bogen(180, 24, 0)}Z"/><path class="fp rand" d="M-6 42${bogen(42, -22, 1)}V164${bogen(164, 22, 0)}Z"/>${F.map(([x, y, w]) => `<g class="faser" transform="translate(${x} ${y}) rotate(${w})"><rect x="-44" y="-24" width="88" height="48" fill="transparent"/><g class="k voll">${[0, 1, 2, 3].map((i) => `<path class="lt dick" d="M${-32 + i * 16} ${i % 2 ? 6 : -6}q8 ${i % 2 ? 9 : -9} 16 0"/>`).join("")}${[0, 1, 2, 3, 4].map((i) => perle(-32 + i * 16, 0, 7)).join("")}</g></g>`).join("")}<g id="s" class="voll"></g><g id="b">${B0.map(() => `<rect x="-7" y="-3" width="14" height="6" rx="3" class="fl"/>`).join("")}</g>`);
            $(s, "#b").style.pointerEvents = "none"; $(s, "#s").style.pointerEvents = "none";
            const z = zeile(el), B = [...$(s, "#b").children], K = $$(s, ".k"), fertig = (i) => (weg[i] === null ? 0 : ruhig() ? 1 : Math.min(1, (jetzt - weg[i]) / 2));
            const mal = (t) => {
              jetzt = t; const q = F.map((_, i) => fertig(i));
              B.forEach((e, i) => { const b = B0[i], hin = weg[b.f] === null ? 0 : Math.sin(Math.PI * Math.min(1, q[b.f] * 1.05)) ** 0.5 || 0, x = b.x + 8 * Math.sin(t * 0.7 + b.p), y = b.y + 6 * Math.cos(t * 0.9 + b.p); setze(e, { transform: `translate(${(x + (F[b.f][0] + b.dx - x) * hin).toFixed(1)} ${(y + (F[b.f][1] + b.dy - y) * hin).toFixed(1)}) rotate(${(b.w + 30 * Math.sin(t + b.p)).toFixed(0)})` }); });
              K.forEach((k, i) => setze(k, { opacity: Math.max(0, 1 - q[i] * 1.4).toFixed(2) }));
              $(s, "#s").innerHTML = F.map(([x, y], i) => (q[i] < 0.35 ? "" : [-24, -8, 8, 24].map((d, j) => { const p = (q[i] - 0.35) / 0.65; return perle(x + d, y + ((y < 105 ? 28 : 176) - y) * p + (j % 2) * 5 * (1 - p), 4); }).join("") + [-12, 14].map((d) => `<circle cx="${x + d}" cy="${(y - 6 * Math.sin(t * 2 + d)).toFixed(1)}" r="${(3 + 4 * q[i]).toFixed(1)}" class="lt"/>`).join(""))).join("");
            };
            const sag = () => { const n = weg.filter((x) => x !== null).length; z.innerHTML = !n ? "Drei Fasern sind noch ganz. <b>Tipp sie an.</b>" : n < 3 ? "Die Bakterien zerlegen sie. Kleine Teile gehen <b>in die Wand</b>, übrig bleiben <b>Gasblasen</b>." : "Alles zerlegt. Die Bakterien sind <b>satt</b>, und du hast auch etwas davon."; };
            lauf(el, mal); tippbar(s, ".faser", (i) => { weg[i] ??= jetzt; sag(); mal(jetzt); }); sag();
            zeile(el, "Schematisch. Echte Bakterien sind viel kleiner und viel mehr.");
          },
        },
        {
          h: "Das Wasser kommt zurück",
          t: ["Einen Unterschied zum Kompost gibt es: Der soll feucht bleiben, dein Rest nicht. Denn im Darm schwimmt viel Wasser. Nicht nur, was du trinkst. Dein Körper gibt selbst eine Menge dazu, als Speichel, Magensaft und andere Säfte. Zusammen sind das rund neun Liter am Tag.",
            "Würde das alles verloren gehen, wärst du bald ausgetrocknet. Also holt der Körper es zurück. Das meiste schafft schon der Dünndarm, der Dickdarm holt fast den ganzen Rest."],
          g(el) {
            const X = (i) => (i < 5 ? 42 + i * 64 : 74 + (i - 5) * 64), Y = (i) => (i < 5 ? 6 : 104), fl = "M-9 0H9V16Q9 22 15 28Q19 33 19 40V82Q19 88 13 88H-13Q-19 88 -19 82V40Q-19 33 -15 28Q-9 22 -9 16Z";
            const s = bild(el, 340, 198, "Neun Flaschen Wasser", Array.from({ length: 9 }, (_, i) => `<g transform="translate(${X(i)} ${Y(i)})"><clipPath id="verdauung-fl${i}"><path d="${fl}"/></clipPath><path d="${fl}" class="fp"/><g clip-path="url(#verdauung-fl${i})"><rect class="w fb" x="-20" y="22" width="40" height="70" style="transition:transform .7s ${(i * 0.05).toFixed(2)}s"/></g><path d="${fl}" class="lt dick"/></g>`).join("")), z = zeile(el);
            wahl(el, ["Anfang", "Dünndarm", "Dickdarm"], (i) => { const rest = [9, 0.9, 0.12][i]; $$(s, ".w").forEach((w, j) => { const v = grenze(rest - (8 - j), 0, 1); w.style.transform = `translateY(${((1 - v) * 68).toFixed(1)}px)`; }); z.innerHTML = ["Rund <b>neun Liter</b> kommen jeden Tag zusammen.", "Nach dem Dünndarm ist noch <b>knapp ein Liter</b> im Darm.", "Nach dem Dickdarm ist nur noch <b>ein kleiner Schluck</b> übrig."][i]; });
            zeile(el, "Eine Flasche ist ein Liter. Gezeigt ist, was noch im Darm ist.");
          },
        },
        {
          h: "Die Zeit macht ihn weich oder hart",
          t: ["Wie jeder Kompost braucht auch der Dickdarm Zeit. Vom ersten Bissen bis zum Klo vergehen meist ein bis drei Tage, und den Großteil davon verbringt der Rest hier.",
            "Die ganze Zeit wird Wasser herausgeholt. Rauscht der Brei zu schnell durch, bleibt zu viel Wasser drin: Das ist Durchfall. Bleibt er sehr lange liegen, wird er trocken und hart: Das ist Verstopfung. Ob weich oder fest, hängt also stark von der Zeit ab."],
          g(el) {
            const s = bild(el, 340, 178, "Stück Dickdarm, der Inhalt wird mit der Zeit fester", `<g class="zu"></g><rect x="-6" y="26" width="352" height="112" class="fp"/><path class="fd rand" d="M-6 14H346V30H-6ZM-6 134H346V150H-6Z"/><path id="i" class="rand" fill="${BRAUN}"/><g id="t" class="voll"></g>`), z = zeile(el); let w = 5;
            const mal = (t) => { const n = Math.round(grenze(9 - w, 0, 8) * 0.9); $(s, "#t").innerHTML = Array.from({ length: n }, (_, i) => { const p = (t * 0.35 + (i * 0.37)) % 1, x = 30 + ((i * 89) % 290); return `<path class="fb rand" opacity="${Math.min(1, (1 - p) * 4, p * 6 + 0.01).toFixed(2)}" transform="translate(${x} ${(126 + p * 44).toFixed(1)})" d="M0 -8C4 -2 6 0 6 3A6 6 0 0 1 -6 3C-6 0 -4 -2 0 -8Z"/>`; }).join(""); };
            lauf(el, mal);
            regler(el, { name: "Zeit im Dickdarm", min: 0, max: 10, wert: 1, text: (v) => (v < 3 ? "zu kurz" : v < 8 ? "normal" : "sehr lang") }, (v) => {
              w = v; let d;
              if (v < 3) { const h = 62 + v * 6; d = `M-6 134V${h}${Array.from({ length: 8 }, (_, i) => `Q${-6 + i * 44 + 22} ${h + (i % 2 ? 9 : -9)} ${-6 + (i + 1) * 44} ${h}`).join("")}V134Z`; }
              else if (v < 8) { const a = 126 - (v - 3) * 9, h = 27 - (v - 3) * 1.5, c = 133 - h; d = `M${170 - a} ${c - h}H${170 + a}A${h} ${h} 0 0 1 ${170 + a} ${c + h}H${170 - a}A${h} ${h} 0 0 1 ${170 - a} ${c - h}Z`; }
              else { const R = 20 - (v - 8) * 2.5; d = [66, 110, 152, 198, 242, 282].map((x, i) => { const q = R - (i % 3) * 2; return `M${x - q} ${133 - q}a${q} ${q} 0 1 1 ${2 * q} 0a${q} ${q} 0 1 1 ${-2 * q} 0Z`; }).join(""); }
              setze($(s, "#i"), { d }); mal(0);
              z.innerHTML = v < 3 ? "Zu wenig Zeit: Viel Wasser ist noch drin, der Rest ist <b>flüssig</b>." : v < 8 ? "Genug Zeit: Der Rest ist <b>weich und geformt</b>." : "Zu viel Zeit: Kaum noch Wasser, der Rest ist <b>hart und trocken</b>.";
            });
            zeile(el, "Schematisch. Die Tropfen sind Wasser, das der Körper zurückholt. Auch Trinken, Essen und Krankheiten spielen mit.");
          },
        },
        {
          h: "Was am Ende herauskommt",
          t: ["Wer denkt, unten kommt das Essen wieder heraus, liegt falsch. Dein Brot ist längst im Blut gelandet und zum Teil schon verbraucht. Ungefähr drei Viertel von dem, was im Klo landet, sind trotz allem Wasser.",
            "Vom trockenen Viertel ist ein großer Teil Bakterien, lebende und tote. Dazu kommen Fasern, etwas Fett und alte Zellen von der Darmwand. Es ist also weniger ein Essensrest als ein Stück von deinem Komposthaufen."],
          g(el) {
            const R = [2, 4, 6, 8], P = R.flatMap((n, j) => Array.from({ length: n }, (_, i) => [170 + (i - (n - 1) / 2) * 35, 34 + j * 34])), art = [0, 0, 0, 1, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 1, 0, 0, 2, 0, 0], g = [["15 von 20", "<b>Wasser</b> ist der größte Teil, ungefähr drei Viertel."], ["2 von 20", "<b>Bakterien</b>: ein Viertel bis gut die Hälfte vom trockenen Teil."], ["3 von 20", "Der <b>Rest</b>: Fasern, etwas Fett, alte Zellen und Salze."]];
            const s = bild(el, 340, 196, "Ein Haufen aus zwanzig Kugeln", `${P.map(([x, y], i) => `<g class="ku" transform="translate(${x} ${y})"><circle r="17" class="${["fb", "fl", "fc"][art[i]]} rand"/></g>`).join("")}<text id="t" x="170" y="184" class="mittel mitte fett"></text>`), z = zeile(el);
            wahl(el, ["Wasser", "Bakterien", "Rest"], (i) => { $$(s, ".ku").forEach((k, j) => setze(k, { opacity: art[j] === i ? 1 : 0.22 })); $(s, "#t").textContent = `${g[i][0]} Kugeln`; z.innerHTML = g[i][1]; });
            zeile(el, "Ungefähre Mittelwerte. Je nach Mensch und Essen sind es andere Anteile.");
          },
        },
      ],
      paare: [["Magen", "Sammelt, säuert und gibt Spritzer weiter"], ["Dünndarm", "Hier gehen die Nährstoffe ins Blut"], ["Ballaststoffe", "Fasern, für die dir die Schere fehlt"], ["Dickdarm", "Holt Wasser zurück, voller Bakterien"]],
      merk: "Im Dickdarm fressen Bakterien, was du selbst nicht schneiden kannst, und der Körper holt sich das Wasser zurück. Hinaus kommen vor allem Wasser, Bakterien und Fasern.",
      frage: { f: "Ein Kind schluckt einen Kirschkern. Was passiert damit?", a: ["Die Säure im Magen löst ihn ganz auf", "Er wandert durch und kommt wieder heraus", "Er bleibt liegen, bis ihn Bakterien fressen"], r: 1, w: "Für die harte Schale hat der Mensch keine Schere, und durch die Darmwand passt der Kern auch nicht. Also nimmt er normalerweise den ganzen Weg und kommt unten wieder heraus." },
    },
  ],
  quellen: [
    ["OpenStax: Der Magen", "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-4-the-stomach"],
    ["OpenStax: Dünndarm und Dickdarm", "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines"],
    ["OpenStax: Zerlegen und Aufnehmen", "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look"],
    ["ScienceDaily: Neue Messung aus Göteborg, 2014", "https://www.sciencedaily.com/releases/2014/04/140423111505.htm"],
    ["BioNumbers: Flächen im Verdauungstrakt", "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=111126"],
    ["Rose und andere 2015: Zusammensetzung von Stuhl", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4500995"],
    ["Gesundheitsportal Österreich: Magen und Darm", "https://www.gesundheit.gv.at/krankheiten/verdauung/info/magen-darm.html"],
    ["Ränder beim Kauen, Zahl der Magenwellen, Zwischenschritte der Fläche: eigene Rechnung", ""],
  ],
};
