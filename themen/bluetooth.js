import { $, $$, bild, zeile, regler, wahl, knopf, lauf, kurve, setze, zahl, T } from "../grafik.js";

export default {
  einstieg: "Kopfhörer auf, und die Musik kommt einfach aus der Luft. Dabei springt die Verbindung ständig zwischen Frequenzen hin und her, ohne dass du etwas merkst.",
  schritte: [
    {
      h: "Nullen und Einsen per Funk",
      t: ["Bluetooth ist Funk auf kurze Distanz, im selben Bereich wie viele WLAN-Geräte: bei 2,4 Gigahertz. Die Welle schwingt also rund 2,4 Milliarden Mal pro Sekunde.",
        "Musik besteht am Ende aus Nullen und Einsen. Für eine Eins schwingt die Welle ein kleines bisschen schneller, für eine Null ein bisschen langsamer. Der Empfänger achtet nur auf diesen Unterschied. Tipp auf die Bits."],
      g(el) {
        const bits = [1, 0, 1, 1, 0, 0];
        const s = bild(el, 340, 156, "Bitfolge und die dazugehörige Funkwelle", `${bits.map((_, i) => `<path class="ld" d="M${20 + i * 50} 8V148"/>`).join("")}<path class="ld" d="M320 8V148"/><path id="w" class="la dick"/><g id="b"></g>`);
        const mal = () => {
          let ph = 0; const p = [];
          for (let x = 20; x <= 320; x += 0.5) { const b = bits[Math.min(5, Math.floor((x - 20) / 50))]; ph += b ? 0.5 : 0.25; p.push(`${x === 20 ? "M" : "L"}${x} ${(100 - 36 * Math.sin(ph / 1)).toFixed(1)}`); }
          setze($(s, "#w"), { d: p.join("") });
          $(s, "#b").innerHTML = bits.map((b, i) => `<g class="tipp" data-i="${i}" role="button" tabindex="0" aria-label="Bit ${i + 1} ist ${b}"><rect x="${23 + i * 50}" y="8" width="44" height="44" rx="6" class="${b ? "fa" : "fd"} rand"/>${T(45 + i * 50, 39, b, `gross mitte ${b ? "aufa" : ""}`)}</g>`).join("");
          $$(s, ".tipp").forEach((k) => { const um = () => { bits[k.dataset.i] ^= 1; mal(); }; k.addEventListener("click", um); k.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); um(); } }); });
        };
        mal();
        zeile(el, "Stark übertrieben gezeichnet. In echt ist der Unterschied winzig.");
      },
    },
    {
      h: "1600 Sprünge pro Sekunde",
      t: ["Auf 2,4 Gigahertz ist viel los: WLAN, Funkmäuse, sogar die Mikrowelle stört. Bluetooth weicht aus, indem es ständig den Kanal wechselt. Das klassische Bluetooth hat 79 Kanäle und springt bis zu 1600-mal pro Sekunde.",
        "Dabei merkt es sich, wo gestört wird, und lässt diese Kanäle aus. Geht doch ein Päckchen verloren, kommt es auf einem anderen Kanal noch einmal."],
      g(el) {
        const N = 24, folge = (k) => (k * 17 + ((k * k) % 11) * 5) % N, belegt = (c) => c >= 8 && c <= 14;
        let stoer = 0;
        const s = bild(el, 340, 200, "Kanäle über der Zeit, die Verbindung springt von Kanal zu Kanal", `<g id="w"><rect x="34" y="${10 + 8 * 7}" width="300" height="49" class="fb blass"/>${T(328, 88, "WLAN", "ende fett")}</g><path class="ld" d="M34 10V178H334"/><g id="p"></g>${T(6, 20, "Kanal", "klein hoch")}${T(334, 194, "Zeit", "klein ende")}`);
        const z = zeile(el);
        lauf(el, (t) => {
          const k0 = Math.floor(t * 7), v = (t * 7) % 1;
          $(s, "#p").innerHTML = Array.from({ length: 21 }, (_, i) => {
            const k = k0 - i; let c = folge(((k % 997) + 997) % 997); const x = 316 - (i + v) * 15;
            if (x < 34) return "";
            if (stoer && belegt(c)) c = (c + 9) % N;
            return `<rect x="${x.toFixed(1)}" y="${10 + c * 7}" width="13" height="7" class="${stoer === 0 || !belegt(c) ? "fa" : "fc"} rand"/>`;
          }).join("");
        });
        wahl(el, ["Freie Bahn", "WLAN daneben"], (i) => { stoer = i; setze($(s, "#w"), { opacity: i }); z.innerHTML = i ? "Die belegten Kanäle werden ausgelassen." : "Die Verbindung nutzt das ganze Band."; });
      },
    },
    {
      h: "Was beim Koppeln passiert",
      t: ["Damit beide im selben Takt springen, müssen sie sich absprechen. Das passiert beim Koppeln. Dabei tauschen sie auch einen geheimen Schlüssel aus, mit dem alles Weitere verschlüsselt wird.",
        "Den Schlüssel merken sich beide. Deshalb musst du nur einmal koppeln, und danach verbinden sich die Kopfhörer von selbst."],
      g(el) {
        const g = [["r", "Hallo, ich bin ein Kopfhörer."], ["l", "Gefunden! Wollen wir koppeln?"], ["r", "Ja. Hier mein Schlüssel."], ["l", "Und hier meiner. Gemerkt!"], ["r", "Ab jetzt springen wir im Takt."]];
        const s = bild(el, 340, 236, "Gespräch zwischen Handy und Kopfhörer", `<rect x="10" y="70" width="46" height="84" rx="8" class="fa rand"/><rect x="16" y="80" width="34" height="58" class="fgp rand"/><circle cx="33" cy="146" r="3.500" class="fl"/>
          <path class="lb sehrfett" d="M290 122V106a19 19 0 0 1 38 0v16"/><rect x="282" y="112" width="15" height="32" rx="6" class="fb rand"/><rect x="321" y="112" width="15" height="32" rx="6" class="fb rand"/>
          ${g.map(([w, t], i) => { const y = 6 + i * 46; return `<g id="g${i}" opacity="0"><rect x="66" y="${y}" width="208" height="38" rx="8" class="${w === "l" ? "fa" : "fb"} rand"/><path class="${w === "l" ? "fa" : "fb"}" d="${w === "l" ? `M68 ${y + 12}L58 ${y + 19}L68 ${y + 26}Z` : `M272 ${y + 12}L282 ${y + 19}L272 ${y + 26}Z`}"/>${T(170, y + 24, t, `klein mitte ${w === "l" ? "aufa" : "aufb"}`)}</g>`; }).join("")}`);
        let n = 0;
        const zeig = () => g.forEach((_, i) => setze($(s, `#g${i}`), { opacity: i <= n ? 1 : 0 }));
        zeig();
        knopf(el, "Weiter koppeln", (k) => { n = n >= 4 ? 0 : n + 1; zeig(); k.textContent = n >= 4 ? "Noch einmal" : "Weiter koppeln"; });
      },
    },
    {
      h: "Warum es nach einem König heißt",
      t: ["Harald Blauzahn war ein dänischer König, der im 10. Jahrhundert Dänemark und Norwegen vereinte. Seinen Beinamen soll er von einem abgestorbenen, dunkelblauen Zahn haben.",
        "1996 suchten Intel, Ericsson und Nokia einen Arbeitstitel für ihren gemeinsamen Funkstandard. „Bluetooth“ war nur als Platzhalter gedacht. Für den Ersatznamen war dann keine Zeit mehr. Im Logo stecken seine Initialen als Runen."],
      g(el) {
        const s = bild(el, 340, 218, "König mit Krone und blauem Zahn", `
          <path class="fc rand" d="M108 66L100 14L136 42L170 6L204 42L240 14L232 66Z"/><circle cx="170" cy="50" r="6" class="fa rand"/>
          <path class="fd rand" d="M108 66H232V130C232 180 204 212 170 212S108 180 108 130Z"/>
          <path class="fa rand" d="M108 116C122 132 136 128 170 128S218 132 232 116V140C232 186 204 214 170 214S108 186 108 140Z"/>
          <circle cx="146" cy="94" r="6" class="fl"/><circle cx="194" cy="94" r="6" class="fl"/><path class="lt dick" d="M134 78Q146 72 156 79M184 79Q194 72 206 78M170 96V112"/>
          <g id="zu"><path class="lt fett" d="M146 156Q170 166 194 156"/></g>
          <g id="auf" opacity="0"><path class="fl" d="M136 146H204C204 178 186 188 170 188S136 178 136 146Z"/>${[0, 1, 2, 3].map((i) => `<rect x="${141 + i * 15}" y="146" width="13" height="16" rx="2" class="${i === 2 ? "fb" : "fp"}"/>`).join("")}</g>`);
        let an = false;
        knopf(el, "Harald, bitte lächeln", (k) => { an = !an; setze($(s, "#zu"), { opacity: an ? 0 : 1 }); setze($(s, "#auf"), { opacity: an ? 1 : 0 }); k.textContent = an ? "Danke, reicht" : "Harald, bitte lächeln"; });
      },
    },
  ],
  merk: "Bluetooth funkt auf 2,4 Gigahertz und wechselt dabei ständig den Kanal, um Störungen auszuweichen. Beim Koppeln vereinbaren beide Geräte Schlüssel und Sprungfolge.",
  frage: {
    f: "Warum wechselt Bluetooth dauernd den Kanal?",
    a: ["Um Störungen durch WLAN und Co. auszuweichen", "Um weiter funken zu können als WLAN", "Weil jeder Kanal nur einmal verwendet werden darf"],
    r: 0, w: "Ist ein Kanal gestört, ist die Verbindung einen Moment später schon auf einem anderen.",
  },
  quellen: [
    ["Bluetooth SIG: Technology Overview", "https://www.bluetooth.com/learn-about-bluetooth/tech-overview/"],
    ["Bluetooth SIG: Adaptive Frequency Hopping", "https://www.bluetooth.com/blog/how-bluetooth-technology-uses-adaptive-frequency-hopping-to-overcome-packet-interference/"],
    ["Bluetooth SIG: Origin of the Name", "https://www.bluetooth.com/about-us/bluetooth-origin/"],
    ["IIT Kharagpur: Bluetooth (1600 Sprünge pro Sekunde)", "https://cse.iitkgp.ac.in/~bivasm/sp_notes/Bluetooth_v3.pdf"],
  ],
};
