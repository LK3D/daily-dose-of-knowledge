import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, kurve, wuerfel, zahl, T } from "../grafik.js";

const mond = (x, y, r, k) => `<path class="${k}" d="M${x + r * 0.45} ${y - r * 0.9}A${r} ${r} 0 1 0 ${x + r * 0.9} ${y + r * 0.45}A${r * 0.82} ${r * 0.82} 0 0 1 ${x + r * 0.45} ${y - r * 0.9}Z"/>`;

export const karte = { id: "schlaf", kat: "koerper", titel: "Warum schlafen wir?", kurz: "Schlaf", deckel: `<rect x="12" y="12" width="176" height="176" rx="22" class="fnacht rand"/>${mond(134, 58, 32, "fc")}<g class="aufnacht"><path class="aufnacht" d="M44 34l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM82 66l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/></g><path class="fd rand" d="M12 148H188V166Q188 188 166 188H34Q12 188 12 166Z"/><ellipse cx="54" cy="142" rx="34" ry="16" class="fp rand"/><circle cx="60" cy="122" r="25" class="fc rand"/><path class="lt fett" d="M44 122Q50 129 56 122M66 122Q72 129 78 122"/><path class="fb rand" d="M76 160C90 112 170 108 188 140V166H76Z"/>` };

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const an = (e, ja) => setze(e, { opacity: ja ? 1 : 0 });
const grad = (x) => Math.min(1, Math.max(0, x));
const sonne = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" class="fc rand"/>`;
// Der Taucher ist der Schlafende. Wasser und Tiefe haben im ganzen Thema dieselbe Farbe.
const taucher = (wach) => `<path class="fl" d="M-24 -4L-44 -13V-5L-28 0L-44 5V13L-24 4Z"/><ellipse rx="27" ry="10" class="fa rand"/><circle cx="29" cy="-3" r="12" class="fc rand"/><rect x="26" y="-10" width="16" height="10" rx="4" class="fp rand"/>${wach ? `<circle cx="34" cy="-5" r="2.500" class="fl"/>` : `<path class="lt" d="M30 -5Q34 -2 38 -5"/>`}`;
const wasser = (o, h) => `<rect x="-6" y="${o}" width="352" height="${h}" class="fb" opacity=".22"/><rect x="-6" y="${o + h * 0.4}" width="352" height="${h * 0.6 + 20}" class="fb" opacity=".28"/><rect x="-6" y="${o + h * 0.72}" width="352" height="${h * 0.28 + 20}" class="fb" opacity=".4"/><path class="lb fett" d="${kurve((x) => o + 2.5 * Math.sin(x / 9), -6, 346, 90)}"/>`;
// Eine Beispielnacht: [Stunde, Tiefe], 0 ist wach, 1 ist ganz unten. Traumschlaf liegt knapp unter der Oberfläche.
const NACHT = [[0, 0], [0.4, 0.55], [0.7, 1], [1.3, 1], [1.5, 0.5], [1.65, 0.25], [1.8, 0.25], [2.1, 0.65], [2.4, 1], [2.9, 1], [3.1, 0.5], [3.25, 0.25], [3.6, 0.25], [3.9, 0.6], [4.1, 0.9], [4.4, 0.9], [4.7, 0.5], [4.85, 0.25], [5.3, 0.25], [5.6, 0.6], [6, 0.6], [6.25, 0.25], [6.75, 0.25], [7, 0.6], [7.2, 0.6], [7.4, 0.25], [7.95, 0.25], [8, 0]];
const tiefe = (h) => { const i = NACHT.findIndex(([a]) => a >= h); if (i <= 0) return 0; const [a, x] = NACHT[i - 1], [b, y] = NACHT[i], q = (h - a) / (b - a); return x + (y - x) * (q * q * (3 - 2 * q)); };
const TRAUM = NACHT.flatMap(([a, x], i) => (x === 0.25 && NACHT[i + 1][1] === 0.25 ? [[a, NACHT[i + 1][0]]] : []));
const traeumt = (h) => TRAUM.some(([a, b]) => h >= a && h <= b);
// Nervenzellen im Kopf und die Stromkurve dazu
const ZELLE = [[62, 40], [84, 34], [106, 44], [52, 60], [74, 56], [96, 62], [118, 64], [60, 78], [82, 80], [104, 84]], NETZ = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 5], [4, 5], [5, 6], [2, 6], [3, 7], [4, 7], [4, 8], [5, 8], [6, 9], [8, 9], [7, 8]];
const STROM = { wach: (x) => 9 * Math.sin(x * 0.52) + 6 * Math.sin(x * 0.83 + 1) + 4 * Math.sin(x * 1.31), tief: (x) => 44 * Math.sin(x * 0.062) + 5 * Math.sin(x * 0.4), traum: (x) => 8 * Math.sin(x * 0.42) + 7 * Math.sin(x * 0.23 + 2) + 4 * Math.sin(x * 0.97) };
// Großes Bett mit Schläfer: Beine, Bauch und Arm werden je nach Bild bewegt
const BETT = `<path class="lt fett" d="M18 172V188M322 172V188"/><rect x="6" y="150" width="328" height="24" rx="7" class="fd rand"/><ellipse cx="52" cy="146" rx="46" ry="13" class="fp rand"/>`;
const schlaefer = (lauft, b, t) => `${[-1, 1].map((v) => `<g transform="translate(186 ${137 + v * 3}) rotate(${(lauft ? -17 + 15 * v * b : 0).toFixed(1)})"><rect x="0" y="-9" width="112" height="18" rx="9" class="fa rand"/><path class="fc rand" d="M108 -8C108 -22 122 -24 122 -14V8H108Z"/></g>`).join("")}<rect x="80" y="${(148 - 34 * (1 + 0.07 * Math.sin(t * 2.6))).toFixed(1)}" width="118" height="${(34 * (1 + 0.07 * Math.sin(t * 2.6))).toFixed(1)}" rx="15" class="fa rand"/><g transform="translate(104 128) rotate(${lauft ? (-34 + 24 * b).toFixed(1) : 7})"><circle cx="68" r="8" class="fc rand"/><rect x="-8" y="-8" width="72" height="16" rx="8" class="fa rand"/></g><circle cx="54" cy="114" r="29" class="fc rand"/><path class="lt dick" d="M36 110Q43 117 50 110M58 110Q65 117 72 110M47 127Q54 131 61 126"/>`;
// Zwei Freunde schieben dich ins Bett. f1 ist der Schlafdruck, f2 die innere Uhr, beide von 0 bis 1.
const freund = (k) => `<g transform="rotate(9)"><rect x="-11" y="-44" width="22" height="44" rx="11" class="f${k} rand"/><circle cy="-54" r="10" class="f${k} rand"/><path class="lt dick" d="M3 -36H24M3 -27H24"/></g>`;
const SCHUB = (zwei) => `<path class="lt dick" d="M4 188H336"/><rect x="12" y="58" width="50" height="40" rx="5" id="fe"/><g id="hi"></g><rect x="236" y="154" width="96" height="16" rx="5" class="fd rand"/><path class="lt fett" d="M242 170V186M328 140V186"/><ellipse cx="310" cy="150" rx="17" ry="7" class="fp rand"/><g id="f1">${freund("a")}</g>${zwei ? `<g id="f2">${freund("b")}</g>` : ""}<g id="du"></g>${["Schlafdruck", "Innere Uhr"].slice(0, zwei ? 2 : 1).map((n, i) => `${T(8, 17 + i * 22, n, "klein fett")}<rect x="102" y="${7 + i * 22}" width="228" height="13" rx="6" class="fd"/><rect id="b${i + 1}" x="102" y="${7 + i * 22}" height="13" rx="6" class="f${i ? "b" : "a"}"/>`).join("")}`;
const schub = (s, { f1, f2 = 0, liegt, nacht, munter }) => {
  const zwei = $(s, "#f2"), x = 122 + 88 * grad((f1 + f2) / (zwei ? 1.9 : 1)), g1 = 0.42 + 0.75 * f1, g2 = 0.42 + 0.75 * f2, da = grad(f2 * 3), m = grad((f1 + f2) / (zwei ? 1.6 : 1));
  setze($(s, "#fe"), { class: `${nacht ? "fnacht" : "fd"} rand` }); $(s, "#hi").innerHTML = nacht ? mond(37, 78, 10, "aufnacht") : sonne(37, 78, 10);
  setze($(s, "#f1"), { transform: `translate(${(x - 18 - 17 * g1 - da * 38 * g2).toFixed(1)} 187) scale(${g1.toFixed(2)})` }); setze($(s, "#b1"), { width: Math.max(13, 228 * f1).toFixed(1) });
  if (zwei) { setze(zwei, { transform: `translate(${(x - 18 - 17 * g2).toFixed(1)} 187) scale(${g2.toFixed(2)})`, opacity: da.toFixed(2) }); setze($(s, "#b2"), { width: Math.max(13, 228 * f2).toFixed(1), opacity: f2 > 0.03 ? 1 : 0 }); }
  $(s, "#du").innerHTML = liegt ? `<circle cx="308" cy="141" r="11" class="fc rand"/><path class="lt" d="M302 141Q305 144 308 141M311 141Q313 144 316 141"/><path class="fp rand" d="M240 154C244 130 288 130 298 140V154Z"/>${T(286, 124, "z", "mittel")}${T(298, 114, "z", "mittel")}` : `<g transform="translate(${x.toFixed(1)} 187)"><rect x="-12" y="-46" width="24" height="46" rx="11" class="fp rand"/><circle cy="-57" r="12" class="fc rand"/>${m < 0.5 || munter ? `<circle cx="1" cy="-59" r="2" class="fl"/><circle cx="8" cy="-59" r="2" class="fl"/>` : m < 0.85 ? `<path class="lt" d="M-2 -58H4M6 -58H11"/>` : `<path class="lt" d="M-2 -59Q1 -56 4 -59M6 -59Q8 -56 11 -59"/>`}</g>`;
};
const uhr = (h) => `${Math.floor(h) % 24}:${h % 1 ? "30" : "00"}`;
const wachDruck = (start, dauer) => 1 - (1 - start) * Math.exp(-dauer / 10);
const innere = (h) => { const q = h % 24; return q >= 19.5 ? grad((q - 19.5) / 3) : q < 5 ? 1 : grad(1 - (q - 5) / 3.5); };
// Das Geschäft: Regal, Boden, Tür mit Blick hinaus
const paket = (x, y, k, b = 30, h = 20) => `<g transform="translate(${x} ${y})"><rect x="${-b / 2}" y="${-h}" width="${b}" height="${h}" rx="3" class="f${k} rand"/>`;
const REGAL = `<path class="fd rand" d="M8 20H226V28H8ZM8 80H226V88H8ZM8 140H226V148H8Z"/><path class="lt fett" d="M11 20V188M223 20V188"/><path class="lt dick" d="M2 190H338"/>`;
const TUER = `<rect x="250" y="40" width="78" height="150" class="fp rand"/><rect id="tg" x="258" y="50" width="62" height="92"/><g id="th"></g><rect x="262" y="148" width="54" height="22" rx="4" class="fp rand"/><text id="ts" x="289" y="163" class="klein mitte fett"></text>`;
const tuer = (s, nacht, zu = nacht) => { setze($(s, "#tg"), { class: `${nacht ? "fnacht" : "fd"} rand` }); $(s, "#th").innerHTML = nacht ? mond(290, 78, 13, "aufnacht") : sonne(290, 76, 14); $(s, "#ts").textContent = zu ? "zu" : "offen"; };
const FARBE = ["c", "b", "a"];

export default {
  einstieg: "Jede Nacht liegst du stundenlang da und bekommst nichts mit. In deinem Kopf ist in dieser Zeit aber einiges los. Was genau, und wozu?",
  schaetz: { f: "Jemand wird 80 Jahre alt und schläft jede Nacht acht Stunden. Wie viele Jahre hat er am Ende verschlafen?", min: 0, max: 60, schritt: 1, r: 27, e: "Jahre", w: "Acht Stunden sind ein Drittel des Tages, und ein Drittel von 80 Jahren sind rund 27. Was in dieser Zeit im Kopf passiert, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Was passiert in der Nacht im Kopf?",
      schritte: [
        {
          h: "Einschlafen ist wie Abtauchen",
          t: ["Stell dir den Schlaf wie Tauchen vor. An der Oberfläche bist du wach. Beim Einschlafen sinkst du langsam hinunter. Knapp unter der Oberfläche reicht ein leises Geräusch, und du bist wieder oben. Das ist der <b>Leichtschlaf</b>.",
            "Je tiefer du kommst, desto weniger dringt zu dir durch. Ganz unten bist du am schwersten zu wecken. Das ist der <b>Tiefschlaf</b>. Wer dort herausgerissen wird, ist oft erst einmal benommen."],
          g(el) {
            const s = bild(el, 340, 214, "Taucher unter einem Boot mit läutendem Wecker", `<g class="zu"></g>${wasser(56, 158)}<path class="fd rand" d="M28 42H124L110 62H42Z"/><circle cx="76" cy="26" r="16" class="fp rand"/><path class="lt dick" d="M76 16V26H83M62 10L68 5M90 10L84 5"/><g id="k"></g><g id="t"></g>`);
            const z = zeile(el);
            regler(el, { name: "Tiefe", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "wach" : w < 6 ? "Leichtschlaf" : "Tiefschlaf") }, (w) => {
              setze($(s, "#t"), { transform: `translate(222 ${w ? 78 + w * 11.5 : 58})` }); $(s, "#t").innerHTML = taucher(!w);
              $(s, "#k").innerHTML = [0, 1, 2].map((i) => { const r = 48 + i * 34, p = (g) => `${(76 + r * Math.cos(g)).toFixed(1)} ${(34 + r * Math.sin(g)).toFixed(1)}`; return `<path class="lt ${["fett", "dick", ""][i]}" d="M${p(1.15)}A${r} ${r} 0 0 0 ${p(0.5)}"/>`; }).join("");
              z.innerHTML = w === 0 ? "Du bist <b>wach</b> und hörst alles." : w < 3 ? "Gerade eingeschlafen. Schon ein <b>leises Geräusch</b> holt dich zurück." : w < 6 ? "<b>Leichtschlaf:</b> Der Wecker kommt noch gut bei dir an." : w < 9 ? "Es wird stiller um dich. Dich zu wecken wird <b>schwieriger</b>." : "<b>Tiefschlaf:</b> Nur wenig dringt noch bis zu dir durch.";
            });
          },
        },
        {
          h: "Ganz unten arbeitet das Gehirn im Gleichtakt",
          t: ["Ist da unten im Kopf alles aus? Nein. Dein Gehirn besteht aus Milliarden <b>Nervenzellen</b>, die einander kleine Stromsignale schicken. Bist du wach, hat jede etwas anderes zu melden. Auf dem Messgerät sieht das nach schnellem Gezappel aus.",
            "Im Tiefschlaf melden sich viele Zellen gemeinsam, und dann sind sie gemeinsam kurz still. So geht es immer wieder. Darum zeigt das Messgerät jetzt große, langsame Wellen. Das Gehirn arbeitet also weiter, nur in einem anderen Takt."],
          g(el) {
            let f = "tief", zeit = 0;
            const s = bild(el, 340, 184, "Kopf mit blinkenden Nervenzellen, daneben die Stromkurve auf Papier", `<path class="fd rand" d="M84 10C126 8 146 40 142 76C140 98 126 108 124 124V156H66V138H48C36 138 34 130 36 118L22 106C20 100 30 94 30 84C28 40 48 12 84 10Z"/><path class="fp rand" d="M84 20C118 18 134 40 132 64C132 86 118 98 96 96C78 100 44 96 40 72C36 44 56 20 84 20Z"/><path class="lt" d="${NETZ.map(([i, k]) => `M${ZELLE[i]}L${ZELLE[k]}`).join("")}"/><g id="n" class="voll"></g>
              <path class="lt dick" d="M118 22C136 6 152 8 160 30"/><circle cx="118" cy="22" r="5" class="fa rand voll"/><rect x="158" y="18" width="178" height="124" rx="4" class="fp rand"/><path id="w" class="la dick"/>${T(84, 176, "Nervenzellen", "klein mitte")}${T(247, 164, "Messgerät", "klein mitte")}`);
            const z = zeile(el);
            const mal = (t) => {
              zeit = t; setze($(s, "#w"), { d: kurve((x) => 80 - STROM[f](x + t * 40), 162, 332, 150) });
              $(s, "#n").innerHTML = ZELLE.map(([x, y], i) => { const da = f === "tief" ? Math.sin((332 + t * 40) * 0.062) > 0 : Math.sin(t * 7 * (1 + i * 0.13) + i * 2.4) > 0.1; return `<circle cx="${x}" cy="${y}" r="${da ? 7.5 : 5}" class="${da ? "fc" : "fd"} rand"/>`; }).join("");
            };
            lauf(el, mal);
            wahl(el, ["Wach", "Tiefschlaf"], (i) => { f = i ? "tief" : "wach"; mal(zeit); z.innerHTML = i ? "Viele Zellen blinken <b>gemeinsam</b>: große, langsame Wellen." : "Jede Zelle blinkt für sich: <b>schnelles, kleines</b> Gezappel."; }, 1);
            zeile(el, "Schematisch, zehn Zellen stehen für sehr viele.");
          },
        },
        {
          h: "Dann steigst du auf und träumst",
          t: ["Nach dem Tiefschlaf tauchst du wieder hinauf, aber meist nicht ganz. Jetzt wird es seltsam: Dein Gehirn ist fast so munter wie am Tag, und trotzdem schläfst du. Hinter den geschlossenen Lidern huschen die Augen hin und her.",
            "In dieser Zeit sind die Träume am lebhaftesten. Darum heißt sie <b>Traumschlaf</b>. Fachleute sagen REM-Schlaf, das ist die englische Abkürzung für schnelle Augenbewegungen. Auch sonst kann man träumen, nur meist blasser."],
          g(el) {
            let traum = 1, zeit = 0;
            const s = bild(el, 340, 214, "Schlafendes Gesicht, darunter die Stromkurve", `<g id="tr"><circle cx="226" cy="66" r="5" class="fp rand"/><circle cx="240" cy="50" r="8" class="fp rand"/><path class="fp rand" d="M262 62C244 60 244 36 262 34C264 12 296 8 306 22C328 16 342 44 322 54C316 68 284 74 262 62Z"/><path class="fa rand" d="M292 20l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z"/></g>
              <path class="fd rand" d="M28 130Q28 92 60 92H212Q244 92 244 130Z"/><ellipse cx="136" cy="74" rx="82" ry="64" class="fc rand"/><path class="lt fett" d="M128 88Q136 96 146 88M116 112Q136 120 156 112"/><g id="au"></g><path class="lt dick" d="M78 66Q101 86 124 66M148 66Q171 86 194 66M82 71L77 77M101 77V84M120 71L125 77M152 71L147 77M171 77V84M190 71L195 77"/>
              <rect x="6" y="150" width="328" height="60" rx="4" class="fp rand"/><path id="w" class="la dick"/>`);
            const z = zeile(el);
            const mal = (t) => {
              zeit = t; const x = traum ? 10 * Math.sin(t * 7) : 0;
              $(s, "#au").innerHTML = [101, 171].map((m) => `<path class="lt" opacity=".5" d="M${(m + x - 11).toFixed(1)} 71a11 11 0 0 1 22 0"/>`).join("");
              setze($(s, "#w"), { d: kurve((q) => 180 - (traum ? 0.9 : 0.5) * STROM[traum ? "traum" : "tief"](q + t * 40), 10, 330, 220) });
            };
            lauf(el, mal);
            wahl(el, ["Tiefschlaf", "Traumschlaf"], (i) => { traum = i; an($(s, "#tr"), i); mal(zeit); z.innerHTML = i ? "Die Augen <b>huschen</b>, die Kurve zappelt fast wie im Wachsein." : "Die Augen sind ruhig, die Wellen <b>groß und langsam</b>."; }, 1);
            zeile(el, "Der Tauchvergleich hinkt hier: Traumschlaf ist nicht bloß seichter Schlaf, sondern eine eigene Art zu schlafen.");
          },
        },
        {
          h: "Die Muskeln sind im Traum abgeschaltet",
          t: ["Im Traum rennst du vielleicht vor einem Hund davon. Warum läufst du dann nicht wirklich los? Weil das Gehirn im Traumschlaf die meisten Muskeln abschaltet. Der Befehl zum Laufen kommt bei den Beinen gar nicht an.",
            "Ein paar Dinge laufen weiter: Du atmest, dein Herz schlägt, die Augen bewegen sich. Manchmal zuckt auch ein Finger. Ist der Traumschlaf vorbei, kannst du dich wieder umdrehen."],
          g(el) {
            let los = 0, zeit = 0;
            const s = bild(el, 340, 194, "Schlafender Mensch im Bett, darüber der Traum vom Laufen", `${BETT}<circle cx="98" cy="84" r="5" class="fp rand"/><circle cx="116" cy="70" r="8" class="fp rand"/><path class="fp rand" d="M150 68C132 64 136 40 154 40C158 14 194 8 206 22C226 4 264 14 262 36C286 38 284 68 262 68C254 82 170 84 150 68Z"/><g id="m"></g><g id="p"></g>`);
            const z = zeile(el);
            const mal = (t) => {
              zeit = t; const b = Math.sin(t * 9 + 0.9);
              $(s, "#m").innerHTML = `<g transform="translate(${(206 + 14 * Math.sin(t * 0.9)).toFixed(1)} 44)"><circle cy="-14" r="6" class="fl"/><path class="lt fett" d="M0 -8V7M0 7L${b * 11} 24M0 7L${-b * 11} 24M0 -4L${-b * 11} 5M0 -4L${b * 11} 5"/></g>`;
              $(s, "#p").innerHTML = schlaefer(los, b, t);
            };
            lauf(el, mal);
            wahl(el, ["Abgeschaltet", "Eingeschaltet"], (i) => { los = i; mal(zeit); z.innerHTML = i ? "Ohne Abschalten könntest du im Bett <b>mitlaufen</b>." : "Der Traum rennt, der Körper <b>liegt still</b>. Du siehst nur noch den Atem."; });
            zeile(el, "Die Knöpfe schalten die Muskeln. Schematisch.");
          },
        },
        {
          h: "Das Ganze mehrmals pro Nacht",
          t: ["Hinunter, hinauf, träumen: So eine Runde dauert etwa eineinhalb bis zwei Stunden. Dann beginnt sie von vorne. In acht Stunden gehen sich also vier bis fünf Runden aus.",
            "Die Runden sind nicht alle gleich. Am Anfang der Nacht tauchst du besonders tief. Gegen Morgen bleibst du weiter oben, dafür werden die Traumzeiten länger. Deshalb wachst du in der Früh leicht mitten aus einem Traum auf."],
          g(el) {
            const X = (h) => 16 + h * 38.5, Y = (d) => 46 + d * 122, f = (x) => Y(tiefe((x - 16) / 38.5));
            const s = bild(el, 340, 214, "Tauchgang durch eine ganze Nacht mit fünf Runden", `<g class="zu"></g>${wasser(46, 146)}<path class="lt" d="${kurve(f, 16, 324, 260)}"/>${TRAUM.map(([a, b]) => `<path class="lc sehrfett" d="M${X(a)} ${Y(0.25)}H${X(b)}"/>`).join("")}<path id="w" class="lt dick"/>${[0, 2, 4, 6, 8].map((h) => T(h ? (h === 8 ? 334 : X(h)) : 6, 208, h ? `${h} h` : "0", `klein ${h === 8 ? "ende" : h ? "mitte" : ""}`)).join("")}<g id="t"></g>`);
            const z = zeile(el);
            regler(el, { name: "Seit dem Einschlafen", min: 0, max: 8, schritt: 0.1, wert: 1, text: (h) => `${zahl(h, 1)} h` }, (h) => {
              const d = tiefe(h); setze($(s, "#w"), { d: h ? kurve(f, 16, X(h), Math.max(4, Math.round(h * 32))) : "" });
              setze($(s, "#t"), { transform: `translate(${Math.min(300, Math.max(26, X(h)))} ${Y(d)}) scale(.55)` }); $(s, "#t").innerHTML = taucher(h === 0 || h === 8);
              z.innerHTML = h === 0 ? "Licht aus, du tauchst ab." : h === 8 ? "<b>Aufgewacht</b>, nach fünf Runden." : traeumt(h) ? `<b>Traumschlaf</b>, zum ${["ersten", "zweiten", "dritten", "vierten", "fünften"][TRAUM.findIndex(([a, b]) => h >= a && h <= b)]} Mal in dieser Nacht.` : d > 0.85 ? "<b>Tiefschlaf</b>, ganz unten." : "Leichtschlaf, zwischen oben und unten.";
            });
            zeile(el, "Die dicken Striche sind Traumschlaf. Schau, wie sie länger werden. Beispielnacht, jede ist ein wenig anders.");
          },
        },
      ],
      merk: "In der Nacht tauchst du mehrmals ab und wieder auf. Im Tiefschlaf arbeiten die Nervenzellen im Gleichtakt, im Traumschlaf ist das Gehirn fast munter und der Körper stillgelegt.",
      frage: { f: "Dein Wecker läutet früher als sonst, um halb sechs, und reißt dich aus einem wilden Traum. Warum passt das gut ins Bild?", a: ["Gegen Morgen gibt es mehr Traumschlaf", "Gegen Morgen gibt es mehr Tiefschlaf", "Träume laufen die ganze Nacht durch"], r: 0, w: "Der Tiefschlaf kommt vor allem am Anfang der Nacht. Gegen Morgen werden die Traumzeiten länger, da erwischt dich der Wecker leicht mittendrin." },
    },
    {
      titel: "Was macht uns müde?",
      schritte: [
        {
          h: "Je länger wach, desto stärker der Schub",
          t: ["Stell dir zwei Freunde vor, die dich ins Bett schieben wollen. Der erste heißt <b>Schlafdruck</b>. In der Früh ist er klein und schwach. Mit jeder Stunde, die du wach bist, wächst er.",
            "Kleiner wird er nur durch Schlaf. Über Nacht schrumpft er, und am nächsten Morgen fängt alles von vorne an. War die Nacht zu kurz, ist er nicht ganz geschrumpft. Darum bist du dann oft schon zu Mittag müde."],
          g(el) {
            const s = bild(el, 340, 196, "Ein Freund schiebt dich zum Bett und wird dabei immer größer", SCHUB(false));
            const z = zeile(el);
            regler(el, { name: "Uhrzeit", min: 7, max: 31, schritt: 0.5, wert: 15, text: uhr }, (h) => {
              const nacht = h > 23, f1 = nacht ? wachDruck(0.1, 16) * Math.exp(-(h - 23) / 3.7) : wachDruck(0.1, h - 7);
              schub(s, { f1, liegt: nacht && h < 31, nacht: h > 20 && h < 30 });
              z.innerHTML = h === 31 ? "Ausgeschlafen. Der Freund ist wieder <b>klein</b>." : nacht ? "Du schläfst, und der Freund <b>schrumpft</b>." : h < 10 ? "Seit sieben Uhr wach: Der Freund ist noch <b>klein</b>." : h < 20 ? `Seit ${zahl(Math.floor(h - 7))} Stunden wach: Er ist schon <b>größer</b>.` : `Seit ${zahl(Math.floor(h - 7))} Stunden wach: Er schiebt <b>kräftig</b>.`;
            });
            zeile(el, "Schieb den Regler durch Tag und Nacht. Schematisch, aufstehen um 7, schlafen um 23 Uhr.");
          },
        },
        {
          h: "Der zweite Freund schaut auf die Uhr",
          t: ["Hast du schon einmal eine Nacht durchgemacht? Um vier Uhr früh fallen dir die Augen zu, am Vormittag bist du wieder munterer. Dabei bist du da noch länger wach. Der Schlafdruck allein erklärt das nicht.",
            "Es schiebt noch ein zweiter Freund. Er kommt am Abend und geht in der Früh, auch wenn du nicht geschlafen hast. Das ist deine <b>innere Uhr</b>. Sie sitzt im Gehirn und läuft im Takt von Tag und Nacht."],
          g(el) {
            const s = bild(el, 340, 196, "Zwei Freunde schieben, während du eine Nacht durchmachst", SCHUB(true));
            const z = zeile(el);
            regler(el, { name: "Durchgemacht bis", min: 18, max: 35, schritt: 0.5, wert: 28, text: uhr }, (h) => {
              const f2 = innere(h); schub(s, { f1: wachDruck(0.1, h - 7), f2, nacht: h > 20 && h < 30 });
              z.innerHTML = h < 20 ? "Am Abend schiebt erst der <b>Schlafdruck</b>." : h < 23 ? "Die innere Uhr meldet sich: Der <b>zweite Freund kommt</b>." : h < 29.5 ? "Beide schieben. Wach bleiben ist jetzt <b>am schwersten</b>." : h < 32.5 ? "Es wird Morgen, der zweite Freund <b>geht wieder</b>." : "Der Schlafdruck ist größer als in der Nacht, aber er <b>schiebt allein</b>.";
            });
            zeile(el, "Schematisch. Du bleibst hier die ganze Nacht auf.");
          },
        },
        {
          h: "Richtig müde wirst du, wenn beide schieben",
          t: ["An einem normalen Nachmittag ist der Schlafdruck schon recht groß, aber die innere Uhr schiebt noch nicht. Am Abend kommt sie dazu. Erst wenn beide schieben, fällt das Einschlafen leicht.",
            "Das erklärt auch, warum ein langes Schläfchen am Nachmittag stören kann. Es macht den ersten Freund klein. Bis zum Abend wächst er nicht mehr ganz nach. Dann schiebt er zu schwach, und du liegst länger wach."],
          g(el) {
            let nick = 0, h = 23;
            const s = bild(el, 340, 196, "Zwei Freunde schieben dich am Abend ins Bett", SCHUB(true));
            const z = zeile(el);
            const mal = () => {
              const d15 = wachDruck(0.1, 8), d17 = d15 * Math.exp(-1), schlaeft = nick && h >= 15 && h < 17;
              const f1 = !nick || h < 15 ? wachDruck(0.1, h - 7) : schlaeft ? d15 * Math.exp(-(h - 15) / 2) : wachDruck(d17, h - 17), f2 = innere(h), bett = !nick && h >= 22.5;
              schub(s, { f1, f2, liegt: schlaeft || bett, nacht: h > 20, munter: nick && h >= 17 });
              z.innerHTML = schlaeft ? "Schläfchen: Der Schlafdruck <b>schrumpft</b>." : h < 15 ? "Nur der Schlafdruck schiebt, und er wächst." : h < 20 ? (nick ? "Der Schlafdruck muss <b>erst wieder wachsen</b>." : "Der Schlafdruck ist groß, aber er schiebt <b>allein</b>.") : bett ? "Beide schieben fest: Du <b>schläfst ein</b>." : h < 22.5 ? "Die innere Uhr <b>kommt dazu</b>." : "Der Schlafdruck ist zu klein. Du bist <b>noch munter</b>.";
            };
            regler(el, { name: "Uhrzeit", min: 7, max: 23, schritt: 0.5, wert: 23, text: uhr }, (w) => { h = w; mal(); });
            wahl(el, ["Ohne Schläfchen", "Mit Schläfchen"], (i) => { nick = i; mal(); });
            zeile(el, "Schematisch. Das Schläfchen dauert hier von 15 bis 17 Uhr.");
          },
        },
        {
          h: "Licht stellt die innere Uhr",
          t: ["Woher weiß die innere Uhr, wie spät es ist? Vor allem vom Licht. Deine Augen melden dem Gehirn, ob es hell ist. Am Abend schickt es dann einen Botenstoff durch den Körper: <b>Melatonin</b>. Er sagt: Es ist Nacht.",
            "Helles Licht am späten Abend stört das. Das Gehirn bekommt gemeldet, es sei noch Tag, und gibt weniger Melatonin ab. Der zweite Freund schiebt dann schwächer oder kommt später. Du wirst also oft erst später müde."],
          g(el) {
            const s = bild(el, 340, 200, "Lampe leuchtet ins Auge, der Kopf gibt Melatonin ab, rechts der zweite Freund", `<g class="zu"></g><path class="lt dick" d="M4 190H336"/><circle id="s1" cx="48" cy="64" r="58" class="fc"/><path class="lt dick" d="M48 190V74"/><path class="fl" d="M30 184H66V190H30Z"/><path id="ls" class="rand" d="M34 36H62L76 74H20Z"/><path id="st" class="lc fett punktiert dick" d="M84 70H118"/>
              <path class="fd rand" d="M172 24C214 22 234 54 230 90C228 112 214 122 212 138V190H154V152H136C124 152 122 144 124 132L110 120C108 114 118 108 118 98C116 54 136 26 172 24Z"/><path class="fp rand" d="M126 84Q138 74 150 84Q138 94 126 84Z"/><circle cx="135" cy="84" r="4" class="fl"/><circle cx="184" cy="62" r="11" class="fb rand"/><g id="m"></g><g id="f">${freund("b")}</g>${T(238, 20, "Melatonin", "klein")}`);
            const z = zeile(el);
            regler(el, { name: "Licht um 22 Uhr", min: 0, max: 10, wert: 2, text: (w) => (w === 0 ? "finster" : w < 4 ? "gedimmt" : w < 8 ? "hell" : "sehr hell") }, (w) => {
              setze($(s, "#s1"), { opacity: (w * 0.055).toFixed(2) }); setze($(s, "#ls"), { class: `${w ? "fc" : "fd"} rand` }); an($(s, "#st"), w > 3);
              const n = Math.round(9 - w * 0.7), r = [[204, 74], [222, 62], [240, 84], [256, 64], [272, 88], [250, 44], [286, 62], [226, 40], [274, 36]];
              $(s, "#m").innerHTML = r.slice(0, n).map(([x, y]) => `<path class="fb rand" d="M${x} ${y - 9}Q${x + 8} ${y + 2} ${x} ${y + 6}Q${x - 8} ${y + 2} ${x} ${y - 9}Z"/>`).join("");
              setze($(s, "#f"), { transform: `translate(278 189) scale(${(1.25 - w * 0.075).toFixed(2)})` });
              z.innerHTML = w < 4 ? "Wenig Licht, viel Melatonin: Der zweite Freund ist <b>kräftig</b>." : w < 8 ? "Mehr Licht, weniger Melatonin: Er wird <b>schwächer</b>." : "Sehr hell: Kaum Nachtsignal, der zweite Freund bleibt <b>klein</b>.";
            });
            zeile(el, "Die Tropfen stehen für Melatonin. Schematisch, die Mengen sind nicht echt.");
          },
        },
        {
          h: "Kaffee versteckt die Müdigkeit nur",
          t: ["Im wachen Gehirn sammelt sich nach und nach ein Stoff an, das <b>Adenosin</b>. Er setzt sich auf passende Plätze an den Nervenzellen und bremst sie. Viele Fachleute sehen darin einen wichtigen Teil des Schlafdrucks.",
            "Das Koffein im Kaffee passt auf dieselben Plätze, bremst dort aber nicht. Es sitzt nur im Weg. Du spürst den Schlafdruck also weniger, er ist aber noch da und wächst weiter. Lässt das Koffein nach, kommt die Müdigkeit zurück."],
          g(el) {
            let std = 14, kaffee = 0, zeit = 0;
            const r = wuerfel(31), Q = [7, 3, 11, 0, 14, 9, 5, 16, 2, 12, 6, 10, 1, 17, 8, 4, 15], P = Q.map((_, i) => [28 + (Q[i] % 6) * 55 + r() * 14, 20 + Math.floor(Q[i] / 6) * 33 + r() * 10, r() * 6.3]), D = [34, 88, 142, 196, 250, 304];
            const s = bild(el, 340, 200, "Oberfläche einer Nervenzelle mit sechs Plätzen, darüber schwebendes Adenosin", `<g class="zu"></g><path id="c" class="rand" d="M-6 132${D.map((x) => `H${x - 15}V146Q${x - 15} 158 ${x} 158T${x + 15} 146V132`).join("")}H346V206H-6Z"/><g id="f" class="voll"></g><g id="d"></g><text id="t" x="170" y="186" class="mitte fett"></text>`);
            const z = zeile(el);
            const ado = (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" class="fa rand"/>`, kof = (x, y) => `<path class="fl" d="M${x - 12} ${y - 7}L${x} ${y - 13}L${x + 12} ${y - 7}V${y + 7}L${x} ${y + 13}L${x - 12} ${y + 7}Z"/>`;
            const mal = (t) => {
              zeit = t; const n = Math.round(1 + std), frei = Math.min(6, Math.round(n / 2.7)), dock = kaffee ? Math.min(1, frei) : frei, brems = dock > 3;
              $(s, "#d").innerHTML = D.map((x, i) => { const o = [2, 4, 1, 5, 0, 3].indexOf(i); return o < dock ? ado(x, 144) : kaffee ? kof(x, 144) : ""; }).join("");
              $(s, "#f").innerHTML = P.slice(0, n - dock).map(([x, y, p]) => ado(x + 7 * Math.sin(t * 0.8 + p), y + 6 * Math.cos(t * 0.9 + p))).join("");
              setze($(s, "#c"), { class: `${brems ? "fd" : "fc"} rand` }); $(s, "#t").textContent = brems ? "Nervenzelle gebremst" : "Nervenzelle munter"; setze($(s, "#t"), { class: `mitte fett ${brems ? "" : "aufc"}` });
              return dock;
            };
            const sag = () => { const d = mal(zeit); z.innerHTML = kaffee ? (std > 8 ? "Koffein <b>besetzt die Plätze</b>. Das viele Adenosin darüber ist noch da." : "Koffein besetzt die Plätze. Viel Adenosin gibt es noch nicht.") : d > 3 ? "Die meisten Plätze sind besetzt: Du wirst <b>müde</b>." : "Erst wenige Plätze sind besetzt: Du bist <b>munter</b>."; };
            lauf(el, mal);
            regler(el, { name: "Wach seit", min: 0, max: 16, wert: 14, text: (w) => `${w} ${w === 1 ? "Stunde" : "Stunden"}` }, (w) => { std = w; sag(); });
            wahl(el, ["Ohne Kaffee", "Mit Kaffee"], (i) => { kaffee = i; sag(); });
            zeile(el, "Rund ist Adenosin, sechseckig ist Koffein. Schematisch. Wie genau Adenosin den Schlafdruck steuert, wird noch erforscht.");
          },
        },
      ],
      merk: "Zwei Dinge machen müde: Der Schlafdruck wächst, solange du wach bist, und die innere Uhr meldet sich am Abend. Kaffee nimmt den Schlafdruck nicht weg, er versteckt ihn nur.",
      frage: { f: "Du bist seit 16 Stunden wach und trinkst Kaffee. Eine Stunde später fühlst du dich munter. Was ist mit dem Schlafdruck?", a: ["Er ist durch den Kaffee gesunken", "Er ist noch da und wächst weiter", "Er bleibt stehen, bis du schläfst"], r: 1, w: "Koffein sitzt nur im Weg, damit du den Schlafdruck weniger spürst. Kleiner wird er erst, wenn du schläfst." },
    },
    {
      titel: "Wozu ist Schlaf gut?",
      schritte: [
        {
          h: "Nach Ladenschluss wird eingeräumt",
          t: ["Stell dir dein Gehirn als Geschäft vor. Untertags ist offen: Ständig kommen neue Pakete herein, nämlich alles, was du siehst, hörst und lernst. Zum Einräumen bleibt kaum Zeit, also stapelt sich vieles am Boden.",
            "In der Nacht ist zugesperrt. Du bekommst von außen fast nichts mehr mit. Aus Teil 1 weißt du aber, dass das Gehirn dabei weiterarbeitet. Jetzt ist endlich Ruhe zum Einräumen und Reparieren."],
          g(el) {
            const s = bild(el, 340, 200, "Geschäft mit Regal und Tür, am Boden Pakete", `${REGAL}${TUER}<g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Uhrzeit", min: 8, max: 31, wert: 18, text: uhr }, (h) => {
              const nacht = h >= 23, n = Math.min(8, Math.floor((h - 8) / 2) + 1), oben = nacht ? h - 23 : 0;
              tuer(s, nacht && h < 30, nacht);
              $(s, "#p").innerHTML = Array.from({ length: n }, (_, i) => { const j = i - oben, x = i < oben ? 42 + (i % 4) * 50 : j < 5 ? 38 + j * 40 : 58 + (j - 5) * 40, y = i < oben ? 79 + Math.floor(i / 4) * 60 : j < 5 ? 189 : 168.5; return `${paket(x, y, FARBE[i % 3])}<path class="lt" d="M0 -20V0"/></g>`; }).join("");
              z.innerHTML = h === 31 ? "Sieben Uhr früh: Alles ist <b>eingeräumt</b>, der Boden ist frei." : nacht ? "Zugesperrt. Jetzt kommt ein Paket nach dem anderen <b>ins Regal</b>." : h < 13 ? "Offen. Die ersten Pakete kommen herein." : "Offen. Am Boden <b>stapelt sich</b> immer mehr.";
            });
            zeile(el, "Nur ein Vergleich. In Wirklichkeit merkt sich das Gehirn auch untertags schon etwas dauerhaft.");
          },
        },
        {
          h: "Im Schlaf wird Gelerntes fest",
          t: ["Was heißt Einräumen im Gehirn? Zwischen den Nervenzellen gibt es Verbindungen. Beim Lernen entstehen neue, sie sind aber noch wackelig. Im Schlaf spielt das Gehirn Gelerntes vermutlich noch einmal ab und macht die Verbindungen fester.",
            "Dass Schlaf beim Merken hilft, zeigen viele Versuche. Wer nach dem Lernen schläft, weiß später meist mehr als jemand, der gleich lang wach bleibt. Im Geschäft heißt das: Was am Boden liegt, geht leichter verloren."],
          g(el) {
            const W = ["casa", "gatto", "sole", "pane", "mare", "luna"], weg = [[], [3], [1, 3, 4]];
            const s = bild(el, 340, 200, "Regal mit sechs gelernten Wörtern als Pakete", `${REGAL}${TUER}<g id="p"></g>`);
            const z = zeile(el);
            wahl(el, ["Vorher", "Schlaf", "Wach"], (k) => {
              tuer(s, k === 0, k !== 2);
              $(s, "#p").innerHTML = W.map((w, i) => { const regal = k === 1 && !weg[1].includes(i), fehlt = weg[k].includes(i), x = 50 + (i % 3) * 67, y = regal ? 79 + Math.floor(i / 3) * 60 : i < 3 ? 189 : 168.5; return fehlt ? "" : `${paket(x, y, FARBE[i % 3], 56)}${T(0, -6, w, `klein mitte fett auf${FARBE[i % 3]}`)}</g>`; }).join("");
              z.innerHTML = ["Sechs italienische Wörter gelernt. Noch liegen alle <b>am Boden</b>.", "Nach dem Schlafen: <b>fünf von sechs</b> stehen fest im Regal.", "Ohne Schlaf: Nur <b>drei von sechs</b> sind noch da, und sie liegen herum."][k];
            });
            zeile(el, "Erfundenes Beispiel. Wie groß der Unterschied ist, hängt davon ab, was man lernt.");
          },
        },
        {
          h: "Auch der Körper nützt die Pause",
          t: ["In der Nacht wird nicht nur eingeräumt, sondern auch ausgebessert. Vor allem im Tiefschlaf gibt der Körper schubweise <b>Wachstumshormon</b> ab. Kinder brauchen diesen Botenstoff zum Wachsen. Erwachsenen hilft er, Muskeln und Knochen zu erhalten.",
            "Auch die Abwehr gegen Krankheiten braucht Schlaf, damit sie gut arbeitet. Von all dem merkst du nichts. Es ist wie mit Handwerkern im Geschäft, die längst fertig sind, wenn in der Früh aufgesperrt wird."],
          g(el) {
            const X = (h) => 16 + h * 38.5, f = (x) => 170 + 36 * tiefe((x - 16) / 38.5); let tief = 0;
            const s = bild(el, 340, 214, "Schlafender Mensch im Bett, darunter der Verlauf der Nacht", `<g transform="translate(0 -66)">${BETT}<g id="p"></g></g><g id="t"></g><rect x="6" y="164" width="328" height="48" class="fb" opacity=".25"/><path class="lt dick" d="${kurve(f, 16, 324, 260)}"/><circle id="d" r="8" class="fa rand voll"/>${T(10, 156, "wach", "klein")}<text x="330" y="156" id="u" class="klein ende fett"></text>`);
            $$(s, ".lt.fett").slice(0, 1).forEach((e) => setze(e, { d: "M18 172V180M322 172V180" }));
            const z = zeile(el);
            const mal = (t) => {
              $(s, "#p").innerHTML = schlaefer(0, 0, t);
              $(s, "#t").innerHTML = tief ? Array.from({ length: 7 }, (_, i) => { const q = (i / 7 + t * 0.12) % 1, x = 92 + q * 200, y = 62 - 22 * Math.sin(q * Math.PI); return `<path class="fc rand" d="M${x.toFixed(1)} ${(y - 10).toFixed(1)}q9 11 0 15q-9 -4 0 -15Z"/>`; }).join("") : "";
            };
            lauf(el, mal);
            regler(el, { name: "Seit dem Einschlafen", min: 0, max: 8, schritt: 0.1, wert: 1, text: (h) => `${zahl(h, 1)} h` }, (h) => {
              const d = tiefe(h); tief = d > 0.85; setze($(s, "#d"), { cx: X(h), cy: f(X(h)) }); $(s, "#u").textContent = tief ? "Tiefschlaf" : ""; if (matchMedia("(prefers-reduced-motion: reduce)").matches) mal(0);
              z.innerHTML = tief ? "<b>Tiefschlaf:</b> Jetzt kommt ein Schub Wachstumshormon." : h > 4.5 ? "Gegen Morgen gibt es kaum noch Tiefschlaf und <b>wenig Nachschub</b>." : "Gerade kein Tiefschlaf: <b>Pause</b>.";
            });
            zeile(el, "Die Tropfen stehen für das Hormon. Stark vereinfacht, kleine Mengen gibt es auch sonst.");
          },
        },
        {
          h: "Zu wenig Schlaf macht unaufmerksam",
          t: ["Was passiert, wenn das Geschäft fast nie zusperrt? In einem Versuch in Köln schliefen Menschen vier Nächte lang nur je fünf Stunden. Danach waren sie etwa so unaufmerksam wie mit 0,6 Promille Alkohol im Blut.",
            "Dazu kommt: Wer länger zu wenig schläft, unterschätzt oft, wie sehr er nachlässt. Das eigene Gefühl kann da also täuschen. Als Richtwert für Erwachsene gelten meist sieben bis neun Stunden. Wie viel jemand wirklich braucht, ist aber verschieden."],
          g(el) {
            const s = bild(el, 340, 172, "Auto bremst vor einem Ball auf der Straße", `<g class="zu"></g><rect x="-6" y="92" width="352" height="34" class="fl"/><path class="lp dick" d="M6 109H40M70 109H104M134 109H168M198 109H232M262 109H296M326 109H350"/><circle id="ba" cx="236" cy="88" r="12" class="fc rand"/><path class="lt" d="M226 82Q236 90 246 82"/><g id="a"><path class="fb rand" d="M-84 84V66Q-84 60 -76 58L-62 42H-28L-14 58L-4 62Q0 64 0 70V84Z"/><path class="fp rand" d="M-70 58L-58 46H-46V58ZM-41 46H-30L-20 58H-41Z"/><circle cx="-64" cy="86" r="10" class="fl"/><circle cx="-64" cy="86" r="4" class="fp"/><circle cx="-20" cy="86" r="10" class="fl"/><circle cx="-20" cy="86" r="4" class="fp"/></g>
              <rect id="r" x="92" y="136" height="14" class="fa rand"/><rect id="b" y="136" height="14" class="fd rand"/><text id="rt" y="166" class="klein mitte"></text><text id="bt" y="166" class="klein mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Kurze Nächte", min: 0, max: 4, wert: 1 }, (n) => {
              const r = 52 + n * 14, x = 92 + r + 62; setze($(s, "#r"), { width: r }); setze($(s, "#b"), { x: 92 + r, width: 62 });
              setze($(s, "#rt"), { x: 92 + r / 2 }); setze($(s, "#bt"), { x: 92 + r + 31 }); $(s, "#rt").textContent = "reagieren"; $(s, "#bt").textContent = "bremsen";
              const auf = x > 224; setze($(s, "#a"), { transform: `translate(${x} 0)` }); setze($(s, "#ba"), { cx: auf ? x + 12 : 236 }); setze($(s, "#ba").nextElementSibling, { transform: `translate(${auf ? x + 12 - 236 : 0} 0)` });
              z.innerHTML = n === 0 ? "Ausgeschlafen: Du bremst <b>rechtzeitig</b>." : auf ? `Nach ${n} kurzen Nächten reagierst du später. Der Ball ist <b>getroffen</b>.` : `Nach ${n === 1 ? "einer kurzen Nacht" : `${n} kurzen Nächten`} reagierst du etwas später. Es geht sich <b>gerade noch</b> aus.`;
            });
            zeile(el, "Schematisch, die Längen sind erfunden. Der Bremsweg bleibt gleich, nur die Reaktion dauert länger.");
          },
        },
        {
          h: "Der eigentliche Grund ist noch offen",
          t: ["Dass wir Schlaf brauchen, ist sicher. Auch im Tierreich wird fast überall geschlafen. Dabei ist das gefährlich, denn wer schläft, sieht den Feind nicht kommen. Wozu der Aufwand, wenn er nichts brächte?",
            "Welcher Nutzen der wichtigste ist, weiß man trotzdem nicht genau. Vielleicht sind es mehrere zugleich. Gestritten wird zum Beispiel darüber, ob das Gehirn im Schlaf Abfall ausspült. Versuche an Mäusen kamen zu gegensätzlichen Ergebnissen."],
          g(el) {
            const K = [["Merken", 1, "Gut belegt: Schlaf <b>hilft beim Merken</b>."], ["Aufpassen", 1, "Gut belegt: Ohne Schlaf lässt die <b>Aufmerksamkeit</b> nach."], ["Körper", 1, "Gut belegt: Im Tiefschlaf gibt der Körper viel <b>Wachstumshormon</b> ab."], ["Abfall", 0, "Umstritten: Spült das Gehirn im Schlaf <b>Abfall</b> aus?"], ["Hauptgrund", 0, "Offen: Warum müssen wir <b>überhaupt</b> schlafen?"]];
            const s = bild(el, 340, 200, "Regal mit fünf Paketen zum Öffnen", `<path class="fd rand" d="M8 84H332V92H8ZM8 176H332V184H8Z"/><path class="lt fett" d="M11 4V198M329 4V198"/>${K.map(([n], i) => { const x = i < 3 ? 66 + i * 104 : 118 + (i - 3) * 104, y = i < 3 ? 83 : 175; return `<g class="k"><rect x="${x - 48}" y="${y - 76}" width="96" height="76" fill="none" pointer-events="all"/><g class="i"></g><rect x="${x - 44}" y="${y - 42}" width="88" height="42" rx="4" class="kb rand"/>${T(x, y - 16, n, "mitte fett kt")}<path class="lt dick deckel" d=""/></g>`; }).join("")}`);
            const z = zeile(el), auf = new Set([0]);
            const mal = () => $$(s, ".k").forEach((g, i) => {
              const x = i < 3 ? 66 + i * 104 : 118 + (i - 3) * 104, y = i < 3 ? 83 : 175, o = auf.has(i), k = K[i][1] ? "b" : "c";
              setze($(g, ".kb"), { class: `kb rand ${o ? `f${k}` : "fd"}` }); setze($(g, ".kt"), { class: `mitte fett kt ${o ? `auf${k}` : ""}` });
              setze($(g, ".deckel"), { d: o ? `M${x - 44} ${y - 42}L${x - 56} ${y - 58}M${x + 44} ${y - 42}L${x + 56} ${y - 58}` : `M${x - 44} ${y - 34}H${x + 44}` });
              $(g, ".i").innerHTML = o ? (K[i][1] ? `<path class="lt sehrfett" d="M${x - 12} ${y - 60}L${x - 3} ${y - 51}L${x + 14} ${y - 70}"/>` : T(x, y - 50, "?", "riesig mitte").replace("riesig", "gross")) : "";
            });
            tippbar(s, ".k", (i) => { auf.add(i); mal(); z.innerHTML = K[i][2]; }); mal(); z.innerHTML = `${K[0][2]} Tipp auf die anderen Pakete.`;
            zeile(el, "Haken: gut belegt. Fragezeichen: noch offen.");
          },
        },
      ],
      paare: [["Tiefschlaf", "Ganz unten, am schwersten zu wecken"], ["Traumschlaf", "Die Augen huschen, die Muskeln sind aus"], ["Schlafdruck", "Wächst, je länger du wach bist"], ["Innere Uhr", "Richtet sich nach Tag und Nacht"]],
      merk: "Im Schlaf festigt das Gehirn Gelerntes, und der Körper bessert sich aus. Fehlt Schlaf, wirst du unaufmerksam und merkst es oft kaum. Welcher Nutzen der wichtigste ist, ist noch offen.",
      frage: { f: "Mia und Tom lernen am Abend dieselben Vokabeln. Mia schläft danach, Tom bleibt die ganze Nacht auf. Wer weiß am nächsten Tag wohl mehr?", a: ["Tom, denn er hatte länger Zeit dafür", "Beide gleich, sie lernten ja dasselbe", "Mia, denn im Schlaf wird es gefestigt"], r: 2, w: "Gelernt haben beide dasselbe. Bei Mia konnte das Gehirn es in der Nacht festigen. Tom ist außerdem unaufmerksam, das macht auch das Erinnern schwerer." },
    },
  ],
  quellen: [
    ["MSD Manual: Überblick über den Schlaf", "https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-,-r%C3%BCckenmarks-und-nervenfunktion/schlafst%C3%B6rungen/%C3%BCberblick-%C3%BCber-den-schlaf"],
    ["AOK: Schlafphasen", "https://www.aok.de/pk/magazin/wohlbefinden/schlaf/schlafphasen-verstehen-so-laeuft-ein-schlafzyklus-ab/"],
    ["Reichert, Deboer, Landolt 2022: Adenosin, Koffein und Schlaf", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9541543"],
    ["Wikipedia (englisch): Sleep (Merken, Hormon, Licht, Empfehlung)", "https://en.wikipedia.org/wiki/Sleep"],
    ["Spektrum: Was bei Schlafmangel im Gehirn passiert", "https://www.spektrum.de/news/was-bei-schlafmangel-im-gehirn-passiert/1560834"],
    ["British Psychological Society: Streit um die Reinigung des Gehirns", "https://bps.org.uk/research-digest/new-sleep-study-ignites-brain-cleaning-controversy"],
    ["Verschlafene Jahre und Runden pro Nacht: eigene Rechnung", ""],
  ],
};
