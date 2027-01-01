import { $, bild, zeile, regler, wahl, knopf, setze, pfeil, zahl, T } from "../grafik.js";

const euro = (n) => zahl(Math.round(n)).replace(/\s/g, "."), jahre = (n) => `${n} ${n === 1 ? "Jahr" : "Jahre"}`, nach = (n) => `${n} ${n === 1 ? "Jahr" : "Jahren"}`;

export const karte = {
  id: "zinseszins", kat: "geld", titel: "Wie funktioniert der Zinseszins?", kurz: "Zinseszins",
  deckel: [1, 2, 4, 8].map((n, i) => Array.from({ length: n }, (_, k) => `<rect x="${17 + i * 42}" y="${162 - k * 18}" width="40" height="18" rx="6" class="${k >= n / 2 && i ? "fa" : "fc"} rand"/>`).join("")).join(""),
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen: Startgeld b, Zinsen c, Zinsen auf Zinsen a ---- */
const muenze = (x, y, r, k, t = "") => `<circle cx="${x}" cy="${y}" r="${r}" class="f${k} rand${r < 12 ? " voll" : ""}"/>${t ? `<text x="${x}" y="${y + 5}" class="mitte fett auf${k}">${t}</text>` : ""}`;
// Mensch, y ist der Boden unter den Füßen
const mensch = (x, y, k = "d", g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="lt fett" d="M-5 -14V-2M5 -14V-2"/><path class="f${k} rand" d="M-8 -34H8Q13 -34 13 -28V-12H-13V-28Q-13 -34 -8 -34Z"/><circle cy="-43" r="9" class="fp rand"/></g>`;
const schein = (x, y, t = "100 €") => `<rect x="${x - 38}" y="${y - 19}" width="76" height="38" rx="4" class="fb rand"/>${T(x, y + 5, t, "mitte fett aufb")}`;
const henne = (x, y, k) => `<g transform="translate(${x} ${y})"><path class="lt dick" d="M-3 15V23M4 15V23"/><path class="fa rand" d="M10 -17Q9 -25 14 -21Q17 -27 20 -19Z"/><path class="f${k} rand" d="M-20 -10Q-15 2 -4 -2Q4 -4 8 -14Q12 -20 18 -17Q23 -14 21 -6Q22 16 2 16Q-20 16 -20 -10Z"/><path class="fl" d="M21 -13L28 -10L21 -7Z"/><circle cx="16" cy="-12" r="2" class="fl"/></g>`;
// Boden mit Loch: m Mitte, o Oberkante, t Tiefe, b halbe Breite
const loch = (m, o, t, b) => `<rect x="${m - b}" y="${o}" width="${2 * b}" height="${Math.max(0.1, t).toFixed(1)}" class="fp"/><path class="lt dick" d="M${m - b} ${o}V${(o + t).toFixed(1)}H${m + b}V${o}"/>`;
const schuld = (rate, n) => { let d = 100; for (let i = 0; i < n; i++) { d = d * 1.1 - rate; if (d <= 0.005) return [0, i + 1]; } return [d, 0]; };

export default {
  einstieg: "Mit Zinsen wird Geld manchmal von allein mehr, und zwar immer schneller. Bei Schulden passiert leider dasselbe. Wir fangen ganz vorne an: Was sind Zinsen überhaupt?",
  schaetz: { f: "100 Euro werden jedes Jahr um 10 Prozent mehr, und niemand hebt etwas ab. Wie viel ist es nach 40 Jahren?", min: 100, max: 10000, schritt: 100, r: 4500, e: "Euro", w: "Es sind rund 4.500 Euro. Wer 40-mal 10 Euro dazuzählt, kommt nur auf 500. Woher der Rest kommt, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Was sind Zinsen, und warum zahlt sie jemand?",
      schritte: [
        {
          h: "Zinsen sind eine Leihgebühr",
          t: ["Dein Nachbar will sich für ein Jahr dein Rad ausborgen. Du kannst in der Zeit nicht fahren, und vielleicht kommt es kaputt zurück. Also verlangst du etwas dafür: eine Leihgebühr.",
            "Mit Geld ist es genauso. Borgst du jemandem 100 Euro, kannst du sie selbst nicht ausgeben, und ein bisschen Risiko bleibt auch. Dafür bekommst du am Ende mehr zurück. Dieses Mehr heißt <b>Zinsen</b>."],
          g(el) {
            let geld = 0, w = 0;
            const rad = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="-24" cy="6" r="17" class="fp rand"/><circle cx="24" cy="6" r="17" class="fp rand"/><path class="lb fett" d="M-24 6L-10 -16H14L24 6M-10 -16L0 6L14 -16M-24 6H0"/><path class="lt dick" d="M-16 -22H-4M14 -16L12 -26H22"/></g>`;
            const s = bild(el, 340, 184, "Du borgst dem Nachbarn etwas, später kommt es mit einer Gebühr zurück", `<path class="lt dick" d="M6 158H334"/>${mensch(36, 156, "b", 1.5)}${mensch(304, 156, "d", 1.5)}${T(36, 176, "du", "klein mitte")}${T(296, 176, "Nachbar", "klein mitte")}<g id="o"></g>`);
            const z = zeile(el);
            const mal = () => {
              const x = [98, 242, 98][w];
              $(s, "#o").innerHTML = (geld ? schein(x + (w === 2 ? 10 : 0), 128) : rad(x + (w === 2 ? 8 : 0), 130)) + (w === 0 ? pfeil(146, 128, 250, 128) : w === 2 ? `${muenze(190, 128, 19, "c", "10")}${pfeil(262, 128, 218, 128)}` : `<path class="lt punktiert" d="M66 128H180"/>`);
              z.innerHTML = w === 0 ? `Du gibst ${geld ? "das <b>Geld</b>" : "das <b>Rad</b>"} her.` : w === 1 ? `Das ganze Jahr hat es der Nachbar. <b>Du musst verzichten.</b>` : geld ? "100 Euro kommen zurück, dazu <b>10 Euro Zinsen</b>." : "Das Rad kommt zurück, dazu <b>10 Euro Leihgebühr</b>.";
            };
            wahl(el, ["Rad", "Geld"], (i) => { geld = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 2, wert: 2, text: (v) => ["heute", "während des Jahres", "nach einem Jahr"][v] }, (v) => { w = v; mal(); });
          },
        },
        {
          h: "Wer sie zahlt, hat auch etwas davon",
          t: ["Warum sollte jemand mehr zurückgeben, als er bekommen hat? Weil er das Geld jetzt braucht und nicht erst in ein paar Jahren.",
            "Eine Freundin will am Flohmarkt Limonade verkaufen, hat aber kein Geld für Zitronen und Becher. Du borgst ihr 100 Euro. Sie nimmt damit 130 Euro ein. 100 gibt sie dir zurück, 10 zahlt sie als Zinsen, 20 bleiben ihr. Ohne dein Geld hätte sie gar nichts verdient."],
          g(el) {
            const X = [...Array.from({ length: 10 }, (_, i) => 19 + i * 22), 255, 297, 320];
            const s = bild(el, 340, 212, "Limonadenstand, darunter die Einnahmen in Zehn-Euro-Münzen", `${mensch(170, 104, "d", 1.3)}<rect x="96" y="70" width="148" height="46" class="fp rand"/><path class="lt fett" d="M100 70V22M240 70V22"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path class="${i % 2 ? "fp" : "fa"} rand" d="M${86 + i * 28} 8H${114 + i * 28}V24Q${100 + i * 28} 36 ${86 + i * 28} 24Z"/>`).join("")}<g transform="translate(212 69)"><path class="fc rand" d="M-12 0L-15 -26H15L12 0Z"/><path class="lt dick" d="M15 -22Q26 -18 13 -6"/></g><ellipse cx="116" cy="63" rx="11" ry="7" class="fc rand"/><ellipse cx="136" cy="63" rx="11" ry="7" class="fc rand"/>${T(118, 184, "zurück an dich", "klein mitte")}${T(255, 184, "Zinsen", "klein mitte")}${T(306, 136, "für sie", "klein mitte")}${X.map((x) => `<circle cx="${x}" cy="156" r="10" class="leer"/>`).join("")}<g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Eingenommen", min: 0, max: 130, schritt: 10, wert: 60, text: (w) => `${w} €` }, (w) => {
              const n = w / 10; $(s, "#m").innerHTML = X.slice(0, n).map((x, i) => muenze(x, 156, 10, i < 10 ? "b" : i < 11 ? "c" : "d")).join("");
              z.innerHTML = w < 100 ? "Zuerst muss das <b>geborgte Geld</b> wieder hereinkommen." : w < 110 ? "Die 100 Euro sind da. Es fehlen noch die Zinsen." : w < 120 ? "Jetzt gehen sich auch die <b>10 Euro Zinsen</b> aus." : `Alles bezahlt. <b>${w - 110} Euro</b> gehören ihr.`;
            });
            zeile(el, "Erfundenes Beispiel. Jede Münze steht für 10 Euro.");
          },
        },
        {
          h: "Prozent heißt: von je 100 Euro",
          t: ["Wie hoch die Leihgebühr ist, sagt man in <b>Prozent</b>. Das heißt einfach „von hundert“. Bei 10 Prozent Zinsen kommen zu je 100 Euro 10 Euro dazu. Bei 3 Prozent sind es 3 Euro.",
            "Fast immer ist damit gemeint: pro Jahr. Und je mehr Geld, desto mehr Zinsen: Borgst du 200 Euro her, bekommst du bei 10 Prozent 20 Euro."],
          g(el) {
            const s = bild(el, 340, 196, "Brett mit hundert Münzen, daneben die Zinsen", `<rect x="4" y="4" width="188" height="188" rx="8" class="fd rand"/><g class="voll">${Array.from({ length: 100 }, (_, i) => `<circle cx="${17 + (i % 10) * 18}" cy="${17 + Math.floor(i / 10) * 18}" r="7.500" class="fb rand"/>`).join("")}</g><path class="lt fett" d="M204 98H220M212 90V106"/><g id="m" class="voll"></g><text id="t" x="284" y="30" class="gross mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Zinssatz", min: 1, max: 10, wert: 3, text: (w) => `${w} Prozent` }, (w) => {
              $(s, "#m").innerHTML = Array.from({ length: w }, (_, i) => `<circle cx="${262 + (i % 2) * 42}" cy="${60 + Math.floor(i / 2) * 29}" r="12" class="fc rand"/>`).join("");
              $(s, "#t").textContent = `+ ${w} €`; z.innerHTML = `${w} Prozent Zinsen: Zu 100 Euro ${w === 1 ? "kommt" : "kommen"} nach einem Jahr <b>${w} Euro</b> dazu.`;
            });
            zeile(el, "Jede Münze ist ein Euro.");
          },
        },
        {
          h: "Die Bank steht in der Mitte",
          t: ["Meist borgst du dein Geld nicht direkt einer Freundin. Du legst es auf ein Sparkonto. Damit borgst du es der Bank, und dafür zahlt sie dir Zinsen.",
            "Die Bank verborgt selbst Geld, zum Beispiel an jemanden, der eine Küche kauft. Das nennt man <b>Kredit</b>. Dafür verlangt sie mehr Zinsen, als sie dir gibt. Vom Unterschied zahlt sie ihre Leute, gleicht Verluste aus und verdient daran."],
          g(el) {
            const s = bild(el, 340, 214, "Du, die Bank und eine Kundin, die sich Geld ausborgt", `<path class="lt dick" d="M6 124H334"/>${mensch(30, 122, "b", 1.3)}${mensch(310, 122, "d", 1.3)}<path class="fd rand" d="M116 44L170 12L224 44Z"/><rect x="122" y="44" width="96" height="12" class="fd rand"/>${[130, 153, 176, 199].map((x) => `<rect x="${x}" y="56" width="11" height="56" class="fp rand"/>`).join("")}<rect x="114" y="112" width="112" height="12" class="fd rand"/>${pfeil(62, 88, 108, 88)}${pfeil(232, 88, 278, 88)}${T(84, 76, "100 €", "klein mitte")}${T(256, 76, "100 €", "klein mitte")}${T(30, 146, "du", "klein mitte")}${T(170, 146, "Bank", "klein mitte")}${T(298, 146, "nimmt Kredit", "klein mitte")}<g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Die Bank gibt dir", min: 0, max: 5, wert: 2, text: (w) => `${w} von 6 €` }, (w) => {
              const reihe = (m, n, k) => Array.from({ length: n }, (_, i) => muenze(m + ((i % 3) - (Math.min(3, n) - 1) / 2) * 24, 168 + Math.floor(i / 3) * 24, 10, k)).join("");
              $(s, "#m").innerHTML = reihe(38, w, "c") + reihe(170, 6 - w, "c") + `${pfeil(282, 178, 220, 178)}${w ? pfeil(120, 178, 82, 178) : ""}`;
              z.innerHTML = `Der Kredit bringt 6 Euro Zinsen. Du bekommst <b>${w}</b>, die Bank behält <b>${6 - w}</b>.`;
            });
            zeile(el, "Erfundene Zahlen und vereinfacht: Die Bank reicht nicht genau deinen Schein weiter.");
          },
        },
      ],
      merk: "Zinsen sind die Leihgebühr für Geld. Wer es herborgt, verzichtet darauf und will etwas dafür. Wer es ausborgt, zahlt, weil er das Geld jetzt brauchen kann.",
      frage: { f: "Du hast 100 Euro auf einem Sparkonto. Wofür zahlt dir die Bank Zinsen?", a: ["Als Belohnung, weil Sparen vernünftig ist", "Weil du ihr das Geld geborgt hast", "Für nichts, Geld am Konto wird von selbst mehr"], r: 1, w: "Auch ein Sparkonto ist geborgtes Geld. Die Bank ist hier in der Rolle des Nachbarn, der sich dein Rad ausgeborgt hat." },
    },
    {
      titel: "Warum wächst das Geld immer schneller?",
      schritte: [
        {
          h: "Eier essen oder ausbrüten?",
          t: ["Stell dir vor, du hast eine Henne. Isst du ihre Eier, bleibt es bei einer Henne, jedes Jahr. Lässt du aber ausbrüten, wird aus einem Ei eine zweite Henne. Und die legt auch wieder Eier.",
            "Im nächsten Jahr kommen also nicht gleich viele Hennen dazu, sondern mehr. Der Grund: Die Jungen bekommen selbst Junge. Merk dir dieses Bild, gleich wird es zu Geld."],
          g(el) {
            let brut = 1, n = 3;
            const s = bild(el, 340, 196, "Hennen, die sich vermehren oder nicht", `<path class="fd" d="M0 24H340V196H0Z" opacity=".5"/><g id="h"></g>`);
            const z = zeile(el), ei = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="13" class="fc rand"/>`;
            const mal = () => {
              const k = 2 ** n, ort = (i) => [32 + (i % 6) * 55, 50 + Math.floor(i / 6) * 58];
              $(s, "#h").innerHTML = brut ? Array.from({ length: k }, (_, i) => henne(...ort(i), i === 0 ? "b" : i <= n ? "c" : "a")).join("") : henne(...ort(0), "b") + Array.from({ length: n }, (_, i) => ei(ort(i + 1)[0], 62)).join("");
              z.innerHTML = brut ? `Nach ${nach(n)}: <b>${k} ${k === 1 ? "Henne" : "Hennen"}</b>.${n > 2 ? ` Davon sind ${k - 1 - n} schon Enkelinnen oder noch jünger.` : n === 2 ? " Die letzte ist schon eine Enkelin." : ""}` : `Nach ${nach(n)}: noch immer <b>eine Henne</b>.${n ? ` ${n} ${n === 1 ? "Ei" : "Eier"} gegessen.` : ""}`;
            };
            wahl(el, ["Eier essen", "Ausbrüten"], (i) => { brut = i; mal(); }, 1);
            regler(el, { name: "Zeit", min: 0, max: 4, wert: 2, text: jahre }, (v) => { n = v; mal(); });
            zeile(el, "Stark vereinfacht: Jede Henne sorgt pro Jahr für genau eine neue.");
          },
        },
        {
          h: "Auch Zinsen bekommen Zinsen",
          t: ["Jetzt mit Geld. Aus Teil 1 weißt du: Wer Geld herborgt, bekommt Zinsen. Du hast also 100 Euro am Konto, zu 10 Prozent im Jahr. Das sind zehn Zehner, und jeder bringt pro Jahr einen Euro. Macht 110 Euro.",
            "Lässt du die Zinsen liegen, sind es jetzt elf Zehner. Auch der neue bringt im zweiten Jahr einen Euro. Du bekommst also 11 Euro statt 10. Dieser eine Euro extra ist der <b>Zinseszins</b>: Zinsen auf Zinsen."],
          g(el) {
            const s = bild(el, 340, 208, "Zehn-Euro-Münzen, jede bringt einen Euro", `<g id="m"></g><text id="t" x="334" y="200" class="gross ende"></text>`);
            const z = zeile(el);
            wahl(el, ["Erstes Jahr", "Zweites Jahr"], (j) => {
              $(s, "#m").innerHTML = Array.from({ length: 10 + j }, (_, i) => { const x = 28 + (i % 4) * 82, y = 26 + Math.floor(i / 4) * 62, neu = i === 10; return `<path class="lt" d="M${x + 18} ${y}H${x + 28}"/>${muenze(x, y, 20, neu ? "c" : "b", "10")}${muenze(x + 40, y, 13, neu ? "a" : "c", "1")}`; }).join("");
              $(s, "#t").textContent = j ? "+ 11 €" : "+ 10 €";
              z.innerHTML = j ? "Elf Zehner bringen 11 Euro. Der <b>neue Zehner</b> arbeitet schon mit. Macht 121 Euro." : "Zehn Zehner bringen <b>zehn Euro</b>. Macht 110 Euro.";
            });
            zeile(el, "10 Prozent sind viel mehr als auf einem üblichen Sparkonto. So rechnet es sich nur leichter.");
          },
        },
        {
          h: "Jedes Jahr kommt mehr dazu",
          t: ["Ein Euro extra klingt nach nichts. Aber es bleibt nicht dabei. Im dritten Jahr bringt das Geld schon 12 Euro, im vierten gut 13.",
            "Es läuft im Kreis: Mehr Geld bringt mehr Zinsen, und mehr Zinsen machen mehr Geld. Der Zinssatz bleibt dabei die ganze Zeit gleich, immer 10 Prozent. Nur das, wovon die 10 Prozent gerechnet werden, wird größer. Genau wie bei den Hennen."],
          g(el) {
            const s = bild(el, 340, 190, "Münzen, die in einem Jahr dazukommen", `<g id="m" class="voll"></g><text id="t" x="290" y="92" class="gross mitte"></text><text id="u" x="290" y="112" class="klein mitte"></text>${T(6, 186, "Zinsen nur in diesem Jahr", "klein")}`);
            const z = zeile(el);
            regler(el, { name: "Jahr", min: 1, max: 20, wert: 5, text: (w) => `${w}. Jahr` }, (w) => {
              const v = 10 * 1.1 ** (w - 1), n = Math.round(v);
              $(s, "#m").innerHTML = Array.from({ length: n }, (_, i) => `<circle cx="${14 + (i % 10) * 23}" cy="${158 - Math.floor(i / 10) * 23.500}" r="10" class="f${i < 10 ? "c" : "a"} rand"/>`).join("");
              $(s, "#t").textContent = `+ ${n} €`; $(s, "#u").textContent = `im ${w}. Jahr`;
              z.innerHTML = w === 1 ? "Im ersten Jahr gibt es <b>nur Zinsen vom Startgeld</b>." : `10 Euro kommen vom Startgeld, <b>${n - 10} Euro</b> sind Zinseszins.`;
            });
            zeile(el, "Eigene Rechnung mit 100 Euro Startgeld, auf ganze Euro gerundet.");
          },
        },
        {
          h: "Lange sieht man fast nichts",
          t: ["Zwei Freundinnen haben je 100 Euro. Die eine hebt die Zinsen jedes Jahr ab und legt sie in eine Lade. Dort bringen sie nichts mehr. Die andere lässt alles am Konto liegen.",
            "Nach zehn Jahren ist der Abstand klein: 200 Euro gegen 259. Nach 40 Jahren steht es 500 gegen rund 4.500. Die große Wirkung kommt erst am Schluss, weil dann schon so viel Geld da ist, das selbst Zinsen bringt."],
          g(el) {
            const s = bild(el, 340, 214, "Zwei Münzhaufen wachsen verschieden schnell", `<path class="lt dick" d="M4 176H82M100 176H336"/><g id="m" class="voll"></g>${T(43, 192, "abgehoben", "klein mitte")}${T(218, 192, "liegen gelassen", "klein mitte")}<text id="a" x="43" y="211" class="mitte fett"></text><text id="b" x="218" y="211" class="mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 40, schritt: 5, wert: 20, text: jahre }, (w) => {
              const A = 100 + 10 * w, B = 100 * 1.1 ** w, na = A / 50, nb = Math.round(B / 50), m = (x0, sp, n) => Array.from({ length: n }, (_, i) => `<circle cx="${x0 + (i % sp) * 21}" cy="${165 - Math.floor(i / sp) * 19.500}" r="9" class="f${i < 2 ? "b" : i < na ? "c" : "a"} rand"/>`).join("");
              $(s, "#m").innerHTML = m(22, 3, na) + m(113, 11, nb); $(s, "#a").textContent = `${euro(A)} €`; $(s, "#b").textContent = `${euro(B)} €`;
              z.innerHTML = w === 0 ? "Beide starten mit <b>100 Euro</b>." : w <= 10 ? `Nach ${nach(w)} liegen sie noch <b>nah beisammen</b>.` : `Nach ${nach(w)} ist es rechts <b>${zahl(B / A, 1)}-mal</b> so viel.`;
            });
            zeile(el, "Eigene Rechnung mit 10 Prozent, ohne Steuern und Gebühren. Jede Münze sind 50 Euro. Links ist das Geld in der Lade mitgezählt.");
          },
        },
      ],
      merk: "Bleiben Zinsen liegen, bringen sie selbst Zinsen. Mehr Geld bringt mehr Zinsen, und die machen wieder mehr Geld. Darum wird der Zuwachs jedes Jahr größer.",
      frage: { f: "Anna und Ben haben je 100 Euro zu 10 Prozent. Ben hebt seine Zinsen immer ab, Anna nie. Wann bekommen beide gleich viel Zinsen?", a: ["In jedem Jahr, der Zinssatz ist ja gleich", "In keinem einzigen Jahr", "Nur im ersten Jahr"], r: 2, w: "Im ersten Jahr haben beide genau 100 Euro. Ab dem zweiten liegt bei Anna mehr, also bringen dieselben 10 Prozent bei ihr auch mehr." },
    },
    {
      titel: "Wann arbeitet der Zinseszins gegen dich?",
      schritte: [
        {
          h: "Schulden sind ein Loch, das tiefer wird",
          t: ["Bisher hast du Geld hergeborgt und Zinsen bekommen. Jetzt tauschen wir: Du borgst dir 100 Euro aus und musst 10 Prozent Zinsen zahlen. Zahlst du nichts, kommen die Zinsen zur Schuld dazu.",
            "Nach einem Jahr schuldest du 110 Euro, nach zwei Jahren 121. Es ist dieselbe Rechnung wie beim Sparen, nur geht es abwärts. Wie ein Loch, das sich von selbst tiefer gräbt."],
          g(el) {
            const o = 132, s = bild(el, 340, 226, "Links wächst ein Münzstapel nach oben, rechts ein Loch nach unten", `<rect y="${o}" width="340" height="94" class="fd"/><g id="l"></g><path class="lt dick" d="M0 ${o}H214M296 ${o}H340"/><g id="m"></g><text id="a" x="85" y="172" class="gross mitte"></text>${T(85, 192, "gehören dir", "klein mitte")}<text id="b" x="255" y="50" class="gross mitte"></text>${T(255, 70, "schuldest du", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 2, text: jahre }, (w) => {
              const B = 100 * 1.1 ** w, h = B * 0.3;
              $(s, "#l").innerHTML = loch(255, o, h, 41) + mensch(255, o + h - 1, "b");
              $(s, "#m").innerHTML = `${[["a", h], ["c", 30 + 3 * w], ["b", 30]].map(([f, t]) => `<rect x="55" y="${(o - t).toFixed(1)}" width="60" height="${t.toFixed(1)}" class="f${f} rand"/>`).join("")}<path class="lt" d="${Array.from({ length: Math.floor(h / 6) }, (_, i) => `M55 ${(o - (i + 1) * 6).toFixed(1)}h60`).join("")}"/>${mensch(85, o - h, "b")}`;
              $(s, "#a").textContent = $(s, "#b").textContent = `${euro(B)} €`;
              z.innerHTML = w === 0 ? "Links 100 Euro gespart, rechts 100 Euro Schulden." : `Nach ${nach(w)}: links so viel <b>hinauf</b> wie rechts <b>hinunter</b>.`;
            });
            zeile(el, "Eigene Rechnung mit 10 Prozent. Niemand zahlt ein oder zurück.");
          },
        },
        {
          h: "Das passiert am überzogenen Konto",
          t: ["Besonders leicht passiert das am normalen Konto. Gibst du mehr aus, als drauf ist, rutscht es ins Minus. Du hast es <b>überzogen</b>, und die Bank borgt dir das fehlende Geld. Laut Arbeiterkammer kostete das im Februar 2023 je nach Konto etwa 7 bis 13 Prozent im Jahr.",
            "Die Zinsen zieht die Bank vom selben Konto ab. Das Minus wird dadurch größer, und beim nächsten Mal zahlst du auch dafür Zinsen."],
          g(el) {
            let n = 0;
            const s = bild(el, 340, 216, "Handy mit einem Konto, das immer weiter ins Minus rutscht", `<rect x="62" y="2" width="216" height="212" rx="20" class="fl"/><rect x="72" y="14" width="196" height="188" rx="10" class="fp rand"/>${T(170, 36, "dein Konto", "klein mitte")}<text id="k" x="170" y="66" class="gross mitte"></text><path class="lt" d="M84 80H256"/><g id="r"></g>`);
            const z = zeile(el);
            const mal = () => {
              const B = 100 * 1.1 ** n;
              $(s, "#k").textContent = `−${zahl(B, 2)} €`;
              $(s, "#r").innerHTML = Array.from({ length: n }, (_, i) => `<rect x="80" y="${86 + i * 28}" width="180" height="24" rx="5" class="${i === n - 1 ? "fc" : "fd"}"/>${T(88, 103 + i * 28, "Zinsen", `klein${i === n - 1 ? " aufc" : ""}`)}${T(254, 103 + i * 28, `−${zahl(10 * 1.1 ** i, 2)} €`, `klein ende fett${i === n - 1 ? " aufc" : ""}`)}`).join("");
              z.innerHTML = n === 0 ? "Du hast das Konto um <b>100 Euro</b> überzogen. Drück den Knopf." : n === 1 ? "10 Euro Zinsen werden abgezogen. Das <b>Minus wächst</b>." : "Die Zinsen sind <b>höher als im Jahr davor</b>, obwohl du nichts gekauft hast.";
            };
            mal();
            knopf(el, "Ein Jahr warten", (k) => { n = (n + 1) % 5; mal(); k.textContent = n === 4 ? "Von vorne" : "Ein Jahr warten"; });
            zeile(el, "Vereinfacht: 10 Prozent, einmal im Jahr abgezogen, ohne Gebühren.");
          },
        },
        {
          h: "Nur die Zinsen zahlen reicht nicht",
          t: ["Wie kommst du aus dem Loch? Du schaufelst Erde hinein, du zahlst also zurück. Die Zinsen graben aber gleichzeitig weiter. Bei 100 Euro Schulden und 10 Prozent sind das 10 Euro im Jahr.",
            "Zahlst du genau 10 Euro, bleibt das Loch gleich tief, jahrelang. Zahlst du weniger, wird es trotzdem tiefer. Erst was über die Zinsen hinausgeht, macht die Schuld kleiner."],
          g(el) {
            let r = 10, n = 5; const o = 62, k = 0.5;
            const s = bild(el, 340, 204, "Loch, das je nach Zahlung tiefer oder flacher wird", `<rect y="${o}" width="340" height="142" class="fd"/><g id="l"></g><g id="g"></g><path class="lt punktiert" d="M84 ${o + 100 * k}H256"/>${T(78, o + 100 * k + 5, "Anfang", "klein ende")}<text id="t" x="298" y="${o + 55}" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            const mal = () => {
              const [d, frei] = schuld(r, n), t = d * k;
              $(s, "#l").innerHTML = loch(170, o, t, 76) + mensch(170, o + t - 1, "b"); $(s, "#g").innerHTML = `<path class="lt dick" d="M0 ${o}H94M246 ${o}H340"/>`; $(s, "#t").textContent = `${euro(d)} €`;
              z.innerHTML = frei ? `<b>Heraußen.</b> Nach ${nach(frei)} ist die Schuld weg.` : n === 0 ? "So tief ist das Loch am Anfang: <b>100 Euro</b>." : r < 10 ? `Die Zinsen graben schneller, als du schaufelst. Das Loch wird <b>tiefer</b>.` : r === 10 ? "Du zahlst nur die Zinsen. Das Loch bleibt <b>gleich tief</b>." : "Du schaufelst schneller, als die Zinsen graben. Es wird <b>flacher</b>.";
            };
            regler(el, { name: "Du zahlst im Jahr", min: 0, max: 20, schritt: 5, wert: 10, text: (w) => `${w} €` }, (w) => { r = w; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 6, text: jahre }, (w) => { n = w; mal(); });
            zeile(el, "Eigene Rechnung: 10 Prozent, du zahlst immer am Jahresende.");
          },
        },
        {
          h: "Früh gezahlt spart am meisten",
          t: ["Angenommen, du kannst einmal 50 Euro zurückzahlen. Ist es egal, wann? Nein. Jeder Euro, der weg ist, kann keine Zinsen mehr verursachen, und auch keine Zinsen auf Zinsen.",
            "Zahlst du sofort, schuldest du nach zehn Jahren noch rund 130 Euro. Zahlst du erst am Ende, sind es 209. Es sind dieselben 50 Euro. Nur hatte die Schuld im zweiten Fall zehn Jahre länger Zeit zu wachsen."],
          g(el) {
            const o = 52, k = 0.52, s = bild(el, 340, 204, "Tiefe des Lochs nach zehn Jahren, je nachdem wann gezahlt wurde", `<rect y="${o}" width="340" height="152" class="fd"/><g id="l"></g><path class="lt dick" d="M0 ${o}H94M246 ${o}H340"/><text id="t" x="298" y="${o + 56}" class="mittel mitte fett"></text><path class="lt punktiert" d="M84 ${o + 259.4 * k}H256"/>${T(78, o + 259.4 * k - 10, "ohne", "klein ende")}${T(78, o + 259.4 * k + 5, "Zahlung", "klein ende")}`);
            const z = zeile(el);
            regler(el, { name: "Du zahlst 50 Euro", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "sofort" : `nach ${nach(w)}`) }, (w) => {
              const d = 100 * 1.1 ** 10 - 50 * 1.1 ** (10 - w);
              $(s, "#l").innerHTML = loch(170, o, d * k, 76) + mensch(170, o + d * k - 1, "b"); $(s, "#t").textContent = `${euro(d)} €`;
              z.innerHTML = `So tief ist das Loch nach zehn Jahren. Deine 50 Euro haben <b>${euro(50 * 1.1 ** (10 - w))} Euro Schulden</b> verhindert.`;
            });
            zeile(el, "Eigene Rechnung: 100 Euro Schulden, 10 Prozent, sonst keine Zahlungen.");
          },
        },
      ],
      paare: [["Zinsen", "Leihgebühr für geborgtes Geld"], ["Zinseszins", "Zinsen auf Zinsen, die liegen geblieben sind"], ["10 Prozent", "10 Euro von je 100 Euro"], ["Konto überziehen", "Sich bei der Bank Geld ausborgen"]],
      merk: "Bei Schulden gilt dieselbe Rechnung, nur gräbt sie ein Loch. Kleiner wird die Schuld erst, wenn du mehr zahlst, als an Zinsen dazukommt. Je früher, desto besser.",
      frage: { f: "Jemand hat 200 Euro Schulden zu 10 Prozent und zahlt jedes Jahr 20 Euro. Wie steht es nach zehn Jahren?", a: ["Die Schuld ist weg, denn 10 mal 20 ist 200", "Es sind noch immer 200 Euro", "Die Hälfte ist geschafft"], r: 1, w: "10 Prozent von 200 sind 20 Euro. Die Zahlung deckt also gerade die Zinsen, von der Schuld selbst geht kein Cent weg." },
    },
  ],
  quellen: [
    ["Deutsche Bundesbank: Was sind Zinsen?", "https://www.bundesbank.de/de/service/schule-und-bildung/erklaerfilme/was-sind-zinsen--860012"],
    ["Arbeiterkammer Wien: FAQ Girokonten, Februar 2023", "https://wien.arbeiterkammer.at/beratung/konsumentenschutz/geld/konto/FAQ_Girokonten_2023.pdf"],
    ["Alle Beispiele und Beträge: eigene Rechnung", ""],
  ],
};
