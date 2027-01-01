import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, kurve, wuerfel, grenze, zahl, T } from "../grafik.js";

// Echte Lichtfarben sind hier der Inhalt, daher feste Farbwerte. Näherung für die Wellenlänge in Nanometern.
const STUFEN = [[410, 150, 84, 255], [450, 62, 128, 255], [490, 40, 190, 230], [530, 60, 200, 90], [580, 255, 214, 40], [610, 255, 146, 36], [650, 240, 58, 44], [680, 214, 34, 34]];
const farbe = (nm) => { const i = Math.max(0, Math.min(STUFEN.length - 2, STUFEN.findIndex((s) => s[0] >= nm) - 1)), [a, b] = [STUFEN[i], STUFEN[i + 1]], t = (nm - a[0]) / (b[0] - a[0]); return `rgb(${[1, 2, 3].map((k) => Math.round(a[k] + (b[k] - a[k]) * t)).join(",")})`; };
const NACHT = "#0E1220", LUFT = "#C9D2E6", ROT = farbe(650), GRUEN = farbe(530), BLAU = farbe(450), BUNT = [650, 610, 580, 530, 450, 412].map(farbe);
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;
const strahl = (x1, y1, x2, y2, f, d = 2.4, mehr = "") => `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${f}" stroke-width="${d}" stroke-linecap="round" fill="none" ${mehr}/>`;

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Ein Mensch, x und y sind die Füße
const mensch = (x, y, f = "#fff", w = 0) => `<g transform="translate(${x} ${y}) rotate(${w})" fill="${f}" stroke="${NACHT}" stroke-width="1.2"><path d="M-7 0V-10A7 7 0 0 1 7 -10V0Z"/><circle cy="-21" r="5.500"/></g>`;
const luftteil = (x, y, w = 0, g = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)}) scale(${g})" fill="${LUFT}" stroke="${NACHT}"><circle cx="-2.8" r="3.6"/><circle cx="2.8" r="3.6"/></g>`;
const wolke = (x, y, g = 1, id = "") => `<path id="${id}" fill="#fff" transform="translate(${x} ${y}) scale(${g})" d="M-38 18a15 15 0 0 1 2 -30a22 22 0 0 1 42 -8a18 18 0 0 1 10 38Z"/>`;
// Wie viel von einer Farbe übrig bleibt, wenn sie x-mal durch die ganze Lufthülle geht (saubere Luft)
const TAU = [0.049, 0.097, 0.221], rest = (i, x) => Math.exp(-TAU[i] * x);
const sonnenfarbe = (x) => { const r = [0, 1, 2].map((i) => rest(i, x)); return `rgb(${r.map((v) => Math.round(255 * (v / r[0]) ** (1 / 2.2))).join(",")})`; };

export const karte = {
  id: "himmel", kat: "weltall", titel: "Warum ist der Himmel blau?", kurz: "Himmelsblau",
  deckel: `<circle cx="100" cy="100" r="82" fill="#3E8DEB"/><path fill="#8FC4FA" d="M22 126A82 82 0 0 0 178 126Q100 100 22 126Z"/><circle cx="68" cy="66" r="24" fill="#FFD54A"/><path fill="#fff" d="M80 142a19 19 0 0 1 2-38 27 27 0 0 1 51-8 23 23 0 0 1 14 46Z"/><circle cx="100" cy="100" r="82" class="lt"/>`,
};

export default {
  einstieg: "Sonnenlicht ist weiß, Luft ist durchsichtig, und das All dahinter ist schwarz. Woher kommt dann das Blau? Die Spur beginnt bei einem Gartenschlauch.",
  schaetz: { f: "Geht die Sonne unter, muss ihr Licht durch viel mehr Luft, als wenn sie genau über dir steht. Wie viel Mal so viel?", min: 1, max: 100, schritt: 1, r: 40, e: "Mal", w: "Rund 40-mal so viel. Was das mit dem roten Himmel zu tun hat, erfährst du in Teil 3." },
  teile: [
    {
      titel: "Was steckt im weißen Licht?",
      schritte: [
        {
          h: "Ein Regenbogen aus dem Schlauch",
          t: ["Stell dich an einem Sommertag mit der Sonne im Rücken in den Garten und spritz einen feinen Nebel aus dem Schlauch. Vor dir taucht ein kleiner Regenbogen auf.",
            "Das ist merkwürdig. Das Wasser ist durchsichtig, das Sonnenlicht ist weiß. Niemand hat Farbe hineingetan. Die Farben müssen also schon vorher da gewesen sein, und zwar im Licht selbst."],
          g(el) {
            const r = wuerfel(17), tropfen = Array.from({ length: 150 }, () => { const a = (20 + r() * 140) * Math.PI / 180, d = 40 + r() * 150; return [170 + d * Math.cos(a) * 1.05, 196 - d * Math.sin(a)]; });
            const s = bild(el, 340, 200, "Wasser aus einem Gartenschlauch, darin ein Regenbogen", `<g class="zu"></g><rect width="340" height="200" rx="8" fill="#2C5B3A"/><path d="M0 0H340V34Q320 46 300 36T260 38T220 34T180 40T140 34T100 38T60 34T20 38T0 34Z" fill="#9CCBF5"/><g id="n" fill="#EAF6FF"></g><g id="b" fill="none">${BUNT.map((f, i) => `<path d="M${40 + i * 7} 176A${130 - i * 7} ${130 - i * 7} 0 0 1 ${300 - i * 7} 176" stroke="${f}" stroke-width="7.500"/>`).join("")}</g>
              <path d="M0 178Q170 160 340 178V200H0Z" fill="#4C9A57"/><path d="M150 214Q152 196 168 182" stroke="#22304A" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M162 188L176 166L184 172L172 194Z" fill="#E0B23C" stroke="#22304A" stroke-width="2"/>`);
            const z = zeile(el);
            regler(el, { name: "Wasser", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "zu" : w < 5 ? "wenig" : "feiner Nebel") }, (w) => {
              $(s, "#n").innerHTML = tropfen.slice(0, w * 15).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.700"/>`).join("");
              setze($(s, "#b"), { opacity: (w * 0.09).toFixed(2) });
              z.innerHTML = w === 0 ? "Kein Wasser, <b>keine Farben</b>. Dreh auf." : w < 5 ? "Ein paar Tropfen, und ein <b>Hauch von Farbe</b> ist da." : "Durchsichtiges Wasser, weißes Licht, und trotzdem ein <b>Regenbogen</b>.";
            });
          },
        },
        {
          h: "Weißes Licht ist ein Chor",
          t: ["Singt ein Chor, hörst du einen gemeinsamen Klang. Die einzelnen Stimmen fallen dir nicht auf, obwohl alle da sind. Weißes Licht ist so ein Chor aus Farben. Kommen alle zugleich an, sieht dein Auge Weiß.",
            "Ein Stück Glas trennt die Stimmen. Fällt Licht schräg hinein, knickt es ab, und zwar Blau stärker als Rot. So landet jede Farbe woanders. Wassertropfen machen das auch, daher der Regenbogen."],
          g(el) {
            const s = bild(el, 340, 200, "Eine Taschenlampe leuchtet auf eine Wand, dazwischen kann ein Glas stehen", `<rect width="340" height="200" rx="8" fill="${NACHT}"/><rect x="312" y="10" width="14" height="180" fill="#8089A3"/>
              <g id="o">${strahl(44, 121, 311, 41, "#fff", 9)}<rect x="312" y="28" width="14" height="26" fill="#fff"/></g>
              <g id="m">${strahl(44, 121, 119, 98, "#fff", 9)}<path d="M119 98H181" stroke="#fff" stroke-width="9" opacity=".6"/>${BUNT.map((f, i) => `<path fill="${f}" d="M180 ${95 + i}L312 ${100 + i * 13}V${113 + i * 13}L180 ${96.5 + i}Z"/><rect x="312" y="${100 + i * 13}" width="14" height="13" fill="${f}"/>`).join("")}<path d="M150 42L198 126H102Z" fill="#CFE6FF" fill-opacity=".28" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>
              <g transform="translate(40 122) rotate(-17)"><path d="M-44 -9H-16L0 -17V17L-16 9H-44Z" fill="${LUFT}" stroke="#fff" stroke-width="2"/></g>`);
            const z = zeile(el);
            wahl(el, ["Ohne Glas", "Mit Glas"], (i) => { setze($(s, "#o"), { opacity: i ? 0 : 1 }); setze($(s, "#m"), { opacity: i ? 1 : 0 }); z.innerHTML = i ? "Das Glas schickt jede Farbe auf einen <b>eigenen Weg</b>. Blau knickt stärker ab als Rot." : "An der Wand ist nur ein <b>weißer Fleck</b>. Stell das Glas in den Strahl."; });
          },
        },
        {
          h: "Fehlt eine Farbe, ist das Weiß weg",
          t: ["Geht es auch umgekehrt? Ja. Leuchten ein rotes, ein grünes und ein blaues Licht auf dieselbe Stelle, wird sie weiß. So ähnlich macht auch dein Handy Weiß: mit winzigen roten, grünen und blauen Punkten.",
            "Jetzt schalte eine Lampe aus. Der Chor klingt sofort anders: Ohne Blau wird der Fleck gelb, ohne Rot türkis. Merk dir das für später. Fehlt im Weiß ein Teil, siehst du eine Farbe."],
          g(el) {
            const N = ["Rot", "Grün", "Blau"], F = [ROT, GRUEN, BLAU], X = [62, 170, 278], an = [1, 1, 1];
            const E = { "111": ["#FFFFFF", "Weiß"], "110": ["#FFE04A", "Gelb"], "011": ["#55E3E0", "Türkis"], "101": ["#F27BE6", "Pink"], "100": [ROT, "Rot"], "010": [GRUEN, "Grün"], "001": [BLAU, "Blau"], "000": ["#1B2136", "nichts"] };
            const s = bild(el, 340, 216, "Drei Lampen leuchten auf denselben Fleck", `<rect width="340" height="216" rx="8" fill="${NACHT}"/><g>${X.map((x, i) => `<path class="k" d="M${x - 9} 160L${116} 62L${224} 62L${x + 9} 160Z" fill="${F[i]}" opacity=".35"/>`).join("")}</g><ellipse id="f" cx="170" cy="60" rx="62" ry="44" stroke="#fff" stroke-width="2"/><text id="t" x="170" y="66" class="mittel mitte fett" style="fill:${NACHT}"></text>
              ${X.map((x, i) => `<g class="l" aria-label="Lampe ${N[i]}"><rect x="${x - 50}" y="142" width="100" height="72" fill="none" pointer-events="all"/><path d="M${x - 20} 160H${x + 20}L${x + 12} 182H${x - 12}Z" fill="${LUFT}" stroke="#fff" stroke-width="2"/><ellipse class="g" cx="${x}" cy="160" rx="20" ry="7" stroke="#fff" stroke-width="2"/>${T(x, 203, N[i], "klein mitte fett aufnacht")}</g>`).join("")}`);
            const z = zeile(el);
            const mal = () => { const [f, n] = E[an.join("")]; setze($(s, "#f"), { fill: f }); $(s, "#t").textContent = an.some(Boolean) ? n : ""; $$(s, ".k").forEach((k, i) => setze(k, { opacity: an[i] ? 0.35 : 0 })); $$(s, ".g").forEach((k, i) => setze(k, { fill: an[i] ? F[i] : NACHT }));
              const aus = N.filter((_, i) => !an[i]); z.innerHTML = !aus.length ? "Alle drei zusammen ergeben <b>Weiß</b>. Tipp auf eine Lampe." : aus.length === 3 ? "Alles aus." : `Ohne ${aus.join(" und ")} bleibt <b>${n}</b>.`; };
            tippbar(s, ".l", (i) => { an[i] = 1 - an[i]; mal(); }); mal();
            zeile(el, "Deinem Auge reichen drei Farben für Weiß. Im Sonnenlicht stecken auch alle dazwischen.");
          },
        },
        {
          h: "Jede Farbe ist eine eigene Welle",
          t: ["Was unterscheidet Rot von Blau? Licht ist eine Welle, ähnlich wie im Wasser. Und wie im Wasser gibt es lange Wellen und kurze. Rot hat lange Wellen, Blau hat kurze. Im Chor wären das die tiefen und die hohen Stimmen.",
            "Winzig sind sie alle: Auf einen Millimeter passen rund 1.500 rote Wellen oder 2.200 blaue. Dieser kleine Unterschied färbt den ganzen Himmel. Wie, das zeigt dir Teil 2."],
          g(el) {
            const s = bild(el, 340, 168, "Eine Lichtwelle, deren Länge und Farbe sich ändern lässt", `<g class="zu"></g><rect width="340" height="168" rx="8" fill="${NACHT}"/><path id="w" fill="none" stroke-width="6"/><path id="m" fill="none" stroke="#fff" stroke-width="2.400"/>${T(170, 156, "eine Welle", "mitte aufnacht")}`);
            const z = zeile(el); let l = 100;
            const mal = (t) => setze($(s, "#w"), { d: kurve((x) => 66 - 38 * Math.cos(((x - 170 - t * 24) / l) * 2 * Math.PI), -6, 346, 150) });
            let zeit = 0; lauf(el, (t) => { zeit = t; mal(t); });
            regler(el, { name: "Farbe", min: 0, max: 10, wert: 0, text: (w) => (w < 2 ? "Rot" : w < 3 ? "Orange" : w < 5 ? "Gelb" : w < 7 ? "Grün" : w < 10 ? "Blau" : "Violett") }, (w) => {
              const nm = [650, 628, 608, 590, 576, 552, 530, 488, 464, 450, 412][w]; l = nm / 5; setze($(s, "#w"), { stroke: farbe(nm) }); setze($(s, "#m"), { d: `M${170 - l / 2} 124V138M${170 - l / 2} 131H${170 + l / 2}M${170 + l / 2} 124V138` }); mal(zeit);
              z.innerHTML = `${w < 2 ? "Rot: <b>lange Wellen</b>." : w < 7 ? "Dazwischen: <b>mittlere Wellen</b>." : w < 10 ? "Blau: <b>kurze Wellen</b>." : "Violett: die <b>kürzesten</b>, die wir sehen."} Auf einen Millimeter passen rund ${(Math.round(1e4 / nm) / 10).toFixed(1)}00.`;
            });
            zeile(el, "Stark vergrößert.");
          },
        },
      ],
      merk: "Weißes Licht ist eine Mischung aus allen Farben, wie ein Chor aus vielen Stimmen. Fehlt ein Teil davon, siehst du Farbe. Rot hat lange Wellen, Blau kurze.",
      frage: { f: "Du schaust durch ein rotes Glas auf eine weiße Wand. Die Wand wirkt rot. Was macht das Glas?", a: ["Es malt das weiße Licht einfach rot an", "Es lässt fast nur das Rot durch", "Es macht aus Blau rotes Licht"], r: 1, w: "Das Rot war im weißen Licht schon drin. Das Glas hält die anderen Farben zurück, und Rot bleibt übrig." },
    },
    {
      titel: "Warum ist der Himmel blau?",
      schritte: [
        {
          h: "Ohne Luft ist der Himmel schwarz",
          t: ["Auf Fotos vom Mond scheint die Sonne, und trotzdem ist der Himmel schwarz. Der Grund: Licht siehst du nur, wenn es in dein Auge kommt. Fliegt es an dir vorbei, merkst du nichts davon.",
            "Schaust du am Mond neben die Sonne, kommt von dort kein Licht. Also ist es dort schwarz. Auf der Erde leuchtet der ganze Himmel. Was haben wir, was der Mond nicht hat? Luft."],
          g(el) {
            const s = bild(el, 340, 200, "Ein Mensch schaut neben die Sonne in den Himmel", `<g class="zu"></g><rect id="h" width="340" height="200" rx="8"/><circle cx="58" cy="44" r="20" fill="#FFF3B8"/><g id="e">${wolke(150, 62, 0.8)}<path d="M0 160Q90 146 180 158T340 154V200H0Z" fill="#3E8A4B"/><path d="M60 166V136" stroke="#5A3B28" stroke-width="7"/><circle cx="60" cy="126" r="19" fill="#2F6B3C"/></g><g id="m"><path d="M0 158Q80 146 170 158T340 152V200H0Z" fill="#9A9DA8"/><ellipse cx="70" cy="178" rx="26" ry="7" fill="#72757F"/><ellipse cx="292" cy="172" rx="18" ry="5" fill="#72757F"/></g>
              <path d="M228 140L322 42" stroke="#fff" stroke-width="3" stroke-dasharray="6 7"/>${mensch(218, 168)}${T(332, 30, "Dein Blick", "klein ende aufnacht")}`);
            const z = zeile(el);
            wahl(el, ["Am Mond", "Auf der Erde"], (i) => { setze($(s, "#h"), { fill: i ? "#3F8CF0" : NACHT }); setze($(s, "#e"), { opacity: i }); setze($(s, "#m"), { opacity: 1 - i }); z.innerHTML = i ? "Mit Luft kommt von <b>überall</b> Licht, auch von dort, wo keine Sonne steht." : "Ohne Luft kommt neben der Sonne <b>nichts</b> in dein Auge."; });
          },
        },
        {
          h: "Luft lenkt Licht zu dir um",
          t: ["Luft fühlt sich an wie nichts, besteht aber aus winzigen Teilchen. Trifft Licht auf so ein Teilchen, wird ein wenig davon umgelenkt: hinauf, hinunter, nach links, nach rechts. Dieses Umlenken in alle Richtungen heißt <b>Streuung</b>.",
            "Jetzt verstehst du, warum der Himmel leuchtet. Das Licht wäre eigentlich an dir vorbeigeflogen. Ein Luftteilchen hat es zu dir umgelenkt. Und Teilchen gibt es überall, wohin du auch schaust."],
          g(el) {
            const r = wuerfel(41), teil = Array.from({ length: 22 }, (_, i) => [36 + (i % 6) * 54 + r() * 30, 22 + Math.floor(i / 6) * 32 + r() * 20, r() * 180]);
            const s = bild(el, 340, 200, "Ein Lichtstrahl von der Sonne wird von einem Luftteilchen zum Auge umgelenkt", `<g class="zu"></g><rect width="340" height="200" rx="8" fill="${NACHT}"/><path d="M0 176Q170 164 340 176V200H0Z" fill="#3E8A4B"/><g opacity=".4">${teil.map(([x, y, w]) => luftteil(x, y, w)).join("")}</g><g id="l"></g><circle cx="6" cy="10" r="30" fill="#FFF3B8"/>${mensch(170, 186)}`);
            const z = zeile(el);
            regler(el, { name: "Blickrichtung", min: 30, max: 150, schritt: 5, wert: 60, text: (w) => (w < 75 ? "links" : w > 105 ? "rechts" : "nach oben") }, (w) => {
              const a = (w * Math.PI) / 180, x = 170 - 128 * Math.cos(a), y = 165 - 126 * Math.sin(a), b = Math.atan2(y - 10, x - 6);
              $(s, "#l").innerHTML = `${strahl(6, 10, x, y, "#fff", 4)}${strahl(x, y, x + 400 * Math.cos(b), y + 400 * Math.sin(b), "#fff", 2, 'opacity=".35"')}${[1, 2, 3, 4, 5].map((i) => strahl(x, y, x + 24 * Math.cos(b + i * 1.05), y + 24 * Math.sin(b + i * 1.05), "#fff", 2, 'opacity=".6"')).join("")}${strahl(x, y, 170, 165, "#fff", 4)}${luftteil(x, y, 30, 2)}`;
              z.innerHTML = `Du schaust ${w < 75 ? "nach links" : w > 105 ? "nach rechts" : "nach oben"}: Auch dort lenkt ein Teilchen <b>Licht in dein Auge</b>.`;
            });
            zeile(el, "Teilchen riesig vergrößert. Welche Farbe das Licht hat, klärt der nächste Schritt.");
          },
        },
        {
          h: "Kurze Wellen prallen eher ab",
          t: ["Denk an einen Pfahl im See. Eine lange Welle läuft an ihm vorbei, als wäre er nicht da. Kurze, kräuselige Wellen prallen ab, und rund um den Pfahl laufen kleine Ringe weg.",
            "Beim Licht ist der Pfahl ein Luftteilchen. Du weißt schon: Rot hat lange Wellen, Blau hat kurze. Also zieht Rot meist ungestört weiter. Blau wird viel öfter zur Seite geworfen, in alle Richtungen."],
          g(el) {
            const s = bild(el, 340, 184, "Ein Pfahl im See von oben, Wellen laufen von links auf ihn zu", `<g class="zu"></g><rect width="340" height="184" class="fb"/><g id="w"></g><g id="r"></g><circle cx="128" cy="92" r="11" class="fc rand"/>${T(128, 126, "Pfahl", "klein mitte fett hof")}`);
            const z = zeile(el); let l = 80, zeit = 0;
            const mal = (t) => { const v = (t * 26) % l, st = (18 / l) ** 1.3; $(s, "#w").innerHTML = Array.from({ length: Math.ceil(340 / l) + 1 }, (_, i) => `<path class="lp" style="stroke-width:${(1.4 + l / 18).toFixed(1)}" opacity=".6" d="M${(i * l + v - 6).toFixed(1)} -4V190"/>`).join("");
              $(s, "#r").innerHTML = Array.from({ length: Math.ceil(150 / l) + 1 }, (_, i) => { const q = 12 + i * l + v; return q > 165 ? "" : `<circle class="lp dick" cx="128" cy="92" r="${q.toFixed(1)}" opacity="${(st * (1 - q / 170)).toFixed(2)}"/>`; }).join(""); };
            lauf(el, (t) => { zeit = t; mal(t); });
            regler(el, { name: "Wellen", min: 0, max: 10, wert: 1, text: (w) => (w < 4 ? "lang, wie Rot" : w < 8 ? "mittel" : "kurz, wie Blau") }, (w) => { l = 88 - 7 * w; mal(zeit); z.innerHTML = w < 4 ? "Lange Wellen laufen am Pfahl <b>einfach vorbei</b>." : w < 8 ? "Rund um den Pfahl entstehen die <b>ersten Ringe</b>." : "Kurze Wellen prallen ab: <b>Ringe in alle Richtungen</b>."; });
            zeile(el, "Luftteilchen sind noch viel kleiner als jede Lichtwelle. Trotzdem gilt auch dort: je kürzer die Welle, desto eher.");
          },
        },
        {
          h: "Blau wird viermal so oft umgelenkt",
          t: ["Zählen wir nach. Schick 20 rote Lichtstrahlen durch die Luft und danach 20 blaue. Von den roten biegen nur ein paar ab. Von den blauen sind es rund viermal so viele.",
            "Rot kommt also meist auf geradem Weg von der Sonne zu dir. Viele blaue Strahlen fliegen dagegen kreuz und quer durch die Luft. Genau sie sind es, die dich von überall her treffen."],
          g(el) {
            const r = wuerfel(29), rang = Array.from({ length: 20 }, (_, i) => (i * 7 + 3) % 20), teil = rang.map((_, i) => [70 + r() * 190, 14 + i * 9.6, r() * 180, (r() * 1.3 + 0.35) * (r() > 0.5 ? 1 : -1) + (r() > 0.6 ? Math.PI : 0)]);
            const s = bild(el, 340, 210, "Zwanzig Lichtstrahlen treffen auf Luftteilchen", `<g class="zu"></g><rect width="340" height="210" rx="8" fill="${NACHT}"/><g id="l"></g>${teil.map(([x, y, w]) => luftteil(x, y, w)).join("")}`);
            const z = zeile(el), d = [["roten", ROT, 3], ["grünen", GRUEN, 7], ["blauen", BLAU, 13]];
            wahl(el, ["Rot", "Grün", "Blau"], (i) => {
              const [name, f, n] = d[i];
              $(s, "#l").innerHTML = teil.map(([x, y, , a], k) => (rang[k] < n ? strahl(0, y, x, y, f) + strahl(x, y, x + 400 * Math.cos(a), y + 400 * Math.sin(a), f) : strahl(0, y, 340, y, f))).join("");
              z.innerHTML = `<b>${n} von 20</b> ${name} Strahlen werden umgelenkt.${i === 2 ? " Sie fliegen kreuz und quer." : i ? "" : " Die meisten gehen gerade durch."}`;
            });
            zeile(el, "Beispielzahlen, das Verhältnis stimmt. Violett wird noch öfter umgelenkt. Davon kommt aber weniger von der Sonne, und unser Auge sieht es schlechter.");
          },
        },
        {
          h: "Darum leuchtet der ganze Himmel blau",
          t: ["Jetzt passt alles zusammen. Weißes Licht kommt von der Sonne. Die Luft lenkt vor allem das Blau um, und es erreicht dich aus jeder Richtung. Deshalb ist der ganze Himmel blau und nicht nur ein Fleck.",
            "Mach die Probe und steig hinauf. Je höher du bist, desto weniger Luft liegt noch über dir. Das Blau wird immer dunkler. Ganz oben im All ist der Himmel schwarz, wie am Mond."],
          g(el) {
            const H = [0, 1, 2, 4, 6, 9, 12, 18, 25, 40, 60, 100];
            const s = bild(el, 340, 206, "Blick aus einem runden Fenster beim Aufsteigen, der Himmel wird dunkler", `<defs><clipPath id="himmel-fenster"><circle cx="228" cy="103" r="90"/></clipPath></defs><g clip-path="url(#himmel-fenster)"><rect id="h" x="130" y="0" width="200" height="206"/><circle cx="268" cy="52" r="13" fill="#FFF8D8"/><path id="e" fill="#3E8A4B"/><g id="w">${wolke(190, 152, 0.55)}${wolke(262, 160, 0.42)}</g></g><circle cx="228" cy="103" r="92" fill="none" stroke="${LUFT}" stroke-width="12"/><circle cx="228" cy="103" r="98" fill="none" class="rand"/><circle cx="228" cy="103" r="86" fill="none" class="rand"/>
              <path class="lt dick" d="M40 14V190M26 190H54M30 14H50"/>${T(64, 24, "All", "klein")}${T(60, 194, "Boden", "klein")}<g id="d"><path d="M-9 12L-17 24V10L-9 2ZM9 12L17 24V10L9 2Z" class="fc rand"/><path d="M-9 18V-4Q-8 -18 0 -25Q8 -18 9 -4V18Z" class="fa rand"/><circle cy="-4" r="4.500" class="fp rand"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Höhe", min: 0, max: 11, wert: 0, text: (i) => `${H[i]} km` }, (i) => {
              const a = Math.exp(-H[i] / 7.6), t = a ** 0.42;
              setze($(s, "#h"), { fill: mix([8, 10, 24], [70, 148, 244], t) }); setze($(s, "#d"), { transform: `translate(40 ${168 - i * 12.6})` });
              const y = 140 + i * 2.2, q = 4 + i * 2.2; setze($(s, "#e"), { d: `M120 ${y + q}Q228 ${y - q} 336 ${y + q}V210H120Z` }); setze($(s, "#w"), { transform: `translate(0 ${i < 3 ? -96 + i * 30 : 10})`, opacity: i > 8 ? 0 : 1 });
              z.innerHTML = i === 0 ? "Am Boden: Die <b>ganze Luft</b> ist über dir, der Himmel leuchtet." : H[i] > 50 ? "Praktisch keine Luft mehr über dir: Der Himmel ist <b>schwarz</b>." : `Über dir ${a < 0.015 ? "ist nicht einmal mehr 1 Prozent" : `sind noch rund ${a > 0.1 ? Math.round(a * 20) * 5 : Math.round(a * 100)} Prozent`} der Luft. Der Himmel wird <b>dunkler</b>.`;
            });
            zeile(el, "Eigene Rechnung, Farben schematisch.");
          },
        },
      ],
      merk: "Luftteilchen lenken blaues Licht viel öfter um als rotes, weil es kürzere Wellen hat. Darum kommt Blau aus allen Richtungen zu dir.",
      frage: { f: "Auf einem fernen Planeten lenkt die Luft nur rotes Licht um, alles andere geht gerade durch. Welche Farbe hat dort der Himmel?", a: ["Blau, weil das Rot verschwindet", "Weiß, weil Sonnenlicht weiß ist", "Rot, weil es von überall kommt"], r: 2, w: "Am Himmel siehst du immer das Licht, das die Luft zu dir umlenkt. Bei uns ist das vor allem Blau, dort wäre es Rot." },
    },
    {
      titel: "Warum wird er abends rot?",
      schritte: [
        {
          h: "Wer oft abbiegt, kommt nicht an",
          t: ["In Teil 2 ging es um das Licht, das abbiegt: Die Luft lenkt Blau viel öfter um als Rot. Jetzt schauen wir auf das Licht, das geradeaus weitergeht.",
            "Stell dir eine Gruppe vor, die über einen Markt geht. Die Blauen sind neugierig und biegen fast bei jedem Stand ab. Die Roten gehen stur weiter. Je länger der Markt, desto weniger Blaue kommen am Ende an."],
          g(el) {
            const wer = [1, 1, 1, 1, 1, 0, 1, 2], ort = (k) => [44 + Math.floor(k / 2) * 52, k % 2];
            const stand = (x, u) => `<g transform="translate(${x} ${u ? 150 : 16})"><rect x="-17" y="14" width="34" height="18" class="fp rand"/><path class="fc rand" d="M-21 14L-16 0H16L21 14Z"/></g>`;
            const s = bild(el, 340, 190, "Ein Markt von oben gesehen mit Ständen, rechts kommen die Leute an", `<rect x="4" y="52" width="250" height="92" class="fd"/><rect x="250" y="26" width="86" height="138" rx="8" class="fd rand"/><g id="s"></g><g id="p"></g>${T(293, 182, "angekommen", "klein mitte")}<path class="lt dick" d="M10 98H30M22 91L30 98L22 105"/>`);
            const z = zeile(el);
            regler(el, { name: "Stände am Weg", min: 0, max: 8, wert: 2, text: (n) => n }, (n) => {
              const weg = [0, 0]; let p = "";
              $(s, "#s").innerHTML = Array.from({ length: n }, (_, k) => { const [x, u] = ort(k); if (wer[k] < 2) { weg[wer[k]]++; p += mensch(x, u ? 142 : 80, wer[k] ? BLAU : ROT); } return stand(x, u); }).join("");
              const da = [...Array.from({ length: 6 }, (_, i) => [1, i >= weg[1]]), ...Array.from({ length: 6 }, (_, i) => [0, i >= weg[0]])];
              $(s, "#p").innerHTML = p + da.map(([b, ok], i) => (ok ? mensch(264 + (i % 4) * 19.5, 64 + Math.floor(i / 4) * 42, b ? BLAU : ROT) : "")).join("");
              z.innerHTML = n === 0 ? "Kein Stand, <b>alle kommen an</b>: 6 Blaue und 6 Rote." : `Am Ende sind noch <b>${6 - weg[1]} ${weg[1] === 5 ? "Blauer" : "Blaue"}</b> und <b>${6 - weg[0]} Rote</b> da.`;
            });
          },
        },
        {
          h: "Am Abend ist der Weg viel länger",
          t: ["Die Luft ist nur eine dünne Hülle rund um die Erde. Steht die Sonne hoch, fällt ihr Licht steil herunter und ist schnell durch. Das ist der kurze Markt.",
            "Am Abend kommt das Licht flach daher und muss der Länge nach durch die Hülle. Kurz vor dem Untergehen ist der Weg durch die Luft rund 40-mal so lang wie von genau oben. Das ist der lange Markt."],
          g(el) {
            const px = 236, py = 168, R = 420, D = 40, lang = (r, d, n) => Math.sqrt((r * n) ** 2 + 2 * r * d + d * d) - r * n;
            const s = bild(el, 340, 200, "Das Sonnenlicht geht durch die Lufthülle zum Menschen am Boden", `<g class="zu"></g><rect width="340" height="200" rx="8" fill="${NACHT}"/><circle cx="${px}" cy="${py + R}" r="${R + D}" fill="#3F8CF0" fill-opacity=".45"/><path id="a" stroke="#fff" stroke-width="4" opacity=".45"/><path id="w" stroke="#FFE27A" stroke-width="7" stroke-linecap="round"/><circle cx="${px}" cy="${py + R}" r="${R}" fill="#3E8A4B" stroke="${NACHT}" stroke-width="2"/><circle id="o" r="17" fill="#FFF3B8"/>${mensch(px, py + 2)}${T(330, 152, "Luft", "klein ende aufnacht")}`);
            const z = zeile(el);
            regler(el, { name: "Sonne", min: 0, max: 90, schritt: 2, wert: 0, text: (w) => (w < 20 ? "hoch oben" : w < 60 ? "Nachmittag" : w < 84 ? "später Nachmittag" : "am Untergehen") }, (w) => {
              const v = ((90 - w) * Math.PI) / 180, c = Math.cos(v), n = Math.sin(v), ay = py - 20, weg = lang(R, D, n) * 0.98 - 12 * n, X = lang(6371, 8, n) / 8, ex = px - weg * c, ey = ay - weg * n, L = 126 + 84 * c;
              setze($(s, "#a"), { d: `M${px - L * c} ${ay - L * n}L${ex} ${ey}` }); setze($(s, "#w"), { d: `M${ex} ${ey}L${px} ${ay + 0.01}` }); setze($(s, "#o"), { cx: px - L * c, cy: ay - L * n });
              z.innerHTML = X < 1.3 ? "Steil herunter: Der gelbe Weg durch die Luft ist <b>kurz</b>." : `Flacher: Der Weg durch die Luft ist rund <b>${X > 15 ? Math.round(X / 5) * 5 : zahl(X, X < 5 ? 1 : 0)}-mal</b> so lang wie von genau oben.`;
            });
            zeile(el, "Die Luft ist viel zu dick gezeichnet. Der echte Unterschied ist noch größer als im Bild.");
          },
        },
        {
          h: "Zuerst geht das Blau, dann das Grün",
          t: ["Auf dem langen Weg biegt fast das ganze Blau ab. Auch vom Grün bleibt nur wenig. Rot hält am längsten durch. Bei dir kommen vor allem Gelb, Orange und Rot an.",
            "Erinnerst du dich an die drei Lampen aus Teil 1? Ohne Blau wird Weiß zu Gelb. Fehlt auch noch viel Grün, wird daraus Orange und Rot. Genau das macht die Luft mit dem Licht der Sonne."],
          g(el) {
            const Y = [44, 92, 140], F = [BLAU, GRUEN, ROT], x0 = 14, x1 = 236;
            const s = bild(el, 340, 184, "Ein blauer, ein grüner und ein roter Strahl werden unterwegs dünner, rechts die Sonne", `<rect width="340" height="184" rx="8" fill="${NACHT}"/><rect x="${x0}" y="14" width="${x1 - x0}" height="156" rx="6" fill="#3F8CF0" opacity=".16"/>${Y.map((_, i) => `<path id="b${i}" fill="${F[i]}"/>`).join("")}<circle id="o" cx="288" cy="92" r="35"/>${T(288, 148, "So siehst du", "klein mitte aufnacht")}${T(288, 164, "die Sonne", "klein mitte aufnacht")}`);
            const z = zeile(el);
            regler(el, { name: "Weg durch die Luft", min: 1, max: 40, wert: 1, text: (w) => (w === 1 ? "kurz" : `${w}-mal so lang`) }, (x) => {
              Y.forEach((y, i) => { const q = Array.from({ length: 25 }, (_, k) => [x0 + ((x1 - x0) * k) / 24, 19 * rest(2 - i, (x * k) / 24)]); setze($(s, `#b${i}`), { d: `M${q.map(([a, h]) => `${a.toFixed(1)} ${(y - h).toFixed(2)}`).join("L")}L${q.reverse().map(([a, h]) => `${a.toFixed(1)} ${(y + h).toFixed(2)}`).join("L")}Z` }); });
              setze($(s, "#o"), { fill: sonnenfarbe(x) });
              const p = (i) => Math.round(rest(i, x) * 100); z.innerHTML = x < 3 ? "Kurzer Weg: <b>Alle Farben</b> kommen an, die Sonne ist fast weiß." : x < 14 ? "Das <b>Blau</b> wird dünn, die Sonne wird <b>gelb</b>." : `Vom Blau kommen nur mehr <b>${p(2) ? `${p(2)} Prozent` : "Spuren"}</b> an, vom Rot noch <b>${p(0)} Prozent</b>.`;
            });
            zeile(el, "Eigene Rechnung für ganz saubere Luft. Mit Dunst und Staub wird es noch röter.");
          },
        },
        {
          h: "Darum glühen auch die Wolken",
          t: ["Oft wird ja nicht nur die Sonne rot, sondern der halbe Himmel. Auch das ist jetzt leicht zu verstehen. Wolken haben keine eigene Farbe. Sie werfen einfach zurück, was sie bekommen.",
            "Zu Mittag bekommen sie weißes Licht, also sind sie weiß. Am Abend ist dem Licht das Blau schon verloren gegangen, bevor es bei ihnen ankommt. Sie bekommen Orange und Rot, also leuchten sie orange und rot."],
          g(el) {
            const s = bild(el, 340, 204, "Landschaft mit Wolken, die Sonne geht unter", `<g class="zu"></g><defs><linearGradient id="himmel-abend" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset=".85"/></linearGradient></defs><rect width="340" height="204" rx="8" fill="url(#himmel-abend)"/><circle id="o" cx="92" r="20"/>${wolke(226, 58, 1.35, "w0")}${wolke(66, 104, 0.8, "w1")}${wolke(300, 118, 0.75, "w2")}<path id="e" d="M0 170L40 150L84 166L140 138L196 168L250 146L340 172V204H0Z"/>${mensch(262, 190)}`);
            const z = zeile(el);
            regler(el, { name: "Sonne", min: 0, max: 20, wert: 2, text: (w) => (w < 7 ? "hoch" : w < 14 ? "tief" : "am Untergehen") }, (w) => {
              const t = grenze((w - 6) / 14, 0, 1), X = 1.2 + 36 * t ** 1.6, c = $$(s, "#himmel-abend stop");
              setze(c[0], { "stop-color": mix([63, 140, 240], [66, 88, 150], t) }); setze(c[1], { "stop-color": mix([160, 208, 252], [255, 150, 84], t) });
              setze($(s, "#o"), { cy: 26 + w * 6.3, fill: sonnenfarbe(X) }); [0, 1, 2].forEach((i) => setze($(s, `#w${i}`), { fill: mix([255, 255, 255], [[255, 150, 104], [255, 128, 84], [250, 138, 104]][i], t) })); setze($(s, "#e"), { fill: mix([62, 138, 75], [34, 52, 58], t) });
              z.innerHTML = t < 0.1 ? "Weißes Licht, <b>weiße Wolken</b>." : t < 0.6 ? "Das Licht wird gelblich, die Wolken <b>auch</b>." : "Die Wolken bekommen nur mehr Orange und Rot und <b>glühen</b>.";
            });
            zeile(el, "Farben schematisch.");
          },
        },
        {
          h: "Das Blau ist nicht weg",
          t: ["Wo ist das Blau hingekommen? Es ist unterwegs abgebogen, ein paar hundert Kilometer von dir entfernt in Richtung Sonne. Dort steht sie noch ein Stück höher, und der Himmel über den Leuten ist blau.",
            "Dein Abendrot und ihr Himmelblau kommen also aus demselben Sonnenlicht. Sie sehen das, was abgebogen ist. Du siehst das, was am Ende des langen Marktes noch übrig ist."],
          g(el) {
            const cx = 250, cy = 318, R = 200, D = 42, a = (28 * Math.PI) / 180, bx = cx - R * Math.sin(a), by = cy - R * Math.cos(a), y = cy - R - 16;
            const s = bild(el, 340, 214, "Flaches Sonnenlicht streift durch die Lufthülle, ein Mensch steht weiter in Richtung Sonne, du am Ende", `<g class="zu"></g><defs><linearGradient id="himmel-rest" gradientUnits="userSpaceOnUse" x1="104" y1="0" x2="${cx}" y2="0"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#FFE27A"/><stop offset="1" stop-color="#FF6A30"/></linearGradient></defs><rect width="340" height="214" rx="8" fill="${NACHT}"/><circle cx="${cx}" cy="${cy}" r="${R + D}" fill="#3F8CF0" fill-opacity=".38"/>
              <path d="M30 ${y}H112" stroke="#fff" stroke-width="7"/><path d="M110 ${y}H${cx - 8}V${y + 0.01}" stroke="url(#himmel-rest)" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="14" cy="${y}" r="24" fill="#FFF3B8"/><g id="s"></g><circle cx="${cx}" cy="${cy}" r="${R}" fill="#3E8A4B" stroke="${NACHT}" stroke-width="2"/>${mensch(cx, cy - R + 1)}${mensch(bx, by + 1, LUFT, -28)}
              <rect id="h" x="196" y="140" width="130" height="62" rx="6" stroke="#fff" stroke-width="2.500"/><path d="M197 190Q230 180 262 188T325 186V196Q325 201 320 201H202Q197 201 197 196Z" fill="#22304A"/><circle id="o" r="9"/><circle id="k" fill="none" stroke="#fff" stroke-width="2.500" r="19"/>${T(cx + 14, cy - R - 20, "Du", "fett aufnacht")}`);
            const z = zeile(el);
            $(s, "#s").innerHTML = [[132, 1], [146, -1], [158, 1], [172, 1], [186, -1], [200, 1]].map(([x, u], i) => strahl(x, y, x + (i % 2 ? 7 : -8), y + u * (u > 0 ? 19 : 24), BLAU, 3.2)).join("");
            wahl(el, ["Dein Himmel", "Dort drüben"], (i) => {
              setze($(s, "#h"), { fill: i ? "#4C97EE" : "#FF9A5C" }); setze($(s, "#o"), { cx: i ? 216 : 230, cy: i ? 157 : 180, fill: i ? "#FFF8D8" : "#FF5A28" }); setze($(s, "#k"), i ? { cx: bx - 6, cy: by - 13 } : { cx: cx, cy: cy - R - 14 });
              z.innerHTML = i ? "Hier biegt das <b>Blau</b> ab. Der Himmel über diesen Leuten ist blau." : "Bei dir kommt nur an, was <b>übrig</b> ist: Orange und Rot.";
            });
            zeile(el, "Stark übertrieben gezeichnet.");
          },
        },
      ],
      paare: [["Streuung", "Luft lenkt Licht in alle Richtungen um"], ["Blaues Licht", "hat kurze Wellen und biegt oft ab"], ["Rotes Licht", "hat lange Wellen und kommt am weitesten"], ["Abendsonne", "ihr Licht muss durch besonders viel Luft"]],
      merk: "Am Abend muss das Sonnenlicht viel weiter durch die Luft. Unterwegs biegt das Blau ab. Übrig bleiben Orange und Rot, und die färben Sonne und Wolken.",
      frage: { f: "Angenommen, unsere Luft wäre zehnmal so dick. Wie sähe die Sonne dann zu Mittag aus?", a: ["Gelb bis orange", "Bläulich", "Weiß, genau wie heute"], r: 0, w: "Auch zu Mittag müsste ihr Licht dann weit durch die Luft. Das meiste Blau wäre abgebogen, so wie heute am Abend." },
    },
  ],
  quellen: [
    ["Spektrum: Warum ist der Himmel blau?", "https://www.spektrum.de/frage/warum-ist-der-himmel-blau/1223163"],
    ["University of California, Riverside: Why is the sky blue?", "https://math.ucr.edu/home/baez/physics/General/BlueSky/blue_sky.html"],
    ["H. Joachim Schlichting: Rote Sonne, blaue Berge (PDF)", "https://www.uni-muenster.de/imperia/md/content/fachbereich_physik/didaktik_physik/publikationen/rote_sonne_phiuz6_2005.pdf"],
    ["Wikipedia (englisch): Luftweg am Horizont, rund 38- bis 40-mal", "https://en.wikipedia.org/wiki/Air_mass_(astronomy)"],
    ["New Mexico State University: Rayleigh Scattering, Optical Depth", "https://atmos.nmsu.edu/education_and_outreach/encyclopedia/rayleigh_optical.htm"],
    ["Wellen pro Millimeter, Streuverhältnis (650/450)⁴ ≈ 4,4, Restlicht und Luft über dir: eigene Rechnung", ""],
  ],
};
