import { $, $$, bild, zeile, regler, wahl, setze, tippbar, zahl, T } from "../grafik.js";

const euro = (x, y, r = 11, f = "fc") => `<g transform="translate(${x} ${y})"><circle r="${r}" class="${f} rand voll"/><path class="lt dick" transform="scale(${r / 11})" d="M4.500 -4.500A6 6 0 1 0 4.500 4.500M-7 -1.500H1M-7 1.500H1"/></g>`;
const semmel = (f = "fc") => `<ellipse rx="19" ry="12" class="${f} rand"/><path class="lt" d="M0 -2Q-8 -10 -13 -8M0 -2Q2 -10 8 -11M0 -2Q10 -4 17 0M0 -2Q4 6 2 11M0 -2Q-9 2 -15 6"/>`;
const haus = (x, y, b, h, f) => `<path class="${f} rand" d="M${x} ${y + 16}L${x + b / 2} ${y}L${x + b} ${y + 16}V${y + h}H${x}Z"/>`;

export const karte = {
  id: "bip", kat: "geld", titel: "Was sagt das BIP eigentlich?", kurz: "BIP",
  deckel: `<circle cx="52" cy="26" r="11" class="fd rand"/><circle cx="74" cy="18" r="8" class="fd rand"/><path class="fd rand" d="M34 46H58V110H34Z"/><path class="fb rand" d="M16 176V96L58 74V96L100 74V96L142 74V96L184 74V176Z"/><path class="fp rand" d="M30 118H52V136H30ZM30 146H52V164H30Z"/><circle cx="124" cy="132" r="48" class="fc rand"/><path class="lt sehrfett" d="M144 112A28 28 0 1 0 144 152M88 125H128M88 139H128"/>`,
};

export default {
  einstieg: "Steigt es, freuen sich die Nachrichten. Sinkt es, reden alle von einer Rezession. Aber was zählt das BIP da eigentlich zusammen, und was lässt es aus?",
  schaetz: { f: "Teilt man Österreichs BIP von 2025 durch alle Einwohner: Wie viele Euro kommen auf eine Person?", min: 10000, max: 100000, schritt: 100, r: 56300, e: "Euro", w: "Rund 56.300 Euro. Das ist kein Lohn, sondern Wirtschaftsleistung, geteilt durch alle vom Baby bis zur Uroma." },
  schritte: [
    {
      h: "Alles, was im Land entsteht",
      t: ["BIP heißt Bruttoinlandsprodukt. Es zählt zusammen, was alle Waren und Dienstleistungen wert sind, die in einem Jahr im Land entstehen: Semmeln, Haarschnitte, Skikurse, Operationen. In Österreich waren das 2025 rund 518 Milliarden Euro.",
        "Es zählt der Ort, nicht der Pass. Wer aus Bratislava zum Arbeiten nach Wien pendelt, trägt zum österreichischen BIP bei. Wer aus Vorarlberg in die Schweiz pendelt, zum Schweizer."],
      g(el) {
        const d = [["Bäckerei", 3, 6, 46, `<g transform="scale(.8)">${semmel()}</g>`], ["Friseur", 2, 114, 46, `<circle cx="-9" cy="10" r="5" class="lt dick"/><circle cx="9" cy="10" r="5" class="lt dick"/><path class="lt dick" d="M-6 6L8 -13M6 6L-8 -13"/>`], ["Skischule", 4, 6, 134, `<path class="lt fett" d="M-8 13V-9q0 -5 -4 -6M4 13V-9q0 -5 -4 -6"/><path class="lt" d="M13 13V-13M9 9H17"/>`], ["Spital", 5, 114, 134, `<path class="fa rand" d="M-5 -14H5V-5H14V5H5V14H-5V5H-14V-5H-5Z"/>`], ["Fabrik", 6, 235, 90, `<path class="fd rand" d="M-22 14V-6L-10 -14V-6L2 -14V-6L14 -14V14Z"/><path class="fd rand" d="M14 14V-20H22V14Z"/>`]], an = new Set([0]);
        const s = bild(el, 340, 226, "Vier Betriebe im Inland und eine Fabrik hinter der Grenze", `<path class="lt dick punktiert" d="M222 40Q230 90 221 130T225 226"/><text id="t" x="8" y="26" class="gross"></text>${T(285, 78, "Ausland", "klein mitte")}
          ${d.map(([n, , x, y, i]) => `<g class="h">${haus(x, y, 100, 84, "fd")}<rect x="${x + 22}" y="${y + 20}" width="56" height="40" rx="3" class="fp rand"/><g transform="translate(${x + 50} ${y + 40})">${i}</g>${T(x + 50, y + 76, n, "klein mitte")}</g>`).join("")}`);
        const z = zeile(el);
        const mal = (i) => {
          const sum = [...an].reduce((a, j) => a + (j < 4 ? d[j][1] : 0), 0); $(s, "#t").textContent = `BIP: ${sum} Mio. €`;
          $$(s, ".h").forEach((g, j) => { setze(g.children[0], { class: `${an.has(j) ? (j < 4 ? "fb" : "fl") : "fd"} rand` }); setze(g.lastElementChild, { class: `klein mitte ${an.has(j) ? (j < 4 ? "aufb fett" : "aufl fett") : ""}` }); });
          z.innerHTML = i === 4 && an.has(4) ? "Die Fabrik steht <b>im Ausland</b>. Sie zählt nicht, auch wenn dort Leute von hier arbeiten." : an.has(i) ? `${d[i][0]} offen: <b>plus ${d[i][1]} Millionen</b> im Jahr.` : "Geschlossen. Was nicht erzeugt wird, zählt auch nicht.";
        };
        tippbar(s, ".h", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(i); }); mal(0);
        zeile(el, "Tipp auf die Betriebe, um aufzusperren. Erfundene Zahlen.");
      },
    },
    {
      h: "In der Semmel steckt schon das Mehl",
      t: ["Der Bauer verkauft Getreide an die Mühle, die Mühle Mehl an die Bäckerei, die Bäckerei Semmeln an dich. Zählt man alle Verkäufe zusammen, ist das Getreide dreimal dabei.",
        "Darum zählt bei jedem Betrieb nur der Mehrwert, also was er selbst neu dazugibt. Alle Mehrwerte zusammen ergeben genau den Preis der fertigen Semmel. Probier es mit einem anderen Preis."],
      g(el) {
        const f = ["a", "b", "c"], x = [10, 86, 162], N = ["Bauernhof", "Mühle", "Bäckerei"], K = 1.28, Y = 172; let art = 0, p = 60;
        const s = bild(el, 340, 224, "Drei Betriebe mit ihren Verkaufspreisen und rechts die Summe", `<path class="lt" d="M4 ${Y}H336"/><g id="g"></g><path id="l" class="lt punktiert"/>
          <g transform="translate(40 188)"><path class="lt dick" d="M0 12V-8"/>${[-6, 0, 6].map((y) => `<ellipse cx="-5" cy="${y}" rx="5" ry="3" class="fc rand voll" transform="rotate(35 -5 ${y})"/><ellipse cx="5" cy="${y}" rx="5" ry="3" class="fc rand voll" transform="rotate(-35 5 ${y})"/>`).join("")}</g>
          <path class="fp rand" d="M104 180Q116 174 128 180L132 200H100Z"/><path class="lt" d="M106 188H126"/><g transform="translate(192 190) scale(.85)">${semmel()}</g>${T(292, 194, "Summe", "mitte fett")}${N.map((n, i) => T(x[i] + 30, 219, n, "klein mitte")).join("")}`);
        const z = zeile(el);
        const mal = () => {
          const preis = [10, 20, p], vor = [0, 10, 20]; let o = "", y = Y;
          preis.forEach((v, i) => {
            const h = v * K, u = art ? vor[i] * K : 0, wert = v - (art ? vor[i] : 0);
            if (u) o += `<rect x="${x[i]}" y="${Y - u}" width="60" height="${u}" class="leer"/>`;
            o += `<rect x="${x[i]}" y="${Y - h}" width="60" height="${h - u}" class="f${f[i]} rand"/>${T(x[i] + 30, Y - h - 6, `${art ? "+" : ""}${wert}`, "mitte fett")}`;
            y -= wert * K; o += `<rect x="262" y="${y}" width="60" height="${wert * K}" class="f${f[i]} rand"/>`;
          });
          const sum = art ? p : 30 + p;
          $(s, "#g").innerHTML = `${o}${T(292, y - 8, `${sum} Cent`, "mittel mitte fett")}`; setze($(s, "#l"), { d: `M${x[2] + 62} ${Y - p * K}H336` });
          z.innerHTML = art ? `Summe <b>${sum} Cent</b>: genau der Preis der Semmel. So rechnet das BIP.` : `Summe <b>${sum} Cent</b>, dabei kostet die Semmel nur ${p}. Hier ist doppelt gezählt.`;
        };
        wahl(el, ["Alle Verkäufe", "Nur Mehrwert"], (i) => { art = i; mal(); });
        regler(el, { name: "Preis der Semmel", min: 40, max: 80, schritt: 5, wert: 60, text: (w) => `${w} Cent` }, (w) => { p = w; mal(); });
        zeile(el, "Vereinfachtes Beispiel mit erfundenen Preisen, ohne Steuern.");
      },
    },
    {
      h: "Mehr erzeugt oder nur teurer?",
      t: ["Steigen die Preise, wächst das BIP, auch wenn keine einzige Semmel mehr gebacken wird. Das ist der nominale Wert. Zieht man die Teuerung ab, bleibt der reale. 2025 war das BIP nominal um 3,6 Prozent höher, real nur um 0,7.",
        "Um Länder zu vergleichen, teilt man außerdem durch die Einwohner. Das BIP pro Kopf ist ein Durchschnitt und verrät nicht, wer wie viel davon hat."],
      g(el) {
        let menge = 10, preis = 120; const H = 0.92, Y = 178;
        const s = bild(el, 340, 208, "Münzstapel über den Semmeln, jeder Stapel ist so hoch wie der Preis", `<path class="lt" d="M4 ${Y}H336"/><g id="g"></g><text id="n" x="8" y="22" class="fett"></text><text id="r" x="332" y="22" class="ende fett"></text>`);
        const z = zeile(el);
        const mal = () => {
          const alt = 100 * H, neu = (preis - 100) * H; let o = "";
          for (let i = 0; i < menge; i++) {
            const x = 8 + i * 23.4, st = (y0, h, f) => { let a = `<rect x="${x}" y="${y0 - h}" width="20" height="${h}" class="${f} rand"/>`; for (let y = y0 - 9.2; y > y0 - h + 2; y -= 9.2) a += `<path class="lt" style="stroke-width:.7" d="M${x} ${y.toFixed(1)}h20"/>`; return a; };
            o += st(Y, alt, i < 10 ? "fd" : "fb") + (neu ? st(Y - alt, neu, "fa") : "") + `<g transform="translate(${x + 10} 192) scale(.52)">${semmel()}</g>`;
          }
          $(s, "#g").innerHTML = o; const nom = (menge * preis) / 100, p = (v) => `${v > 0 ? "+" : ""}${zahl(v)} %`;
          $(s, "#n").textContent = `nominal ${p(nom * 10 - 100)}`; $(s, "#r").textContent = `real ${p(menge * 10 - 100)}`;
          z.innerHTML = nom === 10 ? "Alles wie im Vorjahr: 10 Semmeln zu je 1 Euro." : preis === 100 ? "Gleicher Preis, mehr Semmeln: Nominal und real wachsen <b>gleich stark</b>." : `Nominal zählen <b>alle Münzen</b>, real nur die zum alten Preis, also <b>${zahl(menge, 2)} statt ${zahl(nom, 2)} Euro</b>.`;
        };
        regler(el, { name: "Preis pro Semmel", min: 100, max: 150, schritt: 10, wert: 120, text: (w) => `${zahl(w / 100, 2)} €` }, (w) => { preis = w; mal(); });
        regler(el, { name: "Gebackene Semmeln", min: 10, max: 14, wert: 10 }, (w) => { menge = w; mal(); });
        zeile(el, "Vereinfachtes Beispiel. Vorjahr: 10 Semmeln zu je 1 Euro.");
      },
    },
    {
      h: "Was das BIP nicht sieht",
      t: ["Gezählt wird vor allem, was einen Preis hat. Kochen, putzen oder die Oma daheim pflegen fehlt, obwohl es genauso Arbeit ist. Macht dasselbe ein bezahlter Dienst, zählt es plötzlich mit.",
        "Umweltschäden zieht niemand ab, und ein Wiederaufbau nach einer Zerstörung erhöht das BIP sogar. Es misst also die Wirtschaftsleistung, nicht wie gut es den Menschen geht."],
      g(el) {
        const r = [["Kochen", `<path class="fa rand" d="M-20 -8H20V10q0 6 -6 6H-14q-6 0 -6 -6Z"/><path class="lt dick" d="M-25 -8H25M-6 -14H6M-8 -22q4 -4 0 -9M4 -20q4 -4 0 -9"/>`], ["Putzen", `<path class="lt fett" d="M16 -28L-2 -2"/><path class="fa rand" d="M-8 -7L5 2L-2 16Q-14 14 -20 4Z"/><path class="fb rand" d="M6 -2H26L23 16H9Z"/>`], ["Kinder", `<path class="fb rand" d="M-22 0H-4V16H-22Z"/><path class="fa rand" d="M-2 0H16V16H-2Z"/><path class="fd rand" d="M-13 -18H5V-2H-13Z"/><circle cx="24" cy="8" r="8" class="fc rand voll"/>`], ["Pflege", `<path class="lt fett" d="M-27 -14V16M27 0V16"/><rect x="-27" y="0" width="54" height="9" class="fb rand"/><path class="fa rand" d="M-8 0Q8 -14 27 0Z"/><circle cx="-16" cy="-7" r="7" class="fp rand"/>`]], an = new Set(), p = [[14, 60], [112, 60], [14, 130], [112, 130]];
        const s = bild(el, 340, 226, "Haus mit vier Zimmern, daneben zwei Säulen für Arbeit und BIP", `<path class="fb rand" d="M2 62L112 8L222 62Z"/>${r.map(([n, i], j) => `<g class="z"><rect x="${p[j][0]}" y="${p[j][1]}" width="98" height="70" class="fp rand"/><g transform="translate(${p[j][0] + 44} ${p[j][1] + 35}) scale(.88)">${i}</g>${T(p[j][0] + 49, p[j][1] + 65, n, "klein mitte")}<g class="m">${euro(p[j][0] + 83, p[j][1] + 15)}</g></g>`).join("")}
          <path class="lt" d="M232 200H338"/><g id="g"></g>${T(258, 218, "Arbeit", "klein mitte")}${T(312, 218, "BIP", "klein mitte")}`);
        const z = zeile(el);
        const mal = () => {
          $$(s, ".z").forEach((g, i) => { setze(g.children[0], { class: `${an.has(i) ? "fd" : "fp"} rand` }); setze($(g, ".m"), { opacity: an.has(i) ? 1 : 0 }); setze(g.children[2], { class: `klein mitte ${an.has(i) ? "fett" : ""}` }); });
          const st = (x, n, f) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${166 - i * 34}" width="42" height="34" class="${f} rand"/>`).join("");
          $(s, "#g").innerHTML = st(237, 4, "fd") + st(291, an.size, "fc") + T(312, 192 - an.size * 34, `${an.size * 20} €`, "mitte fett");
          z.innerHTML = an.size ? `Immer noch <b>vier Stunden Arbeit</b>. Bezahlt sind davon ${an.size}, also stehen <b>${an.size * 20} Euro</b> im BIP.` : "Vier Stunden Arbeit, alles selbst gemacht. Im BIP steht <b>nichts</b>.";
        };
        tippbar(s, ".z", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(); }); mal();
        zeile(el, "Tipp auf ein Zimmer, um jemanden zu bezahlen. Erfunden: 20 Euro pro Stunde.");
      },
    },
  ],
  paare: [["Nominales BIP", "zu den Preisen des jeweiligen Jahres"], ["Reales BIP", "die Teuerung ist herausgerechnet"], ["Mehrwert", "was ein Betrieb selbst neu dazugibt"], ["BIP pro Kopf", "geteilt durch alle Einwohner"]],
  merk: "Das BIP zählt zusammen, was in einem Jahr im Land erzeugt und bezahlt wird. Es misst die Wirtschaftsleistung, nicht das Wohlergehen.",
  frage: { f: "Alle Preise steigen um fünf Prozent, erzeugt wird gleich viel wie vorher. Was passiert?", a: ["Nur das reale BIP steigt", "Nur das nominale BIP steigt", "Beide steigen um fünf Prozent"], r: 1, w: "Nominal zählt der höhere Preis mit. Real wird die Teuerung herausgerechnet, und mehr erzeugt wurde ja nicht." },
  quellen: [["Statistik Austria: Bruttoinlandsprodukt und Hauptaggregate", "https://www.statistik.at/statistiken/volkswirtschaft-und-oeffentliche-finanzen/volkswirtschaftliche-gesamtrechnungen/bruttoinlandsprodukt-und-hauptaggregate"], ["ORF: Wirtschaft im Vorjahr stärker gewachsen als gedacht (30. 9. 2026)", "https://orf.at/stories/3443672/"], ["bpb: Was taugt das Bruttoinlandsprodukt?", "https://www.bpb.de/themen/wirtschaft/wirtschaftspolitik/556253/die-maechtigste-zahl-der-welt-was-taugt-das-bruttoinlandsprodukt/"], ["bpb: Lexikon der Wirtschaft, Bruttoinlandsprodukt", "https://www.bpb.de/nachschlagen/lexika/lexikon-der-wirtschaft/18944/bruttoinlandsprodukt"], ["Beispiele mit Betrieben, Semmeln und Haushalt: eigene Rechnung mit erfundenen Zahlen", ""]],
};
