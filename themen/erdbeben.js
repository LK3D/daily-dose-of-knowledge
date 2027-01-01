import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, pfeil, ruhig, zahl, T } from "../grafik.js";

const VP = 6, VS = 3.5; // Kilometer pro Sekunde in der Erdkruste
// Umriss Österreichs in Länge und Breite, grob
const AT = [[9.53, 47.27], [9.6, 47.06], [10.1, 46.85], [10.47, 46.87], [11, 46.77], [11.16, 46.96], [11.6, 47], [12.15, 47.05], [12.2, 46.88], [12.4, 46.7], [12.75, 46.64], [13.7, 46.52], [14.55, 46.4], [14.9, 46.61], [15.65, 46.7], [16.02, 46.67], [16.1, 46.87], [16.5, 47], [16.45, 47.4], [16.7, 47.55], [16.42, 47.67], [16.75, 47.69], [17.09, 47.72], [17.16, 48], [16.95, 48.25], [16.9, 48.7], [16.4, 48.74], [15.75, 48.86], [15, 49], [14.7, 48.6], [14.05, 48.6], [13.83, 48.76], [13.5, 48.58], [13.4, 48.36], [12.78, 48.12], [12.95, 47.75], [13.05, 47.5], [12.75, 47.67], [12.2, 47.6], [11.4, 47.45], [10.9, 47.5], [10.45, 47.56], [10.2, 47.3], [9.97, 47.53], [9.75, 47.58]];
const ort = ([l, b]) => [15 + (l - 9.5) * 40.5, 16 + (49.02 - b) * 60];

export const karte = {
  id: "erdbeben", kat: "weltall", titel: "Warum bebt die Erde?", kurz: "Erdbeben",
  deckel: `<path class="fb rand" d="M14 128H92L78 148L96 164L84 186H14Z"/><path class="fc rand" d="M108 106H186V186H100L112 158L94 142Z"/><g transform="translate(62 128) rotate(-7)"><rect x="-32" y="-52" width="56" height="52" class="fp rand"/><path class="fa rand" d="M-42 -52L-4 -88L34 -52Z"/><rect x="-12" y="-30" width="18" height="30" class="fl"/></g><path class="la fett" d="M120 78q10 -12 0 -26M136 88q18 -24 0 -48M152 98q26 -36 0 -70"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const haus = (id, x = 0, y = 0) => `<g transform="translate(${x} ${y})"><g id="${id}"><rect x="-17" y="-26" width="34" height="26" class="fp rand"/><path class="fa rand" d="M-23 -26L0 -46L23 -26Z"/><rect x="-5" y="-15" width="10" height="15" class="fl"/></g></g>`;
const herd = (x, y) => `<path class="fc rand" transform="translate(${x} ${y})" d="M0 -14L4 -5L14 -4L7 3L9 13L0 8L-9 13L-7 3L-14 -4L-4 -5Z"/>`;
const mensch = (x, y, f) => `<g class="m"><g transform="translate(${x} ${y}) scale(1.3)"><path class="${f} rand" d="M-9 12V0Q-9 -6 0 -6T9 0V12Z"/><circle cy="-13" r="7" class="${f} rand voll"/></g></g>`;
// Aufzeichnung eines Messgeräts: bis p ruhig, bis q kleine Zacken, danach große, die abklingen
const zacken = (x0, x1, y, p, q, a1, a2) => { let d = `M${x0} ${y}`; for (let x = x0; x <= x1; x += 1.5) { const a = x < p ? 0 : x < q ? a1 : a1 + (a2 - a1) * Math.exp(-(x - q) / 55); d += `L${x.toFixed(1)} ${(y - a * Math.sin(x * 0.95) * (0.7 + 0.3 * Math.sin(x * 0.31))).toFixed(1)}`; } return d; };
// Zwei Platten von oben, eine Straße quer über die Grenze. d = wie weit geschoben wurde, r = wie weit der Rand schon nachgerutscht ist
function platten(el, titel) {
  const s = bild(el, 340, 190, titel, `<g class="zu"></g><g id="g"><g id="o"><rect x="-60" y="4" width="460" height="86" class="fb"/></g><g id="u"><rect x="-60" y="90" width="460" height="86" class="fc"/></g>
    <path id="s" class="lt" style="stroke-width:17;stroke-linecap:butt"/><path id="m" class="lp dick"/><path class="lt dick" d="M-60 90H400"/>${pfeil(196, 24, 252, 24, "lt sehrfett", 13)}${pfeil(94, 156, 38, 156, "lt sehrfett", 13)}<circle id="r1" cx="145" cy="90" class="lp fett"/><circle id="r2" cx="145" cy="90" class="lp dick"/></g>
    <rect x="276" y="0" width="70" height="190" class="fgp"/><rect x="300" y="8" width="24" height="152" class="fp rand"/><rect id="f" x="300" width="24" class="fa rand"/>${T(336, 180, "Spannung", "klein ende")}`);
  return { s, mal(d, r) {
    const v = d - r, x = (y, oben) => 145 + (oben ? 1 : -1) * (d / 2 - (v / 2) * Math.exp(-Math.abs(y - 90) / 26)), teil = (a, b, oben) => Array.from({ length: 15 }, (_, i) => { const y = a + ((b - a) * i) / 14; return `${i ? "L" : "M"}${x(y, oben).toFixed(1)} ${y.toFixed(1)}`; }).join(""), D = teil(4, 90, true) + teil(90, 176, false);
    setze($(s, "#s"), { d: D }); setze($(s, "#m"), { d: D });
    const h = Math.max(1, (v / 44) * 152); setze($(s, "#f"), { y: 160 - h, height: h });
  } };
}

export default {
  einstieg: "Der Boden liegt ganz ruhig da, und plötzlich ruckt er. Warum gerade dann? Die Antwort steckt in deinen Fingern: Schnipp einmal.",
  schaetz: { f: "Wie viele Erdbeben spüren Menschen in Österreich im Schnitt pro Jahr?", min: 0, max: 300, schritt: 5, r: 70, e: "Beben", w: "Laut GeoSphere Austria sind es rund 70. Bei den meisten klirrt oder rüttelt es nur kurz. Warum es auch bei uns bebt, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Warum ruckt der Boden?",
      schritte: [
        {
          h: "Ein Erdbeben ist wie Fingerschnippen",
          t: ["Press Daumen und Mittelfinger fest zusammen und schieb den Mittelfinger langsam zur Seite. Zuerst passiert nichts. Die Finger kleben aneinander, obwohl du schon schiebst.",
            "Schiebst du fester, rutscht der Finger auf einmal weg: schnipp. Es war also kein sanftes Gleiten, sondern Warten und dann ein Ruck. Genau so macht es der Boden. Statt Fingern reiben dort riesige Stücke aus Gestein aneinander."],
          g(el) {
            const s = bild(el, 340, 184, "Ein Finger drückt auf einen Daumen und wird zur Seite geschoben", `<g class="zu"></g><path class="lt" style="stroke-width:44" d="M380 156L196 138"/><path class="lp" style="stroke-width:38" d="M380 156L196 138"/><path id="a" class="lt" style="stroke-width:40"/><path id="b" class="lp" style="stroke-width:34"/><g id="p"></g><g id="k"><path class="la fett" d="M44 110L22 96M40 140L12 142M56 166L38 182"/>${T(252, 96, "Schnipp", "gross mitte")}</g>${T(278, 151, "Daumen", "klein mitte")}<text id="n" y="56" class="klein hof">Mittelfinger</text>`);
            const z = zeile(el);
            regler(el, { name: "Zur Seite schieben", min: 0, max: 100, wert: 45, text: (w) => (w < 10 ? "gar nicht" : w < 45 ? "leicht" : w < 75 ? "fest" : "sehr fest") }, (w) => {
              const weg = w >= 75, b = 212 - w * 0.95, x = weg ? b - 36 : 212, y = weg ? 140 : 97, d = `M${b} -30C${b} 30 ${x + (weg ? 6 : 0)} 50 ${x} ${y}`;
              setze($(s, "#a"), { d }); setze($(s, "#b"), { d }); setze($(s, "#k"), { opacity: weg ? 1 : 0 }); setze($(s, "#n"), { x: b + 32 + (weg ? 0 : w * 0.95) });
              $(s, "#p").innerHTML = w < 10 ? "" : pfeil(b + 34 + w * 0.5, 18, b + 30, 18, "la fett", 11);
              z.innerHTML = weg ? "Jetzt reicht der Halt nicht mehr: <b>Ruck.</b>" : w < 10 ? "Die Finger sind zusammengepresst. Schieb am Regler." : "Du schiebst, der Finger <b>verbiegt</b> sich, aber die Spitze <b>klebt fest</b>.";
            });
          },
        },
        {
          h: "Der Boden besteht aus Stücken, die wandern",
          t: ["Die äußerste Schicht der Erde ist hart, aber nicht aus einem Stück. Sie ist zerbrochen wie eine Eierschale. Die Stücke heißen <b>Platten</b>. Auf ihnen liegen ganze Länder und Meere.",
            "Tief darunter ist das Gestein so heiß, dass es ganz zäh fließt. Die Platten sind Teil dieser Bewegung und wandern mit, aber nur wenige Zentimeter im Jahr. Davon merkst du nichts, weil alles rund um dich mitfährt: Haus, Baum und Straße."],
          g(el) {
            const s = bild(el, 340, 190, "Eine Platte mit einem Haus darauf wandert langsam nach rechts", `<g class="zu"></g><rect x="-4" y="146" width="348" height="48" class="fa"/><g id="h" class="lp dick">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${-40 + i * 64} 168q12 -10 24 0t24 0"/>`).join("")}</g><g id="p"><path class="fb rand" d="M-400 106H270L262 120L272 134L264 148H-400Z"/>${haus("x", 62, 106)}</g>
              <path class="lt dick punktiert" d="M62 20V146"/>${T(62, 14, "Start", "klein mitte hof")}<g id="au"><path class="fc rand" d="M70 46V36Q71 31 78 30L92 18Q95 15 100 15H128Q134 15 138 19L150 29L170 32Q176 34 176 40V46Z"/><circle cx="92" cy="46" r="8" class="fl"/><circle cx="154" cy="46" r="8" class="fl"/></g>${T(188, 42, "4 Meter lang", "klein")}${T(330, 182, "zähes, heißes Gestein", "klein ende aufa")}`);
            const z = zeile(el);
            regler(el, { name: "So lange warten", min: 0, max: 80, wert: 20, text: (w) => `${w} Jahre` }, (w) => { setze($(s, "#p"), { transform: `translate(${w * 1.475} 0)` }); setze($(s, "#h"), { transform: `translate(${w * 0.4} 0)` }); z.innerHTML = w === 0 ? "Das Haus steht am Start. Lass die Zeit laufen." : w < 80 ? `Nach ${w} Jahren ist die Platte samt Haus <b>${zahl(w * 0.05, w % 20 ? 2 : 0)} Meter</b> weiter.` : "Ein ganzes Menschenleben, und die Platte ist <b>eine Autolänge</b> weiter."; });
            zeile(el, "Rechenbeispiel mit fünf Zentimetern im Jahr. Manche Platten sind schneller, viele langsamer.");
          },
        },
        {
          h: "Am Rand bleiben sie hängen",
          t: ["Wo zwei Platten aneinander vorbeimüssen, ist der Rand rau und fest zusammengepresst. Dort geht es ihnen wie deinen Fingern: Sie kleben fest. Die Platten dahinter schieben aber weiter, Jahr für Jahr.",
            "Irgendwo muss die Bewegung hin. Also verbiegt sich das Gestein am Rand ein kleines Stück, wie ein Lineal, das du biegst. In ihm steckt jetzt Kraft, die zurück will. Sie heißt <b>Spannung</b>. An der Oberfläche merkt man davon nichts."],
          g(el) {
            const p = platten(el, "Blick von oben auf zwei Platten, eine Straße über die Grenze verbiegt sich"), z = zeile(el);
            regler(el, { name: "Es vergehen", min: 0, max: 34, wert: 14, text: (w) => `${w * 5} Jahre` }, (w) => { p.mal(w, 0); z.innerHTML = w === 0 ? "Blick von oben: zwei Platten, darüber eine gerade Straße." : w < 20 ? "Außen wandern die Platten, am Rand hängen sie fest. Die Straße <b>verbiegt</b> sich." : "Immer mehr <b>Spannung</b>. Der Rand hält noch."; });
            zeile(el, "Stark übertrieben gezeichnet, die Jahre sind nur ein Beispiel.");
          },
        },
        {
          h: "Dann reißt es, und das ist das Beben",
          t: ["Irgendwann ist die Spannung stärker als der Halt. Der Rand reißt los, und beide Seiten springen in Sekunden dorthin, wo sie längst sein sollten. Schnipp. Dieser Ruck ist das Erdbeben.",
            "Die Ursache ist also das langsame Schieben, das Beben ist die Folge. Danach ist die Spannung weitgehend weg, doch geschoben wird weiter. Alles beginnt von vorne. Wann genau es das nächste Mal reißt, kann bis heute niemand vorhersagen."],
          g(el) {
            const p = platten(el, "Zwei Platten von oben, die Straße verbiegt sich und reißt"), { s } = p, z = zeile(el);
            let d = 21, r = 0, halt = 35, beben = -9, jetzt = 0;
            lauf(el, (t) => { jetzt = t; const q = t - beben, an = q < 1.6; setze($(s, "#g"), { transform: an ? `translate(${(Math.sin(q * 55) * 5 * (1 - q / 1.6)).toFixed(1)} ${(Math.cos(q * 43) * 2 * (1 - q / 1.6)).toFixed(1)})` : "" }); [0, 0.25].forEach((v, i) => setze($(s, `#r${i + 1}`), { r: Math.max(0, (q - v) * 110).toFixed(1), opacity: an && q > v ? (1 - q / 1.6).toFixed(2) : 0 })); });
            p.mal(d, r); z.innerHTML = "Die Straße ist schon <b>verbogen</b>, der Rand hält noch.";
            knopf(el, "Weiterschieben", () => {
              if (d > 90) { d = 0; r = 0; }
              d += 7;
              if (d - r >= halt) { r = d; beben = jetzt; halt = [28, 42, 35][Math.floor(d / 7) % 3]; z.innerHTML = "<b>Es bebt.</b> Die Straße ist zerrissen, die Spannung ist weg."; }
              else z.innerHTML = d - r < 15 ? "Ruhe. Aber es baut sich neue <b>Spannung</b> auf." : "Die Straße verbiegt sich, der Rand <b>hält noch</b>.";
              p.mal(d, r);
            });
            zeile(el, "Drück öfter. Es braucht nicht immer gleich viele Schübe. Vereinfachtes Modell.");
          },
        },
        {
          h: "Auch Österreich wird geschoben",
          t: ["Wir wohnen auf der Eurasischen Platte. Von Süden drückt eine kleinere dagegen, die Adriatische. Dieser Druck hat die Alpen aufgefaltet, und er hält bis heute an.",
            "Der Boden unter uns hat davon viele alte Risse. Auch an ihnen kleben die Seiten fest, bis es ruckt. Darum bebt es nicht nur genau am Plattenrand, sondern auch mitten in Österreich. Meistens schwach, selten stark."],
          g(el) {
            const O = [[[10.67, 47.36], "Namlos in Tirol", "Hier bebte es 1930 so stark wie selten im Land."], [[13.85, 46.66], "Villach", "1690, das stärkste Beben, das man aus Österreich kennt."], [[16.14, 47.7], "Seebenstein", "1972 bebte es hier in Niederösterreich stark."], [[16.07, 48.25], "Ried am Riederberg", "1590, ein sehr starkes Beben westlich von Wien."]];
            const s = bild(el, 340, 214, "Karte von Österreich, von Süden drückt eine Platte", `<path class="fb rand" d="M${AT.map((p) => ort(p).map((v) => v.toFixed(1)).join(" ")).join("L")}Z"/>${T(92, 40, "Eurasische Platte", "klein mitte")}<g id="p"></g>${T(170, 208, "Adriatische Platte", "klein mitte")}<circle id="w" class="la dick"/>
              ${O.map(([p]) => { const [x, y] = ort(p); return `<g class="o"><circle cx="${x}" cy="${y}" r="17" class="fd" opacity="0"/><circle cx="${x}" cy="${y}" r="9" class="fp rand voll"/></g>`; }).join("")}`);
            const z = zeile(el); let an = 1;
            const nimm = (i) => { an = i; $$(s, ".o").forEach((g, j) => setze(g.lastElementChild, { class: `${i === j ? "fa" : "fp"} rand voll` })); z.innerHTML = `<b>${O[i][1]}:</b> ${O[i][2]}`; };
            lauf(el, (t) => { const q = ruhig() ? 0.5 : (t * 0.7) % 1, [x, y] = ort(O[an][0]), d = ruhig() ? 0 : 5 - ((t * 7) % 10); setze($(s, "#w"), { cx: x, cy: y, r: 10 + q * 16, opacity: (1 - q).toFixed(2) });
              $(s, "#p").innerHTML = [70, 110, 230, 270].map((X) => pfeil(X, 206 + d * 0.6, X, 180 + d * 0.6, "la fett", 11)).join(""); });
            tippbar(s, ".o", nimm); nimm(1);
            zeile(el, "Tipp auf die Punkte: vier der stärksten bekannten Beben. Grobe Karte.");
          },
        },
      ],
      merk: "Platten schieben langsam, bleiben am Rand aber hängen. Dort verbiegt sich das Gestein, bis es plötzlich losreißt. Dieser Ruck ist das Erdbeben.",
      frage: { f: "An manchen Rändern gleiten zwei Platten ganz ohne Hängenbleiben aneinander vorbei. Was erwartest du dort?", a: ["Starke Beben, weil sich dort viel bewegt", "Kaum starke Beben, weil sich nichts staut", "Ein Beben, das Tag und Nacht andauert"], r: 1, w: "Nicht die Bewegung allein macht das Beben, sondern das Festkleben davor. Wo nichts klebt, baut sich kaum Spannung auf. Solche Stellen gibt es wirklich." },
    },
    {
      titel: "Wie kommt das Beben zu dir?",
      schritte: [
        {
          h: "Ein Schubs läuft durch die Schlange",
          t: ["In Teil 1 ist das Gestein tief unten gerissen. Warum wackelt dann dein Wohnzimmer, viele Kilometer weiter? Stell dir eine dichte Warteschlange vor. Hinten schubst jemand.",
            "Jeder stößt den Nächsten an, und der Schubs läuft bis ganz nach vorne. Die Leute bleiben dabei, wo sie sind. Nur der Schubs reist. So etwas heißt <b>Welle</b>. Auch im Boden stößt ein Stück Gestein das nächste an."],
          g(el) {
            const s = bild(el, 340, 116, "Zehn Menschen in einer Warteschlange", `<g class="zu"></g><rect x="-4" y="86" width="348" height="34" class="fd"/>${Array.from({ length: 10 }, (_, i) => `<path class="lt dick" d="M${24 + i * 32} 92V102"/>${mensch(24 + i * 32, 70, i === 9 ? "fb" : "fp")}`).join("")}${T(312, 24, "du", "mitte fett")}`);
            const z = zeile(el), alle = $$(s, ".m");
            let start = -99, jetzt = 0;
            const mal = (p) => alle.forEach((m, i) => { const q = 15 * Math.exp(-((i - p) ** 2) / 0.9); setze(m, { transform: `translate(${q.toFixed(1)} 0) rotate(${(q * 0.5).toFixed(1)} ${24 + i * 32} 86)` }); });
            lauf(el, (t) => { jetzt = t; const p = (t - start) * 4.5 - 1; mal(p); if (start > 0 && p > 11.5) { start = -99; z.innerHTML = "Der Schubs ist bei dir angekommen. <b>Alle stehen wieder auf ihrem Strich.</b>"; } });
            z.innerHTML = "Alle warten ruhig, ganz vorne stehst du.";
            knopf(el, "Hinten schubsen", () => { start = Math.max(0.001, jetzt); z.innerHTML = "Der Schubs <b>läuft nach vorne</b>. Jeder wankt nur kurz."; if (ruhig()) mal(5); });
          },
        },
        {
          h: "Die Wellen laufen in alle Richtungen",
          t: ["Die Stelle in der Tiefe, wo es reißt, heißt <b>Herd</b>. Von dort stößt das Gestein seine Nachbarn an, nach oben, nach unten und zur Seite. Die Wellen breiten sich aus wie eine Kugel, die immer größer wird.",
            "Je größer die Kugel, desto mehr verteilt sich die Kraft. Darum wackelt es in der Nähe stark und weit weg kaum noch. Und ein Haus nach dem anderen ist dran, nicht alle zugleich."],
          g(el) {
            const X = [90, 190, 296], D = X.map((x) => Math.hypot(x - 90, 72)), A = [9, 4.5, 2];
            const s = bild(el, 340, 200, "Der Boden im Schnitt, vom Herd laufen Wellen zu drei Häusern", `<g class="zu"></g><clipPath id="erdbeben-kugel"><rect x="-4" y="78" width="348" height="130"/></clipPath><rect x="-4" y="78" width="348" height="130" class="fd rand"/><g clip-path="url(#erdbeben-kugel)">${[0, 1, 2].map((i) => `<circle id="r${i}" cx="90" cy="150" class="la fett"/>`).join("")}</g>${herd(90, 150)}${T(90, 184, "Herd", "klein mitte hof fett")}${X.map((x, i) => haus(`h${i}`, x, 78)).join("")}`);
            const z = zeile(el); let wer = -1;
            lauf(el, (t) => X.forEach((_, i) => setze($(s, `#h${i}`), { transform: `rotate(${i === wer ? ((ruhig() ? 0.8 : Math.sin(t * 24)) * A[i]).toFixed(1) : 0})` })));
            regler(el, { name: "Zeit", min: 0, max: 42, wert: 12, text: () => "" }, (w) => {
              const r = w * 6.3; [0, 1, 2].forEach((i) => setze($(s, `#r${i}`), { r: Math.max(0, r - i * 11), opacity: r > i * 11 ? 1 - i * 0.3 : 0 }));
              wer = D.findIndex((d) => r >= d && r < d + 26); X.forEach((_, i) => setze($(s, `#h${i}`), { transform: `rotate(${i === wer ? A[i] * 0.8 : 0})` }));
              z.innerHTML = w === 0 ? "Tief unten reißt es. Oben ist noch alles ruhig." : wer === 0 ? "Das Haus über dem Herd ist zuerst dran. Es wackelt <b>stark</b>." : wer === 1 ? "Weiter weg kommt die Welle <b>später</b> und <b>schwächer</b> an." : wer === 2 ? "Ganz weit weg ist es nur noch ein <b>leichtes Zittern</b>." : r > 250 ? "Die Welle ist durch, alle Häuser stehen wieder ruhig." : "Die Welle ist noch unterwegs.";
            });
            zeile(el, "Schematischer Schnitt durch den Boden. Das Wackeln ist übertrieben.");
          },
        },
        {
          h: "Man kann schubsen oder rütteln",
          t: ["Zurück zur Schlange. Du kannst die Leute nach vorne schubsen. Oder ihr haltet euch aneinander fest, und einer wackelt hin und her, quer zur Schlange. Auch das läuft weiter.",
            "Im Gestein passiert beides. Die Schubs-Welle drückt den Boden zusammen und zieht ihn auseinander. Sie heißt <b>P-Welle</b>. Die Rüttel-Welle bewegt ihn quer dazu. Sie heißt <b>S-Welle</b>. Beide starten im selben Moment am Herd."],
          g(el) {
            const s = bild(el, 340, 168, "Ein Gitter aus Gestein, durch das eine Welle läuft", `<g class="zu"></g><rect x="-10" y="0" width="360" height="136" class="fd"/><path id="n" class="lt"/><circle id="c" r="8" class="fa rand voll"/>${T(6, 160, "Die Welle läuft", "klein fett")}${pfeil(124, 156, 210, 156, "lt dick", 9)}`);
            const z = zeile(el); let quer = 0, zeit = 0;
            const mal = (t) => {
              zeit = t; const w = (x) => Math.sin(x / 26 - t * 2.4), px = (x) => (quer ? x : x + 9 * w(x)), py = (x, y) => (quer ? y + 17 * w(x) : y); let d = "";
              for (let x = -20; x <= 360; x += 15) d += `M${px(x).toFixed(1)} ${py(x, 24).toFixed(1)}V${py(x, 112).toFixed(1)}`;
              for (let y = 24; y <= 112; y += 22) for (let x = -20; x <= 360; x += 5) d += `${x === -20 ? "M" : "L"}${px(x).toFixed(1)} ${py(x, y).toFixed(1)}`;
              setze($(s, "#n"), { d }); setze($(s, "#c"), { cx: px(175).toFixed(1), cy: py(175, 68).toFixed(1) });
            };
            lauf(el, mal);
            wahl(el, ["P: schubsen", "S: rütteln"], (i) => { quer = i; mal(zeit); z.innerHTML = i ? "Schau auf den dicken Punkt: Er geht <b>auf und ab</b>, quer zur Welle." : "Schau auf den dicken Punkt: Er geht <b>vor und zurück</b>, mit der Welle."; });
            zeile(el, "Stark verlangsamt. Der Punkt bleibt am Ort, nur die Welle reist.");
          },
        },
        {
          h: "Zuerst ein Zittern, dann das Rütteln",
          t: ["Beide Wellen starten gemeinsam, sind aber nicht gleich schnell. Die P-Welle schafft in unserem Boden rund 6 Kilometer pro Sekunde, die S-Welle nur etwa 3,5. Also ist P immer zuerst da.",
            "Die P-Welle spürt man oft nur als kurzes Zittern oder gar nicht. Die S-Welle kommt danach und rüttelt meist viel stärker. Genau so beschreiben es viele, die ein Beben erlebt haben: erst klirren die Gläser, dann schwankt alles."],
          g(el) {
            const s = bild(el, 340, 184, "Zwei Wellen laufen vom Herd zu einem Haus in 100 Kilometern Entfernung", `<g class="zu"></g><clipPath id="erdbeben-rennen"><rect x="-4" y="78" width="348" height="110"/></clipPath><rect x="-4" y="78" width="348" height="110" class="fd rand"/><g clip-path="url(#erdbeben-rennen)"><circle id="p" cx="26" cy="112" class="lb sehrfett"/><circle id="s" cx="26" cy="112" class="la sehrfett"/></g><text id="pt" y="170" class="mittel fett ende hof">P</text><text id="st" y="170" class="mittel fett ende hof">S</text>${herd(26, 112)}${T(26, 148, "Herd", "klein mitte hof fett")}${haus("h", 290, 78)}${T(290, 20, "100 km weg", "klein mitte")}`);
            const z = zeile(el); let an = 0;
            lauf(el, (t) => setze($(s, "#h"), { transform: `rotate(${((ruhig() ? 0.8 : Math.sin(t * (an > 3 ? 20 : 45))) * an).toFixed(1)})` }));
            regler(el, { name: "Seit dem Ruck", min: 0, max: 36, wert: 14, text: (w) => `${w} Sekunden` }, (w) => {
              [["p", VP], ["s", VS]].forEach(([k, v]) => { const r = w * v * 2.64, x = 26 + Math.sqrt(Math.max(0, r * r - 54 * 54)) - 6; setze($(s, `#${k}`), { r }); setze($(s, `#${k}t`), { x, opacity: x > 74 && x < 336 ? 1 : 0 }); });
              an = w < 17 ? 0 : w < 29 ? 1.2 : 8;
              z.innerHTML = w === 0 ? "Am Herd reißt es. Beide Wellen starten." : w < 17 ? "P ist schon voraus. Im Haus ist es noch <b>ruhig</b>." : w < 29 ? "P ist da, ein kurzes <b>Zittern</b>. S ist noch unterwegs." : "Jetzt ist auch S da: Das Haus <b>rüttelt</b> kräftig.";
            });
          },
        },
        {
          h: "Die Pause verrät, wie weit es war",
          t: ["Mit jedem Kilometer wird der Vorsprung der P-Welle größer. Ist das Beben nah, folgen Zittern und Rütteln fast direkt aufeinander. Ist es weit weg, liegt eine längere Pause dazwischen.",
            "Das lässt sich ausrechnen: Jede Sekunde Pause bedeutet rund 8 Kilometer Abstand. Messgeräte nutzen genau das. Mehrere Geräte an verschiedenen Orten zusammen verraten dann, wo der Herd liegt."],
          g(el) {
            const s = bild(el, 340, 210, "Haus und Herd, darunter die Aufzeichnung mit der Pause zwischen P und S", `<rect x="0" y="62" width="340" height="34" class="fd rand"/>${haus("h", 40, 62)}<path id="l" class="lt dick"/><g id="e">${herd(0, 78)}</g><text id="k" y="52" class="klein mitte fett"></text><rect x="2" y="108" width="336" height="80" class="fp rand"/><path id="z" class="lt dick"/><path class="lb fett" d="M60 112V184"/><path id="q" class="la fett"/>${T(60, 205, "P", "mitte fett")}<text id="t" y="205" class="mitte fett">S</text>`);
            const z = zeile(el);
            regler(el, { name: "Pause zwischen P und S", min: 2, max: 25, wert: 12, text: (w) => `${w} Sekunden` }, (w) => {
              const km = w * 8, x = 60 + w * 9, hx = 74 + km * 1.22;
              setze($(s, "#z"), { d: zacken(6, 334, 148, 60, x, 7, 32) }); setze($(s, "#q"), { d: `M${x} 112V184` }); setze($(s, "#t"), { x });
              setze($(s, "#e"), { transform: `translate(${hx} 0)` }); setze($(s, "#l"), { d: `M46 78H${hx - 16}` }); setze($(s, "#k"), { x: Math.max(100, hx) }); $(s, "#k").textContent = `${km} km`;
              z.innerHTML = `${w} Sekunden mal 8: Das Beben war rund <b>${km} Kilometer</b> weg.`;
            });
            zeile(el, "Oben Haus und Herd, unten schreibt ein Messgerät im Haus mit. Gerundet.");
          },
        },
      ],
      merk: "Vom Herd laufen zwei Wellen durchs Gestein. Zuerst kommt die schnelle P-Welle und zittert, dann die S-Welle und rüttelt. Je länger die Pause, desto weiter weg war es.",
      frage: { f: "Du spürst ein Zittern, und kaum eine Sekunde später rüttelt es. Was sagt dir das?", a: ["Der Herd war ganz in der Nähe", "Der Herd war sehr weit entfernt", "Das sagt nichts über den Abstand"], r: 0, w: "Die schnelle P-Welle hatte kaum Zeit, einen Vorsprung herauszuholen. Eine Sekunde Pause heißt: Der Herd war nur rund 8 Kilometer weg." },
    },
    {
      titel: "Wie misst man die Stärke?",
      schritte: [
        {
          h: "Ein Gewicht, das nicht mitwackelt",
          t: ["In Teil 2 kamen die Wellen bei dir an. Jetzt willst du messen, wie stark der Boden wackelt. Das Problem: Alles wackelt mit, auch dein Maßstab. Du brauchst also etwas, das ruhig bleibt.",
            "Häng ein schweres Gewicht an einen Faden. Ruckt der Boden hin und her, kommt das Gewicht kaum nach. Es bleibt fast stehen. Gib ihm einen Stift und zieh darunter Papier durch: Er zeichnet das Wackeln als Zacken."],
          g(el) {
            const s = bild(el, 340, 216, "Ein Gewicht mit Stift hängt in einem Gestell und schreibt auf Papier", `<g class="zu"></g><g id="g"><rect x="-60" y="196" width="460" height="30" class="fb rand"/><path class="lt sehrfett" d="M76 196V16H264V196"/><rect x="104" y="96" width="132" height="92" class="fp rand"/><path id="k" class="la dick"/></g><path id="f" class="lt dick"/><path class="fl" d="M166 84H174L170 98Z"/><circle cx="170" cy="68" r="21" class="fc rand"/>${T(12, 60, "Gewicht", "klein hof")}<path class="lt" d="M60 60L144 66"/>${T(12, 142, "Papier", "klein hof")}`);
            const z = zeile(el); let A = 0, zeit = 0;
            const x = (t) => A * 3.1 * Math.sin(t * 6) * (0.75 + 0.25 * Math.sin(t * 1.9));
            const mal = (t) => { zeit = t; const v = x(t); setze($(s, "#g"), { transform: `translate(${v.toFixed(1)} 0)` }); setze($(s, "#f"), { d: `M${(170 + v).toFixed(1)} 18L170 50` }); setze($(s, "#k"), { d: Array.from({ length: 60 }, (_, i) => `${i ? "L" : "M"}${(170 - x(t - i * 0.05)).toFixed(1)} ${(97 + i * 1.5).toFixed(1)}`).join("") }); };
            lauf(el, mal);
            regler(el, { name: "Der Boden wackelt", min: 0, max: 15, wert: 7, text: (w) => (w === 0 ? "gar nicht" : w < 5 ? "wenig" : w < 11 ? "deutlich" : "stark") }, (w) => { A = w; mal(ruhig() ? 0.25 : zeit); z.innerHTML = w === 0 ? "Alles ruhig: Der Stift zieht einen <b>geraden Strich</b>." : w < 5 ? "Gestell und Papier wackeln, das Gewicht nicht. <b>Kleine Zacken.</b>" : "Gestell und Papier wackeln, das Gewicht nicht. <b>Große Zacken.</b>"; });
            zeile(el, "So arbeiteten frühe Messgeräte. Heutige machen es elektronisch.");
          },
        },
        {
          h: "Nah und schwach oder fern und stark?",
          t: ["Große Zacken allein sagen noch nicht, wie stark das Beben war. Denk an einen Lautsprecher: Daneben dröhnt er, im Nachbarzimmer hörst du ihn kaum. Die Stufe am Lautstärkeknopf ist aber dieselbe.",
            "Wie weit der Herd weg war, weiß man aus der Pause zwischen den Wellen. Also rechnen Fachleute den Abstand heraus. Übrig bleibt die Stufe am Knopf, die Stärke an der Quelle. Sie heißt <b>Magnitude</b>, und jedes Beben hat nur eine."],
          g(el) {
            const s = bild(el, 340, 204, "Ein Herd, eine Messstelle in wechselndem Abstand und ihre Aufzeichnung", `<rect x="0" y="62" width="340" height="40" class="fd rand"/><path class="la dick" d="M62 66a22 22 0 0 1 0 32M74 62a30 30 0 0 1 0 40"/>${herd(44, 82)}<g id="k"><path class="lt fett" d="M0 62V48"/><rect x="-24" y="20" width="48" height="30" rx="5" class="fp rand"/><path class="lt dick" d="M-17 35H-9L-5 27L1 43L6 31L9 35H17"/></g>${T(6, 34, "Magnitude 5", "fett")}<rect x="2" y="112" width="336" height="90" class="fp rand"/><path id="z" class="lt dick"/>`);
            const z = zeile(el);
            regler(el, { name: "Abstand der Messstelle", min: 20, max: 200, schritt: 10, wert: 40, text: (w) => `${w} km` }, (w) => {
              const a = 40 * Math.min(1, 24 / w); setze($(s, "#k"), { transform: `translate(${118 + w * 0.97} 0)` }); setze($(s, "#z"), { d: zacken(8, 332, 157, 40, 46 + w * 0.5, a * 0.2, a) });
              z.innerHTML = w < 60 ? "Nah dran: <b>große Zacken</b>. Die Magnitude ist 5." : w < 130 ? "Weiter weg: Die Zacken schrumpfen. Die Magnitude <b>bleibt 5</b>." : "Weit weg: <b>kleine Zacken</b>, dasselbe Beben, dieselbe Magnitude.";
            });
            zeile(el, "Schematisch. Bei großen Beben nimmt man heute, wie groß der Riss ist und wie weit das Gestein verrutscht.");
          },
        },
        {
          h: "Eine Stufe mehr ist ein Riesensprung",
          t: ["Drehst du den Lautsprecher eine Stufe höher, wird er ein bisschen lauter. Hier stimmt der Vergleich nicht mehr. Bei der Magnitude steckt in jeder Stufe rund 32-mal so viel Energie wie in der davor.",
            "Zwei Stufen sind also 32 mal 32, rund 1.000-mal so viel. Magnitude 6 klingt nur ein wenig stärker als Magnitude 4, ist aber etwas völlig anderes. Kleine Zahl, riesiger Unterschied."],
          g(el) {
            const s = bild(el, 340, 226, "Kästchen zeigen die Energie von Erdbeben", `<text id="t" x="170" y="16" class="mitte fett"></text><g class="duenn"><path id="k" class="fa"/></g>`);
            const z = zeile(el);
            wahl(el, ["4", "5", "6"], (i) => {
              const [n, sp] = [[1, 1], [32, 8], [1000, 40]][i], x0 = 170 - sp * 4, y0 = i < 2 ? 100 : 24;
              setze($(s, "#k"), { d: Array.from({ length: n }, (_, j) => `M${x0 + (j % sp) * 8 + 0.8} ${y0 + Math.floor(j / sp) * 8 + 0.8}h6.400v6.400h-6.400Z`).join("") }); $(s, "#t").textContent = `Magnitude ${4 + i}`;
              z.innerHTML = ["<b>Ein Kästchen</b> steht für die Energie eines Bebens mit Magnitude 4.", "Eine Stufe mehr: <b>32 Kästchen</b>.", "Noch eine Stufe: <b>rund 1.000 Kästchen</b>."][i];
            });
          },
        },
        {
          h: "Starke Beben sind bei uns selten",
          t: ["Erinnerst du dich an die Schätzfrage? Rund 70 Beben im Jahr spürt man in Österreich. Die meisten sind schwach. Alle zwei bis drei Jahre gibt es irgendwo leichte Schäden an Gebäuden, also Risse im Putz oder kaputte Kamine.",
            "Schwere Schäden kommen nur etwa einmal in hundert Jahren vor. Selten heißt aber nicht nie: Die Adriatische Platte schiebt weiter. Darum gibt es bei uns eigene Regeln, wie fest Häuser gebaut sein müssen."],
          g(el) {
            const s = bild(el, 340, 224, "Ein Haus und hundert Kästchen, eines für jedes Jahr", `<g transform="translate(170 104)"><g id="h"><g id="ka"><rect x="22" y="-88" width="14" height="30" class="fd rand"/></g><path class="fa rand" d="M-66 -52L0 -96L66 -52Z"/><rect x="-54" y="-52" width="108" height="52" class="fp rand"/><rect x="-12" y="-32" width="24" height="32" class="fl"/><rect x="-44" y="-36" width="20" height="18" class="fb rand"/><rect x="24" y="-36" width="20" height="18" class="fb rand"/><path id="r" class="lt dick"/></g><g id="st"></g></g><path class="lt dick" d="M40 104H300"/>${T(170, 124, "100 Jahre", "klein mitte")}<g class="duenn">${Array.from({ length: 100 }, (_, i) => `<rect class="j fd rand" x="${11 + (i % 20) * 16}" y="${132 + Math.floor(i / 20) * 18}" width="13" height="14"/>`).join("")}</g>`);
            const z = zeile(el); let art = 0;
            lauf(el, (t) => setze($(s, "#h"), { transform: `rotate(${((ruhig() ? 0.5 : Math.sin(t * 22)) * [0.8, 1.6, 3][art]).toFixed(2)})` }));
            wahl(el, ["gespürt", "leicht", "schwer"], (i) => {
              art = i; $$(s, ".j").forEach((r, j) => setze(r, { class: `j ${(i === 0 || (i === 1 && (j % 5 === 1 || j % 5 === 3)) || (i === 2 && j === 67)) ? "fa" : "fd"} rand` }));
              setze($(s, "#r"), { d: i === 0 ? "M0 0" : i === 1 ? "M54 -50l-8 9 5 8 -9 9" : "M54 -50l-10 10 6 8 -12 12 5 18M-54 -44l12 8 -4 10M-20 -52l6 12 -8 8 2 16" }); setze($(s, "#ka"), { transform: i === 2 ? "translate(140 -44) rotate(78)" : i === 1 ? "translate(-17 -13) rotate(-14)" : "", opacity: i === 2 ? 0 : 1 });
              $(s, "#st").innerHTML = i === 2 ? [[76, 9], [92, 7], [84, 15], [-74, 8]].map(([x, g], k) => `<rect x="${x}" y="${k === 2 ? -17 : -g}" width="${g + 4}" height="${g}" class="fd rand"/>`).join("") : "";
              z.innerHTML = ["<b>Gespürt:</b> jedes Jahr, im Schnitt rund 70-mal.", "<b>Leichte Schäden:</b> alle zwei bis drei Jahre.", "<b>Schwere Schäden:</b> etwa einmal in hundert Jahren."][i];
            });
            zeile(el, "Jedes Kästchen ist ein Jahr. Welche Jahre es trifft, ist nur ein Beispiel.");
          },
        },
        {
          h: "Wenn es ruckt: drinnen bleiben",
          t: ["Bei einem starken Beben können Teile herunterfallen, drinnen wie draußen. Darum rät die Republik auf oesterreich.gv.at: nicht hinauslaufen, sondern weg vom Fenster und an einen sicheren Platz.",
            "Das kann ein stabiler Tisch sein, ein Türstock oder eine tragende Wand im Inneren. Dort wartest du, bis es vorbei ist. Bist du schon draußen, bleib draußen und halt etwa fünf Meter Abstand zu Häusern und Stromleitungen. Nach starken Beben rechne mit Nachbeben."],
          g(el) {
            const P = [[38, "<b>Hinauslaufen: besser nicht.</b> Vom Dach und von der Wand können Teile fallen."], [108, "<b>Fenster: weg davon.</b> Das Glas kann brechen."], [196, "<b>Unter den Tisch: guter Platz</b>, wenn er stabil ist."], [290, "<b>Türstock im Inneren: guter Platz.</b> Auch neben einer tragenden Innenwand."]];
            const s = bild(el, 340, 190, "Ein Zimmer mit Haustür, Fenster, Tisch und Türstock", `<rect x="0" y="8" width="340" height="160" class="fd"/><rect x="0" y="168" width="340" height="14" class="fb rand"/>
              <g class="o"><rect x="4" y="30" width="68" height="138" fill="none" pointer-events="all"/><rect x="12" y="56" width="52" height="112" class="fp rand"/><path class="lt dick" d="M12 56L40 66V176L12 168"/><circle cx="33" cy="120" r="3" class="fl"/></g>
              <g class="o"><rect x="78" y="30" width="62" height="138" fill="none" pointer-events="all"/><rect x="82" y="44" width="52" height="56" class="fp rand"/><path class="lt dick" d="M108 44V100M82 72H134"/></g>
              <g class="o"><rect x="146" y="60" width="102" height="108" fill="none" pointer-events="all"/><rect x="150" y="102" width="94" height="10" class="fc rand"/><path class="lt sehrfett" d="M158 114V166M236 114V166"/></g>
              <g class="o"><rect x="254" y="26" width="82" height="142" fill="none" pointer-events="all"/><path class="fp rand" d="M252 8H340V168H252Z"/><rect x="262" y="46" width="56" height="122" class="fd"/><path class="fc rand" d="M256 40H324V168H312V52H268V168H256Z"/></g><g id="i"></g>`);
            const z = zeile(el);
            const nimm = (i) => { const [x, t] = P[i], u = i === 2; $(s, "#i").innerHTML = `<g transform="translate(${x} ${u ? 152 : 138}) scale(${u ? 1.15 : 1.7})"><path class="fa rand" d="M-9 ${u ? 13 : 17}V0Q-9 -6 0 -6T9 0V${u ? 13 : 17}Z"/><circle cy="-13" r="7" class="fa rand voll"/></g>`; z.innerHTML = t; };
            tippbar(s, ".o", nimm); nimm(2);
            zeile(el, "Tipp auf die Plätze im Zimmer. Nach den Regeln auf oesterreich.gv.at.");
          },
        },
      ],
      paare: [["Herd", "Die Stelle in der Tiefe, wo es reißt"], ["P-Welle", "Kommt zuerst an, oft nur als Zittern"], ["S-Welle", "Kommt später und rüttelt quer"], ["Magnitude", "Stärke an der Quelle, ein Wert pro Beben"]],
      merk: "Die Magnitude sagt, wie stark ein Beben an der Quelle war. Jede Stufe mehr bedeutet rund 32-mal so viel Energie. Wenn es ruckt: drinnen bleiben, weg vom Fenster.",
      frage: { f: "Nach einem Beben sind im Ort A Kamine gefallen, im fernen Ort B klirrten nur Gläser. Welche Magnitude gilt?", a: ["In Ort A eine höhere als in Ort B", "Der Mittelwert aus beiden Orten", "Für beide Orte genau dieselbe"], r: 2, w: "Die Magnitude gehört zum Beben, nicht zum Ort. Wie beim Lautsprecher: Die Stufe am Knopf bleibt gleich, nur kommt in der Ferne weniger an." },
    },
  ],
  quellen: [
    ["GeoSphere Austria: Earthquakes", "https://geosphere.at/en/topics/disaster-protection/earthquakes"],
    ["oesterreich.gv.at: Verhalten bei Erdbeben", "https://www.oesterreich.gv.at/de/themen/notfaelle_unfaelle_und_kriminalitaet/katastrophenfaelle/1/Seite.29500324"],
    ["USGS: Earthquake Magnitude, Energy Release, and Shaking Intensity", "https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity"],
    ["Wikipedia: Erdbeben", "https://de.wikipedia.org/wiki/Erdbeben"],
    ["Wikipedia: Seismische Welle", "https://de.wikipedia.org/wiki/Seismische_Welle"],
    ["Autolänge in 80 Jahren und 8 Kilometer je Sekunde Pause: eigene Rechnung", ""],
  ],
};
