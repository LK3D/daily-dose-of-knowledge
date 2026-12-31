import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, wuerfel, grenze, pfeil, T } from "../grafik.js";

const stein = (x, y, g, w, k) => `<path class="${k} rand" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)}) scale(${g.toFixed(2)})" d="M-10 -3L-4 -9L6 -8L11 0L5 8L-6 8Z"/>`;
const wolke = (x, y, g, k) => `<path class="${k} rand" transform="translate(${x} ${y}) scale(${g})" d="M-34 16C-50 16 -50 -4 -34 -5C-34 -22 -10 -26 -3 -14C8 -26 30 -18 28 -4C46 -4 46 16 30 16Z"/>`;

export const karte = {
  id: "beton", kat: "gemacht", titel: "Warum wird Beton hart?", kurz: "Beton",
  deckel: `<path class="lt sehrfett" d="M104 112L66 176M112 112L154 176M50 176H172"/><circle cx="62" cy="170" r="16" class="fd rand"/><g transform="rotate(-24 108 86)"><path class="fa rand" d="M34 62H52L88 34H140Q168 40 168 86T140 138H88L52 110H34Z"/><rect x="98" y="31" width="16" height="110" class="fl"/><ellipse cx="34" cy="86" rx="9" ry="24" class="fnacht rand"/></g><g><path class="fb rand" d="M14 146L26 138L38 146L34 160H18Z"/><path class="fc rand" d="M34 124L44 118L52 128L44 138L32 134Z"/><circle cx="24" cy="122" r="7" class="fd rand"/></g>`,
};

export default {
  einstieg: "In der Mischmaschine ist es graue Suppe, ein paar Wochen später trägt es ein ganzes Haus. Mit Trocknen hat das nichts zu tun.",
  schaetz: { f: "Ein Sack Zement wiegt 25 Kilo. Wie viele Liter Wasser bindet er beim Hartwerden?", min: 0, max: 40, schritt: 1, r: 10, e: "Liter", w: "Rund 10 Liter, also 40 Prozent vom Gewicht. Das Wasser verschwindet nicht, es steckt danach fest im Stein." },
  schritte: [
    {
      h: "Viele Steine und ein Kleber",
      t: ["Beton besteht zum größten Teil aus Sand und Kies. Dazwischen sitzt der Zementleim aus Zement und Wasser. Er umhüllt jedes Korn und hält alles zusammen, wie der Teig die Nüsse im Kuchen.",
        "Entscheidend ist das Verhältnis: Auf ein Kilo Zement kommt ungefähr ein halbes Kilo Wasser. Mehr Wasser macht die Mischung flüssiger, aber auch schwächer. Was der Zement nicht braucht, hinterlässt später feine Poren."],
      g(el) {
        const r = wuerfel(7), st = Array.from({ length: 74 }, (_, i) => [((i * 0.7549) % 1) * 2 - 1, (i * 0.5698) % 1, 0.6 + r() * 0.7, r() * 360, r()]); let ze = 15, wa = 7;
        const s = bild(el, 340, 168, "Ein Haufen Frischbeton, je nach Mischung steif oder flüssig", `<defs><clipPath id="beton-h"><path id="c"/></clipPath></defs><path id="w" class="fb"/><path id="f" class="fd"/><g clip-path="url(#beton-h)"><g id="s"></g></g><path id="k" class="lt dick"/><g id="l"></g><rect x="6" y="146" width="328" height="12" class="fa rand"/>`);
        const z = zeile(el);
        const mal = () => {
          const q = wa / ze, n = grenze((q - 0.3) / 0.65, 0, 1), b = 62 + n * 88, h = 122 - n * 88, d = `M${170 - b} 146C${170 - b * 0.86} ${146 - h * 0.7} ${170 - b * 0.5} ${146 - h} 170 ${146 - h}S${170 + b * 0.86} ${146 - h * 0.7} ${170 + b} 146Z`;
          ["#c", "#f", "#k"].forEach((i) => setze($(s, i), { d }));
          setze($(s, "#w"), { d: q > 0.62 ? `M${166 - b - 12} 146Q${166 - b} 138 170 138T${174 + b + 12} 146Z` : "M0 0" });
          const zahlSt = Math.round(74 - ze * 1.35), g = Math.sqrt((b * h) / 7000);
          $(s, "#s").innerHTML = st.slice(0, zahlSt).map(([u, v, k, w, c]) => stein(170 + u * b * 0.94, 143 - v * h * 0.98, k * (0.72 + 0.2 * g), w, c > 0.6 ? "fc" : c > 0.25 ? "fp" : "fl")).join("");
          $(s, "#l").innerHTML = q < 0.36 || ze < 8 ? [[-26, 8], [-46, 6], [20, 9], [44, 6], [66, 7], [-68, 5]].map(([x, g2], i) => stein(grenze(170 + Math.sign(x) * b + x * 0.32, 14, 326), 146 - g2 * 0.6, g2 / 11, i * 50, i % 2 ? "fc" : "fp")).join("") : "";
          z.innerHTML = `Dazu ${100 - ze - wa} kg Sand und Kies. ` + (ze < 8 ? "<b>Zu wenig Kleber</b>, die Steine halten schlecht." : q < 0.36 ? "<b>Zu trocken</b>, das bröselt." : q <= 0.62 ? "<b>Gute Mischung.</b>" : "<b>Zu nass</b>, das rinnt und wird schwach.");
        };
        regler(el, { name: "Zement", min: 5, max: 30, wert: ze, text: (w) => `${w} kg` }, (w) => { ze = w; mal(); });
        regler(el, { name: "Wasser", min: 2, max: 20, wert: wa, text: (w) => `${w} kg` }, (w) => { wa = w; mal(); });
        zeile(el, "Vereinfachtes Modell für 100 Kilo Mischung.");
      },
    },
    {
      h: "Er trocknet nicht, er reagiert",
      t: ["Wäsche wird trocken, weil das Wasser verschwindet. Im Beton bleibt es: Der Zement baut es in neue Kristalle ein. Aus jedem Körnchen wachsen feine Nadeln, die sich ineinander verhaken. Deshalb wird Beton sogar unter Wasser hart.",
        "Trocknet er zu früh aus, bricht die Reaktion ab. Nach drei Tagen hat er je nach Zementsorte oft schon die halbe Festigkeit, nach 28 Tagen misst man offiziell. Ganz langsam wird er danach noch fester."],
      g(el) {
        const r = wuerfel(31), k = [[52, 46], [128, 34], [206, 52], [288, 40], [86, 112], [168, 118], [250, 122], [28, 158], [128, 178], [212, 184], [308, 168]], n = k.map(() => Array.from({ length: 34 }, (_, i) => [(i / 34) * 6.283 + (r() - 0.5) * 0.25, 0.55 + r() * 0.6])), tr = Array.from({ length: 70 }, () => [8 + r() * 324, 8 + r() * 188]).filter(([x, y]) => k.every(([a, b]) => Math.hypot(x - a, y - b) > 25));
        const st = [["frisch gemischt", 0, "Zementkörner schwimmen im Wasser."], ["4 Stunden", 0.14, "Die ersten Nadeln wachsen, der Beton <b>wird steif</b>."], ["1 Tag", 0.36, "Schon fest, aber noch schwach."], ["3 Tage", 0.6, "Je nach Zementsorte oft schon die <b>halbe</b> Festigkeit."], ["7 Tage", 0.8, "Meist schon <b>zwei Drittel</b> oder mehr."], ["28 Tage", 1, "<b>Alles verhakt.</b> Das Wasser steckt jetzt in den Kristallen."]];
        const s = bild(el, 340, 204, "Zementkörner unter dem Mikroskop, aus denen Kristallnadeln wachsen", `<g class="zu"></g><rect width="340" height="204" class="fgp"/><g id="t" class="voll"></g><path id="n" class="la"/><g id="k"></g><rect x="1" y="1" width="338" height="202" class="lt dick"/>`);
        const z = zeile(el);
        regler(el, { name: "Alter", min: 0, max: 5, wert: 0, text: (i) => st[i][0] }, (i) => {
          const g = st[i][1];
          setze($(s, "#n"), { d: g ? k.map(([x, y], j) => n[j].map(([w, l]) => { const a = 19 - g * 6, b = a + 3 + g * 40 * l; return `M${(x + a * Math.cos(w)).toFixed(1)} ${(y + a * Math.sin(w)).toFixed(1)}L${(x + b * Math.cos(w)).toFixed(1)} ${(y + b * Math.sin(w)).toFixed(1)}`; }).join("")).join("") : "M0 0" });
          $(s, "#k").innerHTML = k.map(([x, y], j) => stein(x, y, 2 - g * 0.7, j * 47, "fd")).join("");
          $(s, "#t").innerHTML = tr.slice(0, Math.round(tr.length * (1 - g))).map(([x, y]) => `<path class="fb" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" d="M0 -7C3 -2 5 0 5 3A5 5 0 0 1 -5 3C-5 0 -3 -2 0 -7Z"/>`).join("");
          z.innerHTML = st[i][2];
        });
        zeile(el, "Schematisch, stark vergrößert. Tropfen: freies Wasser.");
      },
    },
    {
      h: "Stahl hält, wo Beton reißt",
      t: ["Druck hält Beton sehr gut aus, Zug nur etwa ein Zehntel davon. Biegt sich ein Balken durch, wird er oben zusammengedrückt und unten auseinandergezogen. Genau unten reißt er dann.",
        "Darum legt man Stahlstäbe hinein, sie übernehmen den Zug. Die beiden passen gut zusammen: Bei Wärme dehnen sie sich fast gleich stark aus, und der dichte Beton schützt den Stahl vor Rost."],
      g(el) {
        let stahl = 0, last = 2; const sack = [[0, 0], [1, 0], [2, 0], [3, 0], [0.5, 1], [1.5, 1], [2.5, 1], [1, 2], [2, 2], [1.5, 3]];
        const s = bild(el, 340, 196, "Balken auf zwei Stützen mit Säcken belastet", `<path class="fl" d="M30 146L48 192H12ZM310 146L328 192H292Z"/><g id="b"></g>`);
        const z = zeile(el);
        const saecke = (y) => sack.slice(0, last).map(([x, e]) => `<g transform="translate(${113 + x * 30} ${y - 15 - e * 16})"><rect width="28" height="15" rx="6" class="fc rand"/><path class="lt" d="M7 5V10"/></g>`).join("");
        const mal = () => {
          const bruch = !stahl && last > 3, d = last * (stahl ? 1.5 : 2.6), oben = 104, unten = 146;
          if (bruch) $(s, "#b").innerHTML = `<g transform="rotate(13 30 146)"><path class="fd rand" d="M14 ${oben}H164L154 ${oben + 14}L166 ${oben + 26}L158 ${unten}H14Z"/></g><g transform="rotate(-13 310 146)"><path class="fd rand" d="M326 ${oben}H176L184 ${oben + 12}L174 ${oben + 28}L182 ${unten}H326Z"/></g><g transform="translate(0 28)">${saecke(oben)}</g>`;
          else {
            const riss = stahl ? Math.max(0, last - 4) : last - 1;
            $(s, "#b").innerHTML = `<path class="fd rand" d="M14 ${oben}Q170 ${oben + d * 2} 326 ${oben}V${unten}Q170 ${unten + d * 2} 14 ${unten}Z"/>${stahl ? `<path class="la fett" d="M22 ${unten - 11}Q170 ${unten - 11 + d * 2} 318 ${unten - 11}"/>` : ""}<path class="lt" d="${[0, -1, 1, -2, 2, -3, 3].slice(0, riss).map((i) => `M${170 + i * 21} ${unten + d - Math.abs(i) * 0.4}l${i % 2 ? 3 : -3} -8l${i % 2 ? -4 : 4} -${stahl ? 4 : 6 + last * 2}`).join("") || "M0 0"}"/>${pfeil(52, oben + 13, 84, oben + 14, "lb dick")}${pfeil(288, oben + 13, 256, oben + 14, "lb dick")}${T(170, oben + 21 + d * 0.9, "Druck", "klein mitte")}<g transform="translate(0 ${d})">${saecke(oben)}</g>${pfeil(140, 184, 104, 184, "la dick")}${pfeil(200, 184, 236, 184, "la dick")}${T(170, 188, "Zug", "klein mitte")}`;
          }
          z.innerHTML = bruch ? "<b>Gebrochen.</b> Unten war der Zug zu groß." : stahl ? (last > 4 ? "Feine Risse unten, aber der <b>Stahl hält</b>." : "Der Stahl unten fängt den Zug auf.") : last > 1 ? "Unten zeigen sich <b>Risse</b>." : "Hält noch.";
        };
        regler(el, { name: "Last", min: 1, max: 10, wert: 2, text: (w) => `${w} ${w === 1 ? "Sack" : "Säcke"}` }, (w) => { last = w; mal(); });
        wahl(el, ["Ohne Stahl", "Mit Stahl"], (i) => { stahl = i; mal(); });
        zeile(el, "Vereinfachtes Beispiel, Durchbiegung übertrieben.");
      },
    },
    {
      h: "Das CO2 steckt schon im Stein",
      t: ["Für Zement brennt man Kalkstein und Ton bei rund 1450 Grad. Dabei zerfällt der Kalk und gibt Kohlendioxid ab. Das macht rund 60 Prozent des Ausstoßes aus, der Rest kommt vor allem vom Heizen.",
        "Selbst ein ganz sauber beheizter Ofen würde also weiter CO2 abgeben. Weltweit verursacht Zement bis zu acht Prozent der Emissionen. Deshalb ersetzt man einen Teil des gebrannten Kalks durch andere Stoffe. Tipp die Teile an."],
      g(el) {
        const d = [["Kalkstein", "Beim Brennen entweicht CO2 <b>aus dem Stein selbst</b>. Sauberer heizen ändert daran nichts."], ["Flamme", "Der Ofen braucht enorme Hitze. Dieser Teil sinkt, wenn man <b>anders heizt</b>."], ["Klinker", "Das Gebrannte wird fein gemahlen, daraus wird Zement. Pro Tonne fallen <b>knapp 600 kg CO2</b> an (Deutschland 2018)."]];
        const r = wuerfel(5), st = Array.from({ length: 9 }, () => [r(), r()]); let an = 0;
        const s = bild(el, 340, 226, "Drehrohrofen mit Kalkstein, Flamme und Klinker", `<g id="w"></g><path class="fl" d="M112 134H128V196H112ZM214 152H230V196H214Z"/><g transform="rotate(7 170 122)"><rect x="70" y="100" width="204" height="44" class="fd rand"/><rect x="104" y="95" width="12" height="54" class="fb rand"/><rect x="212" y="95" width="12" height="54" class="fb rand"/><g id="o"></g></g>
          <g class="t"><path class="fgp" d="M4 82H84V218H4Z" opacity="0"/><path class="fc rand h" d="M8 196L24 164L46 152L70 170L82 196Z"/><path class="lt" d="M24 164L38 176L46 152M38 176L34 196M58 162L62 196"/><path class="lt dick" d="M46 148Q48 118 70 108M60 106L71 107L66 118"/>${T(45, 214, d[0][0], "klein mitte")}</g>
          <g class="t"><path class="fgp" d="M240 92H336V152H240Z" opacity="0"/><rect x="306" y="128" width="32" height="18" class="fl"/><path class="fa rand h" d="M308 126C290 112 280 124 266 121C270 128 258 130 232 137C258 142 268 143 266 152C282 149 290 162 308 148Z"/><path class="fc rand voll" d="M306 131C292 126 288 133 262 137C288 141 292 148 306 143Z"/>${T(298, 108, d[1][0], "klein mitte")}</g>
          <g class="t"><path class="fgp" d="M236 164H336V218H236Z" opacity="0"/><path class="fb rand h" d="M246 196Q258 176 274 178T304 180Q322 182 330 196Z"/><g class="voll">${[[262, 189], [278, 185], [294, 188], [310, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="fd rand"/>`).join("")}</g>${T(288, 214, d[2][0], "klein mitte")}</g><path class="lt dick" d="M4 198H336"/>`);
        const z = zeile(el);
        lauf(el, (t) => { $(s, "#o").innerHTML = st.map(([a, b]) => { const q = (t * 0.06 + a) % 1; return stein(80 + q * 174, 130 + b * 6, 0.5, t * 90 + a * 360, q > 0.55 ? "fa voll" : "fc voll"); }).join(""); });
        const nimm = (i) => {
          an = i; $$(s, ".h").forEach((h, j) => setze(h, { opacity: j === i ? 1 : 0.55 })); $$(s, ".t text").forEach((h, j) => setze(h, { class: `klein mitte ${j === i ? "fett" : ""}` }));
          $(s, "#w").innerHTML = `${wolke(96, 46, 1.5, an === 0 ? "fc" : "fd")}${wolke(232, 48, 1.2, an === 1 ? "fa" : "fd")}${T(91, 45, "60 %", `mittel mitte fett ${an === 0 ? "aufc" : ""}`)}${T(91, 61, "vom CO2", `klein mitte ${an === 0 ? "aufc" : ""}`)}${T(228, 47, "40 %", `mittel mitte fett ${an === 1 ? "aufa" : ""}`)}${T(228, 61, "vom CO2", `klein mitte ${an === 1 ? "aufa" : ""}`)}`;
          z.innerHTML = `<b>${d[i][0]}:</b> ${d[i][1]}`;
        };
        tippbar(s, ".t", nimm); nimm(0);
      },
    },
  ],
  paare: [["Zementleim", "Kleber aus Zement und Wasser"], ["Kies und Sand", "größter Teil vom Beton"], ["Stahlstäbe", "übernehmen den Zug im Balken"], ["Klinker", "gebrannter Kalkstein und Ton"]],
  merk: "Beton wird hart, weil Zement mit Wasser zu verhakten Kristallen reagiert. Druck hält er selbst aus, für den Zug braucht er Stahl.",
  frage: { f: "Frischer Beton liegt komplett unter Wasser. Was passiert?", a: ["Er bleibt weich, weil er nicht trocknen kann", "Er löst sich nach ein paar Tagen wieder auf", "Er wird hart, weil der Zement Wasser braucht"], r: 2, w: "Das Härten ist eine Reaktion mit Wasser. Trockenheit schadet frischem Beton mehr als Nässe." },
  quellen: [["Baunetz Wissen: Wasserzementwert", "https://www.baunetzwissen.de/beton/fachwissen/herstellung/wasserzementwert-150934"], ["Baunetz Wissen: Betonherstellung und Klimaschutz", "https://www.baunetzwissen.de/beton/fachwissen/herstellung/betonherstellung-und-klimaschutz-7229519"], ["InformationsZentrum Beton: Zement (Festigkeit nach Tagen)", "https://beton.org/fileadmin/beton-org/media/Dokumente/PDF/Service/Zementmerkbl%C3%A4tter/B1_Zement_2024-10.pdf"], ["Chemie.de: Zement", "https://www.chemie.de/lexikon/Zement"], ["Chemie.de: Stahlbeton", "https://www.chemie.de/lexikon/Stahlbeton.html"], ["Wasser pro Sack Zement: eigene Rechnung mit 40 Prozent", ""]],
};
