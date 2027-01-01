import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, ruhig, grenze, zahl, pfeil, T } from "../grafik.js";

export const karte = {
  id: "herz", kat: "koerper", titel: "Wie arbeitet dein Herz?", kurz: "Das Herz",
  deckel: `<path class="fa rand" d="M100 180C40 138 14 108 14 72C14 44 36 26 60 26C78 26 92 36 100 50C108 36 122 26 140 26C164 26 186 44 186 72C186 108 160 138 100 180Z"/><path class="lp fett" d="M14 96H66L78 70L96 128L110 86L118 96H186"/>`,
};

/* ---- Bausteine: Herzmuskel a, Blut mit Sauerstoff a mit Paket c, Blut mit wenig Sauerstoff b, Strom c ---- */
const mix = (a, b, q) => a + (b - a) * q;
// Zwei Pfade mit gleichem Aufbau überblenden
const pfad = (a, b, q) => { const n = b.match(/-?[\d.]+/g).map(Number); let i = 0; return a.replace(/-?[\d.]+/g, (x) => mix(+x, n[i++], q).toFixed(1)); };
// Herz um 0/0, etwa 160 breit
const H = "M0 76C-56 40 -80 10 -80 -26C-80 -56 -58 -74 -34 -74C-18 -74 -6 -66 0 -52C6 -66 18 -74 34 -74C58 -74 80 -56 80 -26C80 10 56 40 0 76Z";
const blut = (x, y, voll, r = 7) => `<g transform="translate(${(+x).toFixed(1)} ${(+y).toFixed(1)})"><circle r="${r}" class="f${voll ? "a" : "b"} rand voll"/>${voll ? `<rect x="${-r * 0.45}" y="${-r * 0.45}" width="${r * 0.9}" height="${r * 0.9}" class="fc"/>` : ""}</g>`;
const lunge = (x, y, s = 1, k = "p") => `<g transform="translate(${x} ${y}) scale(${s})"><path class="f${k} rand" d="M-5 -22C-26 -28 -36 2 -34 24C-22 30 -8 24 -5 16ZM5 -22C26 -28 36 2 34 24C22 30 8 24 5 16Z"/><path class="lt dick" d="M0 -38V-20M0 -20L-14 -4M0 -20L14 -4"/></g>`;
// Mensch von vorne, 220 hoch, Mitte bei x. Arme und Beine sind dicke Striche, der Umriss liegt darunter.
const mensch = (x, arm = "M-22 66L-40 104L-44 136") => { const t = (w, f) => `<g style="fill:none;stroke:${f};stroke-linecap:round;stroke-linejoin:round"><path style="stroke-width:${15 + w}" d="${arm}"/><path style="stroke-width:${15 + w}" d="M22 66L40 104L44 136"/><path style="stroke-width:${20 + w}" d="M-11 124L-14 170L-14 208M11 124L14 170L14 208"/><path style="stroke-width:${14 + w}" d="M0 40V54"/><path style="stroke-width:${26 + w}" d="M-14 68H14L10 118H-10Z"/><path style="stroke-width:${26 + w}" d="M0 70V116"/></g><ellipse cy="22" rx="${16 + w / 2}" ry="${19 + w / 2}" style="fill:${f}"/>`; return `<g transform="translate(${x} 0)">${t(3.2, "var(--l)")}${t(0, "var(--d)")}</g>`; };

/* Eine Herzhälfte im Schnitt: oben links der Vorhof, unten die Kammer, rechts oben der Ausgang. q: wie fest die Kammer drückt, t1 und t2: wie weit die Türen offen sind */
const KA = ["M46 98H244C244 150 202 192 146 192S46 150 46 98Z", "M70 98H244C226 132 196 160 156 160S80 134 70 98Z"];
const schnitt = `<path class="fa rand" d="M26 84H256V112C256 172 208 208 148 208S26 172 26 112Z"/><path class="fa rand" d="M34 84V36Q34 10 60 10H156Q182 10 182 36V84Z"/>
  <rect id="vh" x="42" y="18" width="132" height="60" rx="16" class="fp rand"/><path id="ka" class="fp rand"/><path class="fp" d="M76 72H142V104H76ZM200.800 -12H239.200V104H200.800Z"/><path class="lt" d="M76 77V98M142 77V98M200 -12V98M240 -12V98"/><path class="fp" d="M-10 32H46V52H-10Z"/><path class="lt" d="M-10 32H43M-10 52H43"/>
  <g id="z"></g><path id="t1" class="lt" style="stroke-width:6"/><path id="t2" class="lt" style="stroke-width:6"/>`;
const stell = (s, q, a, b) => {
  setze($(s, "#ka"), { d: pfad(KA[0], KA[1], q) });
  const w = (g) => (g * Math.PI) / 180, k = (x, y, l, g) => `M${x[0]} ${y}L${(x[0] + l * Math.cos(g)).toFixed(1)} ${(y + l * Math.sin(g)).toFixed(1)}M${x[1]} ${y}L${(x[1] - l * Math.cos(g)).toFixed(1)} ${(y + l * Math.sin(g)).toFixed(1)}`;
  setze($(s, "#t1"), { d: k([78, 140], 88, 33, w(20 + 62 * a)) }); setze($(s, "#t2"), { d: k([202, 238], 84, 19, w(14 - 90 * b)) });
};
// Plätze für die Blutkörper: im Vorhof, in der Kammer, im Ausgang
const VH = [[68, 36], [92, 34], [118, 36], [146, 36], [80, 58], [106, 58], [134, 58]], KP = [[88, 122], [114, 118], [142, 116], [170, 118], [198, 122], [124, 142], [160, 142]];
const inKammer = (i, q) => [mix(KP[i][0], 156 + (KP[i][0] - 146) * 0.72, q), mix(KP[i][1] + 10, 120 + (KP[i][1] - 126) * 0.5, q)];
const fuell = (i, u, q = 0) => { const [x, y] = VH[i], [a, b] = inKammer(i, q); return u < 0.5 ? [mix(x, 109, u * 2), mix(y, 84, u * 2)] : [mix(109, a, u * 2 - 1), mix(84, b, u * 2 - 1)]; };
const raus = (i, u, q) => { const [x, y] = inKammer(i, q); return u < 0.5 ? [mix(x, 220, u * 2), mix(y, 92, u * 2)] : [220, mix(92, -14, u * 2 - 1)]; };

export default {
  einstieg: "Leg die Hand auf die Brust. Da drin arbeitet ein Muskel, etwa so groß wie deine Faust, Tag und Nacht, ohne dass du daran denkst. Aber was macht er da eigentlich?",
  schaetz: { f: "Wie viele Liter Blut pumpt dein Herz pro Minute, wenn du ganz ruhig dasitzt?", min: 1, max: 20, schritt: 1, r: 5, e: "Liter", w: "Rund fünf Liter. So viel Blut hat ein erwachsener Mensch ungefähr. Es läuft also im Schnitt jede Minute einmal ganz herum." },
  teile: [
    {
      titel: "Wohin pumpt das Herz?",
      schritte: [
        {
          h: "Dein Körper wird ständig beliefert",
          t: ["Wackel mit den Zehen. Die Muskeln dafür brauchen <b>Sauerstoff</b>, ein Gas aus der Luft. Beim Einatmen kommt er in die Lunge. Aber wie kommt er von dort bis zu den Zehen?",
            "Dafür gibt es einen Lieferdienst: das Blut. Die Lunge ist das Lager, der Sauerstoff ist das Paket. Das Blut holt die Pakete im Lager ab und verteilt sie im ganzen Körper, vom Kopf bis zu den Zehen."],
          g(el) {
            const O = [["Kopf", "M170 78V24", "Dein <b>Gehirn</b> braucht ständig Nachschub, auch im Schlaf.", 170, 22], ["Hand", "M170 78Q190 62 196 74L210 104L214 138", "Auch die <b>Finger</b> werden beliefert.", 214, 138], ["Zehen", "M170 78V124L184 168V206", "Die <b>Zehen</b> haben den weitesten Weg.", 184, 206]];
            const s = bild(el, 340, 226, "Mensch mit Lunge, Blut bringt Pakete zu Kopf, Hand und Zehen", `${mensch(170)}<path id="w" class="la fett"/>${lunge(170, 82, 0.72)}${T(104, 84, "Lunge", "mitte fett")}<path class="lt" d="M128 80H142"/>
              ${O.map(([n, , , x, y], i) => `<g class="o"><circle cx="${x}" cy="${y}" r="26" fill="none" pointer-events="all"/><path class="lt" d="M${x + 14} ${y}H${272}"/><rect x="262" y="${y - 17}" width="74" height="34" rx="17" class="fp rand p"/><text x="299" y="${y + 5}" class="mitte fett">${n}</text></g>`).join("")}<g id="z"></g>`);
            const z = zeile(el), w = $(s, "#w"); let t0 = 0;
            const fluss = () => { const l = w.getTotalLength(), n = Math.max(2, Math.round(l / 34)); $(s, "#z").innerHTML = Array.from({ length: n }, (_, i) => { const p = w.getPointAtLength(l * ((i / n + (t0 * 30) / l) % 1)); return blut(p.x, p.y, 1); }).join(""); };
            const nimm = (i) => { setze(w, { d: O[i][1] }); $$(s, ".p").forEach((r, j) => setze(r, { class: `${i === j ? "fc" : "fp"} rand p` })); $$(s, ".o text").forEach((r, j) => setze(r, { class: `mitte fett${i === j ? " aufc" : ""}` })); z.innerHTML = O[i][2]; fluss(); };
            tippbar(s, ".o", nimm); nimm(2); lauf(el, (t) => { t0 = t; fluss(); });
            zeile(el, "Tipp Kopf, Hand oder Zehen an. Die Kästchen sind die Pakete. Vereinfacht: Unterwegs kommt das Blut noch am Herz vorbei, dazu gleich mehr.");
          },
        },
        {
          h: "Das Herz schiebt die Lieferung an",
          t: ["Der Lieferdienst hat einen Haken: Er hat keinen Motor. Blut ist eine Flüssigkeit in Röhren, den <b>Adern</b>. Schiebt niemand an, bleibt es stehen.",
            "Das Anschieben macht das Herz. Es ist ein Muskel, der innen hohl und voll Blut ist. Zieht er sich zusammen, wird es innen eng, und ein Teil vom Blut muss hinaus. Lässt er locker, kommt neues nach. Das ist ein Herzschlag."],
          g(el) {
            const s = bild(el, 340, 214, "Hohler Herzmuskel drückt Blut in eine Ader", `<g class="zu"></g><path id="m" d="${H}" class="fa rand"/><path id="i" d="${H}" class="fp rand"/><path class="fp" d="M132.800 112V34Q132.800 16.800 150 16.800H350V43.200H164Q159.200 43.200 159.200 48V112Z"/><path class="lt" d="M132 84V34Q132 16 150 16H350M160 84V48Q160 44 164 44H350"/><g id="z"></g>${T(330, 66, "Ader", "klein ende")}`);
            const z = zeile(el), C = [[-44, -22], [-20, -26], [4, -22], [28, -26], [48, -18], [-34, 0], [-10, -2], [14, -2], [36, 2], [-16, 22], [8, 22], [-2, 42]], R = [2, 1, 6, 7, 3, 0];
            regler(el, { name: "Der Muskel", min: 0, max: 100, wert: 0, text: (w) => (w < 8 ? "ist locker" : w < 92 ? "zieht sich zusammen" : "ist ganz eng") }, (w) => {
              const q = w / 100, o = 1 - 0.1 * q, k = mix(0.8, 0.52, q);
              setze($(s, "#m"), { transform: `translate(146 122) scale(${o})` }); setze($(s, "#i"), { transform: `translate(146 ${mix(121, 116, q)}) scale(${k})` });
              const draussen = (d) => (d < 84 ? [146, 100 - d] : d < 96 ? [146 + (d - 84) / 2, 30] : [152 + (d - 96), 30]);
              $(s, "#z").innerHTML = C.map(([x, y], i) => { const r = R.indexOf(i), d = r < 0 ? 0 : q * 250 - r * 26, sx = 146 + x * k * 1.12, sy = mix(124, 118, q) + y * k * 1.12; if (d <= 0) return blut(sx, sy, 1, 6); const [a, b] = draussen(d), g = Math.min(1, d / 30); return blut(mix(sx, a, g), mix(sy, b, g), 1, 6); }).join("") + [0, 1, 2, 3, 4, 5, 6].map((i) => blut(160 + i * 26 + q * 250, 30, 1, 6)).filter((_, i) => 160 + i * 26 + q * 250 < 352).join("");
              z.innerHTML = w < 8 ? "Der Muskel ist locker, innen ist <b>viel Platz</b> für Blut." : w < 92 ? "Innen wird es eng, das Blut <b>weicht in die Ader aus</b>." : "Ein Teil vom Blut ist <b>draußen</b>. Jetzt lässt der Muskel wieder locker.";
            });
            zeile(el, "Vereinfacht: Gezeichnet ist nur der Weg hinaus. Warum nichts zurückläuft, klärt Teil 2.");
          },
        },
        {
          h: "Jede Runde braucht zwei Schübe",
          t: ["In der Lunge verzweigen sich die Adern, bis sie feiner sind als ein Haar. Nur so kommt das Blut nahe genug an die Luft. Hat es sich da durchgezwängt, ist der Schwung fast weg.",
            "Für den langen Weg durch den Körper reicht das nicht. Darum kommt die Lieferung nach dem Lager noch einmal beim Herz vorbei und holt sich den zweiten Schub. Dann geht es zu den Kunden und mit wenig Sauerstoff zurück."],
          g(el) {
            const W = ["M138 120C62 112 56 32 118 32H170", "M170 32H222C284 32 278 112 202 120", "M202 120C284 128 284 212 222 212H170", "M170 212H118C56 212 56 128 138 120"], farb = ["lb", "la", "la", "lb"];
            const s = bild(el, 340, 240, "Kreislauf: Herz, Lunge, Herz, Körper", `${W.map((d, i) => `<path id="w${i}" class="${farb[i]} sehrfett" d="${d}"/>`).join("")}${lunge(170, 38, 0.86)}<g id="h"><path d="${H}" transform="translate(170 122) scale(.44)" class="fa rand"/></g><rect x="128" y="194" width="84" height="36" rx="18" class="fp rand"/>${T(170, 217, "Körper", "mitte fett")}${T(170, 84, "Lunge", "klein mitte fett")}${T(170, 126, "Herz", "klein mitte fett aufa")}<g id="p"></g>`);
            const z = zeile(el), L = [0, 1, 2, 3].map((i) => $(s, `#w${i}`)), N = ["Herz", "Lunge", "Herz", "Körper", "Herz"];
            const TX = ["<b>Erster Schub:</b> Das Herz schiebt das Blut zur Lunge.", "Im Lager: Das Blut holt sich <b>frischen Sauerstoff</b>, verliert aber den Schwung.", "<b>Zweiter Schub:</b> Das Herz schiebt das beladene Blut in den Körper.", "Beim Kunden: Das Blut <b>gibt Sauerstoff ab</b>.", "Wieder beim Herz. Die Runde <b>beginnt von vorne</b>."];
            regler(el, { name: "Eine Runde", min: 0, max: 40, wert: 0, text: (w) => { const r = w % 10; return r < 3 ? N[Math.floor(w / 10)] : r > 7 ? N[Math.ceil(w / 10)] : "unterwegs"; } }, (w) => {
              const i = Math.min(3, Math.floor(w / 10)), p = L[i].getPointAtLength(L[i].getTotalLength() * (w / 10 - i)), k = Math.round(w / 10);
              $(s, "#p").innerHTML = blut(p.x, p.y, w >= 10 && w < 30, 12); z.innerHTML = w % 10 > 2 && w % 10 < 8 && i % 2 ? (i === 1 ? "Beladen zurück zum Herz, aber <b>ohne viel Schwung</b>." : "Mit <b>wenig Sauerstoff</b> zurück zum Herz.") : TX[w % 10 > 2 && w % 10 < 8 ? i : k];
            });
            zeile(el, "Schematisch. Das Kästchen im Blut ist frischer Sauerstoff. Ganz ohne kommt das Blut in Wirklichkeit nie zurück.");
          },
        },
        {
          h: "Darum sind es zwei Pumpen in einer",
          t: ["Zwei Schübe, zwei Wege: Deshalb ist das Herz innen durch eine Wand geteilt. Die rechte Hälfte schiebt das Blut zur Lunge. Die linke schiebt es in den Körper. Beide drücken im selben Moment.",
            "Die Wand hat einen guten Grund. Ohne sie würden sich Blut mit viel und Blut mit wenig Sauerstoff vermischen. Dann käme bei den Kunden weniger an."],
          g(el) {
            const s = bild(el, 340, 236, "Herz mit zwei Hälften, darüber die Lunge, darunter der Körper", `<g transform="translate(170 126) scale(.92)"><clipPath id="herz-re"><rect x="-90" y="-90" width="88" height="180"/></clipPath><clipPath id="herz-li"><rect x="2" y="-90" width="88" height="180"/></clipPath><path d="${H}" class="fl rand"/><g clip-path="url(#herz-re)"><path id="r" d="${H}" class="rand"/><path d="${H}" transform="translate(-2 -3) scale(.74)" class="fp rand"/></g><g clip-path="url(#herz-li)"><path id="l" d="${H}" class="rand"/><path d="${H}" transform="translate(2 -3) scale(.74)" class="fp rand"/></g></g><path id="w0" class="lb sehrfett" d="M134 112V48Q134 32 150 32H170"/><path id="w1" class="la sehrfett" d="M192 150V196Q192 212 184 212H170"/><g id="z"></g>${lunge(170, 36, 0.8)}<rect x="128" y="196" width="84" height="34" rx="17" class="fp rand"/>${T(170, 218, "Körper", "mitte fett")}${T(216, 40, "Lunge", "fett")}<text id="t0" x="141" y="131" class="mitte klein fett">rechts</text><text id="t1" x="200" y="118" class="mitte klein fett">links</text>`);
            const z = zeile(el); let art = 0, t0 = 0;
            const fluss = () => { const w = $(s, `#w${art}`), l = w.getTotalLength(); $(s, "#z").innerHTML = [0, 1, 2].map((i) => { const p = w.getPointAtLength(l * ((i / 3 + t0 * 0.35) % 1)); return blut(p.x, p.y, art, 8); }).join(""); };
            wahl(el, ["Rechte Hälfte", "Linke Hälfte"], (i) => {
              art = i; setze($(s, "#r"), { class: `${i ? "fd" : "fa"} rand` }); setze($(s, "#l"), { class: `${i ? "fa" : "fd"} rand` });
              setze($(s, "#w0"), { opacity: i ? 0.25 : 1 }); setze($(s, "#w1"), { opacity: i ? 1 : 0.25 }); fluss();
              z.innerHTML = i ? "Die linke Hälfte schiebt Blut mit <b>viel Sauerstoff in den Körper</b>." : "Die rechte Hälfte schiebt Blut mit <b>wenig Sauerstoff zur Lunge</b>.";
            });
            lauf(el, (t) => { t0 = t; fluss(); });
            zeile(el, "Rechts und links ist vertauscht, weil dir die Person gegenübersteht. Gezeichnet ist nur der Weg vom Herz weg. In Wirklichkeit geht auch der linke oben hinaus.");
          },
        },
        {
          h: "Links ist der Muskel dicker",
          t: ["Die Lunge liegt gleich neben dem Herz. Für diesen kurzen Weg reicht der rechten Hälfte ein sanfter Schub. Die linke muss das Blut bis in den Kopf und in die Zehen bringen. Dafür muss sie viel fester drücken.",
            "Wer mehr arbeitet, braucht mehr Muskel. Das ist beim Herz wie beim Oberarm. Darum ist die Wand der linken Hälfte deutlich dicker als die der rechten."],
          g(el) {
            const s = bild(el, 340, 230, "Herzkammer im Querschnitt, daneben ein Mensch und wie weit das Blut kommt", `<g id="k"></g>${T(84, 208, "Herzhälfte, quer", "klein mitte")}${T(84, 223, "durchgeschnitten", "klein mitte")}${mensch(252)}${lunge(252, 80, 0.62)}<path class="ld fett" d="M262 88V124L266 168V208"/><path id="w" class="la fett"/><path d="${H}" transform="translate(262 88) scale(.13)" class="fa rand voll"/><g id="p"></g>`);
            const z = zeile(el), w = $(s, "#w"), ganz = "M262 88V124L266 168V208";
            regler(el, { name: "Wand der Herzhälfte", min: 1, max: 10, wert: 2, text: (v) => (v < 4 ? "dünn" : v < 8 ? "mittel" : "dick") }, (v) => {
              const d = 5 + v * 3.1, innen = 34; $(s, "#k").innerHTML = `<circle cx="84" cy="106" r="${innen + d}" class="fa rand"/><circle cx="84" cy="106" r="${innen}" class="fp rand"/>${[[72, 94], [96, 92], [84, 110], [66, 114], [102, 114], [84, 128]].map(([x, y]) => blut(x, y, v > 3, 6)).join("")}`; setze(w, { class: `${v < 4 ? "lb" : "la"} fett` });
              if (v < 4) { setze(w, { d: "M262 88Q250 92 238 80" }); $(s, "#p").innerHTML = blut(238, 80, 0, 7); z.innerHTML = "Ein sanfter Schub. Er reicht <b>bis zur Lunge</b>, wie bei der rechten Hälfte."; return; }
              setze(w, { d: ganz }); const l = w.getTotalLength(), p = w.getPointAtLength(l * ((v - 2) / 8)); setze(w, { d: p.y < 124 ? `M262 88V${p.y}` : p.y < 168 ? `M262 88V124L${p.x} ${p.y}` : `M262 88V124L266 168V${p.y}` });
              $(s, "#p").innerHTML = blut(p.x, p.y, 1, 7); z.innerHTML = v < 10 ? "Mehr Muskel, mehr Kraft. Aber für die <b>Zehen</b> reicht es noch nicht." : "Ein kräftiger Schub <b>bis in die Zehen</b>, wie bei der linken Hälfte.";
            });
            zeile(el, "Schematisch, die Dicke ist nicht maßstäblich. Ohne Kästchen hat das Blut wenig Sauerstoff.");
          },
        },
      ],
      merk: "Das Blut bringt Sauerstoff von der Lunge in den ganzen Körper. Die rechte Herzhälfte schiebt es zur Lunge, die linke in den Körper.",
      frage: { f: "Angenommen, nur die rechte Herzhälfte pumpt zu schwach. Wo kommt dann zuerst zu wenig Blut an?", a: ["In den Beinen, denn die sind weit weg", "In der Lunge, denn dorthin pumpt sie", "Im Kopf, denn der liegt am höchsten"], r: 1, w: "Die rechte Hälfte ist nur für den Weg zur Lunge da. Kopf und Beine beliefert die linke. Weil alles im Kreis läuft, würde man es später aber überall merken." },
    },
    {
      titel: "Was macht bumm, bumm?",
      schritte: [
        {
          h: "Drücken allein reicht nicht",
          t: ["In Teil 1 hat das Herz das Blut angeschoben, indem es sich zusammenzieht. Da fehlt noch etwas. Eine Pumpe hat nämlich zwei Öffnungen: Bei einer kommt das Blut herein, bei der anderen soll es hinaus.",
            "Denk an einen Gartenschlauch voll Wasser. Drückst du ihn in der Mitte zusammen, rinnt es auf beiden Seiten weg. Beim Herz wäre das schlecht: Ein Teil vom Blut würde dorthin zurücklaufen, wo es gerade herkommt."],
          g(el) {
            const s = bild(el, 340, 168, "Schlauch voll Blut wird in der Mitte zusammengedrückt", `<g class="zu"></g><path id="r" class="fa rand"/><path id="i" class="fp rand"/><g id="z"></g><g id="p"></g>${T(36, 158, "Eingang", "klein mitte")}${T(304, 158, "Ausgang", "klein mitte")}`);
            const z = zeile(el), P = []; for (let x = -5; x < 6; x++) for (let y = -1; y < 2; y++) if (Math.abs(x) + Math.abs(y) < 6) P.push([x * 16 + (y ? 8 : 0), y * 20]);
            regler(el, { name: "Drücken", min: 0, max: 100, wert: 0, text: (w) => (w < 5 ? "locker" : w < 90 ? "fester" : "ganz fest") }, (w) => {
              const q = w / 100, h = mix(42, 15, q), m = h + 13 + q * 3, o = (v) => `M-10 ${84 - 15}H44C74 ${84 - 15} 78 ${84 - v} 110 ${84 - v}H230C262 ${84 - v} 266 ${84 - 15} 296 ${84 - 15}H350`, u = (v) => `V99H296C266 99 262 ${84 + v} 230 ${84 + v}H110C78 ${84 + v} 74 99 44 99H-10Z`;
              setze($(s, "#r"), { d: `M66 84C74 66 84 ${84 - m} 110 ${84 - m}H230C256 ${84 - m} 266 66 274 84C266 102 256 ${84 + m} 230 ${84 + m}H110C84 ${84 + m} 74 102 66 84Z` }); setze($(s, "#i"), { d: o(h) + u(h) });
              $(s, "#z").innerHTML = P.map(([x, y]) => { const X = 170 + x * (1 + q * 1.5) + (x === 0 ? 0 : Math.sign(x) * q * 6), eng = Math.abs(X - 170) > 92 ? 7 : h - 9; return X < -8 || X > 348 ? "" : blut(X, 84 + Math.max(-eng, Math.min(eng, y * (1 - q * 0.55))), 1, 6); }).join("");
              $(s, "#p").innerHTML = w > 8 ? pfeil(54, 52, 54 - 10 - 26 * q, 52) + pfeil(286, 52, 286 + 10 + 26 * q, 52) : "";
              z.innerHTML = w < 9 ? "Die Mitte ist voll Blut. Drück sie zusammen." : "Das Blut läuft nach vorne, aber genauso <b>wieder zurück</b>.";
            });
            zeile(el, "So wäre ein Herz ohne Türen.");
          },
        },
        {
          h: "Die Lösung ist eine Tür",
          t: ["Denk an eine Zimmertür. Von der einen Seite drückst du dagegen, und sie geht auf. Von der anderen Seite drückst du sie nur fester in den Rahmen.",
            "Solche Türen hat auch das Herz, aus einer dünnen, zähen Haut. Sie heißen <b>Herzklappen</b>. Niemand muss sie bedienen, das macht das Blut selbst: Schiebt es nach vorne, gehen sie auf. Will es zurück, drückt es sie zu."],
          g(el) {
            const s = bild(el, 340, 168, "Ader mit einer Klappe, die nur nach rechts aufgeht", `<g class="zu"></g><rect x="-10" y="46" width="360" height="84" class="fp rand"/><g id="z"></g><rect x="160" y="114" width="12" height="16" class="fl"/><path id="t" class="lt" style="stroke-width:8"/><circle cx="174" cy="50" r="6" class="fl"/><g id="p"></g>`);
            const z = zeile(el); let v = 5, weg = 0, alt = 0;
            const mal = () => {
              const auf = v > 0; $(s, "#z").innerHTML = Array.from({ length: 16 }, (_, i) => { const reihe = i % 2; let x; if (auf) x = ((((i * 24 + weg) % 384) + 384) % 384) - 20; else { const r = i < 8 ? 0 : 1, k = Math.floor((i % 8) / 2); x = r ? 192 + k * (v < 0 ? 17 : 34) + reihe * 4 : 12 + k * 36 + reihe * 14; } const offen = auf ? 20 + Math.abs(x - 190) * 0.05 : 0; return blut(x, auf ? 96 + reihe * 20 + (Math.abs(x - 200) > 70 ? -18 * (1 - reihe) : 0) : 70 + reihe * 34, 1, 7); }).join("");
            };
            lauf(el, (t) => { const d = t - alt; alt = t; if (v > 0) { weg += d * v * 16; mal(); } });
            regler(el, { name: "Das Blut drückt", min: -5, max: 5, wert: 5, text: (w) => (w > 0 ? "nach vorne" : w < 0 ? "zurück" : "gar nicht") }, (w) => {
              v = w; const a = ((w > 0 ? 30 + w * 9 : 2) * Math.PI) / 180; setze($(s, "#t"), { d: `M174 50L${(174 + 66 * Math.sin(a)).toFixed(1)} ${(50 + 66 * Math.cos(a)).toFixed(1)}` });
              $(s, "#p").innerHTML = w ? (w > 0 ? pfeil(120, 24, 150 + w * 14, 24, "lt fett", 12) : pfeil(220, 24, 190 + w * 14, 24, "lt fett", 12)) : ""; mal();
              z.innerHTML = w > 0 ? "Die Tür schwingt <b>auf</b>, das Blut läuft durch." : w < 0 ? "Das Blut drückt die Tür gegen den Anschlag. Sie ist <b>zu</b>." : "Niemand drückt, die Tür hängt <b>zu</b>.";
            });
            zeile(el, "Vereinfacht. Echte Klappen bestehen aus zwei oder drei Segeln, die in der Mitte zusammenstoßen.");
          },
        },
        {
          h: "Ein Warteraum, eine Pumpe, zwei Türen",
          t: ["Jede Herzhälfte hat zwei Räume. Oben liegt der <b>Vorhof</b>, das ist der Warteraum. Unten liegt die <b>Kammer</b>, sie drückt das Blut hinaus. Die erste Tür ist zwischen den beiden, die zweite am Ausgang.",
            "Wozu ein Warteraum? Es kommt ständig Blut nach. Während die Kammer drückt, kann sie aber keines aufnehmen. Also sammelt es sich so lange im Vorhof."],
          g(el) {
            const TX = ["<b>Vorhof:</b> Hier wartet das Blut, bis die Kammer wieder Platz hat.", "<b>Erste Tür:</b> Sie lässt Blut in die Kammer, aber nicht zurück in den Vorhof.", "<b>Kammer:</b> Sie hat den dicken Muskel und macht die Schwerarbeit.", "<b>Zweite Tür:</b> Sie lässt Blut in den Ausgang, aber nicht zurück in die Kammer."];
            const Q = [[108, 46], [109, 94], [146, 150], [220, 84]];
            const s = bild(el, 340, 218, "Eine Herzhälfte im Schnitt mit Vorhof, Kammer und zwei Türen", `<g class="zu"></g>${schnitt}${T(302, 24, "Ausgang", "klein mitte")}${[[40, 12, 136, 60], [70, 74, 78, 36], [44, 114, 204, 92], [190, 62, 60, 48]].map(([x, y, b, h], i) => `<g class="o"><rect x="${x}" y="${y}" width="${b}" height="${h}" fill="none" pointer-events="all"/><circle cx="${Q[i][0]}" cy="${Q[i][1]}" r="14" class="fp rand k"/><text x="${Q[i][0]}" y="${Q[i][1] + 5}" class="mitte fett">${i + 1}</text></g>`).join("")}`);
            const z = zeile(el); stell(s, 0, 0, 0);
            const nimm = (i) => { $$(s, ".k").forEach((c, j) => setze(c, { class: `${i === j ? "fc" : "fp"} rand k` })); $$(s, ".o text").forEach((c, j) => setze(c, { class: `mitte fett${i === j ? " aufc" : ""}` })); setze($(s, "#vh"), { class: `${i === 0 ? "fd" : "fp"} rand` }); setze($(s, "#ka"), { class: `${i === 2 ? "fd" : "fp"} rand` }); ["#t1", "#t2"].forEach((t, j) => setze($(s, t), { class: i === j * 2 + 1 ? "lc" : "lt" })); z.innerHTML = TX[i]; };
            tippbar(s, ".o", nimm); nimm(0);
            zeile(el, "Tipp die Nummern an. Schematisch, gezeichnet ist nur eine Herzhälfte.");
          },
        },
        {
          h: "Eine Tür geht auf, die andere zu",
          t: ["Ist die Kammer locker, hat sie innen Platz. Das Blut aus dem Vorhof drückt die erste Tür auf und läuft hinein. Die zweite Tür ist zu, sonst käme Blut aus dem Ausgang zurück.",
            "Dann zieht sich die Kammer zusammen. Das Blut drückt jetzt von innen auf beide Türen. Die erste drückt es zu, die zweite auf. Damit bleibt nur ein Weg übrig: hinaus."],
          g(el) {
            let art = 0, t0 = 0;
            const s = bild(el, 340, 218, "Herzhälfte beim Füllen und beim Drücken", `<g class="zu"></g>${schnitt}${T(302, 24, "Ausgang", "klein mitte")}<g id="p"></g>`);
            const z = zeile(el);
            const fluss = () => { $(s, "#z").innerHTML = art ? [0, 1, 2, 3, 4, 5, 6].map((i) => blut(...raus(i, (i / 7 + t0 * 0.4) % 1, 1), 1, 7)).join("") + VH.slice(0, 5).map(([x, y]) => blut(x, y, 1, 7)).join("") : [0, 1, 2, 3, 4, 5, 6].map((i) => blut(...fuell(i, (i / 7 + t0 * 0.3) % 1), 1, 7)).join(""); };
            wahl(el, ["Locker", "Drücken"], (i) => {
              art = i; stell(s, i, i ? 0 : 1, i ? 1 : 0); $(s, "#p").innerHTML = i ? pfeil(14, 150, 38, 144, "lc fett", 12) + pfeil(148, 216, 148, 194, "lc fett", 12) + pfeil(280, 150, 246, 144, "lc fett", 12) : ""; fluss();
              z.innerHTML = i ? "Erste Tür <b>zu</b>, zweite Tür <b>offen</b>. Das Blut muss hinaus." : "Erste Tür <b>offen</b>, zweite Tür <b>zu</b>. Die Kammer wird voll.";
            });
            lauf(el, (t) => { t0 = t; fluss(); });
            zeile(el, "Schematisch. In beiden Herzhälften passiert das gleichzeitig.");
          },
        },
        {
          h: "Bumm, bumm: zwei Türen fallen zu",
          t: ["Geht eine Zimmertür auf, hörst du kaum etwas. Fällt sie zu, rumst es. Beim Herz ist es ähnlich. Das erste Bumm kommt, wenn die Kammer zu drücken beginnt und die erste Tür zufällt.",
            "Das zweite kommt, wenn sie wieder locker lässt und die zweite Tür zufällt. Dann ist kurz Pause. Insgesamt hat das Herz vier Klappen. Weil beide Hälften fast gleichzeitig arbeiten, hörst du trotzdem nur zwei Töne."],
          g(el) {
            const s = bild(el, 340, 218, "Herzhälfte während eines Herzschlags", `<g class="zu"></g>${schnitt}<g id="b"></g>`);
            const z = zeile(el), glatt = (x) => { x = grenze(x, 0, 1); return x * x * (3 - 2 * x); };
            const mal = (w) => {
              // 0 bis 12 locker, ab 12 drückt die Kammer und Tür 1 fällt zu, ab 41 lässt sie locker und bei 45 fällt Tür 2 zu, danach füllt sich die Kammer neu
              const q = w < 12 ? 0 : w < 41 ? glatt((w - 12) / 26) : 1 - glatt((w - 41) / 23), a = w < 12 ? 1 : w < 52 ? 1 - glatt((w - 11) / 3) : glatt((w - 52) / 6), b = w < 15 ? 0 : w < 20 ? glatt((w - 15) / 5) : w < 41 ? 1 : 1 - glatt((w - 41) / 4);
              stell(s, q, a, b);
              $(s, "#z").innerHTML = [0, 1, 2, 3, 4, 5, 6].map((i) => { const u = grenze((w - 17 - i * 2) / 12, 0, 1), f = grenze((w - 54 - i * 4) / 18, 0, 1), k = [2, 3, 4, 1, 6, 5, 0].indexOf(i), rein = grenze((w - 14 - i * 4) / 12, 0, 1); let o = ""; const ur = grenze((w - 17 - k * 2) / 12, 0, 1); if (ur < 1) o += blut(...raus(i, ur, q), 1, 7); if (rein > 0) o += f > 0 ? blut(...fuell(i, f, q), 1, 7) : blut(mix(-12, VH[i][0], rein), mix(42, VH[i][1], rein), 1, 7); return o; }).join("");
              const e1 = w >= 12 && w < 20, e2 = w >= 45 && w < 54;
              $(s, "#b").innerHTML = e1 || e2 ? `<g transform="translate(296 142)"><path class="fc rand" d="M0 -38L10 -22L28 -28L24 -10L42 0L24 10L28 28L10 22L0 38L-10 22L-28 28L-24 10L-42 0L-24 -10L-28 -28L-10 -22Z"/><text y="5" class="mitte fett aufc">bumm</text></g><path class="lc fett" d="${e1 ? "M70 104L60 112M148 104L158 112M109 110V122" : "M192 84H184M248 84H258M220 72V60"}"/>` : "";
              z.innerHTML = w < 12 ? "Die Kammer ist voll." : e1 ? "Die Kammer drückt, die <b>erste Tür</b> fällt zu: bumm." : w < 41 ? "Das Blut läuft durch die zweite Tür hinaus." : w < 45 ? "Die Kammer lässt locker. Das Blut will <b>zurück</b>." : e2 ? "Die Kammer lässt locker, die <b>zweite Tür</b> fällt zu: bumm." : "Pause. Die Kammer füllt sich wieder.";
            };
            let spiel = -1, t0 = 0;
            const r = regler(el, { name: "Ein Herzschlag", min: 0, max: 100, wert: 14, text: (w) => (w >= 12 && w < 41 ? "Kammer drückt" : "Kammer locker") }, (w) => { mal(w); });
            $(el, "input").addEventListener("pointerdown", () => { spiel = -1; });
            const S = 1.1;
            lauf(el, (t) => { t0 = t; if (spiel < 0) return; const d = (t - spiel) / S; if (d >= 3) { spiel = -1; r.setzen(0); } else r.setzen((d % 1) * 100); });
            let ton;
            knopf(el, "Drei Schläge anhören", () => {
              try {
                ton ??= new (window.AudioContext || window.webkitAudioContext)(); ton.resume()?.catch?.(() => {});
                const los = ton.currentTime + 0.03;
                for (let i = 0; i < 3; i++) [[0.12, 75, 0.16, 0.9], [0.45, 105, 0.11, 0.7]].forEach(([p, hz, dauer, laut]) => { const o = ton.createOscillator(), g = ton.createGain(), a = los + (i + p) * S; o.type = "triangle"; o.frequency.setValueAtTime(hz * 1.5, a); o.frequency.exponentialRampToValueAtTime(hz, a + dauer); g.gain.setValueAtTime(0.0001, a); g.gain.exponentialRampToValueAtTime(laut, a + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, a + dauer); o.connect(g).connect(ton.destination); o.start(a); o.stop(a + dauer + 0.02); });
              } catch { /* ohne Ton geht es auch */ }
              if (!ruhig()) spiel = t0;
            });
            zeile(el, "Der Ton ist künstlich nachgemacht. Beim ersten Bumm schwingen in Wirklichkeit auch Muskel und Blut mit.");
          },
        },
      ],
      merk: "Herzklappen sind Türen, die nur in eine Richtung aufgehen. Drückt die Kammer, fällt die erste zu. Lässt sie locker, fällt die zweite zu. Das hörst du als bumm, bumm.",
      frage: { f: "Eine Herzklappe schließt nicht mehr ganz dicht. Was passiert bei jedem Schlag?", a: ["Ein Teil vom Blut rinnt zurück", "Das ganze Blut läuft rückwärts", "Es kommt kein Blut mehr hinaus"], r: 0, w: "Die Tür hält nicht mehr dicht, also schlüpft etwas Blut in die falsche Richtung. Der größere Teil läuft meist trotzdem nach vorne. Rinnt viel zurück, muss das Herz mehr arbeiten." },
    },
    {
      titel: "Wer gibt den Takt?",
      schritte: [
        {
          h: "Deinem Herz kannst du nichts befehlen",
          t: ["Heb einen Arm. Das geht, weil dein Gehirn über Nerven einen Befehl an die Muskeln schickt. Und jetzt halt dein Herz kurz an. Das geht nicht.",
            "Es wartet nämlich gar nicht auf einen Befehl. Stell dir ein Ruderboot vor, in dem jemand mit einer Trommel sitzt. Jeder Trommelschlag heißt: jetzt ziehen. So einen Trommler hat das Herz fix eingebaut. Darum schlägt es auch, wenn du schläfst."],
          g(el) {
            const s = bild(el, 340, 226, "Mensch mit Herz, ein Arm hebt sich auf Befehl", `<g id="m"></g><g id="n"></g><g id="h"><path d="${H}" transform="scale(.2)" class="fa rand"/></g><g id="x"></g>`);
            const z = zeile(el); let arm = 0, ziel = 0, alt = 0;
            const mal = () => { const a = mix(0.35, 2.75, arm), e = [170 - 22 - 42 * Math.sin(a), 66 + 42 * Math.cos(a)], b = mix(0.1, 3.0, arm), h = [e[0] - 32 * Math.sin(b), e[1] + 32 * Math.cos(b)]; $(s, "#m").innerHTML = mensch(170, `M-22 66L${(e[0] - 170).toFixed(1)} ${e[1].toFixed(1)}L${(h[0] - 170).toFixed(1)} ${h[1].toFixed(1)}`); };
            lauf(el, (t) => { const d = t - alt; alt = t; if (Math.abs(ziel - arm) > 0.005) { arm += Math.sign(ziel - arm) * Math.min(d * 2.4, Math.abs(ziel - arm)); mal(); } const p = (t * 1.15) % 1, k = p < 0.3 ? 1 - 0.16 * Math.sin((p / 0.3) * Math.PI) : 1; setze($(s, "#h"), { transform: `translate(178 82) scale(${k.toFixed(3)})` }); });
            wahl(el, ["Nichts", "Arm rauf", "Herz halt"], (i) => {
              ziel = i === 1 ? 1 : 0; if (ruhig()) arm = ziel; mal();
              $(s, "#n").innerHTML = i === 0 ? "" : `<path class="lc fett" d="${i === 1 ? "M170 26Q164 52 150 62" : "M170 26V52"}"/><circle cx="170" cy="22" r="6" class="fc rand voll"/><path class="fp rand" d="M212 6H328Q336 6 336 14V40Q336 48 328 48H222L196 34L212 30V14Q212 6 212 6Z"/>${T(274, 32, i === 1 ? "Arm, rauf" : "Herz, stopp", "mitte fett")}`;
              $(s, "#x").innerHTML = i === 2 ? `<path class="lt fett" d="M162 54L178 66M178 54L162 66"/>` : "";
              z.innerHTML = ["Kein Befehl: Der Arm hängt, das <b>Herz schlägt</b>.", "Der Arm gehorcht, das <b>Herz schlägt einfach weiter</b>.", "Der Befehl kommt nicht an. Das <b>Herz schlägt weiter</b>."][i];
            });
          },
        },
        {
          h: "Der Trommler ist ein kleiner Fleck",
          t: ["Der Trommler sitzt im rechten Vorhof, also in einem der beiden Warteräume aus Teil 2. Er ist nur etwa so groß wie ein Olivenkern und heißt <b>Sinusknoten</b>.",
            "Seine Zellen laden sich von selbst elektrisch auf. Sind sie voll, geben sie einen winzigen Stromstoß ab, und es beginnt von vorne. Jeder Stromstoß ist ein Trommelschlag: Der Herzmuskel zieht sich zusammen. In Ruhe passiert das etwa 60- bis 80-mal pro Minute."],
          g(el) {
            const s = bild(el, 340, 208, "Herz mit Sinusknoten, daneben eine Anzeige für die Ladung", `<g id="h"><path d="${H}" class="fa rand"/></g><path id="b" class="lc fett"/><circle cx="82" cy="64" r="13" class="fp rand"/><circle id="k" cx="82" cy="64" class="fc"/><circle cx="82" cy="64" r="13" fill="none" class="rand"/><path class="lt" d="M82 50V16"/>${T(82, 12, "Sinusknoten", "klein mitte fett")}<rect x="270" y="30" width="38" height="140" rx="8" class="fp rand"/><rect x="280" y="22" width="18" height="8" class="fl"/><rect id="l" x="274" width="30" rx="4" class="fc"/>${T(289, 192, "Ladung", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 24, wert: 6, text: (w) => `${Math.floor((w + 1) / 12)} ${Math.floor((w + 1) / 12) === 1 ? "Schlag" : "Schläge"}` }, (w) => {
              // 0 bis 10 lädt es auf, bei 11 kommt der Stromstoß, bei 12 beginnt es neu
              const p = w % 12, stoss = p === 11, l = stoss ? 0.06 : p / 10, h = 132 * l;
              setze($(s, "#l"), { y: 166 - h, height: Math.max(0.1, h) }); setze($(s, "#k"), { r: Math.max(0.1, 12 * Math.sqrt(l)).toFixed(1) });
              setze($(s, "#h"), { transform: `translate(128 114) scale(${stoss ? 0.9 : 1.04})` }); setze($(s, "#b"), { d: stoss ? "M102 72L116 80L112 90L130 98M90 84L96 98L88 106L100 122M66 76L60 88" : "M0 0", opacity: stoss ? 1 : 0 });
              z.innerHTML = stoss ? "<b>Stromstoß.</b> Das Herz zieht sich zusammen." : p === 10 ? "<b>Voll.</b> Gleich kommt der Stromstoß." : p === 0 ? "Leer. Das Aufladen beginnt." : "Der Sinusknoten <b>lädt sich auf</b>. Schieb weiter.";
            });
            zeile(el, "Schematisch und stark verlangsamt. Der rechte Vorhof ist im Bild links, weil dir die Person gegenübersteht.");
          },
        },
        {
          h: "Erst oben, dann unten",
          t: ["Der Stromstoß läuft durch den Herzmuskel, von Zelle zu Zelle. Wo er ankommt, zieht sich der Muskel zusammen. Zuerst passiert das oben in den Vorhöfen. Sie drücken noch einen letzten Rest Blut in die Kammern.",
            "Dann wird der Strom kurz gebremst. Erst danach erreicht er die Kammern, und die drücken kräftig zu. Die kleine Verzögerung ist wichtig: Ohne sie würden die Kammern schon drücken, bevor sie ganz voll sind."],
          g(el) {
            const RA = ["M-6 -20V-46C-12 -60 -22 -66 -34 -66C-54 -66 -72 -50 -72 -26C-72 -22 -72 -21 -71 -20Z", "M6 -20V-46C12 -60 22 -66 34 -66C54 -66 72 -50 72 -26C72 -22 72 -21 71 -20Z"], RK = ["M-6 -6V62C-46 34 -64 14 -69 -6Z", "M6 -6V62C46 34 64 14 69 -6Z"];
            const s = bild(el, 340, 216, "Herz mit vier Räumen, der Strom breitet sich aus", `<clipPath id="herz-oben">${RA.map((d) => `<path d="${d}"/>`).join("")}</clipPath><clipPath id="herz-unten">${RK.map((d) => `<path d="${d}"/>`).join("")}</clipPath><g transform="translate(150 104) scale(1.32)"><path d="${H}" class="fa rand"/>${[...RA, ...RK].map((d) => `<path d="${d}" class="fp"/>`).join("")}<g clip-path="url(#herz-oben)"><circle id="o" cx="-50" cy="-48" class="fc"/></g><g clip-path="url(#herz-unten)"><circle id="u" cx="0" cy="62" class="fc"/></g>${[...RA, ...RK].map((d) => `<path d="${d}" fill="none" class="rand"/>`).join("")}<path id="v" class="lc fett"/><circle cx="-50" cy="-48" r="6" class="fc rand"/></g>${T(268, 66, "Vorhöfe", "fett")}${T(268, 134, "Kammern", "fett")}`);
            const z = zeile(el);
            regler(el, { name: "Der Strom", min: 0, max: 30, wert: 4, text: (w) => (w === 0 ? "startet" : w < 11 ? "läuft oben" : w < 17 ? "wird gebremst" : w < 29 ? "läuft unten" : "ist durch") }, (w) => {
              setze($(s, "#o"), { r: grenze(w / 10, 0, 1) * 132 }); setze($(s, "#u"), { r: grenze((w - 19) / 10, 0, 1) * 98 }); setze($(s, "#v"), { d: w > 16 ? `M0 -13V${mix(-13, 56, grenze((w - 16) / 3, 0, 1)).toFixed(1)}` : "M0 0" });
              z.innerHTML = w === 0 ? "Der Sinusknoten gibt den <b>Stromstoß</b> ab." : w < 11 ? "Zuerst ziehen sich die <b>Vorhöfe</b> zusammen." : w < 17 ? "<b>Kurze Verzögerung.</b> Die Kammern werden noch fertig gefüllt." : w < 20 ? "Jetzt läuft der Strom in der Mittelwand <b>schnell nach unten</b>." : "Von unten her ziehen sich die <b>Kammern</b> zusammen.";
            });
            zeile(el, "Vereinfacht. Wo der Raum ausgefüllt ist, ist der Strom schon da. In Wirklichkeit läuft er durch die Muskelwand, nicht durch das Blut.");
          },
        },
        {
          h: "Beim Laufen wird schneller getrommelt",
          t: ["Läufst du einem Bus nach, brauchen deine Beine mehr Sauerstoff, also mehr Lieferungen. Das Gehirn treibt den Trommler dann über Nerven an. Dazu kommt <b>Adrenalin</b>, ein Botenstoff im Blut. Das Herz schlägt schneller und kräftiger.",
            "Getrommelt wird aber weiter im Herz. Bei großer Anstrengung pumpt es bis zu fünfmal so viel Blut wie in Ruhe. Adrenalin kommt auch, wenn du erschrickst. Darum klopft es dann so, obwohl du still sitzt."],
          g(el) {
            const B = [55, 70, 150], F = [
              `<path class="lt dick" d="M10 176H166V150M10 176V122"/><rect x="14" y="146" width="148" height="18" rx="8" class="fd rand"/><path class="lt" style="stroke-width:16" d="M56 136L96 138L146 138"/><circle cx="32" cy="130" r="13" class="fl"/>`,
              `<path class="lt dick" d="M52 176V84M52 134H112V176"/><path class="lt" style="stroke-width:16" d="M74 78L76 124L112 124L114 168"/><path class="lt" style="stroke-width:10" d="M76 84L92 106L110 104"/><circle cx="76" cy="52" r="14" class="fl"/>`,
              `<path class="ld fett" d="M4 84H26M0 112H22M8 140H28"/><path class="lt" style="stroke-width:16" d="M104 72L88 118"/><path class="lt" style="stroke-width:14" d="M88 118L118 130L110 166M88 118L72 144L40 148"/><path class="lt" style="stroke-width:10" d="M104 76L124 94L142 82M100 76L76 84L66 104"/><circle cx="114" cy="46" r="14" class="fl"/>`];
            const s = bild(el, 340, 196, "Person beim Schlafen, Sitzen oder Laufen, daneben das schlagende Herz", `<g id="f"></g><path class="lt dick" d="M4 178H168"/><g id="h"><path d="${H}" class="fa rand"/><text id="t" y="4" class="gross mitte aufa"></text></g>${T(252, 190, "Schläge pro Minute", "klein mitte")}`);
            const z = zeile(el); let b = 70, ph = 0, alt = 0;
            lauf(el, (t) => { ph += ((t - alt) * b) / 60; alt = t; const p = ph % 1, d = b > 100 ? 0.55 : 0.32; setze($(s, "#h"), { transform: `translate(252 92) scale(${(1 - (p < d ? 0.13 * Math.sin((p / d) * Math.PI) : 0)).toFixed(3)})` }); });
            wahl(el, ["Schlafen", "Sitzen", "Laufen"], (i) => { b = B[i]; $(s, "#f").innerHTML = F[i]; $(s, "#t").textContent = b; z.innerHTML = ["Wenig zu liefern, <b>ruhiger Takt</b>.", "Normaler Betrieb. So schlägt es auch ungefähr <b>jetzt gerade</b>.", "Die Beine brauchen Nachschub: <b>schneller Takt</b>."][i]; }, 1);
            zeile(el, "Beispielwerte. Der Puls ist bei jedem Menschen anders.");
          },
        },
        {
          h: "Den Takt kannst du fühlen",
          t: ["Jeder Herzschlag schickt einen Stoß durch die Adern, bis in die Arme. Am Handgelenk liegt eine Ader knapp unter der Haut. Dort spürst du den Stoß als kleines Klopfen, den <b>Puls</b>.",
            "Leg zwei Finger innen aufs Handgelenk, auf die Seite vom Daumen. Spürst du es? Dann tipp im selben Takt auf das Bild. Jeder Tipp ist ein Trommelschlag vom Sinusknoten."],
          g(el) {
            let zeiten = [], seit = -9, jetzt = 0;
            const s = bild(el, 340, 200, "Unterarm mit Handfläche nach oben, zwei Finger am Handgelenk. Antippen im Takt vom Puls", `<g class="zu"></g><g id="h" class="tipp" role="button" tabindex="0" aria-label="Im Takt vom Puls tippen"><rect width="340" height="200" fill="transparent"/><path class="fd rand" d="M-4 92H150C166 92 172 84 184 74L204 54Q214 46 222 54Q228 62 220 72L208 92H232L312 88Q324 89 324 98T312 108H266L328 110Q338 112 338 121T328 131H266L322 134Q332 136 331 145T320 153L262 152L300 158Q308 161 306 168T296 174L232 172C206 172 186 164 166 160H-4Z"/><path id="a" class="la sehrfett" d="M-4 110H150"/><path class="lt" d="M158 100Q154 126 160 152"/><circle id="w" cx="134" cy="110" class="lc fett"/><path class="fp rand" d="M108 -10V92Q108 104 119 104T130 92V-10ZM134 -10V98Q134 110 145 110T156 98V-10Z"/><path class="lt" d="M112 88Q119 82 126 88M138 94Q145 88 152 94"/></g><text id="t" x="250" y="48" class="riesig mitte">?</text>`);
            const z = zeile(el, "Tipp mindestens fünfmal im Takt.");
            lauf(el, (t) => { jetzt = t; const d = (t - seit) * 2.2; setze($(s, "#w"), { r: d < 1 ? 14 + d * 34 : 14, opacity: d < 1 ? (1 - d).toFixed(2) : 0 }); });
            const los = () => {
              const j = performance.now(); seit = jetzt;
              if (zeiten.length && j - zeiten[zeiten.length - 1] > 2500) zeiten = [];
              zeiten.push(j); zeiten = zeiten.slice(-10);
              if (zeiten.length < 5) { $(s, "#t").textContent = zeiten.length; z.textContent = `Noch ${5 - zeiten.length}-mal.`; return; }
              const b = Math.round((60000 * (zeiten.length - 1)) / (j - zeiten[0])); $(s, "#t").textContent = b;
              z.innerHTML = b > 220 ? "Das war schneller, als ein Herz normal schlägt. Tipp langsamer." : `Etwa <b>${b} Schläge pro Minute</b>. In diesem Tempo wären das rund ${zahl(Math.round((b * 1440) / 1000) * 1000)} am Tag.`;
            };
            $(s, "#h").addEventListener("pointerdown", los);
            $(s, "#h").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); los(); } });
            zeile(el, "Nur zum Ausprobieren, das ist kein Messgerät.");
          },
        },
      ],
      paare: [["Rechte Herzhälfte", "Schiebt das Blut zur Lunge"], ["Linke Herzhälfte", "Schiebt das Blut in den ganzen Körper"], ["Herzklappe", "Tür, die nur in eine Richtung aufgeht"], ["Sinusknoten", "Gibt mit kleinen Stromstößen den Takt vor"]],
      merk: "Den Takt macht das Herz selbst: Der Sinusknoten lädt sich auf und gibt Stromstöße ab. Nerven und Adrenalin treiben ihn nur an, wenn du mehr Blut brauchst.",
      frage: { f: "Nach einer Herztransplantation sind die Nerven zum Gehirn durchtrennt. Warum schlägt das neue Herz trotzdem?", a: ["Weil das Gehirn den Takt über das Blut schickt", "Weil die Lunge beim Atmen den Takt vorgibt", "Weil der Sinusknoten im Herz selbst sitzt"], r: 2, w: "Der Trommler ist im Herz eingebaut und zieht mit um. Nur das Antreiben über die Nerven fehlt, darum steigt der Takt beim Laufen langsamer." },
    },
  ],
  quellen: [
    ["Gesundheitsportal Österreich: Das Herz", "https://www.gesundheit.gv.at/krankheiten/herz-kreislauf/info.html"],
    ["Planet Wissen: Anatomie des Herzens", "https://www.planet-wissen.de/natur/anatomie_des_menschen/herz/index.html"],
    ["DocCheck Flexikon: Herzton", "https://flexikon.doccheck.com/de/Herzton"],
    ["MSD Manual: Herz", "https://www.msdmanuals.com/de/heim/kurzinformationen-herz-und-gef%C3%A4%C3%9Fkrankheiten/herz-und-blutgef%C3%A4%C3%9Fe/herz"],
  ],
};
