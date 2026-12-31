import { $, $$, bild, zeile, regler, wahl, setze, tippbar, kurve, zahl, T } from "../../grafik.js";

const TAU = 2 * Math.PI, F = ["a", "b", "c"];


export default {
  mehr: {
    schritte: [
      {
        h: "Warum gerade drei?",
        t: ["Eine Phase liefert ihre Leistung stoßweise. Naheliegend wäre, eine zweite dazuzunehmen, die genau andersherum schwingt. Das hilft aber nicht: Beide gehen gleichzeitig durch null, und genau in diesem Moment kommt wieder nichts an.",
          "Bei drei gleichmäßig verteilten Phasen passiert etwas Schönes. Immer wenn eine schwächer wird, springen die anderen ein. Zählt man die Leistung aller drei zusammen, kommt in jedem Augenblick derselbe Wert heraus. Der Motor spürt keinen Stoß mehr.",
          "Vier oder sechs Phasen könnten das auch. Sie bräuchten aber mehr Leitungen, ohne glatter zu werden. Drei ist die kleinste Zahl, die reicht, und damit die billigste Lösung."],
        g(el) {
          const x0 = 14, x1 = 326, m = 62, unten = 208;
          const s = bild(el, 340, 216, "Wellen der einzelnen Phasen, darunter die gesamte Leistung", `<path class="ld" d="M${x0} ${m}H${x1}M${x0} ${unten}H${x1}"/><g id="w"></g><path id="f" class="fa zart"/><path id="p" class="la fett"/>${T(x0, 14, "Spannungen", "klein")}${T(x0, 138, "Leistung zusammen", "klein")}`);
          const z = zeile(el);
          wahl(el, ["1", "2", "3", "6"], (i) => {
            const n = [1, 2, 3, 6][i], w = (x) => ((x - x0) / (x1 - x0)) * 2 * TAU, y = (x) => unten - (60 / n) * Array.from({ length: n }, (_, j) => Math.sin(w(x) - (j * TAU) / n) ** 2).reduce((a, b) => a + b);
            $(s, "#w").innerHTML = Array.from({ length: n }, (_, j) => `<path class="l${F[j % 3]} dick" d="${kurve((x) => m - 40 * Math.sin(w(x) - (j * TAU) / n), x0, x1, 90)}"/>`).join("");
            const d = kurve(y, x0, x1, 90);
            setze($(s, "#p"), { d }); setze($(s, "#f"), { d: `${d}L${x1} ${unten}L${x0} ${unten}Z` });
            z.innerHTML = ["<b>Eine Phase:</b> Die Leistung kommt in Stößen.", "<b>Zwei Phasen:</b> Beide sind gleichzeitig null, die Stöße bleiben.", "<b>Drei Phasen:</b> Die Leistung ist völlig glatt.", "<b>Sechs Phasen:</b> Auch glatt, aber mit doppelt so vielen Leitungen."][i];
          });
          zeile(el, "Selbst gerechnet, die Phasen sind gleichmäßig verteilt und gleich belastet.");
        },
      },
      {
        h: "Hohe Spannung, wenig Verlust",
        t: ["Jede Leitung wird warm, wenn Strom durchfließt. Diese Wärme ist verloren. Entscheidend ist dabei nur die Stromstärke, und zwar im Quadrat: doppelter Strom, vierfacher Verlust.",
          "Dieselbe Leistung lässt sich mit viel Strom und wenig Spannung übertragen oder umgekehrt. Deshalb hebt man die Spannung für lange Strecken stark an. Zehnmal so viel Volt heißt ein Zehntel des Stroms und nur ein Hundertstel des Verlusts.",
          "Genau hier hat Wechselstrom seinen großen Vorteil ausgespielt: Ein Transformator ändert die Spannung ohne bewegliche Teile, einfach über zwei Spulen und ein Magnetfeld. Mit Gleichstrom ging das lange nicht."],
        g(el) {
          const U = [20, 30, 60, 110, 220, 380], P = 100e6, R = 3;
          const s = bild(el, 340, 176, "Kraftwerk, Leitung und Stadt, dazwischen geht Wärme verloren", `
            <path class="fd rand" d="M8 150V84H30V62H42V84H70V150Z"/><path class="fa rand" d="M8 84L20 70L32 84Z"/>${T(39, 170, "100 %", "klein mitte fett")}
            <path class="fd rand" d="M276 150V96H296V74H314V108H332V150Z"/><path class="fc" d="M282 104h8v8h-8zM300 84h8v8h-8zM300 100h8v8h-8zM318 118h8v8h-8zM282 122h8v8h-8z"/><text id="an" x="304" y="170" class="klein mitte fett"></text>
            ${[116, 173, 230].map((x) => `<path class="lt dick" d="M${x - 12} 150L${x} 66L${x + 12} 150M${x - 14} 80H${x + 14}M${x - 8} 122L${x + 9} 134M${x + 8} 122L${x - 9} 134"/>`).join("")}
            <path id="l" class="la" d="M56 90Q84 100 102 80Q144 98 159 80Q201 98 216 80Q250 100 284 100"/><g id="h"></g>`);
          const z = zeile(el);
          regler(el, { name: "Spannung", min: 0, max: 5, wert: 1, text: (i) => `${U[i]} Kilovolt` }, (i) => {
            const I = P / (Math.sqrt(3) * U[i] * 1000), v = (3 * I * I * R) / P;
            setze($(s, "#l"), { style: `stroke-width:${Math.max(1.6, Math.min(11, I / 240)).toFixed(1)}` });
            $(s, "#h").innerHTML = Array.from({ length: Math.round(Math.min(12, v * 16)) }, (_, k) => `<path class="la dick" d="M${88 + k * 14.5} ${58 - (k % 2) * 12}q-6 -8 0 -15t0 -15"/>`).join("");
            const an = 100 * (1 - v);
            $(s, "#an").textContent = `${zahl(an, an > 95 ? 1 : 0)} %`;
            z.innerHTML = `Es fließen <b>${zahl(I)} Ampere</b> pro Leitung, <b>${zahl(v * 100, v < 0.05 ? 1 : 0)} %</b> gehen als Wärme verloren.`;
          });
          zeile(el, "Rechenbeispiel: 100 Megawatt über eine Leitung mit 3 Ohm je Seil, das sind grob 100 Kilometer.");
        },
      },
      {
        h: "Vom Kraftwerk in deine Wand",
        t: ["Auf dem Weg zu dir wird die Spannung mehrmals umgewandelt. Man kann sich das wie Straßen vorstellen: zuerst Autobahn, dann Bundesstraße, am Schluss die Gasse vor dem Haus.",
          "Die großen Übertragungsleitungen laufen mit 220 oder 380 Kilovolt quer durchs Land. Darunter verteilen Leitungen mit 110 Kilovolt den Strom in die Regionen. In die Orte geht es dann mit einigen Tausend bis Zehntausenden Volt.",
          "Das letzte Stück beginnt beim kleinen Trafohäuschen im Ort. Es macht daraus 400 Volt zwischen den Phasen und 230 Volt zum Neutralleiter. Alle drei Phasen kommen bis in dein Haus. Die Steckdosen werden darauf aufgeteilt, damit keine Phase alles allein tragen muss."],
        g(el) {
          const st = [["Kraftwerk", "Der Generator liefert meist einige Tausend Volt. Ein Trafo daneben hebt sie sofort an."], ["220 oder 380 kV", "Die Autobahn: weite Strecken, große Leistung, wenig Verlust."], ["110 kV", "Die Bundesstraße: verteilt den Strom in die Region."], ["6 bis 60 kV", "Die Landstraße: bis in den Ort und zu größeren Betrieben."], ["400 / 230 V", "Die Gasse vor deinem Haus. Hier endet der Weg."]];
          const mast = (x, h, a) => `<path class="lt dick" d="M${x - h / 7} 150L${x} ${150 - h}L${x + h / 7} 150M${x - a} ${150 - h * 0.86}H${x + a}M${x - a * 0.7} ${150 - h * 0.68}H${x + a * 0.7}"/>`;
          const s = bild(el, 340, 178, "Weg des Stroms vom Kraftwerk über Masten und Trafo bis zum Haus", `
            <path class="fd" d="M0 150H340V156H0Z"/><path class="lb dick" d="M40 96Q74 70 104 34Q140 84 172 62Q206 98 240 92Q262 116 296 112"/>
            <g class="s"><rect x="2" y="20" width="66" height="136" fill="none" pointer-events="all"/><path class="fd rand flaeche" d="M8 150V104L24 92V104L40 92V104L56 92V150Z"/><path class="lt dick" d="M16 90V66M16 60q-7 -8 1 -14t2 -14"/></g>
            <g class="s"><rect x="72" y="20" width="66" height="136" fill="none" pointer-events="all"/>${mast(104, 122, 24)}<circle cx="104" cy="150" r="7" class="fd rand flaeche"/></g>
            <g class="s"><rect x="140" y="20" width="64" height="136" fill="none" pointer-events="all"/>${mast(172, 92, 18)}<circle cx="172" cy="150" r="7" class="fd rand flaeche"/></g>
            <g class="s"><rect x="208" y="20" width="60" height="136" fill="none" pointer-events="all"/><path class="lt dick" d="M240 150V88M226 92H254"/><rect x="226" y="122" width="28" height="28" class="fd rand flaeche"/><path class="lt" d="M234 136a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/></g>
            <g class="s"><rect x="272" y="20" width="66" height="136" fill="none" pointer-events="all"/><path class="fd rand flaeche" d="M280 150V112L305 92L330 112V150Z"/><rect x="298" y="126" width="14" height="24" class="fp rand"/></g>
            ${st.map((_, i) => `<circle cx="${[32, 104, 172, 240, 305][i]}" cy="168" r="5" class="fd rand punkt"/>`).join("")}`);
          const z = zeile(el);
          const nimm = (i) => { $$(s, ".flaeche").forEach((f, j) => setze(f, { class: `${i === j ? "fa" : "fd"} rand flaeche` })); $$(s, ".punkt").forEach((f, j) => setze(f, { class: `${i === j ? "fa" : "fd"} rand punkt voll` })); z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`; };
          tippbar(s, ".s", nimm); nimm(1);
          zeile(el, "kV heißt Kilovolt, also tausend Volt. Schematisch gezeichnet.");
        },
      },
      {
        h: "Ein Takt für ganz Europa",
        t: ["Von Dänemark bis Nordafrika hängen die Netze zusammen und schwingen gemeinsam mit 50 Hertz. Jeder große Generator in diesem Verbund dreht sich im selben Rhythmus wie alle anderen, egal ob an der Donau oder an der Küste.",
          "Der Takt verrät, ob genug Strom da ist. Wird mehr verbraucht als erzeugt, bremst das die Generatoren und die Frequenz sinkt. Bei zu viel Strom steigt sie. Verlässt sie den Bereich zwischen 49,8 und 50,2 Hertz, gilt das schon als schwere Störung.",
          "Dagegen halten Kraftwerke und Speicher Reserven bereit, die in Sekunden anspringen. Erst bei 47,5 Hertz nach unten oder 51,5 nach oben trennen sich die Anlagen vom Netz, um sich selbst zu schützen."],
        g(el) {
          const grad = (f) => ((f - 49.5) / 2.2) * 90, p = (f, r) => { const w = ((grad(f) - 90) * Math.PI) / 180; return `${(170 + r * Math.cos(w)).toFixed(1)} ${(150 + r * Math.sin(w)).toFixed(1)}`; };
          const bogen = (a, b, k) => `<path class="${k}" fill="none" style="stroke-width:20" d="M${p(a, 112)}A112 112 0 0 1 ${p(b, 112)}"/>`;
          const s = bild(el, 340, 194, "Zeigerinstrument für die Netzfrequenz", `${bogen(47.5, 49.8, "la")}${bogen(50.2, 51.5, "la")}${bogen(49.8, 50.2, "lb")}
            ${T(40, 172, "47,5", "klein mitte")}<text x="${p(50, 134).split(" ")[0]}" y="${Number(p(50, 134).split(" ")[1]) + 4}" class="klein mitte fett">50</text>${T(300, 172, "51,5", "klein mitte")}
            <path id="n" class="lt fett" d="M170 150V52"/><circle cx="170" cy="150" r="11" class="fl"/><text id="f" x="170" y="188" class="gross mitte"></text>`);
          const z = zeile(el);
          regler(el, { name: "Erzeugung", min: -25, max: 15, wert: 0, text: (w) => (w === 0 ? "genau passend" : w < 0 ? "zu wenig" : "zu viel") }, (w) => {
            const f = 50 + w / 10;
            setze($(s, "#n"), { transform: `rotate(${grad(f).toFixed(1)} 170 150)` });
            $(s, "#f").textContent = `${zahl(f, 1)} Hz`;
            z.innerHTML = Math.abs(w) <= 2 ? "<b>Alles normal.</b> Kleine Schwankungen gleicht das Netz laufend aus." : f <= 47.5 || f >= 51.5 ? "<b>Notbremse:</b> Die Kraftwerke trennen sich vom Netz." : `<b>Störung.</b> ${w < 0 ? "Reserven springen ein, damit die Generatoren wieder schneller werden." : "Kraftwerke drosseln, damit die Generatoren wieder langsamer werden."}`;
          });
          zeile(el, "Der Regler zeigt nur die Richtung. Wie weit die Frequenz in echt fällt, hängt vom ganzen Netz ab.");
        },
      },
    ],
    frage: { f: "Eine Leitung überträgt dieselbe Leistung mit zehnfacher Spannung. Wie viel Wärme geht noch verloren?", a: ["Etwa ein Hundertstel", "Etwa ein Zehntel", "Gleich viel wie vorher"], r: 0, w: "Zehnfache Spannung bedeutet ein Zehntel des Stroms. Weil der Verlust mit dem Quadrat des Stroms geht, bleibt ein Hundertstel übrig." },
  },
  tiefer: {
    schritte: [
      {
        h: "Stern oder Dreieck",
        t: ["Ein Drehstrommotor hat drei Spulen, und man kann sie auf zwei Arten anschließen. Im Stern treffen sich alle drei in einem Punkt. An jeder Spule liegen dann 230 Volt. Im Dreieck hängt jede Spule direkt zwischen zwei Phasen und bekommt die vollen 400 Volt.",
          "Welche Schaltung passt, steht am Typenschild. Ein Motor mit der Angabe 230/400 Volt gehört am normalen Netz in den Stern, einer mit 400/690 Volt ins Dreieck. Im falschen Dreieck bekämen die Spulen das 1,73-Fache ihrer Spannung und würden rasch überhitzen.",
          "Große Motoren nützen beides. Beim Einschalten zieht ein stehender Motor ein Vielfaches seines normalen Stroms. Startet er im Stern und schaltet erst danach ins Dreieck, sinkt dieser Anlaufstrom auf ein Drittel. Der Preis dafür: Auch die Kraft beim Anfahren ist nur ein Drittel."],
        g(el) {
          const s = bild(el, 340, 196, "Drei Spulen in Stern- oder Dreieckschaltung, daneben der Anlaufstrom", `<g id="d"></g><rect x="262" y="20" width="44" height="140" rx="6" class="fd rand"/><rect id="i" x="262" width="44" rx="6" class="fa"/><rect x="262" y="20" width="44" height="140" rx="6" fill="none" class="rand"/>${T(284, 180, "Anlaufstrom", "klein mitte")}<text id="it" x="284" class="mitte fett hof"></text>`);
          const z = zeile(el), E = [[110, 22], [198, 162], [22, 162]], M = [110, 115];
          const spule = (a, b, k, text) => { const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, w = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI; return `<path class="lt dick" d="M${a}L${b}"/><g transform="translate(${x} ${y}) rotate(${w})"><rect x="-24" y="-10" width="48" height="20" rx="5" class="f${k} rand"/><path class="lt" d="M-16 -10V10M-8 -10V10M0 -10V10M8 -10V10M16 -10V10"/></g>${text}`; };
          wahl(el, ["Stern", "Dreieck"], (i) => {
            const texte = i ? [[178, 78], [110, 188], [42, 78]] : [[142, 72], [176, 128], [44, 128]];
            $(s, "#d").innerHTML = `${[0, 1, 2].map((j) => spule(E[j], i ? E[(j + 1) % 3] : M, F[j], T(...texte[j], i ? "400 V" : "230 V", "klein mitte fett hof"))).join("")}${i ? "" : `<circle cx="110" cy="115" r="6" class="fl"/>`}${E.map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="15" class="f${F[j]} rand voll"/>${T(x, y + 5, `L${j + 1}`, `mitte klein fett auf${F[j]}`)}`).join("")}`;
            const h = i ? 140 : 140 / 3;
            setze($(s, "#i"), { y: 160 - h, height: h }); setze($(s, "#it"), { y: 154 - h + (i ? 22 : 0) }); $(s, "#it").textContent = i ? "voll" : "ein Drittel";
            z.innerHTML = i ? "<b>Dreieck:</b> Jede Spule hängt zwischen zwei Phasen, das sind 400 Volt." : "<b>Stern:</b> Jede Spule reicht nur bis zum Mittelpunkt, das sind 230 Volt.";
          });
          zeile(el, "Der Balken vergleicht den Strom beim Einschalten desselben Motors.");
        },
      },
      {
        h: "Was der Neutralleiter trägt",
        t: ["Bei gleicher Last heben sich die drei Ströme auf, und im Neutralleiter fließt nichts. Daheim ist das selten so: Auf einer Phase läuft der Backofen, auf der zweiten nur eine Lampe.",
          "Wie viel dann zurückfließt, zeigt ein Trick mit Pfeilen. Jeder Strom wird ein Pfeil, so lang wie seine Stärke und um 120 Grad gegen die anderen gedreht. Hängt man sie aneinander und sie schließen sich zum Dreieck, bleibt nichts übrig. Bleibt eine Lücke, ist das genau der Strom im Neutralleiter.",
          "Deshalb ist eine Unterbrechung des Neutralleiters gefährlich. Der Ausgleich fehlt, und die Spannungen verschieben sich: An schwach belasteten Phasen kann dann viel mehr als 230 Volt anliegen. Dort gehen Geräte kaputt, auch wenn sie selbst in Ordnung sind."],
        g(el) {
          const s = bild(el, 340, 190, "Drei Strompfeile aneinandergehängt, die Lücke ist der Strom im Neutralleiter", `<g id="p"></g><circle id="n0" r="5" class="fl"/><rect x="238" y="60" width="94" height="66" rx="8" class="fd rand"/>${T(285, 82, "Neutralleiter", "klein mitte")}<text id="t" x="285" y="110" class="gross mitte"></text>`);
          const z = zeile(el), I = [16, 8, 4], pf = (x1, y1, x2, y2, k) => { const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return ""; const u = (x2 - x1) / L, v = (y2 - y1) / L, g = Math.min(12, L * 0.6); return `<path class="l${k} fett" d="M${x1} ${y1}L${x2 - u * g * 0.7} ${y2 - v * g * 0.7}"/><path class="f${k === "t" ? "l" : k} voll" d="M${x2} ${y2}L${x2 - u * g - v * g * 0.5} ${y2 - v * g + u * g * 0.5}L${x2 - u * g + v * g * 0.5} ${y2 - v * g - u * g * 0.5}Z"/>`; };
          const mal = () => {
            const m = 8.4; let x = 0, y = 0; const eck = [[0, 0]];
            I.forEach((a, j) => { const w = -Math.PI / 2 + (j * TAU) / 3; x += m * a * Math.cos(w); y += m * a * Math.sin(w); eck.push([x, y]); });
            const xs = eck.map((e) => e[0]), ys = eck.map((e) => e[1]), dx = 114 - (Math.min(...xs) + Math.max(...xs)) / 2, dy = 95 - (Math.min(...ys) + Math.max(...ys)) / 2, q = eck.map(([a, b]) => [a + dx, b + dy]);
            $(s, "#p").innerHTML = `${[0, 1, 2].map((j) => pf(...q[j], ...q[j + 1], F[j])).join("")}<path class="lt dick punktiert" d="M${q[3]}L${q[0]}"/>`;
            setze($(s, "#n0"), { cx: q[0][0], cy: q[0][1] });
            const n = Math.sqrt(Math.max(0, I[0] ** 2 + I[1] ** 2 + I[2] ** 2 - I[0] * I[1] - I[1] * I[2] - I[0] * I[2]));
            $(s, "#t").textContent = `${zahl(n, 1)} A`;
            z.innerHTML = n < 0.05 ? "Das Dreieck ist <b>geschlossen</b>, im Neutralleiter fließt nichts." : `Es bleibt eine <b>Lücke</b>. Diese ${zahl(n, 1)} Ampere fließen durch den Neutralleiter.`;
          };
          ["L1", "L2", "L3"].forEach((n, j) => regler(el, { name: n, min: 0, max: 16, wert: I[j], text: (w) => `${w} Ampere` }, (w) => { I[j] = w; mal(); }));
          zeile(el, "Gilt für einfache Verbraucher wie Heizgeräte. Netzteile von Elektronik verzerren den Strom und belasten den Neutralleiter stärker.");
        },
      },
      {
        h: "1891: Der Beweis von Lauffen",
        t: ["Ende des 19. Jahrhunderts wurde gestritten, welcher Strom sich durchsetzt. Gleichstrom kam damals nicht weit. In Frankfurt sollte 1891 eine große Ausstellung zeigen, was mit Drehstrom möglich ist.",
          "Der Konstrukteur Michael Dolivo-Dobrowolsky von der AEG und die Schweizer Maschinenfabrik Oerlikon bauten dafür eine Leitung vom Wasserkraftwerk in Lauffen am Neckar bis nach Frankfurt, 175 Kilometer weit. Viele Fachleute hielten das für unmöglich. Am 24. August 1891 floss zum ersten Mal Strom.",
          "Von der Leistung kamen rund 75 Prozent an. Das war so überzeugend, dass sich Drehstrom danach fast überall auf der Welt durchgesetzt hat. Auf der Ausstellung ließ man mit der Energie aus dem Neckar Glühlampen leuchten und trieb einen künstlichen Wasserfall an."],
        g(el) {
          const s = bild(el, 340, 190, "Leitung von Lauffen nach Frankfurt", `<g class="zu"></g>
            <path class="fd rand" d="M8 118V76L34 58L60 76V118Z"/><g id="rad"><circle cx="34" cy="122" r="20" class="fp rand"/><path class="lt dick" d="M34 102V142M14 122H54M20 108L48 136M48 108L20 136"/></g><path class="lb dick" d="M2 146q9 -7 18 0t18 0 18 0 18 0"/>${T(38, 170, "Lauffen", "klein mitte fett")}
            ${[102, 142, 182, 222].map((x) => `<path class="lt dick" d="M${x} 146V72M${x - 10} 80H${x + 10}"/>`).join("")}<path id="draht" class="lt" d="M50 72Q78 92 102 78Q122 92 142 78Q162 92 182 78Q202 92 222 78Q246 94 268 70"/><circle id="e" r="7" class="fa rand voll"/>
            <path class="fd rand" d="M254 146V70Q294 26 334 70V146Z"/><path class="lb dick" id="fall" d=""/>${T(294, 170, "Frankfurt", "klein mitte fett")}<g id="lampen">${Array.from({ length: 8 }, (_, i) => `<circle cx="${268 + (i % 4) * 17.5}" cy="${72 + Math.floor(i / 4) * 20}" r="6" class="fp rand"/>`).join("")}</g><text id="p" x="162" y="186" class="mitte fett"></text>`);
          const z = zeile(el);
          regler(el, { name: "Strecke", min: 0, max: 175, schritt: 5, wert: 60, text: (w) => `${w} Kilometer` }, (w) => {
            const a = w / 175, d = $(s, "#draht"), pt = d.getPointAtLength(d.getTotalLength() * a), rest = 100 - 25 * a;
            setze($(s, "#e"), { cx: pt.x, cy: pt.y });
            $$(s, "#lampen circle").forEach((c) => setze(c, { class: `${a === 1 ? "fc" : "fp"} rand` })); setze($(s, "#fall"), { d: a === 1 ? "M276 112q4 8 0 16t0 16M290 112q4 8 0 16t0 16M304 112q4 8 0 16t0 16M318 112q4 8 0 16t0 16" : "" });
            $(s, "#p").textContent = `${Math.round(rest)} % übrig`;
            z.innerHTML = a === 1 ? "<b>Angekommen.</b> Drei Viertel der Leistung schaffen es bis Frankfurt." : a === 0 ? "Das Wasser des Neckars treibt den Generator an." : "Unterwegs geht nach und nach etwas als <b>Wärme</b> verloren.";
          });
          zeile(el, "Vereinfacht: Der Verlust ist hier gleichmäßig auf die Strecke verteilt.");
        },
      },
      {
        h: "Drehstrom ohne Drehung",
        t: ["In einer Solaranlage dreht sich gar nichts. Die Module liefern Gleichstrom, das Netz will aber drei saubere Wellen. Dafür sorgt der Wechselrichter.",
          "In ihm sitzen sehr schnelle elektronische Schalter. Sie kennen nur ein und aus. Bleiben sie kurz ein und lang aus, ist der Mittelwert klein, umgekehrt ist er groß. Verändert man das Verhältnis laufend, entsteht im Mittel eine Welle. Eine Drossel glättet die Zacken. Für Drehstrom macht der Wechselrichter das dreimal, jeweils um 120 Grad versetzt.",
          "Dieselbe Technik hat dem Gleichstrom zurück ins Spiel geholfen. Heute lässt er sich gut auf hohe Spannung bringen. In Deutschland sind dafür eigene Leitungen mit bis zu 525 Kilovolt geplant, die Strom über weite Strecken tragen. Der Drehstrom bleibt trotzdem das Rückgrat des Netzes."],
        g(el) {
          const x0 = 10, x1 = 330, m = 96;
          const s = bild(el, 340, 196, "Schnelle Pulse bilden im Mittel eine Welle", `<path class="ld" d="M${x0} ${m}H${x1}"/><path id="p" class="fd rand"/><path id="w" class="la fett"/>`);
          const z = zeile(el);
          let n = 12, zeig = 0;
          const mal = () => {
            let d = `M${x0} ${m}`; const b = (x1 - x0) / n, mitte = [];
            for (let i = 0; i < n; i++) { const a = Math.sin(((i + 0.5) / n) * TAU) * 0.92, br = Math.abs(a) * b, x = x0 + i * b + (b - br) / 2, y = m - Math.sign(a) * 82; d += `H${x.toFixed(1)}V${y}H${(x + br).toFixed(1)}V${m}`; mitte.push([x0 + (i + 0.5) * b, m - a * 82]); }
            setze($(s, "#p"), { d: `${d}H${x1}` });
            setze($(s, "#w"), { d: zeig ? (n > 20 ? kurve((x) => m - 75 * Math.sin(((x - x0) / (x1 - x0)) * TAU), x0, x1, 80) : `M${x0} ${m}L${mitte.map((q) => q.map((v) => v.toFixed(1)).join(" ")).join("L")}L${x1} ${m}`) : "" });
            z.innerHTML = !zeig ? "Die Schalter können nur <b>ein oder aus</b>. Schau auf die Breite der Pulse." : n > 20 ? "Viele schmale Pulse ergeben im Mittel eine <b>saubere Welle</b>." : "Wenige breite Pulse ergeben nur eine <b>eckige Welle</b>.";
          };
          wahl(el, ["Pulse", "Mittelwert"], (i) => { zeig = i; mal(); });
          regler(el, { name: "Pulse pro Welle", min: 6, max: 48, schritt: 2, wert: 12, text: (w) => w }, (w) => { n = w; mal(); });
          zeile(el, "Vereinfacht gerechnet. Echte Geräte schalten viele Tausend Mal pro Sekunde.");
        },
      },
    ],
    frage: { f: "Backofen auf L1, Waschmaschine auf L2, nichts auf L3. Was passiert im Neutralleiter?", a: ["Er führt den Strom, der sich nicht aufhebt", "Er bleibt stromlos, weil Drehstrom immer null ergibt", "Er führt die Summe beider Ströme ohne Abzug"], r: 0, w: "Null ergibt die Summe nur bei gleicher Last. Wegen des Versatzes um 120 Grad heben sich die Ströme teilweise auf, deshalb ist es weniger als die einfache Summe." },
  },
  quellen: [
    ["Bundeswirtschaftsministerium: Das deutsche Stromnetz (Spannungsebenen)", "https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Dossier/NetzeUndNetzausbau/das-deutsche-stromnetz.html"],
    ["BDEW: Störfall im Netz (Verbundnetz, 49,8 bis 50,2 Hertz)", "https://www.bdew.de/online-magazin-zweitausend50/schwerpunkt-netze/stoerfall-im-netz/"],
    ["ENTSO-E: Bericht zu Frequenzabweichungen 2019 (47,5 und 51,5 Hertz)", "https://entsoe.eu/news/2019/05/28/entso-e-technical-report-on-the-january-2019-significant-frequency-deviations-in-continental-europe"],
    ["Siemens: Stern-Dreieck-Anlauf (Anlaufstrom ein Drittel)", "https://cache.industry.siemens.com/dl/files/345/24499345/att_1039100/v1/CD_FE_III_001_V20_DE.pdf"],
    ["TU Darmstadt: Vortrag über Dolivo-Dobrowolsky (Lauffen–Frankfurt)", "https://www.ew.tu-darmstadt.de/media/ew/rd/ew_dokumente/MDD150_Vortrag_Prof_Neidhoefer.pdf"],
    ["IEEE Milestones: Drehstromübertragung 1891", "https://ethw.org/Milestones%3ALong_Distance_Electric_Power_Transmission_Using_Three-Phase_Alternating_Current%2C_1891"],
    ["EcoFlow: Was macht ein Wechselrichter?", "https://www.ecoflow.com/de/blog/was-macht-ein-wechselrichter"],
    ["Leistungssummen, Leitungsverlust und Neutralleiterstrom: eigene Rechnung", ""],
  ],
};
