import { $, $$, bild, zeile, regler, wahl, lauf, ruhig, setze, tippbar, wuerfel, grenze, T } from "../grafik.js";

// Vereinfachte Umrisse aus Längen- und Breitengraden.
const BRD = [[10.9, 53.95], [10.95, 53.65], [10.6, 53.37], [11.1, 53.1], [11.6, 53.03], [10.95, 52.85], [10.75, 52.6], [11.05, 52.2], [10.6, 51.98], [10.6, 51.6], [10, 51.4], [10.2, 51], [10.05, 50.6], [10.5, 50.35], [11.25, 50.27], [11.95, 50.4], [12.1, 50.32], [12.5, 49.9], [12.4, 49.75], [12.65, 49.45], [13.4, 49.05], [13.83, 48.77], [13.45, 48.56], [13, 48.27], [12.75, 48.1], [13, 47.8], [13.05, 47.5], [12.2, 47.65], [11.4, 47.45], [10.9, 47.5], [10.2, 47.35], [9.75, 47.55], [9.2, 47.68], [8.6, 47.75], [7.6, 47.57], [7.55, 48], [7.8, 48.6], [8.2, 48.98], [7.4, 49.15], [6.9, 49.2], [6.4, 49.47], [6.5, 49.8], [6.13, 50.13], [6.3, 50.45], [6, 50.78], [6.2, 51.4], [5.97, 51.83], [6.8, 51.95], [7.05, 52.25], [6.7, 52.6], [7.07, 52.8], [7.2, 53.25], [7.1, 53.6], [8, 53.7], [8.25, 53.45], [8.5, 53.55], [8.65, 53.9], [9.1, 53.86], [8.85, 54.1], [8.65, 54.3], [9, 54.5], [8.65, 54.9], [9.4, 54.83], [10, 54.65], [10.15, 54.4], [11.1, 54.4], [10.8, 54]];
const DDR = [...BRD.slice(0, 17), [12.35, 50.2], [12.95, 50.4], [13.5, 50.7], [14.3, 50.9], [14.3, 51.03], [14.83, 50.87], [15.03, 51.28], [14.73, 51.55], [14.6, 51.8], [14.75, 52.07], [14.55, 52.33], [14.6, 52.55], [14.15, 52.85], [14.4, 53.25], [14.3, 53.55], [14.2, 53.92], [13.7, 54.2], [13.75, 54.35], [13.4, 54.65], [13.1, 54.35], [12.5, 54.45], [12.1, 54.18], [11.4, 53.95]];
const SEKTOR = [[13.36, 52.63], [13.39, 52.6], [13.37, 52.585], [13.397, 52.555], [13.395, 52.537], [13.374, 52.527], [13.377, 52.509], [13.39, 52.5075], [13.411, 52.505], [13.425, 52.51], [13.446, 52.502], [13.45, 52.49], [13.465, 52.466], [13.48, 52.455], [13.5, 52.43], [13.525, 52.41], [13.505, 52.395]];
const WEST = [...SEKTOR, [13.46, 52.42], [13.42, 52.4], [13.4, 52.376], [13.37, 52.388], [13.34, 52.405], [13.3, 52.4], [13.24, 52.41], [13.2, 52.415], [13.15, 52.395], [13.11, 52.388], [13.09, 52.413], [13.12, 52.45], [13.11, 52.52], [13.13, 52.55], [13.13, 52.585], [13.2, 52.6], [13.22, 52.64], [13.26, 52.63], [13.28, 52.66], [13.31, 52.655]];
const OST = [[13.39, 52.64], [13.46, 52.66], [13.48, 52.675], [13.5, 52.64], [13.53, 52.6], [13.58, 52.57], [13.64, 52.53], [13.65, 52.49], [13.72, 52.46], [13.76, 52.43], [13.72, 52.38], [13.65, 52.35], [13.64, 52.38], [13.6, 52.39], [13.55, 52.39], ...[...SEKTOR].reverse()];

// Die vier Besatzungszonen, zusammengesetzt aus dem Umriss der Bundesrepublik
const DREI = [8.05, 50.72], HESSEN = [[8.5, 50.95], [8.65, 51.25], [9.05, 51.5], [9.4, 51.62], [9.6, 51.35]], EIFEL = [[6.38, 50.33], [6.8, 50.38], [7.2, 50.63], [7.7, 50.88]];
const RHEIN = [[8.1, 50.4], [7.85, 50.05], [8.3, 50], [8.4, 49.6], [8.45, 49.3], [8.3, 49], [8.6, 48.75], [9.1, 48.6], [9.6, 48.5], [9.95, 48.35], [10.12, 48], [10.1, 47.75]];
const GB = [...BRD.slice(0, 11), ...[...HESSEN].reverse(), DREI, ...[...EIFEL].reverse(), ...BRD.slice(43)];
const US = [...BRD.slice(10, 32), ...[...RHEIN].reverse(), DREI, ...HESSEN];
const FR = [...BRD.slice(31, 43), ...EIFEL, DREI, ...RHEIN];
// Nachbarn für den Umweg über Ungarn
const CZAT = [[13.83, 48.77], [14.05, 48.6], [14.6, 48.6], [14.95, 48.78], [15.2, 48.98], [15.9, 48.85], [16.5, 48.8], [16.9, 48.6], [16.95, 48.2], [17.15, 48]];
const CZHU = [[17.7, 47.77], [18.2, 47.75], [18.85, 47.83], [19, 48.07], [19.6, 48.2], [19.9, 48.15], [20.45, 48.25], [20.8, 48.55], [21.4, 48.55], [21.7, 48.35], [22.15, 48.4]];
const ATHU = [[17.05, 47.72], [16.7, 47.72], [16.45, 47.65], [16.6, 47.5], [16.45, 47.4], [16.5, 47], [16.1, 46.87]];
const CS = [[14.83, 50.87], [15.2, 51], [15.8, 50.75], [16.2, 50.63], [16.45, 50.55], [16.35, 50.35], [16.7, 50.1], [17, 50.23], [16.95, 50.42], [17.7, 50.3], [17.65, 50.1], [18.05, 50.05], [18.6, 49.9], [18.85, 49.52], [19.4, 49.55], [19.8, 49.2], [20.1, 49.2], [20.4, 49.4], [21.1, 49.42], [22, 49.2], [22.55, 49.08], ...[...CZHU].reverse(), ...[...CZAT].reverse(), ...BRD.slice(16, 21).reverse(), [12.35, 50.2], [12.95, 50.4], [13.5, 50.7], [14.3, 50.9]];
const AT = [...CZAT, ...ATHU, [15.6, 46.7], [15, 46.62], [14.55, 46.4], [13.7, 46.52], [12.4, 46.7], [12.15, 47.05], [11.1, 46.95], [10.45, 46.87], [9.6, 47.05], [9.55, 47.4], ...BRD.slice(22, 32).reverse()];
const HU = [[17.15, 48], ...CZHU, [22.85, 47.95], [22, 47.4], [21.6, 46.95], [21.2, 46.4], [20.3, 46.15], [19.3, 45.98], [18.8, 45.9], [18.4, 45.75], [17.6, 45.85], [16.85, 46.35], [16.55, 46.5], ...[...ATHU].reverse()];

const fertigteil = (x, y, h, f) => `<path class="${f} rand" d="M${x} ${y}h36v${h}h-36Z"/>`;
export const karte = {
  id: "mauer", kat: "geschichte", titel: "Wie fiel die Berliner Mauer?", kurz: "Mauerfall",
  deckel: `<path class="lt fett" d="M14 172H186"/>${fertigteil(12, 58, 112, "fb")}<path class="fd rand" d="M11 46h40a7 7 0 0 1 0 14h-40a7 7 0 0 1 0 -14Z"/>${fertigteil(150, 58, 112, "fb")}<path class="fd rand" d="M146 46h42a7 7 0 0 1 0 14h-42a7 7 0 0 1 0 -14Z"/><g transform="rotate(17 94 170)">${fertigteil(58, 72, 98, "fa")}<path class="fd rand" d="M56 60h40a7 7 0 0 1 0 14h-40a7 7 0 0 1 0 -14Z"/></g><path class="lc sehrfett" d="M84 38L78 16M110 36L112 12M136 40L148 20"/>`,
};

/* ---- Bausteine. Westen ist immer links und fb, Osten immer rechts und fc ---- */
const mensch = (x, y, f = "fb", g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${f} rand" d="M-8 0V-20Q-8 -29 0 -29T8 -20V0Z"/><circle cy="-36" r="7" class="${f} rand"/></g>`;
const ort = (x, y, kx = 17.2, ky = 27.4) => ([l, b]) => [x + (l - 10.5) * kx, y - (b - 51.1) * ky];
const flaeche = (p, o) => `M${p.map((q) => o(q).map((v) => v.toFixed(1)).join(" ")).join("L")}Z`;
// Kreis in vier Teilen: rechts der Osten, links die drei Stücke vom Westen
const kreis = (x, y, r, id = "") => `<g transform="translate(${x} ${y})"><path class="fb rand" d="M0 ${-r}A${r} ${r} 0 0 0 0 ${r}Z"/><path ${id && `id="${id}"`} class="lt" d="M0 0L${(-r * 0.866).toFixed(1)} ${-r / 2}M0 0L${(-r * 0.866).toFixed(1)} ${r / 2}"/><path class="fc rand" d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}Z"/></g>`;
// Dieselbe Straße in allen drei Teilen: links West-Berlin, rechts Ost-Berlin
const fenster = (x, y, n, m) => Array.from({ length: n * m }, (_, i) => `M${x + (i % n) * 18} ${y + Math.floor(i / n) * 24}h9v13h-9Z`).join("");
const strasse = `<path class="fp rand" d="M6 136V46H62V136ZM62 136V64H118V136Z"/><path class="fd" d="${fenster(14, 56, 3, 3)}${fenster(70, 76, 3, 2)}"/><path class="fp rand" d="M222 136V60H278V136ZM278 136V40H334V136Z"/><path class="fd" d="${fenster(230, 72, 3, 2)}${fenster(286, 52, 3, 3)}"/><path class="fb" d="M0 136H170V182H0Z"/><path class="fc" d="M170 136H340V182H170Z"/><path class="lt" d="M0 136H340"/>${T(8, 200, "West-Berlin", "fett")}${T(332, 200, "Ost-Berlin", "ende fett")}`;

export default {
  einstieg: "28 Jahre lang trennte eine Mauer eine Stadt. Gefallen ist sie in einer einzigen Nacht, und niemand hatte das so geplant. Wir fangen vorne an: Warum gab es überhaupt zwei Berlin?",
  schaetz: { f: "Wie lang war die Mauer, die rund um West-Berlin stand?", min: 5, max: 400, schritt: 5, r: 155, e: "Kilometer", w: "Rund 155 Kilometer. Sie umschloss die halbe Stadt wie ein Ring. Warum man so etwas baut, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Warum gab es zwei Berlin?",
      schritte: [
        {
          h: "Vier Sieger teilen ein Land auf",
          t: ["1945 ist der Zweite Weltkrieg in Europa vorbei. Deutschland hat ihn begonnen und verloren. Vier Länder haben es besiegt und besetzen es jetzt: die USA, Großbritannien, Frankreich und die Sowjetunion.",
            "Die Sowjetunion war ein großer kommunistischer Staat, ihr Kern war das heutige Russland. Jedes der vier Länder bekommt einen Teil von Deutschland, in dem es das Sagen hat. So ein Teil heißt <b>Zone</b>."],
          g(el) {
            const o = ort(108, 112), L = [["Groß-", "britannien", GB, "im Nordwesten"], ["USA", "", US, "im Süden"], ["Frankreich", "", FR, "im Südwesten"], ["Sowjet-", "union", DDR, "im Osten"]];
            const s = bild(el, 340, 224, "Karte von Deutschland mit vier Zonen", `${L.map((q) => `<path class="fd rand zone" d="${flaeche(q[2], o)}"/>`).join("")}${T(268, 78, "Hier bestimmt:", "mitte")}<text id="a" x="268" y="108" class="mittel mitte fett"></text><text id="b" x="268" y="130" class="mittel mitte fett"></text>`);
            const z = zeile(el), nimm = (i) => { $$(s, ".zone").forEach((p, j) => setze(p, { class: `${i === j ? (i === 3 ? "fc" : "fb") : "fd"} rand zone tipp` })); $(s, "#a").textContent = L[i][0]; $(s, "#b").textContent = L[i][1]; z.innerHTML = `Eine Zone <b>${L[i][3]}</b>. Tipp auch die anderen drei an.`; };
            tippbar(s, ".zone", nimm); nimm(0);
            zeile(el, "Vereinfachte Karte im heutigen Umriss. Ein kleines Gebiet um Bremen gehörte zur Zone der USA.");
          },
        },
        {
          h: "Die Hauptstadt wird extra geteilt",
          t: ["Stell dir vor, vier Leute teilen sich einen Garten. Jeder bekommt ein Stück. Der einzige Brunnen liegt aber ganz im Stück vom Vierten. Auf ihn will niemand verzichten, also teilen sie auch den Brunnen durch vier.",
            "Der Brunnen ist Berlin. Die Hauptstadt lag weit im Osten, mitten in der sowjetischen Zone. Auch hier bekam jedes der vier Länder seinen eigenen Teil."],
          g(el) {
            const o = ort(164, 112), blume = (x, y) => `<path class="lt" d="M${x} ${y}V${y + 12}"/><circle cx="${x}" cy="${y}" r="5" class="fd rand"/>`;
            const s = bild(el, 340, 226, "Ein Garten mit Brunnen oder die Karte von Deutschland mit Berlin", `<g id="g"><path class="fb rand" d="M70 14H170V114H70ZM70 114H170V210H70ZM170 114H270V210H170Z"/><path class="fc rand" d="M170 14H270V114H170Z"/><path class="lt dick" d="M70 14H270V210H70ZM170 14V210M70 114H270"/>${[[92, 40], [124, 66], [148, 36], [96, 150], [132, 172], [196, 176], [240, 146], [188, 34], [254, 92]].map(([x, y]) => blume(x, y)).join("")}<circle cx="221" cy="68" r="34" class="fp rand"/></g>
              <g id="k">${[GB, US, FR].map((p) => `<path class="fb rand" d="${flaeche(p, o)}"/>`).join("")}<path class="fc rand" d="${flaeche(DDR, o)}"/><circle cx="221" cy="68" r="30" class="fp rand"/></g>${kreis(221, 68, 27)}<text id="t" x="300" y="72" class="mitte fett"></text>`);
            const z = zeile(el);
            wahl(el, ["Garten", "Deutschland"], (i) => { setze($(s, "#g"), { opacity: i ? 0 : 1 }); setze($(s, "#k"), { opacity: i ? 1 : 0 }); $(s, "#t").textContent = i ? "Berlin" : "Brunnen"; z.innerHTML = i ? "Berlin liegt ganz im Osten und ist trotzdem <b>durch vier geteilt</b>." : "Vier Stücke Garten, und der Brunnen noch einmal <b>in vier Teilen</b>."; });
            zeile(el, "Berlin ist viel zu groß gezeichnet.");
          },
        },
        {
          h: "Aus vier Teilen werden zwei Staaten",
          t: ["Die vier werden sich nicht einig, wie es mit Deutschland weitergehen soll. Drei reißen die Zäune zwischen ihren Stücken nieder. Der Vierte macht nicht mit.",
            "So entstehen 1949 zwei deutsche Staaten. Im Westen die <b>Bundesrepublik</b>, mit freien Wahlen und mehreren Parteien. Im Osten die <b>DDR</b>, nach dem Vorbild der Sowjetunion. Dort bestimmt eine einzige Partei, die kommunistische SED. Und weil auch der Brunnen geteilt war, gibt es ab jetzt zwei Berlin."],
          g(el) {
            const o = ort(150, 112), s = bild(el, 340, 224, "Karte: vier Zonen werden zwei Staaten", `${[GB, US, FR].map((p) => `<path class="fb rand" d="${flaeche(p, o)}"/>`).join("")}<path id="b" class="fb rand" style="transition:opacity .6s" d="${flaeche(BRD, o)}"/><path class="fc rand" d="${flaeche(DDR, o)}"/>${kreis(207, 68, 25, "l")}
              <g id="t4">${T(112, 74, "GB", "mitte fett aufb")}${T(142, 168, "USA", "mitte fett aufb")}${T(92, 146, "F", "mitte fett aufb")}${T(188, 116, "SU", "mitte fett aufc")}</g><g id="t2">${T(108, 110, "Bundes-", "mitte fett aufb")}${T(108, 127, "republik", "mitte fett aufb")}${T(192, 116, "DDR", "mitte fett aufc")}</g>${T(240, 72, "Berlin", "fett")}`);
            const z = zeile(el); $(s, "#l").style.transition = "opacity .6s";
            wahl(el, ["1945", "1949"], (i) => { setze($(s, "#b"), { opacity: i }); setze($(s, "#l"), { opacity: i ? 0 : 1 }); setze($(s, "#t4"), { opacity: i ? 0 : 1 }); setze($(s, "#t2"), { opacity: i }); z.innerHTML = i ? "<b>Zwei Staaten.</b> Auch in Berlin gibt es nur noch West und Ost." : "<b>Vier Zonen.</b> Auch Berlin hat vier Teile."; });
            zeile(el, "Vereinfacht, Berlin ist zu groß gezeichnet. GB ist Großbritannien, F Frankreich, SU die Sowjetunion.");
          },
        },
        {
          h: "West-Berlin ist eine Insel",
          t: ["Viele glauben, Berlin lag genau an der Grenze zwischen den beiden Staaten. Das stimmt nicht. Die ganze Stadt lag mitten in der DDR.",
            "Der Westteil von Berlin hielt aber zur Bundesrepublik. Er war also wie eine Insel: rundherum überall DDR. Wer mit dem Auto aus der Bundesrepublik dorthin wollte, musste erst ein langes Stück durch die DDR fahren. Zieh dich näher heran, dann siehst du es."],
          g(el) {
            const s = bild(el, 340, 236, "Karte vom geteilten Deutschland, die sich bis Berlin vergrößern lässt", `<g class="zu"></g><path id="ddr" class="fc rand"/><path id="brd" class="fb rand"/><path id="ost" class="fc rand"/><path id="west" class="fb rand"/>
              <g id="g1">${T(128, 118, "Bundes-", "mitte aufb fett")}${T(128, 134, "republik", "mitte aufb fett")}${T(196, 122, "DDR", "mitte fett aufc")}<circle cx="221" cy="84" r="9" class="lt dick"/><path class="lt" d="M231 84H264"/>${T(268, 89, "Berlin", "fett")}</g><g id="g2">${T(114, 128, "West-Berlin", "mitte fett aufb")}${T(228, 134, "Ost-", "mitte fett aufc")}${T(228, 150, "Berlin", "mitte fett aufc")}${T(14, 26, "DDR", "fett aufc")}${T(326, 222, "DDR", "ende fett aufc")}</g>`);
            const z = zeile(el), B = [13.41, 52.515], p0 = [220.9, 84];
            regler(el, { name: "Näher heran", min: 0, max: 100, wert: 0, text: (w) => (w < 12 ? "Deutschland" : w < 88 ? "…" : "Berlin") }, (w) => {
              const t = w / 100, k = 21 ** t, cx = p0[0] + (172 - p0[0]) * t, cy = p0[1] + (120 - p0[1]) * t;
              const d = (p) => `M${p.map(([l, b]) => `${(cx + (l - B[0]) * 17.2 * k).toFixed(1)} ${(cy - (b - B[1]) * 27.4 * k).toFixed(1)}`).join("L")}Z`;
              [["#brd", BRD], ["#ddr", DDR], ["#west", WEST], ["#ost", OST]].forEach(([id, p]) => setze($(s, id), { d: d(p) }));
              setze($(s, "#g1"), { opacity: w < 6 ? 1 : 0 }); setze($(s, "#g2"), { opacity: w > 94 ? 1 : 0 });
              z.innerHTML = w < 12 ? "Zwei Staaten. Berlin liegt <b>mitten in der DDR</b>." : w < 88 ? "Rund um Berlin ist überall DDR." : "Der Westteil ist <b>rundherum vom Osten umgeben</b>.";
            });
            zeile(el, "Vereinfachte Karte. Rechtlich hatte West-Berlin einen Sonderstatus unter den drei Westmächten.");
          },
        },
        {
          h: "Aber noch steht keine Mauer",
          t: ["In den 1950er-Jahren läuft die Grenze mitten durch die Stadt, oft einfach über die Straße. Auf der einen Seite zahlt man mit anderem Geld als auf der anderen, und es gelten andere Gesetze.",
            "Hinüber kommt man trotzdem, zu Fuß oder mit der U-Bahn. Manchmal wird kontrolliert, meist kommt man einfach durch. Zehntausende wohnen im Osten und arbeiten im Westen. Zwei Berlin, aber noch eine Stadt."],
          g(el) {
            const s = bild(el, 340, 206, "Straße in Berlin, die Grenze läuft in der Mitte", `${strasse}<path class="lt fett punktiert" d="M170 142V180"/><path class="lt fett" d="M170 136V96"/><rect x="140" y="72" width="60" height="26" rx="3" class="fp rand"/>${T(170, 90, "Grenze", "klein mitte fett")}<g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Spaziergang", min: 0, max: 100, wert: 12, text: (w) => (w < 50 ? "im Westen" : "im Osten") }, (w) => { $(s, "#p").innerHTML = mensch(24 + w * 2.92, 172, "fa"); z.innerHTML = Math.abs(w - 50) < 7 ? "Ein Schritt über die Linie, und du bist <b>im anderen Berlin</b>." : w < 50 ? "West-Berlin: Hier gilt das <b>Geld vom Westen</b>." : "Ost-Berlin: Hier gilt das <b>Geld der DDR</b>."; });
          },
        },
      ],
      merk: "Vier Sieger teilten 1945 Deutschland auf und die Hauptstadt Berlin gleich noch einmal extra. Drei Teile wurden zum Westen, einer zum Osten. Seither lag West-Berlin wie eine Insel in der DDR.",
      frage: { f: "Es ist 1955. Du fährst mit dem Auto von Hamburg, also aus der Bundesrepublik, nach West-Berlin. Wo kommst du durch?", a: ["Nur durch die Bundesrepublik", "Durch ein langes Stück DDR", "Zuerst durch Ost-Berlin"], r: 1, w: "Berlin lag nicht an der Grenze, sondern mitten in der DDR. Jeder Weg auf der Straße nach West-Berlin führte durch sie hindurch." },
    },
    {
      titel: "Warum wurde eine Mauer gebaut?",
      schritte: [
        {
          h: "Millionen packen den Koffer",
          t: ["Zwei deutsche Staaten, das war Teil 1. In der DDR bestimmt eine einzige Partei. Wer sie offen kritisiert, riskiert das Gefängnis. Im Westen kann man frei reden und verdient meist besser.",
            "Viele wollen deshalb weg. Zwischen 1949 und 1961 verlassen fast drei Millionen Menschen die DDR. Das sind mehr, als heute in ganz Wien leben. Nicht alle haben denselben Grund."],
          g(el) {
            const g = [["„Ich will sagen dürfen, was ich denke.“", "politisch"], ["„Drüben bekomme ich eine bessere Arbeit.“", "wirtschaftlich"], ["„Meine Schwester wohnt schon im Westen.“", "familiär"]], weg = [0, 0, 0];
            const s = bild(el, 340, 190, "Drei Leute mit Koffer im Osten", `<path class="fb" d="M0 122H170V164H0Z"/><path class="fc" d="M170 122H340V164H170Z"/><path class="lt" d="M0 122H340"/><path class="lt fett punktiert" d="M170 126V164"/>${T(8, 184, "Westen", "fett")}${T(332, 184, "Osten", "ende fett")}
              ${[0, 1, 2].map(() => `<g class="p" style="transition:transform .9s"><rect x="-20" y="-76" width="50" height="82" fill="transparent"/>${mensch(0, 0, "fc", 1.5)}<rect x="13" y="-20" width="20" height="16" rx="2" class="fa rand voll"/><path class="lt" d="M19 -20V-24H27V-20"/></g>`).join("")}<text id="t" x="170" y="28" class="mitte"></text>`);
            const z = zeile(el, "Tipp die drei an und hör ihnen zu."), P = $$(s, ".p"), stell = () => P.forEach((p, i) => { p.style.transform = `translate(${weg[i] ? 28 + i * 48 : 200 + i * 48}px,150px)`; });
            stell();
            tippbar(s, ".p", (i) => { weg[i] = 1; stell(); $(s, "#t").textContent = g[i][0]; z.innerHTML = `Ein <b>${g[i][1]}er</b> Grund.${weg.every(Boolean) ? " Alle drei sind jetzt im Westen." : ""}`; });
            zeile(el, "Die Personen sind erfunden, die Arten von Gründen nicht.");
          },
        },
        {
          h: "Ein einziges Tor ist noch offen",
          t: ["Denk an den Garten aus Teil 1, den sich vier Leute geteilt haben. Zwischen Ost und West steht ein Zaun, der Besitzer im Osten hat ihn 1952 hingestellt. Nur am geteilten Brunnen in der Mitte ist noch ein Tor offen.",
            "Genau so war es hier. An der langen Grenze zur Bundesrepublik stand Stacheldraht. In Berlin aber konntest du einfach in den Westteil hinübergehen. Von dort ging es mit dem Flugzeug weiter in die Bundesrepublik."],
          g(el) {
            const o = ort(150, 116), p = (...a) => a.map(o), W = [p([13.2, 51], [11.9, 51], [10.35, 51]), p([13.2, 51], [13.55, 51.9], [13.55, 52.5], [13.2, 52.5], [11.5, 52.9], [9.6, 52.5])];
            const zaun = BRD.slice(0, 17).map(o), s = bild(el, 340, 232, "Karte mit Zaun an der Grenze und Berlin als offenem Tor", `<path class="fb rand" d="${flaeche(BRD, o)}"/><path class="fc rand" d="${flaeche(DDR, o)}"/><path class="lt fett" d="M${zaun.map((q) => q.join(" ")).join("L")}"/><path class="lt" d="${zaun.filter((_, i) => i % 3 === 1).map(([x, y]) => `M${x - 6} ${y - 5}l12 10m0 -10l-12 10`).join("")}"/><g transform="translate(${o([13.4, 52.5])})"><path class="fb rand" d="M0 -17A17 17 0 0 0 0 17Z"/><path class="fc rand" d="M0 -17A17 17 0 0 1 0 17Z"/></g>${T(228, 82, "Berlin", "fett")}<path id="w" class="la dick punktiert"/><g id="p" class="voll"></g>`);
            const z = zeile(el); let n = 0, zeit = 0, start = 0;
            const mal = (t) => {
              zeit = t; const q = W[n], L = q.slice(1).map((b, i) => Math.hypot(b[0] - q[i][0], b[1] - q[i][1])), ges = L.reduce((a, b) => a + b, 0); let d = (ruhig() ? 1 : Math.min(1, ((t - start) % 5) / 3.4)) * ges, i = 0;
              while (i < L.length - 1 && d > L[i]) d -= L[i++];
              const k = Math.min(1, d / L[i]), x = q[i][0] + (q[i + 1][0] - q[i][0]) * k, y = q[i][1] + (q[i + 1][1] - q[i][1]) * k;
              $(s, "#p").innerHTML = n && i > 2 ? `<g transform="translate(${x} ${y})"><path class="fa rand" d="M-16 0L10 -3Q16 -2 10 3L-2 4L-10 14H-14L-10 4H-14L-18 9H-20L-18 0ZM-10 -1L-14 -13H-10L0 -2Z" transform="scale(-1 1)"/></g>` : mensch(x, y + 14, "fa", 0.7);
            };
            lauf(el, mal);
            wahl(el, ["Direkt", "Über Berlin"], (i) => { n = i; start = zeit; setze($(s, "#w"), { d: `M${W[i].map((q) => q.join(" ")).join("L")}` }); z.innerHTML = i ? "In Berlin hinüber, dann mit dem Flugzeug weiter. <b>Das geht.</b>" : "Direkt über die Grenze? <b>Der Zaun hält dich auf.</b>"; mal(zeit); });
            zeile(el, "Vereinfachte Karte, Berlin ist zu groß gezeichnet.");
          },
        },
        {
          h: "Dem Staat laufen die Leute davon",
          t: ["Wer geht? Vor allem junge, gut ausgebildete Leute. Genau die fehlen dann in den Spitälern, Schulen und Fabriken der DDR.",
            "Das schaukelt sich auf: Weil Leute gehen, funktioniert weniger. Weil weniger funktioniert, wollen noch mehr gehen. Im Juli 1961 sind es über 30.000 in einem einzigen Monat. Die Führung der DDR beschließt, das letzte offene Tor zu schließen."],
          g(el) {
            const H = [["Bäckerei", `<path class="fc rand" d="M-16 6Q-18 -8 0 -9T16 6Z"/><path class="lt" d="M-7 -6L-4 2M1 -7L4 1"/>`], ["Arzt", `<path class="fa rand" d="M-4 -12H4V-4H12V4H4V12H-4V4H-12V-4H-4Z"/>`], ["Schule", `<path class="fb rand" d="M0 -7Q-8 -12 -16 -8V9Q-8 5 0 10Q8 5 16 9V-8Q8 -12 0 -7Z"/><path class="lt" d="M0 -7V10"/>`], ["Werkstatt", `<path class="fd rand" d="M-13 -11A8 8 0 0 0 -4 0L8 12L13 7L1 -5A8 8 0 0 0 -8 -14L-5 -8L-9 -5Z"/>`]], folge = [1, 3, 2, 0];
            const s = bild(el, 340, 196, "Vier Häuser mit den Leuten, die dort arbeiten", `<path class="fc" d="M0 150H340V172H0Z"/><path class="lt" d="M0 150H340"/>${H.map(([n, b], i) => `<g transform="translate(${44 + i * 84} 0)"><path class="fp rand" d="M-36 150V44L0 20L36 44V150Z"/><g transform="translate(0 66)">${b}</g><g class="fehlt" opacity="0"><path class="fl" d="M-34 92H34V150H-34Z"/>${T(0, 126, "zu", "mittel mitte fett aufl")}</g><g class="da">${mensch(0, 150, "fc")}</g>${T(0, 190, n, "klein mitte fett")}</g>`).join("")}`);
            const z = zeile(el), txt = ["Alle sind da, alles hat <b>offen</b>.", "Der Arzt ist weg. Wer krank wird, <b>hat ein Problem</b>.", "Auch die Werkstatt ist zu. Kaputtes <b>bleibt kaputt</b>.", "Jetzt fehlt die Lehrerin. Familien überlegen, <b>auch zu gehen</b>.", "Am Ende geht auch der Bäcker. <b>Nichts läuft mehr.</b>"];
            regler(el, { name: "Weggegangen", min: 0, max: 4, wert: 1, text: (w) => `${w} von 4` }, (w) => { $$(s, ".fehlt").forEach((g, i) => setze(g, { opacity: folge.indexOf(i) < w ? 1 : 0 })); $$(s, ".da").forEach((g, i) => setze(g, { opacity: folge.indexOf(i) < w ? 0 : 1 })); z.innerHTML = txt[w]; });
            zeile(el, "Stark übertriebenes Beispiel, damit man das Aufschaukeln sieht.");
          },
        },
        {
          h: "In einer Nacht ist alles zu",
          t: ["In der Nacht auf Sonntag, den <b>13. August 1961</b>, rücken Polizei und Soldaten der DDR aus. Der Plan war geheim. Sie ziehen Stacheldraht quer durch Berlin. Wer im Osten wohnt, darf nicht mehr in den Westteil.",
            "Als die Stadt aufwacht, ist sie zerschnitten. Familien sind getrennt. Über 50.000 Menschen kommen nicht mehr zu ihrer Arbeit auf der anderen Seite. Aus dem Stacheldraht wird bald eine Mauer."],
          g(el) {
            const wache = mensch(196, 172, "fl", 0.95), s = bild(el, 340, 206, "Dieselbe Straße vor, am und nach dem 13. August 1961", `${strasse}<g class="st"><path class="lt fett punktiert" d="M170 142V180"/>${mensch(142, 172, "fb")}${mensch(160, 176, "fc")}${mensch(184, 172, "fb")}${mensch(262, 172, "fc")}</g>
              <g class="st"><path class="lt dick" d="M156 178L184 136M184 178L156 136"/><path class="lt" d="M146 142H194M146 157H194M146 172H194"/><path class="lt" d="${[150, 162, 174, 186].map((x) => [142, 157, 172].map((y) => `M${x - 3} ${y - 4}l6 8m0 -8l-6 8`).join("")).join("")}"/>${mensch(212, 172, "fl")}${mensch(118, 172, "fb")}${mensch(262, 172, "fc")}</g>
              <g class="st"><path class="fd rand" d="M161 180V86H179V180Z"/><path class="lt" d="M161 100H179M161 116H179M161 132H179M161 148H179M161 164H179M170 86V100M170 116V132M170 148V164"/><path class="lt" d="M170 86V72M160 72H180M162 68l6 8m0 -8l-6 8M172 68l6 8m0 -8l-6 8"/>${mensch(212, 172, "fl")}${mensch(118, 172, "fb")}${mensch(262, 172, "fc")}</g>`);
            const z = zeile(el);
            wahl(el, ["Samstag", "Sonntag", "Danach"], (i) => { $$(s, ".st").forEach((g, j) => setze(g, { opacity: i === j ? 1 : 0 })); z.innerHTML = ["<b>12. August:</b> Man geht einfach hinüber und herüber.", "<b>13. August:</b> Stacheldraht und Wachen. Wer im Osten wohnt, <b>kommt nicht mehr hinüber</b>.", "<b>In der Zeit danach:</b> Aus dem Draht wird eine Mauer."][i]; });
          },
        },
        {
          h: "Rundherum um den Westen, gegen den Osten",
          t: ["Die Mauer lief im Kreis um West-Berlin. Eingemauert war also der Westen. Eingesperrt waren aber die Menschen im Osten: Ihr Tor in die Welt war zu.",
            "Die DDR sagte, die Mauer schütze vor Feinden aus dem Westen. Doch fast alle Sperren standen auf der Ostseite, um die eigenen Leute aufzuhalten. Laut Stiftung Berliner Mauer kamen dort mindestens 140 Menschen ums Leben, die meisten beim Versuch zu fliehen."],
          g(el) {
            const g = [["Innere Mauer", "Schon hier steht eine <b>erste Mauer</b>."], ["Signalzaun", "Ein <b>Zaun</b>, der bei Berührung Alarm auslöst."], ["Wachturm", "Im <b>Turm</b> stehen bewaffnete Soldaten."], ["Lichtstreifen", "Ein heller <b>Streifen</b> ohne Versteck, auch in der Nacht."], ["Äußere Mauer", "Ganz zuletzt die <b>Mauer</b>, 3,6 Meter hoch. Dahinter liegt West-Berlin."]];
            const box = (x, w) => `<rect x="${x}" y="40" width="${w}" height="136" fill="transparent"/>`;
            const s = bild(el, 340, 214, "Querschnitt durch die Grenze mit fünf Sperren", `<path class="fb" d="M0 172H78V186H0Z"/><path class="fc" d="M78 172H340V186H78Z"/><path class="lt" d="M0 172H340"/>
              <g class="h">${box(268, 34)}<path class="fd rand f" d="M281 112H290V172H281Z"/></g><g class="h">${box(232, 34)}<path class="lt dick" d="M252 172V116M252 122H244M252 134H244M252 146H244M252 158H244"/><circle cx="252" cy="112" r="6" class="fd rand f"/></g>
              <g class="h">${box(178, 52)}<path class="fd rand f" d="M196 172V80H212V172Z"/><path class="fd rand f" d="M184 80V52H224V80Z"/><path class="fp rand" d="M190 58H202V70H190ZM206 58H218V70H206Z"/><path class="fl" d="M180 52L186 44H222L228 52Z"/></g>
              <g class="h">${box(108, 66)}<path class="fd f" opacity=".8" d="M142 82L112 171H172Z"/><path class="lt dick" d="M142 172V78H132"/><path class="fp rand" d="M126 76H144V83H126Z"/></g><g class="h">${box(66, 40)}<path class="fd rand f" d="M78 94H86V164H104V172H78Z"/><circle cx="82" cy="88" r="8" class="fd rand f"/></g>
              ${mensch(34, 172, "fb")}${mensch(320, 172, "fc")}<text id="n" x="170" y="24" class="mitte mittel fett"></text>${T(6, 208, "West-Berlin", "fett")}${T(334, 208, "Osten", "ende fett")}`);
            const z = zeile(el), G = $$(s, ".h"), nimm = (i) => { G.forEach((h, j) => $$(h, ".f").forEach((f) => f.setAttribute("class", f.getAttribute("class").replace(/f[ad]\b/, i === j ? "fa" : "fd")))); $(s, "#n").textContent = `${i + 1}. ${g[i][0]}`; z.innerHTML = g[i][1]; };
            tippbar(s, ".h", nimm); nimm(0);
            zeile(el, "Tipp dich von rechts nach links durch. Stand etwa 1975, schematisch.");
          },
        },
      ],
      merk: "Der DDR liefen Millionen Menschen davon, zuletzt vor allem über das offene Berlin. Darum sperrte sie am 13. August 1961 die Grenze. Die Mauer sollte die eigenen Leute drinnen halten.",
      frage: { f: "Die DDR sagte, die Mauer schütze vor dem Westen. Woran erkennst du, gegen wen sie wirklich gerichtet war?", a: ["Sie war aus Beton und sehr hoch gebaut", "Sie stand rund um ganz Ost-Berlin", "Die Sperren begannen schon im Osten"], r: 2, w: "Wer aus dem Osten kam, stand vor Zaun, Turm und Lichtstreifen, bevor er überhaupt zur Mauer kam. Rundherum stand sie übrigens um West-Berlin, nicht um den Osten." },
    },
    {
      titel: "Wie fiel sie in einer Nacht?",
      schritte: [
        {
          h: "Zuerst geht weit weg ein Loch auf",
          t: ["28 Jahre hält die Mauer aus Teil 2 die Menschen in der DDR fest. In den Westen dürfen die wenigsten. In das befreundete Ungarn aber schon, viele machen dort Urlaub.",
            "1989 baut Ungarn den Grenzzaun zu Österreich ab. Ab dem 11. September lässt es auch die Gäste aus der DDR hinaus. Bis Ende des Monats fahren über 30.000 diesen Umweg. Was nützt eine Mauer, wenn man außen herum kann?"],
          g(el) {
            const o = ort(87, 104, 16.5, 25.4), R = [[13.4, 51.3], [14.4, 50.1], [16.6, 49.15], [17.25, 48.1], [19, 47.45], [16.85, 47.55], [16.2, 48.15], [14.3, 48.2], [13.2, 48.6], [11.6, 48.6]].map(o), L = R.slice(1).map((b, i) => Math.hypot(b[0] - R[i][0], b[1] - R[i][1])), ges = L.reduce((a, b) => a + b, 0), halt = L.slice(0, 5).reduce((a, b) => a + b, 0) / ges;
            const s = bild(el, 340, 244, "Karte mit dem Umweg von der DDR über Ungarn und Österreich in den Westen", `<g class="zu"></g>${[[BRD, "fb"], [DDR, "fc"], [CS, "fd"], [HU, "fd"], [AT, "fp"]].map(([p, f]) => `<path class="${f} rand" d="${flaeche(p, o)}"/>`).join("")}<path class="la dick punktiert" d="M${R.map((q) => q.join(" ")).join("L")}"/>${T(o([8.6, 51.2])[0], o([8.9, 51.3])[1], "Westen", "klein mitte fett aufb")}${T(o([12.3, 52])[0], o([12.3, 52.3])[1], "DDR", "klein mitte fett aufc")}${T(o([19.6, 49])[0], o([19.6, 50.3])[1], "Tschechoslowakei", "klein mitte hof")}${T(o([19.5, 46])[0], o([19.5, 46.5])[1], "Ungarn", "klein mitte")}${T(o([13.9, 47])[0], o([13.9, 47.15])[1], "Österreich", "klein mitte")}<g id="a" class="voll"></g>`);
            const z = zeile(el);
            regler(el, { name: "Umweg", min: 0, max: 100, wert: 0, text: (w) => (w / 100 < halt - 0.02 ? "im Osten" : w / 100 < halt + 0.03 ? "an der Grenze" : "im Westen") }, (w) => {
              let d = (w / 100) * ges, i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++];
              const k = Math.min(1, d / L[i]), x = R[i][0] + (R[i + 1][0] - R[i][0]) * k, y = R[i][1] + (R[i + 1][1] - R[i][1]) * k, v = R[i + 1][0] < R[i][0] ? -1 : 1, q = w / 100;
              $(s, "#a").innerHTML = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${v} 1)"><path class="fa rand" d="M-15 4V-5H-11L-7 -13H5L9 -5H15V4Z"/><path class="fp" d="M-7 -6L-5 -11H-1V-6ZM1 -6V-11H4L6.500 -6Z"/><circle cx="-8" cy="5" r="4" class="fl"/><circle cx="8" cy="5" r="4" class="fl"/></g>`;
              z.innerHTML = q < 0.08 ? "Du startest in der DDR. Offiziell geht es <b>in den Urlaub</b>." : q < halt - 0.02 ? "Nach Ungarn <b>darfst du reisen</b>, es ist ein befreundetes Land." : q < halt + 0.03 ? "Hier war bisher <b>Schluss</b>. Ab 11. September 1989 darfst du weiter." : q < 0.99 ? "Durch <b>Österreich</b> geht es in die Bundesrepublik." : "Angekommen, <b>ganz ohne über die Mauer</b> zu klettern.";
            });
            zeile(el, "Vereinfachte Karte.");
          },
        },
        {
          h: "Die anderen gehen auf die Straße",
          t: ["Nicht alle wollen weg. Viele wollen bleiben und ihr Land ändern. In Leipzig treffen sie sich jeden Montag auf der Straße und verlangen, frei reisen und frei reden zu dürfen.",
            "Am 9. Oktober kommen rund 70.000. Viele fürchten, dass geschossen wird. Aber es bleibt friedlich. Danach trauen sich in vielen Städten noch mehr. Die Führung der DDR steht jetzt von zwei Seiten unter Druck: Die einen laufen davon, die anderen protestieren."],
          g(el) {
            const m = [["25.", "September", 5000, "5.000", "Rund <b>5.000</b> Menschen gehen mit."], ["2.", "Oktober", 20000, "20.000", "Eine Woche später sind es schon etwa <b>20.000</b>."], ["9.", "Oktober", 70000, "70.000", "Rund <b>70.000</b>. Die Polizei greift nicht ein."]];
            const r = wuerfel(5), punkte = Array.from({ length: 700 }, (_, i) => { const q = i % 50, y = Math.floor(i / 50); return [8 + q * 6.6 + (y % 2) * 3.3 + r() * 1.6 - 0.8, 60 + y * 6.6 + r() * 1.6 - 0.8]; }).sort((a, b) => Math.hypot((a[0] - 170) * 0.55, a[1] - 104) - Math.hypot((b[0] - 170) * 0.55, b[1] - 104));
            const s = bild(el, 340, 234, "Menschenmenge bei Nacht und drei Kalenderblätter", `<rect x="0" y="0" width="340" height="156" rx="6" class="fnacht"/><path class="fd rand" d="M150 52V30H176V22H186V30H198V14L206 2L214 14V52ZM222 52V26L240 16L258 26V52ZM264 52V20H296V52ZM302 52V30L318 20L334 30V52Z"/><text id="t" x="12" y="36" class="gross aufnacht"></text><g id="p" class="voll"></g>
              ${m.map(([t, mo], i) => `<g class="montag"><rect x="${4 + i * 112}" y="166" width="108" height="64" rx="5" class="fd rand"/>${T(58 + i * 112, 198, t, "gross mitte")}${T(58 + i * 112, 219, mo, "klein mitte")}</g>`).join("")}`);
            const z = zeile(el);
            const nimm = (i) => {
              $(s, "#p").innerHTML = punkte.slice(0, m[i][2] / 100).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.700" class="fc"/>`).join(""); $(s, "#t").textContent = m[i][3];
              $$(s, ".montag").forEach((g, j) => { setze(g.children[0], { class: `${i === j ? "fa" : "fd"} rand` }); setze(g.children[1], { class: `gross mitte ${i === j ? "aufa" : ""}` }); setze(g.children[2], { class: `klein mitte ${i === j ? "aufa" : ""}` }); }); z.innerHTML = m[i][4];
            };
            tippbar(s, ".montag", nimm); nimm(0);
            zeile(el, "Tipp die Montage an. Ein Punkt steht für 100 Menschen, die Zahlen sind Schätzungen.");
          },
        },
        {
          h: "Ein Satz, der nicht so gemeint war",
          t: ["Um Druck abzulassen, will die Führung Reisen erlauben: ab dem 10. November, und nur mit Antrag beim Amt. Am Abend davor, am 9. November 1989, liest der Politiker Günter Schabowski die neue Regel vor Journalisten vor. Ab wann sie gilt, fragt einer. Schabowski weiß es nicht genau und sagt: „sofort“.",
            "Das ist wie in einem vollen Stadion, wenn aus dem Lautsprecher kommt: „Die Tore sind offen!“ Nur hat es den Ordnern am Tor niemand gesagt."],
          g(el) {
            const g = [["Ab morgen, mit Antrag.", "So stand es in der <b>neuen Regel</b>."], ["Sofort!", "Das sagte <b>Schabowski</b> am 9. November, kurz vor 19 Uhr."], ["DDR öffnet Grenze!", "Das meldeten kurz darauf die <b>Nachrichten</b>, um 20 Uhr auch im Fernsehen."]], X = [58, 170, 282];
            const s = bild(el, 340, 196, "Ein Zettel, ein Mikrofon und ein Fernseher", `<path id="b" class="fa rand"/><text id="t" x="170" y="39" class="mitte mittel fett aufa"></text>
              <g class="o"><rect x="8" y="84" width="100" height="108" fill="transparent"/><path class="fp rand k" d="M30 90H76L88 102V164H30Z"/><path class="lt" d="M38 108H78M38 120H80M38 132H72M38 144H78"/>${T(58, 186, "Zettel", "klein mitte fett")}</g>
              <g class="o"><rect x="120" y="84" width="100" height="108" fill="transparent"/><path class="lt fett" d="M170 128V160M148 162H192"/><rect x="156" y="88" width="28" height="44" rx="14" class="fp rand k"/><path class="lt" d="M158 104H182M158 114H182"/>${T(170, 186, "Mikrofon", "klein mitte fett")}</g>
              <g class="o"><rect x="232" y="84" width="100" height="108" fill="transparent"/><path class="lt dick" d="M264 88L282 100L300 86M258 156V164M306 156V164"/><rect x="242" y="100" width="80" height="56" rx="6" class="fp rand k"/><rect x="249" y="107" width="52" height="42" rx="8" class="fd rand"/><path class="lt" d="M308 114H315M308 122H315M308 130H315"/>${T(282, 186, "Fernseher", "klein mitte fett")}</g>`);
            const z = zeile(el), nimm = (i) => { $$(s, ".k").forEach((k, j) => setze(k, { class: `${i === j ? "fc" : "fp"} rand k` })); setze($(s, "#b"), { d: `M52 10H288Q296 10 296 18V48Q296 56 288 56H${X[i] + 10}L${X[i]} 76L${X[i] - 10} 56H52Q44 56 44 48V18Q44 10 52 10Z` }); $(s, "#t").textContent = g[i][0]; z.innerHTML = g[i][1]; };
            tippbar(s, ".o", nimm); nimm(0);
            zeile(el, "Tipp von links nach rechts. Der Inhalt ist verkürzt wiedergegeben.");
          },
        },
        {
          h: "Tausende vor dem Schranken",
          t: ["Noch am selben Abend gehen Tausende in Ost-Berlin zu den Grenzübergängen. Die Wachen dort sind die Ordner aus dem Stadion: Sie haben keinen klaren Befehl. Kommt morgen wieder, sagen sie zuerst.",
            "An der <b>Bornholmer Straße</b> wird die Menge immer größer und lauter. Zuerst lassen die Wachen ein paar Leute durch. Gegen 23.30 Uhr entscheiden sie selbst: Der Schranken geht auf."],
          g(el) {
            const wann = [[1080, "<b>18 Uhr:</b> Schabowski spricht erst. Hier ist es noch ruhig."], [1145, "<b>Nach 19 Uhr:</b> Die Nachricht macht die Runde. Die Ersten kommen."], [1200, "<b>Nach 20 Uhr:</b> Jetzt war es auch im Fernsehen. Es werden mehr."], [1290, "<b>Später am Abend:</b> Ein paar dürfen durch. Der Schranken bleibt zu."], [1410, "<b>Gegen 23.30 Uhr:</b> Die Wachen geben nach. Der Schranken geht hoch."], [1440, "<b>Mitternacht:</b> Nun sind alle Übergänge in der Stadt offen."]];
            const r = wuerfel(9), leute = Array.from({ length: 90 }, (_, i) => [262 + (i / 90) * 96 + r() * 14, 142 + ((i * 7) % 10) * 6.6 + r() * 4, r()]);
            const s = bild(el, 340, 218, "Uhr und Grenzübergang mit wartenden Menschen", `<g class="zu"></g><rect width="340" height="218" rx="6" class="fnacht"/><path class="fd rand" d="M-4 128H344V222H-4Z"/><path class="lp dick" d="M0 128Q72 40 144 128M18 128V109M36 128V94M54 128V86M72 128V84M90 128V86M108 128V94M126 128V109"/>
              <circle cx="286" cy="58" r="40" class="fp rand"/>${Array.from({ length: 12 }, (_, i) => `<path class="lt" d="M286 24V29" transform="rotate(${i * 30} 286 58)"/>`).join("")}<path id="std" class="lt fett" d="M286 58V38"/><path id="min" class="la dick" d="M286 58V28"/><circle cx="286" cy="58" r="4" class="fl"/>
              <g id="leute"></g><rect x="110" y="98" width="34" height="62" class="fp rand"/><path class="fb rand" d="M116 106H138V126H116Z"/><path class="fl" d="M104 98L110 90H144L150 98Z"/>
              <g id="arm"><path class="fp rand" d="M150 154H254V162H150Z"/><path class="fa" d="M164 155H180V161H164ZM196 155H212V161H196ZM228 155H244V161H228Z"/></g><path class="fl" d="M144 150H156V206H144Z"/>${T(12, 30, "Westen", "fett aufnacht")}${T(328, 120, "Osten", "ende fett aufnacht")}`);
            const z = zeile(el);
            regler(el, { name: "9. November", min: 1080, max: 1440, schritt: 5, wert: 1080, text: (t) => `${t === 1440 ? "0" : Math.floor(t / 60)}.${String(t % 60).padStart(2, "0")} Uhr` }, (t) => {
              setze($(s, "#std"), { transform: `rotate(${t / 2} 286 58)` }); setze($(s, "#min"), { transform: `rotate(${(t % 60) * 6} 286 58)` }); setze($(s, "#arm"), { transform: `rotate(${-grenze((t - 1400) * 7, 0, 74)} 150 158)` });
              const da = t < 1145 ? 0 : Math.round(4 + grenze((t - 1145) / 265, 0, 1) ** 1.5 * 84), geht = grenze((t - 1408) / 32, 0, 1), einzeln = t < 1290 ? 0 : t < 1410 ? 1 + Math.floor((t - 1290) / 26) : 5;
              $(s, "#leute").innerHTML = leute.slice(0, da).map(([x, y, q], i) => [i < einzeln ? 88 - i * 17 : geht && i % 7 ? x - geht * (40 + q * 270) : x, y]).sort((a, b) => a[1] - b[1]).map(([x, y]) => mensch(x.toFixed(1), (y + 9).toFixed(1), "fc", 0.62)).join("");
              z.innerHTML = [...wann].reverse().find(([a]) => t >= a)[1];
            });
            zeile(el, "Schematisch. Die Zahl der Figuren ist nur ein Beispiel.");
          },
        },
        {
          h: "Zu ging sie nie wieder",
          t: ["Um Mitternacht sind alle Übergänge in Berlin offen. Ost und West umarmen einander, viele klettern auf die Mauer. Wie im Stadion gilt: Sind die Leute einmal durch das Tor, sperrt es niemand mehr zu.",
            "Die Mauer stand zwar noch. Aber sie hatte nur einen Zweck, Menschen aufzuhalten, und der war weg. Bald wurde sie abgetragen. Am 3. Oktober 1990, knapp elf Monate später, wurden die zwei deutschen Staaten wieder einer."],
          g(el) {
            const weg = [0, 0, 0, 0, 0], s = bild(el, 340, 206, "Fünf Platten der Mauer, dahinter die Straße", `<path class="fp rand" d="M8 150V52H74V150ZM74 150V76H140V150ZM200 150V64H266V150ZM266 150V44H332V150Z"/><path class="fd" d="${[[18, 64, 3, 3], [84, 88, 3, 2], [210, 76, 3, 2], [276, 56, 3, 3]].map((a) => fenster(...a)).join("")}"/><path class="fc" d="M0 150H340V200H0Z"/><path class="lt" d="M0 150H340"/>${[34, 102, 170, 238, 306].map((x, i) => mensch(x + [4, -8, 2, 8, -4][i], 184, i % 2 ? "fb" : "fc", 1.3)).join("")}
              ${[0, 1, 2, 3, 4].map((i) => `<g class="pl" style="transition:transform .7s,opacity .7s"><rect x="${2 + i * 68}" y="44" width="64" height="156" class="fd rand"/><rect x="${i * 68}" y="32" width="68" height="18" rx="9" class="fd rand"/><path class="l${"abcab"[i]} sehrfett" d="${["M18 130Q30 90 50 120", "M84 84L120 130M120 84L84 130", "M152 120Q170 80 188 120T160 150", "M220 96H256V140", "M288 140L306 90L324 140"][i]}"/></g>`).join("")}`);
            const z = zeile(el, "Tipp die Platten an und räum sie weg."), P = $$(s, ".pl");
            tippbar(s, ".pl", (i) => { weg[i] = 1; P[i].style.transform = "translateY(60px)"; P[i].style.opacity = 0; P[i].style.pointerEvents = "none"; const n = weg.filter((x) => !x).length; z.innerHTML = n ? `Dahinter stehen <b>Menschen</b>. Noch ${n} ${n === 1 ? "Platte" : "Platten"}.` : "Alles weg. Aus der Grenze ist <b>wieder eine Straße</b> geworden."; });
            zeile(el, "Der Abbau hat in Wirklichkeit viele Monate gedauert.");
          },
        },
      ],
      paare: [["DDR", "Der östliche der zwei deutschen Staaten"], ["West-Berlin", "Insel mitten in der DDR, rundum eingemauert"], ["Ungarn", "Hier ging 1989 das erste Loch auf"], ["Bornholmer Straße", "Hier öffneten die Wachen den Schranken"]],
      merk: "1989 liefen die einen über Ungarn davon, die anderen protestierten. Als es am 9. November hieß, die Grenze sei sofort offen, kamen so viele, dass die Wachen den Schranken öffneten.",
      frage: { f: "Warum machten die Wachen in dieser Nacht den Schranken auf?", a: ["Es kamen zu viele Leute und kein klarer Befehl", "Die Führung hatte das für diese Nacht befohlen", "Die Mauer war an dieser Stelle schon abgebaut"], r: 0, w: "Gelten sollte die neue Regel erst am nächsten Tag und nur mit Antrag. Den Wachen sagte niemand, was zu tun ist. Also entschieden sie vor Ort." },
    },
  ],
  quellen: [
    ["bpb: Bau der Berliner Mauer", "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/337560/vor-60-jahren-bau-der-berliner-mauer/"],
    ["Stiftung Berliner Mauer und Zentrum für Zeithistorische Forschung: Todesopfer an der Mauer", "https://www.stiftung-berliner-mauer.de/sites/default/files/media/standorte/sbm/historischer%20ort/themen/2017_08_08_hertle_nooke_berliner_mauer_todesopfer.pdf"],
    ["Stadt Berlin: Berlin nach 1945", "https://www.berlin.de/geschichte/8481782-3689745-berlin-nach-1945-besetzung-spaltung-maue.html"],
    ["Planet Wissen: Geteilte Stadt Berlin", "https://www.planet-wissen.de/geschichte/deutsche_geschichte/geteilte_stadt_berlin/index.html"],
    ["bpb: Zusammenbruch des SED-Regimes", "https://www.bpb.de/themen/deutsche-einheit/deutsche-teilung-deutsche-einheit/43716/zusammenbruch-des-sed-regimes/?p=all"],
    ["bpb: Der 9. November 1989", "https://www.bpb.de/themen/deutsche-einheit/deutsche-teilung-deutsche-einheit/43731/der-9-november-1989/"],
    ["LpB Baden-Württemberg: Fall der Berliner Mauer", "https://www.lpb-bw.de/mauerfall-1989"],
  ],
};
