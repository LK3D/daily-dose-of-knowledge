import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, zahl, T } from "../grafik.js";

// Schema: Wie im Lehrbuch schaut man die Person an, ihre rechte Herzhälfte ist also links im Bild.
const HERZ = "M170 222C96 176 62 138 62 92C62 58 88 38 118 38C142 38 160 50 170 66C180 50 198 38 222 38C252 38 278 58 278 92C278 138 244 176 170 222Z";

export default {
  einstieg: "Es ist etwa so groß wie deine Faust und macht rund 100.000 Schläge am Tag, ohne eine einzige Pause.",
  schritte: [
    {
      h: "Zwei Pumpen in einer",
      t: ["Das Herz ist ein hohler Muskel mit zwei getrennten Hälften. Jede hat einen Vorhof, der das Blut sammelt, und eine Kammer, die es hinauspumpt.",
        "Die rechte Hälfte schickt verbrauchtes Blut in die Lunge, wo es Sauerstoff tankt. Die linke Hälfte pumpt das frische Blut in den ganzen Körper. Weil das der längere Weg ist, ist die Muskelwand links deutlich dicker."],
      g(el) {
        const st = [["Körper", "Das Blut hat seinen Sauerstoff abgegeben und kommt zurück.", 130, 251], ["Rechter Vorhof", "Hier sammelt sich das verbrauchte Blut.", 112, 84], ["Rechte Kammer", "Sie pumpt es zur Lunge.", 126, 148], ["Lunge", "Hier holt sich das Blut frischen Sauerstoff.", 130, 15], ["Linker Vorhof", "Das frische Blut kommt ins Herz zurück.", 228, 84], ["Linke Kammer", "Sie pumpt es mit viel Kraft in den Körper.", 214, 148]];
        const s = bild(el, 340, 268, "Schema des Herzens mit vier Kammern und dem Weg des Blutes", `
          <rect x="112" y="2" width="116" height="26" rx="8" class="fd rand"/>${T(178, 20, "Lunge", "mitte")}<rect x="112" y="238" width="116" height="26" rx="8" class="fd rand"/>${T(178, 256, "Körper", "mitte")}
          <path d="${HERZ}" class="fd rand"/><path d="M160 74C146 54 130 52 116 52C94 52 78 68 78 92C78 100 79 106 81 112H160Z" class="fb rand"/><path d="M180 74C194 54 210 52 224 52C246 52 262 68 262 92C262 100 261 106 259 112H180Z" class="fa rand"/>
          <path d="M86 122H160V200C122 176 96 150 86 122Z" class="fb rand"/><path d="M180 122H242C232 146 212 166 180 186Z" class="fa rand"/>
          <path id="w" class="lt dick punktiert"/><circle id="p" r="11" class="fc rand voll"/>`);
        const z = zeile(el);
        regler(el, { name: "Weg des Blutes", min: 0, max: 5, wert: 0, text: (i) => `${i + 1} von 6` }, (i) => {
          setze($(s, "#p"), { cx: st[i][2], cy: st[i][3] });
          setze($(s, "#w"), { d: `M${st.slice(0, i + 1).map((p) => `${p[2]} ${p[3]}`).join("L")}` });
          z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`;
        });
        zeile(el, "Links und rechts gelten aus Sicht der Person, deshalb ist es im Bild vertauscht.");
      },
    },
    {
      h: "Bumm, bumm: das sind die Klappen",
      t: ["Vier Klappen sorgen dafür, dass das Blut nur in eine Richtung fließt. Sie funktionieren wie Rückschlagventile: Drückt das Blut von vorne, gehen sie auf. Drückt es zurück, fallen sie zu.",
        "Genau dieses Zufallen hört man als Herzschlag. Der erste Ton kommt von den Klappen zwischen Vorhof und Kammer, der zweite von denen am Ausgang."],
      g(el) {
        const s = bild(el, 340, 214, "Eine Herzhälfte beim Füllen und beim Auswerfen", `
          <path class="fd rand" d="M40 10H176V92H40Z"/><path id="k" class="fa rand"/><path class="fd rand" d="M206 10H262V98H206Z"/>${T(108, 34, "Vorhof", "mitte")}<text id="kt" x="150" y="166" class="mitte fett aufa">Kammer</text>${T(234, 34, "Ausgang", "klein mitte")}
          <path id="k1" class="lt fett"/><path id="k2" class="lt fett"/><path id="f" class="lc sehrfett"/><path id="ff" class="fc"/>`);
        const z = zeile(el);
        wahl(el, ["Füllen", "Pumpen"], (i) => {
          setze($(s, "#k"), { d: i ? "M56 98H262V130C250 178 190 192 150 192S68 178 56 130Z" : "M40 98H262V140C250 196 196 208 150 208S52 196 40 140Z" });
          setze($(s, "#k1"), { d: i ? "M60 95L108 104L156 95" : "M62 95L78 126M154 95L138 126" });
          setze($(s, "#k2"), { d: i ? "M208 95L216 66M260 95L252 66" : "M208 95L234 88L260 95" });
          setze($(s, "#f"), { d: i ? "M234 150V68" : "M108 52V126" }); setze($(s, "#ff"), { d: i ? "M220 70H248L234 46Z" : "M94 124H122L108 148Z" });
          z.innerHTML = i ? "Die Kammer zieht sich zusammen. Klappe zum Vorhof <b>zu</b>, Ausgang <b>offen</b>." : "Der Muskel ist entspannt. Klappe zum Vorhof <b>offen</b>, Ausgang <b>zu</b>.";
        });
      },
    },
    {
      h: "Der eingebaute Taktgeber",
      t: ["Den Takt macht das Herz selbst. Im rechten Vorhof sitzt der Sinusknoten, eine kleine Gruppe von Zellen, die regelmäßig einen elektrischen Impuls abgeben. In Ruhe sind das etwa 60- bis 80-mal pro Minute.",
        "Nerven und Hormone machen ihn schneller oder langsamer. In Ruhe pumpt das Herz rund fünf Liter pro Minute, also praktisch dein ganzes Blut. Bei Anstrengung schafft es das Vier- bis Fünffache."],
      g(el) {
        let puls = 70, ph = 0, vor = 0;
        const s = bild(el, 340, 200, "Schlagendes Herz mit Herzstromkurve", `<g id="h"><path d="${HERZ}" transform="translate(-85 -66) scale(.5)" class="fa rand"/><circle cx="-30" cy="-34" r="6" class="fc rand voll"/></g><path id="e" class="la dick"/>`);
        const z = zeile(el);
        const ekg = (p) => { const g = (m, b, h) => h * Math.exp(-(((p - m) / b) ** 2)); return g(0.12, 0.03, 6) - g(0.235, 0.012, 7) + g(0.265, 0.014, 46) - g(0.3, 0.013, 12) + g(0.52, 0.05, 11); };
        lauf(el, (t) => {
          ph += ((t - vor) * puls) / 60; vor = t;
          const p = ph % 1, d = p > 0.26 && p < 0.55 ? Math.sin(((p - 0.26) / 0.29) * Math.PI) : 0;
          setze($(s, "#h"), { transform: `translate(170 62) scale(${1 - d * 0.1})` });
          setze($(s, "#e"), { d: Array.from({ length: 401 }, (_, i) => { const x = 10 + i * 0.8, q = (((ph - ((400 - i) / 400) * 3 * (puls / 70)) % 1) + 1) % 1; return `${i ? "L" : "M"}${x} ${(180 - ekg(q)).toFixed(1)}`; }).join("") });
        });
        regler(el, { name: "Puls", min: 50, max: 160, schritt: 5, wert: 70, text: (w) => `${w} pro Minute` }, (w) => { puls = w; z.innerHTML = `Bei 70 Milliliter pro Schlag sind das <b>${zahl(w * 0.07, 1)} Liter pro Minute</b>.`; });
        zeile(el, "Bei Anstrengung steigt auch die Menge pro Schlag, die Rechnung ist also eher zu niedrig.");
      },
    },
    {
      h: "Deinen Takt finden",
      t: ["Leg zwei Finger auf die Innenseite vom Handgelenk, unterhalb vom Daumen. Wenn du das Klopfen spürst, tipp im selben Takt auf das Herz.",
        "Hochgerechnet auf ein Leben kommen mindestens drei Milliarden Schläge zusammen. In 80 Jahren sind das mehr als 200 Millionen Liter Blut."],
      g(el) {
        let zeiten = [];
        const s = bild(el, 340, 196, "Herz zum Mittippen", `<g id="h" class="tipp" role="button" tabindex="0" aria-label="Im Takt tippen"><rect width="340" height="196" fill="transparent"/><path d="${HERZ}" transform="translate(34 -14) scale(.8)" class="fa rand"/><text id="t" x="170" y="92" class="riesig mitte aufa">Tipp</text></g>`);
        const z = zeile(el, "Mindestens fünfmal tippen.");
        const los = () => {
          const j = performance.now();
          if (zeiten.length && j - zeiten[zeiten.length - 1] > 2500) zeiten = [];
          zeiten.push(j); zeiten = zeiten.slice(-10);
          $(s, "path").animate?.([{ opacity: 0.6 }, { opacity: 1 }], 200);
          if (zeiten.length < 5) { $(s, "#t").textContent = zeiten.length; z.textContent = `Noch ${5 - zeiten.length}-mal.`; return; }
          const b = Math.round((60000 * (zeiten.length - 1)) / (j - zeiten[0]));
          $(s, "#t").textContent = b; z.innerHTML = `Etwa <b>${b} Schläge pro Minute</b>, das wären rund ${zahl(Math.round((b * 1440) / 1000) * 1000)} am Tag.`;
        };
        $(s, "#h").addEventListener("pointerdown", los);
        $(s, "#h").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); los(); } });
        zeile(el, "Nur zum Ausprobieren, das ist kein Messgerät.");
      },
    },
  ],
  merk: "Das Herz sind zwei Pumpen nebeneinander: rechts zur Lunge, links in den Körper. Klappen geben die Richtung vor, der Sinusknoten den Takt.",
  frage: {
    f: "Welche Herzhälfte hat die dickere Muskelwand?",
    a: ["Die rechte, weil sie zur Lunge pumpt", "Beide sind gleich dick", "Die linke, weil sie den ganzen Körper versorgt"],
    r: 2, w: "Der Weg durch den ganzen Körper braucht viel mehr Druck als der kurze Weg zur Lunge.",
  },
  quellen: [
    ["Gesundheitsportal Österreich: Das Herz", "https://www.gesundheit.gv.at/krankheiten/herz-kreislauf/info.html"],
    ["MSD Manual: Herz", "https://www.msdmanuals.com/de/heim/kurzinformationen-herz-und-gef%C3%A4%C3%9Fkrankheiten/herz-und-blutgef%C3%A4%C3%9Fe/herz"],
    ["Planet Wissen: Anatomie des Herzens", "https://www.planet-wissen.de/natur/anatomie_des_menschen/herz/index.html"],
  ],
};
