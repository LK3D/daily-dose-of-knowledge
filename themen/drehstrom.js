import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, kurve, zahl, T } from "../grafik.js";

const TAU = 2 * Math.PI, F = ["a", "b", "c"], rad = (g) => (g * Math.PI) / 180;
const welle = (i) => kurve((x) => 100 - 58 * Math.sin((x / 180) * TAU - (i * TAU) / 3), 10, 190, 50);
export const karte = {
  id: "drehstrom", kat: "technik", titel: "Wie funktionieren drei Phasen?", kurz: "Drehstrom",
  deckel: `<path class="ld" d="M10 100H190"/><path class="lc sehrfett" d="${welle(2)}"/><path class="lb sehrfett" d="${welle(1)}"/><path class="la sehrfett" d="${welle(0)}"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const lampe = (x, y, id) => `<g transform="translate(${x} ${y})"><circle id="${id}" r="34" class="fc" opacity="0"/><circle r="17" class="fp rand"/><circle id="${id}2" r="17" class="fc" opacity="0"/><path class="lt" d="M-6 4L-3 -5L0 4L3 -5L6 4"/><path class="fd rand" d="M-8 16H8V28H-8Z"/></g>`;
const leuchte = (s, id, wert) => { setze($(s, `#${id}`), { opacity: (wert * 0.45).toFixed(2) }); setze($(s, `#${id}2`), { opacity: wert.toFixed(2) }); };
const magnet = (l = 30, b = 11) => `<rect x="0" y="${-b}" width="${l}" height="${2 * b}" class="fa rand"/><rect x="${-l}" y="${-b}" width="${l}" height="${2 * b}" class="fp rand"/>`;
// Die Öffnung der Spule zeigt nach unten und oben, also im Bild immer zum Magneten
const spule = (k = "b") => `<rect x="-26" y="-15" width="52" height="30" rx="6" class="f${k} rand"/><path class="lt" d="M-26 -7H26M-26 0H26M-26 7H26"/>`;
// Pfeil nach links oder rechts, w von -1 bis 1
const schub = (x, y, w, max = 60) => { const L = Math.abs(w) * max, r = w < 0 ? -1 : 1; if (L < 3) return ""; const k = Math.min(14, L); return `M${x} ${y - 4}H${x + r * (L - k)}V${y - 11}L${x + r * L} ${y}L${x + r * (L - k)} ${y + 11}V${y + 4}H${x}Z`; };
// Ein Freund von oben: Kopf und Schultern
const freund = (x, y, w, k, id) => `<g id="${id}" transform="translate(${x} ${y}) rotate(${w})"><ellipse rx="20" ry="9" class="f${k} rand"/><circle r="8" class="fp rand"/></g>`;

export default {
  einstieg: "Am Herd kommen oft drei Stromleitungen an, an der Steckdose nur eine. Warum? Wir fangen ganz vorne an: bei einem Magneten.",
  schaetz: { f: "Wie oft pro Sekunde wechselt der Strom in deiner Steckdose die Richtung?", min: 0, max: 500, schritt: 10, r: 100, e: "Mal", w: "Er läuft 50-mal pro Sekunde hin und wieder zurück, das sind 100 Wechsel. Warum er das tut, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Wie macht ein Magnet Strom?",
      schritte: [
        {
          h: "Strom heißt: Etwas bewegt sich",
          t: ["In jedem Kupferdraht stecken winzige Teilchen, die <b>Elektronen</b>. Sie sind immer da, auch wenn der Draht nirgends angeschlossen ist. Nur laufen sie dann kreuz und quer und bewirken nichts.",
            "Strom fließt erst, wenn etwas sie alle in dieselbe Richtung schiebt. Wie fest geschoben wird, nennt man <b>Spannung</b>. Die Frage ist also nur: Was kann Elektronen schieben?"],
          g(el) {
            const s = bild(el, 340, 120, "Elektronen in einem Draht, rechts eine Lampe", `<g class="zu"></g><rect x="-10" y="38" width="278" height="44" class="fd rand"/><g id="e" class="voll">${Array.from({ length: 11 }, () => `<circle r="7" class="fb rand"/>`).join("")}</g><rect x="262" y="30" width="80" height="60" class="fgp"/>${lampe(300, 54, "l")}`);
            const z = zeile(el), alle = $$(s, "#e circle");
            let v = 0, weg = 0, vorher = 0;
            lauf(el, (t) => { weg += (t - vorher) * v * 14; vorher = t; alle.forEach((c, i) => setze(c, { cx: ((((i * 25.3 + weg) % 278) + 278) % 278 - 8 + (v ? 0 : 1) * 6 * Math.sin(t * 2.2 + i * 2)).toFixed(1), cy: (60 + 10 * Math.sin(i * 2.4) + 4 * Math.sin(t * 2.7 + i * 1.7)).toFixed(1) })); });
            regler(el, { name: "Spannung", min: 0, max: 8, wert: 0, text: (w) => (w === 0 ? "niemand schiebt" : w < 4 ? "leicht" : w < 7 ? "kräftig" : "sehr fest") }, (w) => { v = w; leuchte(s, "l", w / 8); z.innerHTML = w === 0 ? "Die Elektronen zappeln nur herum. <b>Kein Strom.</b>" : "Alle laufen in <b>dieselbe Richtung</b>. Das ist Strom."; });
          },
        },
        {
          h: "Ein bewegter Magnet schiebt",
          t: ["Nimm einen Draht, wickle ihn zu einer Rolle und häng eine kleine Lampe dran. So eine Rolle heißt <b>Spule</b>. Jetzt schieb einen Magneten hindurch: Die Lampe blitzt auf.",
            "Entscheidend ist die Bewegung. Liegt der Magnet still, passiert nichts, egal wie stark er ist. Solange er sich bewegt, schiebt er die Elektronen im Draht an. Je schneller, desto fester."],
          g(el) {
            const s = bild(el, 340, 168, "Magnet, Spule und Lampe", `<path class="lt dick" d="M116 124V152H304V74M180 124V138H292V74"/>${lampe(298, 46, "l")}
              <path class="lb sehrfett" d="M118 62a10 34 0 0 0 0 68M138 62a10 34 0 0 0 0 68M158 62a10 34 0 0 0 0 68M178 62a10 34 0 0 0 0 68"/><g id="m">${magnet(34, 13)}<text x="17" y="5" class="mitte fett aufa">N</text><text x="-17" y="5" class="mitte fett">S</text></g><path class="lb sehrfett" d="M118 62a10 34 0 0 1 0 68M138 62a10 34 0 0 1 0 68M158 62a10 34 0 0 1 0 68M178 62a10 34 0 0 1 0 68"/>`);
            const z = zeile(el);
            let alt = null, hell = 0, vorher = 0, zuletzt = 0;
            const mal = () => { leuchte(s, "l", Math.min(1, hell)); z.innerHTML = hell > 0.12 ? "Der Magnet bewegt sich, die Lampe <b>leuchtet</b>." : "Der Magnet liegt still: <b>kein Strom</b>. Zieh ihn hin und her."; };
            lauf(el, (t) => { const d = t - vorher; vorher = t; if (hell > 0) { hell = Math.max(0, hell - d * 1.8); mal(); } });
            regler(el, { name: "Magnet", min: 0, max: 100, wert: 8, text: () => "" }, (w) => { setze($(s, "#m"), { transform: `translate(${44 + w * 1.98} 96)` }); if (alt !== null) { const j = performance.now(), dt = Math.max(16, j - zuletzt); hell = Math.min(1.25, Math.max(hell, (Math.abs(w - alt) / dt) * 6)); zuletzt = j; } alt = w; mal(); });
          },
        },
        {
          h: "Drehen ist praktischer",
          t: ["Ständig hin und her schieben ist mühsam. Also stellt man den Magneten neben die Spule und dreht ihn. Auch das ist Bewegung, und sie hört nie auf.",
            "Ein Magnet hat zwei Enden, Nordpol und Südpol. Kommt der Nordpol näher, schiebt er die Elektronen in die eine Richtung. Kommt der Südpol näher, geht es in die andere. Bei jeder Umdrehung laufen sie also einmal hin und einmal zurück."],
          g(el) {
            const s = bild(el, 340, 176, "Magnet dreht sich vor einer Spule, darunter zeigt ein Pfeil die Richtung der Elektronen", `<circle cx="92" cy="74" r="58" class="fd"/><g id="m">${magnet(48, 13)}<text x="28" y="5" class="mitte fett aufa">N</text><text x="-28" y="5" class="mitte fett">S</text></g><g transform="translate(186 74) rotate(90)">${spule()}</g><path class="lt dick" d="M201 52H300V150H201V98"/><rect x="206" y="128" width="88" height="44" rx="8" class="fgp"/><path class="lt dick" d="M201 150H300"/><path id="p" class="fa rand"/>`);
            const z = zeile(el);
            regler(el, { name: "Drehung", min: 0, max: 360, schritt: 5, wert: 60, text: (w) => `${w}°` }, (w) => {
              const k = Math.sin(rad(w));
              setze($(s, "#m"), { transform: `translate(92 74) rotate(${w})` }); setze($(s, "#p"), { d: schub(250, 150, k, 44) });
              z.innerHTML = Math.abs(k) < 0.1 ? `Der ${Math.abs(w - 180) < 10 ? "Südpol" : "Nordpol"} steht genau davor: kurze Pause, die <b>Richtung wechselt</b>.` : k > 0 ? "Der <b>Südpol</b> kommt näher: Die Elektronen laufen nach rechts." : "Der <b>Nordpol</b> kommt näher: Die Elektronen laufen nach links.";
            });
            zeile(el, "Am stärksten ist der Schub, wenn der Magnet quer steht. Dann nähert sich der nächste Pol am schnellsten.");
          },
        },
        {
          h: "Das Hin und Her als Welle",
          t: ["Zeichnet man auf, wie fest gerade geschoben wird, entsteht eine Welle. Oben heißt: nach rechts. Unten heißt: nach links. In der Mitte ist kurz Pause.",
            "Strom, der so hin und her läuft, heißt <b>Wechselstrom</b>. Genau der kommt aus deiner Steckdose, mit 50 Wellen pro Sekunde. Für unser Auge ist das viel zu schnell, darum siehst du einer Lampe nichts davon an."],
          g(el) {
            const x0 = 122, x1 = 332, m = 74, y = (g) => m - 52 * Math.sin(rad(g)), x = (g) => x0 + (g / 720) * (x1 - x0);
            const s = bild(el, 340, 150, "Magnet links zeichnet beim Drehen rechts eine Welle", `<circle cx="52" cy="74" r="46" class="fd"/><g id="m">${magnet(38, 11)}<text x="22" y="5" class="mitte fett aufa">N</text><text x="-22" y="5" class="mitte fett">S</text></g><g transform="translate(109 74) rotate(90) scale(.62)">${spule()}</g><path class="ld" d="M${x0} ${m}H${x1}"/>${T(x1, 14, "nach rechts", "klein ende")}${T(x1, 146, "nach links", "klein ende")}<path id="w" class="la fett"/><circle id="d" r="7" class="fa rand voll"/>`);
            const z = zeile(el);
            regler(el, { name: "Umdrehungen", min: 0, max: 720, schritt: 10, wert: 250, text: (w) => zahl(w / 360, 1) }, (w) => {
              setze($(s, "#m"), { transform: `translate(52 74) rotate(${w})` }); setze($(s, "#w"), { d: w ? kurve((q) => y(((q - x0) / (x1 - x0)) * 720), x0, x(w), Math.max(4, Math.round(w / 9))) : "" }); setze($(s, "#d"), { cx: x(w), cy: y(w) });
              z.innerHTML = w < 360 ? "Jede Umdrehung zeichnet <b>eine ganze Welle</b>." : w < 720 ? "Eine Welle ist fertig, die nächste läuft." : "<b>Zwei Umdrehungen, zwei Wellen.</b> In der Steckdose sind es 50 pro Sekunde.";
            });
          },
        },
        {
          h: "Dieselbe Maschine läuft auch umgekehrt",
          t: ["Magnet plus Spule, das ist die ganze Maschine. Dreht jemand den Magneten, kommt Strom heraus. Dann heißt sie <b>Generator</b>. In einem Kraftwerk dreht zum Beispiel Wasser.",
            "Schickst du umgekehrt Wechselstrom in die Spule, wird sie selbst zum Magneten. Sie zieht abwechselnd Nordpol und Südpol an und hält den anderen so in Drehung. Dann heißt dieselbe Maschine <b>Motor</b>. Was ist also zuerst da? Beim Generator die Bewegung, beim Motor der Strom."],
          g(el) {
            const s = bild(el, 340, 190, "Dieselbe Maschine als Generator oder Motor", `
              <rect x="112" y="26" width="116" height="116" rx="12" class="fd rand"/><circle cx="170" cy="92" r="36" class="fp rand"/><g transform="translate(170 42)">${spule()}</g><g id="m">${magnet(30, 9)}</g>
              <path class="la fett" d="M78 84H104M95 75L104 84L95 93M236 84H262M253 75L262 84L253 93"/>
              <g id="g"><g transform="translate(38 84)"><g id="r"><circle r="26" class="fp rand"/><path class="lt dick" d="M-26 0H26M0 -26V26M-18 -18L18 18M-18 18L18 -18"/></g><path class="lb dick" d="M-34 34q8 -6 17 0t17 0 17 0 17 0"/></g>${lampe(300, 80, "l")}</g>
              <g id="n"><rect x="12" y="58" width="52" height="52" rx="8" class="fp rand"/><circle cx="38" cy="84" r="19" class="fd rand"/><circle cx="31" cy="84" r="4" class="fl"/><circle cx="45" cy="84" r="4" class="fl"/><g transform="translate(300 84)"><circle r="32" class="fp rand"/><g id="v">${[0, 120, 240].map((w) => `<ellipse cx="0" cy="-15" rx="9" ry="14" class="fb rand" transform="rotate(${w})"/>`).join("")}<circle r="5" class="fl"/></g></g></g>
              <text id="t0" x="38" y="164" class="mitte fett"></text><text id="t1" x="38" y="182" class="klein mitte">1. zuerst</text><text id="t2" x="302" y="164" class="mitte fett"></text><text id="t3" x="302" y="182" class="klein mitte">2. danach</text>${T(170, 164, "immer gleich", "klein mitte")}`);
            const z = zeile(el);
            let motor = 0;
            lauf(el, (t) => { const w = (t * 110) % 360; setze($(s, "#m"), { transform: `translate(170 92) rotate(${w})` }); setze($(s, "#r"), { transform: `rotate(${w})` }); setze($(s, "#v"), { transform: `rotate(${w})` }); });
            leuchte(s, "l", 0.9);
            wahl(el, ["Generator", "Motor"], (i) => { motor = i; setze($(s, "#g"), { opacity: motor ? 0 : 1 }); setze($(s, "#n"), { opacity: motor ? 1 : 0 }); $(s, "#t0").textContent = motor ? "Strom" : "Bewegung"; $(s, "#t2").textContent = motor ? "Bewegung" : "Strom"; z.innerHTML = motor ? "Strom hinein, <b>Bewegung heraus</b>. So läuft ein Ventilator." : "Bewegung hinein, <b>Strom heraus</b>. So arbeitet ein Wasserkraftwerk."; });
            zeile(el, "Vereinfacht. Echte Maschinen haben mehrere Spulen, dazu mehr in Teil 2.");
          },
        },
      ],
      merk: "Ein Magnet, der sich vor einer Spule dreht, schiebt die Elektronen im Draht hin und her. Das ist Wechselstrom. Umgekehrt dreht Wechselstrom einen Magneten.",
      frage: { f: "Ein starker Magnet liegt ganz still in einer Spule. Leuchtet die Lampe?", a: ["Ja, weil der Magnet so stark ist", "Nein, weil sich nichts bewegt", "Ja, aber nur ganz schwach"], r: 1, w: "Es kommt nur auf die Bewegung an. Erst wenn sich der Magnet oder die Spule bewegt, werden die Elektronen angeschoben." },
    },
    {
      titel: "Warum drei statt einer?",
      schritte: [
        {
          h: "Wer allein schiebt, macht Pausen",
          t: ["Stell dir ein Karussell am Spielplatz vor, mit zwei Griffen. Du stehst daneben und schiebst jedes Mal an, wenn ein Griff bei dir vorbeikommt. Dazwischen musst du warten.",
            "Das Karussell bekommt also Stöße: Schub, Pause, Schub, Pause. Mit der Stromwelle aus Teil 1 ist es genauso: Hin und Zurück sind die zwei Griffe, dazwischen ist kurz gar keine Kraft da. Einer Lampe macht das nichts. Ein großer Motor würde rütteln."],
          g(el) {
            const s = bild(el, 340, 180, "Karussell von oben mit einem Freund, daneben ein Balken für den Schub", `<circle cx="120" cy="98" r="62" class="fd rand"/><g id="k"><path class="lt fett" d="M-62 0H62"/><circle cx="-58" r="8" class="fc rand voll"/><circle cx="58" r="8" class="fc rand voll"/></g>${freund(120, 18, 0, "a", "f0")}<rect x="262" y="20" width="40" height="130" rx="6" class="fd rand"/><rect id="b" x="262" width="40" class="fa rand"/>${T(282, 170, "Schub", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Drehung", min: 0, max: 360, schritt: 5, wert: 90, text: (w) => `${w}°` }, (w) => { const k = Math.sin(rad(w)) ** 2, h = 130 * k; setze($(s, "#k"), { transform: `translate(120 98) rotate(${w})` }); setze($(s, "#b"), { y: 150 - h, height: Math.max(0.1, h) }); z.innerHTML = k > 0.75 ? "Ein Griff ist bei dir: <b>volle Kraft</b>." : k < 0.2 ? "Kein Griff in der Nähe: <b>Pause</b>." : "Der Griff ist ein Stück weg: <b>wenig Kraft</b>."; });
          },
        },
        {
          h: "Drei Freunde wechseln sich ab",
          t: ["Hol dir Hilfe. Stellt sich ein zweiter Freund genau gegenüber, bringt das überraschend wenig: Ihr habt beide gleichzeitig einen Griff und beide gleichzeitig Pause.",
            "Mit drei Freunden, gleichmäßig im Kreis verteilt, klappt es. Hat einer Pause, schieben die anderen zwei. Zählst du alle zusammen, ist der Schub in jedem Moment gleich groß. Das Karussell läuft ruhig dahin."],
          g(el) {
            const s = bild(el, 340, 236, "Karussell mit ein bis drei Freunden, daneben der gesamte Schub", `<circle cx="108" cy="116" r="58" class="fd rand"/><g id="k"><path class="lt fett" d="M-58 0H58"/><circle cx="-54" r="8" class="fc rand voll"/><circle cx="54" r="8" class="fc rand voll"/></g><g id="f"></g><g id="b"></g><rect x="252" y="20" width="48" height="156" rx="6" fill="none" class="rand"/>${T(276, 196, "alle zusammen", "klein mitte")}`);
            const z = zeile(el);
            let n = 3, w = 40;
            const mal = () => {
              const ort = n === 2 ? [0, 180] : [0, 120, 240], k = ort.slice(0, n).map((p) => Math.sin(rad(w - p)) ** 2);
              setze($(s, "#k"), { transform: `translate(108 116) rotate(${w})` });
              $(s, "#f").innerHTML = ort.slice(0, n).map((p, i) => freund(108 + 78 * Math.sin(rad(p)), 116 - 78 * Math.cos(rad(p)), p, F[i], `f${i}`)).join("");
              let y = 176; $(s, "#b").innerHTML = k.map((v, i) => { const h = v * 72; y -= h; return h < 0.5 ? "" : `<rect x="252" y="${y.toFixed(1)}" width="48" height="${h.toFixed(1)}" class="f${F[i]} rand"/>`; }).join("");
              z.innerHTML = n === 3 ? "Die Anteile ändern sich, aber die <b>Höhe bleibt immer gleich</b>. Dreh weiter und schau." : n === 2 ? "Beide schieben <b>im selben Moment</b>. Die Pausen bleiben." : "Einer allein: mal viel, mal <b>gar nichts</b>.";
            };
            wahl(el, ["1", "2", "3"], (i) => { n = i + 1; mal(); }, 2);
            regler(el, { name: "Drehung", min: 0, max: 360, schritt: 5, wert: 40, text: (v) => `${v}°` }, (v) => { w = v; mal(); });
          },
        },
        {
          h: "Aus Freunden werden Spulen",
          t: ["Jetzt tauschen wir aus: Jeder Freund wird eine Spule, das Karussell wird der drehende Magnet. So ist ein Generator im Kraftwerk aufgebaut. Nur schiebt hier umgekehrt der Magnet: reihum die Elektronen in jeder Spule.",
            "Jede der drei Spulen hat ihren eigenen Draht und liefert ihre eigene Stromwelle. So einen Draht mit seiner Welle nennt man <b>Phase</b>. Mehr steckt hinter dem Wort nicht. Auf Plänen heißen die drei L1, L2 und L3."],
          g(el) {
            const s = bild(el, 340, 214, "Karussell mit Freunden oder Magnet mit Spulen", `<circle cx="170" cy="112" r="64" class="fd rand"/><g id="d"></g><g id="p"></g>`);
            const z = zeile(el);
            let was = 0;
            lauf(el, (t) => setze($(s, "#d"), { transform: `translate(170 112) rotate(${(t * 70 + 40) % 360})` }));
            wahl(el, ["Spielplatz", "Generator"], (i) => {
              was = i;
              $(s, "#d").innerHTML = was ? `${magnet(46, 13)}<text x="27" y="5" class="mitte fett aufa">N</text><text x="-27" y="5" class="mitte fett">S</text>` : `<path class="lt fett" d="M-62 0H62"/><circle cx="-58" r="8" class="fc rand voll"/><circle cx="58" r="8" class="fc rand voll"/>`;
              $(s, "#p").innerHTML = [0, 120, 240].map((w, j) => { const x = 170 + 84 * Math.sin(rad(w)), y = 112 - 84 * Math.cos(rad(w)); return was ? `<g transform="translate(${x} ${y}) rotate(${w})">${spule(F[j])}</g>${T([222, 292, 48][j], [32, 162, 162][j], `L${j + 1}`, "mitte fett")}` : freund(x, y, w, F[j], `f${j}`); }).join("");
              z.innerHTML = was ? "Drei Spulen, drei Drähte, <b>drei Phasen</b>." : "Drei Freunde schieben <b>reihum</b> an.";
            });
          },
        },
        {
          h: "Drei Wellen, eine nach der anderen",
          t: ["Der Magnet kommt zuerst an der ersten Spule vorbei, dann an der zweiten, dann an der dritten. Deshalb beginnen auch die Wellen nacheinander, jede eine Dritteldrehung später.",
            "Eine ganze Drehung hat 360 Grad, ein Drittel davon sind 120. Darum liest man überall: Die Phasen sind um <b>120 Grad versetzt</b>. Gemeint ist nur: Sie kommen schön gleichmäßig hintereinander."],
          g(el) {
            const y = [44, 104, 164], x0 = 168, x1 = 330;
            const s = bild(el, 340, 208, "Magnet zwischen drei Spulen, daneben entstehen drei Wellen", `<circle cx="76" cy="104" r="46" class="fd rand"/><g id="m">${magnet(36, 11)}<text x="21" y="5" class="mitte fett aufa">N</text><text x="-21" y="5" class="mitte fett">S</text></g>${[0, 120, 240].map((w, j) => `<g transform="translate(${76 + 58 * Math.sin(rad(w))} ${104 - 58 * Math.cos(rad(w))}) rotate(${w}) scale(.72)">${spule(F[j])}</g>`).join("")}${y.map((v, j) => `<path class="ld" d="M${x0} ${v}H${x1}"/><path id="w${j}" class="l${F[j]} fett"/><circle id="d${j}" r="6" class="f${F[j]} rand voll"/>${T(x0 - 6, v - 10, `L${j + 1}`, "klein ende fett")}`).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Drehung", min: 0, max: 720, schritt: 10, wert: 300, text: (w) => `${w}°` }, (w) => {
              setze($(s, "#m"), { transform: `translate(76 104) rotate(${w - 90})` }); const ende = x0 + (w / 720) * (x1 - x0);
              y.forEach((v, j) => { const f = (q) => { const g = ((q - x0) / (x1 - x0)) * 720 - j * 120; return g < 0 ? v : v - 24 * Math.sin(rad(g)); }; setze($(s, `#w${j}`), { d: w ? kurve(f, x0, ende, Math.max(6, Math.round(w / 8))) : "" }); setze($(s, `#d${j}`), { cx: ende, cy: f(ende) }); });
              z.innerHTML = w < 120 ? "Zuerst beginnt nur die Welle von <b>L1</b>." : w < 240 ? "Nach einer Dritteldrehung startet <b>L2</b>." : "Nach zwei Dritteln kommt auch <b>L3</b> dazu.";
            });
            zeile(el, "Vereinfacht ab dem Start gezeichnet. Im Betrieb laufen alle drei ständig.");
          },
        },
        {
          h: "Darum heißt es Drehstrom",
          t: ["Erinnere dich an Teil 1: Mit Strom wird eine Spule zum Magneten. Schickst du die drei Phasen in einen Motor mit drei Spulen, wird zuerst die erste stark, dann die zweite, dann die dritte, und wieder von vorne.",
            "Die Anziehung wandert also im Kreis, und der Magnet in der Mitte läuft einfach hinterher. Er dreht sich gleichmäßig, ohne Rütteln. Strom, der von selbst etwas dreht: <b>Drehstrom</b>."],
          g(el) {
            const s = bild(el, 340, 204, "Drei Spulen werden reihum stark und ziehen den Magneten im Kreis", `<circle cx="170" cy="108" r="52" class="fd rand"/><g id="m">${magnet(42, 12)}<text x="25" y="5" class="mitte fett aufa">N</text><text x="-25" y="5" class="mitte fett">S</text></g>${[0, 120, 240].map((w, j) => `<g transform="translate(${170 + 76 * Math.sin(rad(w))} ${108 - 76 * Math.cos(rad(w))}) rotate(${w})"><rect id="h${j}" x="-36" y="-25" width="72" height="50" rx="14" class="f${F[j]}"/>${spule(F[j])}</g>`).join("")}`);
            const z = zeile(el);
            let v = 3, w = 0, vorher = 0;
            lauf(el, (t) => { w += (t - vorher) * v * 24; vorher = t; setze($(s, "#m"), { transform: `translate(170 108) rotate(${(w - 102).toFixed(1)})` }); [0, 120, 240].forEach((p, j) => setze($(s, `#h${j}`), { opacity: (0.65 * Math.max(0, Math.cos(rad(w - p)))).toFixed(2) })); });
            regler(el, { name: "Tempo", min: 0, max: 8, wert: 3, text: (x) => (x === 0 ? "Stillstand" : x < 4 ? "langsam" : "schnell") }, (x) => { v = x; z.innerHTML = x === 0 ? "Die Wellen stehen, also <b>steht auch der Motor</b>." : "Die leuchtende Spule zieht gerade am stärksten. Der <b>Magnet läuft hinterher</b>."; });
            zeile(el, "Stark verlangsamt und vereinfacht gezeichnet.");
          },
        },
      ],
      merk: "Drei Phasen sind drei Stromwellen auf drei Drähten, die gleichmäßig hintereinander kommen. Hat eine Pause, schieben die anderen. So läuft ein Motor ohne Rütteln.",
      frage: { f: "Drei Freunde schieben das Karussell. Einer geht heim, die anderen bleiben, wo sie sind. Was passiert?", a: ["Nichts, die anderen zwei gleichen es aus", "Das Karussell bekommt gar keinen Schub mehr", "Der Schub schwankt wieder"], r: 2, w: "Immer wenn der dritte Freund dran wäre, fehlt sein Anteil. Ganz weg ist der Schub nie, aber er ist nicht mehr gleichmäßig. Auch ein Motor läuft unruhig, wenn ihm eine Phase fehlt." },
    },
    {
      titel: "Was kommt daheim an?",
      schritte: [
        {
          h: "Strom braucht einen Rückweg",
          t: ["In Teil 2 hatte jede Phase einen einzigen Draht. Das allein reicht nicht, denn Strom läuft nur im Kreis. Führt ein Draht zur Lampe, muss auch einer zurückführen. Fehlt er, stauen sich die Elektronen sofort, und nichts bewegt sich mehr.",
            "Deshalb hat jeder Stecker zwei Stifte: einen für den Hinweg, einen für den Rückweg. Bei Wechselstrom tauschen die beiden ständig die Rollen, aber es braucht trotzdem immer beide."],
          g(el) {
            const s = bild(el, 340, 168, "Generator, Lampe und Drähte", `<circle cx="52" cy="84" r="34" class="fd rand"/><g transform="translate(52 84) scale(.62)">${magnet(40, 13)}</g><path class="lt dick" d="M52 50V26H284V58"/><path id="r" class="lt dick" d="M284 90V142H52V118"/><g id="e" class="voll"></g>${lampe(284, 62, "l")}<path id="x" class="la fett" d="M160 132L180 152M180 132L160 152"/>`);
            const z = zeile(el);
            let zu = 1, weg = 0, vorher = 0;
            const P = [[52, 26], [284, 26], [284, 142], [52, 142]], L = [232, 116, 232, 116], U = 696;
            const ort = (d) => { d = ((d % U) + U) % U; for (let i = 0; i < 4; i++) { if (d <= L[i]) { const a = P[i], b = P[(i + 1) % 4], q = d / L[i]; return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q]; } d -= L[i]; } };
            $(s, "#e").innerHTML = Array.from({ length: 12 }, () => `<circle r="5" class="fb rand"/>`).join("");
            lauf(el, (t) => { if (zu) weg += (t - vorher) * 60; vorher = t; $$(s, "#e circle").forEach((c, i) => { const [x, y] = ort(i * 58 + weg), weg2 = (!zu && (y > 140 || (x === 284 && y > 40))) || (x === 284 && y < 100 && y > 30) || (x === 52 && y > 48 && y < 120); setze(c, { cx: x.toFixed(1), cy: y.toFixed(1), opacity: weg2 ? 0 : 1 }); }); });
            wahl(el, ["Hin und zurück", "Nur hin"], (i) => { zu = !i; setze($(s, "#r"), { opacity: zu ? 1 : 0.15 }); setze($(s, "#x"), { opacity: zu ? 0 : 1 }); leuchte(s, "l", zu ? 0.9 : 0); z.innerHTML = zu ? "Der Kreis ist geschlossen, die Lampe <b>leuchtet</b>." : "Der Rückweg fehlt, <b>alles steht</b>."; });
            zeile(el, "Der Einfachheit halber laufen die Elektronen hier nur in eine Richtung.");
          },
        },
        {
          h: "Drei Phasen sparen den Rückweg",
          t: ["Bei drei Phasen würde man sechs Drähte erwarten, drei hin und drei zurück. Es reichen aber drei. Denn während der Strom auf einem Draht hinläuft, läuft er auf den anderen gerade zurück.",
            "Ziehen alle drei Phasen gleich viel, geht sich das in jedem Moment genau aus: zusammen immer null. Deshalb hängen an den großen Strommasten die Drähte meist in Dreiergruppen."],
          g(el) {
            const y = [44, 98, 152];
            const s = bild(el, 340, 184, "Drei Drähte mit Pfeilen, die zusammen null ergeben", `${y.map((v, i) => `<path class="lt" d="M34 ${v}H300"/>${T(26, v + 5, `L${i + 1}`, "ende fett")}<path id="p${i}" class="f${F[i]} rand"/><text id="z${i}" x="336" y="${v + 5}" class="ende fett"></text>`).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 360, schritt: 5, wert: 90, text: () => "" }, (w) => {
              const v = [0, 120].map((p) => Math.round(10 * Math.sin(rad(w - p)))); v.push(-v[0] - v[1]);
              v.forEach((k, i) => { setze($(s, `#p${i}`), { d: schub(166, y[i], k / 10, 104) }); $(s, `#z${i}`).textContent = `${k > 0 ? "+" : k < 0 ? "−" : ""}${Math.abs(k)}`; });
              z.innerHTML = `Zusammengezählt: ${v.map((k, i) => `${i ? (k < 0 ? " − " : " + ") : k < 0 ? "−" : ""}${Math.abs(k)}`).join("")} = <b>0</b>`;
            });
            zeile(el, "Plus heißt hin, minus heißt zurück. Gerundete Werte.");
          },
        },
        {
          h: "Vier Drähte kommen ins Haus",
          t: ["Daheim zieht fast nie jede Phase gleich viel. Hier läuft der Fernseher, dort nur eine Lampe. Was sich nicht ausgleicht, fließt über einen vierten Draht zurück, den <b>Neutralleiter</b>, kurz N.",
            "Eine normale Steckdose bekommt davon nur zwei: eine Phase und N. Welche Phase, wird im Haus aufgeteilt. Der Elektroherd braucht viel Kraft und wird oft an alle drei angeschlossen."],
          g(el) {
            const g = [["Lampe", [0], "L1 und N. Eine Phase reicht völlig."], ["Fernseher", [1], "L2 und N. Auch hier reicht eine Phase, nur eben eine andere."], ["Herd", [0, 1, 2], "Alle drei Phasen und N. Jede übernimmt einen Teil vom Herd."]];
            const s = bild(el, 340, 214, "Haus mit Lampe, Fernseher und Herd, darunter vier Drähte", `<path class="fd" d="M20 84L170 10L320 84V126H20Z"/><path class="lt dick" d="M10 88L170 8L330 88"/>
              <g class="q"><rect x="30" y="52" width="86" height="76" fill="none" pointer-events="all"/><path class="lt dick" d="M74 66V82"/><path class="fp rand flaeche" d="M54 106L64 82H84L94 106Z"/></g>
              <g class="q"><rect x="122" y="42" width="96" height="86" fill="none" pointer-events="all"/><rect x="134" y="66" width="72" height="44" rx="4" class="fp rand flaeche"/><path class="lt dick" d="M170 110V120M154 120H186"/></g>
              <g class="q"><rect x="226" y="52" width="88" height="76" fill="none" pointer-events="all"/><rect x="242" y="74" width="54" height="50" rx="4" class="fp rand flaeche"/><rect x="250" y="92" width="38" height="24" rx="3" class="fd rand"/><path class="lt dick" d="M249 83H253M260 83H264M274 83H278M285 83H289"/></g>
              ${["L1", "L2", "L3", "N"].map((n, i) => `<path id="d${i}" class="lt" d="M40 ${146 + i * 19}H326"/>${T(32, 151 + i * 19, n, "klein ende fett")}`).join("")}<g id="v"></g>`);
            const z = zeile(el), X = [74, 170, 269];
            const nimm = (i) => {
              $$(s, ".flaeche").forEach((f, j) => setze(f, { class: `${i === j ? "fc" : "fp"} rand flaeche` }));
              [0, 1, 2, 3].forEach((d) => { const an = d === 3 || g[i][1].includes(d); setze($(s, `#d${d}`), { class: an ? (d === 3 ? "lt fett" : `l${F[d]} fett`) : "ld" }); });
              const alle = [...g[i][1], 3]; $(s, "#v").innerHTML = alle.map((d, k) => { const x = X[i] + (k - (alle.length - 1) / 2) * 12; return `<path class="${d === 3 ? "lt" : `l${F[d]}`} dick" d="M${x} 126V${146 + d * 19}"/><circle cx="${x}" cy="${146 + d * 19}" r="4" class="${d === 3 ? "fl" : `f${F[d]}`} voll"/>`; }).join("");
              z.innerHTML = `<b>${g[i][0]}:</b> ${g[i][2]}`;
            };
            tippbar(s, ".q", nimm); nimm(0);
            zeile(el, "Tipp die Geräte an. Zusätzlich gibt es den gelb-grünen Schutzleiter, hier weggelassen.");
          },
        },
        {
          h: "Woher die 400 Volt kommen",
          t: ["Zwischen einer Phase und N liegen 230 <b>Volt</b>. Volt misst, wie fest geschoben wird. Zwischen zwei Phasen sind es 400. Warum nicht das Doppelte?",
            "Denk an zwei Lifte, die versetzt auf und ab fahren. N ist die Mitte. Das Doppelte gäbe es nur, wenn einer ganz oben und der andere ganz unten wäre. Sie sind aber nur um ein Drittel versetzt. So ist ihr Abstand höchstens 1,73-mal der Weg von der Mitte nach oben. 230 mal 1,73 ist rund 400."],
          g(el) {
            const m = 92, A = 44, s = bild(el, 340, 188, "Zwei Lifte fahren versetzt auf und ab, der Abstand wird gemessen", `<path class="ld" d="M14 ${m}H232"/>${T(8, m - 6, "N", "klein fett")}<path class="lt" d="M70 30V156M150 30V156"/><rect id="l0" x="48" width="44" height="20" rx="4" class="fa rand"/><rect id="l1" x="128" width="44" height="20" rx="4" class="fb rand"/><text id="n0" x="70" class="klein mitte fett aufa">L1</text><text id="n1" x="150" class="klein mitte fett aufb">L2</text><path id="h" class="lt punktiert"/><path class="ld sehrfett" d="M248 ${m - A}V${m + A}"/><path id="d" class="lc sehrfett"/>${T(270, 20, "Abstand", "klein mitte")}<text id="t" x="302" y="${m + 6}" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            let max = 0;
            regler(el, { name: "Zeit", min: 0, max: 360, schritt: 5, wert: 30, text: () => "" }, (w) => {
              const a = m - A * Math.sin(rad(w)), b = m - A * Math.sin(rad(w - 120)), d = Math.abs(a - b) / A; max = Math.max(max, d);
              [[a, 0], [b, 1]].forEach(([y, i]) => { setze($(s, `#l${i}`), { y: y - 10 }); setze($(s, `#n${i}`), { y: y + 4 }); });
              setze($(s, "#h"), { d: `M92 ${a}H240M172 ${b}H240` }); setze($(s, "#d"), { d: `M248 ${a}V${b}` });
              $(s, "#t").textContent = `${zahl(d, 2)}×`;
              z.innerHTML = `Größter Abstand bisher: <b>${zahl(max, 2)}-mal</b> so weit, wie ein Lift von der Mitte wegkommt.${max > 1.72 ? " Mehr wird es nie." : " Fahr weiter."}`;
            });
            zeile(el, "Der graue Balken wäre das Doppelte. 230 und 400 Volt sind Mittelwerte, die Spitzen liegen höher. Das Verhältnis ist dasselbe.");
          },
        },
        {
          h: "Wofür das gut ist",
          t: ["Ein Draht verträgt nur begrenzt viel Strom, sonst wird er heiß. Wer mehr Kraft braucht, nimmt also nicht einen dickeren Draht, sondern alle drei Phasen gleichzeitig.",
            "Das bringt die dreifache Leistung. Darum hängen Herd, Kreissäge und die Ladestation fürs Elektroauto oft am <b>Starkstrom</b>, so nennt man daheim den Anschluss mit drei Phasen. Anschließen darf ihn nur, wer es gelernt hat."],
          g(el) {
            const s = bild(el, 340, 168, "Elektroauto lädt an einer oder drei Phasen", `<path class="lt dick" d="M6 146H334"/><rect x="18" y="40" width="40" height="62" rx="7" class="fd rand"/><path class="fc rand" d="M40 48L28 74H37L33 94L49 66H39Z"/><path class="lt dick" d="M38 102V146"/><g id="k"></g>
              <path class="fb rand" d="M118 128V104Q120 94 134 92L160 64Q166 58 176 58H236Q246 58 252 66L272 92L304 98Q318 102 318 114V128Z"/><path class="fp rand" d="M150 90L170 70H200V90ZM208 70H234L252 90H208Z"/><circle cx="160" cy="130" r="17" class="fl"/><circle cx="160" cy="130" r="7" class="fp"/><circle cx="276" cy="130" r="17" class="fl"/><circle cx="276" cy="130" r="7" class="fp"/>
              <rect x="150" y="14" width="140" height="28" rx="6" class="fp rand"/><rect x="290" y="22" width="6" height="12" class="fl"/><rect id="a" x="153" y="17" height="22" rx="4" class="fa"/><text id="p" x="220" y="33" class="mitte fett hof"></text>`);
            const z = zeile(el);
            let n = 1, h = 4;
            const mal = () => { const kw = n ? 11 : 3.7, v = Math.min(1, (kw * h) / 50); setze($(s, "#a"), { width: Math.max(0.1, 134 * v) }); $(s, "#p").textContent = `${Math.round(v * 100)} %`; $(s, "#k").innerHTML = (n ? [0, 1, 2] : [0]).map((i) => `<path class="l${F[i]} fett" d="M58 ${62 + i * 9}C86 ${62 + i * 9} 84 ${104 + i * 7} 119 ${106 + i * 7}"/>`).join(""); z.innerHTML = v >= 1 ? "<b>Voll.</b>" : `Nach ${h} ${h === 1 ? "Stunde" : "Stunden"} sind <b>${Math.round(v * 100)} Prozent</b> im Akku.`; };
            wahl(el, ["Eine Phase", "Drei Phasen"], (i) => { n = i; mal(); });
            regler(el, { name: "Ladezeit", min: 0, max: 14, wert: 4, text: (x) => `${x} h` }, (x) => { h = x; mal(); });
            zeile(el, "Rechenbeispiel: 16 Ampere je Phase, also 3,7 oder 11 Kilowatt, und ein Akku mit 50 Kilowattstunden. Ohne Ladeverluste.");
          },
        },
      ],
      paare: [["Phase", "Ein Draht mit seiner eigenen Stromwelle"], ["Neutralleiter", "Nimmt zurück, was sich nicht ausgleicht"], ["230 Volt", "Zwischen einer Phase und N"], ["400 Volt", "Zwischen zwei Phasen"]],
      merk: "Ins Haus kommen drei Phasen und der Neutralleiter. Eine Steckdose nutzt eine Phase mit 230 Volt. Große Geräte nutzen alle drei und bekommen so die dreifache Leistung.",
      frage: { f: "Warum sind es zwischen zwei Phasen 400 Volt und nicht 460?", a: ["Weil auf dem Weg durchs Kabel etwas verloren geht", "Weil nie eine ganz oben und eine ganz unten ist", "Weil der Neutralleiter einen Teil davon wegnimmt"], r: 1, w: "Ist eine Phase ganz oben, ist die andere nur ein Stück unter der Mitte. Darum wird der Abstand nie doppelt so groß, sondern höchstens 1,73-mal." },
    },
  ],
  quellen: [
    ["VDE Verlag, Kapitel Drehstrom (Leseprobe)", "https://www.vde-verlag.de/buecher/leseprobe/9783836284172_H-PROBE_01.pdf"],
    ["DGEG: Dreiphasenwechselstrom", "https://dgeg.de/userfiles/Drehstrom_kasten_PDF_Dreiphasenwechselstrom_-_Drehstrom.pdf"],
    ["Wikibooks: Dreiphasen-Wechselstrom", "https://de.wikibooks.org/wiki/Ing:_Grundlagen_der_Elektrotechnik/_Druckversion/_Dreiphasen-Wechselstrom"],
    ["Schub, Abstand und Ladezeit: eigene Rechnung", ""],
  ],
};
