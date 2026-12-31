import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, zahl, grenze, T } from "../grafik.js";

// Zeichen für die Kraftwerke, jeweils um den Punkt 0/0 herum
const RAD = `<path class="lt dick" d="M0 14V-2"/><path class="lt dick" d="M0 -2V-14M0 -2L10 4M0 -2L-10 4"/><circle cy="-2" r="2.500" class="fl"/>`;
const SONNE = `<circle r="7" class="fc rand voll"/><path class="lt" d="M0 -13V-10M0 13V10M-13 0H-10M13 0H10M-9 -9L-7 -7M9 9L7 7M9 -9L7 -7M-9 9L-7 7"/>`;
const TROPFEN = `<path class="fb rand" d="M0 -13C6 -4 9 0 9 5a9 9 0 0 1 -18 0C-9 0 -6 -4 0 -13Z"/>`;
const KOHLE = `<path class="fl" d="M-12 11L-9 1L-3 -2L0 -10L7 -8L10 1L13 11Z"/>`;
const FLAMME = `<path class="fa rand" d="M1 -14C3 -6 10 -3 9 5a9 9 0 0 1 -18 0C-9 0 -5 -1 -4 -6C-2 -4 0 -6 1 -14Z"/>`;

export const karte = {
  id: "strompreis", kat: "geld", titel: "Wie entsteht der Strompreis?", kurz: "Strompreis",
  deckel: `<path class="lt sehrfett" d="M100 58C100 34 112 18 138 20"/><path class="fb rand" d="M100 34L158 82V182H42V82Z"/><circle cx="100" cy="64" r="10" class="fp rand"/><path class="fc rand" d="M112 82L70 134H96L86 174L132 118H104Z"/>`,
};

export default {
  einstieg: "Weht viel Wind, wird Strom an der Börse billig. Fehlt er, bestimmt oft ein Gaskraftwerk den Preis, sogar für Strom aus Wasserkraft. Dahinter steckt eine einfache Regel.",
  schaetz: { f: "Wie viele Stunden kann eine LED-Lampe mit 4 Watt leuchten, bis eine Kilowattstunde verbraucht ist?", min: 0, max: 400, schritt: 5, r: 250, e: "Stunden", w: "1.000 Wattstunden durch 4 Watt sind 250 Stunden, also mehr als zehn Tage am Stück. Ein Staubsauger mit 900 Watt braucht dafür nur gut eine Stunde." },
  schritte: [
    {
      h: "Die Waage muss immer stimmen",
      t: ["Das Stromnetz ist kein Speicher. In jedem Moment muss genau so viel hineinfließen, wie alle zusammen gerade verbrauchen. In Österreich passt darauf die Firma Austrian Power Grid auf.",
        "Ob es passt, zeigt die Frequenz. Im Gleichgewicht sind es 50 Hertz. Schalten viele etwas ein und kein Kraftwerk zieht nach, sinkt der Wert. Ist zu viel Strom da, steigt er. Gleich die Waage aus."],
      g(el) {
        let e = 5, v = 3;
        const s = bild(el, 340, 214, "Waage mit Erzeugung links und Verbrauch rechts", `<path class="fl" d="M164 50H176V196H164Z"/><path class="fl" d="M126 206Q130 192 170 192T214 206Z"/><rect id="ba" x="66" y="47" width="208" height="7" rx="3" class="fl"/><circle cx="170" cy="50" r="9" class="fc rand voll"/>
          ${[0, 1].map((i) => `<g class="sch"><path class="lt" d="M0 0L-46 88M0 0L46 88"/><g class="last"></g><path class="fd rand" d="M-54 88H54Q46 106 0 106T-54 88Z"/></g>`).join("")}<rect x="118" y="6" width="104" height="28" rx="6" class="fnacht"/><text id="hz" x="170" y="26" class="mittel mitte aufnacht"></text>`);
        const z = zeile(el);
        const mal = () => {
          const d = e - v, w = grenze(d * -3, -12, 12), b = (w * Math.PI) / 180, X = 100 * Math.cos(b), Y = 100 * Math.sin(b);
          setze($(s, "#ba"), { transform: `rotate(${w} 170 50)` });
          $$(s, ".sch").forEach((g, i) => setze(g, { transform: `translate(${170 + (i ? X : -X)} ${50 + (i ? Y : -Y)})` }));
          const [l, r] = $$(s, ".last");
          l.innerHTML = Array.from({ length: e }, (_, i) => `<g transform="translate(${-26 + (i % 3) * 26} ${76 - Math.floor(i / 3) * 24})"><rect x="-12" y="-11" width="24" height="22" rx="3" class="fc rand"/><path class="fl" d="M3 -8L-6 2H-1L-3 8L6 -2H1Z"/></g>`).join("");
          r.innerHTML = Array.from({ length: v }, (_, i) => `<g transform="translate(${-26 + (i % 3) * 26} ${76 - Math.floor(i / 3) * 24})"><path class="fb rand" d="M-12 11V-2L0 -11L12 -2V11Z"/><rect x="-4" y="1" width="8" height="10" class="fp"/></g>`).join("");
          $(s, "#hz").textContent = `${zahl(50 + d * 0.03, 2)} Hz`;
          z.innerHTML = d ? (d > 0 ? "Zu viel Strom im Netz, die Frequenz <b>steigt</b>." : "Zu wenig Strom im Netz, die Frequenz <b>sinkt</b>.") : "<b>Im Gleichgewicht:</b> 50 Hertz.";
        };
        regler(el, { name: "Kraftwerke", min: 1, max: 9, wert: 5, text: (w) => `${w} am Netz` }, (w) => { e = w; mal(); });
        wahl(el, ["Nacht", "Mittag", "Abend"], (i) => { v = [3, 6, 8][i]; mal(); });
        zeile(el, "Schematisch. Die Knöpfe ändern den Verbrauch der Häuser.");
      },
    },
    {
      h: "Das letzte Kraftwerk macht den Preis",
      t: ["An der Strombörse werden Kraftwerke nach ihren laufenden Kosten gereiht. Wind, Sonne und Wasser brauchen keinen Brennstoff und stehen vorne. Kohle und Gas müssen ihn bezahlen und kommen später dran.",
        "Zugeschaltet wird der Reihe nach, bis der Bedarf gedeckt ist. Was das letzte benötigte Kraftwerk verlangt, bekommen alle. Oft ist das Gas. Diese Reihung heißt Merit-Order und gilt im europäischen Markt, auch in Österreich."],
      g(el) {
        const k = [["Wind", 54, 5, RAD], ["Sonne", 54, 5, SONNE], ["Wasser", 60, 10, TROPFEN], ["Kohle", 60, 70, KOHLE], ["Gas", 72, 110, FLAMME]], B = 186, Y = (p) => B - p * 1.05;
        let x = 20; const p = k.map(([n, b, e, i]) => { const o = { n, b, e, i, x }; x += b; return o; });
        const s = bild(el, 340, 214, "Kraftwerke der Reihe nach, vom billigsten zum teuersten", `<g id="b"></g><path class="lt dick" d="M14 ${B}H326"/>${p.map((o) => T(o.x + o.b / 2, 204, o.n, "klein mitte")).join("")}<path id="q" class="la fett"/><path id="d" class="lt dick punktiert"/><text id="t" x="20" class="gross"></text>`);
        const z = zeile(el);
        regler(el, { name: "Bedarf", min: 5, max: 100, schritt: 5, wert: 65, text: (w) => `${w} %` }, (w) => {
          const X = 20 + w * 3, l = p.find((o) => X <= o.x + o.b + 0.01);
          $(s, "#b").innerHTML = `${p.filter((o) => o.x < X && o.e < l.e).map((o) => `<rect x="${o.x}" y="${Y(l.e)}" width="${o.b}" height="${(l.e - o.e) * 1.05}" class="fc zart"/>`).join("")}${p.map((o) => { const an = o.x < X, h = o.e * 1.05; return `<rect x="${o.x}" y="${B - h}" width="${o.b}" height="${h}" class="fd rand"/>${an ? `<rect x="${o.x}" y="${B - h}" width="${Math.min(o.b, X - o.x)}" height="${h}" class="${o === l ? "fa" : "fb"} rand"/>` : ""}<g transform="translate(${o.x + o.b / 2} ${B - h - 18})" opacity="${an ? 1 : 0.35}">${o.i}</g>`; }).join("")}`;
          setze($(s, "#q"), { d: `M20 ${Y(l.e)}H${X}` }); setze($(s, "#d"), { d: `M${X} ${Y(l.e)}V${B}` });
          setze($(s, "#t"), { y: Math.min(Y(l.e) - 10, 130) }); $(s, "#t").textContent = `${l.e} €`;
          z.innerHTML = `<b>${l.n}</b> wird als Letztes gebraucht. Alle bekommen <b>${l.e} Euro</b> für 1.000 kWh.`;
        });
        zeile(el, "Beispiel mit erfundenen Preisen. Helle Fläche: was den Billigen über ihre Kosten hinaus bleibt.");
      },
    },
    {
      h: "Viel Wind schiebt Teures hinaus",
      t: ["Wind kostet im Betrieb fast nichts, also steht er ganz vorne in der Reihe. Weht es kräftig, rutschen alle anderen nach hinten, und die teuersten Kraftwerke werden nicht mehr gebraucht.",
        "Dann setzt ein günstigeres den Preis, und er fällt für alle. Bei sehr viel Wind und Sonne kann er sogar unter null rutschen. Flaut der Wind ab, wird es wieder teurer."],
      g(el) {
        const an = [1, 0, 0, 1, 0, 0], w = [0, 1, 2.2, 0.6, 1.7, 2.9], ART = { w: [RAD, 0], h: [TROPFEN, 10], k: [KOHLE, 70], g: [FLAMME, 110] };
        const s = bild(el, 340, 226, "Sechs Windräder, darunter die Reihe der Kraftwerke", `<path class="fd" d="M4 122Q60 92 120 112T230 104T336 116V128H4Z"/>${an.map((_, i) => { const x = 34 + i * 54, y = [58, 46, 60, 48, 58, 46][i]; return `<g class="r"><rect x="${x - 26}" y="8" width="52" height="116" fill="transparent"/><path class="fp rand" d="M${x - 3} ${y}H${x + 3}L${x + 5} 116H${x - 5}Z"/><g class="f" data-x="${x}" data-y="${y}">${[0, 120, 240].map((g) => `<path class="rand" transform="rotate(${g})" d="M-3 0L-5 -10L0 -34L4 -10L3 0Z"/>`).join("")}</g><circle cx="${x}" cy="${y}" r="4.500" class="fl"/></g>`; }).join("")}
          <rect id="ra" x="5" y="146" width="200" height="44" rx="6" class="fgp rand"/><g id="k"></g><g id="pr"><path class="fc rand" d="M0 192L10 201H34V223H-34V201H-10Z"/><text id="t" x="0" y="217" class="mitte fett aufc"></text></g><text x="336" y="140" class="klein ende">wird nicht gebraucht</text>${T(6, 140, "Bedarf", "klein")}`);
        const z = zeile(el);
        const mal = () => {
          const n = an.filter(Boolean).length, folge = ["w".repeat(n), "hhh", "kk", "gggg"].join("").split("");
          $$(s, ".f path").forEach((f, i) => setze(f, { class: `${an[Math.floor(i / 3)] ? "fb" : "fd"} rand` }));
          $(s, "#k").innerHTML = folge.map((a, i) => `<g transform="translate(${17 + i * 22} 168) scale(.78)" opacity="${i < 9 ? 1 : 0.32}">${i === 8 ? `<rect x="-14" y="-24" width="28" height="48" rx="4" class="fd rand"/>` : ""}${ART[a][0]}</g>`).join("");
          const p = ART[folge[8]][1]; setze($(s, "#pr"), { transform: `translate(${17 + 8 * 22} 0)` }); $(s, "#t").textContent = `${p} €`;
          z.innerHTML = p === 110 ? `<b>${n} von 6</b> Windrädern laufen. Es braucht noch Gas, und Gas setzt den Preis.` : p === 70 ? `<b>${n} Windräder</b> laufen. Gas fällt weg, jetzt setzt Kohle den Preis.` : "<b>Alle sechs</b> laufen. Kohle und Gas fallen weg, der Preis rutscht ab.";
        };
        lauf(el, (t) => { let v = 0; $$(s, ".f").forEach((f, i) => { if (an[i]) w[i] += (t - (f.t ?? t)) * 1.6; f.t = t; v = (w[i] * 180) / Math.PI; setze(f, { transform: `translate(${f.dataset.x} ${f.dataset.y}) rotate(${v.toFixed(1)})` }); }); });
        tippbar(s, ".r", (i) => { an[i] = 1 - an[i]; mal(); }); mal();
        zeile(el, "Tipp auf die Windräder. Beispiel mit erfundenen Preisen.");
      },
    },
    {
      h: "Auf der Rechnung steht noch mehr",
      t: ["Der Börsenpreis gilt nur im Großhandel. Deine Rechnung hat drei Teile: Energie, Netz sowie Steuern und Abgaben. Die Netzentgelte legt die Behörde E-Control fest. Laut ihrem Bericht von 2026 machen sie bei Haushalten rund ein Drittel aus.",
        "Bezahlt wird nach Kilowattstunden, also Leistung mal Zeit. 1.000 Watt eine Stunde lang sind eine Kilowattstunde. Ein schwaches Gerät, das den ganzen Tag läuft, kann deshalb mehr brauchen als ein starkes, das kurz läuft."],
      g(el) {
        const g = [["LED-Lampe", 4], ["Computer", 60], ["Staubsauger", 900]], teil = [["Energie", "Der Strom selbst. Den Anbieter dafür kannst du wechseln."], ["Netz", "Leitungen und Zähler. Der Preis ist behördlich festgelegt."], ["Abgaben", "Zum Beispiel Elektrizitätsabgabe und Umsatzsteuer."]];
        let n = 0, h = 3;
        const s = bild(el, 340, 190, "Gerät, Stromzähler und Rechnung", `
          <g class="ge"><path class="fc rand" d="M56 34a30 30 0 0 1 18 54Q70 94 70 102H42Q42 94 38 88A30 30 0 0 1 56 34Z"/><path class="fd rand" d="M43 102H69V122H43Z"/><path class="lt" d="M43 109H69M43 116H69"/><path class="lt dick" d="M56 12V22M14 62H4M98 62H108M25 32L18 25M87 32L94 25"/></g>
          <g class="ge"><rect x="8" y="40" width="98" height="64" rx="5" class="fl"/><rect x="15" y="47" width="84" height="50" class="fb"/><path class="lp dick" d="M24 60H62M24 71H78M24 82H52"/><path class="fl" d="M50 104H64L68 120H46Z"/><rect x="34" y="119" width="46" height="5" class="fl"/></g>
          <g class="ge"><path class="lt fett" d="M22 112L58 30Q64 18 78 24T92 60Q92 84 86 92"/><path class="fa rand" d="M56 122V104Q58 84 80 84T106 106V122Z"/><circle cx="68" cy="120" r="8" class="fl"/><circle cx="97" cy="120" r="8" class="fl"/><path class="fl" d="M6 122L12 110H34L38 122Z"/></g>
          <path class="lt fett" d="M56 124V150H120V128" id="ka"/><rect x="118" y="20" width="96" height="116" rx="8" class="fd rand"/><rect x="126" y="34" width="80" height="26" rx="3" class="fnacht"/><text id="kw" x="166" y="53" class="mitte fett aufnacht"></text>${T(166, 78, "kWh", "klein mitte")}<ellipse cx="166" cy="100" rx="32" ry="9" class="fp rand"/><path id="sch" class="fa" d="M0 0"/>
          <path class="fp rand" d="M230 12H334V168L325 160L317 168L308 160L299 168L291 160L282 168L273 160L265 168L256 160L247 168L239 160L230 168Z"/>${T(282, 32, "Rechnung", "klein mitte fett")}${teil.map(([t], i) => `<g class="p"><rect x="236" y="${40 + i * 38}" width="92" height="34" rx="4" class="f${"cba"[i]} rand"/>${T(282, 61 + i * 38, t, `klein mitte fett auf${"cba"[i]}`)}</g>`).join("")}`);
        const z = zeile(el), z2 = zeile(el, "Tipp auch auf die Rechnung. Die drei Teile sind nicht maßstäblich.");
        const mal = () => { const k = (g[n][1] * h) / 1000; $$(s, ".ge").forEach((x, i) => setze(x, { opacity: i === n ? 1 : 0 })); $(s, "#kw").textContent = zahl(k, k < 1 ? 3 : 2); z.innerHTML = `${g[n][0]}: ${zahl(g[n][1])} Watt mal ${zahl(h, h % 1 ? 1 : 0)} ${h === 1 ? "Stunde" : "Stunden"} sind <b>${zahl(k, k < 1 ? 3 : 2)} kWh</b>.`; };
        lauf(el, (t) => { const w = t * (0.3 + g[n][1] / 260), x = 166 + 32 * Math.cos(w), vorn = Math.sin(w); setze($(s, "#sch"), { d: vorn > 0 ? `M${(x - 4).toFixed(1)} ${(98 + 9 * vorn).toFixed(1)}h8v5h-8Z` : "M0 0" }); });
        wahl(el, ["LED", "Computer", "Sauger"], (i) => { n = i; mal(); });
        regler(el, { name: "Laufzeit", min: 0.5, max: 24, schritt: 0.5, wert: 3, text: (w) => `${zahl(w, w % 1 ? 1 : 0)} h` }, (w) => { h = w; mal(); });
        tippbar(s, ".p", (i) => { z2.innerHTML = `<b>${teil[i][0]}:</b> ${teil[i][1]}`; });
      },
    },
  ],
  paare: [["Merit-Order", "Kraftwerke, nach Kosten gereiht"], ["Grenzkraftwerk", "wird als letztes gebraucht und setzt den Preis"], ["50 Hertz", "Erzeugung und Verbrauch sind gleich groß"], ["Kilowattstunde", "1.000 Watt, eine Stunde lang"]],
  merk: "Kraftwerke werden vom billigsten zum teuersten gereiht. Das letzte, das es noch braucht, setzt den Börsenpreis für alle. Auf deiner Rechnung kommen Netz und Abgaben dazu.",
  frage: { f: "Es wird windig, und die Gaskraftwerke werden nicht mehr gebraucht. Was passiert mit dem Börsenpreis?", a: ["Er bleibt gleich, nur die Windparks verdienen mehr", "Er steigt, weil jetzt mehr Kraftwerke laufen", "Er sinkt, weil ein günstigeres Kraftwerk ihn setzt"], r: 2, w: "Den Preis bestimmt immer das letzte benötigte Kraftwerk. Fällt das teure Gas weg, gilt für alle der niedrigere Preis des nächsten." },
  quellen: [["EnBW: Merit-Order", "https://www.enbw.com/unternehmen/themen/kohleausstieg/merit-order.html"], ["News: Das Merit-Order-Prinzip", "https://www.news.at/a/merit-order-prinzip"], ["Austrian Power Grid: Netzfrequenz", "https://markttransparenz.apg.at/en/markt/Markttransparenz/Netzregelung/Netzfrequenz"], ["E-Control: Tätigkeitsbericht 2026 (Berichtsjahr 2025), Kapitel 2.2.1.1", "https://www.e-control.at/documents/1785851/0/EC_TB26_10.03_barriere_END.cleaned.pdf"], ["OÖ Energiesparverband: Stromsparen im Haushalt", "https://www.land-oberoesterreich.gv.at/files/publikationen/esv_stromsparen_haushalt.pdf"], ["Preise und Computer mit 60 Watt sind Beispielwerte, Verbrauch: eigene Rechnung", ""]],
};
