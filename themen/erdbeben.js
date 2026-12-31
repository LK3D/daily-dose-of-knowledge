import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, pfeil, ruhig, zahl, T } from "../grafik.js";

const VP = 6, VS = 3.5; // Kilometer pro Sekunde in der Erdkruste
// Umriss Österreichs in Länge und Breite, grob
const AT = [[9.53, 47.27], [9.6, 47.06], [10.1, 46.85], [10.47, 46.87], [11, 46.77], [11.16, 46.96], [11.6, 47], [12.15, 47.05], [12.2, 46.88], [12.4, 46.7], [12.75, 46.64], [13.7, 46.52], [14.55, 46.4], [14.9, 46.61], [15.65, 46.7], [16.02, 46.67], [16.1, 46.87], [16.5, 47], [16.45, 47.4], [16.7, 47.55], [16.42, 47.67], [16.75, 47.69], [17.09, 47.72], [17.16, 48], [16.95, 48.25], [16.9, 48.7], [16.4, 48.74], [15.75, 48.86], [15, 49], [14.7, 48.6], [14.05, 48.6], [13.83, 48.76], [13.5, 48.58], [13.4, 48.36], [12.78, 48.12], [12.95, 47.75], [13.05, 47.5], [12.75, 47.67], [12.2, 47.6], [11.4, 47.45], [10.9, 47.5], [10.45, 47.56], [10.2, 47.3], [9.97, 47.53], [9.75, 47.58]];
const ort = ([l, b]) => [15 + (l - 9.5) * 40.5, 16 + (49.02 - b) * 60];
const haus = (id) => `<g id="${id}"><rect x="-17" y="-26" width="34" height="26" class="fp rand"/><path class="fa rand" d="M-23 -26L0 -46L23 -26Z"/><rect x="-5" y="-15" width="10" height="15" class="fl"/></g>`;

export const karte = {
  id: "erdbeben", kat: "weltall", titel: "Warum bebt die Erde?", kurz: "Erdbeben",
  deckel: `<path class="fb rand" d="M14 128H92L78 148L96 164L84 186H14Z"/><path class="fc rand" d="M108 106H186V186H100L112 158L94 142Z"/><g transform="translate(62 128) rotate(-7)"><rect x="-32" y="-52" width="56" height="52" class="fp rand"/><path class="fa rand" d="M-42 -52L-4 -88L34 -52Z"/><rect x="-12" y="-30" width="18" height="30" class="fl"/></g><path class="la fett" d="M120 78q10 -12 0 -26M136 88q18 -24 0 -48M152 98q26 -36 0 -70"/>`,
};

export default {
  einstieg: "Fester Boden ist gar nicht so fest. Auch unter Österreich wird geschoben und gedrückt, und manchmal spürt man das bis ins Wohnzimmer.",
  schaetz: { f: "Wie viele Erdbeben spüren Menschen in Österreich im Schnitt pro Jahr?", min: 0, max: 300, schritt: 5, r: 70, e: "Beben", w: "Laut GeoSphere Austria sind es rund 70. Die meisten merkt man nur als kurzes Rütteln." },
  schritte: [
    {
      h: "Von Süden drückt eine Platte",
      t: ["Die äußerste Schicht der Erde ist in große Platten zerbrochen. Sie wandern ganz langsam, es geht nur um Zentimeter im Jahr. Wo zwei zusammenstoßen, gleiten sie nicht sanft vorbei, sondern verkeilen sich.",
        "Bei uns drückt die Adriatische Platte nach Norden gegen die Eurasische. So sind die Alpen entstanden, und geschoben wird bis heute. Darum bebt es in manchen Gegenden Österreichs öfter als in anderen."],
      g(el) {
        const O = [[[9.67, 47.33], "Rheintal", "In Vorarlberg liegt eine der aktivsten Zonen des Landes."], [[11.1, 47.25], "Inntal", "In Namlos, etwas nördlich davon, war 1930 ein Beben mit Magnitude 5,3."], [[13.85, 46.72], "Bei Villach", "Hier war 1690 das Beben mit der höchsten Magnitude im Land, geschätzt 6,4."], [[15.05, 47.42], "Mur- und Mürztal", "In Kindberg hat es schon 1267 kräftig gebebt."], [[15.82, 47.65], "Semmering", "1964 gab es hier ein Beben mit Magnitude 5,3."], [[16.45, 47.97], "Wiener Becken", "Es senkt sich langsam ab. Dabei ruckt es in acht bis zehn Kilometern Tiefe."]];
        const s = bild(el, 340, 214, "Karte von Österreich mit sechs Erdbebenzonen", `<path class="fd rand" d="M${AT.map((p) => ort(p).map((v) => v.toFixed(1)).join(" ")).join("L")}Z"/>${T(96, 40, "Eurasische Platte", "klein mitte")}<g id="p"></g>${T(170, 202, "Adriatische Platte", "klein mitte")}<circle id="w" class="la dick"/>
          ${O.map(([p]) => { const [x, y] = ort(p); return `<g class="o"><circle cx="${x}" cy="${y}" r="17" class="fd" opacity="0"/><circle cx="${x}" cy="${y}" r="9" class="fc rand voll"/></g>`; }).join("")}`);
        const z = zeile(el); let an = 5;
        const nimm = (i) => { an = i; $$(s, ".o").forEach((g, j) => setze(g.lastElementChild, { class: `${i === j ? "fa" : "fc"} rand voll` })); z.innerHTML = `<b>${O[i][1]}:</b> ${O[i][2]}`; };
        lauf(el, (t) => { const q = ruhig() ? 0.5 : (t * 0.7) % 1, [x, y] = ort(O[an][0]), d = ruhig() ? 0 : -((t * 7) % 14) + 7; setze($(s, "#w"), { cx: x, cy: y, r: 10 + q * 18, opacity: 1 - q });
          $(s, "#p").innerHTML = [50, 88, 252, 290].map((X) => pfeil(X, 206 + d * 0.6, X, 184 + d * 0.6, "la fett", 11)).join(""); });
        tippbar(s, ".o", nimm); nimm(5);
        zeile(el, "Tipp auf die Punkte. Grobe Karte.");
      },
    },
    {
      h: "Langsam spannen, plötzlich rucken",
      t: ["An einem Bruch im Gestein haken sich die beiden Seiten ineinander fest. Von hinten wird aber weitergeschoben. Das Gestein verbiegt sich wie ein Lineal und speichert dabei immer mehr Spannung.",
        "Irgendwann hält die Stelle nicht mehr. Was sich in vielen Jahren aufgebaut hat, löst sich auf einen Schlag. Die Seiten springen aneinander vorbei, und der Ruck läuft als Welle durch den Boden. Das ist das Beben."],
      g(el) {
        const baum = (x, y) => `<g transform="translate(${x} ${y})"><circle r="8" class="fb rand"/></g>`;
        const s = bild(el, 340, 204, "Blick von oben auf einen Bruch, eine Straße verbiegt sich und reißt", `<g class="zu"></g><g id="g"><g id="o"><rect x="-60" y="6" width="460" height="86" class="fd"/>${baum(40, 30)}${baum(66, 62)}${baum(232, 66)}${baum(204, 48)}</g><g id="u"><rect x="-60" y="92" width="460" height="86" class="fd"/>${baum(36, 112)}${baum(80, 134)}${baum(226, 154)}${baum(250, 120)}</g>
          <path id="s" class="lt" style="stroke-width:15;stroke-linecap:butt"/><path id="m" class="lp dick"/><path class="lt dick" d="M-60 92H300"/><circle id="r1" cx="145" cy="92" class="la fett"/><circle id="r2" cx="145" cy="92" class="la dick"/></g>
          <rect x="292" y="0" width="60" height="204" class="fgp"/><rect x="304" y="20" width="24" height="144" class="fp rand"/><rect id="f" x="304" width="24" class="fa rand"/>${T(334, 184, "Spannung", "klein ende hof")}<g id="pf"></g>`);
        const z = zeile(el);
        let d = 21, rutsch = 0, grenzwert = 35, beben = -9, jetzt = 0;
        const mal = () => {
          const v = d - rutsch, x = (y) => 145 + (y < 92 ? 1 : -1) * (d / 2 - (v / 2) * Math.exp(-Math.abs(y - 92) / 26)), teil = (a, b) => Array.from({ length: 15 }, (_, i) => { const y = a + ((b - a) * i) / 14; return `${i ? "L" : "M"}${x(y + (y === 92 ? (a < 92 ? -0.01 : 0.01) : 0)).toFixed(1)} ${y.toFixed(1)}`; }).join(""), D = teil(6, 92) + teil(92.01, 178);
          setze($(s, "#s"), { d: D }); setze($(s, "#m"), { d: D }); setze($(s, "#o"), { transform: `translate(${d / 2} 0)` }); setze($(s, "#u"), { transform: `translate(${-d / 2} 0)` });
          const h = Math.max(2, (v / 42) * 144); setze($(s, "#f"), { y: 164 - h, height: h });
        };
        lauf(el, (t) => { jetzt = t; const q = t - beben, an = q < 1.6; setze($(s, "#g"), { transform: an ? `translate(${(Math.sin(q * 55) * 5 * (1 - q / 1.6)).toFixed(1)} ${(Math.cos(q * 43) * 2 * (1 - q / 1.6)).toFixed(1)})` : "" }); [0, 0.25].forEach((v, i) => setze($(s, `#r${i + 1}`), { r: Math.max(0, (q - v) * 110), opacity: an && q > v ? 1 - q / 1.6 : 0 })); });
        $(s, "#pf").innerHTML = pfeil(206, 20, 258, 20, "la fett", 11) + pfeil(84, 166, 32, 166, "la fett", 11);
        mal(); z.innerHTML = "Die Straße ist schon <b>verbogen</b>, der Bruch hält noch.";
        zeile(el, "Blick von oben. Vereinfachtes Modell.");
        knopf(el, "Weiterschieben", () => {
          if (d > 100) { d = 0; rutsch = 0; }
          d += 7;
          if (d - rutsch >= grenzwert) { rutsch = d; beben = jetzt; grenzwert = [28, 42, 35][Math.floor(d / 7) % 3]; z.innerHTML = "<b>Es bebt.</b> Die Straße ist gerissen, die Spannung ist weg."; }
          else z.innerHTML = d - rutsch < 15 ? "Es baut sich wieder <b>Spannung</b> auf. Von außen merkt man nichts." : "Die Straße verbiegt sich, der Bruch <b>hält noch</b>.";
          mal();
        });
      },
    },
    {
      h: "Erst das Zittern, dann das Rütteln",
      t: ["Vom Herd laufen zwei Arten von Wellen los. Die P-Wellen stauchen und dehnen das Gestein und sind mit rund 6 Kilometern pro Sekunde die schnellsten. Die S-Wellen schütteln es quer dazu und schaffen nur etwa 3,5.",
        "Darum kommt die S-Welle immer später an. Je größer der Abstand zwischen den beiden, desto weiter weg war das Beben. Jede Sekunde dazwischen steht für rund acht Kilometer."],
      g(el) {
        const X = (t) => 16 + t * 8.6, tr = (t, p, q) => { const a = t < p ? 0 : t < q ? 5 : 21 * Math.exp(-(t - q) / 7); return a * Math.sin(t * 5.1) * (0.65 + 0.35 * Math.sin(t * 1.7)); };
        const s = bild(el, 340, 226, "Zwei Wellen laufen vom Erdbebenherd zu einem Haus, darunter schreibt ein Messgerät mit", `<g class="zu"></g><clipPath id="erdbeben-bo"><rect y="62" width="340" height="76"/></clipPath><rect x="-4" y="62" width="348" height="76" class="fd rand"/><g clip-path="url(#erdbeben-bo)"><circle id="p" cx="26" cy="84" class="lb dick"/><circle id="s" cx="26" cy="84" class="la fett"/></g><text id="pt" y="128" class="klein fett ende hof">P</text><text id="st" y="128" class="klein fett ende hof">S</text>
          <path class="fc rand" d="M26 70l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1Z"/>${T(16, 128, "Herd", "klein hof")}${haus("h")}<path class="ld" d="M16 184H326"/><path id="k" class="lt dick"/><g id="a"><path class="lb dick" d="M0 160V208"/>${T(0, 222, "P", "klein mitte fett")}</g><g id="b"><path class="la dick" d="M0 160V208"/>${T(0, 222, "S", "klein mitte fett")}</g>`);
        const z = zeile(el);
        let km = 100, t = 20;
        const mal = () => {
          const p = km / VP, q = km / VS, hx = 26 + km * 2.6, w = tr(t, p, q);
          setze($(s, "#p"), { r: t * VP * 2.6 }); setze($(s, "#s"), { r: t * VS * 2.6 });
          [["#pt", VP], ["#st", VS]].forEach(([k, v]) => { const x = 14 + t * v * 2.6; setze($(s, k), { x, opacity: x > 62 && x < 336 ? 1 : 0 }); });
          setze($(s, "#h"), { transform: `translate(${hx + w * 0.35} 62) rotate(${(w * 0.6).toFixed(1)})` });
          let d = `M16 184`; for (let i = 0; i <= t; i += 0.12) d += `L${X(i).toFixed(1)} ${(184 - tr(i, p, q)).toFixed(1)}`; setze($(s, "#k"), { d });
          setze($(s, "#a"), { transform: `translate(${X(p)} 0)`, opacity: t >= p ? 1 : 0 }); setze($(s, "#b"), { transform: `translate(${X(q)} 0)`, opacity: t >= q ? 1 : 0 });
          z.innerHTML = t < p ? "Beim Haus ist noch alles <b>ruhig</b>." : t < q ? "Die <b>P-Welle</b> ist da: ein kurzes Zittern." : `Die <b>S-Welle</b> ist da. Abstand ${zahl(Math.round(q - p))} Sekunden, also rund <b>${km} Kilometer</b>.`;
        };
        wahl(el, ["50 km weg", "100 km weg"], (i) => { km = i ? 100 : 50; mal(); }, 1);
        regler(el, { name: "Zeit seit dem Beben", min: 0, max: 36, wert: 20, text: (w) => `${w} Sekunden` }, (w) => { t = w; mal(); });
        zeile(el, "Schematisch. Oben der Boden im Schnitt, unten die Aufzeichnung beim Haus.");
      },
    },
    {
      h: "Eine Stufe mehr heißt 32-mal Energie",
      t: ["Die Stärke eines Bebens gibt man als Magnitude an. Die Skala täuscht aber. Eine Stufe mehr bedeutet rund 32-mal so viel Energie, zwei Stufen schon das Tausendfache. So eine Skala nennt man logarithmisch.",
        "Bei uns gibt es laut GeoSphere Austria alle zwei bis drei Jahre leichte Schäden an Gebäuden. Ein Beben mit schweren Schäden kommt etwa alle hundert Jahre vor."],
      g(el) {
        const g = 190, R = (m) => 78 * 10 ** (0.5 * (m - 7)), B = { 53: "So stark war das Beben 1972 bei <b>Seebenstein</b> in Niederösterreich.", 58: "Auf diese Stärke schätzt man das Beben 1590 bei <b>Ried am Riederberg</b>.", 64: "Auf diese Stärke schätzt man das Beben 1690 bei <b>Villach</b>.", 70: "So stark war das Beben 2010 in <b>Haiti</b>." };
        const s = bild(el, 340, 214, "Kugeln zeigen die Energie von Erdbeben", `<path class="lt dick" d="M10 ${g}H330"/>${[6, 7].map((m) => `<circle cx="226" cy="${g - R(m)}" r="${R(m)}" class="ld punktiert"/>`).join("")}<circle cx="60" cy="${g - R(5.3)}" r="${R(5.3)}" class="fb rand"/>${T(60, 208, "1972: 5,3", "klein mitte")}<circle id="k" cx="226" class="fa rand"/><text id="s6" x="226" y="${g - 2 * R(6) - 6}" class="klein mitte">6</text>${T(226, g - 2 * R(7) - 6, "7", "klein mitte")}<text id="t" x="226" y="208" class="klein mitte fett"></text><text id="v" x="60" y="70" class="gross mitte"></text><text id="v2" x="60" y="90" class="klein mitte">so viel Energie</text>`);
        const z = zeile(el);
        regler(el, { name: "Magnitude", min: 4, max: 7, schritt: 0.1, wert: 5.3, text: (m) => zahl(m, 1) }, (m) => {
          const f = 10 ** (1.5 * (m - 5.3)), r = R(m), w = f > 100 ? zahl(Math.round(f / 10) * 10) : f >= 9.5 || Math.abs(f - 1) < 0.01 ? zahl(Math.round(f)) : zahl(f, 1), kl = f < 0.99;
          setze($(s, "#k"), { r, cy: g - r }); $(s, "#t").textContent = zahl(m, 1); $(s, "#v").textContent = kl ? `1/${zahl(Math.round(1 / f))}` : `${w}-mal`; $(s, "#v2").textContent = kl ? "der Energie" : "so viel Energie"; setze($(s, "#s6"), { opacity: m > 6.05 ? 0 : 1 });
          z.innerHTML = B[Math.round(m * 10)] || (m < 5.3 ? "Schwächer als das Beben von Seebenstein 1972." : `Das ist rund <b>${w}-mal</b> die Energie des Bebens von Seebenstein 1972.`);
        });
        zeile(el, "Der Rauminhalt der Kugeln entspricht der Energie.");
      },
    },
  ],
  paare: [["P-Welle", "kommt zuerst an, staucht und dehnt den Boden"], ["S-Welle", "kommt später und schüttelt quer"], ["Magnitude", "Maß für die Energie eines Bebens"], ["Adriatische Platte", "drückt von Süden gegen die Alpen"]],
  merk: "Platten schieben, das Gestein verhakt sich, und die Spannung löst sich mit einem Ruck. Jede Stufe auf der Magnitudenskala bedeutet rund 32-mal so viel Energie.",
  frage: { f: "Ein Beben hat Magnitude 4, ein anderes Magnitude 6. Wie viel mehr Energie hatte das zweite?", a: ["Eineinhalbmal so viel", "Rund 1.000-mal so viel", "Rund 64-mal so viel"], r: 1, w: "Jede Stufe bringt den Faktor 32. Zwei Stufen sind 32 mal 32, also rund 1.000." },
  quellen: [["GeoSphere Austria: Earthquakes", "https://geosphere.at/en/topics/disaster-protection/earthquakes"], ["Profil: Wie stark werden Erdbeben in Österreich?", "https://www.profil.at/wissenschaft/skala-der-wucht-wie-stark-werden-erdbeben-in-oesterreich/401363540"], ["Wikipedia: Erdbeben", "https://de.wikipedia.org/wiki/Erdbeben"], ["Wikipedia: Seismische Welle", "https://de.wikipedia.org/wiki/Seismische_Welle"], ["ZAMG: Vortrag Erdbeben in Österreich", "https://noe.gv.at/noe/Katastrophenschutz/Vortrag_Kat8_2011_Lenhardt_ZAMG_Erdbeben.pdf"], ["8 Kilometer pro Sekunde Abstand und Energievergleiche: eigene Rechnung", ""]],
};
