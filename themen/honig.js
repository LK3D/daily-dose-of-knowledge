import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, T } from "../grafik.js";

// Biene mit Blick nach rechts. g: Größe, w: Drehung, f: Flügelschlag (1 = ganz oben)
export const biene = (x, y, g = 1, w = 0, f = 1) => `<g transform="translate(${x} ${y}) scale(${g}) rotate(${w})"><g transform="translate(0 -4) scale(1 ${f})"><ellipse cx="-4" cy="-9" rx="7" ry="12" class="fp rand" transform="rotate(-24 -4 -9)"/><ellipse cx="6" cy="-9" rx="7" ry="12" class="fp rand" transform="rotate(20 6 -9)"/></g><ellipse rx="18" ry="11" class="fc rand"/><path class="lt fett" d="M-4 -10V10M5 -9V9"/><circle cx="18" cy="-1" r="7" class="fl"/></g>`;
const tropfen = "M0 -14C10 -2 10 10 0 10S-10 -2 0 -14Z";
const sechs = (x, y, r) => `M${Array.from({ length: 6 }, (_, i) => `${(x + r * Math.cos((i * Math.PI) / 3 + Math.PI / 6)).toFixed(1)} ${(y + r * Math.sin((i * Math.PI) / 3 + Math.PI / 6)).toFixed(1)}`).join("L")}Z`;

export const karte = { id: "honig", kat: "natur", titel: "Wie machen Bienen Honig?", kurz: "Honig", deckel: `<g transform="translate(14 10) scale(.86)">${[[62, 48], [138, 48], [24, 114], [100, 114], [176, 114], [62, 180], [138, 180]].map(([x, y], i) => `<path class="${i === 1 || i === 5 ? "fa" : i === 2 ? "fd" : "fc"} rand" d="${sechs(x, y, 40)}"/>`).join("")}</g><g transform="translate(98 116) rotate(-10)"><g transform="translate(0 -14)"><ellipse cx="-14" cy="-30" rx="22" ry="38" class="fp rand" transform="rotate(-26 -14 -30)"/><ellipse cx="20" cy="-30" rx="22" ry="38" class="fp rand" transform="rotate(20 20 -30)"/></g><ellipse rx="58" ry="36" class="fc rand"/><path class="lt sehrfett" d="M-28 -28V28M-8 -33V33M12 -33V33"/><circle cx="56" cy="-4" r="23" class="fl"/><circle cx="63" cy="-9" r="5" class="fp"/><path class="lt dick" d="M62 -26Q68 -44 80 -44M72 -20Q84 -34 94 -30"/></g>` };

/* ---- Bausteine, die in mehreren Bildern gleich aussehen: Nektar und Honig c, Wasser b, Zucker p, Blüten und Keime a ---- */
const wasser = (x, y, g = 1, o = 1) => `<path d="${tropfen}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${g})" class="fb rand" opacity="${o}"/>`;
const wuerfel = (x, y, g = 22) => `<rect x="${(x - g / 2).toFixed(1)}" y="${(y - g / 2).toFixed(1)}" width="${g}" height="${g}" rx="3" class="fp rand"/>`;
const bluete = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})">${[0, 1, 2, 3, 4].map((k) => `<ellipse cy="-15" rx="10" ry="15" class="fa rand" transform="rotate(${k * 72})"/>`).join("")}<circle r="9" class="fc rand voll"/></g>`;
const keim = (x, y, g = 1, matt = 0) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="lt dick" d="M-26 -6L-36 -12M-26 8L-36 12M26 -6L36 -12M26 8L36 12"/><ellipse rx="28" ry="19" class="fa rand"/>${matt ? `<path class="lt dick" d="M-14 -3H-5M5 -3H14M-5 8H5"/>` : `<circle cx="-9" cy="-3" r="4" class="fp rand voll"/><circle cx="9" cy="-3" r="4" class="fp rand voll"/><path class="lt dick" d="M-7 7Q0 13 7 7"/>`}</g>`;
const mische = (a, b, q) => a + (b - a) * Math.min(1, Math.max(0, q));

export default {
  einstieg: "Ein Glas Honig hält im Kasten jahrelang, ganz ohne Kühlschrank. Was davor passiert, ist Handarbeit von Tausenden Bienen. Wir fangen bei der Blüte an.",
  schaetz: { f: "Wie viele Millionen Blüten müssen Bienen für ein Kilo Honig anfliegen?", min: 0, max: 10, schritt: 0.5, r: 3.5, e: "Millionen", w: "Im Schnitt sind es drei bis vier Millionen. Aus jeder einzelnen Blüte kommt nur ein winziger Schluck. Was das für ein Schluck ist, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Was holt die Biene aus der Blüte?",
      schritte: [
        {
          h: "Unten in der Blüte steht süßer Saft",
          t: ["Vielleicht hast du als Kind eine Kleeblüte zerzupft und daran gesaugt. Das schmeckt süß. Viele Blüten haben ganz unten so einen kleinen Vorrat an Zuckerwasser. Er heißt <b>Nektar</b>.",
            "Genau den will die Biene. Sie hat einen langen Rüssel, den sie wie einen Strohhalm in die Blüte steckt. Honig ist das noch nicht: Nektar ist dünn und rinnt wie Wasser."],
          g(el) {
            const s = bild(el, 340, 214, "Aufgeschnittene Blüte mit Nektar am Grund, darüber eine Biene mit Rüssel", `<path class="lt fett" d="M170 198V214"/><path class="fa rand" d="M52 84Q40 52 78 58Q148 78 152 150V174Q152 190 170 190Q188 190 188 174V150Q192 78 262 58Q300 52 288 84Q262 78 240 94Q202 110 202 150V176Q202 202 170 202Q138 202 138 176V150Q138 110 100 94Q78 78 52 84Z"/><path id="n" class="fc rand"/><path id="r" class="lt fett"/>${biene(170, 36, 1.3, 90)}<path class="lt" d="M192 180H236"/>${T(242, 185, "Nektar")}`);
            const z = zeile(el);
            regler(el, { name: "Rüssel", min: 0, max: 10, wert: 2, text: (w) => (w < 5 ? "ausstrecken" : w < 10 ? "saugen" : "leer getrunken") }, (w) => {
              const y = 150 + Math.max(0, w - 5) * 7.4, tief = w <= 5 ? 70 + w * 17 : Math.min(186, y + 8);
              setze($(s, "#n"), { d: w === 10 ? "" : y < 174 ? `M152 ${y}H188V174Q188 190 170 190Q152 190 152 174Z` : `M153 ${y}H187Q184 190 170 190Q156 190 153 ${y}Z` }); setze($(s, "#r"), { d: `M171 66V${tief}` });
              z.innerHTML = w < 5 ? "Der Nektar steht tief unten, der Rüssel muss <b>noch weiter hinein</b>." : w < 10 ? "Jetzt saugt sie den <b>Nektar</b> hoch." : "<b>Ausgetrunken.</b> Auf zur nächsten Blüte.";
            });
          },
        },
        {
          h: "Der Saft ist ein Botenlohn",
          t: ["Warum verschenkt eine Pflanze Saft? Weil sie etwas zu verschicken hat und nicht gehen kann. Ihr Blütenstaub muss zu einer anderen Blüte derselben Art. Erst dann wächst dort eine Frucht, zum Beispiel ein Apfel.",
            "Also bezahlt sie eine Botin. Die Biene kommt wegen des Nektars, und dabei bleibt Blütenstaub in ihrem Pelz hängen. Bei der nächsten Blüte streift sie ihn wieder ab, ohne es zu wollen."],
          g(el) {
            const s = bild(el, 340, 196, "Biene fliegt von einer Apfelblüte zur nächsten und trägt Blütenstaub", `<path class="lt fett" d="M4 184Q40 178 62 140M336 184Q300 178 278 140"/>${bluete(62, 124, 1.35)}<g id="b"></g><g id="p" class="voll"></g><g id="n"></g>`);
            const z = zeile(el), P = [[-13, 2], [-6, 6], [1, 2], [8, 6], [14, 1]], punkt = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" class="fp rand"/>`;
            regler(el, { name: "Flug", min: 0, max: 10, wert: 5, text: (w) => (w < 3 ? "erste Blüte" : w < 8 ? "unterwegs" : w < 10 ? "zweite Blüte" : "ein paar Monate später") }, (w) => {
              const q = Math.min(1, Math.max(0, (w - 2) / 6)), x = 62 + 216 * q, y = 88 - 50 * Math.sin(Math.PI * q);
              $(s, "#n").innerHTML = w < 10 ? biene(x, y, 1.5) + (w >= 1 && w < 9 ? P.map(([a, b]) => punkt(x + a * 1.4, y + b + 12)).join("") : "") : "";
              $(s, "#p").innerHTML = (w < 1 ? P : []).map(([a, b]) => punkt(62 + a, 122 + b)).join("") + (w === 9 ? P.map(([a, b]) => punkt(278 + a, 122 + b)).join("") : "");
              $(s, "#b").innerHTML = w < 10 ? bluete(278, 124, 1.35) : `<path class="lt fett" d="M278 108V90"/><path class="fd rand" d="M279 96Q292 76 308 86Q298 102 279 96Z"/><path class="fa rand" d="M278 108Q292 96 306 106Q318 122 306 148Q292 166 278 156Q264 166 250 148Q238 122 250 106Q264 96 278 108Z"/>`;
              z.innerHTML = w < 1 ? "Die kleinen Punkte sind <b>Blütenstaub</b>." : w < 3 ? "Sie trinkt, und der Blütenstaub <b>bleibt an ihr hängen</b>." : w < 8 ? "Der Blütenstaub <b>fliegt mit</b>." : w < 9 ? "Sie landet bei der nächsten Apfelblüte." : w < 10 ? "Der Blütenstaub ist <b>angekommen</b>." : "Aus dieser Blüte ist <b>ein Apfel</b> geworden.";
            });
            zeile(el, "Vereinfacht. Auch die erste Blüte wartet auf eine Botin.");
          },
        },
        {
          h: "Sie trinkt ihn nicht, sie trägt ihn heim",
          t: ["Den meisten Nektar behält die Biene nicht für sich. Sie hat dafür einen eigenen Beutel im Bauch, den <b>Honigmagen</b>. Verdaut wird dort nichts, er ist eine Einkaufstasche.",
            "Zwischen der Tasche und ihrem richtigen Magen sitzt ein Ventil. Solange es zu ist, bleibt der Nektar in der Tasche. Um die Tasche zu füllen, muss sie etwa 200 Blüten besuchen. Dann fliegt sie heim und gibt alles ab."],
          g(el) {
            const s = bild(el, 340, 204, "Aufgeschnittene Biene mit Honigmagen und eigenem Magen", `<ellipse cx="196" cy="36" rx="17" ry="36" class="fp rand" transform="rotate(-50 196 36)"/><ellipse cx="240" cy="36" rx="17" ry="36" class="fp rand" transform="rotate(-14 240 36)"/><path class="lt dick" d="M296 70Q300 52 314 50M304 74Q316 60 328 64M232 122L224 146M250 123L252 148M266 118L278 142"/><ellipse cx="118" cy="98" rx="108" ry="58" class="fp rand"/><ellipse cx="244" cy="92" rx="34" ry="32" class="fp rand"/><circle cx="292" cy="92" r="24" class="fl"/><circle cx="299" cy="86" r="5" class="fp"/><path class="lt fett" d="M306 112L322 140"/><path class="lt" d="M192 92H270M192 100H270"/>
              <clipPath id="honig-tasche"><circle cx="160" cy="97" r="38"/></clipPath><circle cx="160" cy="97" r="38" class="fd"/><rect id="n" x="120" width="80" class="fc" clip-path="url(#honig-tasche)"/><circle cx="160" cy="97" r="38" class="lt dick"/><ellipse cx="66" cy="98" rx="34" ry="21" class="fd rand"/><path class="lt dick" d="M100 98H122"/><rect x="106" y="86" width="9" height="24" rx="3" class="fl"/>
              <path class="lt" d="M66 112V170M111 110V22M160 124V170"/>${T(66, 186, "eigener Magen", "klein mitte")}${T(111, 16, "Ventil", "klein mitte")}${T(184, 186, "Honigmagen", "klein mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Besuchte Blüten", min: 0, max: 200, schritt: 10, wert: 80 }, (w) => {
              const h = 76 * (w / 200); setze($(s, "#n"), { y: 135 - h, height: Math.max(0.1, h) });
              z.innerHTML = w === 0 ? "Die Tasche ist <b>leer</b>." : w < 200 ? "Der Nektar landet in der Tasche, <b>nicht im eigenen Magen</b>." : "<b>Tasche voll.</b> Jetzt geht es heim.";
            });
            zeile(el, "Vereinfacht gezeichnet. Hat sie unterwegs Hunger, öffnet sie das Ventil kurz.");
          },
        },
        {
          h: "Wozu die Mühe? Für den Winter",
          t: ["Im Winter blüht nichts, also gibt es auch keinen Nektar. Die Bienen schlafen aber nicht. Sie drängen sich im Stock zusammen und zittern mit den Muskeln, damit ihnen warm bleibt. Das kostet viel Kraft.",
            "Diese Kraft holen sie aus Zucker. Darum legen sie im Sommer einen Vorrat an. Nur: Dünnes Zuckerwasser würde bis zum Winter verderben. Sie müssen es vorher haltbar machen. Wie, das kommt in Teil 2."],
          g(el) {
            const M = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"], V = [0.55, 0.42, 0.3, 0.24, 0.4, 0.65, 0.88, 1, 1, 0.92, 0.82, 0.68], B = [0, 0, 1, 3, 4, 4, 4, 3, 2, 1, 0, 0];
            const s = bild(el, 340, 206, "Wiese und aufgeschnittener Bienenstock im Lauf des Jahres", `<path id="w" d="M0 184Q90 170 340 184V206H0Z"/><g id="b"></g><path class="lt fett" d="M214 170V194M312 170V194"/><rect x="200" y="42" width="126" height="132" class="fd rand"/><path class="fl" d="M190 28H336V43H190Z"/><clipPath id="honig-stock"><rect x="212" y="92" width="102" height="72"/></clipPath><rect x="212" y="92" width="102" height="72" class="fp rand"/><rect id="h" x="212" width="102" class="fc" clip-path="url(#honig-stock)"/><g clip-path="url(#honig-stock)">${Array.from({ length: 20 }, (_, i) => `<path class="lt" d="${sechs(216 + (i % 5) * 24 + (Math.floor(i / 5) % 2 ? 12 : 0), 98 + Math.floor(i / 5) * 21, 13.8)}"/>`).join("")}</g><rect x="212" y="92" width="102" height="72" class="lt dick"/><g id="n"></g>`);
            const z = zeile(el);
            regler(el, { name: "Monat", min: 0, max: 11, wert: 5, text: (w) => M[w] }, (w) => {
              const h = 72 * V[w], n = B[w], kalt = n === 0;
              setze($(s, "#h"), { y: 164 - h, height: h }); setze($(s, "#w"), { class: `${kalt ? "fp" : "fd"} rand` });
              $(s, "#b").innerHTML = [[34, 140], [80, 126], [126, 142], [168, 128]].map(([x, y], i) => `<path class="lt dick" d="M${x} 180V${y}"/>${i < n ? bluete(x, y, 0.85) : ""}`).join("");
              $(s, "#n").innerHTML = kalt ? [[236, 72], [262, 66], [288, 72], [250, 80], [275, 80]].map(([x, y]) => biene(x, y, 0.62)).join("") : biene(262, 74, 0.7) + (n ? biene(150, 74, 0.8) : "") + (n > 2 ? `<g transform="translate(70 60) scale(-1 1)">${biene(0, 0, 0.8)}</g>` : "");
              z.innerHTML = kalt ? "Draußen blüht nichts. Alle sitzen im Stock, der <b>Vorrat schrumpft</b>." : w < 4 ? "Die ersten Blüten. Der Vorrat ist <b>fast aufgebraucht</b>." : w < 8 ? "Alles blüht, der <b>Vorrat wächst</b>." : "Es blüht immer weniger. Der Vorrat muss <b>jetzt reichen</b>.";
            });
            zeile(el, "Schematisch. Die gefüllte Fläche im Stock ist der Vorrat.");
          },
        },
      ],
      merk: "Die Biene holt Nektar, also Zuckerwasser. Er ist ihr Lohn dafür, dass sie Blütenstaub weiterträgt. Im Honigmagen bringt sie ihn heim, als Vorrat für den Winter.",
      frage: { f: "Ein Apfelbaum blüht, aber die ganze Zeit regnet es und keine Biene fliegt. Was ist die Folge?", a: ["Im Herbst hängen nur wenige Äpfel dran", "Die Äpfel werden süßer, weil der Nektar im Baum bleibt", "Keine, der Baum braucht die Bienen nicht"], r: 0, w: "Ohne Botin kommt der Blütenstaub kaum zu den anderen Blüten. Und wo keiner ankommt, wächst auch kein Apfel." },
    },
    {
      titel: "Wie wird daraus Honig?",
      schritte: [
        {
          h: "Der Saft ist viel zu nass",
          t: ["Die Biene hat Nektar heimgebracht, also Zuckerwasser. Oft ist mehr als die Hälfte davon Wasser. Im fertigen Honig ist es nicht einmal mehr ein Fünftel.",
            "Der Zucker ist also schon da, es muss nur das Wasser weg. Das kennst du von der nassen Wäsche: Das Wasser verschwindet in der Luft, der Stoff bleibt. Genauso trocknen die Bienen ihren Saft. Je weniger Wasser, desto dicker und süßer wird er."],
          g(el) {
            const s = bild(el, 340, 208, "Glas mit Zuckerwürfeln in Wasser, das Wasser wird weniger", `<rect id="w" x="62" width="150" class="fp"/><rect id="h" x="62" width="150" class="fc"/><g id="z"></g><path class="lt fett" d="M60 16V192Q60 200 68 200H206Q214 200 214 192V16"/><g id="d"></g><text id="t" x="280" y="146" class="gross mitte"></text>${T(280, 166, "Wasser", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Trocknen", min: 0, max: 10, wert: 2, text: (w) => (w === 0 ? "frischer Nektar" : w < 10 ? "wird dicker" : "Honig") }, (w) => {
              const n = 20 - w * 1.024, h = n * 8.4, y = 199 - h;
              setze($(s, "#w"), { y, height: h }); setze($(s, "#h"), { y, height: h, opacity: 0.35 + w * 0.065 });
              $(s, "#z").innerHTML = Array.from({ length: 8 }, (_, i) => wuerfel(84 + (i % 4) * 35 + (i > 3 ? 6 : -4), y + h * (i > 3 ? 0.74 : 0.26) + (i % 2 ? 3 : -3))).join("");
              $(s, "#d").innerHTML = w < 10 ? [0, 1, 2].map((i) => wasser(252 + i * 27, 62 - (i % 2) * 26, 0.9)).join("") : "";
              $(s, "#t").textContent = `${Math.round((1 - 8 / n) * 100)} %`;
              z.innerHTML = w < 10 ? "Zähl nach: Es bleiben immer <b>acht Würfel Zucker</b>. Nur das Wasser wird weniger." : "Gleich viel Zucker, kaum noch Wasser: <b>Das ist Honig.</b>";
            });
            zeile(el, "Rechenbeispiel. In echt ist der Zucker aufgelöst und nicht zu sehen.");
          },
        },
        {
          h: "Dünn ausgebreitet trocknet er schneller",
          t: ["Ein zusammengeknülltes Handtuch bleibt tagelang nass. Hängst du es auf, kommt überall Luft dazu, und es trocknet bald.",
            "Den Trick kennen auch die Bienen. Im Stock übernimmt eine jüngere Biene den Saft und zieht ihn am Rüssel zu einer dünnen Schicht auseinander. Die warme Luft holt Wasser heraus. Dann saugt sie ihn wieder ein und gibt ihn der nächsten. So wandert er von Mund zu Mund und wird jedes Mal dicker."],
          g(el) {
            let art = 0, t = 4;
            const s = bild(el, 340, 196, "Bienenkopf mit Nektar am Rüssel, einmal als Tropfen, einmal dünn ausgebreitet", `<path class="lt dick" d="M150 22Q138 6 122 8M190 22Q202 6 218 8"/><ellipse cx="170" cy="40" rx="36" ry="27" class="fl"/><ellipse cx="146" cy="38" rx="9" ry="14" class="fp rand"/><ellipse cx="194" cy="38" rx="9" ry="14" class="fp rand"/><path id="r" class="lt fett"/><path id="n" class="fc rand"/><g id="w"></g>`);
            const z = zeile(el);
            const mal = () => {
              const weg = Math.round(t * (art ? 0.8 : 0.2)), da = 10 - weg;
              setze($(s, "#r"), { d: art ? "M170 66V122" : "M170 66V104" });
              setze($(s, "#n"), { d: art ? "M14 136Q14 122 40 122H300Q326 122 326 136Q326 150 300 150H40Q14 150 14 136Z" : "M170 98C196 114 210 128 210 148C210 172 192 188 170 188S130 172 130 148C130 128 144 114 170 98Z" });
              const O = art ? Array.from({ length: 10 }, (_, i) => [37 + i * 29.5, 139]) : [[170, 120], [151, 135], [189, 135], [170, 142], [146, 154], [194, 154], [170, 164], [153, 173], [187, 173], [170, 183]];
              const L = [[60, 100], [96, 86], [248, 88], [284, 102], [36, 70], [78, 50], [262, 52], [306, 70], [110, 62], [230, 58]];
              $(s, "#w").innerHTML = O.slice(0, da).map(([x, y]) => wasser(x, y, 0.55)).join("") + L.slice(0, weg).map(([x, y]) => wasser(x, y, 0.75) + `<path class="lt" d="M${x} ${y - 16}v-10m-4 4l4 -4l4 4"/>`).join("");
              z.innerHTML = t === 0 ? "Noch ist das ganze Wasser drin." : art ? `Überall kommt Luft dazu: <b>${weg} von 10</b> Tropfen Wasser sind weg.` : `Die Luft kommt nur außen dran: erst <b>${weg} von 10</b> Tropfen Wasser sind weg.`;
            };
            wahl(el, ["Als Tropfen", "Ausgebreitet"], (i) => { art = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 5, text: (w) => (w === 0 ? "Start" : w < 10 ? "läuft" : "Ende") }, (w) => { t = w; mal(); });
            zeile(el, "Schematisch. Eine Biene allein schafft nur einen kleinen Teil davon.");
          },
        },
        {
          h: "Nebenbei kommt Spucke dazu",
          t: ["Kau ein Stück Brot ganz lange: Es wird süß. Deine Spucke zerlegt nämlich das Mehl in kleinere Teile, und die schmecken süß.",
            "So ähnlich ist es hier. Im Nektar hängt viel Zucker in Paaren zusammen. Jede Biene gibt etwas Spucke dazu, und die trennt die Paare. Getrennt bleibt der Zucker leichter aufgelöst, auch wenn kaum noch Wasser da ist. So wird der Honig dick, aber nicht gleich hart."],
          g(el) {
            let n = 0;
            const P = [[110, 128], [230, 128], [110, 172], [230, 172]];
            const s = bild(el, 340, 212, "Vier Bienen geben Saft weiter, darunter trennen sich die Zuckerpaare", `${[0, 1, 2, 3].map((i) => biene(36 + i * 84, 34, 1.15)).join("")}<path id="t" d="${tropfen}" class="fa rand"/><path class="fc rand" d="M44 92H296Q312 92 312 108V192Q312 208 296 208H44Q28 208 28 192V108Q28 92 44 92Z"/><g id="z"></g>`);
            const z = zeile(el);
            const mal = () => {
              setze($(s, "#t"), { transform: `translate(${62 + Math.min(3, Math.max(0, n - 1)) * 84} 62)`, opacity: n ? 1 : 0 });
              $(s, "#z").innerHTML = P.map(([x, y], i) => { const auf = i < n, d = auf ? 25 : 12; return `${auf ? `<path d="${tropfen}" transform="translate(${x} ${y + 2}) scale(.85)" class="fa rand"/>` : ""}<path class="fp rand" d="${sechs(x - d, y, 14)}"/><path class="fp rand" d="${sechs(x + d, y, 14)}"/>`; }).join("");
              z.innerHTML = n === 0 ? "Frischer Nektar: Der Zucker hängt <b>in Paaren</b> zusammen." : n < 4 ? `Biene ${n} war dran. Ihre Spucke hat <b>${n === 1 ? "ein" : "noch ein"} Paar getrennt</b>.` : "Alle Paare sind getrennt. Der Zucker bleibt so <b>auch in wenig Wasser aufgelöst</b>.";
            };
            mal();
            knopf(el, "Nächste Biene", (k) => { n = (n + 1) % 5; mal(); k.textContent = n === 4 ? "Von vorne" : "Nächste Biene"; });
            zeile(el, "Schematisch. Sechsecke sind Zucker, die Tropfen dazwischen Spucke.");
          },
        },
        {
          h: "Am Schluss machen sie Wind",
          t: ["Wäsche trocknet am besten, wenn der Wind geht. Im Stock weht keiner, also machen ihn die Bienen selbst.",
            "Sie füllen den schon etwas dickeren Saft in die Wabe, das sind viele kleine Zellen aus Wachs. Dann stellen sie sich daneben und schlagen mit den Flügeln. Die feuchte Luft zieht hinaus, trockenere kommt nach. So geht es weiter, bis nur mehr etwa 18 Prozent Wasser übrig sind. Dann ist der Honig fertig."],
          g(el) {
            const s = bild(el, 340, 196, "Zwei Bienen fächeln über einer Zelle der Wabe, das Wasser verdunstet", `<path class="fd rand" d="M4 48V148L46 174L98 148V48ZM242 48V148L294 174L336 148V48Z"/><path class="fp" d="M108 48V148L170 180L232 148V48Z"/><path id="b" class="fp"/><path id="h" class="fc"/><path class="lt fett" d="M108 48V148L170 180L232 148V48"/><g id="d"></g><g id="n"></g><text id="t" x="170" y="150" class="gross mitte aufc"></text>`);
            const z = zeile(el); let w = 0, y = 60, zeit = 0;
            const mal = (t) => {
              zeit = t; const f = w > 0 && w < 10 && !ruhig() ? 0.55 + 0.45 * Math.sin(t * 40) : 1;
              $(s, "#n").innerHTML = biene(50, 40, 1.3, 0, f) + `<g transform="translate(290 40) scale(-1 1)">${biene(0, 0, 1.3, 0, f)}</g>`;
              $(s, "#d").innerHTML = w > 0 && w < 10 ? [0, 1, 2, 3].map((k) => { const q = (t * 0.4 + k * 0.27) % 1; return wasser(128 + k * 28, y - 10 - q * (y - 22), 0.7, q > 0.85 ? 0.4 : 1); }).join("") : "";
            };
            lauf(el, mal);
            regler(el, { name: "Fächeln", min: 0, max: 10, wert: 3, text: (v) => (v === 0 ? "noch nicht" : v < 10 ? "läuft" : "fertig") }, (v) => {
              w = v; const p = Math.round(40 - v * 2.2); y = mische(60, 87, (1 - 60 / (100 - p)) / 0.268);
              const d = `M110 ${y.toFixed(1)}H230V147L170 178L110 147Z`; setze($(s, "#b"), { d }); setze($(s, "#h"), { d, opacity: 0.75 + v * 0.025 }); $(s, "#t").textContent = `${p} %`; mal(zeit);
              z.innerHTML = v === 10 ? "Nur mehr 18 Prozent Wasser: <b>fertiger Honig</b>." : v === 0 ? "Noch 40 Prozent Wasser. Ohne Wind trocknet das <b>nur langsam</b>." : `Noch <b>${p} Prozent Wasser</b>. Weiterfächeln.`;
            });
            zeile(el, "Die 40 Prozent am Start sind ein Beispiel. Im echten Stock arbeiten sehr viele Bienen gleichzeitig.");
          },
        },
      ],
      merk: "Honig ist getrockneter Nektar. Die Bienen breiten ihn dünn aus und machen mit den Flügeln Wind, bis das meiste Wasser weg ist. Ihre Spucke teilt dabei den Zucker.",
      frage: { f: "Es ist schwül, die Luft ist voller Feuchtigkeit. Was heißt das für die Arbeit im Stock?", a: ["Der Honig wird schneller fertig, weil es warm ist", "Das Trocknen dauert länger", "Gar nichts, auf die Spucke kommt es an"], r: 1, w: "Denk an die Wäsche: In feuchter Luft trocknet sie schlecht. Genauso gibt der Saft sein Wasser dann langsamer ab." },
    },
    {
      titel: "Warum wird Honig nicht schlecht?",
      schritte: [
        {
          h: "Schlecht wird, was feucht ist",
          t: ["Lass frisches Brot ein paar Tage im Sackerl liegen: Es schimmelt. Zwieback daneben nicht. Dabei ist beides aus Mehl. Der Unterschied ist das Wasser.",
            "Denn Essen verdirbt nicht von allein. Winzige Lebewesen siedeln sich an, fressen mit und vermehren sich. Sagen wir zu allen zusammen <b>Keime</b>: Schimmel, Hefen und Bakterien. Wie jedes Lebewesen brauchen sie Wasser. Wo sie keines bekommen, vermehren sie sich nicht."],
          g(el) {
            const F = [[46, 76, 9], [104, 60, 12], [78, 104, 14], [122, 110, 9], [56, 132, 12], [98, 138, 15], [72, 56, 8], [128, 84, 8], [40, 106, 7], [86, 82, 7]];
            const s = bild(el, 340, 190, "Feuchtes Brot und trockener Zwieback im Vergleich", `<path class="fc rand" d="M30 74Q12 62 24 42Q38 26 84 26T144 42Q156 62 138 74V156Q138 164 130 164H38Q30 164 30 156Z"/><g id="f"></g><g id="w">${wasser(60, 120, 0.8)}${wasser(112, 128, 0.8)}${wasser(84, 72, 0.8)}</g><path class="fd rand" d="M204 62Q192 52 200 40Q212 30 254 30T308 40Q316 52 304 62V156Q304 164 296 164H212Q204 164 204 156Z"/><path class="lt" d="M222 60h10M250 52h12M278 66h10M226 92h12M262 86h10M286 104h8M220 124h10M248 118h12M276 138h10M236 146h8"/>${T(84, 184, "Brot, feucht", "klein mitte")}${T(254, 184, "Zwieback, trocken", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Warten", min: 0, max: 10, wert: 4, text: (w) => (w === 0 ? "frisch" : w < 5 ? "ein paar Tage" : "noch länger") }, (w) => {
              $(s, "#f").innerHTML = F.slice(0, w).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${(r * (0.7 + w * 0.05)).toFixed(1)}" class="fa rand"/>`).join("");
              setze($(s, "#w"), { opacity: w < 3 ? 1 : 0 });
              z.innerHTML = w === 0 ? "Am Anfang sind <b>beide in Ordnung</b>." : w < 5 ? "Im feuchten Brot <b>breiten sich Keime aus</b>. Im Zwieback tut sich nichts." : "Das Brot ist <b>schlecht</b>, der Zwieback noch immer gut.";
            });
            zeile(el, "Schematisch. Die Flecken sind Schimmel, also Keime.");
          },
        },
        {
          h: "Zucker zieht Wasser an",
          t: ["Honig ist aber nicht trocken wie Zwieback, er rinnt ja. Ein bisschen Wasser ist noch drin. Warum reicht das den Keimen nicht?",
            "Mach den Versuch: Streu Zucker auf frische, aufgeschnittene Erdbeeren und warte eine halbe Stunde. Dann stehen sie im Saft. Du hast kein Wasser dazugegeben. Der Zucker hat es aus den Beeren herausgezogen. Zucker zieht Wasser an und hält es fest."],
          g(el) {
            const s = bild(el, 340, 200, "Erdbeere mit Zucker auf einem Teller, mit der Zeit rinnt Saft heraus", `<ellipse cx="170" cy="168" rx="156" ry="26" class="fp rand"/><ellipse id="s" cx="170" cy="168" class="fb rand"/><g id="e"><path class="fa rand" d="M0 0C-26 -6 -64 -44 -58 -82C-54 -108 -22 -112 0 -102C22 -112 54 -108 58 -82C64 -44 26 -6 0 0Z"/><path class="fd rand" d="M0 -98L-34 -104L-20 -116L-28 -130L-6 -120L0 -136L8 -120L28 -130L20 -116L34 -104Z"/><path class="lt dick" d="M-34 -76v6M-12 -82v6M12 -82v6M34 -76v6M-26 -52v6M0 -56v6M26 -52v6M-14 -30v6M14 -30v6"/></g><g id="z"></g><g id="d"></g>`);
            const z = zeile(el), K = [[-44, -92], [-26, -66], [-4, -70], [20, -66], [42, -92], [-40, -62], [38, -60], [-14, -44], [14, -42], [0, -94]];
            regler(el, { name: "Warten", min: 0, max: 30, schritt: 3, wert: 9, text: (w) => `${w} Minuten` }, (w) => {
              const q = w / 30, g = 1.05 - 0.17 * q;
              setze($(s, "#e"), { transform: `translate(170 172) scale(${g.toFixed(3)})` }); setze($(s, "#s"), { rx: 30 + 100 * q, ry: 4 + 15 * q, opacity: w ? 1 : 0 });
              $(s, "#z").innerHTML = K.slice(0, Math.round(10 - 7 * q)).map(([x, y]) => wuerfel(170 + x * g, 172 + y * g, 9)).join("");
              $(s, "#d").innerHTML = w ? [[-1, 62], [1, 62], [-1, 100], [1, 100]].map(([k, y], i) => wasser(170 + k * (i < 2 ? 74 - 8 * q : 62 - 6 * q), y + 20, 0.8)).join("") : "";
              z.innerHTML = w === 0 ? "Der Zucker ist gerade erst drauf. <b>Alles trocken.</b>" : w < 21 ? "Der Zucker <b>zieht Wasser heraus</b>, unten sammelt sich Saft." : "Viel Saft am Teller, und die Erdbeere ist <b>geschrumpft</b>.";
            });
          },
        },
        {
          h: "Den Keimen geht es wie der Erdbeere",
          t: ["Honig besteht zu rund vier Fünfteln aus Zucker. Fällt ein Keim hinein, ist er von Zucker umzingelt. Der hält das wenige Wasser im Honig fest und zieht dem Keim sogar noch das eigene heraus.",
            "Der Keim schrumpft und kann sich nicht vermehren. Darum bleibt Honig gut. Im dünnen Nektar wäre das anders: viel Wasser, wenig Zucker, ein Paradies. Deshalb beeilen sich die Bienen mit dem Trocknen."],
          g(el) {
            let art = 0, t = 1;
            const Z = [[30, 34], [88, 24], [150, 30], [212, 22], [272, 32], [314, 62], [24, 92], [316, 120], [30, 150], [84, 170], [146, 164], [206, 172], [262, 164], [314, 172], [88, 78], [250, 82], [92, 124], [246, 126]], O = [[170, 98], [92, 98], [248, 98], [170, 46], [170, 150], [92, 46], [248, 150], [92, 150]];
            const s = bild(el, 340, 196, "Ein Keim in Honig oder in Nektar", `<rect x="1" y="1" width="338" height="194" rx="8" class="fp"/><rect id="h" x="1" y="1" width="338" height="194" rx="8" class="fc"/><g id="z"></g><g id="k"></g><rect x="1" y="1" width="338" height="194" rx="8" fill="none" class="rand"/>`);
            const z = zeile(el);
            const mal = () => {
              setze($(s, "#h"), { opacity: art ? 0.35 : 1 });
              $(s, "#z").innerHTML = (art ? [[30, 34], [314, 62], [30, 166], [314, 172]] : Z).map(([x, y]) => wuerfel(x, y, 24)).join("");
              const g = 1.5 - t * 0.27;
              $(s, "#k").innerHTML = art ? O.slice(0, 2 ** t).map(([x, y]) => keim(x, y, t ? 0.95 : 1.4)).join("") : keim(170, 98, g, t > 1) + (t ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([i, j]) => wasser(170 + i * (30 + t * 7), 100 + j * (26 + t * 5), 0.75)).join("") : "");
              z.innerHTML = art ? (t ? `Genug Wasser für alle: Aus einem Keim sind schon <b>${2 ** t}</b> geworden.` : "Der Keim ist gerade im <b>Nektar</b> gelandet.") : t ? `Der Zucker zieht ihm <b>Wasser heraus</b>.${t > 1 ? " Er schrumpft und bleibt allein." : ""}` : "Der Keim ist gerade im <b>Honig</b> gelandet.";
            };
            wahl(el, ["Im Honig", "Im Nektar"], (i) => { art = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 3, wert: 2, text: (w) => ["Start", "etwas später", "noch später", "viel später"][w] }, (w) => { t = w; mal(); });
            zeile(el, "Manche Keime sterben im Honig nicht, sie ruhen nur. Darum sollen Babys im ersten Jahr keinen bekommen.");
          },
        },
        {
          h: "Darum kommt ein Deckel drauf",
          t: ["Dass Zucker Wasser anzieht, hat einen Haken: Honig holt es sich auch aus der Luft. Steht er lange offen, wird er oben feucht. Dann reicht das Wasser den Hefen, und er beginnt zu <b>gären</b>: Die Hefen fressen Zucker, und es bilden sich Bläschen.",
            "Die Bienen verschließen deshalb jede fertige Zelle mit einem Deckel aus Wachs. Und du schraubst das Glas zu. Beides hat denselben Zweck."],
          g(el) {
            let auf = 0, w = 0, zeit = 0;
            const s = bild(el, 340, 218, "Wabenzelle und Honigglas, mit und ohne Deckel", `<path class="fc" d="M28 70H132V166L80 194L28 166Z"/><path id="o1" class="fb"/><path class="lt fett" d="M26 62V166L80 196L134 166V62"/><path class="fc" d="M204 70H312V182Q312 194 300 194H216Q204 194 204 182Z"/><path id="o2" class="fb"/><path class="lt fett" d="M204 62V182Q204 194 216 194H300Q312 194 312 182V62"/><g id="b"></g><g id="d"></g><g id="k"><path class="fp rand" d="M20 52Q80 38 140 52V66H20Z"/><rect x="196" y="44" width="124" height="22" rx="5" class="fa rand"/></g>${T(80, 214, "Wabe", "klein mitte")}${T(258, 214, "Glas", "klein mitte")}`);
            const z = zeile(el);
            const luft = (t) => { zeit = t; $(s, "#d").innerHTML = [[46, 0], [82, 0.5], [114, 0.25], [226, 0.3], [260, 0.8], [292, 0.05]].map(([x, p]) => { const q = (t * 0.28 + p) % 1; return wasser(x, auf ? 14 + q * 48 : 14 + 7 * Math.sin((t + p * 6) * 1.6), 0.7); }).join(""); };
            const mal = () => {
              const h = auf ? w * 3.4 : 0, sch = auf && w > 6 ? w - 6 : 0;
              setze($(s, "#k"), { opacity: auf ? 0 : 1 }); setze($(s, "#o1"), { d: h ? `M28 70H132V${70 + h}H28Z` : "" }); setze($(s, "#o2"), { d: h ? `M204 70H312V${70 + h}H204Z` : "" });
              $(s, "#b").innerHTML = sch ? [40, 62, 82, 104, 122, 216, 236, 258, 280, 300].map((x, i) => `<circle cx="${x}" cy="${74 + (i % 3) * 9}" r="${4 + sch * 1.1}" class="fp rand"/>`).join("") : "";
              z.innerHTML = !auf ? "Die feuchte Luft <b>bleibt draußen</b>. Der Honig bleibt, wie er ist." : w < 2 ? "Der Honig ist offen, das Wasser aus der Luft <b>kann hinein</b>." : w < 7 ? "Oben sammelt sich Wasser. Der Honig wird dort <b>immer dünner</b>." : "Zu feucht: Die Hefen legen los, der Honig <b>gärt</b>."; luft(zeit);
            };
            wahl(el, ["Deckel drauf", "Deckel offen"], (i) => { auf = i; mal(); }, 1);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 5, text: (v) => (v === 0 ? "Start" : v < 7 ? "später" : "viel später") }, (v) => { w = v; mal(); });
            lauf(el, luft);
            zeile(el, "Schematisch. Wie schnell es geht, hängt davon ab, wie feucht die Luft ist.");
          },
        },
      ],
      paare: [["Nektar", "Dünnes Zuckerwasser aus der Blüte"], ["Honigmagen", "Einkaufstasche der Biene für den Heimflug"], ["Fächeln", "Macht Wind, damit das Wasser verschwindet"], ["Wachsdeckel", "Hält feuchte Luft vom Honig fern"]],
      merk: "Keime brauchen Wasser. Im Honig ist wenig davon, und der viele Zucker hält es fest. Darum können sie sich nicht vermehren, solange der Deckel drauf ist.",
      frage: { f: "Du rührst Honig in ein großes Glas Wasser und lässt es zwei Wochen stehen. Was passiert?", a: ["Nichts, weil Honig alle Keime tötet", "Nichts, weil noch immer Zucker drin ist", "Es beginnt vermutlich zu gären"], r: 2, w: "Jetzt ist genug Wasser für alle da, und der Zucker ist zu dünn verteilt, um es festzuhalten. So ähnlich macht man sogar Honigwein." },
    },
  ],
  quellen: [
    ["Planet Wissen: So entsteht Bienenhonig", "https://www.planet-wissen.de/natur/insekten_und_spinnentiere/bienen/pwiehonig100.html"],
    ["Bayerische Landesanstalt für Weinbau und Gartenbau: Honigkurs, Teil 1", "https://lwg.bayern.de/mam/cms06/bienen/dateien/honigkurs_teil_1_produktinformation_2021.pdf"],
    ["LAVES, Institut für Bienenkunde Celle: Kleine Honigkunde", "https://www.laves.niedersachsen.de/download/154956/Kleine_Honigkunde_fuer_Einsteiger.pdf"],
    ["Stuttgarter Zeitung: Bienen und Honig", "https://www.stuttgarter-zeitung.de/wissen/ratgeber-bienen-und-honig-warum-ist-honig-so-gesund-79236766.html"],
    ["Zucker und Wasser im Glas: eigene Rechnung", ""],
  ],
};
