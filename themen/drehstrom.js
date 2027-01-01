import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, kurve, zahl, T } from "../grafik.js";

const SPITZE = 325, DRITTEL = (2 * Math.PI) / 3;

const welle = (i) => kurve((x) => 100 - 58 * Math.sin((x / 180) * 2 * Math.PI - (i * 2 * Math.PI) / 3), 10, 190, 50);
export const karte = {
  id: "drehstrom", kat: "technik", titel: "Wie funktionieren drei Phasen?", kurz: "Drehstrom",
  deckel: `<path class="ld" d="M10 100H190"/><path class="lc sehrfett" d="${welle(2)}"/><path class="lb sehrfett" d="${welle(1)}"/><path class="la sehrfett" d="${welle(0)}"/>`,
};

export default {
  einstieg: "An der normalen Steckdose hängt eine Phase, am Herd sind es oft drei. Dahinter steckt eine ziemlich schlaue Idee.",
  schaetz: { f: "Wie oft pro Sekunde fällt die Spannung in deiner Steckdose auf null?", min: 0, max: 500, schritt: 10, r: 100, e: "Mal", w: "Sie pendelt 50-mal pro Sekunde hin und her und geht dabei jedes Mal zweimal durch null. Dem Licht merkst du davon nichts an." },
  schritte: [
    {
      h: "Eine Phase pulsiert",
      t: ["Die Spannung in der Steckdose pendelt 50-mal pro Sekunde zwischen plus und minus hin und her. Dazwischen ist sie jedes Mal kurz null.",
        "Die Leistung kommt deshalb in Stößen, 100-mal pro Sekunde. Einer Lampe ist das egal. Ein großer Motor läuft damit aber so rund wie ein Radfahrer, der nur mit einem Bein tritt."],
      g(el) {
        const x0 = 20, x1 = 222, m = 84, y = (x) => m - 58 * Math.sin(((x - x0) / (x1 - x0)) * 2 * Math.PI);
        const p = (x) => 206 - 40 * Math.sin(((x - x0) / (x1 - x0)) * 2 * Math.PI) ** 2;
        const s = bild(el, 340, 216, "Spannung und Leistung einer Phase über 20 Millisekunden, daneben Steckdose und Pedal", `
          <path class="ld" d="M${x0} ${m}H${x1}M${x0} 206H${x1}"/>
          <path class="fa zart" d="${kurve(p, x0, x1)}L${x1} 206L${x0} 206Z"/><path class="la dick" d="${kurve(p, x0, x1)}"/>
          <path class="lb dick" d="${kurve(y, x0, x1)}"/>
          <path class="lt punktiert" id="z" d=""/>${T(x0, 16, "Spannung")}${T((x0 + x1) / 2, 160, "Leistung", "mitte hof")}
          <circle id="u" r="7" class="fb voll"/><circle id="q" r="7" class="fa voll"/>
          <rect x="242" y="22" width="88" height="88" rx="12" class="fp rand"/><circle cx="286" cy="66" r="35" class="fd rand"/><path class="lt dick" d="M286 32V38M286 94V100"/>
          <circle id="l" cx="270" cy="66" r="11" class="fp rand"/><circle cx="302" cy="66" r="11" class="fp rand"/><text id="v" x="270" y="72" class="mittel mitte fett"></text>${T(302, 72, "0", "mittel mitte fett")}
          <circle cx="280" cy="172" r="15" class="fd rand"/><path id="k" class="lt fett"/><circle cx="280" cy="172" r="5" class="fl"/>
          <g id="s"><path class="fp rand" d="M-13 -13V-27H-2V-13Z"/><path class="fa rand" d="M-14 -14H0L4 -8L15 -5V0H-14Z"/><rect x="-10" y="0" width="20" height="6" rx="2" class="fl"/></g><path id="d" class="lt fett"/>`);
        const z = zeile(el);
        regler(el, { name: "Zeit", min: 0, max: 20, schritt: 0.5, wert: 5, text: (w) => `${zahl(w, 1)} ms` }, (w) => {
          const x = x0 + (w / 20) * (x1 - x0), v = Math.round(SPITZE * Math.sin((w / 20) * 2 * Math.PI)), kraft = Math.sin((w / 20) * 2 * Math.PI) ** 2;
          setze($(s, "#z"), { d: `M${x} 22V206` });
          setze($(s, "#u"), { cx: x, cy: y(x) });
          setze($(s, "#q"), { cx: x, cy: p(x) });
          const pol = v > 0 ? "+" : v < 0 ? "−" : "0";
          $(s, "#v").textContent = pol;
          setze($(s, "#v"), { class: `mittel mitte fett ${pol === "+" ? "aufa" : pol === "0" ? "" : "aufb"}` });
          setze($(s, "#l"), { class: `${pol === "+" ? "fa" : pol === "0" ? "fp" : "fb"} rand` });
          // Eine Kurbelumdrehung je Stoß: vorne volle Kraft, hinten keine.
          const a = ((w / 10) * 2 - 0.5) * Math.PI - Math.PI / 2, kx = 280 + 24 * Math.cos(a), ky = 172 + 24 * Math.sin(a);
          setze($(s, "#k"), { d: `M280 172L${kx.toFixed(1)} ${ky.toFixed(1)}` }); setze($(s, "#s"), { transform: `translate(${kx.toFixed(1)} ${(ky - 3).toFixed(1)})` });
          const h = 34 * kraft;
          setze($(s, "#d"), { d: h > 6 ? `M333 146V${146 + h}M327 ${139 + h}L333 ${146 + h}L339 ${139 + h}` : "" });
          z.innerHTML = `Spannung <b>${v === 0 ? 0 : zahl(v)} V</b>, Leistung <b>${Math.round(100 * kraft)} %</b>${kraft > 0.95 ? ": voller Tritt." : kraft < 0.05 ? ": kein Schub." : ""}`;
        });
      },
    },
    {
      h: "Drei Spulen, drei Phasen",
      t: ["Im Generator dreht sich ein Magnet an drei Spulen vorbei, die im Kreis verteilt sind. Jede Spule liefert ihre eigene Welle, und jede kommt um eine Dritteldrehung später dran, also um 120 Grad.",
        "Dieselbe Maschine läuft auch umgekehrt. Im Generator kommt zuerst die Bewegung, daraus entsteht Strom. Im Motor kommt zuerst der Strom: Die drei Phasen erzeugen in den Spulen ein Magnetfeld, das sich im Kreis dreht und den Magneten mitzieht. Daher der Name Drehstrom."],
      g(el) {
        const spule = (i) => { const w = -Math.PI / 2 + i * DRITTEL; return [80 + 60 * Math.cos(w), 104 + 60 * Math.sin(w), (w * 180) / Math.PI + 90]; };
        const f = ["a", "b", "c"], y = [48, 104, 160];
        const s = bild(el, 340, 262, "Oben steht, was zuerst kommt. Darunter ein Magnet zwischen drei Spulen und drei versetzte Wellen", `
          <rect id="r0" x="2" y="2" width="148" height="42" rx="8" class="fd rand"/><text id="a0" x="76" y="18" class="klein mitte"></text><text id="b0" x="76" y="36" class="mitte fett"></text>
          <rect id="r1" x="190" y="2" width="148" height="42" rx="8" class="fd rand"/><text id="a1" x="264" y="18" class="klein mitte"></text><text id="b1" x="264" y="36" class="mitte fett"></text>
          <path id="pf" class="la fett" d="M156 23H182M173 14L182 23L173 32"/><g transform="translate(0 54)">
          <circle cx="80" cy="104" r="76" class="fd rand"/><circle cx="80" cy="104" r="44" class="fgp rand"/>
          <path id="feld" class="fc" d="M0 0L-22 -37A43 43 0 0 1 22 -37ZM0 0L-22 37A43 43 0 0 0 22 37Z"/>
          ${f.map((k, i) => { const [x, yy, w] = spule(i); return `<g transform="translate(${x} ${yy}) rotate(${w})"><rect id="h${i}" x="-28" y="-17" width="56" height="34" rx="9" class="f${k}"/><rect x="-22" y="-11" width="44" height="22" rx="4" class="f${k} rand"/><path class="lt" d="M-15 -11V11M15 -11V11M-20 -11V11M20 -11V11"/><text class="mitte auf${k}" y="5" transform="rotate(${-w})">L${i + 1}</text></g>`; }).join("")}
          <g id="m"><rect x="-10" y="-34" width="20" height="34" class="fl"/><rect x="-10" y="0" width="20" height="34" class="fp rand"/><text class="mitte aufl" y="-14">N</text><text class="mitte" y="24">S</text></g>
          ${f.map((k, i) => `<path class="ld" d="M194 ${y[i]}H328"/><path class="l${k} dick" id="w${i}"/>${T(188, y[i] + 5, `L${i + 1}`, "ende")}<circle class="f${k} voll" id="p${i}" r="6" cx="328"/>`).join("")}</g>`);
        const z = zeile(el);
        // Dieselbe Maschine, nur Ursache und Wirkung tauschen die Plätze.
        const wer = () => {
          [["1. Zuerst", "Magnet dreht"], ["2. Dadurch", "Strom entsteht"], ["2. Dadurch", "Magnet dreht"], ["1. Zuerst", "Strom fließt"]].slice(motor * 2, motor * 2 + 2).forEach(([a, b], i) => {
            const erst = a[0] === "1";
            $(s, `#a${i}`).textContent = a; $(s, `#b${i}`).textContent = b;
            setze($(s, `#r${i}`), { class: `${erst ? "fa" : "fd"} rand voll` }); setze($(s, `#a${i}`), { class: `klein mitte ${erst ? "aufa" : ""}` }); setze($(s, `#b${i}`), { class: `mitte fett ${erst ? "aufa" : ""}` });
          });
          setze($(s, "#pf"), { transform: motor ? "rotate(180 169 23)" : "" });
        };
        let tempo = 25, motor = 0, ph = 0.6, vorher = 0;
        const mal = () => {
          const A = motor ? 21 : 21 * (tempo / 50), k = 0.012 + 0.05 * (tempo / 50), grad = (w) => (w * 180) / Math.PI;
          setze($(s, "#m"), { transform: `translate(80 104) rotate(${grad(ph) - (motor ? 108 : 0)})` });
          setze($(s, "#feld"), { transform: `translate(80 104) rotate(${grad(ph) - 90})`, opacity: motor ? 0.5 : 0 });
          f.forEach((_, i) => {
            const u = (x) => y[i] - A * Math.sin(ph - i * DRITTEL - (328 - x) * k);
            setze($(s, `#w${i}`), { d: kurve(u, 194, 328, 40) });
            setze($(s, `#p${i}`), { cy: u(328) });
            setze($(s, `#h${i}`), { opacity: ((0.6 * Math.abs(u(328) - y[i])) / 21).toFixed(2) });
          });
        };
        const sag = () => { z.innerHTML = tempo === 0 ? (motor ? "Der Strom schwingt nicht, also steht auch <b>das Feld still</b>." : "Der Magnet steht: <b>keine Spannung</b>.") : motor ? "Du schickst Strom hinein. Das <b>Feld</b> der Spulen wandert im Kreis und zieht den Magneten mit." : `Wind oder Wasser dreht den Magneten, <b>Strom kommt heraus</b>. Schneller heißt höhere und engere Wellen.`; };
        lauf(el, (t) => { ph += (t - vorher) * (tempo / 50) * 3.4; vorher = t; mal(); });
        wahl(el, ["Generator", "Motor"], (i) => { motor = i; wer(); mal(); sag(); });
        regler(el, { name: "Drehzahl", min: 0, max: 50, schritt: 5, wert: 25, text: (w) => `${w}-mal pro Sekunde` }, (w) => { tempo = w; mal(); sag(); });
        zeile(el, "Stark verlangsamt gezeichnet. Der Magnet hat hier ein Polpaar, also einen Nord- und einen Südpol. Mit mehr Polpaaren reicht für denselben Takt eine kleinere Drehzahl.");
      },
    },
    {
      h: "In Summe immer null",
      t: ["Zähl die drei Spannungen in einem beliebigen Moment zusammen: Es kommt immer null heraus. Ist eine gerade ganz oben, sind die anderen beiden zusammen genauso weit unten.",
        "Sind alle drei gleich belastet, gilt das auch für die Ströme. Dann braucht es keine eigenen Rückleitungen. Statt sechs Drähten für drei Stromkreise reichen drei, deshalb hängen Hochspannungsleitungen in Dreiergruppen."],
      g(el) {
        const y = [52, 108, 164];
        const s = bild(el, 340, 212, "Strommast mit drei Leitungen zu einem Haus, Pfeile zeigen Richtung und Größe der Spannung", `
          <path class="lt dick" d="M22 206L40 14L58 206M25 176L54 164M28 144L52 132M31 112L49 102M33 80L47 72M54 176L26 164M52 144L29 132M49 112L32 102"/>
          ${y.map((h) => `<path class="lt dick" d="M36 ${h - 14}H84L44 ${h - 26}"/><path class="lt fett" d="M80 ${h - 13}V${h - 3}"/><path class="lt" d="M80 ${h}Q180 ${h + 9} 288 ${h}"/>`).join("")}
          <path class="fd rand" d="M288 206V34H334V206Z"/><path class="fa rand" d="M280 36L311 10L340 34V40H280Z"/><rect x="300" y="168" width="22" height="38" class="fp rand"/><rect x="300" y="58" width="22" height="24" class="fc rand"/><rect x="300" y="114" width="22" height="24" class="fc rand"/>
          ${y.map((h, i) => `<path id="b${i}" class="f${"abc"[i]} rand"/>${T(96, h - 8, `L${i + 1}`, "klein mitte fett")}<text id="t${i}" x="184" y="${h - 12}" class="mitte fett"></text>`).join("")}`);
        const z = zeile(el);
        regler(el, { name: "Drehung", min: 0, max: 360, schritt: 5, wert: 70, text: (w) => `${w}°` }, (w) => {
          const v = [0, 1].map((i) => Math.round(SPITZE * Math.sin((w * Math.PI) / 180 - i * DRITTEL)));
          v.push(-v[0] - v[1]);
          v.forEach((u, i) => {
            const r = u < 0 ? -1 : 1, L = Math.max(0.1, (Math.abs(u) / SPITZE) * 84), k = Math.min(L, 16), b = (11 * k) / 16;
            setze($(s, `#b${i}`), { transform: `translate(184 ${y[i] + 5})`, d: `M0 ${-b / 2}H${r * (L - k)}V${-b}L${r * L} 0L${r * (L - k)} ${b}V${b / 2}H0Z` });
            $(s, `#t${i}`).textContent = `${u > 0 ? "+" : u < 0 ? "−" : ""}${Math.abs(u)} V`;
          });
          z.innerHTML = `${v.map((u, i) => `${i ? (u < 0 ? " − " : " + ") : u < 0 ? "−" : ""}${Math.abs(u)}`).join("")} = <b>0 V</b>`;
        });
        zeile(el, "Bei gleicher Last gilt das auch für den Strom: Was auf der einen Leitung hinfließt, kommt auf den anderen zurück.");
      },
    },
    {
      h: "230 Volt oder 400 Volt",
      t: ["Zwischen einer Phase und dem Neutralleiter liegen 230 Volt. Das ist die normale Steckdose.",
        "Zwischen zwei Phasen sind es 400 Volt, nicht 460. Es ist nämlich nie eine ganz oben und die andere gleichzeitig ganz unten. Im Dreieck gerechnet heißt das: 230 mal Wurzel 3. Herd, Wallbox und Kreissäge bekommen so mehr Leistung durch dünnere Kabel. Anschließen darf das nur, wer es gelernt hat."],
      g(el) {
        const p = [[104, 26], [180, 158], [28, 158], [104, 114]], n = ["L1", "L2", "L3", "N"], k = ["a", "b", "c", "p"], rang = [0, 2, 3, 1];
        const kabel = [(y) => `C196 ${y - 46} 160 26 122 26`, (y) => `C222 ${y + 4} 212 146 197 152`, () => "C214 236 62 236 38 176", (y) => `C200 ${y - 4} 160 108 122 113`];
        const s = bild(el, 340, 226, "Drei Phasen und Neutralleiter als Dreieck, daneben ein Spannungsmesser mit zwei Kabeln", `
          ${[0, 1, 2].map((i) => `<path class="ld" d="M${p[3]}L${p[i]}"/><path class="ld" d="M${p[i]}L${p[(i + 1) % 3]}"/>`).join("")}
          <path id="an" class="lc sehrfett"/>
          <rect x="222" y="18" width="112" height="176" rx="14" class="fl"/><rect x="232" y="30" width="92" height="46" rx="5" class="fgp rand"/><text id="v" x="278" y="61" class="gross mitte"></text>
          <circle cx="292" cy="130" r="28" class="fd rand"/><path id="n" class="lt fett" d="M0 8V-20"/><circle cx="242" cy="110" r="8" class="fa rand voll"/><circle cx="242" cy="150" r="8" class="fp rand voll"/>
          <path id="k0" class="la dick"/><path id="k1" class="lt dick"/>
          ${p.map(([x, y], i) => `<g class="p" aria-label="${n[i]}"><circle cx="${x}" cy="${y}" r="25" fill="none" pointer-events="all"/><circle cx="${x}" cy="${y}" r="18" class="f${k[i]} rand"/>${T(x, y + 5, n[i], `mitte fett ${i < 3 ? `auf${k[i]}` : ""}`)}</g>`).join("")}`);
        const z = zeile(el);
        let an = [3, 0];
        const mal = () => {
          const zwei = !an.includes(3), [a, b] = [...an].sort((x, y) => x - y);
          setze($(s, "#an"), { d: `M${p[a]}L${p[b]}` });
          [a, b].sort((x, y) => rang[x] - rang[y]).forEach((i, j) => setze($(s, `#k${j}`), { d: `M242 ${110 + j * 40}${kabel[i](110 + j * 40)}` }));
          $$(s, ".p").forEach((g, i) => setze(g.children[1], { class: `f${k[i]} rand ${an.includes(i) ? "dick" : ""}` }));
          setze($(s, "#n"), { transform: `translate(292 130) rotate(${zwei ? 55 : 0})` });
          $(s, "#v").textContent = zwei ? "400 V" : "230 V";
          z.innerHTML = zwei ? `${n[a]} und ${n[b]}: 230 · 1,732 ≈ <b>400 V</b>. Auch die Strecke ist 1,73-mal so lang.` : `${n[a]} gegen den Neutralleiter: <b>230 V</b>`;
        };
        tippbar(s, ".p", (i) => { if (an[1] === i) return; an = [an[1], i]; mal(); });
        mal();
        zeile(el, "Tipp nacheinander zwei Punkte an. Nur hier ausprobieren, nie am echten Anschluss.");
      },
    },
  ],
  paare: [["50-mal pro Sekunde", "So oft pendelt die Spannung hin und her"], ["120 Grad", "So weit sind die drei Wellen versetzt"], ["230 Volt", "Eine Phase gegen den Neutralleiter"], ["400 Volt", "Spannung zwischen zwei Phasen"]],
  merk: "Drehstrom sind drei Wechselspannungen, die um je 120 Grad versetzt schwingen. Zusammen ergeben sie immer null und erzeugen im Motor ein Feld, das sich von selbst dreht.",
  frage: {
    f: "Warum liegen zwischen zwei Phasen 400 Volt und nicht 460?",
    a: ["Weil im Kabel 60 Volt verloren gehen", "Weil nie eine ganz oben und die andere ganz unten ist", "Weil der Neutralleiter einen Teil der Spannung abzieht"],
    r: 1, w: "Die Phasen sind um 120 Grad versetzt, nicht um 180. Der größte Unterschied zwischen ihnen ist deshalb nur das 1,73-Fache einer einzelnen.",
  },
  quellen: [
    ["VDE Verlag, Kapitel Drehstrom (Leseprobe)", "https://www.vde-verlag.de/buecher/leseprobe/9783836284172_H-PROBE_01.pdf"],
    ["DGEG: Dreiphasenwechselstrom", "https://dgeg.de/userfiles/Drehstrom_kasten_PDF_Dreiphasenwechselstrom_-_Drehstrom.pdf"],
    ["Wikibooks: Dreiphasen-Wechselstrom", "https://de.wikibooks.org/wiki/Ing:_Grundlagen_der_Elektrotechnik/_Druckversion/_Dreiphasen-Wechselstrom"],
  ],
};
