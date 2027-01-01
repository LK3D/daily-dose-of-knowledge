import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, zahl, wuerfel, grenze, ruhig, T } from "../grafik.js";

/* ---- Bausteine, die im ganzen Thema gleich aussehen: dicker Pfeil = Wärme, Block mit Flamme = Wärme, Block mit Blitz = Strom ---- */
const waerme = (x, y, w, k = 1) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${k})"><path class="fa rand" d="M-20 -6H4V-14L22 0L4 14V6H-20Z"/></g>`;
const thermo = (x, y0, y1) => `<rect x="${x - 8}" y="${y0 - 8}" width="16" height="${y1 - y0 + 12}" rx="8" class="fp rand"/><rect class="saeule fa" x="${x - 4}" width="8"/><circle cx="${x}" cy="${y1 + 10}" r="12" class="fa rand"/>`;
const grad = (t) => `${t < 0 ? "−" : ""}${Math.abs(Math.round(t))}°`;
const spiegel = (q, m) => { const k = ((q % (2 * m)) + 2 * m) % (2 * m); return k > m ? 2 * m - k : k; };
const ventilator = `<path class="lt fett" d="M0 0L15 -11M0 0L11 15M0 0L-15 11M0 0L-11 -15"/><circle r="4" class="fl"/>`;
const flamme = `<path class="fc rand" d="M0 -9C8 -2 8 8 0 8S-8 0 -4 -4Q-2 -2 -1 -3Q-2 -6 0 -9Z"/>`, blitz = `<path class="fp rand" d="M3 -9L-7 2H-1L-3 9L7 -2H1Z"/>`;
// Blöcke stapeln, von unten nach oben, in Spalten zu je „hoch“ Stück. Angebrochene Blöcke sind niedriger.
const bloecke = (x, y, n, strom = false, hoch = 3) => { let o = ""; for (let i = 0; i < n - 0.01; i++) { const h = Math.min(1, n - i) * 24, u = x + Math.floor(i / hoch) * 37, v = y - (i % hoch) * 26 - h; o += `<rect x="${u}" y="${v.toFixed(1)}" width="34" height="${h.toFixed(1)}" rx="4" class="${strom ? "fc" : "fa"} rand"/>${h > 20 ? `<g transform="translate(${u + 17} ${(v + 12).toFixed(1)}) scale(.9)">${strom ? blitz : flamme}</g>` : ""}`; } return o; };
const haus = (x, b, y = 160) => `<path class="fd rand" d="M${x} ${y}V58L${x + b / 2} 18L${x + b} 58V${y}Z"/><path class="fl" d="M${x - 10} 62L${x + b / 2} 12L${x + b + 10} 62L${x + b + 4} 70L${x + b / 2} 28L${x - 4} 70Z"/>`;
const kasten = (x, y) => `<rect x="${x - 27}" y="${y - 27}" width="54" height="54" rx="6" class="fb rand"/><circle cx="${x}" cy="${y}" r="21" class="fp rand"/><g class="v" transform="translate(${x} ${y})">${ventilator}</g>`;
const dreh = (s, x, y, g) => $$(s, ".v").forEach((v) => setze(v, { transform: `translate(${x} ${y}) rotate(${(g % 360).toFixed(0)})` }));
// Brunnen: y-Wert zu einer Temperatur
const Y = (t) => 168 - (t + 15) * 2;

export const karte = {
  id: "waermepumpe", kat: "technik", titel: "Wie funktioniert eine Wärmepumpe?", kurz: "Wärmepumpe",
  deckel: `<path class="la fett" d="M56 52q-12 -11 0 -21t0 -19M100 52q-12 -11 0 -21t0 -19M144 52q-12 -11 0 -21t0 -19"/><path class="fl" d="M36 168H60V184H36ZM140 168H164V184H140Z"/><rect x="16" y="62" width="168" height="110" rx="12" class="fb rand"/><circle cx="84" cy="117" r="46" class="fp rand"/><path class="fa rand" d="M84 117C66 104 70 82 88 78C98 88 96 104 84 117ZM84 117C102 104 122 114 120 132C108 138 92 132 84 117ZM84 117C86 138 68 152 54 142C54 128 66 118 84 117Z"/><circle cx="84" cy="117" r="9" class="fc rand"/><path class="lt fett" d="M146 86H170M146 104H170M146 122H170M146 140H170"/>`,
};

export default {
  einstieg: "Draußen hat es null Grad, und trotzdem holt eine Wärmepumpe von dort Wärme fürs Wohnzimmer. Wie soll das gehen, wenn es draußen doch kalt ist?",
  schaetz: { f: "Wie viele Grad unter null muss es haben, damit nirgends mehr Wärme drinsteckt?", min: 0, max: 400, schritt: 1, r: 273, e: "Grad", w: "Rund 273 Grad unter null, kälter geht es nicht. Bei einem gewöhnlichen Wintertag ist also noch viel Wärme da. Warum, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Wie holt man Wärme aus kalter Luft?",
      schritte: [
        {
          h: "Auch in kalter Luft steckt Wärme",
          t: ["Alles besteht aus winzigen Teilchen, auch die Luft. Und sie sind ständig in Bewegung. Was wir als Wärme spüren, ist genau diese Unruhe: Je schneller die Teilchen, desto wärmer.",
            "Bei null Grad gefriert Wasser. Die Teilchen der Luft sausen trotzdem weiter, nur etwas langsamer als im Sommer. Ruhe wäre erst bei minus 273 Grad. Kalt heißt also nicht: keine Wärme. Es heißt: weniger Wärme."],
          g(el) {
            const r = wuerfel(7), P = Array.from({ length: 16 }, () => [r() * 232, r() * 142, r() * 6.28, 0.7 + r() * 0.6]); let v = 1, weg = 0, vor = 0;
            const s = bild(el, 340, 186, "Luftteilchen in einem Kasten, daneben ein Thermometer", `<rect x="6" y="6" width="256" height="166" rx="10" class="fd rand"/><g id="p">${P.map(() => `<circle r="7" class="fb rand voll"/>`).join("")}</g>${thermo(304, 18, 146)}`), z = zeile(el), c = $$(s, "#p circle");
            const mal = () => P.forEach(([x, y, a, k], i) => setze(c[i], { cx: (18 + spiegel(x + weg * k * Math.cos(a), 232)).toFixed(1), cy: (18 + spiegel(y + weg * k * Math.sin(a), 142)).toFixed(1) }));
            lauf(el, (t) => { weg += (t - vor) * v * 90; vor = t; mal(); });
            regler(el, { name: "Temperatur", min: -273, max: 40, wert: 0, text: (w) => `${w < 0 ? "−" : ""}${Math.abs(w)} °C` }, (w) => {
              v = Math.sqrt((w + 273) / 273); const h = ((w + 273) / 313) * 124; setze($(s, ".saeule"), { y: 148 - h, height: h + 6 });
              z.innerHTML = w === -273 ? "Hier ist Schluss: <b>keine Wärme mehr</b> zu holen." : w < -100 ? "Die Teilchen werden langsam. Wärme ist <b>immer noch da</b>." : w < 5 ? "Winterluft: Die Teilchen sind <b>noch flott unterwegs</b>." : "Warme Luft: Die Teilchen sind <b>am schnellsten</b>.";
            });
            zeile(el, "Vereinfacht und stark verlangsamt. Echte Luft würde bei so tiefer Kälte flüssig.");
          },
        },
        {
          h: "Wärme läuft vom Warmen zum Kalten",
          t: ["Nimm einen Eiswürfel in die Hand. Es fühlt sich an, als würde Kälte in die Hand kriechen. In Wahrheit ist es umgekehrt: Wärme wandert aus deiner Hand ins Eis. Darum schmilzt das Eis, und darum wird die Hand kalt.",
            "Das gilt überall. Von selbst läuft Wärme nur vom Wärmeren zum Kälteren. Und Kälte wandert gar nicht. Kalt wird etwas, weil Wärme hinausgeht."],
          g(el) {
            const s = bild(el, 340, 200, "Ein Eiswürfel auf einer Hand schmilzt", `<g class="zu"></g><path id="w" class="fb" opacity=".6"/><path class="fp rand" d="M350 118H262C240 118 226 108 214 94C204 82 190 88 194 102C198 116 206 126 212 134H62C40 134 40 158 62 160H206C226 178 250 184 276 184H350Z"/><path class="lt" d="M70 147H168"/><path class="fa rand" d="M350 108H300V192H350Z"/><g id="e"></g><g id="p"></g>`), z = zeile(el); let q = 0;
            const pf = (t) => { const k = q >= 1 ? 0 : 1; $(s, "#p").innerHTML = k ? [-1, 1].map((x, i) => waerme(108 + x * (20 - 9 * q), (140 - ((t * 12 + i * 5) % 10)).toFixed(1), -90, 0.72)).join("") : ""; };
            regler(el, { name: "Zeit", min: 0, max: 100, wert: 0, text: () => "" }, (w) => {
              q = w / 100; const g = 92 * (1 - q * 0.8), h = 84 * (1 - q * 0.85);
              $(s, "#e").innerHTML = q < 1 ? `<rect x="${108 - g / 2}" y="${134 - h}" width="${g}" height="${h}" rx="9" class="fb rand"/><path class="lp dick" d="M${108 - g * 0.28} ${134 - h * 0.6}V${134 - h * 0.82}H${108 + g * 0.05}"/>` : "";
              setze($(s, "#w"), { d: q > 0.05 ? `M${108 - 62 * q} 134Q108 ${134 - 16 * q} ${108 + 62 * q} 134ZM54 160q-${(7 * q).toFixed(1)} ${(16 * q).toFixed(1)} 0 ${(22 * q).toFixed(1)}t0 0q${(7 * q).toFixed(1)} -${(6 * q).toFixed(1)} 0 -${(22 * q).toFixed(1)}Z` : "M0 0" });
              z.innerHTML = q === 0 ? "Die dicken Pfeile sind Wärme. Sie geht <b>von der Hand ins Eis</b>." : q < 1 ? "Das Eis bekommt Wärme und schmilzt. Die Hand verliert Wärme und <b>wird kalt</b>." : "Das Eis ist weg. Geschmolzen hat es <b>deine Wärme</b>."; pf(0);
            });
            lauf(el, pf);
          },
        },
        {
          h: "Noch kälter sein, dann kommt Wärme",
          t: ["Leg im Winter einen Kühlakku aus dem Tiefkühler vor die Tür. Er hat minus 18 Grad, die Luft hat null. Für den Kühlakku ist das warm. Also läuft Wärme aus der kalten Luft in ihn hinein.",
            "Denk an Wasser, es fließt nur bergab. Willst du es aus einem Teich holen, gräbst du daneben eine tiefere Grube, und es rinnt von selbst hinein. Bei der Wärme heißt tiefer: noch kälter."],
          g(el) {
            const s = bild(el, 340, 204, "Kühlakku im Schnee, Pfeile zeigen den Weg der Wärme", `<g class="zu"></g><path class="fd" d="M-4 178Q90 166 180 176T344 172V210H-4Z"/><path class="fl" d="M38 168H46V180H38Z"/><path class="fb rand" d="M10 170L42 126L74 170ZM18 138L42 98L66 138Z"/><rect x="118" y="82" width="104" height="92" rx="14" class="fb rand"/><rect x="146" y="68" width="48" height="16" rx="5" class="fp rand"/><rect x="132" y="104" width="76" height="46" rx="8" class="fp rand"/><text id="t" x="170" y="135" class="gross mitte"></text><g id="p"></g>${T(14, 24, "Luft: 0°", "mittel fett")}`), z = zeile(el); let w = -18;
            const O = [[84, 92, 20], [252, 88, 160], [256, 142, 190]];
            const pf = (t) => { const k = Math.min(1, Math.abs(w) / 14) * 0.5 + 0.55, r = w < 0 ? 0 : 180, d = ((t * 16) % 12) - 6; $(s, "#p").innerHTML = w === 0 ? "" : O.map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a + r}) translate(${d.toFixed(1)} 0)">${waerme(0, 0, 0, k)}</g>`).join(""); };
            regler(el, { name: "Kühlakku", min: -20, max: 20, schritt: 1, wert: -18, text: (x) => `${x < 0 ? "−" : ""}${Math.abs(x)} °C` }, (x) => {
              w = x; $(s, "#t").textContent = grad(x); pf(0);
              z.innerHTML = x < 0 ? "Er ist kälter als die Luft. Wärme läuft <b>hinein</b>." : x === 0 ? "Gleich warm wie die Luft. <b>Nichts bewegt sich</b>." : "Er ist wärmer als die Luft. Wärme läuft <b>hinaus</b>.";
            });
            lauf(el, pf);
          },
        },
        {
          h: "Ein eiskaltes Rohr fängt die Wärme ein",
          t: ["Genau so eine Grube baut die Wärmepumpe. Draußen steht ein Kasten mit Rohren, in denen eine eiskalte Flüssigkeit fließt. Ein Ventilator bläst Winterluft daran vorbei.",
            "Die Rohre sind kälter als die Luft. Also läuft Wärme von selbst aus der Luft hinein, und die Luft kommt etwas kälter wieder heraus. Eingesammelt ist die Wärme damit. Wie sie heiß genug zum Heizen wird, ist die Frage von Teil 2."],
          g(el) {
            const s = bild(el, 340, 214, "Luft strömt durch den Kasten der Wärmepumpe an kalten Rohren vorbei", `<path class="ld dick" d="M4 196H336"/><path class="fl" d="M108 186H124V196H108ZM216 186H232V196H216Z"/><rect x="92" y="20" width="156" height="168" rx="10" class="fp rand"/><path class="lt" stroke-width="16" stroke-linecap="round" d="M128 48H168Q184 48 184 62T168 76H128Q112 76 112 90T128 104H168Q184 104 184 118T168 132H128Q112 132 112 146T128 160H176" style="stroke-width:17"/><path class="lb" d="M128 48H168Q184 48 184 62T168 76H128Q112 76 112 90T128 104H168Q184 104 184 118T168 132H128Q112 132 112 146T128 160H176" style="stroke-width:12"/><circle cx="218" cy="104" r="24" class="fd rand"/><g class="v">${ventilator}</g><g id="p"></g><path class="ld fett" d="M252 76H276M268 68L276 76L268 84M252 132H276M268 124L276 132L268 140"/>${T(42, 24, "Luft hinein", "klein mitte")}${T(296, 24, "Luft heraus", "klein mitte")}<text id="a" x="42" y="48" class="mittel mitte fett"></text><text id="b" x="296" y="48" class="mittel mitte fett"></text><text id="c" x="148" y="211" class="klein mitte"></text>`), z = zeile(el);
            lauf(el, (t) => { dreh(s, 218, 104, t * 300); const d = (t * 18) % 14; $(s, "#p").innerHTML = [74, 112, 150].map((y) => waerme((72 + d).toFixed(1), y, 0, 0.9)).join(""); });
            regler(el, { name: "Luft draußen", min: -15, max: 15, wert: 0, text: (w) => `${w < 0 ? "−" : ""}${Math.abs(w)} °C` }, (w) => {
              $(s, "#a").textContent = grad(w); $(s, "#b").textContent = grad(w - 5); $(s, "#c").textContent = `Rohr ${grad(w - 8)}`;
              z.innerHTML = `Das Rohr ist mit ${grad(w - 8)} <b>kälter als die Luft</b>. Darum läuft Wärme hinein.`;
            });
            zeile(el, "Beispielwerte: Rohr 8 Grad kälter als die Luft, Luft danach um 5 Grad abgekühlt.");
          },
        },
      ],
      merk: "Auch kalte Luft enthält Wärme. Wärme läuft von selbst nur zum Kälteren. Darum macht die Wärmepumpe ein Rohr, das noch kälter ist als die Winterluft.",
      frage: { f: "Draußen hat es minus 5 Grad. Welches Rohr kann dieser Luft Wärme abnehmen?", a: ["Eines mit null Grad", "Eines mit minus 15 Grad", "Keines, es ist zu kalt"], r: 1, w: "Wärme läuft nur zum Kälteren. Ein Rohr mit null Grad ist wärmer als diese Luft und würde sogar Wärme verlieren." },
    },
    {
      titel: "Wie wird sie heiß genug?",
      schritte: [
        {
          h: "Die Wärme liegt noch zu tief",
          t: ["In Teil 1 hat ein eiskaltes Rohr Wärme aus der Winterluft geholt. Jetzt gibt es ein Problem: Im Zimmer ist es viel wärmer als im Rohr. Und Wärme läuft von selbst nur zum Kälteren.",
            "Denk an einen Brunnen. Das Wasser ist da, aber tief unten. Erst wenn du den Eimer ganz hinaufziehst, kannst du oben ausgießen. Für die Wärme heißt das: Sie muss heißer werden, als es im Zimmer ist."],
          g(el) {
            const s = bild(el, 340, 214, "Brunnen, in dem ein Eimer mit Wärme nach oben gezogen wird", `<rect x="0" y="${Y(21)}" width="206" height="${206 - Y(21)}" class="fd"/><rect x="92" y="${Y(21)}" width="64" height="${200 - Y(21)}" class="fp"/><path class="lt dick" d="M92 ${Y(21)}V200H156V${Y(21)}"/><path class="lt dick" d="M80 ${Y(21)}V8H168V${Y(21)}"/><circle cx="124" cy="8" r="7" class="fc rand"/><path class="fp rand" d="M206 206V54L268 14L332 54V206Z"/><path class="fl" d="M198 60L268 8L340 60L334 68L268 22L204 68Z"/>${T(270, 92, "Zimmer", "mitte")}${T(270, 116, "21°", "gross mitte")}${T(8, Y(21) + 24, "Zimmer 21°", "klein")}${T(8, Y(0) + 5, "Luft 0°", "klein")}<path class="ld dick" d="M78 ${Y(21)}H92M60 ${Y(0)}H92"/><path id="s" class="lt dick"/><g id="e"><path class="fp rand" d="M-22 -12H22L16 22H-16Z"/><path class="fa" d="M-19 -3H19L15 20H-15Z"/><path class="lt" d="M-22 -12Q0 -38 22 -12"/></g><g id="p"></g>`), z = zeile(el); let w = -8;
            const pf = (t) => { $(s, "#p").innerHTML = w > 24 ? `<g transform="translate(150 ${Y(w) + 6}) rotate(${((Math.atan2(86 - Y(w), 74) * 180) / Math.PI).toFixed(1)})">${waerme((36 + ((t * 18) % 14)).toFixed(1), 0, 0, 1)}</g>` : ""; };
            regler(el, { name: "Eimer", min: -8, max: 50, wert: -8, text: (x) => `${x < 0 ? "−" : ""}${Math.abs(x)} °C` }, (x) => {
              w = x; setze($(s, "#e"), { transform: `translate(124 ${Y(x)})` }); setze($(s, "#s"), { d: `M124 8V${Y(x) - 24}` }); pf(0);
              z.innerHTML = x < 19 ? `Mit ${grad(x)} ist die Wärme noch <b>unter dem Zimmer</b>. Zieh weiter.` : x <= 24 ? "Fast gleich warm wie das Zimmer. Da läuft <b>kaum etwas</b> hinüber." : `Mit ${grad(x)} ist sie <b>heißer als das Zimmer</b>. Jetzt läuft sie von selbst hinein.`;
            });
            lauf(el, pf);
            zeile(el, "Im Brunnen heißt höher: heißer. Beispielwerte.");
          },
        },
        {
          h: "Verdampfen schluckt Wärme",
          t: ["Mach deinen Handrücken nass und blas darüber: Er wird kühl. Das Wasser verdunstet, und dafür braucht es Wärme. Die holt es sich aus deiner Haut.",
            "Das macht sich die Wärmepumpe zunutze. In ihren Rohren fließt ein <b>Kältemittel</b>, zum Beispiel Propan. Es verdampft schon weit unter null Grad. Die Winterluft reicht also, um es zu verdampfen. Aus der Flüssigkeit wird ein Gas, und in diesem Gas steckt jetzt die Wärme von draußen."],
          g(el) {
            const r = wuerfel(23), N = 21, P = Array.from({ length: N }, (_, i) => [[66 + (i % 7) * 34 + (Math.floor(i / 7) % 2) * 8, 150 - Math.floor(i / 7) * 17], [r() * 210, r() * 84, r() * 6.28]]); let w = 0, zeit = 0;
            const s = bild(el, 340, 214, "Flüssiges Kältemittel in einem Gefäß wird durch Wärme zu Gas", `<rect x="44" y="12" width="252" height="152" rx="12" class="fp rand"/><rect id="f" x="46" width="248" class="fd"/><g id="g">${P.map(() => `<circle r="8" class="fb rand voll"/>`).join("")}</g><g id="p"></g>`), z = zeile(el), c = $$(s, "#g circle");
            const mal = () => { const n = (w / 100) * N; P.forEach(([a, b], i) => { const q = grenze(n - (N - 1 - i), 0, 1), x = 62 + spiegel(b[0] + zeit * 34 * Math.cos(b[2]), 214), y = 28 + spiegel(b[1] + zeit * 34 * Math.sin(b[2]), 84 + 34 * (w / 100)); setze(c[i], { cx: (a[0] + 1.2 * Math.sin(zeit * 9 + i) + (x - a[0]) * q).toFixed(1), cy: (a[1] + (y - a[1]) * q).toFixed(1) }); }); $(s, "#p").innerHTML = w < 100 ? [96, 170, 244].map((x, i) => waerme(x, (194 - ((zeit * 14 + i * 4) % 10)).toFixed(1), -90, 0.85)).join("") : ""; };
            regler(el, { name: "Wärme aus der Luft", min: 0, max: 100, wert: 0, text: (x) => (x === 0 ? "noch keine" : x < 60 ? "etwas" : "viel") }, (x) => { w = x; const h = 56 * (1 - x / 100); setze($(s, "#f"), { y: 162 - h, height: Math.max(0.1, h), opacity: x > 98 ? 0 : 1 }); z.innerHTML = x === 0 ? "Flüssig: Die Teilchen hängen eng beisammen." : x < 100 ? "Mit Wärme von draußen <b>reißen sie sich los</b>." : "Alles ist <b>Gas</b>. Die Wärme steckt jetzt darin."; mal(); });
            lauf(el, (t) => { zeit = t; mal(); });
            zeile(el, "Schematisch. In der Wärmepumpe passiert das im Rohr, nicht in einem Topf.");
          },
        },
        {
          h: "Zusammendrücken macht heiß",
          t: ["Noch ist das Gas kalt. Aber du kennst das von der Fahrradpumpe: Pumpst du kräftig, wird sie unten warm. Der Kolben stößt die Luftteilchen an, sie werden schneller. Und schneller heißt wärmer.",
            "In der Wärmepumpe drückt eine Maschine das Gas zusammen, der <b>Verdichter</b>. So steigt der Druck, und aus kaltem Gas wird heißes. Dafür braucht die Wärmepumpe den meisten Strom. Im Brunnen ist das die Arbeit, mit der du den Eimer hinaufziehst."],
          g(el) {
            const r = wuerfel(11), P = Array.from({ length: 21 }, () => [r(), r(), r() * 6.28, 0.6 + r() * 0.5]); let w = 0, weg = 0, vor = 0;
            const s = bild(el, 340, 186, "Ein Kolben drückt Gas zusammen, das Thermometer steigt", `<rect x="92" y="34" width="178" height="112" class="fp rand"/><rect id="h" x="92" y="34" width="178" height="112" class="fa"/><g id="g">${P.map(() => `<circle r="6" class="fb rand voll"/>`).join("")}</g><path class="fl" d="M266 26H278V154H266Z"/><g id="k"><rect x="-94" y="-7" width="94" height="14" class="fd rand"/><rect x="-4" y="-55" width="14" height="110" rx="3" class="fc rand"/><rect x="-106" y="-32" width="16" height="64" rx="7" class="fc rand"/></g>${thermo(312, 22, 146)}`), z = zeile(el), c = $$(s, "#g circle");
            const mal = () => { const L = 126 + w * 0.98, B = 256 - L; P.forEach(([x, y, a, v], i) => setze(c[i], { cx: (L + spiegel(x * B + weg * v * Math.cos(a), B)).toFixed(1), cy: (44 + spiegel(y * 92 + weg * v * Math.sin(a), 92)).toFixed(1) })); };
            regler(el, { name: "Zusammendrücken", min: 0, max: 100, wert: 0, text: (x) => (x < 25 ? "kaum" : x < 65 ? "mittel" : "stark") }, (x) => { w = x; setze($(s, "#k"), { transform: `translate(${108 + x * 0.98} 90)` }); setze($(s, "#h"), { x: 112 + x * 0.98, width: 158 - x * 0.98, opacity: (x * 0.004).toFixed(2) }); const h = 12 + x * 1.1; setze($(s, ".saeule"), { y: 148 - h, height: h + 4 }); z.innerHTML = x < 25 ? "Viel Platz, langsame Teilchen: <b>kalt</b>." : x < 65 ? "Der Kolben schiebt, die Teilchen werden <b>schneller</b>." : "Wenig Platz, schnelle Teilchen: <b>heiß</b>."; mal(); });
            lauf(el, (t) => { weg += (t - vor) * (34 + w * 1.6); vor = t; mal(); });
            zeile(el, "Schematisch. Die Zahl der Teilchen bleibt gleich.");
          },
        },
        {
          h: "Jetzt läuft die Wärme ins Haus",
          t: ["Das heiße Gas strömt an einem Rohr mit Heizwasser vorbei. Nun ist das Kältemittel wärmer als das Wasser. Also läuft die Wärme von selbst hinüber, und das Wasser bringt sie zu den Heizkörpern.",
            "Dabei wird das Gas wieder flüssig. Das ist die Umkehrung vom Verdampfen: Die Wärme, die es draußen geschluckt hat, gibt es jetzt her. Dass es warm flüssig wird, liegt am hohen Druck: Die Teilchen sind schon eng zusammengepresst."],
          g(el) {
            const r = wuerfel(5), P = Array.from({ length: 9 }, () => [r() * 2 - 1, r() * 2 - 1]), D = [[-16, 9], [0, 9], [16, 9], [-24, 12], [-8, 12], [8, 12], [24, 12], [-32, 13], [32, 13]]; let w = 0, zeit = 0;
            const s = bild(el, 340, 220, "Heißes Gas im unteren Rohr gibt Wärme an das Heizwasser im oberen Rohr ab", `<g class="zu"></g><rect x="-10" y="68" width="360" height="42" class="fd rand"/><path class="ld fett" d="M300 89H40M52 79L40 89L52 99M180 79L168 89L180 99"/><rect x="-10" y="110" width="360" height="56" class="fp rand"/><g id="g">${P.map(() => `<circle r="7" class="fb rand voll"/>`).join("")}</g><g id="p"></g>${[0, 1, 2, 3, 4].map((i) => `<rect x="${12 + i * 15}" y="6" width="12" height="48" rx="5" class="fa rand"/>`).join("")}<path class="lt dick" d="M24 54V68M72 54V68"/>${T(330, 56, "Heizwasser", "klein ende")}<path id="m" class="fl" d="M0 172L-8 184H8Z"/><text id="t" y="206" class="mitte fett"></text>`), z = zeile(el), c = $$(s, "#g circle");
            const mal = () => { const q = w / 100, x = 52 + q * 236, e = q * q * (3 - 2 * q); P.forEach(([a, b], i) => setze(c[i], { cx: (x + (a * 40 + 4 * Math.sin(zeit * 6 + i * 2)) * (1 - e) + D[i][0] * e).toFixed(1), cy: (138 + (b * 15 + 4 * Math.cos(zeit * 5 + i)) * (1 - e) + D[i][1] * e).toFixed(1) })); $(s, "#p").innerHTML = q < 1 ? [-20, 20].map((d, i) => waerme((x + d).toFixed(1), (112 - ((zeit * 14 + i * 4) % 10)).toFixed(1), -90, 0.8)).join("") : ""; setze($(s, "#m"), { transform: `translate(${x} 0)` }); setze($(s, "#t"), { x: grenze(x, 92, 248) }); };
            regler(el, { name: "Weg durchs Rohr", min: 0, max: 100, wert: 0, text: () => "" }, (x) => { w = x; $(s, "#t").textContent = `Kältemittel: ${x < 30 ? "heißes Gas" : x < 75 ? "halb flüssig" : "flüssig"}`; z.innerHTML = x < 30 ? "Das heiße Gas gibt Wärme <b>nach oben ans Wasser</b> ab." : x < 75 ? "Ohne diese Wärme rücken die Teilchen <b>wieder zusammen</b>." : "Das Kältemittel ist wieder <b>flüssig</b>, die Wärme ist im Heizwasser."; mal(); });
            lauf(el, (t) => { zeit = t; mal(); });
            zeile(el, "Schematisch. Du begleitest neun Teilchen auf ihrem Weg.");
          },
        },
        {
          h: "Druck weg, und es beginnt von vorne",
          t: ["Für die nächste Runde muss das Kältemittel wieder eiskalt sein. Es fließt durch eine enge Stelle, das <b>Ventil</b>. Dahinter fällt der Druck, ein Teil verdampft sofort und nimmt dem Rest die Wärme weg. Auch eine Spraydose wird beim Sprühen deshalb kalt.",
            "Damit ist der Kreis geschlossen. Derselbe läuft in deinem Kühlschrank. Der holt die Wärme von innen und gibt sie hinten an die Küche ab."],
          g(el) {
            const st = [["Verdampfen", "Der Druck ist niedrig, das Kältemittel eiskalt. Es nimmt draußen Wärme auf und wird zu Gas."], ["Zusammendrücken", "Der Verdichter drückt das Gas zusammen. Der Druck steigt, das Gas wird heiß."], ["Wärme abgeben", "Der Druck bleibt hoch. Das heiße Gas gibt Wärme ans Heizwasser ab und wird flüssig."], ["Entspannen", "Hinter dem Ventil fällt der Druck. Das Kältemittel wird eiskalt."]]; let ist = 0, soll = 0, vor = 0, d2 = 0;
            const s = bild(el, 340, 236, "Kreislauf mit vier Stationen", `<g class="zu"></g><path class="fd" d="M170 236V28L254 2L340 28V236Z"/><path id="r0" class="lb sehrfett" d="M62 118V64Q62 44 82 44H170"/><path id="r1" class="la sehrfett" d="M170 44H258Q278 44 278 64V118"/><path id="r2" class="la sehrfett" d="M278 118V172Q278 192 258 192H170"/><path id="r3" class="lb sehrfett" d="M170 192H82Q62 192 62 172V118"/><g id="t"></g>
              <g class="st" aria-label="Verdampfen"><rect x="28" y="84" width="68" height="68" rx="8" class="fp rand"/><circle cx="62" cy="118" r="25" class="fb rand"/><g class="v">${ventilator}</g></g>
              <g class="st" aria-label="Zusammendrücken"><rect x="134" y="14" width="72" height="60" rx="8" class="fp rand"/><path class="fd rand" d="M146 28H196V60H146Z"/><rect x="164" y="26" width="8" height="36" class="fc rand"/><rect x="140" y="40" width="26" height="8" class="fc rand"/></g>
              <g class="st" aria-label="Wärme abgeben"><rect x="244" y="84" width="68" height="68" rx="8" class="fp rand"/>${[0, 1, 2, 3].map((i) => `<rect x="${251 + i * 14}" y="93" width="11" height="50" rx="5" class="fa rand"/>`).join("")}</g>
              <g class="st" aria-label="Entspannen"><rect x="134" y="164" width="72" height="56" rx="8" class="fp rand"/><path class="fa rand" d="M194 178V206L170 192Z"/><path class="fb rand" d="M146 178V206L170 192Z"/></g>
              ${waerme(20, 118, 0, 0.8)}${waerme(322, 118, 0, 0.8)}<text id="n" x="170" y="123" class="mitte fett"></text>${T(6, 230, "draußen", "klein")}${T(334, 230, "drinnen", "klein ende")}`), z = zeile(el);
            const zeig = () => { $(s, "#t").innerHTML = [0, 1, 2].map((i) => { const u = (((ist - i * 0.1) % 4) + 4) % 4, l = $(s, `#r${Math.floor(u)}`), q = l.getPointAtLength(l.getTotalLength() * (u % 1)); return `<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="7" class="fb rand voll"/>`; }).join(""); };
            const nimm = (i) => { while (soll % 4 !== i) soll++; if (ruhig()) ist = soll; zeig(); $$(s, ".st").forEach((g, j) => setze(g.firstElementChild, { class: `${i === j ? "fc" : "fp"} rand` })); $(s, "#n").textContent = `${i + 1}. ${st[i][0]}`; z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`; };
            tippbar(s, ".st", nimm); nimm(0);
            lauf(el, (t) => { const d = t - vor; vor = t; d2 += d * 160; dreh(s, 62, 118, d2); if (ist < soll) { ist = Math.min(soll, ist + d * 1.1); zeig(); } });
            zeile(el, "Tipp die vier Stationen im Uhrzeigersinn an. Links beginnt es.");
          },
        },
      ],
      merk: "Das Kältemittel verdampft draußen und nimmt dabei Wärme auf. Der Verdichter macht das Gas heiß, drinnen gibt es die Wärme ab. Das Ventil macht es wieder kalt.",
      frage: { f: "Das kalte Gas von draußen läuft ohne Verdichter direkt durch den Heizkörper. Was passiert?", a: ["Es nimmt dem Zimmer Wärme weg", "Es heizt das Zimmer ganz langsam", "Es ändert im Zimmer gar nichts"], r: 0, w: "Das Gas ist kälter als das Zimmer. Also läuft Wärme vom Zimmer ins Gas, und es wird kühler. Erst das Zusammendrücken macht es heiß genug zum Heizen." },
    },
    {
      titel: "Warum spart das Strom?",
      schritte: [
        {
          h: "Ein Heizlüfter macht aus eins nur eins",
          t: ["Die Wärmepumpe aus Teil 2 braucht Strom, um die Wärme von draußen heiß zu machen. Warum nimmt man den Strom nicht gleich zum Heizen? Das geht auch: Im Heizlüfter glüht ein Draht, und aus dem Strom wird Wärme.",
            "Nur kommt dabei nie mehr heraus, als du hineinsteckst. Aus einer Portion Strom wird eine Portion Wärme. Wer Wärme so erzeugt, zahlt jede Portion voll."],
          g(el) {
            const s = bild(el, 340, 190, "Blöcke aus Strom werden im Heizlüfter zu gleich vielen Blöcken Wärme", `<path class="ld dick" d="M4 160H336"/>${haus(108, 218)}<g id="a"></g><path class="lt dick" d="M78 148H132"/><rect x="132" y="102" width="62" height="56" rx="10" class="fp rand"/><path class="la fett" d="M142 118q5 -6 10 0t10 0 10 0 10 0M142 130q5 -6 10 0t10 0 10 0 10 0M142 142q5 -6 10 0t10 0 10 0 10 0"/><g id="b"></g>${T(36, 180, "Strom", "klein mitte")}${T(216, 180, "Wärme im Haus", "klein mitte")}`), z = zeile(el);
            regler(el, { name: "Strom", min: 0, max: 3, wert: 1, text: (w) => `${w} ${w === 1 ? "Portion" : "Portionen"}` }, (w) => { $(s, "#a").innerHTML = bloecke(19, 158, w, true); $(s, "#b").innerHTML = bloecke(214, 158, w); z.innerHTML = w === 0 ? "Kein Strom, keine Wärme." : `${["", "Eine Portion", "Zwei Portionen", "Drei Portionen"][w]} Strom hinein, <b>genauso viel Wärme</b> heraus.`; });
            zeile(el, "Blitz = Strom, Flamme = Wärme. Eine Portion ist zum Beispiel eine Kilowattstunde.");
          },
        },
        {
          h: "Holen braucht weniger Strom als erzeugen",
          t: ["Die Wärmepumpe erzeugt die meiste Wärme nicht selbst, sie holt sie herein. Stell dir wieder den Brunnen vor: Du zahlst nur fürs Hinaufziehen. Das Wasser ist schon da.",
            "Für eine Portion Strom kommen oft zwei bis drei Portionen Wärme von draußen dazu. Und auch der Strom selbst wird am Ende zu Wärme. Zusammen sind das drei bis vier Portionen im Haus. Aus dem Nichts entsteht dabei nichts."],
          g(el) {
            const s = bild(el, 340, 196, "Strom und Wärme von draußen ergeben zusammen die Wärme im Haus", `<path class="ld dick" d="M4 160H336"/>${haus(200, 126)}<g id="a"></g><g id="u"></g><g id="h"></g><path class="lt dick" d="M170 132H190"/>${kasten(144, 132)}${T(22, 180, "Strom", "klein mitte")}${T(82, 180, "Luft", "klein mitte")}${T(262, 180, "im Haus", "klein mitte")}`), z = zeile(el); let n = 2, w = 1;
            const mal = () => { $(s, "#a").innerHTML = bloecke(5, 158, w, true); $(s, "#u").innerHTML = bloecke(64, 158, w * n); $(s, "#h").innerHTML = bloecke(227, 158, w * (n + 1)); z.innerHTML = w === 0 ? "Ohne Strom steht die Wärmepumpe still." : `${w} Strom und ${w * n} von draußen: <b>${w * (n + 1)} Portionen Wärme</b> im Haus.`; };
            lauf(el, (t) => dreh(s, 144, 132, w ? t * 260 : 0));
            regler(el, { name: "Strom", min: 0, max: 1, wert: 1, text: (x) => (x ? "1 Portion" : "aus") }, (x) => { w = x; mal(); });
            wahl(el, ["2 von draußen", "3 von draußen"], (i) => { n = i + 2; mal(); });
          },
        },
        {
          h: "Ein großer Sprung braucht mehr Strom",
          t: ["Aus einem tiefen Brunnen zieht es sich schwerer als aus einem seichten. So ist es auch hier. Entscheidend ist, um wie viele Grad die Wärme hinaufmuss: von der Kälte draußen bis zur Temperatur des Heizwassers.",
            "An einem milden Tag ist dieser Sprung klein. Dann bringt eine Portion Strom besonders viel Wärme. Bei strengem Frost ist er groß. Der Verdichter muss stärker drücken, und dieselbe Portion Strom bringt weniger Wärme."],
          g(el) {
            const s = bild(el, 340, 214, "Brunnen, dessen Tiefe von der Temperatur draußen abhängt, daneben die Wärme aus einer Portion Strom", `<rect x="0" y="${Y(35)}" width="176" height="${204 - Y(35)}" class="fd"/><path id="l" class="fp"/><path id="r" class="lt dick"/><path class="lt dick" d="M72 ${Y(35)}V16H152V${Y(35)}"/><circle cx="112" cy="16" r="7" class="fc rand"/><path id="s" class="lt dick"/><g id="e"><path class="fp rand" d="M-20 -12H20L15 18H-15Z"/><path class="fa" d="M-17 -4H17L14 16H-14Z"/><path class="lt" d="M-20 -12Q0 -34 20 -12"/></g>${T(4, 50, "Heizwasser", "klein")}<text x="4" y="${Y(35) + 20}" class="fett">35°</text><text id="a" x="4" class="fett"></text>${T(262, 20, "aus 1 Portion Strom", "klein mitte")}<path class="ld dick" d="M200 196H336"/><g id="b"></g><text id="t" x="262" y="44" class="gross mitte"></text>`), z = zeile(el);
            regler(el, { name: "Draußen", min: -15, max: 12, wert: 0, text: (w) => `${w < 0 ? "−" : ""}${Math.abs(w)} °C` }, (w) => {
              const y = Y(w), n = (0.4 * 308) / (35 - w); setze($(s, "#l"), { d: `M82 ${Y(35)}H142V${y + 30}H82Z` }); setze($(s, "#r"), { d: `M82 ${Y(35)}V${y + 30}H142V${Y(35)}` }); setze($(s, "#s"), { d: `M112 16V${y - 20}` }); setze($(s, "#e"), { transform: `translate(112 ${y + 4})` }); setze($(s, "#a"), { y: y + 9 }); $(s, "#a").textContent = grad(w);
              $(s, "#b").innerHTML = bloecke(n > 3 ? 227 : 245, 194, n); $(s, "#t").textContent = zahl(n, 1);
              z.innerHTML = `Sprung von <b>${35 - w} Grad</b>: ${w < -4 ? "tiefer Brunnen, <b>wenig</b> Wärme je Portion Strom." : w < 7 ? "mittlere Tiefe." : "seichter Brunnen, <b>viel</b> Wärme je Portion Strom."}`;
            });
            zeile(el, "Eigene Beispielrechnung: 40 Prozent von dem, was die Physik höchstens zulässt. Echte Geräte weichen ab.");
          },
        },
        {
          h: "Große Heizflächen kommen mit weniger aus",
          t: ["Am Wetter kannst du nichts ändern. Am oberen Ende des Sprungs schon: Je weniger heiß das Heizwasser sein muss, desto weniger Strom braucht es.",
            "Ein kleiner Heizkörper muss sehr heiß sein, damit das Zimmer warm wird. Ein großer schafft dasselbe lauwarm. Am größten ist eine Fußbodenheizung, denn da heizt der ganze Boden. Gute Fenster und Dämmung helfen ebenso, weil das Zimmer dann weniger Wärme braucht."],
          g(el) {
            const s = bild(el, 340, 206, "Zimmer mit einem Heizkörper, der bei kühlerem Wasser größer sein muss", `<rect x="4" y="4" width="332" height="182" rx="6" class="fp rand"/><rect x="4" y="184" width="332" height="14" class="fd rand"/><rect x="238" y="20" width="82" height="62" class="fb rand"/><path class="lt dick" d="M279 20V82M238 51H320"/><path class="fd rand" d="M262 184V146Q262 134 273 134T284 146V160H318V184Z"/>${T(20, 32, "Zimmer: 21°", "fett")}<g id="h"></g><text id="t" x="20" y="92" class="fett"></text>`), z = zeile(el);
            regler(el, { name: "Heizwasser", min: 35, max: 65, schritt: 5, wert: 65, text: (w) => `${w} °C` }, (w) => {
              const b = 62 * (44 / (w - 21)), n = Math.round(b / 15); $(s, "#h").innerHTML = Array.from({ length: n }, (_, i) => `<rect x="${(20 + (i * b) / n).toFixed(1)}" y="106" width="${(b / n - 2).toFixed(1)}" height="66" rx="5" class="fa rand" />`).join("") + `<path class="lt dick" d="M28 172V184M${(12 + b).toFixed(1)} 172V184"/>`; $(s, "#t").textContent = `Wasser ${w}°`;
              z.innerHTML = w >= 60 ? "Sehr heiß: Ein <b>kleiner</b> Heizkörper genügt. Der Sprung ist groß." : w > 40 ? "Weniger heiß: Für dieselbe Wärme muss er <b>größer</b> sein." : "Nur lauwarm: Es braucht viel Fläche. Der Sprung ist <b>klein</b>.";
            });
            zeile(el, "Eigene, vereinfachte Rechnung: doppelter Abstand zur Zimmertemperatur, doppelte Wärme.");
          },
        },
        {
          h: "Eine Zahl fasst das ganze Jahr zusammen",
          t: ["Das Ergebnis schwankt mit dem Wetter. Darum zählt man ein Jahr lang mit: Wie viele Portionen Wärme kamen auf eine Portion Strom? Das ist die <b>Jahresarbeitszahl</b>.",
            "In einem deutschen Feldtest in älteren Häusern kamen Anlagen mit Luft im Schnitt auf 3,4. Mit Erdwärme waren es 4,3, denn im Winter ist der Boden wärmer als die Luft, der Sprung also kleiner. Ob sich das in Euro auszahlt, hängt auch von den Preisen und vom Haus ab."],
          g(el) {
            const W = [["Lüfter", 1, "Heizlüfter zum Vergleich: Aus 1 Portion Strom wird <b>1 Portion</b> Wärme."], ["Luft", 3.4, "Wärme aus der Luft: im Schnitt <b>3,4 Portionen</b> je Portion Strom."], ["Erde", 4.3, "Wärme aus dem Boden: im Schnitt <b>4,3 Portionen</b> je Portion Strom."]]; let w = 1;
            const s = bild(el, 340, 218, "Haus mit Heizlüfter, Luftgerät oder Erdsonde und die Wärme aus einer Portion Strom", `<g class="zu"></g><rect x="-4" y="160" width="348" height="60" class="fd"/><path class="lt dick" d="M-4 160H344"/>${haus(176, 148)}${bloecke(10, 158, 1, true)}<g id="g"></g><g id="h"></g><text id="t" x="250" y="62" class="mittel mitte fett"></text>`), z = zeile(el);
            wahl(el, W.map((x) => x[0]), (i) => {
              w = i; $(s, "#h").innerHTML = bloecke(i === 0 ? 246 : 214, 158, W[i][1]); $(s, "#t").textContent = zahl(W[i][1], i ? 1 : 0);
              $(s, "#g").innerHTML = i === 0 ? `<path class="lt dick" d="M46 148H186"/><rect x="186" y="110" width="50" height="48" rx="9" class="fp rand"/><path class="la fett" d="M194 124q4 -5 8 0t8 0 8 0 8 0M194 136q4 -5 8 0t8 0 8 0 8 0M194 148q4 -5 8 0t8 0 8 0 8 0"/>` : i === 1 ? `${kasten(112, 131)}<path class="lt dick" d="M46 148H85M139 148H176"/>${waerme(68, 112, 0, 0.8)}` : `<path class="lb fett" d="M196 158V224M206 158V224"/><path class="lt dick" d="M46 148H176"/>${waerme(172, 192, 0, 0.8)}${waerme(230, 192, 180, 0.8)}${T(40, 200, "Boden", "fett")}`;
            }, 1);
            lauf(el, (t) => { if (w === 1) dreh(s, 112, 131, t * 260); });
            const z2 = () => { z.innerHTML = W[w][2]; }; z2(); $$(el, ".wahl button").forEach((k) => k.addEventListener("click", z2));
            zeile(el, "Mittelwerte aus dem Feldtest des Fraunhofer ISE, Stand 2025. Einzelne Anlagen lagen zwischen 2,6 und 5,4. Die Erdsonde reicht in Wirklichkeit viel tiefer.");
          },
        },
      ],
      paare: [["Kältemittel", "Fließt im Kreis und trägt die Wärme"], ["Verdichter", "Drückt das Gas zusammen, es wird heiß"], ["Ventil", "Lässt den Druck fallen, es wird eiskalt"], ["Jahresarbeitszahl", "Wärme je Portion Strom übers ganze Jahr"]],
      merk: "Der Strom bezahlt nur das Heraufholen, die meiste Wärme ist draußen schon da. Aus einer Portion werden so oft drei bis vier. Je kleiner der Sprung, desto mehr.",
      frage: { f: "Warum macht eine Wärmepumpe im März aus einer Portion Strom meist mehr Wärme als im Jänner?", a: ["Weil das Zimmer weniger Wärme braucht", "Weil der Strom im März stärker ist", "Weil der Sprung kleiner ist"], r: 2, w: "Im März ist es draußen meist milder, die Wärme muss also weniger weit hinauf. Dass du weniger heizt, spart zusätzlich. Es ändert aber nichts daran, wie weit es hinaufgeht." },
    },
  ],
  quellen: [
    ["Umweltbundesamt: Umgebungswärme und Wärmepumpen", "https://umweltbundesamt.de/print/60414"],
    ["Fraunhofer ISE: Wärmepumpen heizen auch im Altbau klimafreundlich (2025)", "https://www.ise.fraunhofer.de/content/dam/ise/de/documents/presseinformationen/2025/3025_ISE_PI_Waermepumpen-heizen-auch-im-Altbau-klimafreundlich.pdf"],
    ["Haustechnikdialog: Propan-Wärmepumpe (Siedepunkt)", "https://www.haustechnikdialog.de/SHKwissen/3597/Propan-Waermepumpe"],
    ["Sprung und Heizfläche: eigene Rechnung", ""],
  ],
};
