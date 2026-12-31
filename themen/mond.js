import { $, bild, zeile, regler, wahl, lauf, setze, zahl, T } from "../grafik.js";

const PHASEN = ["Neumond", "Zunehmende Sichel", "Zunehmender Halbmond", "Zunehmender Mond", "Vollmond", "Abnehmender Mond", "Abnehmender Halbmond", "Abnehmende Sichel"];
// Beleuchteter Teil, von der Nordhalbkugel aus gesehen. a = 0 Neumond, 0.5 Vollmond.
export const mondpfad = (a, x, y, r) => {
  const w = a * 2 * Math.PI, k = Math.cos(w), zu = a <= 0.5;
  return `M${x} ${y - r}A${r} ${r} 0 0 ${zu ? 1 : 0} ${x} ${y + r}A${Math.abs(k) * r} ${r} 0 0 ${(k > 0) === zu ? 0 : 1} ${x} ${y - r}Z`;
};

export default {
  einstieg: "Sichel, halb, voll, weg. Viele glauben, das sei der Schatten der Erde. Stimmt aber nicht.",
  schritte: [
    {
      h: "Eine Hälfte ist immer hell",
      t: ["Die Sonne beleuchtet immer genau eine Hälfte des Mondes, so wie bei der Erde. Daran ändert sich nie etwas.",
        "Was sich ändert, ist unser Blickwinkel. Der Mond wandert um die Erde, und wir sehen mal mehr, mal weniger von der hellen Seite. Schieb den Mond einmal um die Erde."],
      g(el) {
        const s = bild(el, 340, 206, "Mond kreist um die Erde, daneben der Anblick von der Erde", `
          ${[30, 66, 102, 138, 174].map((y) => `<path class="lc dick" d="M4 ${y}H26M26 ${y}l-7 -4M26 ${y}l-7 4"/>`).join("")}${T(4, 198, "Sonnenlicht", "klein")}
          <circle cx="122" cy="102" r="72" class="ld punktiert"/><circle cx="122" cy="102" r="17" class="fb rand"/>${T(122, 107, "Erde", "klein mitte aufb")}
          <g id="m"><circle r="13" class="fl"/><path class="fc rand" d="M0 -13A13 13 0 0 0 0 13Z"/><circle r="13" class="lt"/></g>
          <circle cx="272" cy="96" r="50" class="fnacht rand"/><path id="p" class="fc"/>${T(272, 172, "Blick von der Erde", "klein mitte")}`);
        const z = zeile(el);
        regler(el, { name: "Tag", min: 0, max: 29, wert: 4, text: (w) => w }, (w) => {
          const a = w / 29.5, x = Math.PI + a * 2 * Math.PI;
          setze($(s, "#m"), { transform: `translate(${122 + 72 * Math.cos(x)} ${102 - 72 * Math.sin(x)})` });
          setze($(s, "#p"), { d: mondpfad(a, 272, 96, 48) });
          z.innerHTML = `<b>${PHASEN[Math.round(a * 8) % 8]}</b>, ${Math.round(50 * (1 - Math.cos(a * 2 * Math.PI)))} % beleuchtet`;
        });
      },
    },
    {
      h: "Zunehmend oder abnehmend?",
      t: ["Von Neumond zu Neumond vergehen 29,5 Tage. Für eine Runde um die Erde braucht der Mond zwar nur 27,3 Tage. Aber in der Zeit ist auch die Erde ein Stück um die Sonne weitergewandert, und das muss er noch aufholen.",
        "Merkhilfe für bei uns: Ist die rechte Seite hell, nimmt der Mond zu. Ist die linke Seite hell, nimmt er ab. Auf der Südhalbkugel ist es genau umgekehrt."],
      g(el) {
        const s = bild(el, 340, 154, "Halbmond auf Nord- und Südhalbkugel", `${[0, 1].map((i) => `<circle cx="${92 + i * 156}" cy="66" r="56" class="fnacht rand"/><path id="p${i}" class="fc"/>${T(92 + i * 156, 146, ["Österreich", "Australien"][i], "mitte")}`).join("")}`);
        const z = zeile(el);
        wahl(el, ["Zunehmend", "Abnehmend"], (i) => {
          const a = i ? 0.8 : 0.2;
          setze($(s, "#p0"), { d: mondpfad(a, 92, 66, 54) }); setze($(s, "#p1"), { d: mondpfad(1 - a, 248, 66, 54) });
          z.innerHTML = i ? "Bei uns ist die <b>linke</b> Seite hell." : "Bei uns ist die <b>rechte</b> Seite hell.";
        });
      },
    },
    {
      h: "Immer dasselbe Gesicht",
      t: ["Wir sehen immer dieselbe Seite des Mondes. Er dreht sich aber schon, nur eben genau einmal pro Umlauf. So bleibt uns immer dieselbe Hälfte zugewandt.",
        "Das ist kein Zufall. Die Schwerkraft der Erde hat seine Drehung über lange Zeit so weit gebremst, bis beides gleich lang dauerte. Die Rückseite ist übrigens nicht dunkel, sie bekommt genauso viel Sonne."],
      g(el) {
        let art = 0;
        const s = bild(el, 340, 214, "Mond mit Markierung kreist um die Erde", `<circle cx="170" cy="107" r="80" class="ld punktiert"/><circle cx="170" cy="107" r="26" class="fb rand"/>${T(170, 112, "Erde", "klein mitte aufb")}<g id="m"><circle r="24" class="fc rand"/><circle cx="-9" cy="-8" r="3" class="fl"/><circle cx="-9" cy="8" r="3" class="fl"/><path class="lt dick" d="M-17 -5Q-20 0 -17 5"/></g>`);
        const z = zeile(el);
        lauf(el, (t) => { const w = -t * 0.8; setze($(s, "#m"), { transform: `translate(${170 + 80 * Math.cos(w)} ${107 + 80 * Math.sin(w)}) rotate(${art ? 0 : (w * 180) / Math.PI})` }); });
        wahl(el, ["Echt", "Ohne Drehung"], (i) => { art = i; z.innerHTML = i ? "Ohne Eigendrehung würden wir <b>alle Seiten</b> sehen." : "Eine Drehung pro Umlauf: Das <b>Gesicht</b> schaut immer zur Erde."; });
      },
    },
    {
      h: "Wann doch ein Schatten fällt",
      t: ["Der Erdschatten spielt nur bei einer Mondfinsternis mit. Dafür müssen Sonne, Erde und Mond genau in einer Linie stehen.",
        "Das passiert nicht jeden Monat, weil die Mondbahn um etwa 5 Grad gekippt ist. Meistens zieht der Vollmond knapp über oder unter dem Schatten vorbei."],
      g(el) {
        const s = bild(el, 340, 168, "Seitenansicht mit Erdschatten und Mond", `<g class="zu"></g>
          <circle cx="-18" cy="84" r="68" class="fc rand"/>${T(5, 88, "Sonne", "klein aufc")}<path class="fnacht" d="M150 62L340 72V96L150 106Z"/><circle cx="150" cy="84" r="22" class="fb rand"/>${T(150, 89, "Erde", "klein mitte aufb")}${T(214, 88, "Schatten", "klein aufnacht")}
          <g id="m"><circle r="10" class="fc rand"/></g>`);
        const z = zeile(el);
        regler(el, { name: "Höhe über der Linie", min: -5, max: 5, schritt: 0.5, wert: 4, text: (w) => `${zahl(w, 1).replace("-", "−")}°` }, (w) => {
          const drin = Math.abs(w) <= 0.5;
          setze($(s, "#m"), { transform: `translate(300 ${84 - w * 13})` });
          setze($(s, "#m circle"), { class: `${drin ? "fa" : "fc"} rand` });
          z.innerHTML = drin ? "<b>Mondfinsternis!</b> Der Mond steht im Erdschatten und leuchtet rötlich." : "Ganz normaler <b>Vollmond</b>, der Schatten geht vorbei.";
        });
        zeile(el, "Winkel und Abstände sind nicht maßstäblich.");
      },
    },
  ],
  merk: "Die Sonne beleuchtet immer eine Mondhälfte. Die Phasen entstehen, weil wir sie im Lauf von 29,5 Tagen aus verschiedenen Winkeln sehen, nicht durch den Schatten der Erde.",
  frage: {
    f: "Am Abend siehst du in Österreich eine Sichel, die rechts leuchtet. Was heißt das?",
    a: ["Der Mond nimmt ab", "Der Mond nimmt zu", "Die Erde wirft gerade ihren Schatten darauf"],
    r: 1, w: "Rechts hell heißt auf der Nordhalbkugel: zunehmend.",
  },
  quellen: [
    ["NASA: Top Moon Questions", "https://science.nasa.gov/moon/top-moon-questions/"],
    ["NASA: Moon Phases", "https://science.nasa.gov/moon/moon-phases"],
    ["NASA: Moon in Motion", "https://moon.nasa.gov/moon-in-motion/overview"],
  ],
};
