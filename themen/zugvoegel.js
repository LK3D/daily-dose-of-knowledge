import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, pfeil, grenze, T } from "../grafik.js";

const RAD = Math.PI / 180;
// Vogel von oben gesehen, Kopf zeigt bei w = 0 nach oben
const vogel = (x, y, g, w = 0, k = "fa rand") => `<path transform="translate(${x} ${y}) rotate(${w}) scale(${g})" class="${k}${g < 0.5 ? " voll" : ""}" d="M0 -34C6 -30 7 -22 7 -16C22 -20 46 -12 62 12C42 1 24 1 8 7C7 14 6 18 5 22L16 50L0 33L-16 50L-5 22C-6 18 -7 14 -8 7C-24 1 -42 1 -62 12C-46 -12 -22 -20 -7 -16C-7 -22 -6 -30 0 -34Z"/>`;
// Grobe Küstenlinien, abwechselnd Länge und Breite
const LAND = `25 71 18 69 13 65 10 63 5 61 6 58 10 59 12 56 14 55.5 17 58 17 61 22 65.5 25 65 21 62 23 60 29 60 24 58.5 21 56 19 54.5 14 54 11 54 10 57.5 8 56.5 9 54 5 53 3 51 -1 49.5 -4.5 48.5 -1 46 -1.5 43.5 -9 43 -9 38 -6 36.5 -2 37 0 39.5 3 42 6 43 9 44.3 10.3 43.4 11.3 42.3 12.4 41.6 13.7 41.2 15.7 40 16 38 17 39 17 40.4 18.4 40 16 41.6 14.2 42.4 13.6 43.6 12.4 44.5 12.4 45.3 13.6 45.6 13.8 44.9 15 44.5 16.5 43.4 19.3 42 20 39.5 23 36.5 24 38 23 40.5 26 40.8 27 37 30 36.3 36 36.5 35 31 39 21 43 13 52 16 59 22 56 26 48 30 57 27 66 25 72 20 77 8 80 14 88 22 94 17 98 9 103 1.5 101 13 105 9 109 12 106 19 110 21 117 24 122 31 119 35 122 38 125 39 126.5 34.5 129 36 128 40 135 44 141 52 137 54 155 59 156 51 162 56 164 61 179 62.5 190 66 180 69 160 70 140 73 113 74 104 78 80 73 68 69 44 67 33 69
-6 35.8 10 37 11 34 20 31 24 32 32 31 33 28 20 20 0 20 -10 30
12.5 38 15.5 38.2 15 36.7
8.3 41 8.6 42.5 9.4 43 9.7 41 9.5 39.1 8.4 39
-5 50 1 51 1.5 53 -2 56 -3 58.5 -5.5 58 -5 55 -3 54 -4.5 52
-166 66 -162 64 -166 61 -158 58 -165 54.5 -152 59 -140 60 -130 54 -124 48 -124 40 -118 34 -110 23 -105 20 -95 16 -95 40 -110 68 -125 70 -156 71
114 -22 122 -18 130 -12 136 -12 136 -16 140 -17.5 142 -11 146 -19 153 -26 150 -37 144 -38.5 138 -35 131 -31.5 115 -34.5
144.7 -40.7 148.3 -40.9 147 -43.6 145.8 -43.2
172.8 -34.5 178.3 -37.8 175.3 -41.5 174 -39
172.7 -40.6 174 -41.8 171 -44.5 168.5 -46.6 166.6 -46
130 31 132 35 136 36 140 41 142 45.3 145 43.3 141.8 39 140.5 35.5 136 33.6
131 -1 141 -2.6 150 -10.5 143 -9 138 -8 133 -4`.split("\n").map((z) => { const n = z.split(" ").map(Number); return n.flatMap((v, i) => (i % 2 ? [] : [[v, n[i + 1]]])); });

const AT = [[9.6, 47.5], [10.5, 46.9], [12.4, 46.8], [13.7, 46.5], [16, 46.7], [16.5, 47.5], [17, 48], [16.9, 48.6], [15, 49], [13.8, 48.7], [13, 48.2], [12.9, 47.5], [11, 47.4]];

export const karte = {
  id: "zugvoegel", kat: "natur", titel: "Wie finden Zugvögel den Weg?", kurz: "Zugvögel",
  deckel: `<circle cx="100" cy="100" r="82" class="fd rand"/><circle cx="100" cy="100" r="66" class="fp rand"/>${[0, 90, 180, 270].map((w) => `<path class="fc rand" transform="rotate(${w} 100 100)" d="M100 10L112 38H88Z"/>`).join("")}${vogel(98, 104, 1.2, 215)}`,
};

export default {
  einstieg: "Im Oktober 2022 landete ein junger Watvogel in Tasmanien. Gestartet war er elf Tage davor in Alaska, ohne Pause dazwischen. Er war erst rund fünf Monate alt.",
  schaetz: { f: "Eine junge Pfuhlschnepfe flog 2022 von Alaska nach Tasmanien, ohne einmal zu landen. Wie weit war das?", min: 1000, max: 20000, schritt: 500, r: 13500, e: "Kilometer", w: "Es waren rund 13.560 Kilometer in elf Tagen. Gemessen wurde das mit einem Satellitensender am Vogel." },
  schritte: [
    {
      h: "Die erste Richtung ist angeboren",
      t: ["Viele Jungvögel ziehen los, ohne dass ihnen ein Altvogel den Weg zeigt. Rotkehlchen und Gartengrasmücken fliegen ihre erste Reise sogar ganz allein. Die Richtung ist ihnen angeboren.",
        "Mit jeder Reise kommt Erfahrung dazu. Wer die Strecke kennt, hält sich auch an Küsten, Flüsse und Gebirge. Manche Wege sind kurz, andere gehen über einen ganzen Ozean. Vergleich zwei davon."],
      g(el) {
        const st = [
          { m: [12.4, 44.2], R: 560, p: [[13.05, 47.8], [12.7, 46], [12, 44], [11.2, 42.5]], n: ["Salzburg", "Toskana"], v: [[10, 2], [-62, 14]], t: "Hier ist der Weg gelernt: Junge Waldrappe folgen älteren Vögeln in die <b>Toskana</b>. Luftlinie sind das rund 600 Kilometer." },
          { m: [184, 9], R: 100, p: [[195, 61], [181, 50], [178, 34], [178, 16], [174, 0], [166, -20], [158, -33], [148.3, -41]], n: ["Alaska", "Tasmanien"], v: [[12, 6], [13, 6]], t: "Die junge Pfuhlschnepfe von 2022: über den ganzen Pazifik, <b>rund 13.560 Kilometer</b> ohne Pause." }];
        const s = bild(el, 340, 220, "Erdkugel mit einer Zugstrecke", `<clipPath id="zug-kl"><circle cx="170" cy="110" r="100"/></clipPath><circle cx="170" cy="110" r="100" class="fd rand"/><g clip-path="url(#zug-kl)"><path id="l" class="fb rand"/><path id="a" class="fc rand"/></g><path id="w" class="lt dick punktiert"/><g id="o"></g><g id="v"></g><circle cx="170" cy="110" r="100" class="lt dick"/>`);
        let P = [], k = st[0];
        const auf = ([lo, la]) => { const a = (lo - k.m[0]) * RAD, b = la * RAD, c = k.m[1] * RAD; let x = Math.cos(b) * Math.sin(a), y = Math.cos(c) * Math.sin(b) - Math.sin(c) * Math.cos(b) * Math.cos(a); const vorn = Math.sin(c) * Math.sin(b) + Math.cos(c) * Math.cos(b) * Math.cos(a) > 0, h = Math.hypot(x, y) || 1; if (!vorn) { x /= h; y /= h; } return [170 + k.R * x, 110 - k.R * y, vorn]; };
        const eng = (a, n, zu) => a.flatMap((p, i) => { const q = a[i + 1] ?? (zu ? a[0] : null); return q ? Array.from({ length: n }, (_, j) => [p[0] + ((q[0] - p[0]) * j) / n, p[1] + ((q[1] - p[1]) * j) / n]) : [p]; });
        const linie = (a) => a.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
        const z = zeile(el);
        wahl(el, ["Waldrapp", "Pfuhlschnepfe"], (i) => {
          k = st[i]; P = eng(k.p, 14).map(auf);
          setze($(s, "#l"), { d: LAND.map((a) => eng(a, 4, true).map(auf)).filter((a) => a.some((p) => p[2])).map((a) => `${linie(a)}Z`).join("") });
          setze($(s, "#a"), { d: i ? "" : `${linie(AT.map(auf))}Z` }); setze($(s, "#w"), { d: linie(P) });
          $(s, "#o").innerHTML = [P[0], P.at(-1)].map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="6" class="fc rand voll"/>${T(x + k.v[j][0], y + k.v[j][1], k.n[j], "fett hof")}`).join("");
          z.innerHTML = k.t;
        });
        lauf(el, (t) => { const f = Math.min(1, ((t * 0.22) % 1.25) || 0.45) * (P.length - 1), i = grenze(Math.floor(f), 0, P.length - 2), [a, b] = [P[i], P[i + 1]], u = f - i; $(s, "#v").innerHTML = vogel(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 0.36, Math.atan2(b[0] - a[0], a[1] - b[1]) / RAD); });
      },
    },
    {
      h: "Der Himmel zeigt, wo Norden ist",
      t: ["Am Tag dient die Sonne als Kompass. Weil sie wandert, muss der Vogel die Tageszeit mitrechnen, und dafür hat er eine innere Uhr. Stare wählten im Versuch die falsche Richtung, als man ihnen die Sonne mit Spiegeln verschob.",
        "In der Nacht helfen die Sterne. Vögel lernen vermutlich keine Sternkarte auswendig, sie achten darauf, wie sich der Himmel dreht. Ein Punkt bleibt dabei stehen, und dort ist Norden. Find ihn."],
      g(el) {
        // Großer Wagen und Kassiopeia nach echten Koordinaten, Stunden und Grad vom Pol, Blick nach Norden Mitte Oktober ab 20 Uhr
        const wg = [[13.8, 40.7], [13.4, 35.1], [12.9, 34], [12.25, 33], [11.9, 36.3], [11.03, 33.6], [11.07, 28.3], [12.25, 33]], ka = [[0.15, 30.8], [0.67, 33.5], [0.95, 29.3], [1.43, 29.8], [1.9, 26.3]], C = [170, 96];
        const ort = ([h, d], w) => { const a = (h * 15 - 40 - w * 15) * RAD; return [C[0] + d * 2.2 * Math.cos(a), C[1] + d * 2.2 * Math.sin(a)]; };
        const kand = [[2.5, 0], [11.07, 28.3], [13.8, 40.7], [0.67, 33.5], [6.2, 38], [18.3, 36]]; let h0 = 0, los = -1;
        const s = bild(el, 340, 226, "Sternenhimmel, der sich um einen Punkt dreht", `<g class="zu"></g><rect width="340" height="226" class="fnacht"/><g id="b"></g>${kand.map(() => `<g class="k"><circle r="19" fill="transparent"/><circle r="6" class="fc voll"/></g>`).join("")}<g id="n"></g><path class="fd rand" d="M-4 230V204Q60 192 130 202T344 196V230Z"/><text id="nt" x="170" y="220" class="mitte fett" opacity="0">Norden</text>${[[24, 200], [48, 198], [292, 200], [318, 198]].map(([x, y]) => `<path class="fb rand" d="M${x} ${y - 34}l12 34h-24Z"/>`).join("")}`);
        const z = zeile(el, "Dreh den Himmel und tipp auf den Stern, der <b>stehen bleibt</b>.");
        const mal = () => {
          const lin = (a, w) => a.map((p, i) => { const [x, y] = ort(p, w); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join("");
          $(s, "#b").innerHTML = `${kand.slice(1).map((p) => `<path class="lc" opacity=".6" d="${lin(Array.from({ length: 13 }, (_, i) => [p[0] + (h0 * i) / 12, p[1]]), h0)}"/>`).join("")}<g opacity=".75"><path class="lc" d="${lin(wg, h0)}M${lin(ka, h0).slice(1)}"/></g>${[...wg, ...ka].map((p) => { const [x, y] = ort(p, h0); return `<circle cx="${x}" cy="${y}" r="3" class="fc voll"/>`; }).join("")}`;
          $$(s, ".k").forEach((g, i) => { const [x, y] = ort(kand[i], h0); setze(g, { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }); setze(g.lastElementChild, { class: `${i === los ? "fa" : "fc"} voll`, r: i === los ? 9 : 6 }); });
          $(s, "#n").innerHTML = los === 0 ? `${pfeil(170, 110, 170, 192, "la dick", 11)}` : ""; setze($(s, "#nt"), { opacity: los ? 0 : 1 });
        };
        regler(el, { name: "Uhrzeit", min: 0, max: 9, schritt: 0.25, wert: 0, text: (w) => { const m = (20 + w) * 60; return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")} Uhr`; } }, (w) => { h0 = w; mal(); });
        tippbar(s, ".k", (i) => { los = i; mal(); z.innerHTML = i ? "Der wandert im Lauf der Nacht. Such weiter." : "Genau. Um den <b>Polarstern</b> dreht sich der ganze Himmel. Senkrecht darunter ist Norden, im Herbst geht es also in die Gegenrichtung."; });
      },
    },
    {
      h: "Ein Kompass, den wir nicht spüren",
      t: ["Viele Zugvögel nehmen auch das Magnetfeld der Erde wahr. Sie unterscheiden dabei nicht Nord und Süd, sondern zum Pol hin und zum Äquator hin. Das erkennen sie daran, wie schräg die Feldlinien in den Boden laufen.",
        "Womit sie das spüren, ist noch nicht geklärt. Im Verdacht steht Cryptochrom, ein lichtempfindliches Eiweiß im Auge. Im Labor reagiert es auf Magnetfelder. Ob Vögel es wirklich so benutzen, wird noch untersucht."],
      g(el) {
        const E = [92, 104], R = 42, feld = [1.25, 1.7, 2.5, 4.2, 9].flatMap((L) => [1, -1].map((v) => { const a = Math.asin(Math.sqrt(1 / L)); return Array.from({ length: 41 }, (_, i) => { const th = a + ((Math.PI - 2 * a) * i) / 40, r = R * L * Math.sin(th) ** 2; return `${i ? "L" : "M"}${(E[0] + v * r * Math.sin(th)).toFixed(1)} ${(E[1] - r * Math.cos(th)).toFixed(1)}`; }).join(""); })).join("");
        const s = bild(el, 340, 208, "Magnetfeld der Erde und Neigung der Feldlinien", `<clipPath id="zug-m"><rect x="2" y="2" width="180" height="204"/></clipPath><clipPath id="zug-n"><rect x="196" y="30" width="142" height="128"/></clipPath><g clip-path="url(#zug-m)"><path class="ld" d="${feld}M92 0V208"/></g><circle cx="92" cy="104" r="42" class="fb rand"/><path class="lt" d="M50 104H134"/><g id="p"></g>
          <rect x="196" y="30" width="142" height="128" class="fp"/><g clip-path="url(#zug-n)"><path id="f" class="lb dick"/></g><g transform="translate(262 92) scale(.95)"><path class="fa rand" d="M-30 2C-18 -8 4 -10 18 -6C22 -11 30 -11 32 -4L41 -1L31 2C24 10 0 12 -14 6L-36 10Z"/><path class="fa rand" d="M-8 -5C-12 -24 -24 -34 -36 -40C-10 -40 10 -24 12 -6Z"/><circle cx="26" cy="-5" r="1.8" class="fl"/></g><path class="fd rand" d="M196 158H338V172H196Z"/><path class="lt" d="M196 30V172H338V30Z"/>${T(204, 194, "Süden", "klein")}${T(332, 194, "Norden", "klein ende")}${T(267, 20, "Feldlinien vor Ort", "klein mitte")}`);
        const z = zeile(el);
        regler(el, { name: "Der Vogel ist auf", min: 0, max: 70, wert: 47, text: (w) => (w ? `${w}° Nord` : "dem Äquator") }, (w) => {
          const a = w * RAD, n = Math.round(Math.atan(2 * Math.tan(a)) / RAD), x = E[0] + 52 * Math.cos(a), y = E[1] - 52 * Math.sin(a), c = Math.cos(n * RAD) * 160, d = Math.sin(n * RAD) * 160;
          $(s, "#p").innerHTML = vogel(x, y, 0.3, -w);
          setze($(s, "#f"), { d: [-3, -2, -1, 0, 1, 2, 3].map((i) => { const X = 267 - i * 38 * Math.sin(n * RAD), Y = 94 + i * 38 * Math.cos(n * RAD); return `M${X - c} ${Y - d}L${X + c} ${Y + d}`; }).join("") });
          z.innerHTML = w < 3 ? "Hier liegen die Linien <b>flach</b>. Der Kompass sagt nicht mehr, wohin." : `${w >= 46 && w <= 49 ? "Bei uns" : "Hier"} laufen die Linien mit rund <b>${n} Grad</b> in den Boden. ${w > 25 ? "Wo es hinuntergeht, ist der Pol." : "Je näher am Äquator, desto flacher."}`;
        });
        zeile(el, "Vereinfachtes Modell, das echte Feld ist weniger regelmäßig.");
      },
    },
    {
      h: "In der V-Form trägt die Luft mit",
      t: ["Manche Arten ziehen in V-Form. Forscher haben das bei 14 jungen Waldrappen gemessen. Die Vögel sind im Wiener Zoo aufgewachsen und folgten einem Ultraleichtflieger von Österreich in die Toskana.",
        "Außen an den Flügelspitzen steigt die Luft auf. Dort fliegt der nächste Vogel und schlägt im passenden Takt. Direkt hinter dem Vordermann würde ihn die Luft nach unten drücken. Schieb ihn an die richtige Stelle."],
      g(el) {
        let off = 0, f = 0;
        const w = (x) => { const g = (q) => q / (q * q + 90); return g(x + 44) - g(x - 44); }, trag = (o) => { let u = 0; for (let i = -42; i <= 42; i += 6) u += w(o + i); return -u; };
        const von = (x, y, g, k, kl) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${kl} rand" d="M-5 -2Q-22 ${-12 - k} -46 ${-2 - k * 1.5}Q-22 ${-1 - k * 0.7} -5 6ZM5 -2Q22 ${-12 - k} 46 ${-2 - k * 1.5}Q22 ${-1 - k * 0.7} 5 6Z"/><ellipse rx="8" ry="9" class="${kl} rand"/></g>`;
        const s = bild(el, 340, 210, "Zwei Vögel von hinten und von oben", `${[-26, 0, 26].map((x) => pfeil(66 + x, 74, 66 + x, 104, "la dick", 8)).join("")}${[[56, 38], [80, 30], [106, 18]].map(([x, l]) => pfeil(66 + x, 104, 66 + x, 104 - l, "lb dick", 8)).join("")}<g id="v"></g><rect x="246" y="26" width="92" height="180" class="fp rand"/><rect x="256" y="60" width="26" height="145" class="fa zart"/><rect x="286" y="60" width="28" height="145" class="fb zart"/>${T(120, 16, "Blick von hinten", "klein mitte")}${T(292, 16, "von oben", "klein mitte")}${vogel(269, 58, 0.3, 0, "fc rand")}<g id="o"></g>`);
        const z = zeile(el);
        lauf(el, (t) => { const k = 9 * Math.sin(t * 5), q = 142 - f * 16; $(s, "#v").innerHTML = von(66, 46, 0.95, k, "fc") + von(66 + off, q, 1.05, 9 * Math.sin(t * 5 - 0.9), "fa"); });
        regler(el, { name: "Zweiter Vogel", min: 0, max: 116, wert: 0, text: (o) => (o < 20 ? "direkt dahinter" : o < 62 ? "halb daneben" : o < 100 ? "an der Flügelspitze" : "weit daneben") }, (o) => {
          off = o; f = trag(o) / trag(84); f = Math.max(-1.6, f);
          $(s, "#o").innerHTML = vogel(269 + o * 0.43, 126, 0.3);
          $(s, "#v").innerHTML = von(66, 46, 0.95, 0, "fc") + von(66 + o, 142 - f * 16, 1.05, 0, "fa");
          z.innerHTML = f < 0 ? "Hier <b>sinkt die Luft</b>. Der Vogel muss kräftiger schlagen." : f < 0.75 ? "Die Luft trägt hier <b>kaum</b>." : "Hier <b>steigt die Luft</b> und trägt ein Stück mit.";
        });
        zeile(el, "Schematisch.");
      },
    },
  ],
  paare: [["Sonnenkompass", "klappt nur zusammen mit einer inneren Uhr"], ["Sternenkompass", "sucht den Punkt, der sich nicht dreht"], ["Magnetkompass", "achtet auf die Neigung der Feldlinien"], ["Landmarken", "Küsten, Flüsse und Berge am Weg"]],
  merk: "Zugvögel verlassen sich nicht auf einen einzigen Trick. Sonne, Sterne und Magnetfeld ergänzen einander, dazu kommen angeborene Richtung und Erfahrung. Wie der Magnetsinn genau arbeitet, ist noch offen.",
  frage: { f: "Woran erkennen Vögel in der Nacht vermutlich, wo Norden ist?", a: ["Am hellsten Stern des Himmels", "An der Stelle, wo der Mond aufgeht", "Am Punkt, um den sich die Sterne drehen"], r: 2, w: "Alle Sterne wandern, nur der Himmelspol bleibt an seinem Platz. Er liegt genau im Norden." },
  quellen: [["Cornell Lab: How Birds Find Their Way When They Migrate", "https://www.allaboutbirds.org/news/the-basics-migration-navigation/"], ["Universität Oldenburg, Einblicke: Orientierung der Zugvögel", "https://www.presse.uni-oldenburg.de/einblicke/42/mouritzen.pdf"], ["CORDIS: Wie Singvögel Magnetlinien lesen könnten", "https://cordis.europa.eu/article/id/466724-how-songbirds-could-read-the-earth-s-magnetic-lines/de"], ["Guinness World Records: Longest non-stop migration by a bird", "https://www.guinnessworldrecords.com/world-records/86385-longest-non-stop%20-migration%20-by-a-bird"], ["EurekAlert: Formationsflug der Waldrappe", "https://www.eurekalert.org/pub_releases/2014-01/eaps-ntr011614.php"], ["Luftlinie Salzburg bis Toskana und Neigung der Feldlinien: eigene Rechnung", ""]],
};
