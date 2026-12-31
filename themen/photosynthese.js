import { $, $$, bild, zeile, regler, wahl, setze, tippbar, lauf, ruhig, pfeil, grenze, T } from "../grafik.js";

const ATOM = { C: ["l", 7], O: ["a", 8], H: ["p", 5] };
const at = (k, x, y) => `<circle cx="${x}" cy="${y}" r="${ATOM[k][1]}" class="f${ATOM[k][0]} rand voll"/>`;
// Laubblatt, das am Ansatz (x, y) hängt und nach rechts (oder links) zeigt
const blatt = (x, y, g, w = 0, links = false) => `<g transform="translate(${x} ${y}) scale(${links ? -g : g} ${g}) rotate(${w})"><path class="fb rand" d="M0 0C10 -28 44 -36 72 -24C62 4 28 16 0 0Z"/><path class="lt" d="M0 0L54 -17M18 -6L27 -20M34 -11L44 -24M24 -8L37 1"/></g>`;
const sonne = (x, y, r, k = "fc", l = "lc fett") => `${Array.from({ length: 10 }, (_, i) => { const w = i * 0.628, c = Math.cos(w), d = Math.sin(w); return `<path class="${l}" d="M${(x + c * r * 1.36).toFixed(1)} ${(y + d * r * 1.36).toFixed(1)}L${(x + c * r * 1.72).toFixed(1)} ${(y + d * r * 1.72).toFixed(1)}"/>`; }).join("")}<circle cx="${x}" cy="${y}" r="${r}" class="${k} rand"/>`;
const zucker = (x, y, r = 8) => `<path class="fc rand voll" d="M${Array.from({ length: 6 }, (_, i) => `${(x + r * Math.cos(i * 1.047)).toFixed(1)} ${(y + r * Math.sin(i * 1.047)).toFixed(1)}`).join("L")}Z"/>`;

export const karte = { id: "photosynthese", kat: "natur", titel: "Wie wird Licht zu Zucker?", kurz: "Photosynthese", deckel: `${sonne(58, 56, 25)}<path class="fl" d="M14 182Q100 150 186 182Z"/><path class="lb sehrfett" d="M102 172V84"/>${blatt(102, 142, 1.12, 2, true)}${blatt(102, 118, 1.15, -8)}${blatt(102, 92, 0.72, -46)}` };

export default {
  einstieg: "Pflanzen essen nichts und wachsen trotzdem. Sie bauen sich ihre Nahrung selbst, aus Luft, Wasser und Licht.",
  schaetz: { f: "Wie viel vom neuen Sauerstoff auf der Erde entsteht im Meer?", min: 0, max: 100, schritt: 1, r: 50, e: "%", w: "Rund die Hälfte. Er kommt vor allem von winzigen Algen und Bakterien, die wie die Pflanzen Photosynthese betreiben. Das meiste davon verbrauchen die Meeresbewohner gleich wieder selbst." },
  schritte: [
    {
      h: "Drei Zutaten, zwei Ergebnisse",
      t: ["Aus dem Boden holt die Pflanze Wasser, aus der Luft Kohlendioxid. Mit der Energie der Sonne baut sie daraus Traubenzucker. Dabei bleibt Sauerstoff übrig, den sie an die Luft abgibt.",
        "Der Zucker ist Treibstoff und Baumaterial zugleich. Auch Holz entsteht daraus. Ein Baum besteht also zu einem großen Teil aus Luft. Tipp die Zutaten an."],
      g(el) {
        const name = ["Licht", "Kohlendioxid", "Wasser"], was = ["Liefert die Energie, ohne Licht geht nichts.", "Kommt durch winzige Öffnungen in den Blättern herein.", "Steigt aus den Wurzeln bis in die Blätter."], da = [0, 0, 0];
        let h = 0, zuletzt = 0;
        const s = bild(el, 340, 236, "Pflanze, der du Licht, Kohlendioxid und Wasser geben kannst", `<path class="fd rand" d="M4 198H336V232H4Z"/><g id="p"></g>
          <g class="z"><rect x="4" y="2" width="86" height="92" fill="transparent"/><g class="i"></g>${T(44, 90, name[0], "klein mitte")}</g>
          <g class="z"><rect x="240" y="2" width="98" height="84" fill="transparent"/><g class="i"></g>${T(290, 80, name[1], "klein mitte")}</g>
          <g class="z"><rect x="4" y="112" width="86" height="84" fill="transparent"/><g class="i"></g>${T(44, 190, name[2], "klein mitte")}</g>`);
        const z = zeile(el, "Tipp auf Sonne, Wolke und Gießkanne. Was braucht die Pflanze?"), n = () => da[0] + da[1] + da[2];
        const mal = (t) => {
          zuletzt = t; h += ((n() === 3 ? 1 : n() * 0.16) - h) * (ruhig() ? 1 : 0.07);
          const auf = 200 - 88 - 46 * h, y = (a) => 200 - (200 - auf) * a, g = 0.78 + 0.2 * h, w = (1 - h) * 46, l = [];
          if (da[0]) l.push(`<path class="lc dick punktiert" d="M74 58L118 100M66 70L104 124M80 46L142 84"/>`);
          if (da[1]) l.push(pfeil(262, 60, 226, 86, "la dick"));
          if (da[2]) { for (let k = 0; k < 3; k++) { const q = (t * 0.5 + k / 3) % 1; l.push(`<circle cx="${92 + q * 40}" cy="${152 + 62 * q * q}" r="3.500" class="fb rand voll"/>`); } }
          l.push(`<path class="lb sehrfett" d="M170 202V${auf}"/><path class="lt dick" d="M170 200C168 214 150 214 136 226M170 200C172 214 190 214 206 226M170 200V228"/>`);
          l.push(blatt(170, y(0.3), g * 0.86, w, true), blatt(170, y(0.44), g * 0.9, w), blatt(170, y(0.68), g, w, true), blatt(170, y(0.82), g, w), blatt(170, auf + 4, g * 0.74, w * 1.6 - 52));
          if (da[2]) for (let k = 0; k < 3; k++) { const q = (t * 0.35 + k / 3) % 1; l.push(`<circle cx="170" cy="${226 - q * (222 - auf)}" r="3.500" class="fp rand voll"/>`); }
          if (h > 0.9) {
            l.push(zucker(128, y(0.3) - 11), zucker(212, y(0.44) - 12), zucker(122, y(0.68) - 13), zucker(218, y(0.82) - 13), zucker(254, 184), T(268, 189, "Zucker", "klein"), T(292, 164, "Sauerstoff", "klein mitte"));
            for (let k = 0; k < 3; k++) { const q = (t * 0.28 + 0.2 + k / 3) % 1; l.push(`<g opacity="${q > 0.85 ? 0.3 : 1}"><circle cx="${246 + q * 74}" cy="${134 - 18 * q}" r="11" class="fp rand"/>${T(246 + q * 74, 138 - 18 * q, "O2", "klein mitte")}</g>`); }
          }
          $(s, "#p").innerHTML = l.join("");
        };
        const icon = () => { const f = (i, k) => (da[i] ? k : "fd"), i = $$(s, ".i");
          i[0].innerHTML = sonne(44, 40, 17, f(0, "fc"), da[0] ? "lc fett" : "ld dick");
          i[1].innerHTML = `<path class="${f(1, "fa")} rand" d="M262 60C242 60 242 38 260 38C260 16 288 10 298 26C314 20 328 32 322 44C330 54 320 62 308 60Z"/>${T(286, 50, "CO2", `mitte ${da[1] ? "aufa" : ""}`)}`;
          i[2].innerHTML = `<g transform="rotate(${da[2] ? 14 : 0} 44 150)"><path class="lt dick" d="M28 144C10 142 10 170 28 168M34 136C38 122 54 122 58 136"/><path class="${f(2, "fb")} rand" d="M28 136H62V156L82 136L87 141L62 172H28Z"/></g>`; };
        tippbar(s, ".z", (i) => {
          da[i] = da[i] ? 0 : 1; icon(); mal(zuletzt);
          const f = 3 - n();
          z.innerHTML = da[i] ? `<b>${name[i]}:</b> ${was[i]} ${f ? `Noch ${f > 1 ? "zwei fehlen" : "eine Zutat fehlt"}.` : "<b>Jetzt läuft es.</b>"}` : `Ohne ${name[i]} steht alles still.`;
        });
        icon(); lauf(el, mal);
      },
    },
    {
      h: "Warum Blätter grün sind",
      t: ["In den Blättern sitzen winzige grüne Körnchen, die Chloroplasten. Ihr Farbstoff heißt Chlorophyll. Er fängt das Licht ein.",
        "Dabei ist er wählerisch: Rotes und blaues Licht schluckt das Blatt zu rund 90 Prozent, grünes nur zu 70 bis 80. Deshalb kommt vom Grün am meisten wieder heraus. Genau dieses Licht landet in unseren Augen."],
      g(el) {
        const f = ["#E23B3B", "#36A84A", "#2F62D9"], raus = [1, 3, 1]; let was = 0;
        const s = bild(el, 340, 212, "Lichtteilchen treffen auf ein Blatt, einige kommen wieder heraus und landen im Auge", `<path class="fb rand" d="M22 158C70 108 210 102 268 140L318 150L268 158C214 208 72 206 22 158Z"/><path class="lt" d="M34 157C110 146 200 146 268 149M84 151L104 126M84 152L106 184M134 148L156 122M134 149L158 188M186 147L206 122M186 148L210 184"/>
          <g id="q"></g><g id="w"></g><g id="l"></g><path class="fp rand" d="M254 50C268 28 314 28 328 50C314 70 268 70 254 50Z"/><circle id="i" cx="291" cy="49" r="13" class="rand"/><circle cx="291" cy="49" r="6" class="fl"/>${T(304, 92, "dein Auge", "klein mitte")}`);
        const z = zeile(el), ziel = (i) => [62 + (i % 5) * 42 + (i > 4 ? 14 : 0), i > 4 ? 169 : 139];
        // Je Farbe zehn Teilchen. Bei Sonnenlicht zeigen wir von jeder Farbe zwei geschluckte und dazu alle, die herauskommen.
        const teile = () => (was ? Array.from({ length: 10 }, (_, i) => [was - 1, [2, 7, 4].slice(0, raus[was - 1]).includes(i)]) : [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [1, 0], [2, 1], [1, 1], [0, 0], [1, 1]]);
        const mal = (t) => {
          const p = (t / 3.4 + 0.72) % 1;
          $(s, "#l").innerHTML = teile().map(([c, r], i) => {
            const [x, y] = ziel(i), a = grenze(p / 0.42, 0, 1), b = r ? grenze((p - 0.46) / 0.5, 0, 1) : 0, X = b ? x + (282 - x) * b : 64 + (x - 64) * a, Y = b ? y + (52 - y) * b : 46 + (y - 46) * a;
            return b >= 1 ? "" : `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${!r && p > 0.42 ? 8 : 6}" fill="${f[c]}" stroke="#fff" stroke-width="1.500"/>`;
          }).join("");
        };
        lauf(el, mal);
        wahl(el, ["Sonne", "Rot", "Grün", "Blau"], (i) => {
          was = i; const c = f[i - 1];
          $(s, "#q").innerHTML = i ? `<g transform="translate(50 32) rotate(48)"><rect x="-38" y="-10" width="32" height="20" rx="3" class="fl"/><path class="fd rand" d="M-8 -10L10 -18V18L-8 10Z"/><path fill="${c}" d="M10 -16H15V16H10Z"/></g>` : sonne(38, 36, 18);
          $(s, "#w").innerHTML = teile().map(([k, r], j) => { const [x, y] = ziel(j); return `${r ? `<path d="M${x} ${y}L268 56" stroke="${f[k]}" stroke-width="2.500" fill="none"/>` : ""}`; }).join("");
          setze($(s, "#i"), { fill: i ? c : f[1] }); mal(0);
          z.innerHTML = i === 0 ? "Im Sonnenlicht stecken alle Farben. Was wieder herauskommt, ist vor allem <b>grün</b>." : i === 2 ? "Von zehn grünen Lichtteilchen kommen zwei bis drei <b>wieder heraus</b>." : `Von zehn ${i === 1 ? "roten" : "blauen"} Lichtteilchen werden rund <b>neun geschluckt</b>. Sie liefern Energie.`;
        });
        zeile(el, "Vereinfacht, mit je zehn Lichtteilchen.");
      },
    },
    {
      h: "Kein Atom geht verloren",
      t: ["Aus sechs Teilchen Kohlendioxid und sechs Teilchen Wasser werden ein Teilchen Traubenzucker und sechs Teilchen Sauerstoff. In der Chemie schreibt man das so: 6 CO2 + 6 H2O wird zu C6H12O6 + 6 O2.",
        "Die Pflanze baut also nur um. Links und rechts sind es genau dieselben 36 Atome, nur anders zusammengesteckt."],
      g(el) {
        const vor = [], nach = [], art = [], neu = (k, a, b) => { art.push(k); vor.push(a); nach.push(b); }, dreh = (r, w) => [98 + r * Math.cos(w * 0.01745), 88 + r * Math.sin(w * 0.01745)];
        // Traubenzucker: Sechserring aus fünf C und einem O, das sechste C hängt oben links dran.
        const C = [...[0, 60, 120, 180, 240].map((w) => dreh(36, w)), dreh(60, 240)], ringO = dreh(36, 300), neben = ([x, y], r, w) => [x + r * Math.cos(w * 0.01745), y + r * Math.sin(w * 0.01745)];
        const O = [...[0, 60, 120, 180].map((w) => dreh(58, w)), neben(C[5], 22, 200), ringO];
        const H = [...[0, 60, 120, 180].map((w) => dreh(72, w)), neben(O[4], 14, 215), ...[-70, -15, 195, 250, 315].map((w, i) => neben(C[i], 15, w)), neben(C[5], 15, 262), neben(C[5], 15, 318)];
        const gas = (i, a) => [232 + (i % 2) * 62 + (a ? 8 : -7), 46 + Math.floor(i / 2) * 42];
        for (let i = 0; i < 6; i++) { const x = 32 + i * 55; neu("O", [x - 13, 40], O[i]); neu("O", [x + 13, 40], gas(i, 0)); neu("C", [x, 40], C[i]); neu("H", [x - 9, 123], H[i]); neu("H", [x + 9, 123], H[i + 6]); neu("O", [x, 116], gas(i, 1)); }
        const l = (a, b) => `M${a.map((v) => v.toFixed(1))}L${b.map((v) => v.toFixed(1))}`;
        const s = bild(el, 340, 216, "36 Atome, die sich von Kohlendioxid und Wasser zu Traubenzucker und Sauerstoff umordnen", `<path id="b" class="lt dick" d="${[0, 1, 2, 3].map((i) => l(C[i], C[i + 1]) + l(C[i], O[i])).join("")}${l(C[4], ringO)}${l(ringO, C[0])}${l(C[4], C[5])}${l(C[5], O[4])}"/><g id="a">${art.map((k, i) => at(k, ...vor[i])).join("")}</g>
          <g id="v">${T(170, 72, "6 × Kohlendioxid", "klein mitte")}${T(170, 152, "6 × Wasser", "klein mitte")}</g><g id="n">${T(98, 180, "Traubenzucker", "klein mitte")}${T(264, 180, "6 × Sauerstoff", "klein mitte")}</g>
          ${at("O", 22, 204)}${T(36, 208, "Sauerstoff", "klein")}${at("C", 126, 204)}${T(139, 208, "Kohlenstoff", "klein")}${at("H", 238, 204)}${T(249, 208, "Wasserstoff", "klein")}`);
        const z = zeile(el), kreis = $$(s, "#a circle");
        regler(el, { name: "Umbauen", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "vorher" : w === 100 ? "nachher" : `${w} %`) }, (w) => {
          kreis.forEach((c, i) => { const q = grenze((w / 100) * 1.5 - (((i * 7) % 36) / 36) * 0.5, 0, 1), e = q * q * (3 - 2 * q); setze(c, { cx: (vor[i][0] + (nach[i][0] - vor[i][0]) * e).toFixed(1), cy: (vor[i][1] + (nach[i][1] - vor[i][1]) * e).toFixed(1) }); });
          setze($(s, "#b"), { opacity: w === 100 ? 1 : 0 }); setze($(s, "#v"), { opacity: w < 8 ? 1 : 0 }); setze($(s, "#n"), { opacity: w > 96 ? 1 : 0 });
          z.innerHTML = w === 0 ? "Sechsmal CO2 und sechsmal Wasser: <b>6 C, 12 H, 18 O</b>." : w === 100 ? "Einmal Zucker und sechsmal Sauerstoff: <b>6 C, 12 H, 18 O</b>." : "Die Atome sortieren sich um. Es kommt <b>keines dazu und keines weg</b>.";
        });
        zeile(el, "Vereinfacht. In der Pflanze gibt es viele Zwischenschritte, und der freie Sauerstoff stammt ganz aus dem Wasser.");
      },
    },
    {
      h: "In der Nacht läuft es andersrum",
      t: ["Ohne Licht steht die Photosynthese still. Atmen muss die Pflanze aber rund um die Uhr. In der Nacht verbraucht sie deshalb selbst Sauerstoff und einen Teil ihres Zuckers.",
        "Unterm Strich bleibt am Tag viel mehr Sauerstoff übrig, als sie in der Nacht braucht. Fast der gesamte Sauerstoff in unserer Luft stammt aus der Photosynthese."],
      g(el) {
        const s = bild(el, 340, 208, "Pflanze im Tagesverlauf mit einem Glas für den übrigen Sauerstoff", `<g class="zu"></g><rect width="340" height="208" rx="6" id="h"/><g id="st" class="voll">${[[60, 30], [104, 62], [150, 24], [196, 52], [238, 20], [286, 60], [318, 28], [24, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" class="aufnacht"/>`).join("")}</g><circle id="g" r="17" class="fc rand"/><path class="fl" d="M0 176Q170 156 340 176V208H0Z"/><path id="hl" class="lp dick" style="stroke:var(--tnacht)" d="M0 176Q170 156 340 176"/>
          <path class="lb sehrfett" d="M176 168V104"/>${blatt(176, 152, 0.8, 0, true)}${blatt(176, 140, 0.84)}${blatt(176, 120, 0.8, -6, true)}${blatt(176, 110, 0.66, -48)}<path class="fp" d="M24 106H64V174H24Z"/><rect id="f" x="24" width="40" class="fb"/><path class="lt dick" id="gl" d="M20 100H68M24 100V174H64V100"/>${T(44, 196, "übrig", "klein mitte aufl")}<g id="p"></g>`);
        const z = zeile(el); let w = 12, zeit = 0;
        const licht = () => Math.max(0, Math.sin(((w - 6) / 12) * Math.PI)), tag = () => w < 18 || w >= 30;
        const mal = (t) => {
          zeit = t; const L = licht(), ab = L > 0.25, n = ab ? Math.ceil(L * 4) : 1;
          $(s, "#p").innerHTML = Array.from({ length: n }, (_, k) => { const q = (t * (ab ? 0.2 : 0.12) + 0.3 + k / n) % 1, r = ab ? q : 1 - q, x = 226 + r * 98, y = 136 - 52 * r; return `<g opacity="${q > 0.92 ? 0.3 : 1}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" class="fp rand"/>${T(x.toFixed(1), (y + 4).toFixed(1), "O2", "klein mitte")}</g>`; }).join("");
        };
        lauf(el, mal);
        regler(el, { name: "Uhrzeit", min: 6, max: 30, wert: 12, text: (x) => `${x % 24} Uhr` }, (x) => {
          w = x; const T0 = tag(), q = w >= 30 ? 0 : ((w - 6) % 12) / 12, ab = licht() > 0.25, rest = Math.max(0, 3.82 * (w < 18 ? 1 - Math.cos(((w - 6) / 12) * Math.PI) : 2) - 0.12 * (w - 6)) * 10.4;
          setze($(s, "#h"), { class: T0 ? "fd" : "fnacht" }); setze($(s, "#st"), { opacity: T0 ? 0 : 1 }); setze($(s, "#hl"), { opacity: T0 ? 0 : 1 }); setze($(s, "#gl"), { style: T0 ? "" : "stroke:var(--tnacht)" });
          setze($(s, "#g"), { cx: 30 + q * 280, cy: 72 - 46 * Math.sin(q * Math.PI), class: `${T0 ? "fc" : "aufnacht"} rand` }); setze($(s, "#f"), { y: 173 - rest, height: rest }); mal(zeit);
          z.innerHTML = ab ? "Genug Licht: Die Pflanze gibt <b>Sauerstoff ab</b>." : w === 30 ? "Neuer Tag, und im Glas ist <b>viel übrig geblieben</b>." : "Zu dunkel: Sie <b>verbraucht</b> selbst ein wenig Sauerstoff.";
        });
        zeile(el, "Schematisch. Das Glas zeigt, wie viel Sauerstoff bis dahin übrig ist.");
      },
    },
  ],
  paare: [["Chlorophyll", "der grüne Farbstoff, der Licht einfängt"], ["Kohlendioxid", "kommt aus der Luft in die Blätter"], ["Traubenzucker", "Treibstoff und Baumaterial der Pflanze"], ["Sauerstoff", "bleibt übrig und geht an die Luft"]],
  merk: "Pflanzen bauen mit Sonnenenergie aus Kohlendioxid und Wasser Zucker. Der Sauerstoff, den wir atmen, ist das, was dabei übrig bleibt.",
  frage: { f: "Woher kommt der Großteil der Masse eines Baumes?", a: ["Aus der Erde", "Aus Luft und Wasser", "Aus dem Dünger"], r: 1, w: "Der Kohlenstoff im Holz stammt aus dem Kohlendioxid der Luft, dazu kommt Wasser. Aus dem Boden kommen nur kleine Mengen Mineralstoffe." },
  quellen: [["Planet Wissen: Die Fotosynthese der Bäume", "https://www.planet-wissen.de/natur/pflanzen/pflanzen-fotosynthese-100.html"], ["Chemie.de: Photosynthese", "https://www.chemie.de/lexikon/Photosynthese.html"], ["Studyflix: Photosynthese einfach erklärt", "https://studyflix.de/biologie/photosynthese-einfach-erklart-3827"], ["Universität Tokio: Why are leaves green?", "https://www.u-tokyo.ac.jp/focus/en/features/z1304_00243.html"], ["NOAA: How much oxygen comes from the ocean?", "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"]],
};
