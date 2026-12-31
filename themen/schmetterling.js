import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, wuerfel, T } from "../grafik.js";

// Glatte geschlossene Form durch Punkte
const rund = (p) => p.map((_, i) => { const q = (j) => p[(i + j + p.length) % p.length], [a, b, c, d] = [q(-1), q(0), q(1), q(2)], f = (x) => x.toFixed(1); return `${i ? "" : `M${f(b[0])} ${f(b[1])}`}C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)} ${f(c[1] - (d[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }).join("") + "Z";
const OBEN = [[4, -4], [26, -40], [66, -58], [86, -44], [74, -12], [38, 6]], UNTEN = [[4, 2], [36, 6], [62, 18], [60, 48], [38, 62], [14, 34]];
const RIPPEN = [[60, -48], [78, -34], [66, -10], [52, 20], [52, 44], [34, 54]];
// Falter von oben, g = Größe, kn = wie zerknittert (0 bis 1)
const falter = (x, y, g, kn = 0, rippe = "lt") => {
  const f = (a) => a.map(([u, v], i) => { const k = 1 - kn * 0.62, n = i % 2 ? 1 - kn * 0.3 : 1 + kn * 0.15; return [u * k * n, v * k * n + kn * 12]; }), fl = (a, k) => `<path class="${k} rand" d="${rund(f(a))}"/>`;
  const seite = `${fl(UNTEN, "fc")}${fl(OBEN, "fa")}${f(RIPPEN).map(([u, v]) => `<path class="${rippe}" d="M4 0L${(u * 0.94).toFixed(1)} ${(v * 0.94).toFixed(1)}"/>`).join("")}${kn < 0.05 ? `<circle cx="66" cy="-40" r="7" class="fp rand"/><circle cx="46" cy="38" r="6" class="fb rand"/>` : ""}`;
  return `<g transform="translate(${x} ${y}) scale(${g})">${seite}<g transform="scale(-1 1)">${seite}</g><path class="lt dick" d="M-2 -24C-6 -38 -14 -46 -20 -48M2 -24C6 -38 14 -46 20 -48"/><rect x="-5" y="-26" width="10" height="66" rx="5" class="fl"/><circle cy="-24" r="7" class="fl"/></g>`;
};

export const karte = { id: "schmetterling", kat: "natur", titel: "Wie wird aus der Raupe ein Falter?", kurz: "Schmetterling", deckel: falter(100, 104, 1.05) };

export default {
  einstieg: "Eine Raupe hat keine Flügel, keine langen Beine und einen Mund zum Kauen. Wenige Wochen später fliegt aus derselben Haut ein Falter. Dazwischen wird fast alles neu gebaut.",
  schaetz: { f: "Raupen fressen fast ununterbrochen. Auf das Wievielfache ihres Gewichts kommt die Raupe des Monarchfalters in höchstens zwei Wochen?", min: 0, max: 5000, schritt: 100, r: 2000, e: "Mal so schwer", w: "Auf rund das 2.000-Fache. Bei einem Baby mit dreieinhalb Kilo wären das sieben Tonnen." },
  schritte: [
    {
      h: "Fressen, bis die Haut nicht mehr passt",
      t: ["Der Falter legt seine Eier meist auf eine Pflanze, die der Raupe schmeckt. Meist schlüpft sie nach wenigen Tagen bis drei Wochen und hat dann nur eine Aufgabe: fressen.",
        "Ihre Hülle wächst dabei nicht mit. Darum bildet sich unter der alten Haut eine größere neue, und die alte wird abgestreift. Meist passiert das vier- bis fünfmal. Beim letzten Mal kommt die Puppe zum Vorschein."],
      g(el) {
        const nm = ["Ei", "geschlüpft", "1. Häutung", "2. Häutung", "3. Häutung", "4. Häutung", "Puppe"], tx = ["Ein Ei, nur rund einen Millimeter groß.", "Die winzige Raupe frisst oft zuerst ihre <b>Eischale</b>.", "Die alte Haut bleibt liegen, die Raupe ist <b>größer</b>.", "Fressen, wachsen, häuten.", "Vom Blatt ist immer weniger da.", "Jetzt ist die Raupe <b>ausgewachsen</b>.", "Letzte Häutung: Statt einer Raupe hängt da eine <b>Puppe</b>."];
        const s = bild(el, 340, 200, "Raupe auf einem Blatt wird größer", `<g class="zu"></g><path class="lt sehrfett" d="M-6 22H346"/><path class="lt fett" d="M326 22C334 60 322 100 306 128"/><path class="fb rand" d="M10 156C60 104 230 92 312 126C270 186 90 204 10 156Z"/><path class="lt dick" d="M30 154C120 136 220 130 306 127M96 144L82 122M150 138L140 112M206 133L200 110M110 144L122 176M170 137L186 174M226 133L242 158"/><g id="b"></g><g id="r"></g>`);
        const biss = [[36, 124, 20], [66, 188, 22], [100, 106, 23], [128, 194, 20], [18, 162, 26], [160, 98, 22], [178, 188, 20]];
        const raupe = (x, y, g, haut) => `<g transform="translate(${x} ${y}) scale(${g})">${[0, 1, 2, 3, 4, 5, 6].map((i) => { const u = -66 + i * 21, v = -14 - 7 * Math.sin(i * 1.05); return haut ? `<circle cx="${u}" cy="${v}" r="14" class="leer" style="vector-effect:non-scaling-stroke"/>` : `<path class="lt dick" d="M${u - 4} ${v + 10}V3M${u + 5} ${v + 10}V3"/><circle cx="${u}" cy="${v}" r="15" class="${i % 2 ? "fc" : "fa"} rand"/>`; }).join("")}${haut ? "" : `<path class="lt dick" d="M78 -36L74 -48M88 -35L94 -46"/><circle cx="82" cy="-20" r="17" class="fl"/><circle cx="88" cy="-24" r="3.6" class="fp"/>`}</g>`;
        const z = zeile(el);
        regler(el, { name: "Entwicklung", min: 0, max: 6, wert: 0, text: (w) => nm[w] }, (w) => {
          const g = [0, 0.26, 0.4, 0.58, 0.78, 1][w] ?? 0;
          $(s, "#b").innerHTML = biss.slice(0, Math.max(0, Math.round((w - 1) * 1.6))).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="fgp"/>`).join("");
          $(s, "#r").innerHTML = w === 0 ? `<ellipse cx="190" cy="126" rx="6" ry="8" class="fp rand"/>` : w === 6 ? `<g transform="translate(39 5) scale(.8)"><path class="lt dick" d="M196 18V34"/><path class="fc rand" d="M196 32C224 40 226 78 214 104C208 122 200 132 196 138C192 132 184 122 178 104C166 78 168 40 196 32Z"/><path class="lt" d="M175 84Q196 94 217 84M179 102Q196 111 213 102M186 118Q196 124 206 118M196 34C184 50 182 66 184 86M196 34C208 50 210 66 208 86"/></g>${raupe(262, 132, 0.62, 1)}` : `${w > 1 ? raupe(272, 132, g * 0.42 + 0.06, 1) : ""}${raupe(204 - w * 5, 133, g)}`;
          z.innerHTML = tx[w];
        });
      },
    },
    {
      h: "In der Puppe wird umgebaut",
      t: ["In der Puppe lösen Enzyme einen großen Teil des Raupenkörpers auf. Übrig bleiben kleine Zellgruppen, die Imaginalscheiben. Sie waren schon in der Raupe da. Aus jeder wird ein bestimmter Körperteil.",
        "Der Brei rundherum liefert das Baumaterial. Vorbereitet wird schon früher: Bei der Fruchtfliege wächst die Anlage eines Flügels noch in der Larve von rund 50 auf 50.000 Zellen. Ein Teil des Gehirns bleibt beim Umbau erhalten. Tipp die Zellgruppen an."],
      g(el) {
        const o = [["Fühler", 152, 44, 60, 34, "Daraus werden zwei lange <b>Fühler</b>."], ["Augen", 188, 44, 280, 34, "Hier entstehen die großen <b>Augen</b> des Falters."], ["Flügel", 142, 100, 52, 104, "Das werden die <b>Flügel</b>. Noch sind sie klein und gefaltet."], ["Beine", 198, 100, 288, 104, "Daraus wachsen die langen, dünnen <b>Beine</b>."]];
        const ziel = [0, 0, 0, 0], ist = [0, 0, 0, 0], r = wuerfel(21), brei = Array.from({ length: 60 }, () => [130 + r() * 80, 40 + r() * 140]).filter(([x, y]) => ((x - 170) / 46) ** 2 + ((y - 104) / 86) ** 2 < 0.9);
        const s = bild(el, 340, 226, "Aufgeschnittene Puppe mit Zellgruppen", `<path class="lt sehrfett" d="M90 6H250"/><path class="lt dick" d="M170 6V18"/><path class="fd rand" d="M170 14C224 24 236 84 222 134C212 176 184 206 170 218C156 206 128 176 118 134C104 84 116 24 170 14Z"/><g id="m" class="voll"></g><g id="t"></g>${o.map(([, x, y]) => `<g class="k"><circle cx="${x}" cy="${y}" r="24" fill="transparent"/><circle cx="${x}" cy="${y}" r="11" class="fc rand"/><circle cx="${x}" cy="${y}" r="4" class="fl voll"/></g>`).join("")}<g id="n"></g>`);
        const z = zeile(el, "Vier Zellgruppen schwimmen im Brei. Was wird aus ihnen?");
        const mal = () => {
          const [a, b, c, d] = ist, voll = (a + b + c + d) / 4;
          $(s, "#m").innerHTML = brei.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2 + (i % 3)}" class="${i % 2 ? "fa" : "fb"}" opacity="${(0.6 * (1 - voll * 0.9)).toFixed(2)}"/>`).join("");
          const teil = (v, x, y, inhalt) => (v > 0.02 ? `<g transform="translate(${x} ${y}) scale(${v.toFixed(3)})">${inhalt}</g>` : "");
          $(s, "#t").innerHTML = `${voll > 0.98 ? `<rect x="161" y="52" width="18" height="140" rx="9" class="fl"/><circle cx="170" cy="48" r="17" class="fl"/>` : ""}${teil(d, 170, 88, `<path class="lt fett" d="M-6 0L-15 44L-8 92M6 0L15 44L8 92M0 4V96"/>`)}${teil(c, 170, 72, `<path class="fa rand" d="M-12 -4C-50 6 -52 58 -30 96C-12 86 -4 40 -12 -4ZM12 -4C50 6 52 58 30 96C12 86 4 40 12 -4Z"/><path class="lt" d="M-14 2C-34 26 -36 60 -30 88M-13 6C-22 34 -22 60 -28 84M14 2C34 26 36 60 30 88M13 6C22 34 22 60 28 84"/>`)}${teil(b, 170, 48, `<circle cx="-14" r="11" class="fc rand"/><circle cx="14" r="11" class="fc rand"/><circle cx="-14" r="4" class="fl"/><circle cx="14" r="4" class="fl"/>`)}${teil(a, 170, 40, `<path class="lt dick" d="M-4 -8C-24 0 -36 24 -36 50M4 -8C24 0 36 24 36 50"/>`)}`;
          $$(s, ".k").forEach((g, i) => setze(g, { opacity: 1 - ist[i], "pointer-events": ziel[i] ? "none" : "auto" }));
          $(s, "#n").innerHTML = o.map(([n, , , x, y], i) => (ist[i] > 0.6 ? T(x, y, n, "mitte fett") : "")).join("");
        };
        tippbar(s, ".k", (i) => { ziel[i] = 1; if (matchMedia("(prefers-reduced-motion: reduce)").matches) ist[i] = 1; mal(); z.innerHTML = `${o[i][5]}${ziel.every(Boolean) ? " Der Falter ist fertig." : ""}`; });
        lauf(el, () => { if (ist.some((v, i) => Math.abs(ziel[i] - v) > 0.004)) { ist.forEach((v, i) => { ist[i] = ziel[i] - v < 0.006 ? ziel[i] : v + (ziel[i] - v) * 0.07; }); mal(); } });
        mal();
        zeile(el, "Vereinfacht. In Wirklichkeit gibt es für jedes Bein und jeden Flügel eine eigene Anlage.");
      },
    },
    {
      h: "Der Falter pumpt sich auf",
      t: ["Nach ein paar Wochen, bei manchen Arten erst nach dem Winter, reißt die Hülle auf. Der Falter klettert heraus, aber fliegen kann er noch nicht. Seine Flügel sind klein, weich und zerknittert.",
        "Jetzt drückt er Körperflüssigkeit in die Adern der Flügel, bis sie glatt sind. Danach zieht er die Flüssigkeit zurück, und die Flügel werden fest. Das kann einige Stunden dauern. Pump mit."],
      g(el) {
        let n = 0, ist = 1; const N = 5;
        const s = bild(el, 340, 216, "Frisch geschlüpfter Falter entfaltet die Flügel", `<path class="lt sehrfett" d="M-4 10H344"/><g><path class="lt dick" d="M170 10V20"/><path class="fd rand" d="M170 18C194 24 200 50 194 74L184 66L178 82L170 68L162 82L156 66L146 74C140 50 146 24 170 18Z"/></g><g id="f"></g>`);
        const z = zeile(el), tx = ["Frisch geschlüpft. Die Flügel sind noch <b>zerknittert</b>.", "Die Flüssigkeit schießt in die <b>Adern</b>.", "Die Falten werden weniger.", "Schon halb entfaltet.", "Fast ganz glatt.", "<b>Fertig entfaltet.</b> Jetzt trocknen lassen, dann geht es los."];
        const mal = () => { $(s, "#f").innerHTML = falter(170, 132, 1.18, ist, n && n < N ? "lb dick" : "lt"); };
        lauf(el, () => { const soll = 1 - n / N; if (Math.abs(ist - soll) > 0.002) { ist += (soll - ist) * 0.1; if (Math.abs(ist - soll) <= 0.004) ist = soll; mal(); } });
        const k = knopf(el, "Pumpen", () => { n = n >= N ? 0 : n + 1; if (matchMedia("(prefers-reduced-motion: reduce)").matches) ist = 1 - n / N; k.textContent = n === N ? "Noch einmal" : "Pumpen"; z.innerHTML = tx[n]; mal(); });
        z.innerHTML = tx[0]; mal();
      },
    },
    {
      h: "Farbe aus winzigen Schuppen",
      t: ["Der Staub, der beim Angreifen am Finger bleibt, sind Schuppen. Tausende davon liegen wie Dachziegel auf den Flügeln, jede nur rund 0,1 Millimeter lang. Eigentlich sind es flache, umgebaute Haare.",
        "Meistens steckt ein Farbstoff darin. Manche Blautöne kommen aber ohne blauen Farbstoff aus: Feine Rillen auf der Schuppe werfen nur das blaue Licht zurück. Geh Stufe für Stufe näher heran."],
      g(el) {
        // Lichtfarben sind hier der Inhalt, deshalb feste Farbwerte
        const licht = ["#E5352B", "#F5B700", "#35A853", "#2F6BFF"], strahl = (x1, y1, x2, y2, c) => { const w = Math.atan2(y2 - y1, x2 - x1), p = (a) => `${(x2 - 11 * Math.cos(w + a)).toFixed(1)} ${(y2 - 11 * Math.sin(w + a)).toFixed(1)}`; return `<path fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="M${x1} ${y1}L${x2} ${y2}M${p(0.5)}L${x2} ${y2}L${p(-0.5)}"/>`; };
        const ziegel = Array.from({ length: 7 }, (_, z) => Array.from({ length: 13 }, (_, i) => { const x = i * 29 - (z % 2) * 14.5 - 4, y = 176 - z * 30, d = Math.hypot(x + 14 - 176, (y + 18 - 104) * 1.15); return `<path class="${d < 26 ? "fl" : d < 58 ? "fp" : d < 88 ? "fb" : d < 126 ? "fc" : "fa"} rand" d="M${x} ${y + 50}V${y + 10}Q${x + 4} ${y - 2} ${x + 9} ${y + 3}Q${x + 14.5} ${y - 7} ${x + 20} ${y + 3}Q${x + 25} ${y - 2} ${x + 29} ${y + 10}V${y + 50}Z"/>`; }).join("")).reverse().join("");
        const ein = licht.map((c, i) => strahl(28 + i * 17, 34, 98 + i * 17, 122, c)).join(""), gr = `${T(64, 22, "weißes Licht", "mitte")}`;
        const s = bild(el, 340, 208, "Vom Falter bis zur einzelnen Schuppe", `<g class="zu"></g><g>${falter(170, 106, 1.5)}</g><g>${ziegel}</g>
          <g>${gr}<path class="fd rand" d="M20 134H320V176H20Z"/><g class="voll">${Array.from({ length: 44 }, (_, i) => `<circle cx="${32 + (i % 22) * 13.2}" cy="${147 + Math.floor(i / 22) * 16}" r="4.6" fill="#E5352B"/>`).join("")}</g>${ein}${strahl(200, 122, 284, 34, licht[0])}${T(272, 22, "nur Rot", "mitte")}${T(170, 198, "Schuppe mit Farbstoff", "klein mitte")}</g>
          <g>${gr}<path class="fd rand" d="M20 176V160H34${Array.from({ length: 10 }, (_, i) => `V126H${46 + i * 28}V160H${i < 9 ? 62 + i * 28 : 320}`).join("")}V176Z"/>${ein}${strahl(200, 118, 284, 34, licht[3])}${T(272, 22, "nur Blau", "mitte")}${T(170, 198, "Schuppe mit Rillen", "klein mitte")}</g>`);
        const z = zeile(el), g = [...s.children].slice(1);
        wahl(el, ["Falter", "Lupe", "Rot", "Blau"], (i) => { g.forEach((q, j) => setze(q, { opacity: j === i ? 1 : 0 })); z.innerHTML = ["Mit freiem Auge wirkt der Flügel <b>glatt</b>.", "Unter der Lupe: ein <b>Mosaik</b> aus lauter einzelnen Schuppen.", "Ein <b>Farbstoff</b>, auch Pigment genannt, schluckt die meisten Farben. Eine kommt zurück.", "Kein blauer Farbstoff, nur <b>Rillen</b>. Trotzdem kommt nur Blau zurück."][i]; });
        zeile(el, "Schematisch.");
      },
    },
  ],
  paare: [["Raupe", "frisst, wächst und streift ihre Haut ab"], ["Puppe", "feste Hülle, in der umgebaut wird"], ["Imaginalscheibe", "Zellgruppe, aus der ein Körperteil wird"], ["Schuppe", "winziger Ziegel, der den Flügel färbt"]],
  merk: "Die Raupe sammelt Material, die Puppe baut daraus einen neuen Körper. Der Plan dafür steckt in kleinen Zellgruppen, die von Anfang an mit dabei waren.",
  frage: { f: "Was macht der Falter gleich nach dem Schlüpfen mit seinen Flügeln?", a: ["Er lässt sie in den nächsten Tagen nachwachsen", "Er pumpt Körperflüssigkeit hinein", "Er schlägt damit, bis sie glatt sind"], r: 1, w: "Die Flügel sind schon fertig, nur eng gefaltet. Der Druck in den Adern faltet sie auf, danach werden sie fest." },
  quellen: [["Journey North: Gewicht der Monarchraupe", "https://journeynorth.org/jnorth/tm/monarch/LarvaGrowthMass.html"], ["Stiftung Natur und Umwelt Rheinland-Pfalz: Alter Falter", "https://snu.rlp.de/fileadmin/snu/4_Mediathek/PDF/Broschueren/Handreichung_Entdeckeheft_AlterFalter_final.pdf"], ["Universität Leipzig, Botanischer Garten: Schmetterlinge", "https://www.lw.uni-leipzig.de/fileadmin/Fakult%C3%A4t_LeWi/Botanischer_Garten/dateien_web_final/02_Schmetterlinge_Zyklus.pdf"], ["Scientific American: How Does a Caterpillar Turn into a Butterfly?", "https://www.scientificamerican.com/article/caterpillar-butterfly-metamorphosis-explainer/"], ["Spektrum Lexikon der Biologie: Schmetterlinge", "https://www.spektrum.de/lexikon/biologie/schmetterlinge/59652"], ["BioNumbers: Zellzahl der Flügelanlage bei der Fruchtfliege", "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=112074"]],
};
