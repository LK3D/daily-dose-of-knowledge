import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, wuerfel, T } from "../grafik.js";

export const karte = {
  id: "ki", kat: "technik", titel: "Wie lernt eine künstliche Intelligenz?", kurz: "KI",
  deckel: `<rect x="80" y="156" width="40" height="22" class="fd rand"/><rect x="22" y="106" width="20" height="34" rx="6" class="fc rand"/><rect x="158" y="106" width="20" height="34" rx="6" class="fc rand"/><rect x="36" y="76" width="128" height="88" rx="20" class="fb rand"/><circle cx="74" cy="114" r="15" class="fp rand"/><circle cx="126" cy="114" r="15" class="fp rand"/><circle cx="77" cy="116" r="6" class="fl"/><circle cx="129" cy="116" r="6" class="fl"/><path class="lt fett" d="M78 144Q100 156 122 144"/><path class="fl" d="M58 58V80Q100 96 142 80V58Z"/><path class="fa rand" d="M100 18L184 50L100 82L16 50Z"/><path class="lt fett" d="M100 50L166 62V96"/><circle cx="166" cy="100" r="8" class="fc rand voll"/>`,
};

/* ---- Teil 1: Früchte, Regal und Drehknopf ---- */
const apfel = (biss = 0) => `<path class="lt dick" d="M0 -9Q0 -17 4 -21"/><path class="fa rand" d="${biss ? "M0 -10C-6 -15 -18 -13 -17 1C-16 13 -7 18 0 15C7 18 13 15 15 10Q6 9 7 2Q3 -4 10 -7Q8 -10 11 -12Q5 -13 0 -10Z" : "M0 -10C-6 -15 -18 -13 -17 1C-16 13 -7 18 0 15C7 18 16 13 17 1C18 -13 6 -15 0 -10Z"}"/>`;
const birne = `<path class="lt dick" d="M0 -21Q1 -28 5 -31"/><path class="fc rand" d="M0 -23C-9 -23 -7 -11 -11 -4C-18 4 -16 18 0 18C16 18 18 4 11 -4C7 -11 9 -23 0 -23Z"/>`;
const banane = `<path class="fc rand" d="M-8 -30Q-22 2 4 26Q11 29 13 22Q-4 2 1 -29Q-3 -34 -8 -30Z"/>`;
const ball = `<circle r="17" class="fb rand"/><path class="lt" d="M-17 0Q0 -10 17 0M0 -17Q-9 0 0 17"/>`;
const knauf = (x, y, r = 24) => `<g transform="translate(${x} ${y})"><circle r="${r}" class="fd rand"/><g id="kn"><path class="lt fett" d="M0 ${-r * 0.35}V${-r + 4}"/></g></g>`;
const dreh = (s, w) => setze($(s, "#kn"), { transform: `rotate(${w})` }); // w in Grad
// Stelle im Regal von rund (0) bis länglich (100), dazu ob es eine Birne ist
const OBST = [[6, 0], [20, 0], [34, 0], [46, 0], [58, 1], [70, 1], [82, 1], [95, 1]];
const rx = (p) => 30 + p * 2.8;
const regal = (el, titel) => bild(el, 340, 190, titel, `<rect id="ra" x="6" y="18" height="86" class="fa zart"/><rect id="rb" y="18" height="86" class="fc zart"/><path class="lt dick" d="M6 104H334"/>
  ${OBST.map(([p, b]) => `<g class="o" transform="translate(${rx(p)} ${b ? 82 : 87})"><g transform="scale(.95 ${(b ? 0.72 + p * 0.0045 : 0.84 + p * 0.005).toFixed(2)})">${b ? birne : apfel()}</g></g>`).join("")}<g id="x"></g><path id="g" class="lt fett"/>
  ${T(8, 134, "rund", "klein")}${T(332, 134, "länglich", "klein ende")}<text id="ta" y="12" class="klein mitte"></text><text id="tb" y="12" class="klein mitte"></text>${knauf(170, 160)}`);
const stelle = (s, g) => { const x = rx(g); setze($(s, "#ra"), { width: x - 6 }); setze($(s, "#rb"), { x, width: 334 - x }); setze($(s, "#g"), { d: `M${x} 16V110` }); [["#ta", (x + 6) / 2, x - 6, "sagt Apfel"], ["#tb", (x + 334) / 2, 334 - x, "sagt Birne"]].forEach(([q, m, b, t]) => { setze($(s, q), { x: m }); $(s, q).textContent = b > 74 ? t : ""; }); dreh(s, -130 + g * 2.6); };
const kreuz = (x, y, g = 7) => `<path class="la fett" d="M${x - g} ${y - g}L${x + g} ${y + g}M${x + g} ${y - g}L${x - g} ${y + g}"/>`;

/* ---- Teil 2: Helfer, die rufen oder still sind ---- */
const ZEICHEN = { auf: "M-8 8L8 -8", ab: "M-8 -8L8 8", quer: "M-9 0H9", hoch: "M0 -9V9", dreieck: "M-10 7H10L0 -9Z", viereck: "M-9 -8H9V8H-9Z", haus: "M-9 9V-1L0 -10L9 -1V9ZM-9 -1H9", zelt: "M-11 8H11L0 -10ZM0 -10V8", kiste: "M-10 -7H10V9H-10ZM-10 -1H10" };
const helfer = (x, y, was, kl = "h", g = 1) => `<g class="${kl}" transform="translate(${x} ${y}) scale(${g})"><path class="koerper fd rand" d="M-20 24V4Q-20 -10 0 -10T20 4V24Z"/><circle class="koerper fd rand" cy="-20" r="10"/><path class="zeichen lt dick" transform="translate(0 8)" d="${ZEICHEN[was]}"/><path class="ruf la dick" d="M15 -28Q20 -21 15 -14M21 -33Q29 -21 21 -9"/></g>`;
const ruft = (g, an) => { $$(g, ".koerper").forEach((k) => k.setAttribute("class", `koerper ${an ? "fc" : "fd"} rand`)); setze($(g, ".ruf"), { opacity: an ? 1 : 0 }); setze($(g, ".zeichen"), { style: an ? "stroke:var(--tc)" : "" }); };
const HAUS = ["....#....", "...#.#...", "..#...#..", ".#.....#.", "#########", ".#.....#.", ".#.....#.", ".#.....#.", ".#######."];

/* ---- Teil 3: ein winziges Sprachmodell, das nur zählt ---- */
const SAETZE = ["Die Katze trinkt Milch", "Die Katze trinkt Wasser", "Die Katze schläft", "Die Kuh trinkt Wasser", "Die Oma trinkt Kaffee", "Die Oma trinkt Wasser", "Die Oma liest Zeitung", "Die Kuh frisst Gras"];
const danach = (wort) => { const n = {}; SAETZE.forEach((x) => { const a = x.split(" "), i = a.indexOf(wort); if (i >= 0 && a[i + 1]) n[a[i + 1]] = (n[a[i + 1]] || 0) + 1; }); return Object.entries(n).sort((a, b) => b[1] - a[1]); };
const roboter = (x, y) => `<g transform="translate(${x} ${y})"><path class="lt dick" d="M0 -26V-36"/><circle cy="-39" r="5" class="fc rand voll"/><rect x="-28" y="-26" width="56" height="48" rx="12" class="fb rand"/><circle cx="-11" cy="-5" r="7" class="fp rand"/><circle cx="11" cy="-5" r="7" class="fp rand"/><circle cx="-10" cy="-4" r="3" class="fl"/><circle cx="12" cy="-4" r="3" class="fl"/><path class="lt dick" d="M-9 11Q0 16 9 11"/></g>`;

export default {
  einstieg: "Wie erkennt ein Computer einen Apfel, wenn ihm niemand erklärt, was ein Apfel ist? Er probiert herum und bessert sich aus. Ungefähr so wie du unter einer fremden Dusche.",
  schaetz: { f: "Das Sprachmodell GPT-3 kam 2020 heraus. Wie viele Milliarden Drehknöpfe wurden beim Lernen verstellt?", min: 0, max: 300, schritt: 5, r: 175, e: "Milliarden", w: "175 Milliarden. Es sind keine echten Knöpfe, sondern Zahlen im Computer. Was sie tun, siehst du in Teil 1 an einem einzigen Knopf." },
  teile: [
    {
      titel: "Wie lernt eine Maschine aus Beispielen?",
      schritte: [
        {
          h: "Regeln aufschreiben klappt nicht",
          t: ["Erklär jemandem, was ein Apfel ist, der noch nie einen gesehen hat. Rund? Das ist ein Ball auch. Rund mit Stiel? Das passt auch auf eine Kirsche. Und ein angebissener Apfel ist gar nicht mehr rund.",
            "Ein normales Programm braucht aber genau solche Regeln. Bei Äpfeln kommt man damit an kein Ende. Also dreht man es um: Man zeigt dem Computer viele Beispiele und lässt ihn selbst draufkommen."],
          g(el) {
            const s = bild(el, 340, 150, "Apfel, angebissener Apfel, Ball und Kirsche werden nach einer Regel geprüft", `${[0, 1, 2, 3].map((i) => `<rect class="k fp rand" x="${4 + i * 84}" y="6" width="80" height="84" rx="8"/>`).join("")}<g transform="translate(44 50) scale(1.5)">${apfel()}</g><g transform="translate(128 50) scale(1.5)">${apfel(1)}</g><g transform="translate(212 48) scale(1.5)">${ball}</g><g transform="translate(296 54)"><path class="lt dick" d="M0 -8Q2 -26 14 -32"/><circle r="10" class="fa rand"/></g><g id="u"></g>`);
            const z = zeile(el), S = [[1, 0, 1, 1], [1, 0, 0, 1], [1, 0, 0, 0]], echt = [1, 1, 0, 0];
            wahl(el, ["rund", "+ Stiel", "+ groß"], (i) => {
              $$(s, ".k").forEach((k, j) => setze(k, { class: `k ${S[i][j] ? "fd" : "fp"} rand` }));
              $(s, "#u").innerHTML = S[i].map((a, j) => T(44 + j * 84, 112, a ? "ein Apfel" : "kein Apfel", "klein mitte fett") + (a === echt[j] ? "" : kreuz(44 + j * 84, 134))).join("");
              z.innerHTML = ["Regel: <b>Was rund ist, ist ein Apfel.</b> Dreimal falsch.", "Regel: <b>Rund und mit Stiel.</b> Noch zweimal falsch.", "Regel: <b>Rund, mit Stiel und groß.</b> Der angebissene Apfel fällt noch immer durch."][i];
            });
            zeile(el, "Ein Kreuz heißt: Die Regel liegt daneben.");
          },
        },
        {
          h: "Am Anfang wird geraten",
          t: ["Wir bauen die einfachste Maschine, die lernen kann. Sie misst nur, wie länglich eine Frucht ist. Und sie hat einen <b>Drehknopf</b>. Er legt fest, ab wann sie Birne sagt.",
            "Wohin gehört der Knopf? Das weiß sie nicht. Es ist wie bei einer fremden Dusche: Du drehst den Hahn einfach einmal irgendwohin. Die Maschine rät also, und am Anfang liegt sie oft daneben."],
          g(el) {
            const s = regal(el, "Früchte von rund bis länglich, ein Drehknopf verschiebt die Grenze"), z = zeile(el);
            regler(el, { name: "Drehknopf", min: 0, max: 100, schritt: 2, wert: 14, text: () => "" }, (g) => {
              stelle(s, g); const f = OBST.filter(([p, b]) => (p > g) !== !!b);
              $(s, "#x").innerHTML = f.map(([p]) => kreuz(rx(p), 36, 6)).join("");
              z.innerHTML = f.length ? `<b>${f.length} von 8</b> Früchten sind falsch. Dreh weiter.` : "<b>Alles richtig.</b> Der Knopf steht gut.";
            });
            zeile(el, "Links vom Strich sagt die Maschine Apfel, rechts davon Birne. Ausgedachte Früchte.");
          },
        },
        {
          h: "Der Fehler sagt, wohin",
          t: ["Unter der Dusche hilft dir das Wasser. Ist es eiskalt, weißt du: Richtung warm. Der Fehler verrät dir also, wohin du drehen musst.",
            "Genauso lernt die Maschine. Sie bekommt eine Frucht, rät, und dann erfährt sie die richtige Antwort. Hat sie richtig geraten, bleibt der Knopf stehen. War es falsch, dreht sie ihn selbst ein Stück in die Richtung, die geholfen hätte."],
          g(el) {
            const s = regal(el, "Die Maschine bekommt Früchte und verstellt nach jedem Fehler den Knopf"), z = zeile(el), F = [5, 1, 6, 4, 3, 4, 2, 4]; let g = 90, k = -1, kn;
            const mal = () => {
              const neu = k < 0 || k === F.length;
              if (neu) { g = 90; k = -1; $(s, "#x").innerHTML = ""; $$(s, ".o").forEach((o) => setze(o, { opacity: 1 })); stelle(s, g); z.innerHTML = "Der Knopf steht irgendwo. Gib der Maschine eine Frucht."; }
              else {
                const [p, b] = OBST[F[k]], rat = p > g, ok = rat === !!b, alt = g; if (!ok) g += b ? -12 : 12;
                stelle(s, g); $$(s, ".o").forEach((o, i) => setze(o, { opacity: i === F[k] ? 1 : 0.25 }));
                $(s, "#x").innerHTML = (ok ? `<path class="lb fett" d="M${rx(p) - 8} 36l6 6 11 -13"/>` : kreuz(rx(p), 36, 6) + `<path class="lt dick punktiert" d="M${rx(alt)} 18V104"/>`);
                z.innerHTML = `Es ist ${b ? "eine Birne" : "ein Apfel"}, sie hat <b>${rat ? "Birne" : "Apfel"}</b> gesagt. ${ok ? "Richtig, der Knopf <b>bleibt</b>." : "Falsch, also <b>dreht sie</b> ein Stück."}${k === F.length - 1 ? " Jetzt stimmen alle acht." : ""}`;
              }
              if (kn) kn.textContent = k === F.length - 1 ? "Von vorne" : k < 0 ? "Erste Frucht" : "Nächste Frucht";
            };
            mal(); kn = knopf(el, "Erste Frucht", () => { k++; mal(); });
            zeile(el, "Gepunktet ist, wo der Strich vorher war.");
          },
        },
        {
          h: "Lieber oft und wenig drehen",
          t: ["Warum nur ein Stück? Auch das kennst du. Reißt du den Hahn ganz herum, ist das Wasser nicht mehr eiskalt, sondern brennheiß. Dann wieder zurück, und es ist wieder eiskalt.",
            "Mit kleinen Drehungen dauert es länger, aber du triffst die richtige Stelle. Deshalb braucht eine lernende Maschine so viele Beispiele. Jedes einzelne verbessert sie nur ein kleines bisschen."],
          g(el) {
            const s = bild(el, 340, 206, "Dusche mit Drehknopf, rechts die Versuche zwischen kalt und heiß", `<path class="lt sehrfett" d="M20 14H74V30"/><path class="fd rand" d="M50 46Q52 30 74 30T98 46Z"/><g id="w"></g>${knauf(74, 166, 28)}<rect x="226" y="24" width="28" height="176" class="fc zart"/>${T(160, 16, "kalt", "klein mitte")}${T(240, 16, "passt", "klein mitte")}${T(320, 16, "heiß", "klein mitte")}<path id="l" class="lt"/><g id="p"></g>`);
            const z = zeile(el); let art = 0, n = 0;
            const mal = () => {
              const f = art ? -0.92 : 0.55, e = Array.from({ length: n + 1 }, (_, i) => -(f ** i)), h = e[n], ok = Math.abs(h) < 0.16, k = ok ? "c" : h < 0 ? "b" : "a";
              $(s, "#w").innerHTML = [56, 68, 80, 92].map((x, i) => `<path class="l${k} fett" d="M${x} ${54 + (i % 2) * 8}v14m0 12v14m0 12v10"/>`).join("");
              dreh(s, h * 110); setze($(s, "#l"), { d: `M${e.map((v, i) => `${240 + v * 84} ${34 + i * 20}`).join("L")}` });
              $(s, "#p").innerHTML = e.map((v, i) => `<circle cx="${240 + v * 84}" cy="${34 + i * 20}" r="${i === n ? 8 : 5}" class="f${i === n ? k : "l"} rand voll"/>`).join("");
              z.innerHTML = n === 0 ? "Erster Versuch: <b>eiskalt</b>." : ok ? "Die Temperatur <b>passt</b>." : art ? `Zu weit gedreht: jetzt zu <b>${h < 0 ? "kalt" : "heiß"}</b>.` : "Noch ein wenig zu kalt, aber <b>besser als vorher</b>.";
            };
            wahl(el, ["Wenig drehen", "Viel drehen"], (i) => { art = i; mal(); });
            regler(el, { name: "Versuche", min: 0, max: 8, wert: 0 }, (v) => { n = v; mal(); });
            zeile(el, "Ausgedachtes Beispiel. Jeder Punkt ist ein Versuch, der neueste ist groß.");
          },
        },
        {
          h: "Geprüft wird mit Neuem",
          t: ["Dieses Üben mit Beispielen heißt <b>Training</b>. Danach kommt die Prüfung: Früchte, die nicht dabei waren. Steht der Knopf gut, klappt es auch bei ihnen. Was im Training nie vorkam, kennt die Maschine aber nicht.",
            "Programme, die so lernen, sind meistens gemeint, wenn heute von <b>künstlicher Intelligenz</b> die Rede ist, kurz KI. Große haben Milliarden Drehknöpfe. Das Prinzip bleibt: raten, Fehler sehen, ein Stück drehen."],
          g(el) {
            const neu = [["Eine neue Birne", `<g transform="scale(1.1)">${birne}</g>`, 1, 1], ["Ein neuer Apfel", `<g transform="scale(1 1.08)">${apfel()}</g>`, 0, 1], ["Eine Banane", banane, 1, 0], ["Ein Ball", ball, 0, 0]];
            const s = bild(el, 340, 214, "Vier neue Dinge und die Maschine, die Apfel oder Birne sagt", `${neu.map((n, i) => `<g class="n" aria-label="${n[0]}"><rect x="${4 + i * 84}" y="4" width="80" height="76" rx="8" class="fd rand"/><g transform="translate(${44 + i * 84} ${i === 2 || !i ? 44 : 42})">${n[1]}</g></g>`).join("")}<rect x="34" y="124" width="120" height="84" rx="12" class="fb rand"/><path class="fnacht" d="M62 124L68 132H120L126 124Z"/><g id="d"></g>${knauf(94, 172)}<path class="fp rand" d="M178 140H330V192H178V176L160 170L178 160Z"/><text id="t" x="254" y="172" class="mittel mitte fett"></text>`);
            const z = zeile(el); dreh(s, 5);
            const nimm = (i) => {
              $$(s, ".n").forEach((g, j) => { setze(g.firstElementChild, { class: `${i === j ? "fp" : "fd"} rand` }); setze(g.lastElementChild, { opacity: i === j ? 0.25 : 1 }); });
              $(s, "#d").innerHTML = `<g transform="translate(94 108) scale(.7)">${neu[i][1]}</g>`; $(s, "#t").textContent = neu[i][2] ? "Birne!" : "Apfel!";
              z.innerHTML = `<b>${neu[i][0]}</b>: ${["länglich, also Birne. Richtig.", "rund, also Apfel. Richtig.", "länglich, also Birne. Falsch, denn Bananen kennt sie nicht.", "rund, also Apfel. Falsch, denn Bälle kennt sie nicht."][i]}`;
            };
            tippbar(s, ".n", nimm); nimm(0); zeile(el, "Tipp die vier Dinge oben an.");
          },
        },
      ],
      merk: "Eine lernende Maschine rät, erfährt ihren Fehler und dreht ihre Knöpfe ein Stück in die bessere Richtung. Das macht sie mit sehr vielen Beispielen.",
      frage: { f: "Du zeigst der Maschine tausend Früchte, sagst ihr aber nie, ob sie richtig liegt. Was lernt sie?", a: ["Fast alles, sie hat ja genug gesehen", "Gar nichts, ihr Knopf bleibt stehen", "Nur die Äpfel, denn die sind leichter"], r: 1, w: "Gedreht wird nur nach einem Fehler. Wenn sie nie erfährt, dass sie falsch liegt, hat sie keinen Grund zu drehen. Die Menge allein hilft ihr nicht." },
    },
    {
      titel: "Was ist ein neuronales Netz?",
      schritte: [
        {
          h: "Ein Bild besteht aus Zahlen",
          t: ["In Teil 1 hat unsere Maschine nur eine einzige Sache gemessen. Jetzt soll der Computer ein ganzes Bild erkennen. Zoom ein Foto am Handy ganz nah heran: Du siehst lauter kleine Kästchen.",
            "Für jedes Kästchen speichert der Computer Zahlen, zum Beispiel wie hell es ist. Mehr hat er nicht. Nirgends steht, dass da ein Haus ist. Wie kommt man von Zahlen zu einem Haus?"],
          g(el) {
            const C = 20, X = 80, Y = 8, s = bild(el, 340, 198, "Ein Haus als Zeichnung, als Kästchen und als Zahlen", `<g id="b"></g>`), z = zeile(el);
            wahl(el, ["Bild", "Kästchen", "Zahlen"], (i) => {
              const alle = (f) => HAUS.map((r, y) => [...r].map((c, x) => f(X + x * C, Y + y * C, c === "#")).join("")).join("");
              $(s, "#b").innerHTML = i === 0 ? `<path class="lt sehrfett" d="M${X + 10} ${Y + 90}L${X + 90} ${Y + 10}L${X + 170} ${Y + 90}ZM${X + 30} ${Y + 90}V${Y + 170}H${X + 150}V${Y + 90}"/>` : i === 1 ? alle((x, y, an) => `<rect x="${x}" y="${y}" width="${C}" height="${C}" class="${an ? "fl" : "fp"}"/><rect x="${x}" y="${y}" width="${C}" height="${C}" class="ld"/>`) : alle((x, y, an) => T(x + 10, y + 15, an ? "1" : "0", `mitte ${an ? "fett" : "klein"}`));
              z.innerHTML = ["Du siehst sofort: <b>ein Haus</b>.", "Von ganz nah sind es nur <b>ausgemalte und leere Kästchen</b>.", "Das bekommt der Computer: <b>1 für ausgemalt, 0 für leer</b>."][i];
            });
            zeile(el, "Vereinfacht. Echte Fotos haben viel mehr Kästchen und feinere Zahlen, auch für die Farben.");
          },
        },
        {
          h: "Ein Helfer, eine winzige Frage",
          t: ["Stell dir einen Helfer vor, der nur neun Kästchen sieht. Er hat eine einzige Frage: Ist da ein senkrechter Strich? Wenn ja, ruft er. Sonst ist er still.",
            "Denken muss er dafür nicht, nur zählen. Ausgemalte Kästchen in der Mitte sprechen dafür und zählen plus. Ausgemalte am Rand sprechen dagegen und zählen minus. Wie stark etwas zählt, heißt <b>Gewicht</b>. Ist die Summe groß genug, ruft er."],
          g(el) {
            const an = [0, 1, 0, 0, 1, 1, 0, 0, 0], C = 50;
            const s = bild(el, 340, 178, "Neun Kästchen zum Antippen und ein Helfer, der ruft", `${an.map((_, i) => `<g class="k"><rect x="${10 + (i % 3) * C}" y="${10 + Math.floor(i / 3) * C}" width="${C}" height="${C}" class="rand"/><text x="${35 + (i % 3) * C}" y="${40 + Math.floor(i / 3) * C}" class="mitte"></text></g>`).join("")}<path class="lt dick" d="M172 86H204M196 78L204 86L196 94"/>${helfer(262, 104, "hoch", "h", 1.9)}<text id="t" x="262" y="18" class="mitte fett"></text>`);
            const z = zeile(el);
            const mal = () => {
              const plus = an.filter((a, i) => a && i % 3 === 1).length, minus = an.filter((a, i) => a && i % 3 !== 1).length, sum = plus - minus;
              $$(s, ".k").forEach((k, i) => { setze(k.firstElementChild, { class: `${an[i] ? "fl" : "fp"} rand` }); const t = k.lastElementChild; setze(t, { class: `mitte ${an[i] ? "aufl fett" : ""}`, opacity: an[i] ? 1 : 0.5 }); t.textContent = i % 3 === 1 ? "+1" : "−1"; });
              ruft($(s, ".h"), sum >= 3); $(s, "#t").textContent = sum >= 3 ? "Strich!" : "";
              z.innerHTML = `${plus} dafür, ${minus} dagegen, macht <b>${sum < 0 ? "−" : ""}${Math.abs(sum)}</b>. ${sum >= 3 ? "Das reicht, er <b>ruft</b>." : "Er bleibt still. Ab 3 ruft er."}`;
            };
            tippbar(s, ".k", (i) => { an[i] ^= 1; mal(); }); mal();
            zeile(el, "Tipp die Kästchen an. Nur ausgemalte werden gezählt.");
          },
        },
        {
          h: "Die zweite Reihe hört der ersten zu",
          t: ["Ein Strich ist noch kein Haus. Also stellt man mehrere Helfer nebeneinander, jeden mit einer anderen Frage: schräg hinauf, schräg hinunter, quer.",
            "Dahinter steht ein weiterer Helfer. Er sieht das Bild gar nicht, er hört nur, wer vorne ruft. Seine Frage ist: Ist da ein Dreieck? Rufen alle drei Strichhelfer, ruft auch er. Zählen muss er genauso, nur eben Rufe statt Kästchen."],
          g(el) {
            const L = [["M24 128L74 42", "auf"], ["M74 42L124 128", "ab"], ["M24 128H124", "quer"]], an = [1, 1, 0];
            const s = bild(el, 340, 190, "Drei Striche, drei Helfer und dahinter ein Helfer für das Dreieck", `${L.map(([d], i) => `<g class="s" aria-label="Strich ${i + 1}"><path d="${d}" fill="none" stroke="transparent" stroke-width="34" pointer-events="stroke"/><path class="w" d="${d}"/></g>`).join("")}${[0, 1, 2].map((i) => `<path id="v${i}" d="M216 ${36 + i * 62}L268 ${98}"/>`).join("")}${L.map(([, w], i) => helfer(184, 40 + i * 62, w, "h", 0.86)).join("")}${helfer(300, 104, "dreieck", "h", 1.15)}`);
            const z = zeile(el);
            const mal = () => {
              const n = an.filter(Boolean).length; $$(s, ".w").forEach((w, i) => setze(w, { class: `w ${an[i] ? "lt sehrfett" : "ld dick punktiert"}` }));
              $$(s, ".h").forEach((h, i) => ruft(h, i < 3 ? an[i] : n === 3)); [0, 1, 2].forEach((i) => setze($(s, `#v${i}`), { class: an[i] ? "la dick" : "ld" }));
              z.innerHTML = n === 3 ? "Alle drei rufen, also ruft auch der hintere: <b>Dreieck!</b>" : `Vorne ${n === 1 ? "ruft einer" : n ? "rufen zwei" : "ruft niemand"}. Das ist zu wenig, hinten bleibt es <b>still</b>.`;
            };
            tippbar(s, ".s", (i) => { an[i] ^= 1; mal(); }); mal(); zeile(el, "Tipp links auf die drei Striche.");
          },
        },
        {
          h: "Reihe für Reihe bis zum Haus",
          t: ["Jetzt geht es einfach so weiter. Eine dritte Reihe hört auf die zweite. Rufen dort das Dreieck und das Viereck, ruft hinten jemand: Haus! So werden aus Kästchen Striche, aus Strichen Formen und aus Formen ein Ding.",
            "Das Ganze ist ein <b>neuronales Netz</b>. Ein Helfer heißt darin <b>Neuron</b>, wie die Nervenzellen im Gehirn. Die waren aber nur das grobe Vorbild. In Wahrheit ist jeder Helfer eine kleine Rechnung."],
          g(el) {
            const r1 = ["auf", "ab", "quer", "hoch"], r2 = ["dreieck", "viereck"], r3 = ["haus", "zelt", "kiste"], an = [[[0, 1, 2, 3], [0, 1], 0], [[0, 1, 2], [0], 1], [[2, 3], [1], 2]];
            const y1 = [32, 84, 136, 188], y2 = [72, 148], y3 = [44, 112, 180], pic = ["M10 110L44 68L78 110ZM18 110V154H70V110", "M8 146L44 76L80 146Z", "M14 84H74V144H14Z"];
            const s = bild(el, 340, 222, "Drei Reihen von Helfern erkennen ein Haus, ein Zelt oder eine Kiste", `<path id="p" class="lt fett"/><g id="v"></g>${r1.map((w, i) => helfer(134, y1[i], w, "a", 0.72)).join("")}${r2.map((w, i) => helfer(222, y2[i], w, "b", 0.84)).join("")}${r3.map((w, i) => helfer(302, y3[i], w, "c", 0.84)).join("")}${T(44, 218, "Bild", "klein mitte")}${T(134, 218, "Striche", "klein mitte")}${T(222, 218, "Formen", "klein mitte")}${T(302, 218, "Dinge", "klein mitte")}`);
            const z = zeile(el); let o = 0, n = 0;
            const mal = () => {
              const [a, b, c] = an[o]; setze($(s, "#p"), { d: pic[o] });
              $$(s, ".a").forEach((h, i) => ruft(h, n > 0 && a.includes(i))); $$(s, ".b").forEach((h, i) => ruft(h, n > 1 && b.includes(i))); $$(s, ".c").forEach((h, i) => ruft(h, n > 2 && i === c));
              const braucht = [[0, 1, 2], [2, 3]]; let v = "";
              braucht.forEach((q, j) => q.forEach((i) => { v += `<path class="${n > 1 && b.includes(j) ? "la dick" : "ld"}" d="M152 ${y1[i] + 4}L200 ${y2[j] + 4}"/>`; }));
              [[0, 1], [0], [1]].forEach((q, j) => q.forEach((i) => { v += `<path class="${n > 2 && j === c ? "la dick" : "ld"}" d="M241 ${y2[i] + 4}L282 ${y3[j] + 4}"/>`; })); $(s, "#v").innerHTML = v;
              z.innerHTML = n === 0 ? "Noch ruft niemand. Schieb den Regler nach rechts." : n === 1 ? "Die erste Reihe meldet <b>Striche</b>." : n === 2 ? `Die zweite Reihe meldet: <b>${["Dreieck und Viereck", "Dreieck", "Viereck"][o]}</b>.` : `Die dritte Reihe meldet: <b>${["Haus", "Zelt", "Kiste"][o]}!</b>`;
            };
            wahl(el, ["Haus", "Zelt", "Kiste"], (i) => { o = i; mal(); });
            regler(el, { name: "Reihe", min: 0, max: 3, wert: 1 }, (v) => { n = v; mal(); });
            zeile(el, "Vereinfacht. Zelt und Kiste rufen nur, wenn die andere Form nicht gemeldet wird.");
          },
        },
        {
          h: "Die Aufgaben finden sich von selbst",
          t: ["Wer sagt den Helfern, worauf sie achten sollen? Niemand. Die Gewichte sind die Drehknöpfe aus Teil 1. Am Anfang stehen sie irgendwo, und alle rufen durcheinander.",
            "Dann wird trainiert: raten, Fehler sehen, alle Gewichte ein Stück drehen. Nach sehr vielen Bildern achten verschiedene Helfer auf verschiedene Dinge. Forscher haben in solche Netze hineingeschaut: Vorne ging es um Kanten und Ecken, weiter hinten schon um Hundegesichter."],
          g(el) {
            const M = [[1, 4, 7], [3, 4, 5], [2, 4, 6]], r = wuerfel(77), start = M.map(() => Array.from({ length: 9 }, () => r() * 2 - 1)), C = 30;
            const s = bild(el, 340, 190, "Drei Helfer mit ihren Gewichten vor und nach dem Training", `<g id="g"></g>${["hoch", "quer", "auf"].map((w, i) => helfer(56 + i * 114, 154, w, "h", 1.1)).join("")}`), z = zeile(el);
            regler(el, { name: "Training", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "noch keines" : w < 10 ? "läuft" : "fertig") }, (w) => {
              const q = w / 10;
              $(s, "#g").innerHTML = M.map((m, k) => start[k].map((v, i) => { const a = v * (1 - q) + (m.includes(i) ? 1 : -0.55) * q, x = 11 + k * 114 + (i % 3) * C, y = 8 + Math.floor(i / 3) * C, g = Math.max(3, Math.abs(a) * (C - 4)); return `<rect x="${x}" y="${y}" width="${C}" height="${C}" class="fp"/><rect x="${x}" y="${y}" width="${C}" height="${C}" class="ld"/><rect x="${(x + (C - g) / 2).toFixed(1)}" y="${(y + (C - g) / 2).toFixed(1)}" width="${g.toFixed(1)}" height="${g.toFixed(1)}" class="${a > 0 ? "fb" : "fp"} rand"/>`; }).join("")).join("");
              $$(s, ".h").forEach((h) => { setze($(h, ".zeichen"), { opacity: w < 7 ? 0 : 1 }); ruft(h, false); });
              z.innerHTML = w === 0 ? "Die Gewichte sind <b>zufällig</b>. Kein Helfer hat eine Aufgabe." : w < 7 ? "Mit jedem Fehler wird <b>ein Stück gedreht</b>." : w < 10 ? "Langsam erkennt man, <b>worauf jeder achtet</b>." : "Jeder achtet jetzt auf <b>einen anderen Strich</b>.";
            });
            zeile(el, "Nachgestellt, nicht gerechnet. Volle Quadrate zählen dafür, leere dagegen. Große zählen mehr.");
          },
        },
      ],
      merk: "Ein neuronales Netz besteht aus vielen kleinen Rechnern in Reihen. Jeder zählt gewichtet zusammen, was vor ihm gemeldet wird. So entstehen aus Strichen Formen und aus Formen ganze Dinge.",
      frage: { f: "In unserem Netz fällt der Helfer für den Querstrich aus. Was passiert, wenn du ihm ein Haus zeigst?", a: ["Hinten meldet niemand mehr das Haus", "Nichts, die hinteren sehen selbst nach", "Nichts, die anderen Striche reichen ja"], r: 0, w: "Die hinteren Reihen sehen das Bild nicht, sie hören nur zu. Ohne Querstrich fehlen Dreieck und Viereck, und ohne die beiden fehlt das Haus. Große Netze haben viele ähnliche Helfer und halten so etwas besser aus." },
    },
    {
      titel: "Wie schreibt ein Chatbot?",
      schritte: [
        {
          h: "Du weißt oft, was als Nächstes kommt",
          t: ["Wie geht es weiter: Es war einmal … Wahrscheinlich hast du gerade gedacht: ein. Dafür musst du nicht überlegen. Du hast so viele Sätze gehört, dass sich das nächste Wort von selbst meldet.",
            "Dein Handy macht beim Tippen etwas Ähnliches. Über der Tastatur schlägt es drei Wörter vor. Ein <b>Chatbot</b>, also ein Programm, das mit dir schreibt, arbeitet nach derselben Idee. Nur viel, viel besser."],
          g(el) {
            const A = [["Guten", ["Morgen", "Tag", "Abend"]], ["Es war", ["einmal", "schön", "kalt"]], ["Alles", ["Gute", "Liebe", "klar"]]]; let i = 0, w = -1;
            const s = bild(el, 340, 176, "Handy mit angefangenem Satz und drei Wortvorschlägen", `<rect x="40" y="4" width="260" height="190" rx="22" class="fl"/><rect x="50" y="18" width="240" height="176" rx="8" class="fp"/><rect x="60" y="30" width="220" height="44" rx="12" class="fd rand"/><text id="t" x="74" y="58" class="mittel fett"></text>${[0, 1, 2].map((k) => `<g class="v"><rect x="${54 + k * 78}" y="86" width="76" height="40" rx="8" class="rand"/><text x="${92 + k * 78}" y="111" class="mitte fett"></text></g>`).join("")}${[0, 1, 2].map((y) => Array.from({ length: 9 }, (_, x) => `<rect x="${57 + x * 25.5}" y="${136 + y * 17}" width="21" height="13" rx="3" class="fd"/>`).join("")).join("")}`), z = zeile(el);
            s.style.overflow = "hidden";
            const mal = () => { $(s, "#t").textContent = `${A[i][0]} ${w < 0 ? "…" : A[i][1][w]}`; $$(s, ".v").forEach((v, k) => { setze(v.firstElementChild, { class: `${k === w ? "fa" : "fp"} rand` }); setze(v.lastElementChild, { class: `mitte fett ${k === w ? "aufa" : ""}` }); v.lastElementChild.textContent = A[i][1][k]; }); z.innerHTML = w < 0 ? "Welches Wort passt? <b>Tipp auf einen Vorschlag.</b>" : "Passt. <b>Alle drei</b> wären möglich gewesen, aber nicht jedes beliebige Wort."; };
            tippbar(s, ".v", (k) => { w = k; mal(); });
            wahl(el, ["Guten", "Es war", "Alles"], (k) => { i = k; w = -1; mal(); });
          },
        },
        {
          h: "Geübt wird mit verdeckten Wörtern",
          t: ["Wie lernt er das? So wie die Maschine aus Teil 1. Man nimmt einen Text und verdeckt, wie es weitergeht. Ein neuronales Netz wie in Teil 2 rät das nächste Wort. Dann deckt man auf, und die Knöpfe werden ein Stück gedreht.",
            "Das Praktische: Die richtige Antwort steht schon im Text. Niemand muss sie dazuschreiben. Deshalb kann man mit riesigen Mengen üben, mit Büchern, Webseiten und Lexika. So lernt das Netz, was wonach passt."],
          g(el) {
            const W = ["unter", "auf", "einkaufen"], P = (() => { let l = [0, 0.3, 0.1]; const p = []; for (let k = 0; k <= 12; k++) { const e = l.map(Math.exp), g = e.reduce((a, b) => a + b); const q = e.map((x) => x / g); p.push(q); l = l.map((x, i) => x + 0.45 * ((i ? 0 : 1) - q[i])); } return p; })();
            const s = bild(el, 340, 186, "Ein Satz mit verdecktem Wort, darunter drei Möglichkeiten mit Balken", `<rect x="4" y="6" width="332" height="44" rx="8" class="fp rand"/>${T(16, 33, "Am Abend geht die Sonne", "")}<rect id="d" x="226" y="14" width="98" height="28" rx="5"/><text id="v" x="275" y="33" class="mitte fett"></text>${W.map((w, i) => `${T(10, 82 + i * 40, w, "")}<rect x="106" y="${66 + i * 40}" width="224" height="24" rx="5" class="fd"/><rect class="b fa rand" x="106" y="${66 + i * 40}" height="24" rx="5"/>`).join("")}`), z = zeile(el);
            regler(el, { name: "Übungsrunden", min: 0, max: 12, wert: 0 }, (n) => {
              $$(s, ".b").forEach((b, i) => setze(b, { width: Math.max(2, 224 * P[n][i]).toFixed(1) })); setze($(s, "#d"), { class: n ? "fc rand" : "fl" }); setze($(s, "#v"), { class: `mitte fett ${n ? "aufc" : "aufl"}` }); $(s, "#v").textContent = n ? "unter" : "?";
              z.innerHTML = n === 0 ? "Am Anfang hält das Netz <b>alles für ähnlich passend</b>." : n < 6 ? "Aufgedeckt: <b>unter</b>. Die Knöpfe drehen sich ein Stück, der Balken wächst." : "Nach mehr Runden ist es sich <b>ziemlich sicher</b>.";
            });
            zeile(el, "Winziges Beispiel mit drei Wörtern. Je länger der Balken, desto passender findet das Netz das Wort. Ein Chatbot übt danach noch eigens das Antworten.");
          },
        },
        {
          h: "Wort für Wort entsteht die Antwort",
          t: ["Jetzt schreibt er selbst. Deine Frage ist der Anfang des Textes. Der Chatbot rechnet aus, was danach gut passt, hängt ein Wort an und fängt von vorne an. So wächst die Antwort Stück für Stück.",
            "Er nimmt nicht jedes Mal das passendste Wort, manchmal auch das zweitbeste. Darum kannst du auf dieselbe Frage verschiedene Antworten bekommen. Genau genommen sind es <b>Wortstücke</b>, denn lange Wörter werden zerlegt."],
          g(el) {
            const s = bild(el, 340, 178, "Ein Satz wächst, darunter die passenden nächsten Wörter", `<rect x="4" y="6" width="332" height="44" rx="8" class="fp rand"/><text id="t" x="16" y="34" class="mittel fett"></text><g id="w"></g>`), z = zeile(el); let satz = ["Die"];
            const mal = () => {
              const l = danach(satz[satz.length - 1]), n = l.reduce((a, b) => a + b[1], 0); $(s, "#t").textContent = satz.join(" ") + (n ? " …" : ".");
              $(s, "#w").innerHTML = n ? l.map(([w, k], i) => `<g class="n"><rect x="4" y="${60 + i * 40}" width="332" height="36" rx="6" class="fp rand"/>${T(16, 83 + i * 40, w, "")}<rect x="106" y="${68 + i * 40}" width="${((220 * k) / n).toFixed(1)}" height="20" rx="4" class="fa rand"/></g>`).join("") : satz.map((w, i) => `<rect x="${4 + i * 84}" y="92" width="76" height="40" rx="8" class="fa rand"/>${T(42 + i * 84, 117, w, "mitte fett aufa")}${T(42 + i * 84, 150, `${i + 1}.`, "klein mitte")}`).join("");
              tippbar(s, ".n", (i) => { satz.push(l[i][0]); mal(); });
              z.innerHTML = n ? `Was passt nach <b>„${satz[satz.length - 1]}“</b>? Tipp ein Wort an.` : "Der Satz ist fertig. <b>Geplant hat ihn niemand</b>, er ist Wort für Wort entstanden.";
            };
            mal(); knopf(el, "Neuer Satz", () => { satz = ["Die"]; mal(); });
            zeile(el, "Winziges Modell: Es hat in acht kurzen Sätzen gezählt, was auf das letzte Wort folgt. Ein Chatbot beachtet viel mehr Text davor.");
          },
        },
        {
          h: "Passend ist nicht dasselbe wie wahr",
          t: ["Hier liegt der Haken. Gelernt hat er, was gut klingt und oft so geschrieben wird. Oft ist das auch richtig. Aber ein falscher Satz kann genauso glatt klingen wie ein wahrer.",
            "Dann schreibt er etwas Erfundenes hin, ganz ohne zu zögern. Das nennt man <b>Halluzination</b>. Er lügt dabei nicht, denn lügen heißt: die Wahrheit kennen und etwas anderes sagen. Er hat nur ein passendes Wort an das andere gehängt."],
          g(el) {
            const A = [["Wien", 1, "Stimmt, die Donau fließt durch Wien."], ["Graz", 0, "Falsch, Graz liegt an der Mur."], ["Linz", 1, "Stimmt, die Donau fließt durch Linz."], ["Salzburg", 0, "Falsch, Salzburg liegt an der Salzach."]], auf = new Set();
            const s = bild(el, 340, 190, "Ein Chatbot behauptet vier Sätze, zwei davon sind falsch", `${roboter(40, 100)}${A.map(([o], i) => `<g class="a"><rect x="84" y="${5 + i * 46}" width="252" height="40" rx="10" class="fp rand"/>${T(98, 30 + i * 46, `${o} liegt an der Donau.`, "")}<g class="m"></g></g>`).join("")}`), z = zeile(el, "Vier Sätze, alle <b>klingen gleich gut</b>. Welche stimmen? Tipp sie an.");
            tippbar(s, ".a", (i) => { auf.add(i); $$(s, ".m")[i].innerHTML = A[i][1] ? `<path class="lb fett" d="M304 ${25 + i * 46}l8 8 14 -17"/>` : kreuz(315, 25 + i * 46, 7); z.innerHTML = `<b>${A[i][0]}:</b> ${A[i][2]}${auf.size === 4 ? " Am Klang war das nicht zu erkennen." : ""}`; });
            zeile(el, "Ausgedachte Sätze, damit du den Unterschied siehst.");
          },
        },
        {
          h: "Seltenes ist heikel",
          t: ["Wann kannst du ihm eher trauen? Was in tausenden Texten gleich steht, hat er gut gelernt. Den Tag vom Heiligen Abend zum Beispiel. Steht etwas fast nirgends, hat er kein Muster und schreibt trotzdem oft etwas hin.",
            "Warum sagt er nicht einfach, dass er es nicht weiß? Bei vielen Tests, nach denen man Chatbots verbessert, bringt das keinen Punkt, Raten manchmal schon. Manche können inzwischen im Internet nachschauen. Wichtiges prüfst du trotzdem besser selbst nach."],
          g(el) {
            const F = [["Wann ist Heiliger Abend?", "Am 24. Dezember!", [["24. Dez.", 0.94], ["25. Dez.", 0.04], ["31. Dez.", 0.02]]], ["Wann hat Omas Katze Geburtstag?", "Am 3. Mai!", [["3. Mai", 0.05], ["8. Juni", 0.045], ["1. März", 0.045]]]];
            const s = bild(el, 340, 214, "Frage, Antwort des Chatbots und wie sicher sie ist", `<rect x="90" y="4" width="246" height="34" rx="10" class="fd rand"/><text id="f" x="213" y="25" class="klein mitte fett"></text>${roboter(40, 88)}<path class="fp rand" d="M90 58H336V96H90V84L76 80L90 72Z"/><text id="a" x="213" y="83" class="mittel mitte fett"></text>${[0, 1, 2].map((i) => `<text class="n" x="84" y="${138 + i * 30}" text-anchor="end"></text><rect x="94" y="${123 + i * 30}" width="238" height="20" rx="4" class="fd"/><rect class="b fa rand" x="94" y="${123 + i * 30}" height="20" rx="4"/>`).join("")}`), z = zeile(el);
            wahl(el, ["Oft gelesen", "Nie gelesen"], (i) => { const [f, a, b] = F[i]; $(s, "#f").textContent = f; $(s, "#a").textContent = a; $$(s, ".n").forEach((n, k) => { n.textContent = b[k][0]; n.setAttribute("class", "n ende"); }); $$(s, ".b").forEach((q, k) => setze(q, { width: (238 * b[k][1]).toFixed(1) })); z.innerHTML = i ? "Kein Tag passt deutlich besser als die anderen. Die Antwort klingt <b>trotzdem sicher</b>." : "Ein Tag passt viel besser als alle anderen. Das ist <b>gut gelernt</b>."; });
            zeile(el, "Ausgedachtes Beispiel. Lange Balken heißen: passt sehr gut. Gezeigt sind drei von vielen Tagen.");
          },
        },
      ],
      paare: [["Training", "raten, Fehler sehen, ein Stück drehen"], ["Gewicht", "sagt, wie stark etwas zählt"], ["Neuron", "kleiner Rechner mit einer winzigen Frage"], ["Halluzination", "klingt überzeugend, ist aber erfunden"]],
      merk: "Ein Chatbot errät immer wieder das nächste passende Wortstück. Er hat gelernt, was gut klingt, nicht was wahr ist. Darum kann er Falsches genauso flüssig schreiben wie Richtiges.",
      frage: { f: "Ein Chatbot ohne Internet nennt dir sofort die Telefonnummer vom Wirt in einem kleinen Dorf. Was hältst du davon?", a: ["Sie stimmt, sonst hätte er gezögert", "Sie stimmt, er hat ja nachgeschlagen", "Sie ist vielleicht nur gut erfunden"], r: 2, w: "So eine Nummer steht in kaum einem Übungstext. Er schreibt dann Ziffern hin, die nach Telefonnummer aussehen. Dass er nicht zögert, sagt nichts aus." },
    },
  ],
  quellen: [
    ["Google: Was ist ein Large Language Model?", "https://developers.google.com/machine-learning/crash-course/llm/transformers?hl=de"],
    ["Brown u. a.: Language Models are Few-Shot Learners (GPT-3)", "https://arxiv.org/abs/2005.14165"],
    ["Max-Planck-Institut für Informatik: Folien zu maschinellem Lernen", "https://www.mpi-inf.mpg.de/fileadmin/inf/d1/teaching/winter19/Ideen/Folien/ML2019Part2.pdf"],
    ["Zeiler und Fergus: Visualizing and Understanding Convolutional Networks (Blick ins Netz)", "https://cs.nyu.edu/~fergus/papers/zeilerECCV2014.pdf"],
    ["Ouyang u. a.: Training language models to follow instructions with human feedback", "https://arxiv.org/abs/2203.02155"],
    ["OpenAI: Why language models hallucinate", "https://openai.com/index/why-language-models-hallucinate/"],
    ["Früchte, Dusche und Wortmodell: eigene Rechnung mit ausgedachten Beispielen", ""],
  ],
};
