import { $, $$, bild, zeile, regler, wahl, setze, tippbar, pfeil, zahl, grenze, T } from "../grafik.js";

export const karte = {
  id: "inflation", kat: "geld", titel: "Was ist Inflation?", kurz: "Inflation",
  deckel: `<path class="fb rand" d="M30 76H170L154 172H46Z"/><path class="lt fett" d="M62 76L88 26M138 76L112 26"/><path class="lt dick" d="M68 96L74 154M100 96V154M132 96L126 154"/><path class="fa rand" d="M100 8L128 42H112V70H88V42H72Z"/>`,
};

// Österreich: Jahresinflation laut Statistik Austria, daraus die Kosten eines Einkaufs, der 2020 genau 100 Euro gekostet hat
const JAHRE = [2020, 2021, 2022, 2023, 2024, 2025], RATE = [1.4, 2.8, 8.6, 7.8, 2.9, 3.6], INDEX = [100, 102.8, 111.6, 120.3, 123.8, 128.2];

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Der Einkauf ist Farbe b, Geld ist c, alles Teurere ist a.
const brot = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="fc rand" d="M-15 0Q-18 -17 0 -17Q18 -17 15 0Z"/><path class="lt" d="M-6 -13l4 7M2 -14l4 7"/></g>`;
const korb = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="lt dick" d="M-26 -34Q0 -78 26 -34"/><path class="fp rand" d="M-20 -30V-58L-14 -65H-7L-2 -58V-30Z"/><path class="fc rand" d="M0 -30Q-2 -46 16 -46Q32 -46 28 -30Z"/><path class="fb rand" d="M-38 -36H38L30 0H-30Z"/><path class="lt" d="M-35 -24H35M-33 -12H33M-14 -36L-11 0M14 -36L11 0"/></g>`;
const sackerl = `<path class="fc rand" d="M5 4Q2 -10 11 -12Q20 -9 17 4Z"/><path class="fp rand" d="M19 4V-11H27V4Z"/><path class="fb rand" d="M0 2H32L30 46H2Z"/><path class="lt dick" d="M10 12Q10 22 16 22T22 12"/>`;
// n Sackerl, das letzte teilweise voll, in Reihen zu fünf
const regal = (kl, x0, y0, n, plaetze) => `<clipPath id="${kl}"><rect x="-6" y="${(47 - (n % 1) * 60).toFixed(1)}" width="48" height="80"/></clipPath>${Array.from({ length: plaetze }, (_, i) => `<g transform="translate(${x0 + (i % 5) * 41} ${y0 + Math.floor(i / 5) * 66})"><path class="leer" d="M0 2H32L30 46H2Z"/>${i < Math.floor(n) ? `<g>${sackerl}</g>` : i < n ? `<g clip-path="url(#${kl})">${sackerl}</g>` : ""}</g>`).join("")}`;
const mensch = (x, y, f = "fp") => `<g transform="translate(${x} ${y})"><path class="${f} rand" d="M-9 -20Q-9 -42 0 -42Q9 -42 9 -20Z"/><path class="lt dick" d="M-4 -20V0M4 -20V0"/><circle cy="-51" r="8" class="fp rand"/></g>`;
const schwein = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="fc rand" d="M-32 30L-29 50H-17L-15 34ZM16 34L18 50H30L32 28Z"/><path class="lt dick" d="M-46 -10Q-56 -14 -52 -24T-44 -22"/><path class="fc rand" d="M-48 -2C-48 -32 -24 -44 0 -44Q10 -44 18 -41L32 -52L34 -32Q42 -26 45 -16H53V6H44C36 28 20 38 -2 38C-26 38 -48 26 -48 -2Z"/><circle cx="32" cy="-18" r="3" class="fl"/><path class="lt fett" d="M-18 -36H6"/></g>`;
const blitz = (x, y, g = 1, k = "fa") => `<path class="${k} rand" transform="translate(${x} ${y}) scale(${g})" d="M4 -18L-11 3H-2L-5 18L11 -5H2Z"/>`;
const schild = (x, y, text, k = "fp", b = 74) => `<rect x="${x - b / 2}" y="${y - 15}" width="${b}" height="30" rx="4" class="${k} rand"/><text x="${x}" y="${y + 6}" class="mittel mitte fett ${k === "fa" ? "aufa" : k === "fc" ? "aufc" : ""}">${text}</text>`;

export default {
  einstieg: "In den Nachrichten heißt es: Die Inflation ist gesunken. Im Supermarkt ist trotzdem nichts billiger geworden. Das klingt nach einem Widerspruch, ist aber keiner.",
  schaetz: { f: "Ein Einkauf hat 2020 in Österreich genau 100 Euro gekostet. Was kostete derselbe Einkauf 2025 im Schnitt?", min: 100, max: 160, schritt: 1, r: 128, e: "Euro", w: "Rund 128 Euro. Wie man so etwas misst, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Was heißt Inflation?",
      schritte: [
        {
          h: "Es zählt der ganze Einkauf",
          t: ["Wird nur der Kaffee teurer, ist das ärgerlich, aber noch keine Inflation. Vielleicht sind dafür gerade die Äpfel billiger. Ein einzelner Preis sagt also wenig.",
            "Darum legt man immer dieselben Sachen in einen Korb und schaut, was er kostet: voriges Jahr und heuer. Kostet der ganze Korb mehr, obwohl genau das Gleiche drin ist, nennt man das <b>Inflation</b>."],
          g(el) {
            const D = [["Brot", 4, 4.3], ["Milch", 2, 2.1], ["Äpfel", 4, 3.5], ["Kaffee", 10, 10.9]];
            const s = bild(el, 340, 206, "Einkaufskorb und daneben der Kassazettel", `${korb(80, 176, 1.7)}<path class="fp rand" d="M176 8H328V192L315 184L302 192L290 184L277 192L264 184L252 192L239 184L226 192L214 184L201 192L188 184L176 192Z"/><text id="j" x="252" y="30" class="mitte fett"></text><g id="z"></g><path class="lt" d="M188 136H316"/>${T(190, 162, "Summe", "fett")}<text id="u" x="314" y="162" class="ende mittel fett"></text>`);
            const z = zeile(el);
            wahl(el, ["Voriges Jahr", "Heuer"], (i) => {
              $(s, "#j").textContent = i ? "Kassazettel heuer" : "Voriges Jahr";
              $(s, "#z").innerHTML = D.map(([n, a, b], k) => { const d = i ? b - a : 0, y = 56 + k * 22; return `${d ? `<rect x="182" y="${y - 15}" width="140" height="20" rx="4" class="${d > 0 ? "fa" : "fb"}"/>` : ""}${T(190, y, n, d ? (d > 0 ? "aufa" : "aufb") : "")}${T(314, y, `${zahl(i ? b : a, 2)} €`, `ende ${d ? (d > 0 ? "aufa" : "aufb") : ""}`)}`; }).join("");
              $(s, "#u").textContent = `${zahl(D.reduce((q, e) => q + e[i + 1], 0), 2)} €`;
              z.innerHTML = i ? "Drei Preise sind gestiegen, einer ist gefallen. Zusammen kostet der Korb <b>80 Cent mehr</b>." : "So viel hat der Korb voriges Jahr gekostet. Jetzt schau auf <b>heuer</b>.";
            });
            zeile(el, "Erfundene Preise.");
          },
        },
        {
          h: "Prozent macht es vergleichbar",
          t: ["Sind 80 Cent mehr viel oder wenig? Das hängt davon ab, wie groß der Einkauf war. Deshalb rechnet man immer auf 100 Euro um. Prozent heißt nichts anderes als: von hundert.",
            "Unser Korb ist von 20 Euro auf 20,80 gestiegen. Bei einem fünfmal so großen Einkauf wären es 4 Euro auf 100. Die Inflation ist also 4 Prozent. Diese Zahl passt jetzt für jeden Einkauf, ob klein oder groß."],
          g(el) {
            const s = bild(el, 340, 190, "Hundert Münzen und dazu die zusätzlichen Münzen", `<g class="duenn" id="m">${Array.from({ length: 100 }, (_, i) => `<circle cx="${18 + (i % 20) * 16}" cy="${40 + Math.floor(i / 20) * 17}" r="7.500" class="fc rand"/>`).join("")}</g>${T(10, 18, "voriges Jahr: 100 Euro", "fett")}<g class="voll" id="n"></g><text id="t" x="10" y="146" class="fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Inflation", min: 0, max: 10, wert: 4, text: (w) => `${w} Prozent` }, (w) => {
              $(s, "#n").innerHTML = Array.from({ length: w }, (_, i) => `<circle cx="${18 + i * 16}" cy="166" r="7.500" class="fa rand"/>`).join("");
              $(s, "#t").textContent = w ? `heuer zusätzlich: ${w} Euro` : "heuer: nichts zusätzlich";
              z.innerHTML = w ? `Was 100 Euro gekostet hat, kostet jetzt <b>${100 + w} Euro</b>. Und aus 20 Euro werden <b>${zahl(20 + w / 5, 2)}</b>.` : "Bei null Prozent kostet alles zusammen <b>gleich viel</b> wie vorher.";
            });
          },
        },
        {
          h: "Ein Korb für ganz Österreich",
          t: ["In Österreich macht das die Statistik Austria. Ihr Korb ist nur gedacht. Darin liegt alles, wofür Haushalte Geld ausgeben, vom Brot über die Miete bis zum Friseur. Er heißt <b>Warenkorb</b>. Jeden Monat schaut sie nach, was er kostet.",
            "Dabei zählt nicht alles gleich viel. Wofür wir viel Geld ausgeben, das wiegt mehr. Wird das Wohnen teurer, spürst du es stärker, als wenn der Kinobesuch teurer wird."],
          g(el) {
            const art = [["Wohnen", 0.5, 62], ["Essen", 0.3, 170], ["Freizeit", 0.2, 278]], plus = [1, 0, 0];
            const ding = [
              `<path class="fp rand" d="M-24 0V-34H24V0Z"/><path class="fb rand" d="M-34 -32L0 -62L34 -32Z"/><rect x="-16" y="-24" width="13" height="24" class="fb rand"/><rect x="5" y="-24" width="12" height="11" class="fc rand"/>`,
              `<g transform="scale(.92)">${korb(0, 0)}</g>`,
              `<circle cx="0" cy="-26" r="25" class="fb rand"/><path class="lt" d="M0 -51V-1M-25 -26H25M-18 -44Q0 -26 -18 -8M18 -44Q0 -26 18 -8"/>`];
            const s = bild(el, 340, 220, "Regal mit Wohnen, Essen und Freizeit, darunter die Kosten des ganzen Korbs als Balken", `<rect x="4" y="78" width="332" height="9" class="fl"/>${art.map(([n, , x], i) => `<g class="d"><rect x="${x - 52}" y="4" width="104" height="124" fill="none" pointer-events="all"/><g transform="translate(${x} 78)">${ding[i]}</g><rect x="${x - 44}" y="83" width="88" height="42" rx="4" class="fp rand sch"/><text x="${x}" y="100" class="klein mitte na">${n}</text><text x="${x}" y="118" class="mitte fett pr"></text></g>`).join("")}<g id="b"></g><path class="lt dick" d="M285 132V144M285 184V194"/>${T(285, 210, "früher war hier Schluss", "klein ende")}`);
            const z = zeile(el);
            const mal = () => {
              let x = 5; const p = art.reduce((q, [, g], i) => q + g * 10 * plus[i], 0);
              $(s, "#b").innerHTML = art.map(([n, g], i) => { const b = 280 * g, m = b * 0.1 * plus[i], t = `<rect x="${x}" y="144" width="${b}" height="40" class="fc rand"/>${T(x + b / 2, 169, n, "klein mitte aufc")}${m ? `<rect x="${x + b}" y="144" width="${m}" height="40" class="fa rand"/>` : ""}`; x += b + m; return t; }).join("");
              $$(s, ".sch").forEach((r, i) => setze(r, { class: `${plus[i] ? "fa" : "fp"} rand sch` })); $$(s, ".na").forEach((r, i) => setze(r, { class: `klein mitte na ${plus[i] ? "aufa" : ""}` }));
              $$(s, ".pr").forEach((r, i) => { r.textContent = plus[i] ? "+10 %" : "gleich"; setze(r, { class: `mitte fett pr ${plus[i] ? "aufa" : ""}` }); });
              z.innerHTML = p ? `Der ganze Korb wird um <b>${zahl(p)} Prozent</b> teurer.` : "Alles kostet so viel wie vorher. <b>Tipp eine Sache an</b>, dann wird sie teurer.";
            };
            tippbar(s, ".d", (i) => { plus[i] = plus[i] ? 0 : 1; mal(); }); mal();
            zeile(el, "Tipp alle drei an und vergleich. Vereinfachtes Beispiel, nicht die echten Anteile.");
          },
        },
        {
          h: "Sinkt die Inflation, geht es langsamer hinauf",
          t: ["Stell den Korb jetzt auf eine Stiege. Jedes Jahr geht er eine Stufe hinauf, und die Inflation sagt, wie hoch diese Stufe ist. 2022 war sie mit 8,6 Prozent sehr hoch, 2024 mit 2,9 viel niedriger.",
            "„Die Inflation sinkt“ heißt also nur: Die nächste Stufe ist kleiner. Hinauf geht es trotzdem, und die alten Stufen bleiben. Billiger würde der Korb erst, wenn die Inflation unter null fällt."],
          g(el) {
            const Y = (v) => 208 - (v - 92) * 3.5, X = (i) => 4 + i * 56;
            const s = bild(el, 340, 236, "Stiege der Preise von 2020 bis 2025, der Einkaufskorb steht auf einer Stufe", `${INDEX.map((v, i) => `<g class="st"><rect x="${X(i)}" y="${Y(v)}" width="56" height="${208 - Y(v)}" class="fd rand"/>${i ? `<rect x="${X(i)}" y="${Y(v)}" width="11" height="${Y(INDEX[i - 1]) - Y(v)}" class="fa rand"/>` : ""}</g>${T(X(i) + 28, 226, JAHRE[i], "klein mitte")}`).join("")}<g id="k"></g><text id="t" class="mittel mitte fett hof"></text>`);
            const z = zeile(el);
            regler(el, { name: "Jahr", min: 0, max: 5, wert: 2, text: (i) => JAHRE[i] }, (i) => {
              $$(s, ".st").forEach((g, j) => setze(g, { opacity: j <= i ? 1 : 0.3 })); $(s, "#k").innerHTML = korb(X(i) + 32, Y(INDEX[i]), 0.58);
              const t = $(s, "#t"); setze(t, { x: grenze(X(i) + 30, 32, 306), y: Y(INDEX[i]) - 48 }); t.textContent = `${Math.round(INDEX[i])} €`;
              z.innerHTML = !i ? "2020 kostet der Korb <b>100 Euro</b>. Geh die Stiege hinauf." : `Inflation ${JAHRE[i]}: <b>${zahl(RATE[i], 1)} Prozent</b>. ${i === 1 ? "Das ist die erste Stufe." : RATE[i] < RATE[i - 1] ? "Die Stufe ist kleiner als die davor, aber es geht <b>weiter hinauf</b>." : "Die Stufe ist höher als die davor."}`;
            });
            zeile(el, "Der schmale Streifen links an der Stufe zeigt ihre Höhe. Werte für Österreich von der Statistik Austria. Der Jahreswert für 2026 fehlt noch, Stand Jänner 2027.");
          },
        },
      ],
      merk: "Inflation sagt, um wie viel Prozent derselbe Einkauf in einem Jahr teurer wird. Sinkt sie, steigen die Preise langsamer. Billiger wird es dadurch nicht.",
      frage: { f: "Die Inflation fällt von 8 auf 3 Prozent. Dein Einkauf hat voriges Jahr 100 Euro gekostet. Was kostet er heuer ungefähr?", a: ["Rund 95 Euro", "Weiter 100 Euro", "Rund 103 Euro"], r: 2, w: "Drei Prozent Inflation heißt: drei Euro mehr auf hundert. Dass es im Jahr davor acht waren, macht nichts wieder billiger." },
    },
    {
      titel: "Warum steigen die Preise?",
      schritte: [
        {
          h: "Viele wollen dasselbe",
          t: ["Teil 1 hat gezeigt, wie man steigende Preise misst. Aber wer macht sie? Denk an eine Bäckerei mit fünf Broten. Kommen fünf Leute, geht sich alles aus.",
            "Kommen zehn, reicht das Brot nicht. Die Bäckerin merkt: Auch wenn sie mehr verlangt, verkauft sie alles. Also steigt der Preis. Wie viel die Leute kaufen wollen, nennt man <b>Nachfrage</b>. Ist sie größer als das, was da ist, treibt das die Preise hinauf."],
          g(el) {
            const s = bild(el, 340, 204, "Bäckerei mit fünf Broten, davor eine Schlange von Leuten", `<path class="lt dick" d="M6 190H334M22 190V58M150 190V58"/><path class="fb rand" d="M10 58L24 24H148L162 58Z"/><path class="fp rand" d="M35 58L46 24H67L60 58ZM86 58V24H107L111 58ZM136 58L128 24H148L162 58Z"/><rect x="16" y="138" width="140" height="52" class="fd rand"/>${[0, 1, 2, 3, 4].map((i) => brot(i < 3 ? 48 + i * 38 : 67 + (i - 3) * 38, i < 3 ? 138 : 120)).join("")}<g id="p"></g><g id="l"></g>`);
            const z = zeile(el);
            regler(el, { name: "Leute", min: 5, max: 10, wert: 8, text: (w) => w }, (w) => {
              $(s, "#l").innerHTML = Array.from({ length: w }, (_, i) => mensch(182 + i * 16, 190, i < 5 ? "fb" : "fp")).join("");
              $(s, "#p").innerHTML = schild(86, 165, `${zahl(4 + (w - 5) * 0.3, 2)} €`, w > 5 ? "fa" : "fp", 88);
              z.innerHTML = w === 5 ? "Fünf Leute, fünf Brote. Der Preis bleibt bei <b>4 Euro</b>." : `${w} Leute wollen Brot, ${w - 5} ${w === 6 ? "geht" : "gehen"} leer aus. Der Preis <b>steigt</b>.`;
            });
            zeile(el, "Erfundene Preise.");
          },
        },
        {
          h: "Oder das Backen wird teurer",
          t: ["Manchmal ist die Schlange gar nicht länger geworden, und das Brot wird trotzdem teurer. Denn vom Brotpreis bezahlt die Bäckerin Mehl, Löhne und den Strom für den Ofen. Nur der Rest bleibt ihr.",
            "Steigt jetzt der Strompreis, wird dieser Rest kleiner. Irgendwann zahlt sie drauf. Sie hebt also den Preis, obwohl gleich viele Leute kaufen. Der Grund sind diesmal die <b>Kosten</b>."],
          g(el) {
            const s = bild(el, 340, 176, "Der Brotpreis, aufgeteilt in Mehl, Löhne, Strom und was übrig bleibt", `${brot(48, 54, 2)}<g id="p"></g><g id="b"></g>${T(6, 168, "dafür geht der Brotpreis auf", "klein")}`);
            const z = zeile(el), M = 59; let st = 2, hoch = 0;
            const mal = () => {
              const strom = 0.7 * st, kosten = 2.5 + strom, preis = hoch ? kosten + 0.8 : 4, rest = preis - kosten; let x = 6;
              $(s, "#p").innerHTML = schild(146, 42, `${zahl(preis, 2)} €`, preis > 4.001 ? "fa" : "fp", 88);
              $(s, "#b").innerHTML = [["Mehl", 0.8, "fd", ""], ["Löhne", 1.7, "fd", ""], ["Strom", strom, "fa", "aufa"], ["Rest", rest, "fc", "aufc"]].map(([n, v, k, a]) => { if (v < 0.01) return ""; const b = v * M, t = `<rect x="${x}" y="92" width="${b.toFixed(1)}" height="48" class="${k} rand"/>${b > 34 ? T(x + b / 2, 121, n, `klein mitte ${a}`) : ""}`; x += b; return t; }).join("") + (rest < 0 ? `<path class="lt fett" d="M${6 + 4 * M} 84V148"/>${T(6 + 4 * M - 6, 82, "so viel nimmt sie ein", "klein ende")}` : "");
              z.innerHTML = rest < -0.01 ? `Die Kosten sind höher als der Preis: Bei jedem Brot <b>fehlen ${zahl(-rest * 100)} Cent</b>.` : rest < 0.79 ? `Ihr bleiben nur mehr <b>${zahl(rest * 100)} Cent</b> pro Brot.` : st > 1 ? "Mit dem höheren Preis bleibt ihr <b>gleich viel wie vorher</b>, nämlich 80 Cent." : "Strom kostet normal viel. Vom Brot bleiben ihr <b>80 Cent</b>.";
            };
            regler(el, { name: "Strompreis", min: 1, max: 3, schritt: 0.5, wert: 2, text: (w) => (w === 1 ? "normal" : `${zahl(w, w % 1 ? 1 : 0)}-mal so hoch`) }, (w) => { st = w; mal(); });
            wahl(el, ["Preis bleibt", "Preis steigt"], (i) => { hoch = i; mal(); });
            zeile(el, "Erfundene Zahlen. Vom Rest zahlt sie noch die Miete und lebt davon.");
          },
        },
        {
          h: "Energie steckt in fast allem",
          t: ["Ein teures Brot ist noch keine Inflation. Dafür muss vieles gleichzeitig teurer werden. Genau das passiert, wenn Energie teurer wird: Die Bäckerin braucht sie, der Friseur, die Tischlerei und der Lastwagen, der alles liefert.",
            "So war es 2022. Energie war schon 2021 teurer geworden. Nach Russlands Einmarsch in die Ukraine stieg laut Nationalbank vor allem der Ölpreis noch einmal stark. In Österreich kletterte die Inflation auf 8,6 Prozent."],
          g(el) {
            const O = [[62, 92, "Brot"], [278, 92, "Haarschnitt"], [62, 196, "Kasten"], [278, 196, "Lieferung"]];
            const bild4 = [brot(62, 62, 1.7), `<g transform="translate(278 44)"><path class="lt fett" d="M-14 -22L10 12M14 -22L-10 12"/><circle cx="-14" cy="16" r="7" class="fp rand"/><circle cx="14" cy="16" r="7" class="fp rand"/></g>`, `<rect x="42" y="118" width="40" height="50" rx="2" class="fc rand"/><path class="lt" d="M62 118V168"/><circle cx="57" cy="143" r="2" class="fl"/><circle cx="67" cy="143" r="2" class="fl"/>`, `<g transform="translate(278 162)"><rect x="-34" y="-34" width="42" height="30" class="fp rand"/><path class="fb rand" d="M8 -26H22L32 -14V-4H8Z"/><circle cx="-20" cy="-2" r="7" class="fl"/><circle cx="20" cy="-2" r="7" class="fl"/></g>`];
            const s = bild(el, 340, 218, "Energie in der Mitte, rundherum Brot, Haarschnitt, Kasten und Lieferung", `<path id="l" class="la dick" d="M170 110L96 56M170 110L244 56M170 110L96 142M170 110L238 142"/><circle cx="170" cy="110" r="36" class="fp rand"/><g id="b"></g>${bild4.join("")}<g id="t"></g>`);
            const z = zeile(el);
            regler(el, { name: "Energiepreis", min: 0, max: 4, wert: 2, text: (w) => ["normal", "etwas höher", "höher", "viel höher", "extrem hoch"][w] }, (w) => {
              $(s, "#b").innerHTML = blitz(170, 110, 1 + w * 0.16, w ? "fa" : "fd"); setze($(s, "#l"), { class: w ? (w > 2 ? "la fett" : "la dick") : "ld dick" });
              $(s, "#t").innerHTML = O.map(([x, y, n]) => `${T(x, y - 8, n, "klein mitte fett")}${T(x, y + 10, ["wie immer", "etwas teurer", "teurer", "viel teurer", "sehr viel teurer"][w], "klein mitte")}`).join("");
              z.innerHTML = w ? "Ein einziger Preis steigt, und <b>alle vier ziehen mit</b>." : "Energie kostet normal viel, <b>nichts ändert sich</b>.";
            });
            zeile(el, "Schematisch. In Wirklichkeit steckt nicht überall gleich viel Energie drin.");
          },
        },
        {
          h: "Teuerung kann sich hochschaukeln",
          t: ["Kostet alles mehr, kommen die Angestellten der Bäckerei mit ihrem Geld nicht mehr so weit. Sie verlangen mehr Lohn. Löhne sind für die Bäckerei aber wieder Kosten, also steigt der Brotpreis noch einmal. Beide Seiten reagieren aufeinander.",
            "Auch die <b>Erwartung</b> spielt mit: Wer glaubt, dass nächstes Jahr alles teurer wird, verlangt vielleicht gleich heute mehr. Und genau das kann die Preise weiter hinauftreiben."],
          g(el) {
            const P = [100, 110, 110, 116, 116, 119, 119], L = [100, 100, 107, 107, 112, 112, 115];
            const s = bild(el, 340, 206, "Brotpreis und Lohn steigen abwechselnd", `<path class="lt dick" d="M20 176H320"/><g id="b"></g>${T(90, 196, "Brotpreis", "mitte fett")}${T(250, 196, "Lohn", "mitte fett")}<g id="p"></g>`);
            const z = zeile(el), Y = (v) => 176 - (v - 92) * 3.3;
            regler(el, { name: "Schritt", min: 0, max: 6, wert: 2, text: (i) => (i ? `${i}.` : "Anfang") }, (i) => {
              const a = Y(P[i]), b = Y(L[i]), brotdran = i % 2 === 1;
              $(s, "#b").innerHTML = [[90, a, P, brotdran], [250, b, L, i && !brotdran]].map(([x, y, q, dran]) => `<rect x="${x - 34}" y="${y}" width="68" height="${176 - y}" class="fc rand"/>${dran ? `<rect x="${x - 34}" y="${y}" width="68" height="${Y(q[i - 1]) - y}" class="fa rand"/>` : ""}`).join("") + brot(90, a - 2, 1.5) + mensch(250, b - 1, "fb");
              $(s, "#p").innerHTML = i ? (brotdran ? (i > 1 ? pfeil(206, 130, 134, 130, "lt dick", 9) : "") : pfeil(134, 130, 206, 130, "lt dick", 9)) : "";
              z.innerHTML = !i ? "Alles ist ruhig. Geh <b>Schritt für Schritt</b> weiter." : i === 1 ? "Energie wird teurer, also <b>steigt der Brotpreis</b>." : brotdran ? "Höhere Löhne sind höhere Kosten: <b>Der Brotpreis steigt wieder</b>." : "Das Leben ist teurer, also <b>steigen die Löhne</b>.";
            });
            zeile(el, "Erfundene Zahlen. Wie stark das im Einzelfall wirkt, darüber streiten Fachleute.");
          },
        },
        {
          h: "Die Zentralbank bremst mit Zinsen",
          t: ["In den Ländern mit dem Euro achtet die <b>Europäische Zentralbank</b> auf die Preise. Ihr Ziel sind zwei Prozent Inflation. Preise vorschreiben kann sie niemandem. Sie kann aber die Zinsen hinaufsetzen, und Zinsen sind der Preis für geborgtes Geld.",
            "Dann werden Kredite teurer. Weniger Leute kaufen ein Auto oder eine Wohnung, die Schlange wird kürzer, und die Preise steigen langsamer. Der Nachteil: Auch die Wirtschaft wird gebremst."],
          g(el) {
            const auto = (x, y) => `<g transform="translate(${x} ${y})"><path class="fc rand" d="M-25 -7V-17Q-25 -21 -20 -21H-14L-7 -33H10L18 -21Q26 -20 26 -14V-7Z"/><path class="fp rand" d="M-8 -21L-4 -28H1V-21ZM5 -21V-28H8L12 -21Z"/><circle cx="-14" cy="-6" r="6" class="fl"/><circle cx="15" cy="-6" r="6" class="fl"/></g>`;
            const s = bild(el, 340, 212, "Bank mit Zinssatz, daneben ein Autohändler mit einer Schlange", `<path class="lt dick" d="M4 196H336"/><path class="fb rand" d="M8 92L54 62L100 92Z"/><path class="fp rand" d="M14 92H94V196H14Z"/><path class="lt dick" d="M24 92V196M84 92V196"/>${T(54, 52, "Kredit kostet", "klein mitte")}<g id="z"></g><path class="fd rand" d="M118 92H218V196H118Z"/><path class="fb rand" d="M110 92L122 70H214L226 92Z"/>${auto(168, 194)}${auto(168, 158)}<g id="p"></g><g id="l"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zinsen", min: 1, max: 6, wert: 2, text: (w) => `${w} Prozent` }, (w) => {
              const n = 8 - w; $(s, "#z").innerHTML = schild(54, 138, `${w} %`, "fc", 56);
              $(s, "#l").innerHTML = Array.from({ length: n }, (_, i) => mensch(234 + i * 15.5, 196, i < 2 ? "fb" : "fp")).join("");
              const k = n - 2, h = 5 + k * 5.5; $(s, "#p").innerHTML = `${T(168, 14, "So schnell steigt der Preis", "klein mitte")}${k ? pfeil(168, 62, 168, 62 - h, "la fett", 9) : `<path class="la fett" d="M156 50H180"/>`}`;
              z.innerHTML = w < 3 ? "Kredite sind billig, viele wollen kaufen: Die Preise steigen <b>schnell</b>." : w < 6 ? "Kredite werden teurer, die Schlange wird kürzer: Die Preise steigen <b>langsamer</b>." : "Nur noch so viele Leute wie Autos: Der Preis hat <b>keinen Grund mehr zu steigen</b>.";
            });
            zeile(el, "Vereinfacht, mit erfundenen Zahlen. In Wirklichkeit dauert es eine Weile, bis es wirkt.");
          },
        },
      ],
      merk: "Preise steigen, wenn viele Leute dasselbe wollen oder wenn die Kosten steigen. Die Zentralbank bremst mit höheren Zinsen: Dann wird weniger gekauft.",
      frage: { f: "Ein Unwetter zerstört viel Weizen, und Mehl wird knapp. Gleich viele Leute kaufen Brot. Was passiert vermutlich?", a: ["Das Brot wird teurer, weil Mehl mehr kostet", "Das Brot bleibt gleich, weil keiner mehr kauft", "Das Brot wird billiger, weil weniger da ist"], r: 0, w: "Für einen höheren Preis braucht es keine längere Schlange. Steigen die Kosten, bleibt der Bäckerei sonst zu wenig übrig." },
    },
    {
      titel: "Was macht das mit deinem Geld?",
      schritte: [
        {
          h: "Gleiche Zahl, weniger im Sackerl",
          t: ["Du legst 100 Euro ins Sparschwein und holst sie Jahre später heraus. Es sind immer noch 100 Euro. Inzwischen ist aber vieles teurer geworden, also bekommst du weniger dafür.",
            "Wie viel du für dein Geld bekommst, heißt <b>Kaufkraft</b>. Die Zahl am Schein ändert sich nicht, die Kaufkraft schon. Das ist die Kehrseite der Inflation aus den ersten zwei Teilen: Preise hinauf, Kaufkraft hinunter."],
          g(el) {
            const s = bild(el, 340, 186, "Sparschwein mit 100 Euro und zehn Einkaufssackerl, die weniger werden", `${schwein(62, 82, 1.02)}${T(60, 88, "100 €", "mittel mitte fett aufc")}${T(62, 172, "bleibt gleich", "klein mitte")}<g id="r"></g>${T(232, 172, "so viel bekommst du dafür", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 30, wert: 10, text: (w) => (w ? `${w} ${w === 1 ? "Jahr" : "Jahre"}` : "heute") }, (j) => {
              const w = 100 / 1.03 ** j; $(s, "#r").innerHTML = regal("inflation-a", 133, 22, w / 10, 10);
              z.innerHTML = j ? `Nach ${j} ${j === 1 ? "Jahr" : "Jahren"} bekommst du für 100 Euro nur mehr so viel wie heute für <b>${Math.round(w)} Euro</b>.` : "Heute bekommst du für 100 Euro <b>zehn volle Sackerl</b>.";
            });
            zeile(el, "Gerechnet mit 3 Prozent Inflation pro Jahr und ohne Zinsen.");
          },
        },
        {
          h: "Zinsen laufen mit den Preisen um die Wette",
          t: ["Am Sparbuch bekommst du Zinsen, dein Geld wächst also. Aber auch der Einkauf wird jedes Jahr teurer. Entscheidend ist, wer schneller ist.",
            "Sind die Zinsen höher als die Inflation, gewinnt dein Geld an Kaufkraft. Sind sie niedriger, verlierst du, obwohl am Konto mehr steht als vorher. Darum sagt ein Zinssatz allein wenig. Erst neben der Inflation siehst du, was er wert ist."],
          g(el) {
            const X = (v) => 46 + (v - 100) * 5;
            const s = bild(el, 340, 184, "Sparschwein und Einkaufskorb laufen um die Wette", `<rect x="0" y="8" width="340" height="78" rx="6" class="fd"/><rect x="0" y="94" width="340" height="84" rx="6" class="fd"/><g id="a"></g><g id="b"></g>`);
            const z = zeile(el); let zi = 2, j = 5;
            const mal = () => {
              const g = 100 * (1 + zi / 100) ** j, p = 100 * 1.03 ** j, seite = (x) => (x > 200 ? [x - 44, "ende"] : [x + 46, ""]);
              $(s, "#a").innerHTML = schwein(X(g), 46, 0.66) + T(seite(X(g))[0], 52, `${Math.round(g)} €`, `mittel fett ${seite(X(g))[1]}`);
              $(s, "#b").innerHTML = korb(X(p), 166, 0.95) + T(seite(X(p))[0], 148, `${Math.round(p)} €`, `mittel fett ${seite(X(p))[1]}`);
              z.innerHTML = !j ? "Am Start: Du hast 100 Euro, und der Einkauf kostet 100 Euro." : g > p ? "Dein Geld ist <b>vorne</b>: Du kannst dir mehr leisten als am Anfang." : `Der Einkauf ist <b>vorne</b>: ${zi ? "Am Konto steht mehr, es reicht aber nicht." : "Dein Geld rührt sich nicht vom Fleck."}`;
            };
            wahl(el, ["0 %", "2 %", "4 %"], (i) => { zi = i * 2; mal(); }, 1);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 5, text: (w) => `${w} ${w === 1 ? "Jahr" : "Jahre"}` }, (w) => { j = w; mal(); });
            zeile(el, "Die Knöpfe stellen die Zinsen ein. Beispiel mit 3 Prozent Inflation, ohne Steuern.");
          },
        },
        {
          h: "Beim Gehalt zählt, was es kauft",
          t: ["Auch dein Lohn läuft gegen die Preise. Mehr Euro am Lohnzettel sind nur dann ein Gewinn, wenn sie schneller wachsen als die Inflation.",
            "In Österreich stiegen 2022 die Löhne laut Kollektivvertrag im Schnitt um 3 Prozent, die Preise aber um 8,6. Der Lohn war also höher, und man bekam trotzdem weniger dafür. Später zogen die Löhne nach. Im Jahr 2024 war der Rückstand ungefähr aufgeholt."],
          g(el) {
            const LOHN = [0, 3, 7.6, 8.5, 3.9], PREIS = [0, 8.6, 7.8, 2.9, 3.6];
            const s = bild(el, 340, 218, "Lohn und Preise im Vergleich, darunter Einkaufssackerl", `<g id="o"></g><g id="r"></g>`);
            const z = zeile(el);
            regler(el, { name: "Jahr", min: 2021, max: 2025, wert: 2022, text: (w) => w }, (w) => {
              const i = w - 2021; let n = 10; for (let k = 1; k <= i; k++) n *= (1 + LOHN[k] / 100) / (1 + PREIS[k] / 100);
              $(s, "#o").innerHTML = mensch(36, 200, "fb") + (i ? `${T(82, 20, "Löhne", "fett")}<rect x="140" y="7" width="${LOHN[i] * 14}" height="17" class="fc rand"/>${T(148 + LOHN[i] * 14, 20, `+${zahl(LOHN[i], 1)} %`)}${T(82, 44, "Preise", "fett")}<rect x="140" y="31" width="${PREIS[i] * 14}" height="17" class="fa rand"/>${T(148 + PREIS[i] * 14, 44, `+${zahl(PREIS[i], 1)} %`)}` : T(82, 32, "Hier fangen wir an: zehn Sackerl", "klein"));
              $(s, "#r").innerHTML = regal("inflation-b", 84, 82, Math.abs(n - 10) < 0.03 ? 10 : n, 10);
              z.innerHTML = ["2021 kauft der Lohn <b>zehn Sackerl</b>.", "Die Preise laufen davon. Vom letzten Sackerl ist <b>nur mehr die Hälfte</b> da.", "Lohn und Preise steigen fast gleich. Es <b>bleibt bei neuneinhalb</b>.", "Jetzt steigen die Löhne stärker. Es sind <b>fast wieder zehn</b>.", "Wieder fast Gleichstand: <b>zehn Sackerl</b>, so viel wie 2021."][i];
            });
            zeile(el, "Statistik Austria: Tariflohnindex und Verbraucherpreise. Durchschnitt vor Steuern, Sackerl selbst gerechnet.");
          },
        },
        {
          h: "Schulden werden leichter, wenn der Lohn mitzieht",
          t: ["Wer Geld schuldet, steht auf der anderen Seite. Hast du einen Kredit mit festen Zinsen, bleibt die Rate jahrelang gleich hoch. Steigt dein Lohn in dieser Zeit mit den Preisen, macht sie einen immer kleineren Teil davon aus.",
            "Ein Geschenk ist das aber nicht. Steigt der Lohn nicht mit, hast du nichts davon. Und hat der Kredit veränderliche Zinsen, kann die Rate sogar wachsen."],
          g(el) {
            const s = bild(el, 340, 168, "Lohn als Balken aus Geld, ein Teil davon geht für die Rate weg", `<g id="b"></g>`);
            const z = zeile(el); let mit = 0, j = 10;
            const mal = () => {
              const l = mit ? 2000 : 2000 * 1.03 ** j, b = l * 0.09, p = (500 / l) * 100;
              $(s, "#b").innerHTML = `${T(8, 24, "Lohn im Monat", "klein")}${T(8, 50, `${zahl(Math.round(l / 10) * 10).replace(/\s/g, ".")} €`, "gross")}<rect x="8" y="68" width="${b.toFixed(1)}" height="50" class="fc rand"/><rect x="8" y="68" width="45" height="50" class="fa rand"/><path class="lt" d="M8 126V132H53V126"/>${T(8, 150, "Rate 500 €", "klein fett")}${T(53 + (b - 45) / 2, 98, "bleibt dir", "mitte aufc")}`;
              z.innerHTML = !j ? "Am Anfang geht ein <b>Viertel</b> vom Lohn für die Rate weg." : mit ? "Lohn und Rate bleiben gleich: Es ist <b>immer noch ein Viertel</b>. Der Einkauf wird aber teurer." : `Die Rate bleibt gleich, der Lohn wächst. Sie macht nur mehr <b>${Math.round(p)} Prozent</b> aus statt 25.`;
            };
            wahl(el, ["Lohn steigt", "Lohn bleibt"], (i) => { mit = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 15, wert: 10, text: (w) => `${w} ${w === 1 ? "Jahr" : "Jahre"}` }, (w) => { j = w; mal(); });
            zeile(el, "Erfundenes Beispiel mit 3 Prozent Inflation und fester Rate. Keine Empfehlung für oder gegen einen Kredit.");
          },
        },
      ],
      paare: [["Inflation", "Derselbe Einkauf wird teurer"], ["Warenkorb", "Gedachter Einkauf, an dem man misst"], ["Kaufkraft", "Wie viel du für dein Geld bekommst"], ["Zentralbank", "Bremst die Preise mit höheren Zinsen"]],
      merk: "Inflation ändert nicht die Zahl am Konto, sondern was du dafür bekommst. Deine Kaufkraft bleibt nur, wenn Lohn und Erspartes mindestens so schnell wachsen wie die Preise.",
      frage: { f: "Dein Lohn steigt um 2 Prozent, die Preise steigen um 4 Prozent. Was stimmt?", a: ["Mehr Euro am Konto und mehr im Sackerl", "Mehr Euro am Konto, weniger im Sackerl", "Weniger Euro am Konto und im Sackerl"], r: 1, w: "Der Lohn ist gewachsen, aber langsamer als die Preise. Deine Kaufkraft ist um fast 2 Prozent gesunken." },
    },
  ],
  quellen: [
    ["Statistik Austria: Inflation 2025", "https://www.statistik.at/fileadmin/announcement/2026/01/20260119VPIJahr2025.pdf"],
    ["Statistik Austria: Indexwerte 2021 bis 2025", "https://www.statistik.at/fileadmin/pages/214/Tabellen_1-6_Pressemappe.pdf"],
    ["Statistik Austria: Tariflohnindex 2025", "https://www.statistik.at/fileadmin/announcement/2026/01/20260115Tariflohnindex2025.pdf"],
    ["ORF: Inflation im Jahr 2022 auf 8,6 Prozent gestiegen", "https://orf.at/stories/3301482/"],
    ["Nationalbank: Inflation aktuell, 1. Quartal 2022 (Energie und Ukraine)", "https://www.oenb.at/dam/jcr:d4c6ef8c-cfdf-40fa-ad3d-1b15a2be4d5e/Inflation-aktuell_Q1-2022.pdf"],
    ["Europäische Zentralbank: Warum sich Zinsen ändern", "https://www.ecb.europa.eu/ecb-and-you/explainers/html/interest-rates-changes.de.html"],
    ["Statistik Austria: Revision des Warenkorbs", "https://www.statistik.at/fileadmin/pages/214/STATjournal-3-2026_FA_VPI-HVPI-Rev_barrierefrei.pdf"],
    ["Kaufkraft, Wettlauf und Anteil der Rate: eigene Rechnung", ""],
  ],
};
