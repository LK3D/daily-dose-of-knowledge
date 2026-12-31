import { $, $$, bild, zeile, regler, wahl, setze, zahl, T } from "../grafik.js";

const JAHRE = [2019, 2020, 2021, 2022, 2023, 2024, 2025], RATE = [1.5, 1.4, 2.8, 8.6, 7.8, 2.9, 3.6], INDEX = [100, 102.8, 111.6, 120.3, 123.8, 128.2];

export default {
  einstieg: "Die Inflation sinkt, und trotzdem wird nichts billiger. Klingt nach einem Widerspruch, ist aber keiner.",
  schritte: [
    {
      h: "Ein Einkaufskorb als Maßstab",
      t: ["Inflation heißt: Das Leben wird im Schnitt teurer. Um das zu messen, füllt die Statistik Austria einen gedachten Warenkorb mit allem, wofür Haushalte Geld ausgeben, und vergleicht jeden Monat die Preise.",
        "Nicht alles zählt gleich viel. Wofür wir viel ausgeben, das hat mehr Gewicht. Im Beispiel unten geht die Hälfte des Geldes fürs Wohnen drauf, deshalb schlägt es am stärksten durch."],
      g(el) {
        const art = [["Wohnen", 0.5, "a"], ["Essen", 0.3, "b"], ["Freizeit", 0.2, "c"]], plus = [0, 0, 0];
        const s = bild(el, 340, 116, "Balken mit den Anteilen im Beispielkorb", `<g id="b"></g><path class="lt punktiert" d="M250 8V22M250 78V90"/>${T(250, 104, "vorher", "klein mitte")}`);
        const z = zeile(el);
        const mal = () => {
          let x = 10;
          $(s, "#b").innerHTML = art.map(([n, g, f], i) => { const b = 240 * g * (1 + plus[i] / 100), t = `<rect x="${x}" y="24" width="${b}" height="50" class="f${f} rand"/>${T(x + b / 2, 54, n, `klein mitte auf${f}`)}`; x += b; return t; }).join("");
          z.innerHTML = `Der ganze Korb wird um <b>${zahl(art.reduce((s, [, g], i) => s + g * plus[i], 0), 1)} %</b> teurer.`;
        };
        art.forEach(([n], i) => regler(el, { name: n, min: 0, max: 30, wert: [4, 10, 0][i], text: (w) => `+${w} %` }, (w) => { plus[i] = w; mal(); }));
        zeile(el, "Vereinfachtes Beispiel, nicht die echten Gewichte.");
      },
    },
    {
      h: "So war es in Österreich",
      t: ["Bis 2020 lag die Teuerung meistens zwischen ein und zwei Prozent. 2022 kam der große Sprung auf 8,6 Prozent, vor allem durch teure Energie.",
        "2023 waren es noch 7,8 Prozent, 2024 nur mehr 2,9. 2025 stieg der Wert wieder auf 3,6 Prozent. Als gesund gelten für die Europäische Zentralbank zwei Prozent."],
      g(el) {
        const y = (r) => 164 - r * 16.5;
        const s = bild(el, 340, 196, "Jährliche Inflation in Österreich 2019 bis 2025 in Prozent", `<path class="lb dick punktiert" d="M8 ${y(2)}H334"/>
          ${JAHRE.map((j, i) => `<g class="tipp" tabindex="0" role="button" aria-label="${j}: ${zahl(RATE[i], 1)} Prozent"><rect x="${8 + i * 47}" y="0" width="44" height="196" fill="transparent"/><rect x="${13 + i * 47}" y="${y(RATE[i])}" width="34" height="${164 - y(RATE[i])}" class="fd rand s"/>${T(30 + i * 47, y(RATE[i]) - 6, zahl(RATE[i], 1), "mitte fett hof")}${T(30 + i * 47, 184, j, "klein mitte")}</g>`).join("")}`);
        const z = zeile(el);
        const nimm = (i) => { $$(s, ".s").forEach((r, j) => r.setAttribute("class", `${j === i ? "fa" : "fd"} rand s`)); z.innerHTML = `${JAHRE[i]}: <b>${zahl(RATE[i], 1)} %</b>. Aus 100 Euro wurden im Schnitt ${zahl(100 + RATE[i], 2)} Euro.`; };
        $$(s, ".tipp").forEach((g, i) => { g.addEventListener("click", () => nimm(i)); g.addEventListener("keydown", (e) => { if (e.key === "Enter") nimm(i); }); });
        nimm(3);
        zeile(el, "Punktlinie: Ziel der Zentralbank, 2 %. Tipp auf ein Jahr.");
      },
    },
    {
      h: "Weniger Inflation heißt nicht billiger",
      t: ["Die Inflation ist ein Tempo, kein Preis. Fährt ein Auto erst 86 und dann 29, ist es langsamer. Es fährt aber immer noch vorwärts.",
        "Genauso ist es mit den Preisen: Was 2020 noch 100 Euro gekostet hat, kostete 2025 im Schnitt 128 Euro. Wirklich billiger würde es erst bei einer Inflation unter null. Das nennt man Deflation."],
      g(el) {
        const x = (i) => 32 + i * 56, y = (v) => 156 - (v - 95) * 3.4;
        const s = bild(el, 340, 190, "Preisniveau 2020 bis 2025, Jahr 2020 ist 100", `<path class="ld" d="M20 156H330"/><path class="fa zart" d="M${INDEX.map((v, i) => `${x(i)} ${y(v)}`).join("L")}L${x(5)} 156L${x(0)} 156Z"/><path class="la fett" d="M${INDEX.map((v, i) => `${x(i)} ${y(v)}`).join("L")}"/>${INDEX.map((v, i) => T(x(i), 176, 2020 + i, "klein mitte")).join("")}<circle id="p" r="9" class="fb rand voll"/><text id="t" class="gross mitte"></text>`);
        const z = zeile(el);
        regler(el, { name: "Jahr", min: 0, max: 5, wert: 5, text: (i) => 2020 + i }, (i) => {
          setze($(s, "#p"), { cx: x(i), cy: y(INDEX[i]) }); setze($(s, "#t"), { x: Math.min(290, Math.max(40, x(i))), y: Math.max(22, y(INDEX[i]) - 16) });
          $(s, "#t").textContent = `${Math.round(INDEX[i])} €`;
          z.innerHTML = `Der 100-Euro-Einkauf von 2020 kostet <b>${zahl(INDEX[i], 2)} Euro</b>.`;
        });
      },
    },
    {
      h: "Was mit Erspartem passiert",
      t: ["Liegt Geld ohne Zinsen herum, steht am Konto immer dieselbe Zahl. Man bekommt aber jedes Jahr ein bisschen weniger dafür.",
        "Faustregel zum Merken: 70 geteilt durch die Inflation ergibt ungefähr die Jahre, bis das Geld nur mehr halb so viel wert ist. Bei zwei Prozent sind das 35 Jahre, bei sieben nur zehn."],
      g(el) {
        let r = 2, j = 10;
        const s = bild(el, 340, 146, "Geldschein, dessen Kaufkraft schrumpft", `<rect x="50" y="10" width="240" height="120" rx="6" class="leer"/><g id="g"><rect x="-120" y="-60" width="240" height="120" rx="6" class="fa rand"/><circle r="36" class="fp rand"/><rect x="-106" y="-46" width="30" height="16" class="fp"/><rect x="76" y="30" width="30" height="16" class="fp"/></g><text id="t" x="170" y="77" class="gross mitte"></text>`);
        const z = zeile(el);
        const mal = () => { const w = 100 / (1 + r / 100) ** j; setze($(s, "#g"), { transform: `translate(170 70) scale(${Math.sqrt(w / 100)})` }); setze($(s, "#t"), { y: w < 25 ? 118 : 77 }); $(s, "#t").textContent = `${Math.round(w)} €`; z.innerHTML = `100 Euro kaufen nach ${j} ${j === 1 ? "Jahr" : "Jahren"} so viel wie heute <b>${Math.round(w)} Euro</b>.`; };
        regler(el, { name: "Inflation pro Jahr", min: 0, max: 10, schritt: 0.5, wert: 2, text: (w) => `${zahl(w, 1)} %` }, (w) => { r = w; mal(); });
        regler(el, { name: "Zeit", min: 0, max: 40, wert: 10, text: (w) => `${w} ${w === 1 ? "Jahr" : "Jahre"}` }, (w) => { j = w; mal(); });
      },
    },
  ],
  merk: "Inflation ist das Tempo, mit dem Preise steigen. Sinkt sie, steigen die Preise nur langsamer. Billiger wird es erst unter null.",
  frage: {
    f: "Die Inflation fällt von 8 auf 3 Prozent. Was passiert mit den Preisen?",
    a: ["Sie steigen weiter, nur langsamer", "Sie fallen um 5 Prozent", "Sie bleiben gleich"],
    r: 0, w: "Drei Prozent Inflation heißt immer noch: Alles wird im Schnitt um drei Prozent teurer.",
  },
  quellen: [
    ["Statistik Austria: Inflation 2025", "https://www.statistik.at/fileadmin/announcement/2026/01/20260119VPIJahr2025.pdf"],
    ["Statistik Austria: Indexwerte 2021 bis 2025", "https://www.statistik.at/fileadmin/pages/214/Tabellen_1-6_Pressemappe.pdf"],
    ["WKO: Inflation in Österreich seit 2006", "https://www.wko.at/oe/statistik/jahrbuch/k6.pdf"],
    ["Statistik Austria: Revision des Warenkorbs", "https://www.statistik.at/fileadmin/pages/214/STATjournal-3-2026_FA_VPI-HVPI-Rev_barrierefrei.pdf"],
  ],
};
