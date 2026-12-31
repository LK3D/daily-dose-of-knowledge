import { $, $$, bild, zeile, wahl, knopf, lauf, setze, tippbar, T } from "../grafik.js";

export const karte = {
  id: "bluetooth", kat: "technik", titel: "Wie funktioniert Bluetooth?", kurz: "Bluetooth",
  deckel: `<path class="lt sehrfett" d="M52 122V98a48 48 0 0 1 96 0v24"/><rect x="38" y="108" width="28" height="58" rx="12" class="fa rand"/><rect x="134" y="108" width="28" height="58" rx="12" class="fa rand"/><path class="lb fett" d="M26 116Q10 137 26 158M174 116Q190 137 174 158"/><path class="lc fett" d="M82 124v26M94 114v46M106 122v30M118 130v14"/>`,
};

export default {
  einstieg: "Kopfhörer auf, und die Musik kommt einfach aus der Luft. Dabei springt die Verbindung ständig zwischen Frequenzen hin und her, ohne dass du etwas merkst.",
  schaetz: { f: "Wie oft pro Sekunde kann klassisches Bluetooth den Kanal wechseln?", min: 0, max: 5000, schritt: 100, r: 1600, e: "Mal", w: "Bis zu 1600-mal pro Sekunde. So weicht es Störungen durch WLAN oder Mikrowelle aus." },
  schritte: [
    {
      h: "Nullen und Einsen per Funk",
      t: ["Bluetooth ist Funk auf kurze Distanz, im selben Bereich wie viele WLAN-Geräte: bei 2,4 Gigahertz. Die Welle schwingt also rund 2,4 Milliarden Mal pro Sekunde.",
        "Musik besteht am Ende aus Nullen und Einsen. In der einfachsten Form schwingt die Welle für eine Eins ein kleines bisschen schneller, für eine Null ein bisschen langsamer. Der Empfänger achtet nur auf diesen Unterschied. Tipp auf die Bits."],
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
        const N = 24, folge = (k) => (k * 17 + ((k * k) % 11) * 5) % N, FEST = 3;
        const band = [["WLAN", 0, 7], ["Mikrowelle", 9, 6], ["Funkmaus", 17, 5]], an = [false, false, false];
        const geraet = [
          `<rect x="-24" y="2" width="48" height="15" rx="4" class="fd rand"/><path class="lt dick" d="M-16 2V-14M16 2V-14"/><circle cx="-12" cy="10" r="2.500" class="fl"/><circle cx="-3" cy="10" r="2.500" class="fl"/>`,
          `<rect x="-26" y="-15" width="52" height="32" rx="4" class="fd rand"/><rect x="-20" y="-9" width="31" height="20" rx="2" class="fgp rand"/><path class="lt dick" d="M18 -7V-3M18 3V7"/>`,
          `<path class="fd rand" d="M-15 14V-3a15 15 0 0 1 30 0V14a4 4 0 0 1 -4 4H-11a4 4 0 0 1 -4 -4Z"/><path class="lt" d="M0 -18V0M-15 0H15"/>`];
        const y = (c) => 10 + c * 7, my = (i) => 28 + i * 58;
        const s = bild(el, 340, 212, "Kanäle über der Zeit, daneben drei Störquellen zum Einschalten", `<rect x="82" y="8" width="252" height="172" class="fgp rand"/>
          ${band.map(([n, a, l], i) => `<g class="q" aria-label="${n}"><rect x="2" y="${my(i) - 24}" width="76" height="56" fill="none" pointer-events="all"/><rect class="str fb" x="83" y="${y(a)}" width="250" height="${l * 7}"/><g transform="translate(40 ${my(i)})">${geraet[i]}</g>${T(40, my(i) + 29, n, "klein mitte")}</g>`).join("")}<g id="p"></g>${T(82, 200, "Kanäle", "klein")}${T(334, 200, "Zeit", "klein ende")}`);
        const z = zeile(el);
        zeile(el, "Tipp auf die Geräte, um sie einzuschalten. Vereinfacht und stark verlangsamt.");
        let springt = 1, zuletzt = 0;
        const belegt = (c) => band.some(([, a, l], i) => an[i] && c >= a && c < a + l);
        const kanal = (q) => { const k = ((q % 997) + 997) % 997, c = folge(k), frei = Array.from({ length: N }, (_, i) => i).filter((i) => !belegt(i)); return belegt(c) ? frei[(c * 5 + k) % frei.length] : c; };
        const mal = (t) => {
          zuletzt = t; const k0 = Math.floor(t * 6), v = (t * 6) % 1;
          $(s, "#p").innerHTML = Array.from({ length: 17 }, (_, i) => {
            const c = springt ? kanal(k0 - i) : FEST, x = 318 - (i + v) * 15; if (x < 84) return "";
            return belegt(c) ? `<g transform="translate(${x.toFixed(1)} ${y(c)})"><path class="la dick" d="M2 -1L11 8M11 -1L2 8"/></g>` : `<rect x="${x.toFixed(1)}" y="${y(c)}" width="13" height="7" class="fa rand"/>`;
          }).join("");
        };
        const zeig = () => {
          $$(s, ".q").forEach((g, i) => { setze(g.children[1], { opacity: an[i] ? 0.35 : 0 }); setze($(g, "g").children[0], { class: `${an[i] ? "fb" : "fd"} rand` }); });
          mal(zuletzt);
          const st = an.some(Boolean);
          z.innerHTML = springt ? (st ? "Bluetooth lässt die gestörten Kanäle aus: <b>Alles kommt an.</b>" : "Freie Bahn, die Sprünge gehen über alle Kanäle.") : belegt(FEST) ? "Das WLAN funkt genau hier hinein: <b>Nichts kommt an.</b>" : st ? "Glück gehabt, der eine Kanal ist noch frei." : "Immer derselbe Kanal. Das geht gut, bis jemand stört.";
        };
        lauf(el, mal);
        tippbar(s, ".q", (i) => { an[i] = !an[i]; zeig(); });
        wahl(el, ["Springen", "Fixer Kanal"], (i) => { springt = !i; if (i && !an.some(Boolean)) an[0] = true; zeig(); });
      },
    },
    {
      h: "Was beim Koppeln passiert",
      t: ["Damit beide im selben Takt springen, sprechen sie sich bei jedem Verbinden ab. Beim ersten Mal kommt das Koppeln dazu: Sie vereinbaren einen geheimen Schlüssel, mit dem alles Weitere verschlüsselt wird.",
        "Den Schlüssel merken sich beide. Deshalb musst du nur einmal koppeln, und danach verbinden sich die Kopfhörer von selbst."],
      g(el) {
        const g = [["r", "Hallo, ich bin ein Kopfhörer."], ["l", "Gefunden! Wollen wir koppeln?"], ["r", "Ja. Hier mein Schlüsselteil."], ["l", "Und hier meiner. Gemerkt!"], ["r", "Ab jetzt springen wir im Takt."]];
        const schl = (x, y, k) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="-8" r="7" class="f${k} rand"/><circle cx="0" cy="-8" r="2.500" class="fgp"/><path class="lt dick" d="M0 -1V13M0 7H6M0 12H6"/></g>`;
        const s = bild(el, 340, 236, "Gespräch zwischen Handy und Kopfhörer", `<rect x="8" y="64" width="50" height="92" rx="8" class="fa rand"/><rect x="13" y="73" width="40" height="66" class="fgp rand"/><circle cx="33" cy="148" r="3.500" class="fl"/>
          <path class="lb sehrfett" d="M290 122V106a19 19 0 0 1 38 0v16"/><rect x="282" y="112" width="15" height="32" rx="6" class="fb rand"/><rect x="321" y="112" width="15" height="32" rx="6" class="fb rand"/>
          <g id="s2">${schl(23, 100, "b")}${schl(309, 180, "b")}</g><g id="s3">${schl(41, 100, "a")}${schl(327, 180, "a")}</g><path id="t" class="la dick" d="M14 128L20 119L26 133L33 121L40 131L46 119L52 126M284 206L290 197L296 211L303 199L310 209L316 197L322 204L330 200"/>
          ${g.map(([w, t], i) => { const y = 6 + i * 46; return `<g id="g${i}"><rect x="66" y="${y}" width="208" height="38" rx="8" class="${w === "l" ? "fa" : "fb"} rand"/><path class="${w === "l" ? "fa" : "fb"}" d="${w === "l" ? `M68 ${y + 12}L58 ${y + 19}L68 ${y + 26}Z` : `M272 ${y + 12}L282 ${y + 19}L272 ${y + 26}Z`}"/>${T(170, y + 24, t, `klein mitte ${w === "l" ? "aufa" : "aufb"}`)}</g>`; }).join("")}`);
        const z = zeile(el);
        zeile(el, "Vereinfachtes Beispiel.");
        let n = 0;
        const zeig = () => {
          g.forEach((_, i) => setze($(s, `#g${i}`), { opacity: i <= n ? 1 : 0 }));
          setze($(s, "#s2"), { opacity: n > 1 ? 1 : 0 }); setze($(s, "#s3"), { opacity: n > 2 ? 1 : 0 }); setze($(s, "#t"), { opacity: n > 3 ? 1 : 0 });
          z.innerHTML = ["Der Kopfhörer meldet sich.", "Das Handy fragt nach.", "Der Kopfhörer schickt seinen Teil des Schlüssels.", "Aus beiden Teilen entsteht <b>ein gemeinsamer Schlüssel</b>, den sich beide merken.", "Verbunden: Beide wechseln <b>gleichzeitig den Kanal</b>."][n];
        };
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
        zeile(el, "Frei erfundenes Porträt.");
      },
    },
  ],
  paare: [["2,4 Gigahertz", "Funkbereich, den auch WLAN nutzt"], ["Kanalwechsel", "Weicht Störungen ständig aus"], ["Koppeln", "Geräte vereinbaren einen geheimen Schlüssel"], ["Harald Blauzahn", "König, nach dem die Technik heißt"]],
  merk: "Bluetooth funkt auf 2,4 Gigahertz und wechselt dabei ständig den Kanal, um Störungen auszuweichen. Beim Koppeln vereinbaren beide Geräte einen geheimen Schlüssel.",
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
