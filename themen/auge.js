import { $, $$, bild, zeile, regler, wahl, setze, tippbar, T } from "../grafik.js";

export const karte = { id: "auge", kat: "koerper", titel: "Wie sieht das Auge?", kurz: "Auge", deckel: `<path class="lt sehrfett" d="M40 66L24 44M70 48L60 22M100 42V14M130 48L140 22M160 66L176 44"/><path class="fp rand" d="M8 108C44 42 156 42 192 108C156 172 44 172 8 108Z"/><circle cx="100" cy="106" r="44" class="fb rand"/>${Array.from({ length: 16 }, (_, i) => { const w = i * 0.3927; return `<path class="lt" d="M${(100 + 26 * Math.cos(w)).toFixed(1)} ${(106 + 26 * Math.sin(w)).toFixed(1)}L${(100 + 39 * Math.cos(w)).toFixed(1)} ${(106 + 39 * Math.sin(w)).toFixed(1)}"/>`; }).join("")}<circle cx="100" cy="106" r="22" class="fl"/><circle cx="113" cy="92" r="9" class="fp"/>` };

export default {
  einstieg: "Auf deiner Netzhaut steht die Welt auf dem Kopf, und an einer Stelle hat das Bild ein Loch. Dass du davon nichts merkst, ist die eigentliche Leistung.",
  schaetz: { f: "Wie viele Millionen Sehzellen sitzen auf einer Netzhaut?", min: 0, max: 200, schritt: 1, r: 126, e: "Millionen", w: "Rund 120 Millionen Stäbchen für hell und dunkel, aber nur sechs Millionen Zapfen für die Farben." },
  schritte: [
    {
      h: "Gebaut wie eine Kamera",
      t: ["Licht fällt durch die Hornhaut und die Pupille auf die Linse. Beide bündeln es so, dass hinten auf der Netzhaut ein scharfes Bild entsteht.",
        "Das Bild ist winzig und steht auf dem Kopf, wie in jeder Kamera. Der Sehnerv schickt es ans Gehirn, und erst dort wird daraus das, was du siehst. Folge dem Licht."],
      g(el) {
        const st = [["Hornhaut", "Die klare Schicht ganz vorne. Sie bündelt das Licht am stärksten."], ["Pupille", "Das Loch in der bunten Iris. Hier kommt das Licht hinein."], ["Linse", "Stellt scharf. Für nahe Dinge wird sie runder."], ["Netzhaut", "Hier entsteht das Bild, verkehrt herum."], ["Sehnerv", "Leitet die Signale ans Gehirn weiter."]], x = [120, 141, 160, 286, 316], y = [100, 100, 100, 100, 128];
        const s = bild(el, 340, 200, "Querschnitt durch das Auge, ein Baum steht auf der Netzhaut auf dem Kopf", `<g class="zu"></g><circle cx="210" cy="100" r="82" class="fd rand"/><path class="fp rand" d="M137 62C110 76 110 124 137 138"/><path class="fb rand" d="M136 62L146 84V62ZM136 138L146 116V138Z"/><ellipse cx="160" cy="100" rx="13" ry="28" class="fc rand"/><path class="la fett" d="M246 28A80 80 0 0 1 246 172"/><path class="lt sehrfett" d="M284 128L330 150"/>
          <path class="lt fett" d="M30 138V96"/><path class="lt dick" d="M12 138H48M30 112L40 102"/><circle cx="30" cy="76" r="22" class="fb rand"/><g class="voll"><circle cx="22" cy="70" r="4" class="fa rand"/><circle cx="38" cy="78" r="4" class="fa rand"/><circle cx="26" cy="86" r="4" class="fa rand"/></g><path class="ld" d="M30 54L122 84L160 100L283 124M30 138L122 116L160 100L283 80"/><path class="lt dick" d="M282 80V104M274 80H288"/><circle cx="282" cy="112" r="11" class="fb rand"/><g class="voll"><circle cx="286" cy="115" r="2" class="fa rand"/><circle cx="278" cy="111" r="2" class="fa rand"/><circle cx="284" cy="107" r="2" class="fa rand"/></g><circle id="p" r="10" class="fc rand voll"/>`);
        const z = zeile(el);
        regler(el, { name: "Weg des Lichts", min: 0, max: 4, wert: 0, text: (i) => `${i + 1} von 5` }, (i) => { setze($(s, "#p"), { cx: x[i], cy: y[i] }); z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`; });
      },
    },
    {
      h: "Die Pupille regelt das Licht",
      t: ["In der Iris, also dem farbigen Ring, sitzen Muskeln. Bei hellem Licht ziehen sie die Pupille zusammen, im Dunkeln machen sie weit auf.",
        "Das geht in Sekunden. Bis sich die Netzhaut selbst an die Dunkelheit gewöhnt hat, dauert es viel länger. Deshalb siehst du in der Nacht erst nach einer Weile richtig viele Sterne."],
      g(el) {
        const s = bild(el, 340, 180, "Auge von vorne, die Pupille ändert ihre Größe", `<rect id="h" width="340" height="180" rx="8" class="fnacht"/><rect id="t" width="340" height="180" rx="8" class="fd"/><path class="fp rand" d="M40 92C96 18 244 18 300 92C244 160 96 160 40 92Z"/><circle cx="170" cy="88" r="50" class="fb rand"/>${Array.from({ length: 24 }, (_, i) => `<path class="lt" opacity=".35" d="M${170 + 30 * Math.cos(i * 0.262)} ${88 + 30 * Math.sin(i * 0.262)}L${170 + 47 * Math.cos(i * 0.262)} ${88 + 47 * Math.sin(i * 0.262)}"/>`).join("")}<circle id="p" cx="170" cy="88" class="fl"/><circle cx="184" cy="72" r="6" class="fp"/>`);
        const z = zeile(el);
        regler(el, { name: "Helligkeit", min: 0, max: 100, wert: 35, text: (w) => (w < 25 ? "Nacht" : w < 60 ? "Zimmer" : w < 85 ? "Tageslicht" : "pralle Sonne") }, (w) => { const mm = 7.5 - w * 0.055; setze($(s, "#p"), { r: mm * 4.2 }); setze($(s, "#t"), { opacity: w / 100 }); z.innerHTML = w < 25 ? "Weit offen, damit genug Licht hineinkommt." : w > 80 ? "Ganz eng, als Schutz und für ein schärferes Bild." : "Die Pupille passt sich laufend an."; });
      },
    },
    {
      h: "Zwei Sorten Sehzellen",
      t: ["Auf der Netzhaut sitzen rund 120 Millionen Stäbchen und sechs Millionen Zapfen. Die Zapfen sehen Farben, brauchen aber viel Licht. Es gibt drei Arten davon, für Rot, Grün und Blau.",
        "Die Stäbchen kommen mit ganz wenig Licht aus, unterscheiden aber nur hell und dunkel. Deshalb heißt es: In der Nacht sind alle Katzen grau."],
      g(el) {
        const D = [["Blauer Himmel", "die <b>blauen</b> Zapfen", [2]], ["Grüne Wiese", "die <b>grünen</b> Zapfen", [1]], ["Gelbe Wand", "<b>rote und grüne</b> Zapfen gemeinsam", [0, 1]], ["Rotes Dach", "die <b>roten</b> Zapfen", [0]], ["Grüner Baum", "die <b>grünen</b> Zapfen", [1]], ["Gelbe Sonne", "<b>rote und grüne</b> Zapfen gemeinsam", [0, 1]]];
        const TAG = ["#8fc9f2", "#54a35c", "#ffd23f", "#e0503c", "#3f8f4a", "#ffd23f"], NACHT = ["#5b6472", "#3c434e", "#a7aeb8", "#7d8592", "#343a44", "#dfe3ea"], Z = ["#e0503c", "#3f9f4c", "#3f7fd6"]; let nacht = 0, wer = 3;
        const s = bild(el, 340, 236, "Haus mit Garten zum Antippen, darunter die Sehzellen der Netzhaut", `<g class="o"><rect width="340" height="140" rx="8"/></g><g class="o"><path d="M0 106H340V132Q340 140 332 140H8Q0 140 0 132Z"/></g><g class="o"><rect x="92" y="62" width="108" height="58"/></g><g class="o"><path d="M76 64L146 20L216 64Z"/></g><g class="o"><rect id="s" x="258" y="80" width="12" height="42" stroke="none"/><circle cx="264" cy="58" r="30"/></g><g class="o"><circle cx="38" cy="34" r="17"/></g><g id="t" pointer-events="none"><rect x="132" y="84" width="26" height="36"/></g><path id="w" pointer-events="none" stroke-width="2" d="M103 78H123V98H103ZM113 78V98M103 88H123M168 78H188V98H168ZM178 78V98M168 88H188"/>
          ${Z.map((_, i) => `<g class="z" transform="translate(${46 + i * 44} 212)"><path class="lt dick" d="M0 -10V2"/><path d="M-9 -34L-3 -62H3L9 -34Z" stroke-width="3"/><ellipse cy="-24" rx="11" ry="13" stroke-width="3"/></g>`).join("")}${Array.from({ length: 7 }, (_, i) => `<g class="r" transform="translate(${198 + i * 20} 212)"><path class="lt dick" d="M0 -10V2"/><rect x="-5" y="-62" width="10" height="32" rx="4"/><ellipse cy="-22" rx="7" ry="10"/></g>`).join("")}${T(90, 232, "Zapfen", "klein mitte")}${T(258, 232, "Stäbchen", "klein mitte")}`);
        const z = zeile(el);
        const mal = () => {
          const f = nacht ? NACHT : TAG;
          $$(s, ".o").forEach((g, i) => setze(g.lastElementChild, { fill: f[i], stroke: i === wer ? "#fff" : "none", "stroke-width": 4 }));
          setze($(s, "#s"), { fill: nacht ? "#23272e" : "#8a5a33" }); setze($(s, "#t"), { fill: nacht ? "#2b3038" : "#8a5a33" }); setze($(s, "#w"), nacht ? { fill: "#434a55", stroke: "#2b3038" } : { fill: "#cfe8f7", stroke: "#8a5a33" });
          $$(s, ".z").forEach((g, i) => { const an = !nacht && D[wer][2].includes(i); [1, 2].forEach((k) => setze(g.children[k], { class: an ? "" : "fgp", stroke: Z[i], ...(an ? { fill: Z[i] } : {}), opacity: nacht ? 0.45 : 1 })); });
          $$(s, ".r").forEach((g) => [1, 2].forEach((k) => setze(g.children[k], { class: `${nacht ? "fc" : "fd"} rand` })));
          z.innerHTML = nacht ? `<b>${wer === 5 ? "Mond" : D[wer][0].split(" ")[1]}:</b> Nur die <b>Stäbchen</b> arbeiten. Sie melden hell oder dunkel, keine Farbe.` : `${D[wer][0]}: Hier melden sich vor allem ${D[wer][1]}.`;
        };
        tippbar(s, ".o", (i) => { wer = i; mal(); });
        wahl(el, ["Am Tag", "In der Nacht"], (i) => { nacht = i; mal(); });
        zeile(el, "Tipp auch auf Himmel, Wiese, Wand, Baum und Sonne. Vereinfacht.");
      },
    },
    {
      h: "Finde deinen blinden Fleck",
      t: ["Wo der Sehnerv das Auge verlässt, gibt es keine Sehzellen. Dort siehst du nichts. Das Gehirn füllt die Lücke einfach mit dem auf, was rundherum ist.",
        "Probier es: Halt das linke Auge zu und schau mit dem rechten fest auf das Kreuz. Fang mit etwa 40 Zentimetern Abstand an und komm langsam näher. Am Handy verschwindet der Punkt meistens irgendwo zwischen 20 und 15 Zentimetern."],
      g(el) {
        let links = 0, art = 0;
        const s = bild(el, 340, 132, "Kreuz und Punkt für den Test, mit wählbarem Hintergrund", `<g class="zu"></g><g id="h"></g><path id="k" class="lt fett"/><circle id="p" cy="66" r="13" class="fa"/>`);
        const z = zeile(el);
        const mal = () => {
          const k = links ? 296 : 44, p = links ? 48 : 292;
          setze($(s, "#k"), { d: `M${k - 14} 66H${k + 14}M${k} 52V80` }); setze($(s, "#p"), { cx: p });
          $(s, "#h").innerHTML = art === 1 ? `<path class="lb sehrfett" d="${links ? "M-6 66H210" : "M130 66H346"}"/>` : art === 2 ? `<path class="ld" d="${Array.from({ length: 17 }, (_, i) => `M${10 + i * 20} 0V132`).join("")}${Array.from({ length: 7 }, (_, i) => `M0 ${6 + i * 20}H340`).join("")}"/>` : "";
          z.innerHTML = `${links ? "Rechtes" : "Linkes"} Auge zu, ${links ? "linkes" : "rechtes"} schaut <b>nur auf das Kreuz</b>. ${["Achte nebenbei auf den Punkt.", "Ist der Punkt weg, läuft die Linie einfach weiter.", "Ist der Punkt weg, füllt das Gehirn das Karo auf."][art]}`;
        };
        wahl(el, ["Rechtes Auge", "Linkes Auge"], (i) => { links = i; mal(); });
        wahl(el, ["Leer", "Linie", "Karo"], (i) => { art = i; mal(); });
      },
    },
  ],
  paare: [["Hornhaut", "bündelt das Licht ganz vorne"], ["Pupille", "geht im Dunkeln weit auf"], ["Zapfen", "sehen Farben, brauchen aber viel Licht"], ["Stäbchen", "sehen auch im Dunkeln, aber ohne Farben"]],
  merk: "Hornhaut und Linse werfen ein verkehrtes Bild auf die Netzhaut. Zapfen sehen Farben bei Licht, Stäbchen sehen im Dunkeln. Den Rest erledigt das Gehirn.",
  frage: { f: "Warum sehen wir in der Nacht kaum Farben?", a: ["Weil Gegenstände im Dunkeln keine Farbe haben", "Weil die Pupille Farben herausfiltert", "Weil die Zapfen zu wenig Licht bekommen"], r: 2, w: "In der Dämmerung arbeiten fast nur die Stäbchen, und die unterscheiden bloß hell und dunkel." },
  quellen: [["Planet Wissen: Der Aufbau des Auges", "https://www.planet-wissen.de/natur/sinne/sehen/index.html"], ["Helsana: Das Auge, Aufbau und Funktion", "https://www.helsana.ch/de/blog/koerper/koerperwissen/auge-aufbau.html"], ["Studyflix: Das Auge", "https://studyflix.de/biologie-schueler/das-auge-3589"]],
};
