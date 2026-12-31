import { $, $$, bild, zeile, regler, wahl, setze, tippbar, kurve, pfeil, zahl, T } from "../grafik.js";

const TIDE = 24.84, SONNE = 0.46; // Stunden zwischen zwei Mondhöchstständen; Zug der Sonne im Vergleich zum Mond
// Wasserhülle um die Erde: höher in Richtung Mond (und Sonne) und genau gegenüber.
const huelle = (x, y, r, hub, mond, sonne = 0) => Array.from({ length: 73 }, (_, i) => {
  const w = (i / 36) * Math.PI, R = r + hub * (Math.cos(2 * (w - mond)) + sonne * Math.cos(2 * w));
  return `${i ? "L" : "M"}${(x + R * Math.cos(w)).toFixed(1)} ${(y - R * Math.sin(w)).toFixed(1)}`;
}).join("") + "Z";
const erde = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" class="fd rand"/>`;
const ORTE = [
  ["Fundy", 16, "16 m", "Bay of Fundy, Kanada:</b> Ein Trichter, der das Wasser staut. Bis zu 16 Meter."],
  ["Nordsee", 4, "4 m", "Deutsche Nordseeküste:</b> Bei Ebbe spaziert man am Meeresboden. Bis zu 4 Meter."],
  ["Adria", 1, "rund 1 m", "Nördliche Adria:</b> Hier endet das Becken, darum merkt man noch etwas. Rund ein Meter."],
  ["Ostsee", 0.3, "0,3 m", "Ostsee:</b> Auch sie ist fast geschlossen. Nur 10 bis 30 Zentimeter."],
];

export const karte = {
  id: "gezeiten", kat: "weltall", titel: "Wie entstehen Ebbe und Flut?", kurz: "Gezeiten",
  deckel: `<circle cx="142" cy="50" r="34" class="fc rand"/><circle cx="131" cy="41" r="7" class="fd zart"/><circle cx="153" cy="60" r="9" class="fd zart"/><rect x="38" y="62" width="22" height="122" class="fp rand"/><path class="fa" d="M38 74h22v14H38ZM38 102h22v14H38ZM38 130h22v14H38Z"/><path class="fb rand" d="M14 186V152C64 154 84 150 110 126S150 100 186 100V186Z"/><path class="lp fett" d="M82 168q11 -9 22 0t22 0 22 0 22 0"/>`,
};

export default {
  einstieg: "An der Nordsee verschwindet das Meer zweimal am Tag und kommt wieder zurück. Am Mittelmeer merkst du davon fast nichts. Dabei steht über beiden derselbe Mond.",
  schaetz: { f: "In der Bay of Fundy in Kanada steigt und fällt das Meer so stark wie nirgends sonst. Um wie viele Meter?", min: 0, max: 40, schritt: 1, r: 16, e: "Meter", w: "Bis zu 16 Meter, so hoch wie ein Haus mit fünf Stockwerken. An der deutschen Nordseeküste sind es bis zu 4 Meter." },
  schritte: [
    {
      h: "Zwei Flutberge, vorne und hinten",
      t: ["Der Mond zieht am Meer. Auf der Seite, die ihm zugewandt ist, zieht er am stärksten. Dort wölbt sich das Wasser ein Stück zu ihm hin. Das ist der erste Flutberg.",
        "Der zweite liegt genau gegenüber. Dort ist der Mond am weitesten weg und zieht schwächer als an der Erde selbst. Das Wasser bleibt sozusagen zurück. Entscheidend ist also der Unterschied zwischen vorne und hinten."],
      g(el) {
        const s = bild(el, 340, 200, "Erde mit Wasserhülle, daneben der Mond", `<path id="w" class="fb rand"/>${erde(130, 96, 42)}<circle cx="306" cy="96" r="22" class="fc rand"/><circle cx="299" cy="89" r="5" class="fd zart"/><circle cx="313" cy="102" r="6" class="fd zart"/>${T(306, 138, "Mond", "klein mitte")}<g id="p"></g>${T(66, 186, "hinten", "klein mitte")}${T(130, 186, "Mitte", "klein mitte")}${T(194, 186, "vorne", "klein mitte")}`);
        const z = zeile(el);
        zeile(el, "Schematisch, die Flutberge sind stark übertrieben.");
        wahl(el, ["Zug des Monds", "Unterschied"], (i) => {
          setze($(s, "#w"), { d: huelle(130, 96, 60, i ? 14 : 0, 0) });
          $(s, "#p").innerHTML = i ? pfeil(84, 96, 58, 96, "la fett", 11) + pfeil(176, 96, 202, 96, "la fett", 11) + `<circle cx="130" cy="96" r="5" class="fa voll"/>` : pfeil(70, 96, 87, 96, "la fett", 9) + pfeil(110, 96, 150, 96, "la fett", 11) + pfeil(176, 96, 236, 96, "la fett", 13);
          z.innerHTML = i ? "Zieh den Zug in der Mitte ab, und übrig bleibt: <b>vorne zum Mond hin, hinten von ihm weg</b>." : "Überall zieht es in dieselbe Richtung, <b>vorne am stärksten</b>, hinten am schwächsten.";
        });
      },
    },
    {
      h: "Die Erde dreht sich darunter durch",
      t: ["Die Flutberge bleiben zum Mond hin ausgerichtet, und die Erde dreht sich unter ihnen weiter. Du drehst dich mit. So kommst du etwa zweimal am Tag durch einen Flutberg und zweimal durch ein Tal.",
        "Von einem Hochwasser zum nächsten vergehen rund 12 Stunden und 25 Minuten. Das ist mehr als ein halber Tag, weil der Mond inzwischen weitergewandert ist. Deshalb kommt die Flut jeden Tag etwa 50 Minuten später."],
      g(el) {
        const hoch = (h) => Math.cos((4 * Math.PI * h) / TIDE), X = (h) => 14 + h * 12.48;
        const s = bild(el, 340, 236, "Links die Erde von oben, rechts ein Hafen mit steigendem und sinkendem Wasser", `
          <path class="fb rand" d="${huelle(74, 80, 50, 14, 0)}"/>${erde(74, 80, 32)}<circle cx="166" cy="80" r="11" class="fc rand voll"/>${T(166, 108, "Mond", "klein mitte")}
          <g id="du"><path class="lt dick" d="M32 0H50"/><circle cx="50" r="7" class="fa rand voll"/></g>
          <path class="fd rand" d="M206 166H334V44H296V148H206Z"/><path class="ld dick" d="M284 44V146"/><path id="w" class="fb"/><path id="o" class="lt dick"/><g id="b"><path class="fa rand" d="M-28 -8H28L20 9H-20Z"/><path class="lt dick" d="M0 -8V-42"/><path class="fc rand" d="M3 -40L22 -14H3Z"/></g>
          <path class="ld" d="M14 208H326"/><path class="lb dick" d="${kurve((x) => 208 - 16 * hoch((x - 14) / 12.48), 14, 326, 80)}"/><circle id="k" r="7" class="fa rand voll"/>`);
        const z = zeile(el);
        zeile(el, "Vereinfacht. In echt lenken Küsten das Wasser um und verschieben die Zeiten.");
        regler(el, { name: "Zeit", min: 0, max: 25, schritt: 0.5, wert: 0, text: (h) => `${zahl(h, h % 1 ? 1 : 0)} Stunden` }, (h) => {
          const p = hoch(h), y = 98 - 30 * p, faellt = Math.sin((4 * Math.PI * h) / TIDE) > 0;
          setze($(s, "#du"), { transform: `translate(74 80) rotate(${(-360 * h) / TIDE})` });
          setze($(s, "#w"), { d: `M206 ${y}H296V148H206Z` }); setze($(s, "#o"), { d: `M206 ${y}H296` });
          setze($(s, "#b"), { transform: `translate(244 ${y - 4})` }); setze($(s, "#k"), { cx: X(h), cy: 208 - 16 * p });
          z.innerHTML = p > 0.75 ? "<b>Hochwasser.</b> Der Punkt auf der Erde steckt gerade in einem Flutberg." : p < -0.75 ? "<b>Niedrigwasser.</b> Der Punkt auf der Erde ist zwischen den Flutbergen." : faellt ? "Das Wasser sinkt. Das ist die <b>Ebbe</b>." : "Das Wasser steigt. Das ist die <b>Flut</b>.";
        });
      },
    },
    {
      h: "Manchmal hilft die Sonne mit",
      t: ["Auch die Sonne bewegt das Meer, wegen der großen Entfernung aber nicht einmal halb so stark wie der Mond. Bei Neumond und Vollmond stehen alle drei in einer Linie. Dann verstärken sie sich, und die Flut wird besonders hoch: Springtide.",
        "Bei Halbmond ziehen Sonne und Mond im rechten Winkel zueinander und arbeiten gegeneinander. Der Unterschied zwischen hoch und niedrig fällt klein aus. Das heißt Nipptide."],
      g(el) {
        const s = bild(el, 340, 214, "Sonne links, der Mond kreist um die Erde, rechts ein Pegel", `<g class="zu"></g>
          <circle cx="-22" cy="104" r="58" class="fc rand"/>${T(4, 108, "Sonne", "klein aufc")}<circle cx="164" cy="104" r="82" class="ld punktiert"/><path id="w" class="fb rand"/>${erde(164, 104, 30)}<g id="m"><circle r="12" class="fp rand"/>${T(0, 26, "Mond", "klein mitte hof")}</g>
          <rect x="290" y="24" width="26" height="160" class="fp rand"/><rect id="n" x="290" width="26" class="fb rand"/><rect id="h" x="290" width="26" class="fa rand"/>${T(303, 204, "Pegel", "klein mitte")}<text id="o" x="284" class="klein ende">hoch</text><text id="u" x="284" class="klein ende">tief</text>`);
        const z = zeile(el);
        zeile(el, "Schematisch, nicht im richtigen Maßstab.");
        regler(el, { name: "Tag nach Neumond", min: 0, max: 29, wert: 4, text: (t) => t }, (t) => {
          const p = (2 * Math.PI * t) / 29.5, w = Math.PI + p, hub = 40 * Math.sqrt(1 + SONNE * SONNE + 2 * SONNE * Math.cos(2 * p));
          setze($(s, "#m"), { transform: `translate(${164 + 82 * Math.cos(w)} ${104 - 82 * Math.sin(w)})` });
          setze($(s, "#w"), { d: huelle(164, 104, 46, 9, w, SONNE) });
          setze($(s, "#o"), { y: 108 - hub }); setze($(s, "#u"), { y: 108 + hub }); setze($(s, "#h"), { y: 104 - hub, height: 2 * hub }); setze($(s, "#n"), { y: 104 + hub, height: 80 - hub });
          const linie = Math.abs(Math.cos(p));
          z.innerHTML = linie > 0.9 ? `<b>Springtide</b> bei ${Math.cos(p) > 0 ? "Neumond" : "Vollmond"}: Mond und Sonne helfen zusammen.` : linie < 0.42 ? "<b>Nipptide</b> bei Halbmond: Die Sonne nimmt dem Mond etwas weg." : "Dazwischen: ganz normale Gezeiten.";
        });
      },
    },
    {
      h: "Das Mittelmeer ist fast zu",
      t: ["Im offenen Ozean können riesige Wassermassen hin und her wandern. Das Mittelmeer hängt dagegen nur an der schmalen Straße von Gibraltar. In den sechs Stunden zwischen Niedrig- und Hochwasser kommt da kaum etwas nach.",
        "Selbst ganz im Norden der Adria geht es nur um rund einen Meter. Umgekehrt gibt es Buchten, die wie ein Trichter zulaufen. Dort wird das Wasser zusammengedrängt und steigt gewaltig."],
      g(el) {
        const M = 9, u = 188, x = (i) => 8 + i * 83;
        const s = bild(el, 340, 218, "Vier Hafenmauern im gleichen Maßstab mit einem Menschen davor", `${ORTE.map(([n], i) => `<g class="o"><rect x="${x(i)}" y="20" width="75" height="${u - 20}" class="fd rand"/><path class="ld" d="${Array.from({ length: 16 }, (_, k) => `M${x(i) + 4} ${u - (k + 1) * M}h${k % 5 === 4 ? 16 : 8}`).join("")}"/>
          <g class="voll" transform="translate(${x(i) + 60} ${u})"><circle cy="-14" r="3" class="fl"/><path class="lt dick" d="M0 -10V-6M0 -6L-3 0M0 -6L3 0M-4 -8H4"/></g><g class="wasser"><rect x="${x(i)}" width="75" class="fb rand" opacity=".8"/><path class="fa rand" d="M${x(i) + 24} -7h26l-5 8h-16Z"/></g><text x="${x(i) + 37}" class="klein mitte fett hof"></text>${T(x(i) + 37, 208, n, "klein mitte")}</g>`).join("")}`);
        const z = zeile(el), an = [0, 1, 1, 1];
        zeile(el, "Jede Marke an der Mauer ist ein Meter. Antippen wechselt zwischen Hoch- und Niedrigwasser.");
        const mal = () => $$(s, ".o").forEach((g, i) => {
          const h = an[i] ? Math.max(ORTE[i][1] * M, 3) : 0, y = u - h;
          setze($(g, ".wasser rect"), { y, height: h }); setze($(g, ".wasser path"), { transform: `translate(0 ${y - 1})` });
          setze($(g, "text.fett"), { y: Math.max(y - 14, 36) }); $(g, "text.fett").textContent = an[i] && i ? ORTE[i][2] : ""; if (an[0] && !i) { setze($(g, "text.fett"), { y: 100, class: "klein mitte fett aufb" }); $(g, "text.fett").textContent = ORTE[0][2]; }
        });
        const nimm = (i) => { an[i] = 1 - an[i]; mal(); z.innerHTML = an[i] ? `<b>${ORTE[i][3]}` : `<b>${ORTE[i][0]}:</b> Niedrigwasser, das Meer ist wieder weg.`; };
        tippbar(s, ".o", nimm); mal(); z.innerHTML = "Überall ist gerade Hochwasser, nur in <b>Fundy</b> noch nicht. Tipp darauf.";
      },
    },
  ],
  paare: [["Springtide", "Sonne, Mond und Erde stehen in einer Linie"], ["Nipptide", "Sonne und Mond stehen im rechten Winkel"], ["Ebbe", "die Stunden, in denen das Wasser sinkt"], ["Tidenhub", "Unterschied von Hoch- zu Niedrigwasser"]],
  merk: "Der Mond zieht vorne stärker an der Erde als hinten. So entstehen zwei Flutberge, und die Erde dreht sich jeden Tag darunter durch.",
  frage: { f: "Warum gibt es auch auf der Seite, die vom Mond wegschaut, einen Flutberg?", a: ["Weil dort die Sonne das Wasser anhebt", "Weil das Wasser um die Erde herumschwappt", "Weil der Mond dort am schwächsten zieht"], r: 2, w: "Hinten zieht der Mond schwächer als an der Erde selbst, deshalb bleibt das Wasser dort ein Stück zurück." },
  quellen: [["Planet Wissen: Ebbe und Flut", "https://www.planet-wissen.de/natur/meer/meer-gezeiten-ebbe-flut-100.html"], ["Wetterdienst.de: Gezeiten als Spielball von Sonne und Mond", "https://www.wetterdienst.de/Deutschlandwetter/Thema_des_Tages/1453/die-gezeiten-als-spielball-von-sonne-und-mond"], ["Spektrum: Warum sind Ebbe und Flut unterschiedlich hoch?", "https://www.spektrum.de/video/warum-sind-ebbe-und-flut-an-manchen-kuesten-unterschiedlich-hoch/1686236"], ["Wandern und mehr: Ebbe und Flut in Italien", "https://www.wandernundmehr.at/faq/ist-in-italien-ebbe-und-flut"], ["Wikipedia: Adriatisches Meer", "https://de.wikipedia.org/wiki/Adriatisches_Meer"]],
};
