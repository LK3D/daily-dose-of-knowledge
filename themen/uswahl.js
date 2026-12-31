import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, zahl, T } from "../grafik.js";

// Bundesstaat: Kürzel, Name, Wahlleute 2024 und 2028, Spalte, Zeile
const STAATEN = [["AK", "Alaska", 3, 0, 0], ["ME", "Maine", 4, 10, 0], ["WI", "Wisconsin", 10, 5, 1], ["VT", "Vermont", 3, 9, 1], ["NH", "New Hampshire", 4, 10, 1], ["WA", "Washington", 12, 0, 2], ["ID", "Idaho", 4, 1, 2], ["MT", "Montana", 4, 2, 2], ["ND", "North Dakota", 3, 3, 2], ["MN", "Minnesota", 10, 4, 2], ["IL", "Illinois", 19, 5, 2], ["MI", "Michigan", 15, 6, 2], ["NY", "New York", 28, 8, 2], ["MA", "Massachusetts", 11, 9, 2], ["OR", "Oregon", 8, 0, 3], ["NV", "Nevada", 6, 1, 3], ["WY", "Wyoming", 3, 2, 3], ["SD", "South Dakota", 3, 3, 3], ["IA", "Iowa", 6, 4, 3], ["IN", "Indiana", 11, 5, 3], ["OH", "Ohio", 17, 6, 3], ["PA", "Pennsylvania", 19, 7, 3], ["NJ", "New Jersey", 14, 8, 3], ["CT", "Connecticut", 7, 9, 3], ["RI", "Rhode Island", 4, 10, 3], ["CA", "Kalifornien", 54, 0, 4], ["UT", "Utah", 6, 1, 4], ["CO", "Colorado", 10, 2, 4], ["NE", "Nebraska", 5, 3, 4], ["MO", "Missouri", 10, 4, 4], ["KY", "Kentucky", 8, 5, 4], ["WV", "West Virginia", 4, 6, 4], ["VA", "Virginia", 13, 7, 4], ["MD", "Maryland", 10, 8, 4], ["DE", "Delaware", 3, 9, 4], ["AZ", "Arizona", 11, 1, 5], ["NM", "New Mexico", 5, 2, 5], ["KS", "Kansas", 6, 3, 5], ["AR", "Arkansas", 6, 4, 5], ["TN", "Tennessee", 11, 5, 5], ["NC", "North Carolina", 16, 6, 5], ["SC", "South Carolina", 9, 7, 5], ["DC", "Die Hauptstadt Washington", 3, 8, 5], ["OK", "Oklahoma", 7, 3, 6], ["LA", "Louisiana", 8, 4, 6], ["MS", "Mississippi", 6, 5, 6], ["AL", "Alabama", 9, 6, 6], ["GA", "Georgia", 16, 7, 6], ["HI", "Hawaii", 4, 0, 7], ["TX", "Texas", 40, 3, 7], ["FL", "Florida", 30, 8, 7]];
const mensch = (x, y, f, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cy="-13" r="7" class="${f} rand voll"/><path class="${f} rand" d="M-12 12Q-12 -4 0 -4T12 12Z"/></g>`;
const stern = (x, y, r, f = "fp") => `<path class="${f}" d="${Array.from({ length: 10 }, (_, i) => { const w = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; return `${i ? "L" : "M"}${(x + q * Math.cos(w)).toFixed(1)} ${(y + q * Math.sin(w)).toFixed(1)}`; }).join("")}Z"/>`;

export const karte = {
  id: "uswahl", kat: "politik", titel: "Wie wählen die USA ihren Präsidenten?", kurz: "US-Wahl",
  deckel: `<g transform="rotate(-8 100 50)"><rect x="62" y="14" width="76" height="84" rx="4" class="fp rand"/><path class="lt sehrfett" d="M80 40L95 56L122 26"/></g><rect x="24" y="86" width="152" height="94" rx="6" class="fp rand"/>${[86, 112.800, 139.600].map((y) => `<rect x="24" y="${y}" width="152" height="13.400" class="fa"/>`).join("")}<rect x="24" y="166.400" width="152" height="13.600" class="fa"/><rect x="24" y="86" width="74" height="53.600" class="fb rand"/>${stern(44, 102, 9)}${stern(78, 102, 9)}${stern(61, 113, 9)}${stern(44, 125, 9)}${stern(78, 125, 9)}<rect x="24" y="86" width="152" height="94" rx="6" class="lt dick"/><path class="lt sehrfett" d="M46 86H154"/>`,
};

export default {
  einstieg: "Am Ende entscheiden 538 Personen, wer ins Weiße Haus einzieht. Und es kann jemand gewinnen, der insgesamt weniger Stimmen bekommen hat.",
  schaetz: { f: "2016 gewann, wer insgesamt weniger Stimmen hatte. Wie viele Millionen Stimmen lagen dazwischen?", min: 0, max: 10, schritt: 0.1, r: 2.9, e: "Millionen", w: "Knapp 2,9 Millionen. Im Jahr 2000 war es auch so, dort mit rund 540.000 Stimmen Unterschied." },
  schritte: [
    {
      h: "538 Wahlleute, 270 zum Sieg",
      t: ["Die Menschen wählen den Präsidenten nicht direkt, sondern über Wahlleute. Jeder Bundesstaat bekommt so viele, wie er Leute im Kongress sitzen hat: je einen pro Sitz im Repräsentantenhaus plus zwei für den Senat.",
        "Kalifornien mit seinen vielen Einwohnern hat 54, das dünn besiedelte Wyoming drei. Auch die Hauptstadt bekommt drei. Zusammen sind es 538. Wer mindestens 270 davon hinter sich hat, gewinnt. Tipp Staaten an und sammle."],
      g(el) {
        const an = new Set(), G = STAATEN.map((x, i) => [x[2], i]).sort((a, b) => b[0] - a[0]).slice(0, 12).map((x) => x[1]);
        const s = bild(el, 340, 240, "Karte der USA mit einem Kästchen pro Bundesstaat", `<text id="t" x="170" y="22" class="gross mitte"></text>${STAATEN.map(([k, , , x, y]) => `<g class="k"><rect x="${5 + x * 30}" y="${2 + y * 26}" width="28" height="24" rx="3" class="fd rand"/>${T(19 + x * 30, 18.5 + y * 26, k, "klein mitte")}</g>`).join("")}
          <rect x="5" y="220" width="330" height="16" class="fp rand"/><rect id="b" x="5" y="220" height="16" class="fa rand"/><path class="lt fett" d="M${5 + (270 / 538) * 330} 214V240"/>`);
        const z = zeile(el);
        const mal = (i) => {
          const n = [...an].reduce((a, j) => a + STAATEN[j][2], 0);
          $$(s, ".k").forEach((g, j) => { setze(g.children[0], { class: `${an.has(j) ? "fa" : "fd"} rand` }); setze(g.children[1], { class: `klein mitte ${an.has(j) ? "aufa fett" : ""}` }); });
          $(s, "#t").textContent = `${n} Wahlleute`; setze($(s, "#b"), { width: (n / 538) * 330 });
          z.innerHTML = i === -2 ? `Die zwölf stärksten Staaten bringen zusammen <b>${n}</b>. Das würde schon reichen.` : i < 0 ? "Noch keine Wahlleute gesammelt." : `${STAATEN[i][1]}: <b>${STAATEN[i][2]} Wahlleute</b>. ${n >= 270 ? "Damit ist es gewonnen." : `Es fehlen noch ${270 - n}.`}`;
        };
        tippbar(s, ".k", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(i); }); mal(-1);
        zeile(el, "Schematische Karte. Der Strich im Balken steht bei 270.");
        knopf(el, "Die zwölf stärksten nehmen", () => { an.clear(); G.forEach((i) => an.add(i)); mal(-2); });
      },
    },
    {
      h: "Wer vorne liegt, bekommt alle",
      t: ["In 48 Staaten und in der Hauptstadt gilt: Wer dort die meisten Stimmen hat, bekommt sämtliche Wahlleute. Ob mit einer Stimme Vorsprung oder mit einer Million, ist egal.",
        "Maine und Nebraska machen es anders. Zwei Wahlleute gehen an die Nummer eins im ganzen Staat, die übrigen einzeln an die Nummer eins in jedem Wahlkreis. Verschieb die Stimmen und vergleiche."],
      g(el) {
        let art = 0, w = 47; const D = [-6.6, 1.4, 5.2];
        const s = bild(el, 340, 212, "Stimmenbalken und fünf Wahlleute in einem Staat", `<rect id="b" y="26" height="26" class="fb rand"/><rect id="a" x="10" y="26" height="26" class="fa rand"/><path class="lt dick" d="M170 18V60"/><text id="p" x="18" y="16" class="fett"></text><text id="q" x="322" y="16" class="ende fett"></text>${T(10, 88, "Fünf Wahlleute", "klein")}<g id="g"></g>`);
        const z = zeile(el);
        const mal = () => {
          const ganz = w > 50, kreis = D.map((d) => w + d > 50), wer = art ? [ganz, ganz, ...kreis] : Array(5).fill(ganz), a = wer.filter(Boolean).length;
          setze($(s, "#a"), { width: w * 3.2 }); setze($(s, "#b"), { x: 10 + w * 3.2, width: 320 - w * 3.2 }); $(s, "#p").textContent = `A ${w} %`; $(s, "#q").textContent = `B ${100 - w} %`;
          $(s, "#g").innerHTML = wer.map((x, i) => { const X = art ? [34, 86, 158, 228, 298][i] : 42 + i * 64; return mensch(X, 138, x ? "fa" : "fb", 1.6); }).join("") + (art ? `<path class="lt dick" d="M12 166V172H108V166M130 166V172H186V166M200 166V172H256V166M270 166V172H326V166"/>${T(60, 189, "ganzer Staat", "klein mitte")}${T(60, 206, `A ${w} %`, "klein mitte fett")}${[158, 228, 298].map((x, i) => T(x, 189, `Kreis ${i + 1}`, "klein mitte") + T(x, 206, `A ${zahl(w + D[i], 1)} %`, "klein mitte fett")).join("")}` : `<path class="lt dick" d="M12 166V172H328V166"/>${T(170, 192, "alle fünf gehen an die Nummer eins", "klein mitte")}`);
          z.innerHTML = `A bekommt <b>${a}</b>, B bekommt <b>${5 - a}</b> Wahlleute.${a > 0 && a < 5 ? " Der Staat ist geteilt." : ""}`;
        };
        wahl(el, ["Fast überall", "Wie Nebraska"], (i) => { art = i; mal(); });
        const W = [40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60];
        regler(el, { name: "Stimmen für A", min: 0, max: 19, wert: 7, text: (i) => `${W[i]} %` }, (i) => { w = W[i]; mal(); });
        zeile(el, "A und B sind erfunden, die drei Wahlkreise auch.");
      },
    },
    {
      h: "Gewinnen mit weniger Stimmen",
      t: ["Ein knapper Sieg bringt gleich viele Wahlleute wie ein haushoher. Wer viele Staaten knapp gewinnt und wenige klar verliert, kann deshalb vorne liegen, obwohl insgesamt mehr Menschen anders gewählt haben.",
        "Das ist bisher fünfmal vorgekommen: dreimal im 19. Jahrhundert, dann 2000 und 2016. Im Jahr 2000 stand es bei den Wahlleuten 271 zu 266, im Jahr 2016 dann 304 zu 227."],
      g(el) {
        const v = [52, 51, 25], N = ["Oststaat", "Mittelstaat", "Weststaat"], X = [58, 170, 282];
        const s = bild(el, 340, 236, "Drei erfundene Staaten mit je 99 Stimmen und zehn Wahlleuten", `<g id="g"></g>${N.map((n, i) => T(X[i], 124, n, "klein mitte")).join("")}<path class="ld" d="M6 136H334"/>`);
        const z = zeile(el);
        const mal = () => {
          const st = v.reduce((a, b) => a + b, 0), wl = v.filter((x) => x > 49).length * 10;
          const balken = (y, a, ges, n) => `${T(8, y + 14, n, "klein")}<rect x="${84 + (248 * a) / ges}" y="${y}" width="${248 - (248 * a) / ges}" height="20" class="fb rand"/><rect x="84" y="${y}" width="${(248 * a) / ges}" height="20" class="fa rand"/><path class="lt dick" d="M208 ${y - 4}V${y + 24}"/>${a ? T(90, y + 15, a, "fett aufa") : ""}${ges - a ? T(326, y + 15, ges - a, "ende fett aufb") : ""}`;
          $(s, "#g").innerHTML = v.map((a, i) => { const x = X[i] - 48, h = (a / 99) * 76; return `<rect x="${x}" y="30" width="96" height="${76 - h}" class="fb rand"/><rect x="${x}" y="${106 - h}" width="96" height="${h}" class="fa rand"/><path class="lt dick" d="M${x - 4} 68H${x + 100}"/>${T(X[i], 101, a, "mitte fett aufa")}${T(X[i], 45, 99 - a, "mitte fett aufb")}${[0, 1, 2, 3, 4].map((k) => mensch(X[i] - 36 + k * 18, 18, a > 49 ? "fa" : "fb", 0.6)).join("")}`; }).join("") + balken(150, st, 297, "Stimmen") + balken(196, wl, 30, "Wahlleute");
          const mehr = st > 148 ? "A" : "B", sieg = wl > 15 ? "A" : "B";
          z.innerHTML = mehr === sieg ? `${sieg} hat mehr Stimmen und <b>mehr Wahlleute</b>.` : `${mehr} hat mehr Stimmen, aber <b>${sieg} gewinnt</b> mit ${sieg === "A" ? wl : 30 - wl} von 30 Wahlleuten.`;
        };
        N.forEach((n, i) => regler(el, { name: `A im ${n}`, min: 20, max: 79, wert: v[i], text: (w) => `${w} von 99` }, (w) => { v[i] = w; mal(); }));
        zeile(el, "Erfundenes Rechenbeispiel. Jeder Staat hat 99 Stimmen und zehn Wahlleute.");
      },
    },
    {
      h: "Von November bis Jänner",
      t: ["Gewählt wird alle vier Jahre, am Dienstag nach dem ersten Montag im November. Im Dezember geben die Wahlleute in ihren Staaten die Stimmen ab. Am 6. Jänner zählt der Kongress sie aus, am 20. beginnt die Amtszeit.",
        "Kommt niemand auf 270, entscheidet das Repräsentantenhaus. Dann hat jeder Bundesstaat genau eine Stimme."],
      g(el) {
        const d = [["November", "5", "2024", "<b>Wahltag.</b> Die Menschen stimmen in ihrem Bundesstaat ab."], ["Dezember", "17", "2024", "<b>Die Wahlleute wählen.</b> Sie treffen sich dafür im eigenen Staat, nicht in Washington."], ["Jänner", "6", "2025", "<b>Der Kongress zählt.</b> Beide Kammern kommen zusammen und werten die Stimmen der Wahlleute aus."], ["Jänner", "20", "2025", "<b>Amtseid.</b> Zu Mittag beginnt die neue Amtszeit."]]; let i = 0;
        const szene = [`<path class="fp rand" d="M224 40H272V92H224Z" transform="rotate(-6 248 66)"/><path class="lt fett" d="M236 62L246 72L262 52"/><rect x="198" y="84" width="104" height="92" rx="5" class="fb rand"/><path class="lt sehrfett" d="M218 85H282"/>${stern(250, 134, 24)}`,
          `${mensch(212, 104, "fa", 1.7)}${mensch(288, 104, "fc", 1.7)}${mensch(250, 116, "fb", 2)}<rect x="184" y="140" width="132" height="36" rx="3" class="fd rand"/>${[202, 236, 270].map((x) => `<g transform="translate(${x} 148)"><rect width="28" height="19" class="fp rand"/><path class="lt" d="M0 1L14 11L28 1"/></g>`).join("")}`,
          `<path class="lt dick" d="M250 34V22"/><rect x="243" y="34" width="14" height="14" class="fp rand"/><path class="fp rand" d="M214 88C214 58 230 48 250 48S286 58 286 88Z"/><rect x="208" y="88" width="84" height="16" class="fp rand"/><path class="lt" d="M222 88V104M236 88V104M250 88V104M264 88V104M278 88V104"/><rect x="196" y="104" width="108" height="18" class="fd rand"/><path class="fp rand" d="M180 172V120H320V172Z"/>${[190, 206, 222, 238, 254, 270, 286, 302].map((x) => `<rect x="${x}" y="128" width="8" height="38" class="fd rand"/>`).join("")}<path class="fb rand" d="M212 138L250 118L288 138Z"/><rect x="174" y="168" width="152" height="8" class="fl"/>`,
          `<path class="lt fett" d="M314 176V26"/><path class="fa rand" d="M314 30H262Q270 44 262 58H314Z"/><path class="fb rand" d="M202 126L183 87L195 81L220 106Z"/><circle cx="189" cy="76" r="8" class="fc rand voll"/><circle cx="236" cy="70" r="18" class="fc rand"/><path class="fb rand" d="M200 176V122Q200 96 236 96T272 122V176Z"/><path class="fp rand" d="M212 132H288L280 176H220Z"/><path class="lt dick" d="M250 132V112M250 112l-7 -4"/>`];
        const s = bild(el, 340, 208, "Abreißkalender mit den vier wichtigen Tagen", `<rect x="18" y="30" width="132" height="152" rx="4" class="fd rand"/><rect x="14" y="26" width="132" height="152" rx="4" class="fd rand"/><rect x="10" y="22" width="132" height="152" rx="4" class="fp rand"/><path class="fa rand" d="M10 26q0 -4 4 -4H138q4 0 4 4V60H10Z"/><path class="lt fett" d="M44 12V32M108 12V32"/><text id="m" x="76" y="50" class="mitte fett aufa"></text><text id="t" x="76" y="126" class="riesig mitte"></text><text id="j" x="76" y="158" class="mitte"></text><g id="s"></g>${d.map((_, k) => `<circle cx="${214 + k * 24}" cy="196" r="6" class="fd rand voll p"/>`).join("")}`);
        const z = zeile(el);
        const mal = () => { const [m, t, j, x] = d[i]; $(s, "#m").textContent = m; $(s, "#t").textContent = t; $(s, "#j").textContent = j; $(s, "#s").innerHTML = szene[i]; $$(s, ".p").forEach((c, k) => setze(c, { class: `${k === i ? "fa" : "fd"} rand voll p` })); z.innerHTML = x; };
        zeile(el, "Die Daten der Wahl 2024 als Beispiel.");
        const k = knopf(el, "Blatt abreißen", () => { i = (i + 1) % 4; mal(); k.textContent = i === 3 ? "Von vorne" : "Blatt abreißen"; }); mal();
      },
    },
  ],
  paare: [["538", "so viele Wahlleute gibt es insgesamt"], ["270", "so viele braucht man für den Sieg"], ["Maine und Nebraska", "vergeben Wahlleute auch nach Wahlkreis"], ["6. Jänner", "der Kongress zählt die Stimmen aus"]],
  merk: "Gewonnen hat, wer 270 von 538 Wahlleuten bekommt. Weil fast jeder Staat alle seine Wahlleute an die Nummer eins gibt, können landesweite Stimmen und Ergebnis auseinandergehen.",
  frage: { f: "Ein Staat mit 16 Wahlleuten geht ganz knapp an Kandidatin A. Was bekommt sie dort normalerweise?", a: ["Alle 16 Wahlleute", "Neun, die andere Seite sieben", "Acht, der Rest wird aufgeteilt"], r: 0, w: "In fast allen Staaten bekommt die Nummer eins alle Wahlleute, egal wie knapp es war." },
  quellen: [["USA.gov: Electoral College", "https://usa.gov/electoral-college"], ["National Archives: Wahlleute je Bundesstaat 2024 und 2028", "https://www.archives.gov/electoral-college/allocation"], ["National Archives: Key Dates", "https://archives.gov/electoral-college/key-dates"], ["CRS: Electoral College Overview", "https://www.everycrsreport.com/reports/IF12682.html"], ["FactCheck.org: Presidents Winning Without Popular Vote", "https://www.factcheck.org/2008/03/presidents-winning-without-popular-vote/"], ["Zwölf stärkste Staaten und Rechenbeispiel: eigene Rechnung", ""]],
};
