import { $, $$, bild, zeile, regler, wahl, lauf, setze, grenze, zahl, T } from "../grafik.js";

// Immer gleiche „Zufallszahlen“, damit die Späne bei jedem Öffnen gleich liegen.
const wuerfel = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const span = (x, y, l, d, w, k) => `<rect x="${-l / 2}" y="${-d / 2}" width="${l}" height="${d}" rx="1" class="${k}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})"/>`;

export default {
  einstieg: "Steckt fast in jedem Kasten und jeder Küche. Eine Pressspanplatte besteht zum Großteil aus Holz, das sonst keiner mehr brauchen kann.",
  schritte: [
    {
      h: "Aus Resten werden Späne",
      t: ["Der Rohstoff ist selten ein schöner Baumstamm. Verwendet werden vor allem Reste aus Sägewerken, dünnes Holz aus der Waldpflege und immer öfter Altholz.",
        "Rotierende Messer zerkleinern alles zu Spänen. Aus Sägemehl und Hobelspänen macht eine Mühle das feine Material für die Oberfläche."],
      g(el) {
        const s = bild(el, 340, 176, "Holz läuft in eine Messerwalze und kommt als Späne heraus", `<g class="zu"></g>
          <path class="lt" d="M10 118H150"/><g id="h">${[0, 1, 2].map((i) => `<g transform="translate(${-110 + i * 88} 82)"><rect width="80" height="34" rx="4" class="fa rand"/><ellipse cx="80" cy="17" rx="7" ry="17" class="fc rand"/><path class="lt" d="M10 11H60M18 22H66"/></g>`).join("")}</g>
          <rect x="146" y="20" width="194" height="150" class="fgp"/>
          <g transform="translate(192 100)"><circle r="44" class="fd rand"/><g id="w">${[0, 1, 2, 3, 4, 5].map((i) => `<path class="fl" transform="rotate(${i * 60})" d="M-6 -42L8 -52L6 -38Z"/>`).join("")}<circle r="9" class="fl"/></g></g><g id="p" class="duenn"></g>`);
        const r = wuerfel(7), teile = Array.from({ length: 26 }, () => ({ v: 34 + r() * 40, h: r() * 40, d: r() * 4, l: 6 + r() * 13, w: r() * 360, k: ["fa", "fb", "fc"][Math.floor(r() * 3)] }));
        lauf(el, (t) => {
          setze($(s, "#h"), { transform: `translate(${(t * 16) % 88} 0)` });
          setze($(s, "#w"), { transform: `rotate(${t * 130})` });
          $(s, "#p").innerHTML = teile.map((p) => { const q = (t + p.d) % 4 / 4 || 0.4; return span(238 + q * p.v * 1.5, 76 + p.h * q + 90 * q * q, p.l, 3.4, p.w + t * 60, `${p.k} rand`); }).join("");
        });
      },
    },
    {
      h: "Trocknen bis fast nichts mehr bleibt",
      t: ["Frisches Holz ist voller Wasser. Beim späteren Pressen würde daraus Dampf, und der könnte die Platte sprengen.",
        "Deshalb kommen die Späne in eine große, leicht schräge Trommel, die sich langsam dreht. Heiße Luft trocknet sie auf etwa zwei Prozent Restfeuchte. Danach wird gesiebt: Fein kommt nach außen, grob nach innen, und zu große Stücke müssen zurück."],
      g(el) {
        const r = wuerfel(31), teile = Array.from({ length: 34 }, () => [62 + r() * 216, 60 + r() * 66, 6 + r() * 12, r() * 180, r()]);
        const s = bild(el, 340, 178, "Trockentrommel mit Spänen und Wassertropfen", `
          <g transform="rotate(4 170 90)"><rect x="40" y="40" width="260" height="100" rx="14" class="fd rand"/><path class="lt" d="M92 40V140M248 40V140"/><g id="s" class="duenn">${teile.map(([x, y, l, w]) => span(x, y, l, 3.6, w, "fa rand")).join("")}</g><g id="t">${teile.map(([x, y], i) => `<path class="fb rand" transform="translate(${x} ${y - 10})" d="M0 -7C5 -1 5 5 0 5S-5 -1 0 -7Z"/>`).join("")}</g></g>
          <path id="d" class="lt dick" d="M120 30C112 22 128 16 120 6M170 32C162 24 178 18 170 8M220 34C212 26 228 20 220 10"/>`);
        const z = zeile(el);
        regler(el, { name: "Trocknen", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "frisch" : w === 10 ? "fertig" : "läuft") }, (w) => {
          $$(s, "#t path").forEach((p, i) => setze(p, { opacity: teile[i][4] * 10 + 0.6 > w ? 1 : 0 }));
          if (w === 10) $$(s, "#t path").forEach((p) => setze(p, { opacity: 0 }));
          setze($(s, "#d"), { opacity: w === 0 || w === 10 ? 0 : 1 });
          z.innerHTML = w === 10 ? "Rund <b>2 %</b> Restfeuchte. Bereit für den Leim." : w === 0 ? "Noch steckt viel Wasser im Holz." : "Das Wasser geht als Dampf hinaus.";
        });
      },
    },
    {
      h: "Beleimen und streuen",
      t: ["Jetzt werden die Späne mit Leim besprüht. Danach rieseln sie auf ein Förderband und bilden eine lockere, dicke Matte.",
        "Ein Luftstrom sortiert dabei mit: Die feinen Späne landen außen, die groben in der Mitte. So entsteht ein Sandwich aus meistens drei Schichten. Außen ist die Platte glatt und dicht, innen gröber und leichter."],
      g(el) {
        const r = wuerfel(99), box = [];
        for (let i = 0; i < 330; i++) box.push([12 + r() * 316, 20 + r() * 26, 3 + r() * 5, r() * 40 - 20, "aussen"], [12 + r() * 316, 130 + r() * 26, 3 + r() * 5, r() * 40 - 20, "aussen"]);
        for (let i = 0; i < 190; i++) box.push([18 + r() * 304, 52 + r() * 74, 14 + r() * 20, r() * 60 - 30, "innen"]);
        const k = (i, a) => (a === "aussen" ? ["fa", "fc"][i % 2] : ["fa", "fb", "fc", "fd"][i % 4]);
        const s = bild(el, 340, 176, "Querschnitt durch die Spanmatte mit drei Schichten", `<rect x="10" y="16" width="320" height="144" class="fd"/><g class="duenn">${["aussen", "innen"].map((a) => `<g class="${a}">${box.map((b, i) => (b[4] === a ? span(b[0], b[1], b[2], a === "aussen" ? 1.8 : 4.4, b[3], `${k(i, a)} rand`) : "")).join("")}</g>`).join("")}</g><g id="r"><rect x="10" y="16" width="320" height="32" class="lt fett"/><rect x="10" y="128" width="320" height="32" class="lt fett"/></g><rect id="m" x="10" y="48" width="320" height="80" class="lt fett"/>`);
        const z = zeile(el);
        wahl(el, ["Alles", "Außen", "Innen"], (i) => {
          setze($(s, ".aussen"), { opacity: i === 2 ? 0.12 : 1 }); setze($(s, ".innen"), { opacity: i === 1 ? 0.12 : 1 });
          setze($(s, "#r"), { opacity: i === 1 ? 1 : 0 }); setze($(s, "#m"), { opacity: i === 2 ? 1 : 0 });
          z.innerHTML = ["Drei Schichten, von oben nach unten: fein, grob, fein.", "<b>Fein:</b> Glatte Oberfläche, auf der Folie und Lack gut halten.", "<b>Grob:</b> Spart Leim und Gewicht."][i];
        });
      },
    },
    {
      h: "Heiß pressen, fertig",
      t: ["Die Matte läuft zwischen zwei Stahlbändern durch eine bis zu 70 Meter lange Presse. Bei 200 bis 250 Grad härtet der Leim aus, und aus der lockeren Matte wird eine feste Platte.",
        "Danach wird sie zugeschnitten, abgekühlt und geschliffen. Für Möbel kommt zum Schluss eine Dekorschicht drauf, zum Beispiel in Holzoptik. Nur Wasser mag sie nicht: Dann saugen sich die gepressten Späne voll und federn zurück, die Platte quillt auf."],
      g(el) {
        const r = wuerfel(5), sp = Array.from({ length: 150 }, () => [34 + r() * 272, r(), 8 + r() * 16, r() * 40 - 20, ["fa", "fb", "fc"][Math.floor(r() * 3)]]);
        const s = bild(el, 340, 196, "Presse drückt die Spanmatte zusammen", `<g class="zu"></g><rect x="20" y="164" width="300" height="24" class="fl"/><rect id="g" x="28" width="284" class="fd rand"/><g id="s" class="duenn"></g><g id="o"><rect x="20" y="-24" width="300" height="24" class="fl"/><path class="fl" d="M150 -200H190V-24H150Z"/></g><text id="t" x="310" y="26" class="ende gross"></text>`);
        const z = zeile(el);
        regler(el, { name: "Presse schließen", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "offen" : w === 100 ? "zu" : `${w} %`) }, (w) => {
          const h = 108 - w * 0.8, o = 164 - h;
          setze($(s, "#g"), { y: o, height: h }); setze($(s, "#o"), { transform: `translate(0 ${o})` });
          $(s, "#s").innerHTML = sp.map(([x, y, l, d, k]) => span(x, o + 3 + y * (h - 6), l, 3.2, d * (1 - w / 115), `${k} rand`)).join("");
          z.innerHTML = w === 100 ? "Fertig. Typisch sind etwa <b>660 kg pro Kubikmeter</b>." : w > 50 ? "Der Leim wird heiß und beginnt auszuhärten." : "Die Matte ist locker und voller Luft.";
        });
      },
    },
  ],
  merk: "Holzreste zerkleinern, trocknen, beleimen, in Schichten streuen und bei rund 200 Grad pressen. Außen fein, innen grob: So wird aus Abfall eine glatte, günstige Platte.",
  frage: {
    f: "Warum quillt eine nasse Spanplatte auf?",
    a: ["Der Leim löst sich sofort vollständig auf", "Die Dekorfolie dehnt sich aus", "Die zusammengepressten Späne saugen sich voll und federn zurück"],
    r: 2, w: "Die Späne wurden stark verdichtet. Mit Wasser dehnen sie sich wieder aus, und die Platte wird dauerhaft dicker.",
  },
  quellen: [
    ["Wikipedia: Spanplatte", "https://de.wikipedia.org/wiki/Spanplatte"],
    ["Baustoffshop: Aufgequollene Spanplatten", "https://www.baustoffshop.de/infothek/aufgequollene-spanplatten-reparieren-schritt-fur-schritt-zur-rettung-ihrer-mobel-und-boden/"],
    ["Universität Hamburg: Eigenschaften nach dem Heißpressen", "https://ediss.sub.uni-hamburg.de/bitstream/ediss/3324/2/zusammen.pdf"],
  ],
};
