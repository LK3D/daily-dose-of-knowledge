import { $, $$, bild, zeile, regler, wahl, lauf, kurve, setze, zahl, T } from "../grafik.js";

const SPITZE = 325, DRITTEL = (2 * Math.PI) / 3;

export default {
  einstieg: "An der normalen Steckdose hängt eine Phase, am Herd sind es meistens drei. Dahinter steckt eine ziemlich schlaue Idee.",
  schritte: [
    {
      h: "Eine Phase pulsiert",
      t: ["Die Spannung in der Steckdose pendelt 50-mal pro Sekunde zwischen plus und minus hin und her. Dazwischen ist sie jedes Mal kurz null.",
        "Die Leistung kommt deshalb in Stößen, 100-mal pro Sekunde. Einer Lampe ist das egal. Ein großer Motor läuft damit aber so rund wie ein Radfahrer, der nur mit einem Bein tritt."],
      g(el) {
        const x0 = 24, x1 = 316, m = 84, y = (x) => m - 58 * Math.sin(((x - x0) / (x1 - x0)) * 2 * Math.PI);
        const p = (x) => 206 - 40 * Math.sin(((x - x0) / (x1 - x0)) * 2 * Math.PI) ** 2;
        const s = bild(el, 340, 216, "Spannung und Leistung einer Phase über 20 Millisekunden", `
          <path class="ld" d="M${x0} ${m}H${x1}M${x0} 206H${x1}"/>
          <path class="fa zart" d="${kurve(p, x0, x1)}L${x1} 206L${x0} 206Z"/><path class="la dick" d="${kurve(p, x0, x1)}"/>
          <path class="lb dick" d="${kurve(y, x0, x1)}"/>
          ${T(x0, 16, "Spannung")}${T(x0, 158, "Leistung")}
          <path class="lt punktiert" id="z" d=""/><circle id="u" r="7" class="fb voll"/><circle id="q" r="7" class="fa voll"/>`);
        const z = zeile(el);
        regler(el, { name: "Zeit", min: 0, max: 20, schritt: 0.5, wert: 5, text: (w) => `${zahl(w, 1)} ms` }, (w) => {
          const x = x0 + (w / 20) * (x1 - x0), v = Math.round(SPITZE * Math.sin((w / 20) * 2 * Math.PI));
          setze($(s, "#z"), { d: `M${x} 22V206` });
          setze($(s, "#u"), { cx: x, cy: y(x) });
          setze($(s, "#q"), { cx: x, cy: p(x) });
          z.innerHTML = `Spannung <b>${v === 0 ? 0 : zahl(v)} V</b>, Leistung <b>${Math.round(100 * Math.sin((w / 20) * 2 * Math.PI) ** 2)} %</b>`;
        });
      },
    },
    {
      h: "Drei Spulen, drei Phasen",
      t: ["Im Generator dreht sich ein Magnet an drei Spulen vorbei, die im Kreis verteilt sind. Jede Spule liefert ihre eigene Welle, und jede kommt um eine Dritteldrehung später dran, also um 120 Grad.",
        "Das geht auch umgekehrt: Schickt man die drei Phasen in drei Spulen, entsteht ein Magnetfeld, das sich von selbst dreht. Es zieht den Motor gleichmäßig mit. Daher kommt der Name Drehstrom."],
      g(el) {
        const spule = (i) => { const w = -Math.PI / 2 + i * DRITTEL; return [76 + 58 * Math.cos(w), 100 + 58 * Math.sin(w), (w * 180) / Math.PI + 90]; };
        const f = ["a", "b", "c"], y = [48, 104, 160];
        const s = bild(el, 340, 200, "Magnet dreht sich zwischen drei Spulen, daneben drei versetzte Wellen", `
          <circle cx="76" cy="100" r="72" class="ld"/>
          ${f.map((k, i) => { const [x, yy, w] = spule(i); return `<g transform="translate(${x} ${yy}) rotate(${w})"><rect x="-19" y="-11" width="38" height="22" rx="4" class="f${k} rand"/><text class="mitte auf${k}" y="5" transform="rotate(${-w})">L${i + 1}</text></g>`; }).join("")}
          <g id="m"><rect x="-10" y="-34" width="20" height="34" class="fl"/><rect x="-10" y="0" width="20" height="34" class="fp rand"/><text class="mitte aufl" y="-14">N</text><text class="mitte" y="24">S</text></g>
          ${f.map((k, i) => `<path class="ld" d="M190 ${y[i]}H328"/><path class="l${k} dick" id="w${i}"/>${T(182, y[i] + 5, `L${i + 1}`, "ende")}<circle class="f${k} voll" id="p${i}" r="6" cx="328"/>`).join("")}`);
        lauf(el, (t) => {
          const w = t * 1.7;
          setze($(s, "#m"), { transform: `translate(76 100) rotate(${(w * 180) / Math.PI})` });
          f.forEach((_, i) => {
            const u = (x) => y[i] - 21 * Math.sin(w - i * DRITTEL - (328 - x) / 24);
            setze($(s, `#w${i}`), { d: kurve(u, 190, 328, 40) });
            setze($(s, `#p${i}`), { cy: u(328) });
          });
        });
      },
    },
    {
      h: "In Summe immer null",
      t: ["Zähl die drei Spannungen in einem beliebigen Moment zusammen: Es kommt immer null heraus. Ist eine gerade ganz oben, sind die anderen beiden zusammen genauso weit unten.",
        "Sind alle drei gleich belastet, gilt das auch für die Ströme. Dann braucht es keine eigenen Rückleitungen. Statt sechs Drähten für drei Stromkreise reichen drei, deshalb hängen Hochspannungsleitungen in Dreiergruppen."],
      g(el) {
        const s = bild(el, 340, 190, "Drei Balken für die drei Spannungen, darunter die Summe", `
          <path class="lt" d="M20 88H320"/>
          ${["a", "b", "c"].map((k, i) => `<rect id="b${i}" x="${46 + i * 92}" width="64" class="f${k} rand"/>${T(78 + i * 92, 184, `L${i + 1}`, "mitte")}`).join("")}`);
        const z = zeile(el);
        regler(el, { name: "Drehung", min: 0, max: 360, schritt: 5, wert: 70, text: (w) => `${w}°` }, (w) => {
          const v = [0, 1].map((i) => Math.round(SPITZE * Math.sin((w * Math.PI) / 180 - i * DRITTEL)));
          v.push(-v[0] - v[1]);
          v.forEach((u, i) => { const h = Math.abs(u) * 0.24; setze($(s, `#b${i}`), { y: u > 0 ? 88 - h : 88, height: Math.max(1, h) }); });
          z.innerHTML = `${v.map((u, i) => `${i ? (u < 0 ? " − " : " + ") : u < 0 ? "−" : ""}${Math.abs(u)}`).join("")} = <b>0 V</b>`;
        });
      },
    },
    {
      h: "230 Volt oder 400 Volt",
      t: ["Zwischen einer Phase und dem Neutralleiter liegen 230 Volt. Das ist die normale Steckdose.",
        "Zwischen zwei Phasen sind es 400 Volt, nicht 460. Die beiden erreichen ihr Maximum ja nie gleichzeitig. Im Dreieck gerechnet heißt das: 230 mal Wurzel 3. Herd, Wallbox und Kreissäge bekommen so mehr Leistung durch dünnere Kabel. Anschließen darf das nur, wer es gelernt hat."],
      g(el) {
        const p = [[170, 24], [262, 183], [78, 183]], n = [170, 130];
        const s = bild(el, 340, 214, "Sternschaltung mit drei Phasen und Neutralleiter", `
          ${p.map(([x, y], i) => `<path class="ld" d="M${n}L${x} ${y}"/><path class="ld" d="M${x} ${y}L${p[(i + 1) % 3]}"/>`).join("")}
          <path id="an" class="la fett"/>
          ${p.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="17" class="f${"abc"[i]} rand"/>${T(x, y + 5, `L${i + 1}`, `mitte auf${"abc"[i]}`)}`).join("")}
          <circle cx="${n[0]}" cy="${n[1]}" r="15" class="fp rand"/>${T(n[0], n[1] + 5, "N", "mitte")}
          <text id="v" class="gross mitte"></text>`);
        const z = zeile(el);
        wahl(el, ["Phase und N", "Zwei Phasen"], (i) => {
          setze($(s, "#an"), { d: i ? `M${p[0]}L${p[1]}` : `M${p[0]}L${n}` });
          setze($(s, "#v"), i ? { x: 282, y: 96 } : { x: 92, y: 84 });
          $(s, "#v").textContent = i ? "400 V" : "230 V";
          z.innerHTML = i ? "230 · 1,732 ≈ <b>400 V</b>" : "Eine Phase gegen den Neutralleiter: <b>230 V</b>";
        });
      },
    },
  ],
  merk: "Drehstrom sind drei Wechselspannungen, die um je 120 Grad versetzt schwingen. Zusammen ergeben sie immer null und erzeugen im Motor ein Feld, das sich von selbst dreht.",
  frage: {
    f: "Warum liegen zwischen zwei Phasen 400 Volt und nicht 460?",
    a: ["Weil im Kabel 60 Volt verloren gehen", "Weil die Phasen ihr Maximum zu verschiedenen Zeiten haben", "Weil der Neutralleiter einen Teil davon abzieht"],
    r: 1, w: "Die Phasen sind um 120 Grad versetzt. Der größte Unterschied zwischen ihnen ist deshalb nur das 1,73-Fache einer einzelnen.",
  },
  quellen: [
    ["VDE Verlag, Kapitel Drehstrom (Leseprobe)", "https://www.vde-verlag.de/buecher/leseprobe/9783836284172_H-PROBE_01.pdf"],
    ["DGEG: Dreiphasenwechselstrom", "https://dgeg.de/userfiles/Drehstrom_kasten_PDF_Dreiphasenwechselstrom_-_Drehstrom.pdf"],
    ["Wikibooks: Dreiphasen-Wechselstrom", "https://de.wikibooks.org/wiki/Ing:_Grundlagen_der_Elektrotechnik/_Druckversion/_Dreiphasen-Wechselstrom"],
  ],
};
