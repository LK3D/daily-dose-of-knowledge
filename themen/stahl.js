import { $, $$, bild, zeile, regler, wahl, knopf, tippbar, lauf, setze, zahl, wuerfel, pfeil, T } from "../grafik.js";

const zu = (e, x, y, mehr = "") => { e.style.transform = `translate(${x}px,${y}px)${mehr}`; };
const weich = (s) => `style="transition:transform ${s}s ease-in-out"`;

export const karte = {
  id: "stahl", kat: "gemacht", titel: "Wie wird Stahl gemacht?", kurz: "Stahl",
  deckel: `<g transform="translate(4 20) scale(.9) rotate(32 92 70)"><path class="fd rand" d="M34 34H150L136 118Q92 132 48 118Z"/><path class="fb rand" d="M28 26H156V44H28Z"/><path class="lt dick" d="M46 74H138M48 92H136"/></g><path class="fc rand" d="M132 74C150 76 155 92 155 110V152H139V114C139 102 134 94 126 92Z"/><path class="fl" d="M96 140H194V188H96Z"/><path class="fc rand" d="M108 140H182V166H108Z"/>${[[120, 122], [172, 124], [184, 104], [166, 94], [112, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="fa rand"/>`).join("")}`,
};

export default {
  einstieg: "Aus rostigem Gestein wird das Material für Autos, Brücken und Besteck. Ein entscheidender Schritt dafür wurde in Linz und Donawitz entwickelt.",
  schaetz: { f: "Wie viel Prozent des Stahls weltweit werden nach dem Verfahren aus Linz und Donawitz gemacht?", min: 0, max: 100, schritt: 1, r: 69, e: "%", w: "Im Jahr 2025 waren es gut 69 Prozent. Fast der ganze Rest kam aus Elektroöfen." },
  schritte: [
    {
      h: "Eisen steckt im Rost",
      t: ["Eisenerz ist im Grunde Rost, also Eisen, das fest an Sauerstoff gebunden ist. Will man das Eisen haben, muss der Sauerstoff weg.",
        "Dafür gibt es den Hochofen. Von oben kommen abwechselnd Erz und Koks hinein, von unten bläst man heiße Luft dazu. Der Kohlenstoff im Koks schnappt sich den Sauerstoff, und unten rinnt flüssiges Eisen heraus."],
      g(el) {
        const st = ["Oben kommen Erz und Koks in Schichten hinein. Eisen und Sauerstoff kleben noch zusammen.", "Heißes Gas steigt auf und <b>wärmt das Erz</b> vor. Alles beginnt zu zittern.", "Der Kohlenstoff <b>holt den Sauerstoff</b> aus dem Erz.", "Bei rund 1500 Grad wird das Eisen <b>flüssig</b>, das Gas zieht nach oben ab.", "Unten sammelt sich das <b>Roheisen</b>, leichtere Schlacke schwimmt darauf."];
        // Je Station: vier Eisen, sechs Sauerstoff, fünf Kohlenstoff (drei davon ziehen als Gas ab)
        const fe = [[[-38, -14], [-12, -14], [-38, 14], [-12, 14]], 0, [[-40, 22], [-14, 34], [-34, 46], [8, 44]], [[-34, -6], [-6, 8], [-26, 32], [16, 34]], [[-36, 22], [-10, 24], [16, 22], [38, 34]]];
        const c = [[[28, -22], [44, -6], [26, 6], [46, 20], [26, 32]], 0, [[-26, -34], [16, -40], [28, -8], [32, 26], [48, 8]], [[-26, -92], [16, -84], [28, -88], [34, 2], [42, 24]], [[-26, -92], [16, -92], [28, -92], [-22, 42], [18, 44]]];
        const o = [[[-25, -14], [-25, 14], [-38, 0], [-12, 0], [1, -10], [1, 10]], 0]; [2, 3, 4].forEach((k) => { o[k] = [0, 1, 2].flatMap((j) => [[c[k][j][0] - 12, c[k][j][1]], [c[k][j][0] + 12, c[k][j][1]]]); });
        [fe, c, o].forEach((a) => { a[1] = a[0]; });
        const y = [22, 60, 98, 136, 172, 214];
        const s = bild(el, 340, 236, "Schnitt durch einen Hochofen mit Lupe auf die Teilchen", `<clipPath id="stahl-ofen"><path d="M72 22H120L144 140L128 170V214H64V170L48 140Z"/></clipPath><clipPath id="stahl-lupe"><circle r="66"/></clipPath>
          <path class="fd rand" d="M64 16H128L154 142L138 172V222H54V172L38 142Z"/><g clip-path="url(#stahl-ofen)"><path class="fc" d="M30 130H160V216H30Z"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="30" y="${22 + i * 16.300}" width="132" height="16.300" class="${i % 2 ? "fl" : "fa"}"/>`).join("")}${[[70, 146], [92, 152], [116, 145], [104, 164], [78, 163]].map(([a, b], i) => `<path class="${i % 2 ? "fl" : "fa"} rand" d="M${a - 8} ${b}l6 -7 9 2 2 8 -9 5Z"/>`).join("")}<path class="fb rand" d="M40 174H150V186H40Z"/></g>
          ${pfeil(4, 158, 40, 158)}${pfeil(188, 158, 152, 158)}<path class="lc sehrfett" d="M54 208H26V222"/><path class="fl" d="M8 220H44L40 236H12Z"/>${T(4, 146, "Luft", "klein")}${T(6, 36, "Erz", "klein")}${T(6, 54, "Koks", "klein")}<path class="lt" d="M32 32H72M38 50H66"/>
          ${[0, 1, 2, 3, 4].map((i) => `<g class="zone"><rect x="40" y="${y[i]}" width="112" height="${y[i + 1] - y[i]}" fill="transparent"/><circle cx="96" cy="${(y[i] + y[i + 1]) / 2}" r="12"/><text x="96" y="${(y[i] + y[i + 1]) / 2 + 5}" class="mitte fett">${i + 1}</text></g>`).join("")}
          <path id="strich" class="lt"/><g transform="translate(262 84)"><circle r="68" class="fgp rand"/><g clip-path="url(#stahl-lupe)"><g id="bad" opacity="0"><path class="fc" d="M-70 10H70V70H-70Z"/><path class="fb" d="M-70 0H70V11H-70Z"/></g><g id="t" class="voll">${[["fe", 11, "fa", 4], ["o", 6.5, "fb", 6], ["c", 8, "fl", 5]].map(([k, r, f, n]) => `<g class="${k}">${Array.from({ length: n }, () => `<g ${weich(0.6)}><circle r="${r}" class="${f} rand"/></g>`).join("")}</g>`).join("")}</g></g><circle r="68" fill="none" class="lt dick"/></g>
          <g class="voll">${[["fa", "Eisen", 11], ["fb", "Sauerstoff", 6.5], ["fl", "Kohlenstoff", 8]].map(([f, t, r], i) => `<circle cx="222" cy="${178 + i * 22}" r="${r - 1}" class="${f} rand"/>${T(238, 183 + i * 22, t, "")}`).join("")}</g>`);
        const z = zeile(el); let wo = 0;
        const teile = ["fe", "o", "c"].map((k) => $$(s, `.${k} > g`)), innen = teile.map((t) => t.map((g) => g.firstElementChild));
        const nimm = (i) => {
          wo = i; teile.forEach((t, k) => t.forEach((g, j) => zu(g, ...[fe, o, c][k][i][j])));
          $$(s, ".zone").forEach((g, j) => { setze(g.children[1], { class: `${i === j ? "fb" : "fp"} rand voll`, r: i === j ? 15 : 12 }); setze(g.children[2], { class: `mitte fett ${i === j ? "aufb" : ""}` }); });
          setze($(s, "#bad"), { opacity: i === 4 ? 1 : 0 }); setze($(s, "#strich"), { d: `M108 ${(y[i] + y[i + 1]) / 2}L200 ${Math.min(126, Math.max(54, (y[i] + y[i + 1]) / 2))}` }); z.innerHTML = st[i];
        };
        lauf(el, (t) => { const a = [0, 1.4, 2, 2.6, 1.6][wo]; innen.forEach((k, n) => k.forEach((q, j) => setze(q, { cx: (a * Math.sin(t * 9 + j * 2.1 + n)).toFixed(1), cy: (a * Math.cos(t * 8 + j * 1.7 + n)).toFixed(1) }))); });
        tippbar(s, ".zone", nimm); nimm(0);
        zeile(el, "Tipp auf die Nummern im Ofen. Stark vereinfacht.");
      },
    },
    {
      h: "Zu viel Kohlenstoff macht spröde",
      t: ["Das Roheisen hat im Hochofen rund vier Prozent Kohlenstoff aufgenommen. Damit ist es hart, bricht aber wie ein Keks. Biegen oder walzen geht nicht.",
        "Stahl ist Eisen mit wenig Kohlenstoff, weniger als zwei Prozent, meistens sogar weit unter einem. Schon kleine Unterschiede machen ihn weich oder hart."],
      g(el) {
        let w = 0.2, hin = false, kn;
        const ding = ["<path class='fd rand' d='M-46 -2V26H46V4L30 -2L16 -26H-22L-34 -2Z'/><path class='fp rand' d='M-24 -4L-16 -20H-2V-4ZM4 -4V-20H12L22 -4Z'/><circle cx='-26' cy='26' r='10' class='fl'/><circle cx='26' cy='26' r='10' class='fl'/>", "<g transform='rotate(-24)'><path class='fd rand' d='M-50 6C-30 16 0 16 10 12V-6H-50Z'/><path class='fa rand' d='M10 -7H48Q54 3 48 13H10Z'/></g>", "<path class='fl' d='M-44 -8H22V4Q22 18 8 18H-30Q-44 18 -44 4Z'/><path class='lt sehrfett' d='M24 -4L52 -14'/>"];
        const s = bild(el, 340, 186, "Hammer schlägt auf einen Metallstab", `<path class="fl" d="M30 122L46 154H14ZM206 122L222 154H190Z"/><path class="ld dick" d="M4 156H232"/><g id="b"></g><g id="h" ${weich(0.22)}><path class="la sehrfett" d="M10 -22L74 -34"/><path class="fl" d="M-20 -44H16V0H-20Z"/></g><circle cx="286" cy="78" r="50" class="fgp rand"/><g id="d" transform="translate(286 76) scale(.82)"></g><text id="n" x="286" y="150" class="mitte fett"></text>`);
        const z = zeile(el);
        const mal = () => {
          const bruch = w > 2, art = w <= 0.3 ? 0 : w <= 2 ? 1 : 2, tief = hin ? (bruch ? 26 : 46 - w * 18) : 0, y = 104;
          $(s, "#b").innerHTML = hin && bruch ? `<path class="fd rand" d="M18 ${y}H110L118 ${y + 5}L108 ${y + 11}L114 ${y + 18}H18Z" transform="rotate(13 30 ${y + 18})"/><path class="fd rand" d="M218 ${y}H124L132 ${y + 6}L122 ${y + 12}L128 ${y + 18}H218Z" transform="rotate(-13 206 ${y + 18})"/>${[[104, 66], [136, 62], [118, 50], [148, 82], [88, 84]].map(([a, b]) => `<path class="fd rand" d="M${a} ${b}l6 -4 4 6 -6 4Z"/>`).join("")}` : `<path class="fd rand" d="M18 ${y}Q118 ${y + tief * 1.6} 218 ${y}V${y + 18}Q118 ${y + 18 + tief * 1.6} 18 ${y + 18}Z"/>`;
          zu($(s, "#h"), 120, hin ? y + tief * 0.8 : 54, hin ? "" : " rotate(14deg)");
          $(s, "#d").innerHTML = ding[art]; $(s, "#n").textContent = ["Autoblech", "Messer", "Gusspfanne"][art];
          z.innerHTML = !hin ? `${["Weicher Stahl, gut für <b>Bleche</b>.", "Harter Stahl für <b>Werkzeug und Klingen</b>.", "Gusseisen oder Roheisen."][art]} Was passiert beim Draufhauen?` : bruch ? "Hart, aber spröde: Der Stab <b>bricht</b> wie ein Keks." : art ? "Harter Stahl gibt <b>nur wenig nach</b>." : w < 0.1 ? "Fast reines Eisen ist sehr <b>weich</b>." : "Er <b>biegt sich</b>, aber er bricht nicht.";
          if (kn) kn.textContent = hin ? "Neuer Stab" : "Draufhauen";
        };
        regler(el, { name: "Kohlenstoff", min: 0, max: 4.5, schritt: 0.1, wert: 0.2, text: (x) => `${zahl(x, 1)} %` }, (x) => { w = x; hin = false; mal(); });
        kn = knopf(el, "Draufhauen", () => { hin = !hin; mal(); });
      },
    },
    {
      h: "Linz bläst Sauerstoff hinein",
      t: ["Wie kriegt man den Kohlenstoff wieder heraus? Man verbrennt ihn. In Linz blies man 1952 als Erstes im großen Stil reinen Sauerstoff auf das flüssige Roheisen. 1953 folgte Donawitz.",
        "Nach den beiden Orten heißt es LD-Verfahren. Das Blasen dauert nur 10 bis 20 Minuten und braucht keinen zusätzlichen Brennstoff, weil die Reaktion selbst genug Hitze liefert. Heute entstehen so rund 70 Prozent des Stahls weltweit."],
      g(el) {
        let m = 0; const r = wuerfel(23), bl = Array.from({ length: 16 }, () => [r(), r(), 0.7 + r() * 0.5]), kp = Array.from({ length: 40 }, (_, i) => [70 + (i % 8) * 17.6 + r() * 11, 143 + Math.floor(i / 8) * 13 + r() * 7, r()]).sort((a, b) => a[2] - b[2]);
        const anteil = (w) => Math.max(0, 1 - w / 18) ** 1.2;
        const s = bild(el, 340, 226, "Konverter mit Sauerstofflanze und Kohlenstoffanzeige", `<g class="zu"></g><g id="f"></g><path class="fd rand" d="M88 66H192L226 104V178C226 204 196 218 140 218S54 204 54 178V104Z"/><path class="fl" d="M40 120H54V146H40ZM226 120H240V146H226Z"/><path class="fc rand" d="M62 134H218V176C218 198 190 210 140 210S62 198 62 176Z"/><g id="k" class="voll">${kp.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.500" class="fl"/>`).join("")}</g><g id="b" class="voll"></g>
          <g id="l" ${weich(0.5)}><path class="lt sehrfett" d="M140 -80V96"/><path id="o" class="lb fett punktiert" d="M140 104V130M132 104L122 130M148 104L158 130"/></g><rect x="286" y="28" width="20" height="164" rx="4" class="fp rand"/><rect id="q" x="289" width="14" class="fl"/>${T(296, 18, "Kohlenstoff", "klein mitte")}${[4, 2, 0].map((p) => `<path class="lt" d="M306 ${190 - p * 40}H312"/>${T(316, 194 - p * 40, `${p}%`, "klein")}`).join("")}<text id="t" x="296" y="216" class="mitte fett"></text>`);
        const z = zeile(el);
        let zt = 0; const rege = (t) => {
          zt = t; const an = m > 0 && m < 18, kraft = an ? 0.45 + 0.55 * Math.sin((Math.PI * m) / 18) : 0;
          $(s, "#b").innerHTML = an ? bl.slice(0, Math.ceil(16 * kraft)).map(([x, p, v]) => { const q = (t * v * 0.6 + p) % 1, X = 140 + (x - 0.5) * (140 - q * 50), Y = 176 - q * 140; return `<g opacity="${Math.min(1, (1 - q) * 2).toFixed(2)}"><circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="4.500" class="fl"/><circle cx="${(X + 7).toFixed(1)}" cy="${(Y - 2).toFixed(1)}" r="4" class="fb rand"/></g>`; }).join("") : "";
          const h = 44 * kraft + 5 * Math.sin(t * 13) * kraft; $(s, "#f").innerHTML = an ? `<path class="fa rand" d="M94 68Q${104 + 4 * Math.sin(t * 9)} ${50 - h * 0.4} ${116} ${60 - h}Q128 ${64 - h * 0.6} 140 ${56 - h * 1.1}Q152 ${64 - h * 0.6} 166 ${60 - h}Q${176 + 4 * Math.sin(t * 8)} ${50 - h * 0.4} 186 68Z"/><path class="fc" d="M112 68Q124 ${60 - h * 0.6} 140 ${66 - h * 0.7}Q156 ${60 - h * 0.6} 168 68Z"/>` : "";
        };
        lauf(el, rege);
        zeile(el, "Der Verlauf ist vereinfacht.");
        regler(el, { name: "Blasen", min: 0, max: 18, wert: 0, text: (w) => `${w} Minuten` }, (w) => {
          m = w; const c = 0.05 + 3.95 * anteil(w), h = c * 40; $$(s, "#k circle").forEach((q, i) => setze(q, { opacity: i < Math.round(anteil(w) * 40) ? 1 : 0 }));
          setze($(s, "#q"), { y: 190 - h, height: h }); $(s, "#t").textContent = w === 18 ? "Stahl" : "Eisen"; zu($(s, "#l"), 0, w === 0 || w === 18 ? -50 : 0); setze($(s, "#o"), { opacity: w === 0 || w === 18 ? 0 : 1 });
          z.innerHTML = w === 18 ? "<b>Fertig.</b> Unter 0,1 % Kohlenstoff, das ist Stahl." : w === 0 ? "Flüssiges Roheisen mit rund <b>4 %</b> Kohlenstoff. Senk die Lanze ab." : `Sauerstoff holt den Kohlenstoff als Gas heraus. Noch rund <b>${zahl(c, 1)} %</b>.`; rege(zt);
        });
      },
    },
    {
      h: "Gießen, walzen, fertig",
      t: ["Der flüssige Stahl wird zu dicken, glühenden Blöcken gegossen. Walzen drücken sie dann Schritt für Schritt dünner, bis Bleche, Schienen oder Drähte daraus werden.",
        "Der Haken ist die Kohle: Beim Hochofen entsteht viel CO2. Deshalb setzen manche Stahlwerke stärker auf Elektroöfen, die vor allem Schrott einschmelzen. Auch Wasserstoff statt Koks wird erprobt."],
      g(el) {
        const N = 5, name = ["Blech", "Schiene", "Draht"], wozu = ["zum Beispiel für die Karosserie", "für die Eisenbahn", "zum Beispiel für Seile und Zäune"];
        // Halbes Profil, Punkt für Punkt vom Block zur fertigen Form
        const block = [[0, -30], [16, -30], [30, -30], [30, -16], [30, 0], [30, 16], [30, 30], [16, 30], [0, 30]], ziel = [[[0, -3], [25, -3], [50, -3], [50, -2], [50, 0], [50, 2], [50, 3], [25, 3], [0, 3]], [[0, -32], [8, -32], [13, -31], [13, -20], [4, -15], [4, 16], [26, 24], [26, 30], [0, 30]], [[0, -7], [3.5, -6], [6, -3.5], [7, -1.5], [7, 0], [6.5, 2.5], [5, 5], [2.5, 6.5], [0, 7]]];
        let art = 0, n = 0, dreh = 0, kn;
        const s = bild(el, 340, 196, "Walzen formen einen glühenden Block", `<path class="ld dick" d="M4 156H206"/>${[14, 42, 164, 190].map((x) => `<circle cx="${x}" cy="140" r="12" class="fd rand"/>`).join("")}<path id="b" class="fc rand"/>${[0, 1].map((i) => `<g class="r" ${weich(0.45)}><g ${weich(0.45)}><circle r="31" class="fd rand"/><circle r="8" class="fl"/><path class="lt dick" d="M0 -14V-24M12 7L21 12M-12 7L-21 12"/></g></g>`).join("")}<circle cx="276" cy="78" r="60" class="fgp rand"/><path id="p" class="fc rand" transform="translate(276 78)"/><text id="t" x="276" y="162" class="mitte fett"></text>`);
        const z = zeile(el);
        const mal = () => {
          const q = n / N, h = (k) => 34 - (34 - [3, 24, 6][art]) * (k / N) ** 0.75, hier = h(n), vor = h(Math.max(0, n - 1)), M = 92, lang = n ? 118 + 88 * Math.min(1, 0.35 + q * 0.65) : 62;
          setze($(s, "#b"), { d: n ? `M4 ${M - vor}H70Q86 ${M - vor} 100 ${M - hier}H${lang}V${M + hier}H100Q86 ${M + vor} 70 ${M + vor}H4Z` : `M4 ${M - 34}H${lang}V${M + 34}H4Z` });
          const [o, u] = $$(s, ".r"); zu(o, 104, M - (n ? hier : 34) - 31); zu(u, 104, M + (n ? hier : 34) + 31); o.firstElementChild.style.transform = `rotate(${-dreh * 120}deg)`; u.firstElementChild.style.transform = `rotate(${dreh * 120}deg)`;
          const pt = block.map(([x, y], i) => [x + (ziel[art][i][0] - x) * q, y + (ziel[art][i][1] - y) * q]); setze($(s, "#p"), { d: `M${[...pt, ...pt.slice(1, -1).reverse().map(([x, y]) => [-x, y])].map((a) => a.map((v) => v.toFixed(1)).join(" ")).join("L")}Z` });
          $(s, "#t").textContent = n === N ? name[art] : "Querschnitt";
          z.innerHTML = !n ? "Ein dicker, glühender <b>Block</b>. Schick ihn durch die Walzen." : n < N ? `Durchgang ${n} von ${N}: Der Block wird <b>dünner und länger</b>.` : `Fertig: <b>${name[art]}</b>, ${wozu[art]}.`;
          if (kn) kn.textContent = n === N ? "Neuer Block" : "Einmal durchwalzen";
        };
        zeile(el, "Formen schematisch.");
        wahl(el, name, (i) => { art = i; n = 0; mal(); });
        kn = knopf(el, "Einmal durchwalzen", () => { n = n === N ? 0 : n + 1; dreh++; mal(); });
      },
    },
  ],
  paare: [["Koks", "holt den Sauerstoff aus dem Erz"], ["Roheisen", "ist hart, bricht aber wie ein Keks"], ["Sauerstofflanze", "verbrennt überschüssigen Kohlenstoff"], ["Walzen", "machen aus Blöcken Blech und Schienen"]],
  merk: "Im Hochofen holt Kohlenstoff den Sauerstoff aus dem Erz. Danach bläst man Sauerstoff hinein, um den überschüssigen Kohlenstoff loszuwerden. So wird aus sprödem Roheisen Stahl.",
  frage: { f: "Wofür steht LD beim LD-Verfahren?", a: ["Für Luft und Druck", "Für Lange Dauer", "Für Linz und Donawitz"], r: 2, w: "In Linz ging 1952 das erste Stahlwerk dieser Art in Betrieb, 1953 folgte Donawitz." },
  quellen: [["voestalpine: 60 Jahre LD-Verfahren", "https://www.voestalpine.com/group/en/group/overview/commitment/60-years-of-the-linz-donawitz-process"], ["Austria-Forum: LD-Verfahren", "https://austria-forum.org/af/AEIOU/LD-Verfahren"], ["MDPI Metals: 70 Jahre LD-Verfahren", "https://mdpi.com/2075-4701/12/6/912"], ["worldsteel: World Steel in Figures 2026", "https://worldsteel.org/data/world-steel-in-figures/world-steel-in-figures-2026/"], ["Chemie.de: Linz-Donawitz-Verfahren", "https://www.chemie.de/lexikon/Sauerstoffblasverfahren.html"]],
};
