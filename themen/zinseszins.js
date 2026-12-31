import { $, $$, bild, zeile, regler, wahl, knopf, setze, zahl, T } from "../grafik.js";

const euro = (n) => zahl(Math.round(n)).replace(/\s/g, "."), jahre = (n) => `${n} ${n === 1 ? "Jahr" : "Jahre"}`, nach = (n) => `${n} ${n === 1 ? "Jahr" : "Jahren"}`;

export const karte = {
  id: "zinseszins", kat: "geld", titel: "Wie funktioniert der Zinseszins?", kurz: "Zinseszins",
  deckel: [1, 2, 4, 8].map((n, i) => Array.from({ length: n }, (_, k) => `<rect x="${17 + i * 42}" y="${162 - k * 18}" width="40" height="18" rx="6" class="${k >= n / 2 && i ? "fa" : "fc"} rand"/>`).join("")).join(""),
};

export default {
  einstieg: "Fünf Prozent Zinsen klingen nach wenig. Lässt man sie liegen, wird aus 1.000 Euro mit der Zeit trotzdem ein Vielfaches. Das Bauchgefühl verschätzt sich dabei leicht.",
  schaetz: { f: "Du legst 1.000 Euro für 40 Jahre zu fünf Prozent an und rührst nichts an. Wie viel ist es am Ende?", min: 1000, max: 15000, schritt: 10, r: 7040, e: "Euro", w: "Ohne Zinseszins wären es nur 3.000 Euro: die 1.000 vom Anfang und 40-mal 50 Euro Zinsen. Den Rest bringen Zinsen auf Zinsen." },
  schritte: [
    {
      h: "Zinsen bekommen selbst Zinsen",
      t: ["Du legst 100 Euro zu fünf Prozent an. Nach einem Jahr sind es 105. Im zweiten Jahr bekommst du die fünf Prozent nicht nur für die 100 Euro, sondern auch für die fünf Euro Zinsen.",
        "Das sind gerade einmal 25 Cent extra. Aber dieser Zusatz wächst jedes Jahr mit, weil auch er wieder Zinsen bringt. Wie ein Schneeball, der beim Rollen immer mehr Schnee mitnimmt."],
      g(el) {
        const y = (x) => 74 + (x - 10) * 0.34, tanne = (x, h) => `<path class="fp rand" d="M${x} ${y(x) - h}L${x + h * 0.32} ${y(x) - 6}H${x - h * 0.32}Z"/><path class="lt dick" d="M${x} ${y(x) - 6}V${y(x) + 2}"/>`;
        const s = bild(el, 340, 204, "Schneeball rollt einen Hang hinunter und wächst", `${tanne(152, 42)}${tanne(226, 34)}<path class="fd rand" d="M4 ${y(4)}L336 ${y(336)}V200H4Z"/><g id="b"><circle id="b3" class="fa rand"/><circle id="b2" class="fc rand"/><circle id="b1" r="16" class="fb rand"/></g>${[["b", "Startgeld"], ["c", "Zinsen"], ["a", "Zinsen auf Zinsen"]].map(([f, t], i) => `<circle cx="194" cy="${14 + i * 20}" r="7" class="f${f} rand voll"/>${T(207, 18 + i * 20, t, "klein")}`).join("")}`);
        const z = zeile(el);
        regler(el, { name: "Zeit", min: 0, max: 40, wert: 10, text: jahre }, (j) => {
          const K = 1.05 ** j, r = 16 * Math.sqrt(K), x = 34 + j * 6.2;
          setze($(s, "#b"), { transform: `translate(${x + r * 0.32} ${y(x) - r * 0.95})` }); setze($(s, "#b3"), { r }); setze($(s, "#b2"), { r: 16 * Math.sqrt(1 + 0.05 * j) });
          z.innerHTML = j ? `Aus 100 Euro werden <b>${zahl(K * 100, 2)} Euro</b>. Davon sind ${zahl((K - 1 - 0.05 * j) * 100, 2)} Euro Zinsen auf Zinsen.` : "Am Anfang liegen <b>100 Euro</b> da.";
        });
        zeile(el, "Gerechnet mit 5 % im Jahr, ohne Steuer und Gebühren.");
      },
    },
    {
      h: "Erst flach, dann steil",
      t: ["Lässt man sich die Zinsen jedes Jahr auszahlen, wächst das Ganze gleichmäßig. Lässt man sie liegen, wird der Zuwachs von Jahr zu Jahr größer. Am Anfang sieht man davon fast nichts.",
        "Deshalb zählt die Zeit so viel. Aus 1.000 Euro werden bei fünf Prozent in 20 Jahren rund 2.650 Euro. In 40 Jahren sind es nicht doppelt so viel, sondern rund 7.040."],
      g(el) {
        let p = 5, J = 40; const B = 184, M = 11;
        const s = bild(el, 340, 208, "Münztürme alle fünf Jahre", `<g id="g"></g><path class="lt dick" d="M10 ${B}H330"/>${[0, 10, 20, 30, 40].map((j) => T(33 + j * 7, 202, j, "klein mitte")).join("")}<text id="t" x="14" y="30" class="gross"></text><text id="u" x="14" y="50" class="klein"></text>`);
        const z = zeile(el);
        const mal = () => {
          const q = 1 + p / 100, K = 1000 * q ** J, e = 10 * p * J;
          $(s, "#g").innerHTML = Array.from({ length: 9 }, (_, i) => {
            const j = i * 5, x = 20 + i * 35, h = [1, (p / 100) * j, q ** j - 1 - (p / 100) * j].map((v) => v * M), H = h[0] + h[1] + h[2]; let y = B;
            return `<g opacity="${j <= J ? 1 : 0.2}">${h.map((v, k) => { y -= v; return v > 0.05 ? `<rect x="${x}" y="${y.toFixed(1)}" width="26" height="${v.toFixed(1)}" class="f${"bca"[k]} rand"/>` : ""; }).join("")}<path class="lt" opacity=".45" d="${Array.from({ length: Math.ceil(H / 5.5) }, (_, k) => (k ? `M${x} ${B - k * 5.5}h26` : "")).join("")}"/></g>`;
          }).join("");
          $(s, "#t").textContent = `${euro(K)} €`; $(s, "#u").textContent = J ? `nach ${nach(J)}` : "am Anfang";
          z.innerHTML = J ? `Start 1.000, Zinsen ${euro(e)}, Zinsen auf Zinsen <b>${euro(K - 1000 - e)} Euro</b>.` : "Noch gibt es keine Zinsen.";
        };
        regler(el, { name: "Zinssatz", min: 1, max: 7, schritt: 0.5, wert: 5, text: (w) => `${zahl(w, 1)} %` }, (w) => { p = w; mal(); });
        regler(el, { name: "Zeit", min: 0, max: 40, schritt: 5, wert: 30, text: jahre }, (w) => { J = w; mal(); });
        zeile(el, "Farben wie beim Schneeball. Ohne Steuer und Gebühren.");
      },
    },
    {
      h: "Die Faustregel mit 72",
      t: ["Wann hat sich Geld verdoppelt? Dafür reicht Kopfrechnen: 72 geteilt durch den Zinssatz. Bei sechs Prozent sind das zwölf Jahre, bei zwei Prozent 36. Am besten passt die Regel zwischen etwa drei und zehn Prozent.",
        "Danach geht es von vorne los, nur von einem höheren Stand aus. Jede Verdopplung bringt mehr dazu als alle früheren zusammen. Drück den Knopf und schau, wie schnell das Brett voll ist."],
      g(el) {
        let p = 6, n = 2; const d = [[1, 1], [2, 1], [2, 2], [4, 2], [4, 4], [8, 4], [8, 8], [16, 8]];
        const f = Array.from({ length: 128 }, (_, i) => { const c = i % 16, r = Math.floor(i / 16); return [27 + c * 19, 150 - r * 19, d.findIndex(([a, b]) => c < a && r < b)]; });
        const s = bild(el, 340, 170, "Münzbrett, das sich mit jeder Verdopplung füllt", `<rect x="12" y="2" width="316" height="164" rx="8" class="fgp rand"/><g class="voll">${f.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" class="m"/>`).join("")}</g>`);
        const z = zeile(el);
        const mal = () => {
          $$(s, ".m").forEach((c, i) => { const l = f[i][2]; setze(c, { class: `m ${l > n ? "fd" : l === n && n ? "fa rand" : "fc rand"}`, r: l > n ? 3 : 8 }); });
          const j = 72 / p, g = Math.log(2) / Math.log(1 + p / 100);
          z.innerHTML = `Eine Verdopplung dauert rund <b>${zahl(j, j % 1 ? 1 : 0)} Jahre</b>, genau ${zahl(g, 1)}. ${n ? `Nach ${zahl(j * n)} Jahren ist es das <b>${2 ** n}-Fache</b>.` : "Los geht es mit einer Münze."}`;
        };
        regler(el, { name: "Zinssatz", min: 2, max: 12, wert: 6, text: (w) => `${w} %` }, (w) => { p = w; mal(); });
        const k = knopf(el, "Einmal verdoppeln", () => { n = (n + 1) % 8; k.textContent = n === 7 ? "Von vorne" : "Einmal verdoppeln"; mal(); });
      },
    },
    {
      h: "Gegen dich arbeitet er genauso",
      t: ["Bei Schulden läuft dieselbe Rechnung. Fürs Überziehen des Kontos verlangten Banken in Österreich laut Arbeiterkammer im Februar 2023 zwischen 6,8 und 13,25 Prozent. Bei zwölf Prozent verdoppelt sich eine Schuld in rund sechs Jahren, wenn man nichts zurückzahlt.",
        "Auch die Inflation wirkt so, nur leiser. Steigen die Preise jedes Jahr um drei Prozent, bekommt man für dasselbe Geld nach etwa 24 Jahren nur mehr halb so viel."],
      g(el) {
        let a = 0, J = 6;
        const semmel = (x, y) => `<g transform="translate(${x} ${y})"><circle r="25" class="fc rand"/><circle r="4" class="fl"/>${[0, 72, 144, 216, 288].map((w) => `<path class="lt" transform="rotate(${w})" d="M0 -4Q12 -8 9 -23"/>`).join("")}</g>`, ort = Array.from({ length: 10 }, (_, i) => [42 + (i % 5) * 64, 52 + Math.floor(i / 5) * 70]);
        const s = bild(el, 340, 190, "Schuldenkugel am Bein oder Semmeln", `<g class="sz"><path class="lt dick" d="M6 180H334"/><circle cx="52" cy="76" r="13" class="fb rand"/><path class="lt sehrfett" d="M52 94V136L40 176M52 136L64 176M52 102L34 122M52 102L70 122"/><path id="ke" class="lt fett punktiert"/><g id="ku"><circle id="k2" class="fa rand"/><circle id="k1" class="fb rand"/></g><text id="ks" x="328" y="34" class="gross ende"></text></g>
          <g class="sz"><clipPath id="zins-semmel"><rect id="cl" y="0" height="190"/></clipPath>${ort.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="25" class="leer"/>`).join("")}<g id="ga"></g><g id="te" clip-path="url(#zins-semmel)"></g>${T(170, 176, "für dasselbe Geld", "mitte")}</g>`);
        const z = zeile(el);
        const mal = () => {
          $$(s, ".sz").forEach((g, i) => setze(g, { opacity: i === a ? 1 : 0 }));
          const S = 1.12 ** J, r = 14 * Math.sqrt(S), cx = 112 + r, n = 10 / 1.03 ** J, g = Math.floor(n + 1e-9);
          setze($(s, "#ku"), { transform: `translate(${cx} ${180 - r})` }); setze($(s, "#k2"), { r }); setze($(s, "#k1"), { r: 14 }); setze($(s, "#ke"), { d: `M66 172Q90 184 ${cx - r * 0.8} ${180 - r * 0.6}` }); $(s, "#ks").textContent = a ? "" : `${euro(1000 * S)} €`;
          $(s, "#ga").innerHTML = ort.slice(0, g).map(([x, y]) => semmel(x, y)).join(""); $(s, "#te").innerHTML = g < 10 ? semmel(...ort[g]) : ""; if (g < 10) setze($(s, "#cl"), { x: ort[g][0] - 27, width: 54 * (n - g) });
          z.innerHTML = a ? `Bei 3 % Inflation bekommst du nach ${nach(J)} statt zehn Semmeln nur mehr <b>${zahl(n, 1)}</b>.` : `Aus 1.000 Euro Schulden werden bei 12 % nach ${nach(J)} <b>${euro(1000 * S)} Euro</b>.`;
        };
        wahl(el, ["Schulden", "Inflation"], (i) => { a = i; mal(); });
        regler(el, { name: "Zeit", min: 0, max: 24, wert: 6, text: jahre }, (w) => { J = w; mal(); });
        zeile(el, "Vereinfachtes Beispiel mit jährlicher Verzinsung.");
      },
    },
  ],
  paare: [["Zinseszins", "Zinsen auf bereits gutgeschriebene Zinsen"], ["72er-Regel", "schätzt die Zeit bis zur Verdopplung"], ["Zinsen auszahlen", "das Geld wächst nur gleichmäßig"], ["Inflation", "lässt die Kaufkraft Jahr für Jahr schrumpfen"]],
  merk: "Zinsen, die liegen bleiben, bringen selbst Zinsen. Deshalb wächst Geld zuerst langsam und dann immer schneller. Schulden machen es genauso.",
  frage: { f: "Bei sechs Prozent verdoppelt sich Geld in rund zwölf Jahren. Was wird in 36 Jahren aus 1.000 Euro?", a: ["Rund 3.000 Euro", "Rund 8.000 Euro", "Rund 6.000 Euro"], r: 1, w: "36 Jahre sind drei Verdopplungen: erst 2.000, dann 4.000, dann 8.000 Euro." },
  quellen: [["ING: 72er-Regel", "https://www.ing.de/wissen/72er-regel/"], ["Volksbanken Raiffeisenbanken: 72er-Regel", "https://www.vr.de/privatkunden/unsere-produkte/geldanlage/72er-regel.html"], ["Bankdaten: Zinseszins", "https://www.bankdaten.de/ratgeber/zinseszins.html"], ["VOL.AT: Hohe Kosten bei Kontoüberziehungen", "https://www.vol.at/girokonten-im-test-hohe-kosten-bei-kontoueberziehungen/7914448"], ["Alle Beträge und Laufzeiten: eigene Rechnung", ""]],
};
