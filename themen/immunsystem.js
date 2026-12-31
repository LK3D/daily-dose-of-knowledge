import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, lauf, ruhig, kurve, T } from "../grafik.js";

const keim = (x, y, r = 11, k = "fb") => `<g transform="translate(${x} ${y})">${Array.from({ length: 8 }, (_, i) => `<path class="lt dick" d="M0 0L${((r + 5) * Math.cos(i * 0.785)).toFixed(1)} ${((r + 5) * Math.sin(i * 0.785)).toFixed(1)}"/>`).join("")}<circle r="${r}" class="${k} rand"/></g>`;

export const karte = { id: "immunsystem", kat: "koerper", titel: "Wie wehrt sich dein Körper?", kurz: "Immunsystem", deckel: `<path class="fa rand" d="M100 14L172 38V94C172 144 140 172 100 190C60 172 28 144 28 94V38Z"/><path class="lp fett" d="M100 34L154 52V94C154 132 130 154 100 168C70 154 46 132 46 94V52Z"/><path class="lp sehrfett" d="M100 142V102L74 68M100 102L126 68"/>${keim(30, 158, 17)}${keim(174, 150, 13)}${keim(176, 26, 9)}` };

export default {
  einstieg: "Ständig wollen Bakterien und Viren in dich hinein. Meistens merkst du davon nichts, weil deine Abwehr in mehreren Stufen arbeitet.",
  schaetz: { f: "Wie viel wiegen alle Immunzellen eines Erwachsenen zusammen?", min: 0, max: 5, schritt: 0.1, r: 1.2, e: "Kilo", w: "Rund 1,2 Kilo sind es bei einem 73 Kilo schweren Mann. Das sind fast zwei Billionen Zellen, verteilt über den ganzen Körper." },
  schritte: [
    {
      h: "Zuerst kommt die Mauer",
      t: ["Die meisten Erreger kommen gar nicht erst hinein. Die Haut ist eine dichte Schicht, und wo der Körper offen ist, warten andere Hindernisse.",
        "Tränen und Speichel enthalten Stoffe, die Bakterien angreifen. Schleim fängt Keime in Nase und Lunge ab. Und was du schluckst, landet in der Magensäure. Tipp die Stellen an."],
      g(el) {
        const o = [["Haut", "Dicht und leicht sauer, da kommt kaum etwas durch."], ["Augen", "Tränen spülen Keime weg und greifen Bakterien an."], ["Nase", "Schleim fängt Keime ab, feine Härchen befördern sie hinaus."], ["Magen", "Die Säure tötet die meisten verschluckten Keime ab."]];
        const kasten = [[42, 126], [298, 28], [298, 74], [298, 186]], weg = [[[12, 178], [90, 186], [30, 228]], [[252, 34], [192, 58], [200, 104]], [[254, 78], [174, 74], [214, 104]], [[262, 116], [174, 90], [170, 150], [186, 182]]], stopp = [0.55, 0.55, 0.55, 0.78]; let wo = 0;
        const s = bild(el, 340, 240, "Oberkörper mit vier Schutzstellen, Keime versuchen hineinzukommen", `<g class="zu"></g><circle cx="129" cy="62" r="8" class="fd rand"/><circle cx="211" cy="62" r="8" class="fd rand"/><path class="fd rand" d="M154 90V122H186V90Z"/><path class="fd rand" d="M92 244V164C92 128 122 114 170 114S248 128 248 164V244Z"/><circle cx="170" cy="58" r="41" class="fd rand"/><path class="fl" d="M129 54C124 18 148 6 172 8C200 6 216 26 211 54C204 42 198 34 186 32C166 40 144 32 137 40Z"/>
          <ellipse cx="153" cy="58" rx="9" ry="6" class="fp rand"/><ellipse cx="187" cy="58" rx="9" ry="6" class="fp rand"/><circle cx="153" cy="58" r="3.500" class="fl"/><circle cx="187" cy="58" r="3.500" class="fl"/><path class="lt dick" d="M170 62L165 76H174M156 87Q170 94 184 87"/><path class="ld sehrfett" d="M170 100V152"/><path class="fa rand" d="M164 150H177C198 148 212 166 204 186C198 202 176 202 166 194C176 184 174 168 164 150Z"/><path class="lt" d="M118 244V190M222 244V190"/>
          <g id="x"></g><g id="k"></g>${o.map(([n], i) => `<g class="t"><rect x="${kasten[i][0] - 36}" y="${kasten[i][1] - 16}" width="72" height="32" rx="8" class="fd rand"/>${T(...kasten[i].map((v, k) => v + 5 * k), n, "mitte")}</g>`).join("")}`);
        const z = zeile(el);
        const ort = (q) => { const w = weg[wo], n = w.length - 1, st = stopp[wo], k = q < st ? (q / st) * (n - 1) : n - 1 + (q - st) / (1 - st), i = Math.min(n - 1, Math.floor(k)); return [0, 1].map((a) => w[i][a] + (w[i + 1][a] - w[i][a]) * (k - i)); };
        const mal = (t) => {
          $(s, "#x").innerHTML = [`<path class="la fett" d="M92 244V164C92 128 122 114 170 114S248 128 248 164V244"/>`, [153, 187].map((x, k) => { const q = (t * 0.6 + k * 0.4) % 1; return `<path class="fp rand" transform="translate(${x + 3} ${70 + q * 26}) scale(.55)" d="M0 -14C10 -2 10 10 0 10S-10 -2 0 -14Z"/>`; }).join(""), `<path class="fc rand" d="M163 72C160 80 168 82 170 79C174 84 182 78 176 71Z"/>`, [0, 1, 2, 3].map((k) => { const q = (t * 0.7 + k * 0.27) % 1; return `<circle cx="${180 + ((k * 7) % 17)}" cy="${192 - q * 24}" r="3.500" class="fc rand voll"/>`; }).join("")][wo];
          $(s, "#k").innerHTML = [0, 1, 2].map((k) => { const q = (t * 0.22 + k / 3 + 0.12) % 1, [x, y] = ort(q), aus = q > stopp[wo], g = aus ? 1 - (q - stopp[wo]) / (1 - stopp[wo]) : 1; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.35 + 0.35 * g).toFixed(2)}) rotate(${(t * 60).toFixed(0)})">${keim(0, 0, 11, aus ? "fd" : "fb")}</g>`; }).join("");
        };
        const nimm = (i) => { wo = i; $$(s, ".t").forEach((g, j) => { setze(g.children[0], { class: `${i === j ? "fc" : "fd"} rand` }); setze(g.children[1], { class: `mitte ${i === j ? "aufc fett" : ""}` }); }); mal(0); z.innerHTML = `<b>${o[i][0]}:</b> ${o[i][1]}`; };
        tippbar(s, ".t", nimm); nimm(0); lauf(el, mal);
      },
    },
    {
      h: "Die schnelle Truppe",
      t: ["Schafft es doch ein Keim hinein, zum Beispiel durch einen Schnitt, ist die angeborene Abwehr sofort da. Sie unterscheidet nicht lange. Alles Fremde wird angegriffen.",
        "Fresszellen umschließen die Eindringlinge und verdauen sie. Gleichzeitig rufen sie Verstärkung. Deshalb wird eine Wunde rot, warm und dick. Hilf der Fresszelle und tipp auf die Keime."],
      g(el) {
        const p = [[50, 40], [270, 34], [302, 124], [66, 150], [190, 164], [150, 30], [238, 92]], da = new Set(p.keys()); let zx = 160, zy = 100, ziel = null, wer = -1;
        const s = bild(el, 340, 196, "Fresszelle und Keime zum Antippen", `<rect width="340" height="196" rx="8" class="fd"/>${p.map(([x, y]) => `<g class="k"><circle cx="${x}" cy="${y}" r="24" fill="transparent"/>${keim(x, y)}</g>`).join("")}<g id="z"><path class="fa rand" d="M-34 -6C-36 -26 -16 -36 2 -32C24 -38 38 -20 34 -2C40 18 24 34 4 30C-16 38 -38 22 -34 -6Z"/><circle cx="-4" cy="2" r="11" class="fc rand"/></g>`);
        const z = zeile(el); const stand = () => { z.innerHTML = da.size ? `Noch <b>${da.size}</b> ${da.size === 1 ? "Keim" : "Keime"} übrig.` : "<b>Alles sauber.</b> Meistens reicht das schon."; };
        const friss = (i) => { da.delete(i); setze($$(s, ".k")[i], { opacity: 0, "pointer-events": "none" }); stand(); };
        tippbar(s, ".k", (i) => { if (!da.has(i)) return; ziel = p[i]; if (wer >= 0 && da.has(wer)) friss(wer); wer = i; if (ruhig()) { [zx, zy] = ziel; setze($(s, "#z"), { transform: `translate(${zx} ${zy})` }); friss(i); } });
        lauf(el, () => { if (ziel) { zx += (ziel[0] - zx) * 0.14; zy += (ziel[1] - zy) * 0.14; if (Math.hypot(ziel[0] - zx, ziel[1] - zy) < 8 && da.has(wer)) friss(wer); } setze($(s, "#z"), { transform: `translate(${zx.toFixed(1)} ${zy.toFixed(1)})` }); });
        stand();
      },
    },
    {
      h: "Die Spezialisten",
      t: ["Reicht das nicht, übernimmt die erworbene Abwehr. Sie braucht ein paar Tage, arbeitet dafür punktgenau. B-Zellen bauen Antikörper, die nur zu einem bestimmten Erreger passen, wie ein Schlüssel ins Schloss.",
        "Die Antikörper heften sich an und machen ihn unschädlich oder markieren ihn für die Fresszellen. Manche T-Zellen zerstören Körperzellen, die schon befallen sind. Welcher Antikörper passt hier?"],
      g(el) {
        const form = ["M-13 0H13V-24H-13Z", "M-15 0H15L0 -26Z", "M-14 0A14 25 0 0 1 14 0Z"], kerbe = ["H-13V-24H13V0", "H-15L0 -26L15 0", "H-14A14 25 0 0 1 14 0"]; let keimart = 1, wahlart = 0, zeit = 0;
        const s = bild(el, 340, 214, "Zwei Antikörper über den Zacken eines Erregers", `<g class="zu"></g><g id="f"><path class="fa rand" d="M262 -8C254 10 260 34 280 42C290 58 312 60 322 50C346 48 356 20 348 -8Z"/><circle cx="312" cy="14" r="12" class="fc rand"/></g><g id="e"></g><path class="fb rand" d="M10 220C10 182 28 168 60 168H262C294 168 312 182 312 220Z"/>${[[56, 196, 8], [118, 200, 6], [176, 192, 9], [244, 202, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="fc rand voll"/>`).join("")}<g id="a"></g>`);
        const z = zeile(el), kopf = (k) => `M-22 0${kerbe[k]}H22V-37H-22Z`;
        const mal = (t) => {
          zeit = t; const passt = wahlart === keimart, c = passt ? "a" : "c";
          $(s, "#a").innerHTML = [102, 222].map((x, n) => { const y = passt ? 168 : 139 - 4 * Math.abs(Math.sin(t * 2.4 + n)), oben = y - 66; return `<path class="l${c} sehrfett" d="M${x - 32} ${y - 34}L${x} ${oben}L${x + 32} ${y - 34}M${x} ${oben}V${oben - 44}"/>${[-32, 32].map((d) => `<path transform="translate(${x + d} ${y})" class="f${c} rand" d="${kopf(wahlart)}"/>`).join("")}`; }).join("");
          setze($(s, "#f"), { transform: passt ? `translate(${(3 * Math.sin(t * 2)).toFixed(1)} ${(2 * Math.sin(t * 3)).toFixed(1)})` : "translate(0 -60)" });
        };
        const neu = () => { $(s, "#e").innerHTML = [70, 134, 190, 254].map((x) => `<path transform="translate(${x} 169)" class="fb rand" d="${form[keimart]}"/>`).join(""); mal(zeit); z.innerHTML = wahlart === keimart ? "<b>Passt.</b> Der Erreger ist markiert, oben kommt schon eine Fresszelle." : "Passt nicht. Der Antikörper findet <b>keinen Halt</b>. Probier einen anderen."; };
        lauf(el, mal);
        wahl(el, ["Eckig", "Spitz", "Rund"], (i) => { wahlart = i; neu(); });
        knopf(el, "Neuer Erreger", () => { keimart = (keimart + 1) % 3; neu(); });
      },
    },
    {
      h: "Der Körper merkt sich das",
      t: ["Nach dem Kampf bleiben Gedächtniszellen übrig, manche davon jahrzehntelang. Kommt derselbe Erreger noch einmal, geht alles viel schneller, und du merkst oft gar nichts davon.",
        "Darauf beruht auch eine Impfung: Sie zeigt dem Körper den Erreger oder einen Teil davon, damit das Gedächtnis schon da ist, bevor es ernst wird."],
      g(el) {
        let art = 0, tag = 3; const f = [(d) => 56 * Math.exp(-(((d - 13) / (d < 13 ? 5 : 13)) ** 2)) * (d > 3 ? 1 : 0.2), (d) => 112 * Math.exp(-(((d - 6) / (d < 6 ? 2.4 : 24)) ** 2))], viele = [(d) => 9 * Math.exp(-(((d - 8) / 4.2) ** 2)), (d) => 2.4 * Math.exp(-(((d - 2) / 2) ** 2))], X = (d) => 34 + d * 14.4;
        const s = bild(el, 340, 232, "Antikörper und Erreger im Lauf von zwanzig Tagen, dazu ein Gesicht", `<path class="ld" d="M34 12V136H326"/>${T(40, 16, "Antikörper", "klein")}${[0, 5, 10, 15, 20].map((d) => T(X(d), 154, d ? `Tag ${d}` : "Start", "klein mitte")).join("")}<path id="f" class="fa zart"/><path id="l" class="la fett"/><path id="s" class="lt punktiert"/><circle id="p" r="8" class="fc rand voll"/>
          <circle cx="34" cy="198" r="26" class="fc rand"/><circle cx="25" cy="193" r="3" class="fl"/><circle cx="43" cy="193" r="3" class="fl"/><path id="m" class="lt dick"/><g id="th"><path class="fp rand" d="M44 206L64 194A4 4 0 0 1 68 200L48 212Z"/><path class="la dick" d="M50 208L60 202"/></g>${T(76, 188, "Erreger", "klein")}${T(76, 218, "Antikörper", "klein")}<g id="e"></g><g id="a"></g>`);
        const z = zeile(el);
        const mal = () => {
          const d = kurve((x) => 136 - f[art]((x - 34) / 14.4), 34, X(tag) + 0.01, 60), e = Math.round(viele[art](tag)), a = Math.round(f[art](tag) / 12), krank = e > 4;
          setze($(s, "#l"), { d: kurve((x) => 136 - f[art]((x - 34) / 14.4), 34, 326, 80) }); setze($(s, "#f"), { d: `${d}V136H34Z` }); setze($(s, "#s"), { d: `M${X(tag)} 24V136` }); setze($(s, "#p"), { cx: X(tag), cy: 136 - f[art](tag) });
          setze($(s, "#m"), { d: krank ? "M23 212Q34 203 45 212" : "M22 205Q34 216 46 205" }); setze($(s, "#th"), { opacity: krank ? 1 : 0 });
          $(s, "#e").innerHTML = Array.from({ length: e }, (_, i) => `<g transform="translate(${156 + i * 20} 184) scale(.5)">${keim(0, 0)}</g>`).join("");
          $(s, "#a").innerHTML = Array.from({ length: a }, (_, i) => `<path class="la dick" d="M${156 + i * 20} 224V214L${150 + i * 20} 205M${156 + i * 20} 214L${162 + i * 20} 205"/>`).join("");
          z.innerHTML = art ? (tag < 2 ? "Das Gedächtnis erkennt den Erreger <b>sofort</b>." : tag > 12 ? "Schon lange vorbei. Das <b>Gedächtnis bleibt</b>." : "Antikörper kommen <b>schnell und stark</b>. Du merkst oft gar nichts.") : tag < 5 ? "Der Körper <b>sucht noch</b> den passenden Antikörper." : krank ? "Die Erreger sind noch in der Überzahl, du bist <b>krank</b>." : "Die Antikörper haben gewonnen, <b>Gedächtniszellen</b> bleiben.";
        };
        regler(el, { name: "Tag", min: 0, max: 20, wert: 6, text: (w) => (w ? `Tag ${w}` : "Start") }, (w) => { tag = w; mal(); });
        wahl(el, ["Erster Kontakt", "Zweiter Kontakt"], (i) => { art = i; mal(); });
        zeile(el, "Schematisch, die Tage sind nur ungefähr.");
      },
    },
  ],
  paare: [["Schleim", "fängt Keime in Nase und Lunge ab"], ["Fresszelle", "umschließt Eindringlinge und verdaut sie"], ["Antikörper", "passt nur zu einem bestimmten Erreger"], ["Gedächtniszelle", "erkennt bekannte Erreger sofort wieder"]],
  merk: "Zuerst hält die Haut dicht, dann greifen Fresszellen alles Fremde an, dann kommen passgenaue Antikörper. Danach bleibt ein Gedächtnis zurück.",
  frage: { f: "Warum wirst du beim zweiten Kontakt mit demselben Erreger oft gar nicht krank?", a: ["Weil Gedächtniszellen den Erreger schon kennen", "Weil der Erreger beim zweiten Mal schwächer ist", "Weil die Haut seit dem ersten Mal dicker ist"], r: 0, w: "Beim ersten Mal dauert die Suche nach dem passenden Antikörper Tage. Beim zweiten Mal ist der Bauplan schon da." },
  quellen: [["Gesundheitsportal Österreich: Das Immunsystem", "https://www.gesundheit.gv.at/krankheiten/immunsystem/Das-Immunsystem-und-seine-Aufgaben.html"], ["MSD Manual: Erworbene Immunität", "https://www.msdmanuals.com/de/heim/immunstörungen/die-biologie-des-immunsystems/erworbene-immunität"], ["MSD Manual: Überblick über das Immunsystem", "https://www.msdmanuals.com/de/profi/immunologie,-allergien/biologie-des-immunsystems/%C3%BCberblick-%C3%BCber-das-immunsystem"], ["Pharmazeutische Zeitung: Neuvermessung unseres zellulären Immunsystems", "https://www.pharmazeutische-zeitung.de/neuvermessung-unseres-zellulaeren-immunsystems-143208/"]],
};
