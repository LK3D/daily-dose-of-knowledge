import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, zahl, grenze, ruhig, T } from "../grafik.js";

const JAHRE = [2019, 2020, 2021, 2022, 2023, 2024, 2025], RATE = [1.5, 1.4, 2.8, 8.6, 7.8, 2.9, 3.6], INDEX = [100, 102.8, 111.6, 120.3, 123.8, 128.2];

export const karte = {
  id: "inflation", kat: "geld", titel: "Was ist Inflation?", kurz: "Inflation",
  deckel: `<path class="fb rand" d="M30 76H170L154 172H46Z"/><path class="lt fett" d="M62 76L88 26M138 76L112 26"/><path class="lt dick" d="M68 96L74 154M100 96V154M132 96L126 154"/><path class="fa rand" d="M100 8L128 42H112V70H88V42H72Z"/>`,
};

export default {
  einstieg: "Die Inflation sinkt, und trotzdem wird nichts billiger. Klingt nach einem Widerspruch, ist aber keiner.",
  schaetz: { f: "Ein Einkauf hat 2020 genau 100 Euro gekostet. Wie viel kostete derselbe Einkauf 2025 im Schnitt?", min: 100, max: 160, schritt: 1, r: 128, e: "Euro", w: "Rund 128 Euro. In fünf Jahren sind die Preise in Österreich im Schnitt um 28 Prozent gestiegen." },
  schritte: [
    {
      h: "Ein Einkaufskorb als Maßstab",
      t: ["Inflation heißt: Das Leben wird im Schnitt teurer. Um das zu messen, füllt die Statistik Austria einen gedachten Warenkorb mit allem, wofür Haushalte Geld ausgeben, und vergleicht jeden Monat die Preise.",
        "Nicht alles zählt gleich viel. Wofür wir viel ausgeben, das hat mehr Gewicht. Im Beispiel geht die Hälfte des Geldes fürs Wohnen drauf, deshalb schlägt es am stärksten durch."],
      g(el) {
        const art = [["Wohnen", 0.5, "a", 62], ["Essen", 0.3, "b", 170], ["Freizeit", 0.2, "c", 278]], plus = [10, 0, 0];
        const ding = [
          `<path class="fp rand" d="M-24 0V-34H24V0Z"/><path class="fa rand" d="M-34 -32L0 -62L34 -32Z"/><rect x="13" y="-60" width="8" height="16" class="fa rand"/><rect x="-16" y="-24" width="13" height="24" class="fa rand"/><rect x="5" y="-24" width="12" height="11" class="fc rand"/>`,
          `<path class="fb rand" d="M-20 0V-40H8V0ZM-20 -40L-13 -55H1L8 -40"/><path class="lt" d="M-13 -55V-60H1V-55"/><rect x="-14" y="-30" width="16" height="16" class="fp"/><path class="fc rand" d="M10 0C2 -10 6 -24 18 -22C30 -24 34 -10 26 0Q18 3 10 0Z"/><path class="lt dick" d="M18 -22Q18 -29 24 -31"/>`,
          `<circle cx="-6" cy="-25" r="25" class="fc rand"/><path class="lt" d="M-6 -50V0M-31 -25H19M-24 -43Q-6 -25 -24 -7M12 -43Q-6 -25 12 -7"/>`];
        const s = bild(el, 340, 216, "Supermarktregal mit Preisschildern und darunter der Einkaufskorb als Balken", `
          <rect x="4" y="78" width="332" height="10" class="fl"/>${art.map(([n, , , x], i) => `<g class="d"><rect x="${x - 52}" y="8" width="104" height="122" fill="transparent"/><g transform="translate(${x} 78)">${ding[i]}</g><rect x="${x - 44}" y="84" width="88" height="42" rx="4" class="fp rand sch"/>${T(x, 101, n, "klein mitte")}<text x="${x}" y="119" class="mitte fett pr"></text></g>`).join("")}
          <g id="b"></g><path class="lt punktiert" d="M257 140V152M257 200V210"/>${T(251, 212, "vorher", "klein ende")}`);
        const z = zeile(el);
        const mal = () => {
          let x = 5;
          $(s, "#b").innerHTML = art.map(([n, g, f], i) => { const b = 252 * g * (1 + plus[i] / 100), t = `<rect x="${x}" y="154" width="${b}" height="42" class="f${f} rand"/>${T(x + b / 2, 180, n, `klein mitte auf${f}`)}`; x += b; return t; }).join("");
          $$(s, ".pr").forEach((t, i) => { t.textContent = `+${plus[i]} %`; });
          const p = zahl(art.reduce((su, [, g], i) => su + g * plus[i], 0), 1);
          z.innerHTML = p === zahl(0, 1) ? "Alles kostet so viel wie vorher. Tipp auf eine Ware, dann wird sie teurer." : `Der ganze Korb wird um <b>${p} %</b> teurer.`;
        };
        tippbar(s, ".d", (i) => { plus[i] = (plus[i] + 10) % 40; mal(); }); mal();
        zeile(el, "Jeder Tipp macht die Ware um 10 % teurer, nach 30 % geht es von vorne los. Vereinfachtes Beispiel, nicht die echten Gewichte.");
      },
    },
    {
      h: "So war es in Österreich",
      t: ["Von 2006 bis 2020 lag die Teuerung meist bei rund zwei Prozent oder darunter. 2022 kam der große Sprung auf 8,6 Prozent, vor allem durch teure Energie.",
        "2023 waren es noch 7,8 Prozent, 2024 nur mehr 2,9. 2025 stieg der Wert wieder auf 3,6 Prozent. Die Europäische Zentralbank strebt zwei Prozent an."],
      g(el) {
        const y = (r) => 164 - r * 16.5;
        const s = bild(el, 340, 196, "Jährliche Inflation in Österreich 2019 bis 2025 in Prozent", `<path class="lb dick punktiert" d="M8 ${y(2)}H334"/>
          ${JAHRE.map((j, i) => { const x = 30 + i * 47, o = y(RATE[i]); return `<g class="j" aria-label="${j}: ${zahl(RATE[i], 1)} Prozent"><rect x="${x - 22}" y="0" width="44" height="196" fill="transparent"/><path d="M${x - 17} 164V${o + 9}L${x} ${o}L${x + 17} ${o + 9}V164Z" class="fd rand s"/><circle cx="${x}" cy="${o + 9}" r="2.600" class="fp rand"/>${T(x, o - 6, zahl(RATE[i], 1), "mitte fett hof")}${T(x, 184, j, "klein mitte")}</g>`; }).join("")}`);
        const z = zeile(el);
        const nimm = (i) => { $$(s, ".s").forEach((r, j) => r.setAttribute("class", `${j === i ? "fa" : "fd"} rand s`)); z.innerHTML = `${JAHRE[i]}: <b>${zahl(RATE[i], 1)} %</b>. Aus 100 Euro wurden im Schnitt ${zahl(100 + RATE[i], 2)} Euro.`; };
        tippbar(s, ".j", nimm); nimm(3);
        zeile(el, "Punktlinie: Ziel der Zentralbank, 2 %. Tipp auf ein Jahr.");
      },
    },
    {
      h: "Weniger Inflation heißt nicht billiger",
      t: ["Die Inflation ist ein Tempo, kein Preis. Fährt ein Auto erst 86 und dann 29, ist es langsamer. Es fährt aber immer noch vorwärts.",
        "Genauso ist es mit den Preisen: Was 2020 noch 100 Euro gekostet hat, kostete 2025 im Schnitt 128 Euro. Wirklich billiger würde es erst bei einer Inflation unter null. Das nennt man Deflation."],
      g(el) {
        const x = (i) => 32 + i * 56, y = (v) => 186 - (v - 95) * 3.1, hoehe = (q) => { const i = Math.min(4, Math.floor(q)); return y(INDEX[i] + (INDEX[i + 1] - INDEX[i]) * (q - i)); };
        const strasse = `M-10 ${y(99)}L${INDEX.map((v, i) => `${x(i)} ${y(v)}`).join("L")}L350 ${y(131)}`;
        const s = bild(el, 340, 218, "Ein Auto fährt die Preisstraße hinauf, der Tacho zeigt die Inflation", `<g class="zu"></g>
          <path class="fd" d="${strasse}V218H-10Z"/><path class="lt sehrfett" d="${strasse}"/><path class="lp punktiert" d="${strasse}"/>${INDEX.map((v, i) => `<path class="ld" d="M${x(i)} ${y(v) + 8}V196"/>${T(x(i), 211, 2020 + i, "klein mitte")}`).join("")}
          <path class="fp rand" d="M22 52a44 44 0 0 1 88 0Z"/>${[0, 2, 4, 6, 8, 10].map((r) => { const w = Math.PI * (1 - r / 10); return `<path class="lt" d="M${(66 + 38 * Math.cos(w)).toFixed(1)} ${(52 - 38 * Math.sin(w)).toFixed(1)}L${(66 + 43 * Math.cos(w)).toFixed(1)} ${(52 - 43 * Math.sin(w)).toFixed(1)}"/>`; }).join("")}<path id="n" class="la fett" d="M0 0V-31"/><circle cx="66" cy="52" r="5" class="fl"/><text id="r" x="66" y="73" class="mitte fett"></text>${T(66, 89, "Inflation", "klein mitte")}
          <g id="p"><path class="fa rand" d="M-22 -6V-15Q-22 -18 -18 -18H-13L-7 -29H9L16 -18Q23 -17 23 -12V-6Z"/><path class="fp rand" d="M-8 -18L-4 -25H1V-18ZM5 -18V-25H7L11 -18Z"/><circle cx="-12" cy="-6" r="5.500" class="fl"/><circle cx="13" cy="-6" r="5.500" class="fl"/></g><text id="t" class="gross mitte hof"></text>`);
        const z = zeile(el); let ist = 0, soll = 0;
        const zeig = () => {
          const X = x(ist), Y = hoehe(ist), w = Math.atan2(hoehe(Math.min(5, ist + 0.15)) - hoehe(Math.max(0, ist - 0.15)), 56 * (Math.min(5, ist + 0.15) - Math.max(0, ist - 0.15))), i = Math.min(5, Math.floor(ist)), r = RATE[i + 1] + ((RATE[i + 2] ?? RATE[6]) - RATE[i + 1]) * (ist - i);
          setze($(s, "#p"), { transform: `translate(${X} ${Y - 3}) rotate(${(w * 180) / Math.PI})` }); setze($(s, "#t"), { x: grenze(X - 8, 40, 298), y: Y - 40 });
          setze($(s, "#n"), { transform: `translate(66 52) rotate(${r * 18 - 90})` });
        };
        regler(el, { name: "Jahr", min: 0, max: 5, wert: 0, text: (i) => 2020 + i }, (i) => {
          soll = i; if (ruhig()) { ist = i; zeig(); }
          $(s, "#t").textContent = `${Math.round(INDEX[i])} €`; $(s, "#r").textContent = `${zahl(RATE[i + 1], 1)} %`;
          z.innerHTML = `${i > 2 && RATE[i + 1] < RATE[i] ? "Langsamer, aber weiter bergauf: " : ""}Der 100-Euro-Einkauf von 2020 kostet <b>${zahl(INDEX[i], 2)} Euro</b>.`;
        });
        zeig(); lauf(el, () => { if (Math.abs(soll - ist) > 0.002) { ist += (soll - ist) * 0.14; zeig(); } });
        zeile(el, "Der Tacho zeigt das Tempo, die Straße zeigt die Preise.");
      },
    },
    {
      h: "Was mit Erspartem passiert",
      t: ["Liegt Geld ohne Zinsen herum, steht am Konto immer dieselbe Zahl. Man bekommt aber jedes Jahr ein bisschen weniger dafür.",
        "Faustregel zum Merken: 70 geteilt durch die Inflation ergibt ungefähr die Jahre, bis das Geld nur mehr halb so viel wert ist. Bei zwei Prozent sind das 35 Jahre, bei sieben nur zehn."],
      g(el) {
        const RATEN = [0, 2, 4, 7], X = (i) => 132 + (i % 5) * 42, Y = (i) => (i < 5 ? 26 : 96); let r = 2, j = 10;
        const sack = `<path class="fb rand" d="M3 6Q-3 -12 9 -14Q15 -8 11 6ZM17 6V-10H25V6Z"/><path class="fc rand" d="M0 2H32L30 46H2Z"/><path class="lt dick" d="M10 12Q10 22 16 22T22 12"/>`;
        const s = bild(el, 340, 172, "Sparschwein mit 100 Euro und daneben zehn Einkaufssackerl, die weniger werden", `
          <path class="fa rand" d="M28 118L31 138H43L45 122ZM76 122L78 138H90L92 116Z"/><path class="lt dick" d="M14 78Q4 74 8 64T16 66"/><path class="fa rand" d="M12 86C12 56 36 44 60 44Q70 44 78 47L92 36L94 56Q102 62 105 72H113V94H104C96 116 80 126 58 126C34 126 12 114 12 86Z"/><circle cx="92" cy="70" r="3" class="fl"/><path class="lt fett" d="M42 52H66"/><circle cx="54" cy="30" r="13" class="fc rand voll"/>${T(54, 35, "€", "mitte fett aufc")}${T(54, 94, "100 €", "mittel mitte fett aufa")}${T(60, 162, "am Konto", "klein mitte")}
          <clipPath id="inflation-kl"><rect id="k" x="-6" width="48" height="80"/></clipPath>${Array.from({ length: 10 }, (_, i) => `<g transform="translate(${X(i)} ${Y(i)})"><path class="leer" d="M0 2H32L30 46H2Z"/><g class="v">${sack}</g></g>`).join("")}${T(232, 162, "so viel bekommst du dafür", "klein mitte")}`);
        const z = zeile(el);
        const mal = () => {
          const w = 100 / (1 + r / 100) ** j, voll = Math.floor(w / 10 + 1e-9), rest = w / 10 - voll;
          $$(s, ".v").forEach((g, i) => { setze(g, { opacity: i < voll || (i === voll && rest > 0.03) ? 1 : 0 }); if (i === voll) g.setAttribute("clip-path", "url(#inflation-kl)"); else g.removeAttribute("clip-path"); });
          setze($(s, "#k"), { y: 47 - rest * 62 });
          z.innerHTML = !r ? "Ohne Inflation bekommst du immer <b>gleich viel</b> für dein Geld." : j ? `Bei ${r} % Inflation kaufst du nach ${j} ${j === 1 ? "Jahr" : "Jahren"} mit 100 Euro nur mehr so viel wie heute mit <b>${Math.round(w)} Euro</b>.` : "Heute bekommst du für 100 Euro <b>zehn volle Sackerl</b>.";
        };
        wahl(el, RATEN.map((x) => `${x} %`), (i) => { r = RATEN[i]; mal(); }, 1);
        regler(el, { name: "Zeit", min: 0, max: 40, wert: 10, text: (w) => `${w} ${w === 1 ? "Jahr" : "Jahre"}` }, (w) => { j = w; mal(); });
        zeile(el, "Die Knöpfe stellen die Inflation pro Jahr ein, gerechnet ohne Zinsen.");
      },
    },
  ],
  paare: [["Inflation", "Das Tempo, mit dem die Preise steigen"], ["Deflation", "Preise fallen, die Teuerung ist unter null"], ["Warenkorb", "Gedachter Einkauf, an dem man Preise misst"], ["Zwei Prozent", "Dieses Ziel hat die Europäische Zentralbank"]],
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
    ["Europäische Zentralbank: Preisstabilitätsziel", "https://www.ecb.europa.eu/mopo/strategy/strategy-review/html/price-stability-objective.de.html"],
    ["Statistik Austria: Revision des Warenkorbs", "https://www.statistik.at/fileadmin/pages/214/STATjournal-3-2026_FA_VPI-HVPI-Rev_barrierefrei.pdf"],
  ],
};
