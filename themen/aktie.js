import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, pfeil, zahl, T } from "../grafik.js";

export const karte = {
  id: "aktie", kat: "geld", titel: "Was ist eine Aktie?", kurz: "Aktie",
  deckel: `<path class="fl" d="M136 24H156V80H136Z"/><path class="fb rand" d="M20 92V58L70 92V58L120 92V58L170 92V130H120V168H20Z"/><path class="lt" d="M70 92V168M120 92V130M20 92H170M20 130H120"/><rect x="130" y="138" width="54" height="42" class="fa rand"/><rect x="142" y="150" width="12" height="16" class="fp"/><rect x="161" y="150" width="12" height="16" class="fp"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const euro = (n) => zahl(n).replace(/\s/g, ".");
const TEIL = Array.from({ length: 20 }, (_, i) => i), LISA = (i) => i % 5 < 2; // die zwei linken Spalten gehören Lisa
// Die Bäckerei aus 20 Stücken, 200 breit und 126 hoch. farbe(i) gibt die Fläche für jedes Stück.
const baeckerei = (x, y, g, farbe = () => "fb") => `<g transform="translate(${x} ${y}) scale(${g})"><path class="lt dick" d="M100 -2V-12"/><ellipse cx="100" cy="-25" rx="27" ry="13" class="fc rand"/><path class="lt" d="M84 -19L92 -32M96 -17L104 -33M108 -18L116 -31"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path class="${i % 2 ? "fp" : "fc"} rand" d="M${i * 25} 0H${i * 25 + 25}V18Q${i * 25 + 12.5} 32 ${i * 25} 18Z"/>`).join("")}${TEIL.map((i) => `<g class="stueck"><rect x="${(i % 5) * 40}" y="${26 + Math.floor(i / 5) * 25}" width="40" height="25" class="${farbe(i)} rand"/><rect x="${(i % 5) * 40 + 14}" y="${32 + Math.floor(i / 5) * 25}" width="12" height="12" class="fp"/></g>`).join("")}</g>`;
// Eine Aktie sieht aus wie ein Stück der Bäckerei
const aktie = (x, y, f = "a", g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><rect x="-16" y="-10" width="32" height="20" class="f${f} rand"/><rect x="-5" y="-5" width="10" height="10" class="fp"/></g>`;
const muenze = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" class="fc rand voll"/><path class="lt" d="M${x - r * 0.45} ${y}h${r * 0.9}"/>`;
const mensch = (x, y, f = "b", hut = 0, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="f${f} rand" d="M-16 32Q-16 2 0 2Q16 2 16 32Z"/><circle cy="-9" r="11" class="fp rand"/>${hut ? `<path class="fp rand" d="M-9 -16V-24Q-16 -28 -11 -34Q-6 -37 0 -36Q6 -37 11 -34Q16 -28 9 -24V-16Z"/>` : ""}</g>`;
const ei = (x, y, g = 1) => `<ellipse cx="${x}" cy="${y}" rx="${11 * g}" ry="${14 * g}" class="fp rand"/>`;
const platsch = (x, y) => `<path class="fp rand" d="M${x - 17} ${y}q2 -7 10 -5q6 -6 12 -1q10 -2 11 5q-3 6 -11 4q-8 5 -13 0q-8 2 -9 -3Z"/><circle cx="${x}" cy="${y - 1}" r="4.5" class="fc rand voll"/>`;
// Eierkarton: Plätze in Reihen, die ersten n sind voll
const karton = (x, y, spalten, reihen, n, f = "b") => `<rect x="${x}" y="${y}" width="${spalten * 36 + 8}" height="${reihen * 42 + 8}" rx="8" class="f${f} rand"/>${Array.from({ length: spalten * reihen }, (_, i) => { const X = x + 22 + (i % spalten) * 36, Y = y + 25 + Math.floor(i / spalten) * 42; return `<ellipse cx="${X}" cy="${Y}" rx="14" ry="17" class="fd rand"/>${i < n ? ei(X, Y) : ""}`; }).join("")}`;
const korb = (w, h) => `<path class="fgp" d="M${-w / 2} ${-h}H${w / 2}L${w * 0.38} 0H${-w * 0.38}Z"/><path class="fb rand" d="M${-w / 2} ${-h}H${w / 2}L${w * 0.38} 0H${-w * 0.38}Z"/><path class="lt" d="M${-w * 0.46} ${-h * 0.66}H${w * 0.46}M${-w * 0.42} ${-h * 0.33}H${w * 0.42}"/>`;
const eier = (n) => (n === 1 ? "1 Ei" : `${n} Eier`);

export default {
  einstieg: "Was gehört dir eigentlich, wenn du eine Aktie kaufst? Wir fangen klein an: bei einer Bäckerei, die einen neuen Ofen braucht.",
  schaetz: { f: "Eine Aktie verliert die Hälfte ihres Werts. Um wie viel Prozent muss sie steigen, damit sie wieder dort ist, wo sie war?", min: 0, max: 200, schritt: 5, r: 100, e: "%", w: "Aus 100 Euro sind 50 geworden. Von 50 zurück auf 100 ist eine Verdopplung, also plus 100 Prozent. In Teil 3 siehst du das mit Eiern." },
  teile: [
    {
      titel: "Was gehört dir mit einer Aktie?",
      schritte: [
        {
          h: "Eine Bäckerei braucht einen Ofen",
          t: ["Lisa hat eine kleine Bäckerei. Sie läuft gut, aber für mehr Brot braucht Lisa einen neuen Ofen. Der kostet 12.000 Euro, und so viel hat sie nicht.",
            "Sie kann sich das Geld ausborgen. Dann muss sie es zurückzahlen, auch in einem schlechten Jahr. Oder sie holt sich Leute, die mitbesitzen wollen. Die zahlen etwas ein und bekommen dafür ein Stück der Bäckerei."],
          g(el) {
            const s = bild(el, 340, 164, "Links die Bäckerei, rechts die Geldgeber, dazwischen wandert etwas hin und etwas zurück", `<g id="b"></g><g id="w"></g>${T(66, 152, "Bäckerei", "klein mitte fett")}<text id="n" x="293" y="122" class="klein mitte fett"></text><g id="p"></g>`);
            const z = zeile(el);
            wahl(el, ["Ausborgen", "Mitbesitzen"], (i) => {
              $(s, "#b").innerHTML = baeckerei(10, 60, 0.56, (k) => (i && !LISA(k) ? "fa" : "fb"));
              $(s, "#w").innerHTML = i ? mensch(264, 78, "a", 0, 0.8) + mensch(322, 78, "a", 0, 0.8) + mensch(293, 70, "a") : mensch(293, 70, "d");
              $(s, "#n").textContent = i ? "Mitbesitzer" : "Bank";
              $(s, "#p").innerHTML = `${T(188, 34, "jetzt", "klein mitte")}${muenze(166, 50)}${muenze(188, 50)}${muenze(210, 50)}${pfeil(240, 72, 136, 72, "lt dick", 10)}${pfeil(136, 128, 240, 128, "lt dick", 10)}${i ? aktie(166, 106) + aktie(210, 106) + T(188, 152, "ein Stück der Firma", "klein mitte") : muenze(155, 106) + muenze(177, 106) + muenze(199, 106) + muenze(221, 106) + T(188, 152, "später, mit Zinsen", "klein mitte")}`;
              z.innerHTML = i ? "Geld kommt herein, <b>Stücke der Bäckerei gehen hinaus</b>. Zurückzahlen muss Lisa nichts." : "Die Bäckerei bleibt ganz bei Lisa, aber sie muss <b>mehr zurückzahlen</b>, als sie bekommen hat.";
            });
          },
        },
        {
          h: "Die Firma in gleiche Stücke teilen",
          t: ["Lisa holt sich Mitbesitzer. Dafür wird die Bäckerei in 20 gleiche Stücke geteilt. Acht behält Lisa. Die anderen zwölf verkauft die Bäckerei um je 1.000 Euro. Damit ist der Ofen bezahlt.",
            "So ein Stück heißt <b>Aktie</b>. Kaufst du eine, gehört dir ein Zwanzigstel von allem: vom Ofen, vom Namen, aber auch von den Problemen. Einen Sessel mitnehmen darfst du deshalb nicht. Dir gehört ein Anteil am Ganzen, kein bestimmter Gegenstand."],
          g(el) {
            const mein = TEIL.map((i) => i === 8);
            const s = bild(el, 340, 196, "Bäckerei aus zwanzig Stücken, acht davon gehören Lisa", `${baeckerei(50, 48, 1.2)}`);
            const z = zeile(el);
            const mal = (lisa) => {
              $$(s, ".stueck").forEach((g, i) => setze(g.firstElementChild, { class: `${LISA(i) ? "fb" : mein[i] ? "fa" : "fd"} rand` }));
              const n = mein.filter(Boolean).length;
              z.innerHTML = lisa ? "Dieses Stück behält <b>Lisa</b>. Nimm eines von den anderen." : n ? `Dir ${n === 1 ? "gehört" : "gehören"} <b>${n} von 20 Aktien</b>, also ${n * 5} Prozent der Bäckerei.` : "Dir gehört noch nichts. Tipp auf ein freies Stück.";
            };
            tippbar(s, ".stueck", (i) => { if (!LISA(i)) mein[i] = !mein[i]; mal(LISA(i)); }); mal();
            zeile(el, "Tipp auf die Stücke. Links, das sind Lisas acht. Echte Firmen mit Aktien sind viel größer und haben oft Millionen davon.");
          },
        },
        {
          h: "Pro Aktie eine Stimme",
          t: ["Wem etwas gehört, der darf mitreden. Üblicherweise einmal im Jahr treffen sich alle, die Aktien haben, und stimmen über wichtige Fragen ab.",
            "Gezählt werden dabei nicht die Köpfe, sondern die Aktien. Lisa hat acht, also hat sie acht Stimmen. Mit einer einzigen Aktie bist du dabei, allein entscheidest du aber fast nichts. Den Alltag in der Firma regelt ohnehin die Chefetage."],
          g(el) {
            const L = [["Lisa", 8, "b", 1], ["Du", 1, "a", 0], ["Ali", 5, "c", 0], ["Eva", 6, "d", 0]], ja = [1, 1, 0, 0], X = [50, 130, 210, 290];
            const s = bild(el, 340, 214, "Vier Leute stimmen ab, jeder mit so vielen Stimmen wie Aktien", `${L.map(([n, a, f, h], i) => `<g class="wer"><rect x="${X[i] - 38}" y="4" width="76" height="134" fill="none" pointer-events="all"/>${mensch(X[i], 52, f, h)}${T(X[i], 102, `${n}: ${a}`, "klein mitte fett")}<rect x="${X[i] - 26}" y="110" width="52" height="24" rx="5" class="fd rand karte"/><text x="${X[i]}" y="127" class="mitte fett was"></text></g>`).join("")}<g id="k"></g><path class="lt dick" d="M170 150V188"/>${T(10, 206, "dafür", "klein")}${T(330, 206, "dagegen", "klein ende")}`);
            const z = zeile(el);
            const mal = () => {
              const n = L.reduce((a, [, k], i) => a + ja[i] * k, 0), farben = [...L.flatMap(([, k, f], i) => (ja[i] ? Array(k).fill(f) : [])), ...L.flatMap(([, k, f], i) => (ja[i] ? [] : Array(k).fill(f)))];
              $(s, "#k").innerHTML = farben.map((f, i) => `<rect x="${(i < n ? 8 : 12) + i * 16}" y="157" width="15" height="24" class="f${f} rand"/>`).join("");
              $$(s, ".was").forEach((t, i) => { t.textContent = ja[i] ? "Ja" : "Nein"; }); $$(s, ".karte").forEach((t, i) => setze(t, { class: `${ja[i] ? "fp" : "fd"} rand karte` }));
              z.innerHTML = `${n} Stimmen dafür, ${20 - n} dagegen: <b>${n > 10 ? "Die Filiale kommt" : "Die Filiale kommt nicht"}</b>.`;
            };
            tippbar(s, ".wer", (i) => { ja[i] = 1 - ja[i]; mal(); }); mal();
            zeile(el, "Die Frage: Soll es eine zweite Filiale geben? Tipp die Leute an. Es gibt auch Aktien ohne Stimme.");
          },
        },
        {
          h: "Ein Teil vom Gewinn",
          t: ["Bleibt am Ende des Jahres Geld übrig, ist das der Gewinn. Die Firma kann ihn behalten, etwa für neue Maschinen. Oder sie verteilt einen Teil davon an alle, denen sie gehört.",
            "Jede Aktie bekommt dabei gleich viel. Dieses Geld heißt <b>Dividende</b>. Versprochen ist sie nicht. In einem schlechten Jahr kann sie klein sein oder ganz ausfallen. Auch das ist der Unterschied zum Ausborgen: Dir schuldet niemand etwas."],
          g(el) {
            const s = bild(el, 340, 200, "Links die Kasse der Firma, rechts zwanzig Aktien, auf die Münzen verteilt werden", `<path class="fd rand" d="M14 52H94V160Q94 168 86 168H22Q14 168 14 160Z"/><rect id="f" x="17" width="74" class="fc"/><path class="lt dick" d="M10 52H98"/>${T(54, 188, "in der Kasse", "klein mitte")}<text id="k" x="54" y="40" class="mitte fett"></text><g id="a"></g>${T(228, 188, "20 Aktien, eine ist deine", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Wird verteilt", min: 0, max: 2000, schritt: 500, wert: 1000, text: (w) => `${euro(w)} €` }, (w) => {
              const n = w / 500, h = 110 * (1 - w / 2000);
              setze($(s, "#f"), { y: 166 - h, height: Math.max(0.1, h) }); $(s, "#k").textContent = `${euro(2000 - w)} €`;
              $(s, "#a").innerHTML = TEIL.map((i) => { const x = 142 + (i % 5) * 43, y = 40 + Math.floor(i / 5) * 40; return aktie(x, y, i === 8 ? "a" : LISA(i) ? "b" : "d", 1.1) + Array.from({ length: n }, (_, j) => `<ellipse cx="${x}" cy="${y - 2 - j * 5}" rx="10" ry="4.5" class="fc rand voll"/>`).join(""); }).join("");
              z.innerHTML = w ? `${euro(w)} Euro geteilt durch 20 Aktien: Du bekommst <b>${w / 20} Euro</b> für deine.` : "Alles bleibt in der Firma. Du bekommst heuer <b>nichts</b>.";
            });
            zeile(el, "Beispiel: 2.000 Euro Gewinn. Eine Münze steht für 25 Euro.");
          },
        },
        {
          h: "Dein Stück darfst du weiterverkaufen",
          t: ["Die Bäckerei zahlt dir deine 1.000 Euro nicht zurück, damit ist ja der Ofen gekauft. Willst du wieder Geld sehen, musst du jemanden finden, der dir die Aktie abkauft.",
            "Dann fließt Geld von dieser Person zu dir. Die Firma bekommt davon nichts. Sie hat nur beim ersten Verkauf etwas bekommen. Der Marktplatz dafür heißt <b>Börse</b>. Wie viel dir dort jemand zahlt, ist die Frage von Teil 2."],
          g(el) {
            const s = bild(el, 340, 224, "Bäckerei oben, du links, Eva rechts, Pfeile zeigen den Weg von Geld und Aktie", `${baeckerei(120, 32, 0.5)}${mensch(46, 156, "a")}${mensch(294, 156, "c")}${T(46, 206, "Du", "mitte fett")}${T(294, 206, "Eva", "mitte fett")}<g id="l"></g>`);
            const z = zeile(el);
            wahl(el, ["Erster Verkauf", "Weiterverkauf"], (i) => {
              $(s, "#l").innerHTML = i ? `${pfeil(262, 148, 78, 148, "lt dick", 11)}${muenze(148, 132)}${muenze(170, 132)}${muenze(192, 132)}${pfeil(78, 176, 262, 176, "lt dick", 11)}${aktie(170, 196)}` : `${pfeil(40, 122, 108, 66, "lt dick", 11)}${muenze(36, 92)}${muenze(54, 78)}${muenze(72, 64)}${pfeil(122, 104, 72, 146, "lt dick", 11)}${aktie(124, 134)}`;
              z.innerHTML = i ? "Evas Geld geht <b>zu dir</b>, deine Aktie zu ihr. Die Bäckerei steht nur daneben." : "Dein Geld geht <b>in die Kasse der Bäckerei</b>, du bekommst die Aktie.";
            });
          },
        },
      ],
      merk: "Eine Aktie ist ein kleines Stück einer Firma. Meist darfst du mitstimmen, du bekommst einen Teil vom Gewinn, wenn einer verteilt wird, und du darfst dein Stück weiterverkaufen.",
      frage: { f: "Eine Brauerei hat 100 Aktien, fünf davon gehören dir. Was hast du damit?", a: ["Fünf bestimmte Fässer aus dem Keller", "Fünf Prozent von der ganzen Firma", "Fünf Prozent Zinsen, jedes Jahr fix"], r: 1, w: "Aktien sind Anteile am Ganzen, keine einzelnen Gegenstände. Und fix ist nichts: Zinsen bekommt, wer Geld herborgt, nicht wer mitbesitzt." },
    },
    {
      titel: "Wer macht den Kurs?",
      schritte: [
        {
          h: "Am Flohmarkt ist kein Preis fix",
          t: ["In Teil 1 hast du eine Aktie gekauft, also ein kleines Stück einer Firma. Was bekommst du, wenn du sie weiterverkaufst? Denk an eine alte Lampe am Flohmarkt.",
            "Die Fabrik, die sie einmal gebaut hat, redet beim Preis nicht mit. Es zählt nur, ob sich zwei Leute einigen: eine Person, die verkaufen will, und eine, die genug dafür zahlt."],
          g(el) {
            const lampe = `<path class="fc rand" d="M-22 -24L-12 -52H12L22 -24Z"/><path class="lt dick" d="M0 -24V-6"/><path class="fd rand" d="M-13 0Q-13 -8 0 -8Q13 -8 13 0Z"/>`;
            const s = bild(el, 340, 190, "Verkäuferin und Käufer am Flohmarkt mit einer alten Lampe", `${mensch(58, 92, "b", 0, 1.2)}${mensch(282, 92, "a", 0, 1.2)}<rect x="18" y="20" width="82" height="30" rx="8" class="fp rand"/>${T(59, 40, "ab 30 €", "mitte fett")}<rect x="241" y="20" width="82" height="30" rx="8" class="fp rand"/><text id="b" x="282" y="40" class="mitte fett"></text><path class="fd rand" d="M14 132H326V144H14Z"/><path class="lt dick" d="M112 144V176M228 144V176"/><g id="l">${lampe}</g><g id="g"></g>${T(58, 164, "verkauft", "klein mitte")}${T(282, 164, "kauft", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Der Käufer bietet", min: 5, max: 50, schritt: 5, wert: 15, text: (w) => `${w} €` }, (w) => {
              const ok = w >= 30; $(s, "#b").textContent = `${w} €`;
              setze($(s, "#l"), { transform: `translate(${ok ? 226 : 136} 132)` }); $(s, "#g").innerHTML = ok ? Array.from({ length: w / 5 }, (_, i) => muenze(108 + (i % 4) * 17, 122 - Math.floor(i / 4) * 17, 8)).join("") : "";
              z.innerHTML = ok ? `Beide sind einverstanden. Die Lampe wechselt um <b>${w} Euro</b> den Besitzer.` : "Zu wenig. Die Verkäuferin <b>behält die Lampe</b>, es gibt keinen Preis.";
            });
            zeile(el, "Eine Münze steht für fünf Euro.");
          },
        },
        {
          h: "Der Kurs ist der letzte Preis",
          t: ["Die Börse ist so ein Flohmarkt, nur für Aktien. Statt am Tisch treffen sich Käufer und Verkäufer heute meist im Computer. Er bringt zwei zusammen, deren Preise passen.",
            "Der Preis, auf den sich zuletzt zwei geeinigt haben, heißt <b>Kurs</b>. Mehr ist er nicht. Gefragte Aktien werden ständig gehandelt, darum zappelt die Zahl auch ständig."],
          g(el) {
            const P = [1000, 1010, 1040, 1020, 980, 990, 1030, 1060, 1050]; let n = 2;
            const s = bild(el, 340, 218, "Anzeigetafel mit dem Kurs, darunter Verkäufer und Käufer", `<rect x="20" y="6" width="300" height="106" rx="8" class="fnacht"/>${T(36, 30, "Kurs", "klein aufnacht")}<text id="k" x="36" y="62" class="gross aufnacht"></text><g id="v"></g>${mensch(84, 158, "b")}${mensch(256, 158, "a")}${T(84, 208, "verkauft", "klein mitte")}${T(256, 208, "kauft", "klein mitte")}<path class="lt dick" d="M108 176H232"/>${aktie(170, 158, "a", 1.3)}<rect x="130" y="180" width="80" height="26" rx="6" class="fp rand"/><text id="h" x="170" y="198" class="mitte fett"></text>`);
            const z = zeile(el), Y = (p) => 60 - (p - 1020) * 0.8;
            const mal = () => {
              const a = P.slice(0, n + 1), x = (i) => 166 + i * 17; $(s, "#k").textContent = `${euro(P[n])} €`; $(s, "#h").textContent = `${euro(P[n])} €`;
              $(s, "#v").innerHTML = `<path d="${a.map((p, i) => `${i ? "L" : "M"}${x(i)} ${Y(p)}`).join("")}" style="fill:none;stroke:var(--tnacht);stroke-width:2.5"/>${a.map((p, i) => `<circle cx="${x(i)}" cy="${Y(p)}" r="${i === n ? 6 : 3.5}" class="fc voll"/>`).join("")}`;
              z.innerHTML = `Diese zwei haben sich auf ${euro(P[n])} Euro geeinigt. <b>Das ist jetzt der Kurs.</b>`;
            };
            mal(); knopf(el, "Nächster Handel", () => { n = (n + 1) % P.length; mal(); });
            zeile(el, "Erfundene Preise. Jeder Punkt auf der Tafel ist ein Handel zwischen zwei Leuten.");
          },
        },
        {
          h: "Wollen viele kaufen, steigt er",
          t: ["Nur einer verkauft so eine Lampe, aber fünf wollen sie haben. Dann überbieten die fünf einander. Der Preis steigt, bis nur mehr einer mitgeht.",
            "Umgekehrt geht es genauso. Fünf wollen ihre Aktie loswerden, aber nur einer sucht eine. Dann unterbieten die Verkäufer einander, und der Kurs fällt. Die Firma selbst tut dabei gar nichts."],
          g(el) {
            const s = bild(el, 340, 200, "Links Verkäufer, rechts Käufer, in der Mitte eine Aktie, die steigt oder sinkt", `<path class="ld punktiert" d="M128 100H212"/><g id="m"></g><g id="p"></g>${T(62, 190, "wollen verkaufen", "klein mitte")}${T(278, 190, "wollen kaufen", "klein mitte")}`);
            const z = zeile(el), ort = [[0, 0], [-34, 34], [34, 34], [-34, -34], [34, -34]];
            regler(el, { name: "Käufer", min: 1, max: 5, wert: 3, text: (w) => `${w}, Verkäufer: ${6 - w}` }, (k) => {
              const d = k - 3, y = 100 - d * 30;
              $(s, "#m").innerHTML = [[62, 6 - k, "b"], [278, k, "a"]].map(([x, n, f]) => ort.slice(0, n).sort((a, b) => a[1] - b[1]).map(([u, v]) => mensch(x + u, 92 + v * 1.25, f, 0, 0.9)).join("")).join("");
              $(s, "#p").innerHTML = `${aktie(170, y, "a", 1.5)}${d ? pfeil(170, 100 - Math.sign(d) * -8, 170, y + Math.sign(d) * 22, "lt dick", 9) : ""}${T(170, y + (d < 0 ? 34 : -22), `${euro(1000 + d * 50)} €`, "mitte fett")}`;
              z.innerHTML = d > 0 ? "Die Käufer überbieten einander: Der Kurs <b>steigt</b>." : d < 0 ? "Die Verkäufer unterbieten einander: Der Kurs <b>fällt</b>." : "Gleich viele auf beiden Seiten: Der Kurs <b>bleibt ungefähr gleich</b>.";
            });
            zeile(el, "Erfundene Preise. Die gepunktete Linie ist der Kurs vorher.");
          },
        },
        {
          h: "Bezahlt wird die Zukunft",
          t: ["Warum wollen plötzlich viele kaufen? Oft, weil sie glauben, dass die Firma bald mehr verdient. Dann gäbe es mehr Gewinn zu verteilen, und ihr Stück wäre mehr wert.",
            "So eine Erwartung kann sich mit einer einzigen Nachricht ändern. Der Kurs springt dann sofort, obwohl die Bäckerei noch keine Semmel mehr verkauft hat. Das ist wie am Flohmarkt, wenn jemand ruft: Ein seltenes Sammlerstück! Die Lampe ist noch dieselbe."],
          g(el) {
            const N = [["Heute nichts Neues", 2, 1000], ["Spital bestellt 500 Semmeln am Tag", 4, 1150], ["Mehl wird bald viel teurer", 1, 850]];
            const s = bild(el, 340, 214, "Zeitung mit einer Nachricht, darunter die Bäckerei, ein Mensch mit Gedankenblase und der Kurs", `<rect x="8" y="6" width="324" height="40" rx="3" class="fp rand"/><text id="n" x="170" y="31" class="mitte fett"></text>${baeckerei(10, 110, 0.46)}${T(56, 196, "unverändert", "klein mitte")}${mensch(168, 152, "a")}<path class="fp rand" d="M128 100Q112 64 148 66Q168 50 190 66Q224 66 208 100Q190 116 168 110Q140 116 128 100Z"/><circle cx="172" cy="122" r="4" class="fp rand"/><g id="g"></g>${T(168, 204, "denkt an morgen", "klein mitte")}<rect x="244" y="92" width="88" height="84" rx="8" class="fnacht"/>${T(288, 112, "Kurs", "klein mitte aufnacht")}<text id="k" x="288" y="138" class="mitte fett aufnacht"></text><g id="p"></g>${T(288, 196, "sofort anders", "klein mitte")}`);
            const z = zeile(el), sofort = $$(s, "text").at(-1);
            wahl(el, ["Ruhe", "Gut", "Schlecht"], (i) => {
              const [t, m, k] = N[i]; $(s, "#n").textContent = t; $(s, "#k").textContent = `${euro(k)} €`; sofort.textContent = i ? "sofort anders" : "ruhig";
              $(s, "#g").innerHTML = Array.from({ length: m }, (_, j) => muenze(168 + (j - (m - 1) / 2) * 18, 86, 8)).join("");
              $(s, "#p").innerHTML = i ? `<path class="fc rand" transform="translate(288 158)${i === 2 ? " scale(1 -1)" : ""}" d="M0 -11L13 4H5V11H-5V4H-13Z"/>` : "";
              z.innerHTML = ["Niemand erwartet etwas Neues, der Kurs bleibt ruhig.", "Alle rechnen mit <b>mehr Gewinn</b> und wollen kaufen. Der Kurs steigt.", "Alle rechnen mit <b>weniger Gewinn</b>, viele wollen verkaufen. Der Kurs fällt."][i];
            });
            zeile(el, "Erfundene Nachrichten und Kurse.");
          },
        },
        {
          h: "Gut ist manchmal nicht gut genug",
          t: ["Jetzt löst sich ein Rätsel aus den Nachrichten: Eine Firma meldet Gewinn, und ihr Kurs fällt. Wie das? Die Leute hatten mit noch mehr Gewinn gerechnet und dafür schon bezahlt.",
            "Es zählt also nicht, ob eine Nachricht gut klingt. Es zählt, ob sie besser oder schlechter ist als erwartet. Darum kann ein Kurs sogar bei einem Verlust steigen, wenn alle noch Schlimmeres befürchtet haben."],
          g(el) {
            const s = bild(el, 340, 196, "Zwei Münztürme, links der erwartete und rechts der gemeldete Gewinn, daneben ein Pfeil für den Kurs", `<path class="lt dick" d="M10 166H214"/><g id="t" class="duenn"></g>${T(62, 186, "erwartet", "klein mitte")}${T(162, 186, "gemeldet", "klein mitte")}<path id="l" class="lt punktiert"/><rect x="234" y="44" width="92" height="112" rx="8" class="fnacht"/>${T(280, 68, "Kurs", "mitte aufnacht")}<g id="p"></g>`);
            const z = zeile(el); let e = 8, g = 5;
            const mal = () => {
              $(s, "#t").innerHTML = [[62, e, "fd"], [162, g, "fc"]].map(([x, n, f]) => Array.from({ length: n }, (_, i) => `<rect x="${x - 30}" y="${153 - i * 13}" width="60" height="13" rx="5" class="${f} rand"/>`).join("")).join("");
              setze($(s, "#l"), { d: `M26 ${166 - e * 13}H206` });
              $(s, "#p").innerHTML = e === g ? `<path class="fc rand" d="M258 104H302V116H258Z"/>` : `<path class="fc rand" transform="translate(280 112)${g < e ? " scale(1 -1)" : ""}" d="M0 -30L26 0H11V28H-11V0H-26Z"/>`;
              z.innerHTML = g > e ? "Mehr Gewinn als gedacht: Der Kurs <b>steigt</b>." : g < e ? "Gewinn ist da, aber weniger als gedacht: Der Kurs <b>fällt</b>." : "Genau wie erwartet: Der Kurs <b>rührt sich kaum</b>.";
            };
            regler(el, { name: "Erwartet", min: 1, max: 10, wert: 8, text: (w) => w }, (w) => { e = w; mal(); });
            regler(el, { name: "Gemeldet", min: 1, max: 10, wert: 5, text: (w) => w }, (w) => { g = w; mal(); });
            zeile(el, "Vereinfacht. In echt wirken viele Gründe gleichzeitig.");
          },
        },
      ],
      merk: "Den Kurs legt nicht die Firma fest. Er ist der Preis, auf den sich zuletzt ein Käufer und ein Verkäufer geeinigt haben. Dahinter steckt, was die Leute von der Firma erwarten.",
      frage: { f: "Eine Schifirma verkauft heuer mehr Schi als im Vorjahr. Trotzdem fällt am selben Tag ihr Kurs. Was ist der wahrscheinlichste Grund?", a: ["Die Firma hat ihren Kurs selbst gesenkt", "Mehr verkaufte Schi kosten die Firma nur Geld", "Die Leute hatten mit noch mehr gerechnet"], r: 2, w: "Was alle schon erwartet haben, steckt bereits im Kurs. Bleibt die Meldung darunter, wollen viele verkaufen. Festlegen kann die Firma ihren Kurs nicht." },
    },
    {
      titel: "Was kann schiefgehen?",
      schritte: [
        {
          h: "Niemand schuldet dir dein Geld",
          t: ["Wer Geld herborgt, hat ein Versprechen: Ich bekomme es zurück. Eine Aktie ist aber nichts Geborgtes. Du hast ein Stück einer Firma gekauft. Dieses Versprechen gibt es hier nicht.",
            "Was dein Stück wert ist, sagt der Kurs, also der Preis, den andere gerade dafür zahlen. Er kann steigen und fallen. Stell dir dein Geld als zehn Eier vor. Manchmal kommen welche dazu, manchmal gehen welche kaputt."],
          g(el) {
            const s = bild(el, 340, 190, "Eierkarton mit zehn Plätzen, daneben Platz für weitere Eier", `<g id="k"></g>${T(106, 174, "das hast du bezahlt", "klein mitte")}<text id="d" x="274" y="174" class="klein mitte"></text><text id="t" x="106" y="36" class="gross mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Kurs", min: 0, max: 15, wert: 7, text: (w) => `${euro(w * 100)} €` }, (w) => {
              $(s, "#k").innerHTML = karton(12, 56, 5, 2, Math.min(10, w)) + Array.from({ length: Math.max(0, w - 10) }, (_, i) => ei([256, 292, 238, 274, 310][i], [92, 92, 126, 126, 126][i])).join("");
              $(s, "#d").textContent = w > 10 ? "dazugekommen" : ""; $(s, "#t").textContent = `${euro(w * 100)} €`;
              z.innerHTML = w > 10 ? `Deine Aktie ist um <b>${euro((w - 10) * 100)} Euro mehr</b> wert als beim Kauf.` : w === 10 ? "Die Aktie ist genau so viel wert, <b>wie du bezahlt hast</b>." : w ? `Deine Aktie ist um <b>${euro((10 - w) * 100)} Euro weniger</b> wert als beim Kauf.` : "Niemand zahlt mehr etwas für die Aktie. <b>Alles ist weg.</b>";
            });
            zeile(el, "Beispiel: gekauft um 1.000 Euro. Ein Ei steht für 100 Euro.");
          },
        },
        {
          h: "Bei einer Pleite kommst du zuletzt dran",
          t: ["Geht die Firma pleite, wird verkauft, was noch da ist. Zuerst bekommen jene Geld, denen die Firma etwas schuldet, zum Beispiel Angestellte, Lieferanten und die Bank. Nur was dann übrig bleibt, gehört den Leuten mit Aktien.",
            "Oft ist das gar nichts. Dann ist dein ganzer Einsatz weg. Eine Grenze gibt es aber: Die Schulden der Firma musst du nicht zahlen. Mehr als deine zehn Eier kann dich die Aktie nicht kosten."],
          g(el) {
            const s = bild(el, 340, 168, "Zwei Eierkartons, zuerst wird der linke für die Schulden gefüllt, dann der rechte für die Leute mit Aktien", `<g id="k"></g>${T(84, 22, "1. Schulden", "mitte fett")}${T(282, 22, "2. Aktien", "mitte fett")}${pfeil(176, 84, 226, 84, "lt dick", 11)}${T(84, 156, "Löhne, Lieferanten, Bank", "klein mitte")}${T(282, 156, "was übrig bleibt", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "So viel ist noch da", min: 0, max: 12, wert: 5, text: eier }, (w) => {
              $(s, "#k").innerHTML = karton(8, 36, 4, 2, Math.min(8, w)) + karton(242, 36, 2, 2, Math.max(0, w - 8), "a");
              z.innerHTML = w < 8 ? "Es reicht nicht einmal für die Schulden. Für Leute mit Aktien bleibt <b>nichts</b>." : w === 8 ? "Die Schulden sind gerade bezahlt. Für Leute mit Aktien bleibt <b>nichts</b>." : `Alle Schulden sind bezahlt. ${w === 9 ? "Ein Ei bleibt" : `${w - 8} Eier bleiben`} für <b>alle mit Aktien zusammen</b>.`;
            });
            zeile(el, "Erfundenes Beispiel: Die Firma schuldet anderen acht Eier.");
          },
        },
        {
          h: "Verlieren geht leichter als aufholen",
          t: ["Von zehn Eiern gehen fünf kaputt. Das ist ein Minus von 50 Prozent. Reicht danach ein Plus von 50 Prozent? Nein. Die Hälfte von fünf Eiern sind nur zweieinhalb, das macht zusammen siebeneinhalb.",
            "Um von fünf wieder auf zehn zu kommen, muss sich alles verdoppeln. Das ist ein Plus von 100 Prozent. Der Grund: Nach einem Verlust ist weniger da, das wachsen kann. Je größer der Verlust, desto steiler der Weg zurück."],
          g(el) {
            const s = bild(el, 340, 176, "Eierkarton mit leeren Plätzen, daneben der nötige Zuwachs", `<g id="k"></g><text id="a" x="106" y="26" class="mittel fett mitte"></text>${T(106, 158, "das ist noch da", "klein mitte")}${T(272, 62, "zurück auf zehn", "klein mitte")}<text id="p" x="272" y="96" class="gross mitte"></text><path class="lt dick" d="M232 110H312"/>${T(272, 130, "müsste es steigen", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Kaputte Eier", min: 0, max: 9, wert: 2, text: (w) => w }, (w) => {
              const r = 10 - w, p = Math.round((w / r) * 100);
              $(s, "#k").innerHTML = karton(12, 38, 5, 2, r); $(s, "#a").textContent = w ? `−${w * 10} %` : "nichts verloren"; $(s, "#p").textContent = `+${p} %`;
              z.innerHTML = w ? `${eier(r)} ${r === 1 ? "müsste" : "müssten"} auf zehn anwachsen. Minus ${w * 10}, dann <b>plus ${p} Prozent</b>.` : "Noch ist alles da. Mach ein paar Eier kaputt.";
            });
            zeile(el, "Eigene Rechnung, auf ganze Prozent gerundet.");
          },
        },
        {
          h: "Nicht alle Eier in einen Korb",
          t: ["Liegen alle Eier in einem Korb und er fällt hinunter, sind alle kaputt. Auf mehrere Körbe verteilt, trifft es nur einen Teil. Bei Aktien ist jeder Korb eine Firma.",
            "Sein Geld auf viele Firmen zu verteilen, heißt <b>Streuung</b>. Geht eine davon pleite, tut das weniger weh. Dafür hilft es auch weniger, wenn eine einzelne Firma besonders gut läuft."],
          g(el) {
            const s = bild(el, 340, 214, "Körbe mit zwölf Eiern", `<g id="g"></g>`), z = zeile(el); let n = 1, weg = [];
            const auf = {
              1: { w: 150, h: 58, o: [[170, 200]], e: [[-34, -92], [-11, -96], [11, -96], [34, -92], [-46, -68], [-23, -72], [0, -74], [23, -72], [46, -68], [-23, -108], [0, -114], [23, -108]].sort((a, b) => a[1] - b[1]), k: [[-120, -2], [-80, -4], [-40, 0], [0, -3], [40, -1], [80, -4], [120, -2], [-100, -20], [-60, -22], [60, -22], [100, -20], [-20, -22]] },
              4: { w: 70, h: 40, o: [0, 1, 2, 3].map((i) => [44 + i * 84, 150]), e: [[0, -62], [-13, -46], [13, -46]], k: [[-20, -2], [18, -4], [0, -18]] },
              12: { w: 44, h: 28, o: Array.from({ length: 12 }, (_, i) => [32 + (i % 6) * 55, 92 + Math.floor(i / 6) * 100]), e: [[0, -34]], k: [[0, -3]] },
            };
            const sag = () => { const b = weg.filter(Boolean).length, k = (12 / n) * b; z.innerHTML = !b ? `Zwölf Eier, ${n === 1 ? "eine Firma" : `${n} Firmen`}. <b>Tipp einen Korb an</b>, dann geht die Firma pleite.` : k === 12 ? "<b>Alle zwölf Eier</b> sind kaputt." : `${b === 1 ? "Eine Firma ist" : `${b} Firmen sind`} pleite: <b>${k} von 12 Eiern</b> ${k === 1 ? "ist" : "sind"} kaputt.`; };
            wahl(el, ["1 Korb", "4 Körbe", "12 Körbe"], (i) => {
              n = [1, 4, 12][i]; weg = Array(n).fill(false); const a = auf[n];
              $(s, "#g").innerHTML = a.o.map(([x, y]) => `<g class="kb" transform="translate(${x} ${y})"><rect x="${-a.w / 2 - 3}" y="${-a.h - (n === 1 ? 74 : 40)}" width="${a.w + 6}" height="${a.h + (n === 1 ? 80 : 48)}" fill="transparent"/><g>${a.e.map(([u, v]) => ei(u, v)).join("")}${korb(a.w, a.h)}</g><g display="none"><g transform="translate(0 ${-(a.h * 0.78 + a.w * 0.22) / 2}) rotate(165) translate(0 ${a.h * 0.4})" opacity=".35">${korb(a.w * 0.8, a.h * 0.8)}</g>${a.k.map(([u, v]) => platsch(u, v)).join("")}</g></g>`).join("");
              tippbar(s, ".kb", (j) => { weg[j] = !weg[j]; const [, h, k] = $$(s, ".kb")[j].children; setze(h, { display: weg[j] ? "none" : "inline" }); setze(k, { display: weg[j] ? "inline" : "none" }); sag(); });
              sag();
            });
            zeile(el, "Vereinfachtes Beispiel, keine Anlageempfehlung.");
          },
        },
        {
          h: "Manchmal wackelt der ganze Tisch",
          t: ["Streuung hilft nur, wenn nicht alle Körbe aus demselben Grund fallen. In einer großen Krise stehen sie am selben Tisch. Wackelt der, gehen in vielen Körben gleichzeitig Eier kaputt.",
            "Wann das passiert, weiß vorher niemand. Darum steht hier auch kein Rat, ob du Aktien kaufen sollst. Du weißt jetzt aber, was du damit bekommst: ein Stück Firma, mit Chance und mit Risiko, aber ohne Versprechen."],
          g(el) {
            const X = [46, 108, 170, 232, 294];
            const s = bild(el, 340, 196, "Fünf Körbe auf einem Tisch", `<g id="t"></g><g id="b"></g>`), z = zeile(el); let was = 0;
            const mal = (kipp) => {
              setze($(s, "#t"), { transform: `rotate(${kipp} 170 130)` });
            };
            const neu = () => {
              const voll = (i) => (was === 2 ? 1 : was === 1 && i === 3 ? 0 : 2);
              $(s, "#t").innerHTML = `<path class="fd rand" d="M8 116H332V128H8Z"/>${X.map((x, i) => (voll(i) ? `<g transform="translate(${x} 116)">${[[-10, -42], [10, -42]].slice(0, voll(i)).map(([u, v]) => ei(u, v)).join("")}${korb(50, 32)}</g>` : "")).join("")}`;
              $(s, "#b").innerHTML = `<path class="lt dick" d="M60 130V180M280 130V180M10 184H330"/>${was === 2 ? X.map((x) => platsch(x, 178)).join("") : was === 1 ? platsch(216, 178) + platsch(250, 178) : ""}`;
              z.innerHTML = ["Fünf Firmen, zehn Eier, alles ruhig.", "Eine Firma hat Pech: 2 von 10 Eiern sind kaputt. <b>Die anderen Körbe merken nichts.</b>", "Die Krise trifft alle: In <b>jedem Korb</b> geht etwas kaputt, trotz Streuung."][was];
            };
            lauf(el, (t) => mal(was === 2 ? 3 * Math.sin(t * 7) : 0));
            wahl(el, ["Ruhe", "Pech", "Krise"], (i) => { was = i; neu(); });
            zeile(el, "Vereinfachtes Beispiel, keine Anlageempfehlung.");
          },
        },
      ],
      paare: [["Aktie", "Ein Stück einer Firma"], ["Dividende", "Verteilter Teil vom Gewinn"], ["Kurs", "Preis, auf den sich zuletzt zwei geeinigt haben"], ["Streuung", "Das Geld auf viele Firmen verteilen"]],
      merk: "Eine Aktie verspricht nichts. Ihr Kurs kann fallen, im schlimmsten Fall ist der ganze Einsatz weg. Streuung hilft, wenn eine Firma Pech hat, aber nicht, wenn es alle gleichzeitig trifft.",
      frage: { f: "Jemand verteilt Geld auf zehn Firmen. Alle zehn betreiben Schilifte. Dann fällt ein ganzer Winter lang kein Schnee. Was passiert vermutlich?", a: ["Fast alle verlieren gleichzeitig", "Nur eine der zehn verliert etwas", "Die Streuung gleicht alles aus"], r: 0, w: "Zehn Körbe helfen wenig, wenn alle am selben Tisch stehen. Hier hängt jede Firma vom Schnee ab, also trifft es alle aus demselben Grund." },
    },
  ],
  quellen: [
    ["Erste Bank und Sparkasse: Aktien", "https://www.sparkasse.at/investments/service-wissen/produktwissen/aktien"],
    ["Deutsche Börse: Aktien, Merkmale, Typen, Chancen", "https://live.deutsche-boerse.com/wissen/wertpapiere/aktien"],
    ["Wiener Börse: Einmaleins der Börsebegriffe", "https://www.wienerborse.at/uploads/u/cms/files/wissen/publikationen/einmaleins-der-wiener-boerse-und-boersebegriffe.pdf"],
    ["Bäckerei, Flohmarkt, Eier und Prozentwerte: eigene Beispiele und eigene Rechnung", ""],
  ],
};
