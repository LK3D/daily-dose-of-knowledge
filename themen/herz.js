import { $, $$, bild, zeile, regler, wahl, lauf, setze, zahl, grenze, wuerfel, T } from "../grafik.js";

// Schema: Wie im Lehrbuch schaut man die Person an, ihre rechte Herzhälfte ist also links im Bild.
const HERZ = "M170 222C96 176 62 138 62 92C62 58 88 38 118 38C142 38 160 50 170 66C180 50 198 38 222 38C252 38 278 58 278 92C278 138 244 176 170 222Z";

export const karte = {
  id: "herz", kat: "koerper", titel: "Wie arbeitet dein Herz?", kurz: "Das Herz",
  deckel: `<path class="fa rand" d="M100 180C40 138 14 108 14 72C14 44 36 26 60 26C78 26 92 36 100 50C108 36 122 26 140 26C164 26 186 44 186 72C186 108 160 138 100 180Z"/><path class="lp fett" d="M14 96H66L78 70L96 128L110 86L118 96H186"/>`,
};

export default {
  einstieg: "Es ist etwa so groß wie deine Faust und macht rund 100.000 Schläge am Tag, ohne eine einzige Pause.",
  schaetz: { f: "Wie viele Liter Blut pumpt dein Herz pro Minute, wenn du ganz ruhig dasitzt?", min: 1, max: 20, schritt: 1, r: 5, e: "Liter", w: "Rund fünf Liter. Das ist praktisch dein ganzes Blut, jede Minute einmal rundherum." },
  schritte: [
    {
      h: "Zwei Pumpen in einer",
      t: ["Das Herz ist ein hohler Muskel mit zwei getrennten Hälften. Jede hat einen Vorhof, der das Blut sammelt, und eine Kammer, die es hinauspumpt.",
        "Die rechte Hälfte schickt verbrauchtes Blut in die Lunge, wo es Sauerstoff tankt. Die linke Hälfte pumpt das frische Blut in den ganzen Körper. Weil das der längere Weg ist, ist die Muskelwand links deutlich dicker."],
      g(el) {
        const st = [["Körper", "Das Blut hat seinen Sauerstoff abgegeben und kommt zurück."], ["Rechter Vorhof", "Hier sammelt sich das verbrauchte Blut."], ["Rechte Kammer", "Sie pumpt es zur Lunge."], ["Lunge", "Hier holt sich das Blut frischen Sauerstoff."], ["Linker Vorhof", "Das frische Blut kommt ins Herz zurück."], ["Linke Kammer", "Sie pumpt es mit viel Kraft in den Körper."]];
        const s = bild(el, 340, 240, "Schema des Herzens mit vier Kammern und dem Weg des Blutes durch Lunge und Körper", `
          <path class="fd rand" d="M160 8C130 0 104 18 100 48C98 62 108 64 122 60L160 52ZM180 8C210 0 236 18 240 48C242 62 232 64 218 60L180 52Z"/>
          <path d="${HERZ}" transform="translate(68 37) scale(.6)" class="fd rand"/>
          <path class="fd rand" d="M112 240C112 216 134 210 156 208V200H184V208C206 210 228 216 228 240Z"/><circle cx="170" cy="190" r="13" class="fd rand"/>
          <path id="w0" class="lb sehrfett" d="M160 226H56Q32 226 32 202V114Q32 90 56 90H138"/><path id="w5" class="la sehrfett" d="M192 126H284Q308 126 308 150V202Q308 226 284 226H180"/>
          <path d="M160 74C146 54 130 52 116 52C94 52 78 68 78 92C78 100 79 106 81 112H160Z" transform="translate(68 37) scale(.6)" class="fb rand"/><path d="M180 74C194 54 210 52 224 52C246 52 262 68 262 92C262 100 261 106 259 112H180Z" transform="translate(68 37) scale(.6)" class="fa rand"/>
          <path d="M86 122H160V200C122 176 96 150 86 122Z" transform="translate(68 37) scale(.6)" class="fb rand"/><path d="M180 122H242C232 146 212 166 180 186Z" transform="translate(68 37) scale(.6)" class="fa rand"/>
          <path id="w2" class="lb sehrfett" d="M146 126Q170 132 170 108V56Q170 34 146 34"/><path id="w3" class="la sehrfett" d="M146 34Q150 22 170 22T196 34Q204 42 204 60V90"/><path id="w1" d="M138 90L146 126" fill="none"/><path id="w4" d="M204 90L192 126" fill="none"/>
          ${T(68, 30, "Lunge", "mitte")}${T(262, 212, "Körper", "mitte")}<circle id="p" r="10" class="fc rand voll"/>`);
        const z = zeile(el);
        regler(el, { name: "Weg des Blutes", min: 0, max: 6, schritt: 0.1, wert: 0, text: (w) => `${(Math.round(w) % 6) + 1} von 6` }, (w) => {
          const i = Math.round(w) % 6, k = Math.min(5, Math.floor(w)), l = $(s, `#w${k}`), p = l.getPointAtLength(l.getTotalLength() * (w - k));
          setze($(s, "#p"), { cx: p.x, cy: p.y });
          z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`;
        });
        zeile(el, "Schematisch. Links und rechts gelten aus Sicht der Person, deshalb ist es im Bild vertauscht.");
      },
    },
    {
      h: "Bumm, bumm: das sind die Klappen",
      t: ["Vier Klappen sorgen dafür, dass das Blut nur in eine Richtung fließt. Sie funktionieren wie Rückschlagventile: Drückt das Blut von vorne, gehen sie auf. Drückt es zurück, fallen sie zu.",
        "Genau dieses Zufallen hört man als Herzschlag. Der erste Ton kommt von den Klappen zwischen Vorhof und Kammer, der zweite von denen am Ausgang."],
      g(el) {
        let art = 0, zeit = 0;
        const s = bild(el, 340, 216, "Eine Herzhälfte beim Füllen und beim Auswerfen", `<g class="zu"></g>
          <path class="fd rand" d="M24 96V34Q24 8 50 8H172Q196 8 196 34V84H202V-8H278V96C298 170 230 212 162 212S20 168 24 96Z"/>
          <rect x="40" y="22" width="140" height="68" rx="16" class="fa rand"/><path class="fa rand" d="M216 -8H264V92H216Z"/><path id="k" class="fa rand"/><path class="fa" d="M96 86H160V108H96ZM217.500 88H262.500V108H217.500Z"/><path class="lt" d="M96 90V104M160 90V104M216 92V104M264 92V104"/>
          <g id="z" class="voll"></g><path id="k1" class="lt fett"/><path id="k2" class="lt fett"/><path id="b1" class="lc dick" d="M84 122Q76 114 80 104M74 128Q62 114 68 100M172 122Q180 114 176 104M182 128Q194 114 188 100"/><path id="b2" class="lc dick" d="M208 76Q200 84 206 94M272 76Q280 84 274 94M198 70Q188 84 196 98M282 70Q292 84 284 98"/>
          ${T(68, 60, "Vorhof", "mitte fett aufa")}${T(114, 146, "Kammer", "mitte fett aufa")}${T(310, 26, "Ausgang", "klein mitte")}`);
        const z = zeile(el);
        const weg = (q) => (art ? (q < 0.45 ? [176 + (q / 0.45) * 64, 158 - (q / 0.45) * 48] : [240, 110 - ((q - 0.45) / 0.55) * 120]) : q < 0.6 ? [128, 34 + (q / 0.6) * 84] : [128 + ((q - 0.6) / 0.4) * 66, 118 + ((q - 0.6) / 0.4) * 50]);
        const n = wuerfel(5), zellen = Array.from({ length: 9 }, (_, i) => [i / 9, n() - 0.5]);
        const fluss = () => { $(s, "#z").innerHTML = zellen.map(([a, b]) => { const q = (a + zeit * (art ? 0.55 : 0.32)) % 1, [x, y] = weg(q); return `<ellipse cx="${(x + b * 26).toFixed(1)}" cy="${(y + b * 6).toFixed(1)}" rx="6.500" ry="4" class="fc rand" opacity="${Math.min(1, q * 8, (1 - q) * 8).toFixed(2)}"/>`; }).join(""); };
        wahl(el, ["Füllen", "Pumpen"], (i) => {
          art = i;
          setze($(s, "#k"), { d: i ? "M70 104H264C260 146 214 178 162 180S72 150 70 104Z" : "M38 104H264C264 164 216 200 160 200S38 164 38 104Z" });
          setze($(s, "#k1"), { d: i ? "M96 97L128 108L160 97" : "M96 97L104 132M160 97L152 132" });
          setze($(s, "#k2"), { d: i ? "M216 97L222 62M264 97L258 62" : "M216 90L240 103L264 90" });
          setze($(s, "#b1"), { opacity: i }); setze($(s, "#b2"), { opacity: 1 - i });
          z.innerHTML = i ? "Die Kammer zieht sich zusammen. Klappe zum Vorhof <b>zu</b>, Ausgang <b>offen</b>. Das ist der erste Ton." : "Der Muskel ist entspannt. Klappe zum Vorhof <b>offen</b>, Ausgang <b>zu</b>. Das war der zweite Ton."; fluss();
        });
        lauf(el, (t) => { zeit = t; fluss(); });
        zeile(el, "Schematisch, gezeichnet ist nur eine Herzhälfte.");
      },
    },
    {
      h: "Der eingebaute Taktgeber",
      t: ["Den Takt macht das Herz selbst. Im rechten Vorhof sitzt der Sinusknoten, eine kleine Gruppe von Zellen, die regelmäßig einen elektrischen Impuls abgeben. In Ruhe sind das etwa 60- bis 80-mal pro Minute.",
        "Nerven und Hormone machen ihn schneller oder langsamer. In Ruhe pumpt das Herz rund fünf Liter pro Minute, also praktisch dein ganzes Blut. Bei Anstrengung schafft es das Vier- bis Fünffache."],
      g(el) {
        let puls = 70, ph = 0, vor = 0;
        const flasche = "M6 0H14V10Q20 13 20 20V44Q20 47 17 47H3Q0 47 0 44V20Q0 13 6 10Z";
        const s = bild(el, 340, 204, "Schlagendes Herz mit Herzstromkurve, daneben Literflaschen pro Minute", `<g id="h"><path d="${HERZ}" transform="translate(-85 -66) scale(.5)" class="fa rand"/><circle id="w" cx="-30" cy="-34" r="8" class="lc dick"/><circle cx="-30" cy="-34" r="6" class="fc rand voll"/></g>
          <clipPath id="herz-kl">${Array.from({ length: 12 }, (_, i) => `<path transform="translate(${166 + (i % 6) * 28} ${8 + Math.floor(i / 6) * 58})" d="${flasche}"/>`).join("")}</clipPath><g clip-path="url(#herz-kl)">${Array.from({ length: 12 }, (_, i) => `<rect class="fa v" x="${166 + (i % 6) * 28}" width="20"/>`).join("")}</g>${Array.from({ length: 12 }, (_, i) => `<path transform="translate(${166 + (i % 6) * 28} ${8 + Math.floor(i / 6) * 58})" d="${flasche}" class="lt"/>`).join("")}<path id="e" class="la dick"/>`);
        const z = zeile(el);
        const ekg = (p) => { const g = (m, b, h) => h * Math.exp(-(((p - m) / b) ** 2)); return g(0.12, 0.03, 6) - g(0.235, 0.012, 7) + g(0.265, 0.014, 46) - g(0.3, 0.013, 12) + g(0.52, 0.05, 11); };
        const strom = () => setze($(s, "#e"), { d: Array.from({ length: 401 }, (_, i) => { const x = 10 + i * 0.8, q = (((ph - ((400 - i) / 400) * 3 * (puls / 70)) % 1) + 1) % 1; return `${i ? "L" : "M"}${x} ${(188 - ekg(q)).toFixed(1)}`; }).join("") });
        lauf(el, (t) => {
          ph += ((t - vor) * puls) / 60; vor = t;
          const p = ph % 1, d = p > 0.26 && p < 0.55 ? Math.sin(((p - 0.26) / 0.29) * Math.PI) : 0, k = Math.min(1, p / 0.26);
          setze($(s, "#h"), { transform: `translate(76 66) scale(${1 - d * 0.1})` }); setze($(s, "#w"), { r: 7 + k * 26, opacity: k < 1 ? 1 - k * 0.8 : 0 });
          strom();
        });
        regler(el, { name: "Puls", min: 50, max: 160, schritt: 5, wert: 70, text: (w) => `${w} pro Minute` }, (w) => {
          puls = w; const l = w * 0.07;
          $$(s, ".v").forEach((r, i) => { const h = 47 * grenze(l - i, 0, 1); setze(r, { y: 8 + Math.floor(i / 6) * 58 + 47 - h, height: h }); });
          z.innerHTML = `Bei 70 Milliliter pro Schlag sind das <b>${zahl(l, 1)} Liter pro Minute</b>.`; strom();
        });
        zeile(el, "Eine Flasche ist ein Liter. Bei Anstrengung steigt auch die Menge pro Schlag, die Rechnung ist also eher zu niedrig.");
      },
    },
    {
      h: "Deinen Takt finden",
      t: ["Leg zwei Finger auf die Innenseite vom Handgelenk, unterhalb vom Daumen. Wenn du das Klopfen spürst, tipp im selben Takt auf das Herz.",
        "Hochgerechnet auf ein Leben kommen rund drei Milliarden Schläge zusammen. In 80 Jahren sind das mehr als 200 Millionen Liter Blut."],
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
  paare: [["Rechte Herzhälfte", "Pumpt verbrauchtes Blut in die Lunge"], ["Linke Herzhälfte", "Pumpt frisches Blut in den ganzen Körper"], ["Herzklappen", "Lassen das Blut nur in eine Richtung"], ["Sinusknoten", "Gibt mit elektrischen Impulsen den Takt vor"]],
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
