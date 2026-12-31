import { $, $$, bild, zeile, regler, knopf, lauf, setze, tippbar, wuerfel, zahl, T } from "../grafik.js";

// Ein kurzer, leiser Sinuston. Der Tonerzeuger entsteht erst beim ersten Antippen.
let klang, letzter;
function ton(hz, staerke) {
  const Klang = window.AudioContext || window.webkitAudioContext;
  if (!Klang) return false;
  try {
    klang ??= new Klang(); klang.resume?.()?.catch?.(() => {});
    try { letzter?.stop(); } catch { /* war schon aus */ }
    const o = klang.createOscillator(), g = klang.createGain(), t = klang.currentTime + 0.03, laut = 0.01 + staerke * 0.006;
    o.type = "sine"; o.frequency.value = hz;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + 0.06); g.gain.setValueAtTime(laut, t + 0.95); g.gain.linearRampToValueAtTime(0, t + 1.15);
    o.connect(g); g.connect(klang.destination); o.start(t); o.stop(t + 1.2); letzter = o;
    return true;
  } catch { return false; }
}

// Aufgerollte Schnecke: a von 0 (Eingang, außen) bis 1 (Spitze, innen).
const ROLLE = (a, d) => { const w = 0.55 + a * 2.6 * 2 * Math.PI, r = 98 * (1 - a) ** 0.86 + 12, b = (29 - 14 * a) * d; return [170 + (r + b) * Math.cos(w), 112 - (r + b) * 0.94 * Math.sin(w)]; };
const punkt = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;

export const karte = {
  id: "ohr", kat: "koerper", titel: "Wie hört das Ohr?", kurz: "Das Ohr",
  deckel: `<path class="fc rand" d="M52 92C40 40 74 14 108 16C146 18 168 50 162 92C158 122 136 130 126 154C116 180 92 190 74 176C58 162 66 146 64 130C62 116 55 108 52 92Z"/><path class="lt sehrfett" d="M78 84C74 56 92 42 110 44C130 46 138 66 134 86C130 104 114 108 108 126C104 140 96 148 88 142"/><path class="lt sehrfett" d="M84 104C98 98 104 88 100 76"/><path class="la sehrfett" d="M34 66C26 84 26 104 32 122M14 52C2 80 2 110 12 138"/>`,
};

export default {
  einstieg: "Ein Geräusch ist nichts als zitternde Luft. Dein Ohr macht daraus Stimmen, Musik und Vogelgezwitscher. Dafür braucht es eine dünne Haut, drei winzige Knochen und eine Schnecke.",
  schaetz: { f: "Wie oft pro Sekunde schwingt die Luft beim höchsten Ton, den ein junges, gesundes Ohr noch hört?", min: 0, max: 40000, schritt: 500, r: 20000, e: "Mal", w: "Rund 20.000-mal pro Sekunde. Mit dem Alter gehen die höchsten Töne nach und nach verloren." },
  schritte: [
    {
      h: "Schall ist zitternde Luft",
      t: ["Ein Lautsprecher schiebt die Luft vor sich hin und her. Einmal wird sie zusammengedrückt, dann wieder auseinandergezogen, und dieses Muster läuft als Welle weiter bis zu dir.",
        "Je öfter die Luft pro Sekunde schwingt, desto höher ist der Ton. Das misst man in Hertz. Je kräftiger sie schwingt, desto lauter ist er. Stell dir einen Ton ein und hör ihn dir an."],
      g(el) {
        let hz = 440, st = 5, an = -9, jetzt = 0;
        const r = wuerfel(23), N = 34, X = (i) => 62 + i * 8.1;
        const s = bild(el, 340, 184, "Lautsprecher drückt Luftteilchen zusammen und auseinander, darunter die passende Welle", `<g class="zu"></g>
          <rect x="6" y="16" width="30" height="88" rx="4" class="fl"/><g id="m"><path class="fa rand" d="M22 42L46 26V94L22 78Z"/></g>
          <g class="voll">${Array.from({ length: N }, () => `<g class="sp">${[0, 1, 2, 3, 4, 5, 6].map((j) => `<circle cx="${(r() * 5 - 2.5).toFixed(1)}" cy="${(21 + j * 13 + r() * 6 - 3).toFixed(1)}" r="2.6" class="fb"/>`).join("")}</g>`).join("")}</g>
          <path class="ld punktiert" d="M62 148H332"/><path id="w" class="la dick"/>${T(6, 144, "Druck", "klein")}${T(6, 159, "der Luft", "klein")}`);
        const sp = $$(s, ".sp"), z = zeile(el);
        lauf(el, (t) => {
          jetzt = t; const k = (2 * Math.PI * hz) / 40000, ph = t * 5, a = (0.12 + st * 0.075) / k;
          sp.forEach((g, i) => setze(g, { transform: `translate(${(X(i) + a * Math.sin(k * X(i) - ph)).toFixed(1)} 0)` }));
          setze($(s, "#m"), { transform: `translate(${(-st * 0.5 * Math.sin(ph - k * 40)).toFixed(1)} 0)` });
          let d = ""; for (let x = 62; x <= 332; x += 3) d += `${d ? "L" : "M"}${x} ${(148 + st * 2.9 * Math.cos(k * x - ph)).toFixed(1)}`;
          setze($(s, "#w"), { d, class: t - an < 1.2 ? "la fett" : "la dick" });
        });
        const sag = () => { z.innerHTML = `Die Luft schwingt <b>${hz}-mal pro Sekunde</b>, ${st < 4 ? "aber nur schwach" : st < 8 ? "mittelstark" : "und das kräftig"}.`; };
        knopf(el, "Ton anhören", () => { an = jetzt; if (ton(hz, st)) sag(); else z.innerHTML = "Dein Browser kann hier keinen Ton abspielen. Das Bild zeigt ihn trotzdem."; });
        regler(el, { name: "Tonhöhe", min: 200, max: 1000, schritt: 20, wert: 440, text: (w) => `${w} Hertz` }, (w) => { hz = w; sag(); });
        regler(el, { name: "Lautstärke", min: 1, max: 10, wert: 5, text: (w) => (w < 4 ? "leise" : w < 8 ? "mittel" : "lauter") }, (w) => { st = w; sag(); });
        zeile(el, "Im Bild stark verlangsamt. Nichts zu hören? Dann ist das Handy vielleicht auf lautlos.");
      },
    },
    {
      h: "Drei Knöchelchen geben weiter",
      t: ["Am Ende des Gehörgangs ist eine hauchdünne Haut gespannt, das Trommelfell. Trifft Schall darauf, zittert es im selben Takt mit, ganz wie das Fell einer Trommel.",
        "Dahinter sitzen Hammer, Amboss und Steigbügel, die kleinsten Knochen im ganzen Körper. Sie geben das Zittern ans Innenohr weiter. Unterwegs steigt der Druck auf das bis zu 22-Fache. Das hilft, denn im Innenohr wartet Flüssigkeit, und die lässt sich schwerer anschubsen als Luft."],
      g(el) {
        const d = [["Gehörgang", "Die Ohrmuschel fängt den Schall ein, der Gang führt ihn nach innen."], ["Trommelfell", "Die dünne Haut zittert mit der Luft mit."], ["Hammer, Amboss, Steigbügel", "Sie geben die Bewegung weiter und verstärken den Druck."], ["Schnecke", "Hier wird aus der Bewegung ein Signal für den Hörnerv."]];
        const s = bild(el, 340, 204, "Schnitt durch das Ohr, vier Teile zum Antippen", `<g class="zu"></g>
          <path class="fd" d="M62 6H340V198H62Z"/>
          <g class="t" data-f="fp"><path class="f rand" d="M72 78C76 48 62 16 38 18C12 20 4 52 8 84C11 108 26 118 28 142C30 170 62 172 66 146C68 132 70 122 76 114H142L136 78Z"/><path class="lt dick" d="M62 58C58 40 48 32 38 34C24 38 20 62 26 82M26 82C34 70 46 64 52 74C56 84 46 92 42 102C40 114 46 124 40 134"/><g id="w"></g></g>
          <path class="fgp rand" d="M140 74C146 46 196 34 228 46C248 56 250 92 246 116C240 148 196 154 168 142C152 136 146 126 144 114Z"/>
          <g class="t" data-f="fb"><path id="tf" class="f rand"/></g>
          <g class="t" data-f="fb"><g id="kn"><path class="f rand" d="M150 106C153 92 156 84 158 74A15 15 0 1 1 178 76C172 84 164 94 158 108Z"/><path class="f rand" d="M180 60C188 50 208 52 212 64C214 76 210 90 212 104L203 106C198 94 196 84 184 80Q177 70 180 60Z"/><path class="lt fett" d="M208 105H216M242 92C226 88 216 94 216 105S226 122 242 118"/></g></g>
          <g class="t" data-f="fb"><path class="f rand" d="M248 84C258 82 260 68 272 60C300 44 334 64 332 102C330 134 300 148 276 138C262 132 262 124 248 126Z"/><path class="lt dick" d="M254 104C274 108 268 80 294 78C314 76 324 96 316 112C308 128 286 126 284 110C283 98 296 94 302 102"/><path class="lc sehrfett" d="M318 132L336 152"/></g>
          <path id="o" class="la fett" d="M246 90V120"/>
          ${T(106, 134, "Gehörgang", "klein mitte n")}${T(120, 34, "Trommelfell", "klein mitte n")}${T(196, 174, "Knöchelchen", "klein mitte n")}${T(292, 34, "Schnecke", "klein mitte n")}`);
        const z = zeile(el), t4 = $$(s, ".t"), nn = $$(s, ".n");
        lauf(el, (t) => {
          const q = Math.sin(t * 9) * 2.4;
          setze($(s, "#tf"), { d: `M135 76Q${146 + q * 2} 94 142 117L148 116Q${153 + q * 2} 93 141 74Z` });
          setze($(s, "#kn"), { transform: `translate(${q.toFixed(2)} 0)` }); setze($(s, "#o"), { transform: `translate(${q.toFixed(2)} 0)` });
          $(s, "#w").innerHTML = [0, 1, 2].map((i) => { const x = 62 + ((t * 24 + i * 25) % 72); return `<path class="lt dick" d="M${x} 85Q${x + 7} 96 ${x} 107"/>`; }).join("");
        });
        const nimm = (i) => { t4.forEach((g, j) => $$(g, ".f").forEach((p) => setze(p, { class: `f rand ${i === j ? "fa" : g.dataset.f}` }))); nn.forEach((n, j) => setze(n, { class: `klein mitte n ${i === j ? "fett" : ""}` })); z.innerHTML = `<b>${d[i][0]}:</b> ${d[i][1]}`; };
        tippbar(s, ".t", nimm); nimm(0);
        zeile(el, "Schematisch und stark vergrößert. Tipp die Teile an.");
      },
    },
    {
      h: "Vorne die hohen, hinten die tiefen Töne",
      t: ["Die Schnecke ist ein aufgerollter Schlauch voller Flüssigkeit. Jeder Ton schickt eine Welle hinein, und die schlägt an einer ganz bestimmten Stelle am stärksten aus. Bei hohen Tönen ist das gleich am Eingang, bei tiefen weit hinten an der Spitze.",
        "Überall im Schlauch sitzen Haarzellen mit feinen Härchen. Biegen sie sich, geht ein Signal ans Gehirn. Schon der Ort verrät also, wie hoch der Ton war. Fast wie bei einer eingerollten Klaviertastatur."],
      g(el) {
        const N = 66, tasten = Array.from({ length: N }, (_, i) => { const a = i / N, b = (i + 1) / N; return `<path class="fp rand k" d="M${punkt(ROLLE(a, -0.5))}L${punkt(ROLLE((a + b) / 2, -0.5))}L${punkt(ROLLE(b, -0.5))}L${punkt(ROLLE(b, 0.5))}L${punkt(ROLLE((a + b) / 2, 0.5))}L${punkt(ROLLE(a, 0.5))}Z"/>`; }).join("");
        const s = bild(el, 340, 224, "Schnecke als eingerollte Tastatur, die aktive Stelle leuchtet", `<g class="voll">${tasten}</g><path class="lt dick" d="M${punkt(ROLLE(0, -0.5))}L${punkt(ROLLE(0, 0.5))}"/>${T(302, 44, "Eingang", "klein mitte")}<g id="p"><circle r="8" class="fc rand voll"/></g>`);
        const k = $$(s, ".k"), z = zeile(el);
        regler(el, { name: "Tonhöhe", min: 0, max: 100, wert: 25, text: (w) => { const f = 20 * 1000 ** (w / 100); return `${zahl(f < 100 ? Math.round(f) : f < 1000 ? Math.round(f / 10) * 10 : Math.round(f / 100) * 100)} Hertz`; } }, (w) => {
          const f = 20 * 1000 ** (w / 100), ort = 1 - Math.min(1, Math.max(0, Math.log10(f / 165.4 + 0.88) / 2.1));
          k.forEach((t, i) => { const a = Math.abs((i + 0.5) / N - ort) * N; setze(t, { class: `${a < 1.6 ? "fa" : a < 4 ? "fc" : "fp"} rand k` }); });
          const [x, y] = ROLLE(Math.min(0.985, ort), 0); setze($(s, "#p"), { transform: `translate(${x} ${y})` });
          z.innerHTML = f < 150 ? "Ein <b>tiefes Brummen</b>: Es rührt sich etwas ganz hinten an der Spitze." : f < 750 ? "Noch eher <b>tief</b>: in den inneren Windungen." : f <= 3000 ? "In diesem Bereich liegt ein großer Teil der <b>Sprache</b>." : f < 8000 ? "Schon recht <b>hoch</b>: Es geht nach vorne." : "Ein <b>hohes Sirren</b>: gleich am Eingang.";
        });
        zeile(el, "Vereinfacht. Echte Haarzellen sitzen viel dichter.");
      },
    },
    {
      h: "Was kaputt ist, wächst nicht nach",
      t: ["Wie laut etwas ist, gibt man in Dezibel an. Die Skala täuscht ein wenig: Zehn Dezibel mehr empfinden wir schon als etwa doppelt so laut. Von 50 auf 100 Dezibel wird es also nicht zweimal, sondern rund 32-mal so laut.",
        "Pro Ohr gibt es nur rund 15.000 Haarzellen, manche Quellen nennen gut 20.000. Starker Lärm kann sie schädigen und zerstören. Bei uns Menschen kommen keine neuen nach. Was weg ist, fehlt für immer."],
      g(el) {
        const g = [[20, "Eine tickende Uhr"], [30, "Flüstern"], [50, "Ein normales Gespräch"], [60, "Im Büro"], [70, "Ein Rasenmäher"], [80, "Starker Verkehr"], [90, "Ein schwerer Lkw"], [100, "Ein Presslufthammer"], [110, "Eine Kesselschmiede"], [120, "Ein Flugzeug in 50 m Entfernung"]];
        const ab = [7, 2, 11, 5, 9, 0, 12, 4, 8, 1, 10], weg = { 90: 1, 100: 4, 110: 7, 120: 11 }, bruch = { 20: "ein Achtel so laut", 30: "ein Viertel so laut" }; let db = 20, tot = 0, start = 0;
        const s = bild(el, 340, 196, "Haarzellen biegen sich im Schall, bei Lärm brechen sie", `<path id="w" class="la dick"/><path class="ld" d="M8 188H332"/><g id="h">${Array.from({ length: 13 }, (_, i) => `<g transform="translate(${20 + i * 25} 126)"><path class="c fb rand" d="M-9 0H9V46Q9 60 0 60T-9 46Z"/><circle cx="0" cy="40" r="4.500" class="fp rand voll"/><path class="h lt dick"/></g>`).join("")}</g>`);
        const z = zeile(el), H = $$(s, ".h"), C = $$(s, ".c");
        zeile(el, "Vereinfacht, Dezibel sind Richtwerte und hängen vom Abstand ab. Wie viel Schaden entsteht, hängt auch von der Dauer ab.");
        lauf(el, (t) => {
          const a = (db - 14) / 106;
          let d = ""; for (let x = 6; x <= 334; x += 4) d += `${d ? "L" : "M"}${x} ${(40 + 34 * a ** 1.4 * Math.sin(x * 0.09 - t * 6)).toFixed(1)}`;
          setze($(s, "#w"), { d, class: db > 80 ? "la fett" : "la dick" });
          H.forEach((h, i) => {
            const hin = ab.indexOf(i) > -1 && ab.indexOf(i) < tot, b = Math.sin((20 + i * 25) * 0.09 - t * 6) * 13 * a;
            setze(h, { d: hin ? "M-6 0L-10 -7L-16 -5M0 0L3 -6L-4 -8M6 0L11 -5L15 1" : [-6, 0, 6].map((x) => `M${x} 0Q${x} -14 ${(x + b).toFixed(1)} -27`).join("") });
            setze(C[i], { class: `c rand ${hin ? "fd" : "fb"}` });
          });
        });
        const ein = regler(el, { name: "Lautstärke", min: 0, max: g.length - 1, wert: 2, text: (i) => `${g[i][0]} Dezibel` }, (i) => {
          db = g[i][0]; const vor = tot; tot = Math.max(tot, weg[db] || 0); const x = 2 ** ((db - 50) / 10);
          z.innerHTML = `<b>${g[i][1]}</b>${tot && tot === vor && tot > (weg[db] || 0) ? ". Leiser ist es, aber die kaputten Haarzellen bleiben kaputt." : db === 50 ? ", unser Maß zum Vergleichen." : `: ${bruch[db] || `rund ${zahl(x)}-mal so laut`} wie ein Gespräch.`}`;
        });
        knopf(el, "Neue Haarzellen (nur hier möglich)", () => { tot = 0; ein.setzen(2); });
      },
    },
  ],
  paare: [["Trommelfell", "dünne Haut, die mit der Luft mitzittert"], ["Schnecke", "sortiert Töne nach ihrer Höhe"], ["Hertz", "Schwingungen pro Sekunde"], ["Dezibel", "Maß für die Lautstärke"]],
  merk: "Schall lässt das Trommelfell zittern, drei Knöchelchen verstärken den Druck, und in der Schnecke hat jede Tonhöhe ihren Platz. Die Haarzellen dort wachsen nicht nach.",
  frage: { f: "Wo in der Schnecke löst ein tiefes Brummen das stärkste Signal aus?", a: ["Gleich am Eingang", "Weit hinten an der Spitze", "Überall genau gleich stark"], r: 1, w: "Die Welle eines tiefen Tons läuft weit in die Schnecke hinein. Hohe Töne wirken schon am Eingang." },
  quellen: [["MSD Manual: Ohren", "https://www.msdmanuals.com/de/heim/hals-nasen-und-ohrenerkrankungen/die-biologie-von-hals-nase-und-ohren/ohren"], ["wissen.de: Ohren, Spezialisten für die Töne", "https://www.wissen.de/bildwb/ohren-spezialisten-fuer-die-toene"], ["Gesundheitsportal Österreich: Was ist Lärm?", "https://www.gesundheit.gv.at/leben/umwelt/laerm/was-ist-das.html"], ["apotheken.de: Aufbau des Ohrs, Hertz und Dezibel", "https://www.apotheken.de/sondertext/16z25-hoernerv"], ["Umwelt Sachsen: Schautafel zum Hören (PDF)", "https://www.umwelt.sachsen.de/download/laerm_licht_mobilfunk/SMUL_AUS_Tafel_1_RZ.pdf"], ["BioNumbers: Haarzellen pro Schnecke (nach Ashmore 2008)", "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=117129"], ["Vergleich der Lautstärken: eigene Rechnung, doppelt so laut je 10 Dezibel", ""]],
};
