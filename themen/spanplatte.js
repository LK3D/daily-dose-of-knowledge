import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, ruhig } from "../grafik.js";

// Immer gleiche „Zufallszahlen“, damit die Späne bei jedem Öffnen gleich liegen.
const wuerfel = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const span = (x, y, l, d, w, k) => `<rect x="${-l / 2}" y="${-d / 2}" width="${l}" height="${d}" rx="1" class="${k}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})"/>`;

export const karte = {
  id: "spanplatte", kat: "gemacht", titel: "Wie wird eine Pressspanplatte gemacht?", kurz: "Spanplatte",
  deckel: `<path class="fc rand" d="M16 92L104 46L186 78L96 130Z"/><path class="fd rand" d="M16 92L96 130V162L16 122Z"/><path class="fa rand" d="M96 130L186 78V108L96 162Z"/>${[[28, 106, 20], [44, 118, 40], [62, 122, 10], [78, 136, 35], [36, 122, 60], [60, 136, 20], [82, 148, 30]].map(([x, y, r], i) => `<rect x="-8" y="-2.500" width="16" height="5" class="f${"abc"[i % 3]} rand" transform="translate(${x} ${y}) rotate(${r})"/>`).join("")}${[[150, 26, 30], [122, 22, -30], [60, 40, 60], [172, 48, -12], [36, 62, 16]].map(([x, y, r], i) => `<rect x="-11" y="-3.500" width="22" height="7" class="f${"abc"[i % 3]} rand" transform="translate(${x} ${y}) rotate(${r})"/>`).join("")}`,
};

export default {
  einstieg: "Steckt in vielen Kästen und Küchen. Eine Pressspanplatte besteht zum Großteil aus Holzresten, aus denen kein Brett mehr wird.",
  schaetz: { f: "Wie lang kann die Presse in einem Spanplattenwerk sein?", min: 1, max: 200, schritt: 1, r: 70, e: "Meter", w: "Bis zu 70 Meter. Die Platte entsteht nicht mit einem Schlag, sie läuft zwischen zwei Stahlbändern durch." },
  schritte: [
    {
      h: "Aus Resten werden Späne",
      t: ["Der Rohstoff ist selten ein schöner Baumstamm. Verwendet werden vor allem Reste aus Sägewerken, dünnes Holz aus der Waldpflege und immer öfter Altholz.",
        "Rotierende Messer zerkleinern alles zu Spänen. Aus Sägemehl und Hobelspänen macht eine Mühle das feine Material für die Oberfläche."],
      g(el) {
        const holz = [
          ["Sägewerksrest", "Was beim Zusägen übrig bleibt, wird zu Spänen.", `<path class="fa rand" d="M0 26C6 4 88 4 96 26Z"/><path class="fc rand" d="M0 26H96V34H0Z"/><path class="lt" d="M18 19Q48 11 78 19"/>`],
          ["dünnes Holz", "Es fällt bei der Waldpflege an.", `<rect y="12" width="90" height="17" rx="5" class="fa rand"/><path class="fa rand" d="M30 13L42 0L49 3L42 13Z"/><ellipse cx="90" cy="20.500" rx="5" ry="8.500" class="fc rand"/><path class="lt" d="M10 18H34M48 23H78"/>`],
          ["Altholz", "Auch gebrauchtes Holz kommt hinein, und zwar immer öfter.", `${[0, 13, 26].map((y) => `<rect x="0" y="${y}" width="94" height="8" class="fc rand"/>`).join("")}<path class="fa rand" d="M8 0H18V38H8ZM42 0H52V38H42ZM76 0H86V38H76Z"/>`]];
        const y0 = [10, 74, 138], s = bild(el, 340, 200, "Drei Sorten Restholz, eine Messerwalze und ein Haufen Späne", `<g class="zu"></g><clipPath id="spanplatte-kl"><rect width="142" height="200"/></clipPath><g clip-path="url(#spanplatte-kl)">
          ${holz.map(([n, , g], i) => `<g class="h" aria-label="${n} zerkleinern"><rect x="0" y="${y0[i] - 6}" width="112" height="58" fill="none" pointer-events="all"/><g class="teil" transform="translate(6 ${y0[i]})">${g}</g></g>`).join("")}</g>
          <path class="fd rand" d="M126 4H146L174 62V138L146 196H126Z"/>
          <g transform="translate(196 100)"><circle r="46" class="fd rand"/><g id="w">${[0, 1, 2, 3, 4, 5].map((i) => `<path class="fl" transform="rotate(${i * 60})" d="M-7 -43L9 -54L7 -39Z"/>`).join("")}<circle r="28" class="fp rand"/><path class="lt" d="M-28 0H28M0 -28V28"/><circle r="9" class="fl"/></g></g>
          <path class="lt dick" d="M232 192H336"/><g id="b" class="duenn"></g><g id="p" class="duenn"></g>`);
        const z = zeile(el, "Tipp auf ein Stück Holz und wirf es hinein.");
        const r = wuerfel(7), fl = Array.from({ length: 24 }, () => [r(), r(), 6 + r() * 12, r() * 360, "abc"[Math.floor(r() * 3)]]);
        const haufen = Array.from({ length: 135 }, (_, i) => { const u = (r() + r()) / 2, h = r() * (1 - Math.abs(u - 0.5) * 1.9); return [238 + u * 92, h, 7 + r() * 11, r() * 60 - 30, "abc"[i % 3]]; });
        let jetzt = -1, seit = 0, zeit = 0, n = 0;
        const berg = () => { $(s, "#b").innerHTML = haufen.slice(0, n * 45).map(([x, h, l, w, k]) => span(x, 189 - h * 24 * n, l, 3.6, w, `f${k} rand`)).join(""); };
        const ende = () => { n = n >= 3 ? 1 : n + 1; berg(); setze($$(s, ".teil")[jetzt], { transform: `translate(6 ${y0[jetzt]})` }); $(s, "#p").innerHTML = ""; if (n === 3) z.innerHTML += " <b>Der Haufen reicht.</b>"; jetzt = -1; };
        tippbar(s, ".h", (i) => { if (jetzt >= 0) return; if (n >= 3) { n = 0; berg(); } jetzt = i; seit = zeit; z.innerHTML = `<b>${i === 0 ? "Sägewerksrest" : i === 1 ? "Dünnes Holz" : "Altholz"}:</b> ${holz[i][1]}`; if (ruhig()) ende(); });
        lauf(el, (t) => {
          zeit = t; setze($(s, "#w"), { transform: `rotate(${t * (jetzt < 0 ? 40 : 200)})` });
          if (jetzt < 0) return;
          const q = (t - seit) / 2.4;
          if (q >= 1) { ende(); return; }
          setze($$(s, ".teil")[jetzt], { transform: `translate(${(6 + Math.min(1, q / 0.75) * 138).toFixed(1)} ${y0[jetzt]})` });
          $(s, "#p").innerHTML = q < 0.3 ? "" : fl.map(([u, v, l, w, k]) => { const m = (t * 1.3 + u) % 1; return span(238 + m * (24 + v * 62), 78 + u * 40 + 100 * m * m * (0.5 + v / 2), l, 3.4, w + t * 90, `f${k} rand`); }).join("");
        });
      },
    },
    {
      h: "Trocknen bis fast nichts mehr bleibt",
      t: ["Frisches Holz ist voller Wasser. Beim späteren Pressen würde daraus Dampf, und der könnte die Platte sprengen.",
        "Deshalb kommen die Späne in eine große, leicht schräge Trommel, die sich langsam dreht. Heiße Luft trocknet sie auf etwa zwei Prozent Restfeuchte. Danach wird gesiebt: Fein kommt nach außen, grob nach innen, und zu große Stücke müssen zurück."],
      g(el) {
        const r = wuerfel(31), teile = Array.from({ length: 34 }, () => [58 + r() * 196, r() * 62, 6 + r() * 12, r() * 180, r(), 16 + r() * 22]);
        const s = bild(el, 340, 200, "Trockentrommel auf Rollen mit Spänen und Wassertropfen, daneben die Feuchteanzeige", `
          <circle cx="86" cy="172" r="12" class="fl"/><circle cx="222" cy="182" r="12" class="fl"/><path class="lt dick" d="M10 194H270"/>
          <g transform="rotate(4 156 100)"><rect x="36" y="52" width="240" height="104" rx="14" class="fd rand"/><g id="s" class="duenn"></g><g id="t"></g><rect x="78" y="48" width="14" height="112" rx="4" class="fc rand"/><rect x="216" y="48" width="14" height="112" rx="4" class="fc rand"/><path id="r" class="lt dick"/></g>
          <path id="d" class="lt dick" d="M120 40C112 32 128 26 120 14M160 42C152 34 168 28 160 16M200 44C192 36 208 30 200 18"/>
          <rect x="302" y="26" width="24" height="150" rx="12" class="fp rand"/><rect id="f" x="306" width="16" rx="8" class="fb"/><path class="lt" d="M296 164H302"/>`);
        const z = zeile(el);
        let w = 0;
        const mal = (t) => {
          const o = teile.map(([x, y, l, g, , v]) => [x, 78 + ((y + t * v) % 62), l, g + t * 40]);
          $(s, "#s").innerHTML = o.map(([x, y, l, g]) => span(x, y, l, 3.6, g, "fa rand")).join("");
          $(s, "#t").innerHTML = o.map(([x, y], i) => (w < 10 && teile[i][4] * 10 + 0.6 > w ? `<path class="fb rand" transform="translate(${x.toFixed(1)} ${(y - 11).toFixed(1)})" d="M0 -7C5 -1 5 5 0 5S-5 -1 0 -7Z"/>` : "")).join("");
          const k = (t * 30) % 26; setze($(s, "#r"), { d: [78, 216].map((x) => [0, 1, 2, 3].map((i) => `M${x} ${54 + i * 26 + k}H${x + 14}`).join("")).join("") });
        };
        lauf(el, mal);
        regler(el, { name: "Trocknen", min: 0, max: 10, wert: 0, text: (x) => (x === 0 ? "frisch" : x === 10 ? "fertig" : "läuft") }, (x) => {
          w = x; mal(x);
          const h = 142 - x * 13; setze($(s, "#f"), { y: 172 - h, height: h });
          setze($(s, "#d"), { opacity: x === 0 || x === 10 ? 0 : 1 });
          z.innerHTML = x === 10 ? "Rund <b>2 %</b> Restfeuchte. Bereit für den Leim." : x === 0 ? "Noch steckt viel Wasser im Holz." : "Das Wasser geht als Dampf hinaus.";
        });
        zeile(el, "Schematisch. Rechts siehst du, wie viel Wasser noch drin ist.");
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
        const tropfen = [[52, 0], [96, 22], [140, 6], [184, 26], [228, 4], [272, 20], [300, 40], [70, 46], [206, 54], [118, 58]];
        const s = bild(el, 340, 196, "Presse drückt die Spanmatte zusammen", `<g class="zu"></g><rect x="20" y="164" width="300" height="24" class="fl"/><path id="g" class="fd rand"/><g id="s" class="duenn"></g><g id="o"><rect x="20" y="-24" width="300" height="24" class="fl"/><path class="fl" d="M150 -200H190V-24H150Z"/><path class="la fett" d="M34 -12q6 -7 12 0t12 0 12 0 12 0M260 -12q6 -7 12 0t12 0 12 0 12 0"/></g>
          <g id="n" opacity="0">${tropfen.map(([x, y]) => `<path class="fb rand" transform="translate(${x} ${y + 34})" d="M0 -12C8 -2 8 7 0 7S-8 -2 0 -12Z"/>`).join("")}<path id="m" class="lt punktiert"/></g>`);
        const z = zeile(el);
        zeile(el, "Schematisch. Erst fertig pressen, dann kommt das Wasser.");
        let nass = false, k = null;
        const sperr = (zu) => { k.disabled = zu; k.style.opacity = zu ? 0.4 : 1; };
        const mal = (w) => {
          const h = nass ? 50 : 108 - w * 0.8, o = 164 - h, b = nass ? 10 : 0;
          setze($(s, "#g"), { d: `M28 ${o + b}Q34 ${o - b} 60 ${o}${nass ? `Q90 ${o - 9} 120 ${o}T180 ${o}T240 ${o}T284 ${o}` : "H284"}Q306 ${o - b} 312 ${o + b}V164H28Z` });
          setze($(s, "#o"), { transform: `translate(0 ${nass ? -30 : o})` }); setze($(s, "#n"), { opacity: nass ? 1 : 0 }); setze($(s, "#m"), { d: "M10 136H330" });
          $(s, "#s").innerHTML = sp.map(([x, y, l, d, f]) => span(x, o + 4 + y * (h - 8), l, 3.2, d * (nass ? 0.8 : 1 - w / 115), `${f} rand`)).join("");
          if (k) k.textContent = nass ? "Neue Platte pressen" : "Wasser draufschütten";
          z.innerHTML = nass ? "Die Späne federn zurück, die Platte <b>quillt auf</b>. Gepunktet: so dünn war sie vorher." : w === 100 ? "Fertig. Typisch sind etwa <b>660 kg pro Kubikmeter</b>." : w > 50 ? "Der Leim wird heiß und beginnt auszuhärten." : "Die Matte ist locker und voller Luft.";
        };
        const rg = regler(el, { name: "Presse schließen", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "offen" : w === 100 ? "zu" : `${w} %`) }, (w) => { nass = false; if (k) sperr(w < 100); mal(w); });
        k = knopf(el, "Wasser draufschütten", () => { if (nass) { rg.setzen(0); return; } nass = true; mal(100); });
        sperr(true);
      },
    },
  ],
  paare: [["Trockentrommel", "Holt das Wasser aus den Spänen"], ["Feine Späne", "Ergeben außen eine glatte Oberfläche"], ["Grobe Späne", "Liegen in der Mitte und sparen Gewicht"], ["Heiße Presse", "Härtet den Leim und verdichtet die Matte"]],
  merk: "Holzreste zerkleinern, trocknen, beleimen, in Schichten streuen und bei mindestens 200 Grad pressen. Außen fein, innen grob: So wird aus Resten eine glatte Platte.",
  frage: {
    f: "Warum quillt eine nasse Spanplatte auf?",
    a: ["Der Leim löst sich sofort vollständig auf", "Die Dekorschicht dehnt sich durch das Wasser aus", "Die Späne saugen sich voll und federn zurück"],
    r: 2, w: "Die Späne wurden stark verdichtet. Mit Wasser dehnen sie sich wieder aus, und die Platte wird dauerhaft dicker.",
  },
  quellen: [
    ["Wikipedia: Spanplatte", "https://de.wikipedia.org/wiki/Spanplatte"],
    ["Baustoffshop: Aufgequollene Spanplatten", "https://www.baustoffshop.de/infothek/aufgequollene-spanplatten-reparieren-schritt-fur-schritt-zur-rettung-ihrer-mobel-und-boden/"],
    ["Universität Hamburg: Eigenschaften nach dem Heißpressen", "https://ediss.sub.uni-hamburg.de/bitstream/ediss/3324/2/zusammen.pdf"],
  ],
};
