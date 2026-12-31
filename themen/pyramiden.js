import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, wuerfel, ruhig, zahl, T } from "../grafik.js";

// Weg entlang einer Linie aus Punkten: q von 0 bis 1
const auf = (p, q) => {
  const l = p.slice(1).map(([x, y], i) => Math.hypot(x - p[i][0], y - p[i][1])); let w = q * l.reduce((a, b) => a + b, 0), i = 0;
  while (i < l.length - 1 && w > l[i]) w -= l[i++];
  const k = Math.min(1, w / l[i]); return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k];
};
const linie = (p) => `M${p.map((k) => k.map((v) => v.toFixed(1)).join(" ")).join("L")}`;
const mensch = (x, y) => `<g transform="translate(${x} ${y}) scale(1.5)"><circle cx="3" cy="-17" r="3.4" class="fl"/><path class="lt dick" d="M1 -13L-3 -6M-3 -6L-7 0M-3 -6L2 0M1 -12L-6 -10"/></g>`;

export const karte = {
  id: "pyramiden", kat: "geschichte", titel: "Wie wurden die Pyramiden gebaut?", kurz: "Pyramiden",
  deckel: `<circle cx="154" cy="46" r="24" class="fa rand"/><path class="fc rand" d="M96 34L14 168L122 184Z"/><path class="fd rand" d="M96 34L122 184L186 160Z"/><path class="lt dick" d="M74 70L104 78L122 73M54 102L109 113L143 105M34 135L116 148L165 132M66 104L62 138M88 75L84 108M92 111L90 143M76 143L72 176M44 137L40 171"/>`,
};

export default {
  einstieg: "Kein Kran, kein Lkw, und trotzdem ein Berg aus Stein, höher als der Stephansdom. Vieles davon ist heute gut geklärt. Eine große Frage ist noch immer offen.",
  schaetz: { f: "In der Cheops-Pyramide stecken rund 2,3 Millionen Blöcke. Nimm an, der Bau hat 20 Jahre gedauert. Wie viele waren das pro Tag?", min: 0, max: 1000, schritt: 5, r: 315, e: "Blöcke", w: "Rund 315 am Tag, ohne einen einzigen freien Tag. Bei zehn Stunden Arbeit ist das etwa alle zwei Minuten einer. Die 20 Jahre sind eine Annahme, genau weiß man es nicht." },
  schritte: [
    {
      h: "Die meisten Steine liegen weit unten",
      t: ["Die Cheops-Pyramide in Giseh ist über 4.500 Jahre alt und war ursprünglich rund 147 Meter hoch. Geschätzt stecken 2,3 Millionen Steinblöcke darin. Viele davon wiegen um die zweieinhalb Tonnen, also mehr als ein großes Auto.",
        "Ein Glück für die Bauleute: Unten braucht es am meisten Material. Schon bei einem Fünftel der Höhe ist fast die Hälfte verbaut. Bis ganz hinauf mussten nur noch wenige Steine."],
      g(el) {
        const m = 1.18, b = 196, mx = 150, breit = (h) => 115 * m * (1 - h / 147), H = 10.5;
        const s = bild(el, 340, 222, "Pyramide wächst Schicht für Schicht, daneben der Stephansdom", `<path class="ld punktiert" d="M${mx - 115 * m} ${b}L${mx} ${b - 147 * m}L${mx + 115 * m} ${b}"/><g id="p" class="duenn"></g><path class="lt dick" d="M6 ${b}H334"/>
          <path class="fd rand" d="M306 ${b}V${b - 74}L309 ${b - 84}L311.500 ${b - 136 * m}L314 ${b - 84}L317 ${b - 74}V${b}Z"/><path class="fd rand" d="M317 ${b}V${b - 34}L322 ${b - 58}H332V${b}Z"/>${T(334, 215, "Stephansdom", "klein ende")}${T(mx, 215, "Cheops-Pyramide", "klein mitte")}`);
        const z = zeile(el);
        regler(el, { name: "Schon gebaut", min: 0, max: 147, schritt: 3, wert: 30, text: (h) => `${h} Meter` }, (h) => {
          let o = ""; for (let y = 0, r = 0; y < h; y += H, r++) { const e = Math.min(h, y + H), w = breit(y), n = Math.max(1, Math.round(w / 9)), q = (2 * w) / n; o += `<path class="fc rand" d="M${mx - w} ${b - y * m}L${mx - breit(e)} ${b - e * m}H${mx + breit(e)}L${mx + w} ${b - y * m}Z"/>`; for (let i = 1; i < n; i++) { const x = mx - w + (i + (r % 2 ? 0 : 0.5)) * q; if (Math.abs(x - mx) < breit(e) - 1) o += `<path class="lt" style="stroke-width:.8" d="M${x.toFixed(1)} ${(b - y * m).toFixed(1)}V${(b - e * m).toFixed(1)}"/>`; } }
          $(s, "#p").innerHTML = o; const a = 1 - (1 - h / 147) ** 3;
          z.innerHTML = h === 147 ? "Fertig: <b>2,3 Millionen Blöcke</b>, rund zehn Meter höher als der Stephansdom." : h ? `<b>${zahl(a * 2.3, a < 0.99 ? 1 : 2)} Millionen Blöcke</b> verbaut, das sind ${Math.min(99, Math.round(a * 100))} Prozent.` : "Leerer Bauplatz. Schieb den Regler nach oben.";
        });
        zeile(el, "Im richtigen Größenverhältnis, die Blöcke sind viel zu groß gezeichnet.");
      },
    },
    {
      h: "Nasser Sand halbiert die Mühe",
      t: ["Gezogen wurden die Blöcke auf Schlitten. Auf trockenem Sand schiebt sich davor ein kleiner Haufen auf, und der bremst gewaltig. Ein späteres ägyptisches Grabbild zeigt, was dagegen hilft: Ein Mann gießt vor dem Schlitten Wasser aus.",
        "Forscher aus Amsterdam haben das 2014 nachgemessen. Mit der richtigen Menge Wasser kleben die Sandkörner aneinander, und das Ziehen kostet nur noch halb so viel Kraft. Bei zu viel Wasser ist der Vorteil wieder weg."],
      g(el) {
        const w0 = wuerfel(31), tropfen = Array.from({ length: 110 }, () => [(104 + w0() * 234).toFixed(1), (132 + w0() * 34).toFixed(1)]);
        const s = bild(el, 340, 168, "Männer ziehen einen Steinblock auf einem Schlitten über Sand", `<g class="zu"></g><rect x="-4" y="126" width="348" height="46" class="fc"/><g id="n" class="voll"></g><path id="pf" class="fb rand"/><path class="lt dick" d="M-4 126H344"/><path id="f" class="fc rand"/><path class="lt dick" d="M100 112H324"/>
          <rect x="18" y="62" width="70" height="48" class="fd rand"/><path class="fa rand" d="M8 112H98Q108 112 110 102L116 105Q113 122 98 122H8Z"/><g id="g"><circle cx="92" cy="78" r="4" class="fl"/><path class="lt dick" d="M92 82V98M92 98L88 111M92 98L97 111M92 86L104 88"/><path class="fb rand" d="M102 82h11l-2 10h-8Z"/></g><path id="w" class="lb dick punktiert"/><g id="m"></g><text id="t" x="334" y="24" class="mittel ende"></text>`);
        const z = zeile(el);
        regler(el, { name: "Wasser im Sand", min: 0, max: 10, schritt: 0.5, wert: 0, text: (w) => `${zahl(w, w % 1 ? 1 : 0)} %` }, (w) => {
          const k = w < 3 ? 1 - w / 6 : w <= 5 ? 0.5 : Math.min(1, 0.5 + (w - 5) / 8), n = Math.round(10 * k), hf = w < 3 ? 1 - w / 3 : 0;
          $(s, "#m").innerHTML = Array.from({ length: n }, (_, i) => mensch(320 - i * 19, 126)).join("");
          setze($(s, "#f"), { d: `M112 126Q${118 + 8 * hf} ${126 - 24 * hf} ${124 + 16 * hf} 126Z`, opacity: hf > 0.05 ? 1 : 0 });
          $(s, "#n").innerHTML = tropfen.slice(0, w * 11).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" class="fb"/>`).join(""); setze($(s, "#pf"), { d: w > 6 ? `M112 126Q${150 + w * 4} ${126 + w * 1.4} ${190 + w * 8} 126Z` : "" }); setze($(s, "#w"), { d: w ? "M113 92Q122 100 124 124" : "" });
          $(s, "#t").textContent = `${n} Leute`;
          z.innerHTML = w < 1.5 ? "Trocken: Vor dem Schlitten türmt sich <b>Sand</b> auf." : w < 2.5 ? "Schon besser, der Haufen wird kleiner." : w <= 5 ? "Genau richtig: Der Sand ist fest, es braucht nur noch <b>halb so viele</b> Leute." : "Zu nass: Der Sand wird weich, der Vorteil <b>verschwindet</b>.";
        });
        zeile(el, "Vereinfachtes Beispiel, die zehn Leute sind frei gewählt.");
      },
    },
    {
      h: "Ein Logbuch erzählt vom Nachschub",
      t: ["2013 tauchten am Roten Meer uralte Papyri auf. Darunter ist das Logbuch von Merer. Er fuhr mit seiner Mannschaft hellen Kalkstein für die Außenseite nach Giseh, mit dem Schiff über den Nil und durch künstliche Wasserwege.",
        "In den Papyri geht es auch um die Verpflegung, etwa um Lieferungen von Brot. Dazu passen die Gräber der Arbeiter gleich neben den Pyramiden. Ein Sklavenheer war es nach heutigem Stand nicht. Es waren Fachleute und viele Helfer, die vermutlich eine Dienstpflicht erfüllten."],
      g(el) {
        const W = [[284, 176], [226, 160], [206, 118], [168, 96], [128, 92]], O = [[284, 176, 0, "Steinbruch Tura", "Merers Leute laden Kalksteinblöcke auf das Schiff."], [206, 118, 0.42, "Zwischenstopp", "Kurzer Halt bei der Verwaltung, dann geht es weiter."], [128, 92, 1, "Hafen von Giseh", "Abladen, und am nächsten Tag zurück um die nächste Ladung."], [80, 188, null, "Arbeiterstadt", "Ausgrabungen fanden lange Unterkünfte und viele Tierknochen. Fleisch gab es also reichlich."]];
        const s = bild(el, 340, 220, "Karte mit Nil, Steinbruch Tura und Baustelle in Giseh", `<g class="zu"></g><path class="lb" style="stroke-width:30;stroke-linecap:butt" d="M262 236C214 190 236 150 214 118C196 88 222 40 206 -14"/><path class="lb" style="stroke-width:14" d="M206 112Q176 92 128 92"/>${T(238, 34, "Nil", "klein")}
          <path class="fc rand" d="M66 22L22 84L78 92Z"/><path class="fd rand" d="M66 22L78 92L110 80Z"/><path class="fd rand" d="M262 190L276 152L296 160L312 146L336 194Z"/><path class="lt" d="M270 178H330M276 166H322"/>${[[48, 146], [80, 134], [112, 148]].map(([x, y]) => `<path class="fp rand" d="M${x - 14} ${y + 18}V${y}H${x + 14}V${y + 18}Z"/><path class="fl" d="M${x - 4} ${y + 18}v-10h8v10Z"/><path class="lt" d="M${x - 14} ${y + 4}H${x + 14}"/>`).join("")}<path class="ld dick" d="M80 128q-6 -6 0 -11t0 -11"/>
          <g id="b"><path class="fa rand" d="M-20 -3H20L13 9H-13Z"/><rect x="-13" y="-13" width="12" height="10" class="fc rand"/><rect x="1" y="-13" width="12" height="10" class="fc rand"/></g>
          ${[[298, 206], [172, 146], [132, 62], [80, 188]].map(([x, y], i) => `<g class="o"><circle cx="${x}" cy="${y}" r="20" class="fd" opacity="0"/><circle cx="${x}" cy="${y}" r="12" class="fd rand"/><text x="${x}" y="${y + 5}" class="mitte">${i + 1}</text></g>`).join("")}`);
        const z = zeile(el); let ziel = 0, ist = 0, alt = 0;
        const boot = () => { const [x, y] = auf(W, ist); setze($(s, "#b"), { transform: `translate(${x - (ist < 0.05 ? 22 : 0)} ${y})` }); };
        lauf(el, (t) => { const d = Math.min(0.05, t - alt); alt = t; if (Math.abs(ziel - ist) > 0.003) { ist += Math.sign(ziel - ist) * Math.min(Math.abs(ziel - ist), d * 0.45); boot(); } });
        const nimm = (i) => { if (O[i][2] !== null) { ziel = O[i][2]; if (ruhig()) ist = ziel; } boot(); $$(s, ".o").forEach((g, j) => { setze(g.children[1], { class: `${i === j ? "fl" : "fd"} rand` }); setze(g.children[2], { class: `mitte ${i === j ? "aufl fett" : ""}` }); }); z.innerHTML = `<b>${O[i][3]}:</b> ${O[i][4]}`; };
        tippbar(s, ".o", nimm); nimm(0);
        zeile(el, "Tipp auf die Nummern. Grobe Karte, nicht maßstäblich.");
      },
    },
    {
      h: "Und wie kamen sie hinauf? Noch offen",
      t: ["Dass es Rampen gab, gilt als ziemlich sicher. Reste davon liegen noch in Giseh. Im Steinbruch Hatnub fand man eine steile Rampe mit Stufen und Pfostenlöchern, etwa aus der Zeit des Cheops.",
        "Wie die Rampen an der Pyramide selbst verlaufen sind, weiß bis heute niemand. Es gibt mehrere Ideen, und jede hat einen Haken. Schau dir vier davon an."],
      g(el) {
        const A = [176, 26], L = [44, 164], V = [196, 196], R = [304, 150], P = (a, b, q) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q], kl = (q) => P(L, A, q), kv = (q) => P(V, A, q), kr = (q) => P(R, A, q);
        const pyr = `<path class="fc rand" d="M${A}L${L}L${V}Z"/><path class="fd rand" d="M${A}L${V}L${R}Z"/>`;
        const im = (u, h) => { const a = kl(h), b = kv(h); return P(a, b, u); };
        const zick = [im(0.2, 0), im(0.85, 0.13), im(0.18, 0.27), im(0.84, 0.41), im(0.18, 0.55), im(0.82, 0.69), im(0.3, 0.82)];
        const spir = [[kl(0.02), kv(0.12), kr(0.23)], [kl(0.42), kv(0.52), kr(0.61)], [kl(0.74), kv(0.82), kr(0.88)]];
        const dr = (h) => { const a = P(kl(h), kv(h), 0.24), b = P(kl(h + 0.07), kv(h + 0.07), 0.8), c = P(kv(h + 0.14), kr(h + 0.14), 0.62); return [a, b, c]; }, inn = [dr(0.04), dr(0.3), dr(0.54)];
        const wege = [[[[334, 134], [40, 105]]], [zick], spir, inn];
        const G = [`<path class="fd rand" d="M40 105L334 134H44Z"/><path class="fc rand" d="M17 134L40 105L63 134Z"/><path class="lt dick" d="M4 134H337"/><path class="lt" d="M40 146V156M334 146V156M40 151H334"/>${T(187, 174, "fast 1,5 Kilometer", "klein mitte")}${T(187, 72, "Im richtigen Größenverhältnis", "klein mitte")}`,
          `${pyr}<path class="la sehrfett" d="${linie(zick)}"/>`, `${pyr}${spir.map((p) => `<path class="la sehrfett" d="${linie(p)}"/>`).join("")}`, `${pyr}${inn.map((p) => `<path class="la fett punktiert" d="${linie(p)}"/>`).join("")}`];
        const TX = ["Lang und einfach. Der Haken: Bei zehn Prozent Steigung wird sie <b>riesig</b>, und das meiste davon müsste man wieder abtragen.", "Im Zickzack hinauf, das spart Platz. Der Haken: Es gibt kaum <b>Funde</b>, die dafür sprechen.", "Führt außen herum. Der Haken: Sie verdeckt die Pyramide, und so lassen sich die <b>Kanten kaum vermessen</b>.", "Ein Gang im Inneren. Der Haken: <b>Bewiesen</b> ist er nicht."];
        const s = bild(el, 340, 226, "Vier Ideen für Rampen", `<g id="g"></g><g id="k" class="voll"><rect x="-8" y="-12" width="16" height="11" class="fp rand"/><path class="lt dick" d="M-10 0H10"/></g>`);
        const z = zeile(el); let art = 0, seit = 0, jetzt = 0;
        lauf(el, (t) => { jetzt = t; const w = wege[art], q = ruhig() ? 0.6 : ((t - seit) * 0.09 * (art ? 1.6 : 1)) % 1, i = Math.min(w.length - 1, Math.floor(q * w.length)), [x, y] = auf(w[i], q * w.length - i); setze($(s, "#k"), { transform: `translate(${x.toFixed(1)} ${(y - 1).toFixed(1)})` }); });
        zeile(el, "Alle vier sind Vermutungen, vielleicht war es auch eine Mischung.");
        wahl(el, ["Gerade", "Kehren", "Spirale", "Innen"], (i) => { art = i; seit = jetzt; $(s, "#g").innerHTML = G[i]; z.innerHTML = TX[i]; });
      },
    },
  ],
  paare: [["Merer", "schrieb ein Logbuch über Steintransporte"], ["Tura", "Steinbruch für den hellen Kalkstein"], ["Nasser Sand", "halbiert die Kraft beim Ziehen"], ["Rampen", "ihr genauer Verlauf ist ungeklärt"]],
  merk: "Schlitten, nasser Sand, Schiffe und gut versorgte Arbeiter haben die Pyramiden möglich gemacht. Wie die Rampen genau ausgesehen haben, ist bis heute offen.",
  frage: { f: "Was weiß man über den Pyramidenbau bis heute nicht sicher?", a: ["Wie der Kalkstein nach Giseh gekommen ist", "Ob nasser Sand beim Ziehen hilft", "Wie die Rampen verlaufen sind"], r: 2, w: "Den Transport beschreibt Merers Logbuch, den nassen Sand haben Physiker gemessen. Für die Rampen gibt es nur mehrere Ideen." },
  quellen: [["National Geographic: Giza Pyramids", "https://www.nationalgeographic.com/history/article/giza-pyramids"], ["Universität Amsterdam: Nasser Sand", "https://iop.uva.nl/content/news/2014/00/prl-egyptian-pyramids.html"], ["London Review of Books: Merers Papyri", "https://www.lrb.co.uk/the-paper/v47/n08/robert-cioffi/in-gold-and-lapis-lazuli"], ["Discover: Giza Pyramids", "https://www.discovermagazine.com/giza-pyramids-1153"], ["Wikipedia: Egyptian pyramid construction techniques", "https://en.wikipedia.org/wiki/Egyptian_pyramid_construction_techniques"], ["Wikipedia: Stephansdom, Höhe 136 Meter", "https://en.wikipedia.org/wiki/St._Stephen%27s_Cathedral,_Vienna"], ["Blöcke pro Tag bei angenommenen 20 Jahren, Anteil je Höhe und Rampenlänge: eigene Rechnung", ""]],
};
