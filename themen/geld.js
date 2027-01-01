import { $, bild, zeile, regler, wahl, pfeil, zahl, T } from "../grafik.js";

export const karte = {
  id: "geld", kat: "geld", titel: "Woher kommt neues Geld?", kurz: "Neues Geld",
  deckel: `<g transform="rotate(-12 92 86)"><rect x="16" y="42" width="152" height="86" rx="6" class="fb rand"/><circle cx="92" cy="85" r="26" class="fp rand"/><rect x="26" y="52" width="24" height="12" class="fp"/><rect x="134" y="106" width="24" height="12" class="fp"/></g><circle cx="134" cy="136" r="44" class="fgp"/><circle cx="134" cy="136" r="44" class="fc rand"/><path class="lt sehrfett" d="M134 114V158M112 136H156"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ----
   Geldschein: c. Zettel der Bank (Guthaben): b. Schuldzettel der Kundin: a. */
const euro = (n) => zahl(n).replace(/\s/g, "."); // Tausenderpunkt wie im Text
const reihe = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const schein = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><rect x="-19" y="-11" width="38" height="22" rx="2" class="fc rand"/><circle r="6" class="fp rand"/></g>`;
const bank = (x, y, g = 1, f = "d") => `<g transform="translate(${x} ${y}) scale(${g})"><path class="f${f} rand" d="M-40 -46L0 -70L40 -46Z"/><path class="fp rand" d="M-34 -46H34V0H-34Z"/><path class="lt fett" d="M-22 -37V-8M0 -37V-8M22 -37V-8"/><path class="fl" d="M-40 0H40V6H-40Z"/></g>`;
const mensch = (x, y, f = "d", g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="f${f} rand" d="M-16 32Q-16 2 0 2Q16 2 16 32Z"/><circle cy="-9" r="11" class="fp rand"/></g>`;
// Ein Zettel mit einem Versprechen: wer schuldet wem wie viel
const zettel = (x, y, f, l1, l2, betrag, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="f${f} rand" d="M-56 -33H42L56 -19V33H-56Z"/><path class="fp rand" d="M42 -33V-19H56Z"/>${T(-4, -14, l1, `klein mitte auf${f}`)}${T(0, 2, l2, `klein mitte auf${f}`)}${T(0, 24, betrag, `mittel mitte fett auf${f}`)}</g>`;
// Derselbe Zettel ganz klein, ohne Schrift
const zettelchen = (x, y, f, g = 1, leer = 0) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${leer ? "leer" : `f${f} rand`}" d="M-17 -10H11L17 -4V10H-17Z"/>${leer ? "" : `<path class="lt" d="M-10 -3H6M-10 3H10"/>`}</g>`;
const handy = (x, y, wer, id) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-56" width="80" height="112" rx="10" class="fl"/><rect x="-34" y="-46" width="68" height="88" rx="3" class="fgp"/>${T(0, -24, wer, "klein mitte")}<text id="${id}" y="6" class="mittel mitte fett"></text></g>`;
const haken = (x, y) => `<circle cx="${x}" cy="${y}" r="11" class="fp rand"/><path class="lt dick" d="M${x - 5} ${y}L${x - 1} ${y + 5}L${x + 6} ${y - 5}"/>`;
const kreuz = (x, y) => `<circle cx="${x}" cy="${y}" r="11" class="fl"/><path class="lp dick" d="M${x - 4} ${y - 4}L${x + 4} ${y + 4}M${x + 4} ${y - 4}L${x - 4} ${y + 4}"/>`;
// Polster: 200 breit, oben bei y - d, unten bei y
const polster = (x, y, d, b = 200) => (d < 3 ? "" : `<path class="fc rand" d="M${x - b / 2 + 8} ${y - d}Q${x} ${y - d - 5} ${x + b / 2 - 8} ${y - d}Q${x + b / 2 + 6} ${y - d / 2} ${x + b / 2 - 8} ${y}Q${x} ${y + 3} ${x - b / 2 + 8} ${y}Q${x - b / 2 - 6} ${y - d / 2} ${x - b / 2 + 8} ${y - d}Z"/>`);

export default {
  einstieg: "Gibt dir die Bank einen Kredit, hat deshalb niemand einen Euro weniger. Woher kommt das Geld dann? Dafür schauen wir zuerst nach, was auf deinem Konto wirklich liegt.",
  schaetz: { f: "Denk dir alles Geld im Euroraum als 100 Euro. Wie viel davon gibt es als Scheine und Münzen?", min: 0, max: 100, schritt: 1, r: 9, e: "Euro", w: "Nur rund 9 von 100 Euro, Stand Oktober 2026. Der Rest sind fast nur Zahlen auf Konten. Was so eine Zahl ist, erfährst du gleich in Teil 1." },
  teile: [
    {
      titel: "Was ist Geld am Konto?",
      schritte: [
        {
          h: "Deine Scheine kommen auf einen Haufen",
          t: ["Du bringst 200 Euro in Scheinen auf die Bank. Dort legt sie niemand in ein Kuvert mit deinem Namen. Sie kommen zu allen anderen Scheinen in den Tresor und gehören ab jetzt der Bank.",
            "Was hast du dann noch? Eine Zahl am Handy, und die ist um 200 größer geworden. Aber was ist so eine Zahl wert, wenn deine Scheine weg sind?"],
          g(el) {
            const s = bild(el, 340, 196, "Links du mit Scheinen, in der Mitte der Tresor der Bank, rechts dein Handy mit dem Kontostand", `${mensch(46, 62, "a", 1.25)}<g id="h"></g>${T(46, 188, "in der Hand", "klein mitte")}<rect x="104" y="26" width="122" height="142" rx="8" class="fl"/><rect x="114" y="36" width="102" height="122" rx="4" class="fd rand"/><g id="t"></g>${T(165, 188, "Tresor der Bank", "klein mitte")}${handy(290, 98, "dein Konto", "k")}`);
            const z = zeile(el);
            regler(el, { name: "Einzahlen", min: 0, max: 200, schritt: 50, wert: 100, text: (w) => `${w} €` }, (w) => {
              const n = w / 50;
              $(s, "#h").innerHTML = reihe(4 - n, (i) => schein(28 + (i % 2) * 38, 128 + Math.floor(i / 2) * 26, 0.9));
              $(s, "#t").innerHTML = reihe(4 + n, (i) => schein(142 + (i % 2) * 46, 142 - Math.floor(i / 2) * 27));
              $(s, "#k").textContent = `${w} €`;
              z.innerHTML = !n ? "Noch hast du alle vier Scheine. Im Tresor liegen die der anderen." : `Im Tresor ist nicht zu erkennen, welche Scheine von dir sind. Dir bleibt <b>die Zahl ${w}</b>.`;
            });
            zeile(el, "Ein Schein steht für 50 Euro.");
          },
        },
        {
          h: "Die Zahl ist ein Versprechen",
          t: ["Stell dir vor, eine Freundin borgt sich 200 Euro von dir aus. Sie schreibt dir einen Zettel: Ich schulde dir 200 Euro. Der Zettel ist kein Geldschein. Trotzdem ist er etwas wert, solange sie ihr Wort hält.",
            "Dein Konto ist auch so ein Zettel, nur schreibt ihn die Bank. So ein Versprechen der Bank heißt <b>Guthaben</b>. Es steht bloß im Computer statt auf Papier."],
          g(el) {
            const s = bild(el, 340, 164, "Jemand gibt dir einen Zettel mit einem Versprechen", `<g id="w"></g><text id="n" x="48" y="148" class="klein mitte fett"></text><g id="z"></g>${pfeil(108, 122, 240, 122, "lt dick", 10)}${mensch(292, 76, "a", 1.4)}${T(292, 148, "du", "klein mitte fett")}`);
            const z = zeile(el);
            wahl(el, ["Freundin", "Bank"], (i) => {
              $(s, "#w").innerHTML = i ? bank(48, 120, 1.05) : mensch(48, 76, "d", 1.4);
              $(s, "#n").textContent = i ? "deine Bank" : "deine Freundin";
              $(s, "#z").innerHTML = i ? zettel(174, 66, "b", "Die Bank", "schuldet dir", "200 €", 1.15) : zettel(174, 66, "d", "Ich", "schulde dir", "200 €", 1.15).replace(/aufd/g, "");
              z.innerHTML = i ? "Dasselbe von der Bank heißt <b>Guthaben</b>. Am Handy siehst du nur die Zahl davon." : "Ein Zettel von jemandem, dem du <b>vertraust</b>. Und was macht die Bank?";
            });
          },
        },
        {
          h: "Am Bankomaten löst du es ein",
          t: ["Beim Abheben sagst du zur Bank: Jetzt halte dein Versprechen. Sie gibt dir Scheine, und dafür wird dein Guthaben kleiner. Reicher bist du danach nicht. Du hast gleich viel, nur in anderer Form.",
            "Scheine und Münzen nennt man <b>Bargeld</b>. Es gibt also zwei Formen von Geld: Bargeld in der Hand und Guthaben, das du in Bargeld tauschen kannst."],
          g(el) {
            const s = bild(el, 340, 196, "Links das Guthaben, in der Mitte ein Bankomat, rechts die Scheine in deiner Hand", `<g id="z"></g>${T(62, 188, "Guthaben", "klein mitte fett")}
              <rect x="130" y="18" width="82" height="150" rx="7" class="fd rand"/><rect x="140" y="30" width="62" height="40" rx="4" class="fnacht"/><path class="lp dick" d="M150 44H184M150 56H172"/>${reihe(6, (i) => `<rect x="${146 + (i % 3) * 18}" y="${80 + Math.floor(i / 3) * 14}" width="13" height="9" rx="2" class="fp rand"/>`)}<rect x="142" y="120" width="58" height="9" rx="4" class="fl"/><g id="a"></g>
              <g id="h"></g>${T(280, 188, "Bargeld", "klein mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Abheben", min: 0, max: 200, schritt: 50, wert: 50, text: (w) => `${w} €` }, (w) => {
              const n = w / 50;
              $(s, "#z").innerHTML = w < 200 ? zettel(62, 92, "b", "Die Bank", "schuldet dir", `${200 - w} €`) : `<path class="leer" d="M6 59H104L118 73V125H6Z"/>${T(62, 98, "eingelöst", "klein mitte")}`;
              $(s, "#a").innerHTML = n ? `<path class="fc rand" d="M152 125H190V146H152Z"/>` : "";
              $(s, "#h").innerHTML = reihe(n, (i) => schein(280, 142 - i * 30, 1.3));
              z.innerHTML = `${200 - w} Guthaben und ${w} Bargeld: Zusammen sind es <b>200 Euro</b>, so wie vorher.`;
            });
          },
        },
        {
          h: "Mit der Karte gibst du es weiter",
          t: ["Du zahlst beim Bäcker mit der Karte. Kein Schein bewegt sich. Die Bank schuldet jetzt dir ein bisschen weniger und dem Bäcker ein bisschen mehr. Das ist alles.",
            "Warum nimmt er so ein Versprechen an? Weil er es selbst einlösen oder damit weiterzahlen kann. Darum ist Guthaben richtiges Geld, obwohl man es nicht angreifen kann."],
          g(el) {
            const s = bild(el, 340, 200, "Zwei Zettel der Bank, einer für dich und einer für den Bäcker", `${mensch(72, 44, "a", 1.15)}<g transform="translate(262 0)"><path class="fp rand" d="M-30 34H30V81H-30Z"/>${reihe(4, (i) => `<path class="${i % 2 ? "fp" : "fd"} rand" d="M${-36 + i * 18} 20H${-18 + i * 18}V38Q${-27 + i * 18} 48 ${-36 + i * 18} 38Z"/>`)}<ellipse cy="64" rx="17" ry="9" class="fc rand"/><path class="lt" d="M-9 67L-5 59M-1 68L3 59M7 67L10 60"/></g>${pfeil(128, 62, 206, 62, "lt dick", 10)}<g id="z"></g>${T(72, 192, "du", "klein mitte fett")}${T(262, 192, "Bäcker", "klein mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Du zahlst", min: 0, max: 50, schritt: 5, wert: 10, text: (w) => `${w} €` }, (w) => {
              $(s, "#z").innerHTML = zettel(72, 138, "b", "Die Bank", "schuldet dir", `${200 - w} €`) + zettel(262, 138, "b", "Die Bank", "schuldet ihm", `${300 + w} €`);
              z.innerHTML = w ? `Dein Zettel wird um ${w} kleiner, seiner <b>um ${w} größer</b>.` : "Noch hast du nichts gekauft. Schieb den Regler.";
            });
            zeile(el, "Vereinfacht: Du und der Bäcker habt euer Konto bei derselben Bank.");
          },
        },
        {
          h: "Gut, dass nicht alle zugleich kommen",
          t: ["Die Bank hat viel mehr versprochen, als Scheine im Tresor liegen. Das geht gut, weil an einem normalen Tag nur wenige Leute abheben. Kommen plötzlich alle auf einmal, reichen die Scheine nicht.",
            "Für den schlimmsten Fall gibt es ein Sicherheitsnetz. Geht eine Bank in Österreich pleite, ist dein Guthaben bis 100.000 Euro pro Bank gesichert."],
          g(el) {
            const s = bild(el, 340, 186, "Acht Leute mit Zetteln, oben der Tresor mit drei Scheinen", `<rect x="92" y="8" width="156" height="52" rx="8" class="fl"/><rect x="100" y="16" width="140" height="36" rx="4" class="fd rand"/><g id="t"></g><g id="l"></g>`);
            const z = zeile(el);
            regler(el, { name: "Heute heben ab", min: 0, max: 8, wert: 2, text: (w) => (w === 1 ? "1 Person" : `${w} Personen`) }, (w) => {
              $(s, "#t").innerHTML = reihe(Math.max(0, 3 - w), (i) => schein(126 + i * 44, 34));
              $(s, "#l").innerHTML = reihe(8, (i) => { const x = 23 + i * 42; return mensch(x, 142, i < w ? "a" : "d", 0.95) + (i < Math.min(3, w) ? schein(x, 104, 0.9) : i < w ? T(x, 112, "?", "gross mitte") : zettelchen(x, 104, "b", 0.95)); });
              z.innerHTML = !w ? "Alle behalten ihr Guthaben. Drei Scheine liegen bereit." : w <= 3 ? "<b>Kein Problem.</b> Wer Scheine will, bekommt sie." : `Nur drei Scheine, aber ${w} Leute: <b>${w - 3} ${w === 4 ? "geht" : "gehen"} leer aus</b>.`;
            });
            zeile(el, "Stark verkleinertes Beispiel. Eine echte Bank kann auch Scheine nachbestellen.");
          },
        },
      ],
      merk: "Am Konto liegen keine Scheine. Die Zahl ist ein Versprechen der Bank. Du kannst es gegen Bargeld einlösen oder beim Zahlen weitergeben.",
      frage: { f: "Du überweist einer Freundin 50 Euro. Was passiert mit den Scheinen im Tresor?", a: ["Ein Fünfziger wandert in ihr Fach", "Nichts, es ändern sich nur Zahlen", "Die Bank schickt ihr einen Fünfziger"], r: 1, w: "Die Bank schuldet jetzt dir 50 Euro weniger und deiner Freundin 50 Euro mehr. Scheine kommen erst ins Spiel, wenn jemand abhebt." },
    },
    {
      titel: "Wie entsteht neues Geld?",
      schritte: [
        {
          h: "Niemand gibt etwas her",
          t: ["Resi will ein gebrauchtes Auto um 5.000 Euro und borgt sich das Geld von der Bank. Das nennt man <b>Kredit</b>. Viele glauben, die Bank nimmt dafür den Sparern etwas weg und reicht es weiter.",
            "Schau auf die Konten: Bei Anna und Emir ändert sich nichts. Trotzdem hat Resi jetzt 5.000 Euro. Zusammen haben die drei mehr Geld als vorher. Woher kommt es?"],
          g(el) {
            const F = [[4000, 3000, 0], [1500, 500, 5000], [4000, 3000, 5000]], W = ["Anna", "Emir", "Resi"];
            const s = bild(el, 340, 196, "Drei Handys mit den Kontoständen von Anna, Emir und Resi", `${W.map((n, i) => handy(56 + i * 114, 68, n, `k${i}`)).join("")}<path class="lt dick" d="M20 142H320"/><text id="t" x="170" y="176" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            wahl(el, ["Vorher", "Irrtum", "Wirklich"], (i) => {
              F[i].forEach((v, j) => { $(s, `#k${j}`).textContent = euro(v); });
              $(s, "#t").textContent = `zusammen ${euro(F[i].reduce((a, b) => a + b))} €`;
              z.innerHTML = ["Anna und Emir haben gespart, Resi hat nichts.", "So stellen es sich viele vor: Anna und Emir hätten weniger. <b>Das stimmt nicht.</b>", "Anna und Emir haben gleich viel wie vorher. Es gibt <b>5.000 Euro mehr</b>."][i];
            });
            zeile(el, "Beispiel, Beträge in Euro.");
          },
        },
        {
          h: "Die Bank schreibt ein neues Versprechen",
          t: ["Aus Teil 1 weißt du: Guthaben ist ein Versprechen der Bank. Ein Versprechen muss man nirgends holen, man schreibt es auf. Die Bank tippt also bei Resi 5.000 Euro ein. Damit kann Resi zahlen. Neues Geld ist da.",
            "Geschenkt ist es nicht. Im selben Moment verspricht Resi der Bank, alles zurückzuzahlen. Das sind ihre <b>Schulden</b>. Es entstehen also zwei gleich große Zettel."],
          g(el) {
            const s = bild(el, 340, 204, "Die Bank gibt Resi einen Zettel, Resi gibt der Bank einen Zettel", `${bank(44, 126, 1)}${T(44, 150, "Bank", "klein mitte fett")}${mensch(300, 88, "a", 1.35)}${T(300, 150, "Resi", "klein mitte fett")}<g id="z"></g>`);
            const z = zeile(el);
            regler(el, { name: "Kredit", min: 0, max: 10000, schritt: 1000, wert: 5000, text: (w) => `${euro(w)} €` }, (w) => {
              $(s, "#z").innerHTML = w ? `${zettel(172, 40, "b", "Die Bank", "schuldet Resi", `${euro(w)} €`)}${pfeil(108, 86, 236, 86, "lb dick", 10)}${zettel(172, 142, "a", "Resi", "schuldet der Bank", `${euro(w)} €`)}${pfeil(236, 188, 108, 188, "la dick", 10)}` : `<path class="leer" d="M116 7H214L228 21V73H116Z"/><path class="leer" d="M116 109H214L228 123V175H116Z"/>`;
              z.innerHTML = w ? "Oben Resis neues Guthaben, unten ihre Schulden. Beide entstehen <b>gleichzeitig und gleich groß</b>." : "Kein Kredit, kein Zettel, <b>kein neues Geld</b>.";
            });
          },
        },
        {
          h: "Das neue Geld geht auf Reisen",
          t: ["Resi kauft das Auto. Der Zettel der Bank wandert damit zum Händler. Der zahlt seine Mechanikerin, und die geht damit einkaufen. Dem Geld sieht niemand mehr an, dass es aus einem Kredit stammt.",
            "Resis Schuldzettel wandert nicht mit. Er liegt weiter bei der Bank. Das Guthaben haben jetzt andere, die Schulden hat noch immer Resi."],
          g(el) {
            const W = ["Resi", "Händler", "Mechanikerin", "Geschäft"], X = [40, 124, 214, 302];
            const s = bild(el, 340, 216, "Oben die Bank mit Resis Schuldzettel, unten vier Leute, zwischen denen der Zettel der Bank wandert", `${bank(74, 82, 1)}${zettel(192, 48, "a", "Resi", "schuldet der Bank", "5.000 €")}<path class="lt dick" d="M118 62H134"/><g id="l"></g><g id="z"></g>${W.map((n, i) => T(X[i], 208, n, "klein mitte")).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Wer hat das Geld?", min: 0, max: 3, wert: 0, text: (i) => W[i] }, (i) => {
              $(s, "#l").innerHTML = X.map((x, j) => mensch(x, 158, j === i ? "b" : "d", 1)).join("") + (i ? pfeil(X[i - 1] + 26, 122, X[i] - 26, 122, "lt dick", 9) : "");
              $(s, "#z").innerHTML = zettelchen(X[i], 122, "b", 1.2);
              z.innerHTML = ["Resi hat Guthaben und Schulden.", "Resi hat ein Auto und Schulden. Das <b>Guthaben hat der Händler</b>.", "Jetzt hat es die Mechanikerin. <b>Resis Schulden bleiben bei ihr.</b>", "Ganz normales Geld. Oben liegt noch immer <b>Resis Schuldzettel</b>."][i];
            });
            zeile(el, "Vereinfacht: Alle geben hier den ganzen Betrag weiter.");
          },
        },
        {
          h: "Beim Zurückzahlen verschwindet es",
          t: ["Jeden Monat zahlt Resi einen Teil zurück, eine <b>Rate</b>. Das Geld dafür verdient sie bei der Arbeit. Die Bank legt es aber nicht in eine Lade. Sie streicht es: Resis Guthaben wird kleiner, und genauso ihre Schulden.",
            "Das ist logisch: Was die zwei einander schulden, hebt sich auf. Nach der letzten Rate ist von den 5.000 Euro nichts mehr da, weder Geld noch Schulden."],
          g(el) {
            const s = bild(el, 340, 218, "Zwei Stapel aus je zehn Zetteln, neues Geld und Schulden", `${T(88, 16, "neues Geld", "mitte fett")}${T(252, 16, "Resis Schulden", "mitte fett")}<g id="z"></g>`);
            const z = zeile(el);
            regler(el, { name: "Gezahlte Raten", min: 0, max: 10, wert: 3 }, (w) => {
              $(s, "#z").innerHTML = [[88, "b"], [252, "a"]].map(([x, f]) => reihe(10, (i) => { const y = 200 - i * 18.5, weg = i >= 10 - w; return `<rect x="${x - 52}" y="${y - 8}" width="104" height="16" rx="2" class="${weg ? "leer" : `f${f} rand`}"/>${weg ? "" : T(x, y + 4.5, "500 €", `klein mitte auf${f}`)}`; })).join("");
              z.innerHTML = !w ? "Zehn Zettel zu 500 Euro auf jeder Seite." : w === 10 ? "Alles zurückgezahlt. <b>Geld und Schulden sind weg.</b>" : `Jede Rate streicht links und rechts einen. Übrig: <b>${euro(5000 - w * 500)} Euro</b>.`;
            });
            zeile(el, "Zinsen zahlt Resi extra. Sie sind der Preis fürs Ausborgen.");
          },
        },
        {
          h: "Mehr Kredite, mehr Geld im Land",
          t: ["Im ganzen Land passiert beides gleichzeitig. Die einen nehmen einen Kredit auf, dabei entsteht Geld. Die anderen zahlen zurück, dabei verschwindet welches.",
            "Kommt mehr dazu, als wegfällt, gibt es insgesamt mehr Geld. Fällt mehr weg, wird es weniger. Der größte Teil vom neuen Geld entsteht so: in den Computern der Banken, nicht in der Druckerei."],
          g(el) {
            let neu = 4, weg = 2;
            const s = bild(el, 340, 226, "Ein Stapel Guthaben, links kommen neue Zettel dazu, rechts fallen welche weg", `${T(52, 16, "kommt dazu", "klein mitte fett")}${T(170, 16, "Geld im Land", "klein mitte fett")}${T(290, 16, "fällt weg", "klein mitte fett")}<path class="lt dick" d="M116 212H224"/><path class="ld dick punktiert" d="M108 122H232"/>${T(104, 126, "vorher", "klein ende")}<g id="z"></g>`);
            const z = zeile(el);
            const mal = () => {
              const n = 7 + neu - weg;
              $(s, "#z").innerHTML = reihe(n, (i) => `<rect x="126" y="${199 - i * 12.5}" width="88" height="12" rx="2" class="fb rand"/>`) + reihe(neu, (i) => zettelchen(28 + (i % 2) * 44, 48 + Math.floor(i / 2) * 25, "b", 1)) + reihe(weg, (i) => zettelchen(268 + (i % 2) * 44, 48 + Math.floor(i / 2) * 25, "b", 1, 1));
              z.innerHTML = neu > weg ? "Es entsteht mehr, als verschwindet: <b>Das Geld wird mehr.</b>" : neu < weg ? "Es verschwindet mehr, als entsteht: <b>Das Geld wird weniger.</b>" : "Beides gleicht sich aus: <b>Es bleibt gleich viel.</b>";
            };
            regler(el, { name: "Neue Kredite", min: 0, max: 6, wert: 4 }, (w) => { neu = w; mal(); });
            regler(el, { name: "Zurückgezahlt", min: 0, max: 6, wert: 2 }, (w) => { weg = w; mal(); });
            zeile(el, "Vereinfacht. Banken schaffen auch Geld, wenn sie selbst etwas kaufen, etwa ein Haus.");
          },
        },
      ],
      merk: "Beim Kredit schreibt die Bank dir ein neues Guthaben, und gleichzeitig entstehen deine Schulden. Das Guthaben ist neues Geld. Beim Zurückzahlen verschwindet beides.",
      frage: { f: "Tom zahlt die letzte Rate für seinen Kredit. Was wird aus diesem Geld?", a: ["Es wird auf die Konten der Sparer verteilt", "Es liegt ab jetzt im Tresor seiner Bank", "Es ist weg, genau wie seine Schulden"], r: 2, w: "Die Bank streicht sein Guthaben und seine Schulden um denselben Betrag. Nur die Zinsen, die Tom extra zahlt, sind ihr Verdienst." },
    },
    {
      titel: "Was bremst die Banken?",
      schritte: [
        {
          h: "Ihr Versprechen muss die Bank halten",
          t: ["Beim Kredit schreibt die Bank einfach neues Guthaben. Warum dann nicht unendlich viel? Stell dir vor, Resi verliert ihre Arbeit und kann nicht zahlen. Ihr Schuldzettel bei der Bank ist dann wertlos.",
            "Das Versprechen der Bank hat aber längst der Autohändler. Er will sein Geld, und er hat recht. Die Bank muss ihr Wort halten, obwohl Resi es nicht kann. Den Verlust trägt sie selbst."],
          g(el) {
            const s = bild(el, 340, 200, "Links Resi, in der Mitte die Bank, rechts der Händler, dazwischen zwei Zettel", `${mensch(40, 138, "a", 1.1)}${T(40, 192, "Resi", "klein mitte fett")}${bank(170, 172, 1)}${T(170, 192, "Bank", "klein mitte fett")}${mensch(300, 138, "b", 1.1)}${T(300, 192, "Händler", "klein mitte fett")}<g id="z"></g>`);
            const z = zeile(el);
            wahl(el, ["Resi zahlt", "Resi kann nicht"], (i) => {
              $(s, "#z").innerHTML = `<g opacity="${i ? 0.35 : 1}">${zettel(72, 46, "a", "Resi", "schuldet der Bank", "5.000 €")}${pfeil(74, 142, 124, 142, "la dick", 10)}</g>${i ? `<path class="lt fett" d="M22 20L122 74M122 20L22 74"/>` : haken(128, 80)}${zettel(268, 46, "b", "Die Bank", "schuldet ihm", "5.000 €")}${haken(324, 80)}${pfeil(216, 142, 266, 142, "lb dick", 10)}`;
              z.innerHTML = i ? "Links kommt nichts herein, rechts muss sie zahlen. Der Bank <b>fehlen 5.000 Euro</b>." : "Was sie links bekommt, schuldet sie rechts. <b>Es geht sich aus.</b>";
            });
            zeile(el, "Vereinfacht. Oft bekommt die Bank noch einen Teil zurück, etwa weil das Auto verkauft wird.");
          },
        },
        {
          h: "Erste Bremse: Sie schaut genau hin",
          t: ["Weil ein geplatzter Kredit die Bank selbst trifft, fragt sie vorher nach: Was verdienst du? Was brauchst du zum Leben? Bleibt genug für die Rate?",
            "Geht sich das nicht aus, sagt sie Nein. Neues Geld entsteht also nur, wenn jemand einen Kredit will und die Bank ihm zutraut, dass er ihn zurückzahlt. Solche Leute gibt es nicht unendlich viele."],
          g(el) {
            const X = (i) => 74 + (i % 8) * 33 + (i > 18 ? 6 : 0), Y = (i) => 30 + Math.floor(i / 8) * 42;
            const s = bild(el, 340, 196, "Münzen füllen zuerst die Felder fürs Leben, dann die für die Rate", `<rect x="56" y="11" width="268" height="80" rx="8" class="fd"/><rect x="56" y="95" width="103" height="38" rx="8" class="fd"/>${T(46, 56, "Leben", "ende fett")}${T(46, 119, "Rate", "ende fett")}<g id="f"></g><g id="s"></g>`);
            const z = zeile(el);
            regler(el, { name: "Resi verdient", min: 1200, max: 2400, schritt: 100, wert: 1700, text: (w) => `${euro(w)} €` }, (w) => {
              const n = w / 100, ok = n >= 19, platz = (i) => `<circle cx="${X(i)}" cy="${Y(i)}" r="14" class="${i < n ? "fc rand" : "leer"}"/>`;
              $(s, "#f").innerHTML = reihe(19, platz) + reihe(Math.max(0, n - 19), (i) => platz(19 + i));
              $(s, "#s").innerHTML = `<g transform="translate(170 170) rotate(-4)"><rect x="-62" y="-18" width="124" height="34" rx="6" class="${ok ? "fb" : "fl"} rand"/>${T(0, 6, ok ? "Kredit: Ja" : "Kredit: Nein", `mitte fett ${ok ? "aufb" : "aufl"}`)}</g>`;
              z.innerHTML = n < 16 ? "Es reicht nicht einmal fürs Leben. Die Bank sagt <b>Nein</b>." : !ok ? "Für die ganze Rate reicht es nicht. Die Bank sagt <b>Nein</b>." : n === 19 ? "Leben und Rate gehen sich <b>gerade aus</b>." : "Leben und Rate gehen sich aus, und <b>es bleibt etwas übrig</b>.";
            });
            zeile(el, "Erfundenes Beispiel: 1.600 Euro zum Leben, 300 Euro Rate. Jede Münze steht für 100 Euro im Monat.");
          },
        },
        {
          h: "Ein Polster fängt Verluste auf",
          t: ["Auch wer genau schaut, irrt sich manchmal. Darum braucht jede Bank einen Polster aus eigenem Geld. Es gehört den Eigentümern der Bank und nicht den Kunden. Das nennt man <b>Eigenkapital</b>.",
            "Platzt ein Kredit, wird zuerst dieser Polster dünner. Am Guthaben der Kunden ändert sich nichts. Gefährlich wird es, wenn der Polster aufgebraucht ist. Dann ist die Bank pleite."],
          g(el) {
            const s = bild(el, 340, 204, "Die Bank steht auf einem Polster, der mit jedem geplatzten Kredit dünner wird", `<path class="lt dick" d="M10 190H330"/><g id="z"></g>`);
            const z = zeile(el);
            regler(el, { name: "Geplatzte Kredite", min: 0, max: 5, wert: 1 }, (w) => {
              const d = (5 - w) * 14;
              $(s, "#z").innerHTML = `${polster(130, 189, d, 180)}<g transform="${w === 5 ? "rotate(-7 130 184)" : ""}">${bank(130, 183 - d - (d ? 2 : 0), 1.3)}</g>${d > 20 ? T(130, 193 - d / 2, "Eigenkapital", "mitte fett aufc") : ""}${reihe(w, (i) => `${zettelchen(290, 172 - i * 32, "a", 1.4)}<path class="lt fett" d="M276 ${163 - i * 32}L304 ${181 - i * 32}M304 ${163 - i * 32}L276 ${181 - i * 32}"/>`)}`;
              z.innerHTML = !w ? "Alle zahlen brav. Der Polster ist <b>dick</b>." : w < 4 ? "Der Polster wird dünner, aber die Bank steht. Die Kunden <b>merken nichts</b>." : w === 4 ? "Nur mehr ein Rest. <b>Noch einer</b>, und es ist vorbei." : "Kein Polster mehr. <b>Die Bank ist pleite.</b>";
            });
            zeile(el, "Vereinfacht: Jeder geplatzte Kredit kostet hier gleich viel Polster. In Wirklichkeit greift die Bankenaufsicht schon früher ein.");
          },
        },
        {
          h: "Zweite Bremse: der Polster muss reichen",
          t: ["Damit es nicht so weit kommt, gibt es eine Regel: Mehr Kredite brauchen einen dickeren Polster. Ist er ausgereizt, darf die Bank keine weiteren vergeben.",
            "Und den Polster kann sie sich nicht selbst schreiben wie ein Guthaben. Er wächst nur, wenn sie Gewinn macht und ihn behält. Oder wenn jemand frisches Geld hineinsteckt, um mitzubesitzen."],
          g(el) {
            let p = 2, k = 5;
            const s = bild(el, 340, 214, "Ein Stapel Kredite auf einem Polster, die Zettel über der Grenze sind nur gestrichelt", `<path class="lt dick" d="M10 204H330"/><g id="z"></g>`);
            const z = zeile(el);
            const mal = () => {
              const d = p * 15, oben = 203 - d, max = p * 3;
              $(s, "#z").innerHTML = `${polster(170, 203, d, 220)}${T(170, 208 - d / 2, "Eigenkapital", "klein mitte fett aufc")}${reihe(k, (i) => zettelchen(122 + (i % 3) * 48, oben - 16 - Math.floor(i / 3) * 27, "a", 1.15, i >= max))}`;
              z.innerHTML = k < max ? `Dieser Polster trägt ${max} Kredite. <b>${max - k} ${max - k === 1 ? "geht" : "gehen"} noch.</b>` : k === max ? "Der Polster ist <b>ausgereizt</b>. Mehr Kredite nur mit mehr Polster." : `Die Zettel mit strichliertem Rand, <b>${k - max} Stück</b>, sind nicht erlaubt. Der Polster ist zu dünn.`;
            };
            regler(el, { name: "Polster", min: 1, max: 4, wert: 2, text: (w) => ["", "dünn", "mittel", "dick", "sehr dick"][w] }, (w) => { p = w; mal(); });
            regler(el, { name: "Kredite", min: 0, max: 12, wert: 5 }, (w) => { k = w; mal(); });
            zeile(el, "Vereinfacht: In Wirklichkeit trägt der Polster viel mehr, und riskante Kredite brauchen mehr davon als sichere.");
          },
        },
        {
          h: "Dritte Bremse: höhere Zinsen",
          t: ["Scheine darf deine Bank nicht selbst drucken. Die kommen von der <b>Zentralbank</b>, bei uns ist das die Europäische. Borgt sich deine Bank dort Geld aus, zahlt sie Zinsen, also eine Leihgebühr.",
            "Erhöht die Zentralbank diese Zinsen, verlangt deine Bank meist auch von dir mehr. Dann überlegen es sich viele und nehmen keinen Kredit. So entsteht weniger neues Geld."],
          g(el) {
            const s = bild(el, 340, 214, "Oben Zentralbank und deine Bank, unten sechs Leute, die einen Kredit überlegen", `${bank(54, 82, 1, "c")}${T(54, 106, "Zentralbank", "klein mitte fett")}${pfeil(108, 58, 196, 58, "lt dick", 10)}<text id="a" x="150" y="44" class="mittel mitte fett"></text>${bank(246, 82, 1)}${T(246, 106, "deine Bank", "klein mitte fett")}<path class="lt dick" d="M296 58H318V126M309 117L318 126L327 117"/><text id="b" x="308" y="44" class="mittel mitte fett"></text><g id="l"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zinsen der Zentralbank", min: 0, max: 5, wert: 1, text: (w) => `${w} %` }, (w) => {
              const n = 6 - w;
              $(s, "#a").textContent = `${w} %`; $(s, "#b").textContent = `${w + 2} %`;
              $(s, "#l").innerHTML = reihe(6, (i) => mensch(36 + i * 53, 178, i < n ? "a" : "d", 1) + (i < n ? zettelchen(36 + i * 53, 146, "a", 1) : ""));
              z.innerHTML = `Ein Kredit kostet hier ${w + 2} Prozent im Jahr. <b>${n} von 6 Leuten</b> ${n === 1 ? "nimmt" : "nehmen"} trotzdem einen.`;
            });
            zeile(el, "Erfundene Zahlen. Wie stark die Leute auf Zinsen reagieren, ist in Wirklichkeit verschieden.");
          },
        },
      ],
      paare: [["Guthaben", "Versprechen der Bank an dich"], ["Schulden", "dein Versprechen an die Bank"], ["Eigenkapital", "Polster der Bank gegen Verluste"], ["Zentralbank", "verteuert oder verbilligt Kredite über Zinsen"]],
      merk: "Die Bank muss ihr Versprechen halten, auch wenn ein Kredit platzt. Darum prüft sie genau und braucht einen Polster. Hohe Zinsen schrecken außerdem viele ab.",
      frage: { f: "Einer Bank platzen mehrere große Kredite. Was ist die wahrscheinlichste Folge?", a: ["Sie vergibt vorerst weniger Kredite", "Sie kürzt allen Kunden das Guthaben", "Sie schreibt sich selbst Eigenkapital"], r: 0, w: "Ihr Polster ist dünner geworden, und ein dünner Polster trägt weniger Kredite. Selbst gutschreiben kann sie sich keinen." },
    },
  ],
  quellen: [
    ["Deutsche Bundesbank: Häufig gestellte Fragen zur Geldschöpfung", "https://www.bundesbank.de/resource/blob/614528/b73ec3b7972916b306335a94bdb5bff5/mL/haeufig-gestellte-fragen-geldschoepfung-data.pdf"],
    ["Deutsche Bundesbank: Monatsbericht April 2017, Geldschöpfung", "https://www.bundesbank.de/resource/blob/614448/c0acb63e33120467bbb3615c63dc7e1a/mL/2017-04-%20%20%20geldschoepfungsprozess-data.pdf"],
    ["Europäische Zentralbank: Geldmengenentwicklung, Oktober 2026", "https://www.ecb.europa.eu/press/stats/md/html/ecb.md2610~4bad1d63b5.de.html"],
    ["Arbeiterkammer Wien: Einlagensicherung", "https://wien.arbeiterkammer.at/beratung/konsumentenschutz/geld/sparen/Einlagensicherung.html"],
    ["Anteil des Bargelds an der Geldmenge M3: eigene Rechnung mit den Zahlen der Zentralbank", ""],
  ],
};
