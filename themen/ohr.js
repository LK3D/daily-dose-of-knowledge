import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, grenze, T } from "../grafik.js";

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

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ----
   Rosa (a) ist überall der Stoß, also alles, was den Schall gerade trägt. Blau (b) sind Luftteilchen und Flüssigkeit, gelb (c) ist das Ohr. */
const TAU = 2 * Math.PI, f1 = (n) => n.toFixed(1);
const ohr = (x, y, k = 0.24) => `<g transform="translate(${x} ${y}) scale(${k}) translate(-102 -100)"><path class="fc rand" style="stroke-width:${1.6 / k}px" d="M52 92C40 40 74 14 108 16C146 18 168 50 162 92C158 122 136 130 126 154C116 180 92 190 74 176C58 162 66 146 64 130C62 116 55 108 52 92Z"/><path class="lt" style="stroke-width:${2 / k}px" d="M78 84C74 56 92 42 110 44C130 46 138 66 134 86C130 104 114 108 108 126C104 140 96 148 88 142"/></g>`;
// Luftteilchen: n Gruppen zu je m Punkten, quer = Abstand innerhalb der Gruppe
const luft = (n, m, abstand, senkrecht, same = 23) => { const r = wuerfel(same); return `<g class="voll">${Array.from({ length: n }, () => `<g class="sp">${Array.from({ length: m }, (_, j) => { const a = (r() * 2.6 - 1.3).toFixed(1), b = (j * abstand + r() * 5 - 2.5).toFixed(1); return `<circle cx="${senkrecht ? a : b}" cy="${senkrecht ? b : a}" r="2.500" class="fb"/>`; }).join("")}</g>`).join("")}</g>`; };
const person = (k) => `<path class="lt dick" d="M-4 34V50M4 34V50"/><path class="f${k} rand" d="M-8 36V10Q-8 2 0 2T8 10V36Z"/><circle cy="-7" r="8" class="fp rand"/>`;

// Lineal an der Tischkante: Es zittert auf und ab und stößt die Luft darüber an, oben hört ein Ohr zu.
function lineal(el, titel) {
  const R = 13, s = bild(el, 340, 200, titel, `<g class="zu"></g><path class="lt dick" d="M14 184V206M112 184V206"/><rect x="-10" y="170" width="140" height="14" class="fd rand"/><path id="g" class="ld" style="stroke-width:3px"/><path id="l" class="la sehrfett"/><rect x="62" y="138" width="56" height="26" rx="3" class="fp rand"/><path class="lt" d="M68 144H112"/>${T(90, 158, "Buch", "klein mitte")}<g transform="translate(152 0)">${luft(R, 11, 13, false)}</g>${ohr(216, 24)}`);
  const sp = $$(s, ".sp"), biege = (L, d) => `M${130 + L - 226} 166H130Q${130 + L * 0.5} 166 ${130 + L} ${f1(166 - d)}`;
  return { s, mal: ({ L = 140, tempo = 2.2, kraft, rand = 0 }, t) => {
    // kraft(t): wie weit das Lineal zum Zeitpunkt t ausschlägt, 0 bis 1
    setze($(s, "#l"), { d: biege(L, 22 * kraft(t) * Math.sin(TAU * tempo * t)) });
    setze($(s, "#g"), { d: rand ? biege(L, 22 * rand) + biege(L, -22 * rand) : "" });
    const a = Math.min(6.5, 12 / tempo);
    sp.forEach((g, i) => { const u = t - (i + 1) * 0.045; setze(g, { transform: `translate(0 ${f1(136 - i * 7 - a * kraft(u) * Math.sin(TAU * tempo * u))})` }); });
  } };
}

// Das Band in der Schnecke als Tasten: links der Eingang (schmal, hohe Töne), rechts die Spitze (breit, tiefe Töne)
const TX = (i, n) => 14 + (i * 312) / n;
const tasten = (n, y, k = 1) => Array.from({ length: n }, (_, i) => { const a = (12 + (i * 24) / n) * k, b = (12 + ((i + 1) * 24) / n) * k; return `<path class="fc rand k" d="M${f1(TX(i, n))} ${f1(y - a)}L${f1(TX(i + 1, n))} ${f1(y - b)}V${f1(y + b)}L${f1(TX(i, n))} ${f1(y + a)}Z"/>`; }).join("");
const schlauch = (y, h) => `<path class="fb rand" d="M8 ${y - h}H306Q334 ${y - h} 334 ${y}T306 ${y + h}H8Z"/>`;
// Schnecke von 0 (eingerollt) bis 1 (ausgerollt): Mittellinie aus der Krümmung aufsummiert
function rolle(u) {
  const N = 110, p = [[0, 0, 0]]; let w = (1 - u) * 0.5;
  for (let i = 1; i <= N; i++) { const q = i / N, v = p[i - 1]; w -= ((1 - u) * 8.8) / (1 - 0.75 * q) / N; p.push([v[0] + (280 / N) * Math.cos(w), v[1] + (280 / N) * Math.sin(w), w]); }
  const b = (i) => { const q = i / N; return (1 - u) * (5.6 - 3.2 * q) + u * (26 - 8 * q); }, xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), B = b(0), k = Math.min(300 / (x1 - x0 + 2 * B), 176 / (y1 - y0 + 2 * B), 2.5);
  const o = (x, y) => `${f1(170 + (x - (x0 + x1) / 2) * k)} ${f1(100 + (y - (y0 + y1) / 2) * k)}`, seite = (r) => p.map(([x, y, z], i) => o(x - r * b(i) * Math.sin(z), y + r * b(i) * Math.cos(z)));
  const ende = p[N], e = b(N);
  return { rohr: `M${seite(1).join("L")}Q${o(ende[0] + 1.6 * e * Math.cos(ende[2]), ende[1] + 1.6 * e * Math.sin(ende[2]))} ${seite(-1).reverse().join("L")}Z`, band: `M${p.slice(0, N - 1).map((q) => o(q[0], q[1])).join("L")}`, an: o(-B * 0.3 * Math.cos(p[0][2]), 0), dreh: (p[1][2] * 180) / Math.PI };
}

export const karte = {
  id: "ohr", kat: "koerper", titel: "Wie hört das Ohr?", kurz: "Das Ohr",
  deckel: `<path class="fc rand" d="M52 92C40 40 74 14 108 16C146 18 168 50 162 92C158 122 136 130 126 154C116 180 92 190 74 176C58 162 66 146 64 130C62 116 55 108 52 92Z"/><path class="lt sehrfett" d="M78 84C74 56 92 42 110 44C130 46 138 66 134 86C130 104 114 108 108 126C104 140 96 148 88 142"/><path class="lt sehrfett" d="M84 104C98 98 104 88 100 76"/><path class="la sehrfett" d="M34 66C26 84 26 104 32 122M14 52C2 80 2 110 12 138"/>`,
};

export default {
  einstieg: "Klatsch einmal in die Hände. Du hast es gehört, obwohl die Hände dein Ohr nicht berührt haben. Was ist da gewandert? Wir gehen den ganzen Weg mit, von der Luft bis ins Gehirn.",
  schaetz: { f: "Wie oft pro Sekunde zittert die Luft beim höchsten Ton, den ein junges Ohr noch hört?", min: 0, max: 40000, schritt: 500, r: 20000, e: "Mal", w: "Rund 20.000-mal pro Sekunde. Mit dem Alter gehen die höchsten Töne nach und nach verloren. Was dieses Zittern ist, kommt gleich in Teil 1." },
  teile: [
    {
      titel: "Was ist ein Geräusch?",
      schritte: [
        {
          h: "Rund um dich ist nicht nichts",
          t: ["Wachle mit der Hand vor deinem Gesicht. Du spürst einen Hauch. Zwischen dir und der Wand ist also etwas, nämlich Luft. Sie besteht aus unzähligen winzigen Teilchen, die man nicht sehen kann.",
            "Schiebst du die Hand nach vorne, müssen die Teilchen dort weg. Sie rücken zusammen und stoßen ihre Nachbarn an. Genau so beginnt ein Geräusch: <b>Etwas stößt die Luft an.</b>"],
          g(el) {
            const s = bild(el, 340, 160, "Eine Hand schiebt Luftteilchen zusammen", `<g class="zu"></g>${luft(24, 11, 13, true)}<g id="h"><path class="fa rand" d="M-90 88H-14V120H-90Z"/><path class="fp rand" d="M-16 90Q-12 84 -12 70V34Q-12 26 -5 26T2 34V104Q2 122 -16 120Z"/></g>`), sp = $$(s, ".sp"), z = zeile(el);
            regler(el, { name: "Hand", min: 0, max: 60, wert: 0, text: (w) => (w < 5 ? "ruhig" : w < 35 ? "schiebt" : "schiebt weit") }, (w) => {
              setze($(s, "#h"), { transform: `translate(${44 + w} 0)` }); sp.forEach((g, i) => { const x = 56 + i * 12; setze(g, { transform: `translate(${f1(x + w * Math.exp(-(x - 50) / 75))} 15)` }); });
              z.innerHTML = w < 5 ? "Die Teilchen sind gleichmäßig verteilt. Schieb die Hand nach vorne." : w < 35 ? "Die ersten Teilchen <b>rücken zusammen</b>." : "Vor der Hand ist es eng. Die Teilchen <b>stoßen ihre Nachbarn an</b>.";
            });
            zeile(el, "Stark vergrößert und vereinfacht. In echt schwirren die Teilchen auch noch herum.");
          },
        },
        {
          h: "Der Stoß wandert, die Luft bleibt da",
          t: ["Denk an eine enge Warteschlange. Ganz hinten stolpert jemand und stößt den Nächsten an. Der schwankt, stößt seinen Vordermann und steht gleich darauf wieder auf seinem Platz. Der Stoß kommt ganz vorne an, obwohl niemand nach vorne gegangen ist.",
            "So macht es auch die Luft. Beim Klatschen fliegt also keine Luft von deinen Händen ins Ohr. Es wandert nur der Stoß."],
          g(el) {
            const s = bild(el, 340, 150, "Ein Stoß wandert durch eine Warteschlange oder durch Luftteilchen", `<g class="zu"></g><g id="a">${Array.from({ length: 9 }, (_, i) => `<g class="p">${person(i === 4 ? "a" : "d")}</g>`).join("")}<path class="lt" d="M0 122H340"/></g><g id="b">${luft(24, 8, 13, true, 7)}${ohr(322, 74, 0.27)}</g><path class="lt dick punktiert" d="M168 126V146"/>${T(176, 142, "ihr Platz", "klein")}`);
            const z = zeile(el), P = $$(s, ".p"), L = $$(s, "#b .sp"); let art = 0, w = 30;
            setze(L[12], { class: "sp m" }); $$(L[12], "circle").forEach((c) => setze(c, { class: "fa", r: 3.6 }));
            const mal = () => {
              const c = -50 + w * 4.4, d = (x) => 15 * Math.exp(-(((x - c) / 25) ** 2));
              setze($(s, "#a"), { opacity: art ? 0 : 1 }); setze($(s, "#b"), { opacity: art ? 1 : 0 });
              P.forEach((g, i) => { const x = 24 + i * 36; setze(g, { transform: `translate(${x} 72) rotate(${f1(d(x) * 1.5)} 0 50)` }); });
              L.forEach((g, i) => { const x = 24 + i * 12; setze(g, { transform: `translate(${f1(x + d(x))} 29)` }); });
              const m = art ? "Die markierten Teilchen" : "Die markierte Person";
              z.innerHTML = c < 130 ? `Der Stoß kommt von links. ${m} ${art ? "merken" : "merkt"} noch nichts.` : c < 206 ? `${m} ${art ? "werden" : "wird"} <b>angestoßen</b> und ${art ? "geben" : "gibt"} den Stoß weiter.` : `${m} ${art ? "sind" : "steht"} wieder <b>am alten Platz</b>. Der Stoß ist ${c > 330 ? (art ? "beim Ohr" : "ganz vorne") : "schon weiter"}.`;
            };
            wahl(el, ["Warteschlange", "Luft"], (i) => { art = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 100, wert: 30, text: () => "" }, (x) => { w = x; mal(); });
          },
        },
        {
          h: "Was zittert, stößt immer wieder",
          t: ["Klatschen ist ein einzelner, kurzer Stoß. Ein Ton dauert länger. Probier es: Leg ein Lineal über die Tischkante, halt es fest und schnalz das freie Ende hinunter. Es zittert auf und ab, und du hörst es surren.",
            "Bei jedem Auf und Ab bekommt die Luft einen neuen Stoß. Dieses wandernde Zittern nennt man <b>Schall</b>. Bei deiner Stimme zittert etwas im Hals. Leg die Finger hin und summ."],
          g(el) {
            const b = lineal(el, "Ein Lineal an der Tischkante zittert und stößt Luftteilchen an, oben ein Ohr"), z = zeile(el);
            let t0 = 0, zeit = 0, war = null;
            const mal = (t) => { zeit = t; const q = t - t0; b.mal({ kraft: (u) => (u < 0 ? 0 : Math.exp(-u / 1.5)) }, q); const an = q < 5; if (an !== war) { war = an; z.innerHTML = an ? "Das Lineal zittert und <b>stößt die Luft</b> immer wieder an." : "Das Lineal ist ruhig. <b>Kein Stoß, kein Geräusch.</b>"; } };
            lauf(el, mal); if (ruhig()) mal(0.6);
            knopf(el, "Schnalzen", () => { t0 = zeit; mal(t0); if (ruhig()) mal(t0 + 0.6); });
            zeile(el, "Stark verlangsamt.");
          },
        },
        {
          h: "Kräftiger Stoß heißt laut",
          t: ["Bieg das Lineal nur ein bisschen und lass los. Es schwingt kaum aus, die Luft bekommt schwache Stöße, und das Surren ist <b>leise</b>.",
            "Bieg es weiter hinunter. Jetzt schlägt es weit aus und schiebt die Luft kräftig zusammen. Das Surren ist <b>lauter</b>. Laut oder leise heißt also nur: wie stark die Luft angestoßen wird. Der Ton selbst bleibt derselbe."],
          g(el) {
            const b = lineal(el, "Das Lineal schlägt wenig oder weit aus"), z = zeile(el); let k = 5, zeit = 0.3;
            const mal = (t) => { zeit = t; b.mal({ kraft: () => k / 10, rand: k / 10 }, t + 0.3); };
            regler(el, { name: "Ausschlag", min: 1, max: 10, wert: 2, text: (w) => (w < 4 ? "klein" : w < 8 ? "mittel" : "groß") }, (w) => { k = w; mal(zeit); z.innerHTML = w < 4 ? "Kleiner Ausschlag, schwache Stöße: <b>leise</b>." : w < 8 ? "Größerer Ausschlag, stärkere Stöße: <b>lauter</b>." : "Großer Ausschlag, kräftige Stöße: <b>laut</b>."; });
            lauf(el, mal);
            knopf(el, "Anhören", () => { if (!ton(330, k)) z.innerHTML = "Dein Browser kann hier keinen Ton abspielen."; });
            zeile(el, "Beispielton. Nichts zu hören? Dann ist das Handy vielleicht auf lautlos.");
          },
        },
        {
          h: "Schnelles Zittern heißt hoch",
          t: ["Jetzt schieb das Lineal weiter auf den Tisch, sodass nur mehr ein kurzes Stück heraussteht. Schnalz wieder. Das kurze Stück zittert viel schneller, und der Ton ist <b>höher</b>.",
            "Hoch oder tief heißt also: wie oft pro Sekunde die Luft angestoßen wird. Ein tiefes Brummen sind wenige Stöße, ein helles Pfeifen sind sehr viele. Mit laut und leise hat das nichts zu tun. Auch ein Pfeifen kann leise sein."],
          g(el) {
            const b = lineal(el, "Das Lineal steht lang oder kurz über die Tischkante"), z = zeile(el); let L = 140, zeit = 0, ph = 0, vor = 0;
            const tempo = () => 1.5 * (140 / L) ** 1.7;
            const mal = (t) => { zeit = t; const f = tempo(); ph += (t - vor) * f; vor = t; b.mal({ L, tempo: f, kraft: () => 0.75 }, (ph + 0.3) / f); };
            regler(el, { name: "Freies Stück", min: 0, max: 10, wert: 1, text: (w) => (w < 4 ? "lang" : w < 8 ? "mittel" : "kurz") }, (w) => { L = 146 - w * 8; mal(zeit); z.innerHTML = w < 4 ? "Das lange Stück zittert <b>langsam</b>: ein tiefer Ton." : w < 8 ? "Kürzer, also schneller: Der Ton wird <b>höher</b>." : "Das kurze Stück zittert <b>sehr schnell</b>: ein hoher Ton."; });
            lauf(el, mal);
            knopf(el, "Anhören", () => { if (!ton(130 * (146 / L) ** 2.6, 6)) z.innerHTML = "Dein Browser kann hier keinen Ton abspielen."; });
            zeile(el, "Stark verlangsamt, der Ton ist ein Beispiel.");
          },
        },
      ],
      merk: "Ein Geräusch entsteht, wenn etwas die Luft anstößt. Nicht die Luft wandert zu dir, sondern der Stoß. Starke Stöße klingen laut, viele Stöße pro Sekunde klingen hoch.",
      frage: { f: "Am Mond gibt es praktisch keine Luft. Zwei Astronauten stehen nebeneinander, einer klatscht. Was hört der andere?", a: ["Ein Klatschen, nur viel leiser als hier", "Nichts, denn nichts trägt den Stoß", "Ein Klatschen, nur viel tiefer als hier"], r: 1, w: "Der Stoß braucht Teilchen, die ihn weitergeben. Ohne sie ist es wie eine Warteschlange ohne Leute: Der Stoß bleibt dort, wo er entsteht." },
    },
    {
      titel: "Wie kommt es ins Innere?",
      schritte: [
        {
          h: "Eine dünne Haut fängt die Stöße auf",
          t: ["Ein Geräusch ist also Luft, die Stoß um Stoß weitergibt. Diese Stöße laufen in dein Ohr, durch einen kurzen Gang. An dessen Ende ist Schluss: Dort ist eine dünne Haut gespannt, das <b>Trommelfell</b>.",
            "Jeder Stoß drückt die Haut ein kleines Stück nach innen, dann federt sie zurück. Sie zittert also genau im selben Takt wie das, was draußen das Geräusch macht. Viele Stöße pro Sekunde, schnelles Zittern. Wenige Stöße, langsames."],
          g(el) {
            const s = bild(el, 340, 170, "Luftstöße laufen durch den Gehörgang zum Trommelfell", `<g class="zu"></g><path class="fd rand" d="M92 -10H346V180H92Z"/><path class="fc rand" d="M92 48C88 20 62 6 42 16C18 30 22 70 34 92C42 108 38 132 52 144C70 156 88 140 92 118H110V48Z"/><path class="fgp" d="M60 54H262V112H60Q48 84 60 54Z"/><path class="lt" d="M92 54H262M92 112H262"/><path class="fgp rand" d="M262 30H330V136H262Z"/><g transform="translate(0 62)">${luft(18, 4, 14, true, 5)}</g><path id="t" class="la sehrfett"/>${T(252, 22, "Trommelfell", "klein mitte fett")}${T(168, 136, "Gehörgang", "klein mitte")}`);
            const sp = $$(s, ".sp"), z = zeile(el); let n = 3, ph = 0, vor = 0;
            const mal = (t) => { ph += (t - vor) * n * 0.45; vor = t; const la = 130 - n * 8, a = n ? Math.min(6, la * 0.09) : 0, d = (x) => a * Math.sin(TAU * (ph + 0.2 + (262 - x) / la)); sp.forEach((g, i) => { const x = 62 + i * 11; setze(g, { transform: `translate(${f1(x + d(x))} 0)` }); }); setze($(s, "#t"), { d: `M262 54Q${f1(262 + (n ? 26 : 0) * Math.sin(TAU * (ph + 0.2)))} 83 262 112` }); };
            lauf(el, mal);
            regler(el, { name: "Geräusch draußen", min: 0, max: 8, wert: 3, text: (w) => (w === 0 ? "Stille" : w < 4 ? "tiefer Ton" : w < 7 ? "höherer Ton" : "hoher Ton") }, (w) => { n = w; mal(vor); z.innerHTML = w === 0 ? "Keine Stöße. Die Haut <b>ist ruhig</b>." : w < 4 ? "Die Haut zittert <b>langsam</b>, im Takt der Stöße." : w < 7 ? "Mehr Stöße pro Sekunde, die Haut zittert <b>schneller</b>." : "Sehr viele Stöße, <b>sehr schnelles</b> Zittern."; });
            zeile(el, "Schnitt durch das Ohr, vereinfacht und stark verlangsamt.");
          },
        },
        {
          h: "Drinnen wartet ein Hindernis",
          t: ["Der Teil, der wirklich hört, liegt noch tiefer im Kopf. Und er ist mit Flüssigkeit gefüllt. Das ist ein Problem, das du vom Schwimmbad kennst: Tauchst du unter, hörst du die Musik am Beckenrand fast nicht mehr.",
            "Warum? Flüssigkeit ist viel schwerer als Luft. Die leichten Luftteilchen können sie kaum anschubsen und prallen ab. Träfe der Schall direkt auf die Flüssigkeit im Ohr, gingen <b>rund 98 Prozent verloren</b>."],
          g(el) {
            const s = bild(el, 340, 196, "Radio am Beckenrand, ein Kopf über oder unter Wasser", `<g class="zu"></g><defs><clipPath id="ohr-luft"><path d="M0 0H340V98H0Z"/></clipPath><clipPath id="ohr-nass"><path d="M88 98H340V200H88Z"/></clipPath></defs><rect x="88" y="98" width="260" height="110" class="fb"/><path class="fd rand" d="M-10 84H88V210H-10Z"/><g clip-path="url(#ohr-luft)" id="o"></g><g clip-path="url(#ohr-nass)" id="u" opacity=".22"></g><path class="lt" d="M88 98H340"/><rect x="16" y="48" width="58" height="36" rx="5" class="fp rand"/><circle cx="34" cy="67" r="11" class="fl"/><path class="lt dick" d="M54 60H66M54 70H66M24 48L40 34"/><g id="k"><path class="fa rand" d="M-36 170V64Q-36 42 0 42T36 64V170Z"/><path class="fp rand" d="M-13 20H13V46Q0 54 -13 46Z"/><circle r="28" class="fp rand"/><circle cx="-11" cy="-4" r="3" class="fl"/><path class="lt dick" d="M-16 11H-6"/>${ohr(8, 2, 0.15)}</g><g id="bl" class="voll"><circle cx="196" cy="128" r="4" class="fp rand"/><circle cx="188" cy="114" r="5.500" class="fp rand"/></g>`);
            const z = zeile(el);
            lauf(el, (t) => { const d = Array.from({ length: 9 }, (_, i) => { const r = 24 + ((t * 34 + i * 34) % 306); return `M${f1(50 + r)} 66A${f1(r)} ${f1(r)} 0 0 1 ${f1(50 + r * 0.5)} ${f1(66 + r * 0.866)}M${f1(50 + r)} 66A${f1(r)} ${f1(r)} 0 0 0 ${f1(50 + r * 0.866)} ${f1(66 - r * 0.5)}`; }).join(""); const p = `<path class="la fett" d="${d}"/>`; $(s, "#o").innerHTML = p; $(s, "#u").innerHTML = `<path class="la" d="${d}"/>`; });
            regler(el, { name: "Kopf", min: 0, max: 100, wert: 0, text: (w) => (w < 35 ? "über Wasser" : w < 70 ? "halb drinnen" : "untergetaucht") }, (w) => { setze($(s, "#k"), { transform: `translate(226 ${f1(50 + w * 1.05)})` }); setze($(s, "#bl"), { opacity: w < 70 ? 0 : 1 }); z.innerHTML = w < 35 ? "Der Schall kommt durch die Luft <b>voll an</b>." : w < 70 ? "Das Ohr kommt gerade ans Wasser." : "Der Schall prallt an der Oberfläche ab. Ins Wasser geht <b>fast nichts</b>."; });
            zeile(el, "Vereinfacht. Die 98 Prozent gelten für das Ohr ohne seine eingebaute Hilfe, die kommt gleich.");
          },
        },
        {
          h: "Der Trick mit dem Reißnagel",
          t: ["Drück mit dem Daumen auf ein Brett. Es passiert nichts. Nimm einen Reißnagel und drück genauso fest. Er geht hinein. Deine Kraft ist dieselbe, sie landet nur nicht mehr auf der breiten Daumenfläche, sondern auf einer winzigen Spitze.",
            "Wie fest es auf jeden einzelnen Fleck drückt, heißt <b>Druck</b>. Für mehr Druck brauchst du also nicht mehr Kraft. Es reicht, groß anzufangen und klein aufzuhören."],
          g(el) {
            const s = bild(el, 340, 206, "Ein Daumen drückt auf ein Brett, mit oder ohne Reißnagel", `<g class="zu"></g><rect x="40" y="130" width="260" height="90" class="fd rand"/><path class="ld" d="M48 150Q120 142 180 152T294 148M48 176Q140 168 200 178T294 174"/><path id="lo" class="fl"/><g id="n"><path class="fa rand" d="M-3 4H3V36L0 44L-3 36Z"/><rect x="-28" y="-4" width="56" height="9" rx="4" class="fa rand"/></g><g id="d"><path class="fp rand" d="M-25 -130V-26Q-25 0 0 0T25 -26V-130Z"/><path class="lt" d="M-10 -40Q0 -46 10 -40M-10 -50Q0 -56 10 -50"/></g><path id="p" class="la"/>`);
            const z = zeile(el); let art = 0, k = 6;
            const mal = () => { const t = art ? 0 : k * 3.6; setze($(s, "#n"), { transform: `translate(170 ${f1(86 + t)})`, opacity: art ? 0 : 1 }); setze($(s, "#d"), { transform: `translate(170 ${f1(art ? 130 : 82 + t)}) ${art ? `scale(${1 + k * 0.015} ${1 - k * 0.004})` : ""}` }); setze($(s, "#p"), { d: k ? `M234 ${56 - k * 1.5}V${66 + k * 2}M${234 - 5 - k} ${60 + k}L234 ${66 + k * 2}L${234 + 5 + k} ${60 + k}` : "", style: `stroke-width:${2 + k * 0.7}px` }); setze($(s, "#lo"), { d: "" }); z.innerHTML = k === 0 ? "Noch drückt niemand." : art ? `Breiter Daumen: Die Kraft <b>verteilt sich</b>, das Brett ${k > 7 ? "hält auch jetzt" : "hält"}.` : "Gleiche Kraft, winzige Spitze: Der Nagel <b>geht hinein</b>."; };
            wahl(el, ["Reißnagel", "nur Daumen"], (i) => { art = i; mal(); });
            regler(el, { name: "Kraft", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "keine" : w < 4 ? "wenig" : w < 8 ? "mehr" : "viel") }, (w) => { k = w; mal(); });
          },
        },
        {
          h: "Drei Knöchelchen machen genau das",
          t: ["Hinter dem Trommelfell sitzen drei winzige Knochen: <b>Hammer, Amboss und Steigbügel</b>. Der Hammer hängt am Trommelfell, das ist der breite Kopf vom Reißnagel. Der Steigbügel drückt auf eine kleine Öffnung zur Flüssigkeit, das ist die Spitze.",
            "So wird der Druck etwa <b>22-mal so hoch</b>, und die schwere Flüssigkeit bewegt sich doch. Anders als ein Reißnagel sticht dabei nichts hinein. Die Knöchelchen schieben und ziehen nur hin und her, im Takt des Trommelfells."],
          g(el) {
            const k = (d) => `<path class="lt" style="stroke-width:17px" d="${d}"/><path class="lc" style="stroke-width:13px" d="${d}"/>`;
            const s = bild(el, 340, 206, "Großes Trommelfell, drei Knöchelchen und kleine Öffnung zur Flüssigkeit", `<g class="zu"></g><path class="fd rand" d="M50 -10H350V216H50Z"/><path class="fgp rand" d="M-10 40H54V156H-10Z"/><path class="fgp rand" d="M54 30Q150 22 252 40V150Q150 186 54 166Z"/><path class="fb rand" d="M252 40Q340 20 346 96T252 156Z"/><path id="f" class="lp dick"/><path id="t" class="la sehrfett"/><g id="b"><g id="h">${k("M66 124L112 62")}<circle cx="114" cy="58" r="17" class="fc rand"/></g><path class="fc rand" d="M128 42Q156 38 168 54L190 92Q184 102 176 96L154 74Q134 82 128 70Z"/><path class="lt" style="stroke-width:8px" d="M186 96Q212 74 240 84M186 96Q212 118 240 110"/><rect x="238" y="78" width="10" height="38" rx="3" class="fc rand"/></g><path id="o" class="la sehrfett"/><path id="w" class="la"/>${T(98, 17, "Hammer", "klein mitte n")}${T(166, 17, "Amboss", "klein mitte n")}${T(206, 134, "Steigbügel", "klein mitte n")}${T(62, 192, "Trommelfell", "klein")}${T(296, 192, "Flüssigkeit", "klein mitte")}`);
            const z = zeile(el); let mit = 1, p = 6;
            const mal = () => {
              const v = p * 1.1, q = mit ? p * 1.5 : p * 0.12;
              setze($(s, "#t"), { d: `M54 42Q${f1(54 + v * 2)} 98 54 154` }); setze($(s, "#b"), { opacity: mit ? 1 : 0, transform: `translate(${f1(v)} 0)` }); $$(s, ".n").forEach((n) => setze(n, { opacity: mit }));
              setze($(s, "#o"), { d: `M252 80Q${f1(252 + (mit ? v * 1.6 : v * 0.15))} 97 252 114` });
              setze($(s, "#f"), { d: [0, 1, 2, 3].map((i) => { const x = 272 + i * 16, h = 34 - i * 3; return `M${x} ${97 - h}Q${f1(x + q * (1 - i * 0.12))} 97 ${x} ${97 + h}`; }).join("") });
              z.innerHTML = p === 0 ? "Ruhe. Nichts bewegt sich." : mit ? `Das Trommelfell ${p > 0 ? "schiebt" : "zieht"}, und die Flüssigkeit <b>geht kräftig mit</b>.` : "Ohne Knöchelchen trifft nur Luft auf die Öffnung. Die Flüssigkeit <b>rührt sich kaum</b>.";
            };
            wahl(el, ["Mit Knöchelchen", "Ohne"], (i) => { mit = i ? 0 : 1; mal(); });
            regler(el, { name: "Trommelfell", min: -10, max: 10, wert: 6, text: (w) => (w > 0 ? "nach innen" : w < 0 ? "nach außen" : "Ruhe") }, (w) => { p = w; mal(); });
            zeile(el, "Vereinfacht, Bewegungen stark übertrieben. Ein wenig hilft auch, dass die Knöchelchen wie ein Hebel arbeiten.");
          },
        },
        {
          h: "Bis hierher wurde nur weitergegeben",
          t: ["Schau dir den Weg noch einmal am Stück an. Luft stößt das Trommelfell an. Das Trommelfell bewegt die Knöchelchen. Die Knöchelchen bewegen die Flüssigkeit. Immer ist es dasselbe Zittern im selben Takt, es wird nur von einem zum nächsten gereicht.",
            "Gehört hast du aber noch nichts. Dein Gehirn kann mit einer zitternden Flüssigkeit nichts anfangen. Wie daraus etwas wird, das es versteht, ist die Frage von Teil 3."],
          g(el) {
            const d = [["Luft im Gehörgang", "Hier wandern die Stöße herein."], ["Trommelfell", "Die Haut zittert mit."], ["Knöchelchen", "Sie drücken auf eine kleine Stelle."], ["Flüssigkeit", "Jetzt zittert sie im selben Takt."]];
            const s = bild(el, 340, 204, "Schnitt durch das Ohr, das Zittern wandert von außen nach innen", `<g class="zu"></g>
              <path class="fd" d="M62 6H346V198H62Z"/><path class="fc rand" d="M72 78C76 48 62 16 38 18C12 20 4 52 8 84C11 108 26 118 28 142C30 170 62 172 66 146C68 132 70 122 76 114H142L136 78Z"/><path class="lt dick" d="M62 58C58 40 48 32 38 34C24 38 20 62 26 82M26 82C34 70 46 64 52 74C56 84 46 92 42 102C40 114 46 124 40 134"/><path class="t rand" data-f="fgp" d="M58 84H137L142 110H58Q52 97 58 84Z"/>
              <path class="fgp rand" d="M140 74C146 46 196 34 228 46C248 56 250 92 246 116C240 148 196 154 168 142C152 136 146 126 144 114Z"/><g id="tf"><path class="t rand" data-f="fc" d="M134 74L141 72Q151 94 149 118L142 119Q144 96 134 74Z"/></g>
              <g id="kn"><path class="t rand" data-f="fc" d="M150 106C153 92 156 84 158 74A15 15 0 1 1 178 76C172 84 164 94 158 108Z"/><path class="t rand" data-f="fc" d="M180 60C188 50 208 52 212 64C214 76 210 90 212 104L203 106C198 94 196 84 184 80Q177 70 180 60Z"/><path class="lt fett" d="M208 105H216M242 92C226 88 216 94 216 105S226 122 242 118M245 90V120"/></g>
              <path class="t rand" data-f="fb" d="M248 84C258 82 260 68 272 60C300 44 334 64 332 102C330 134 300 148 276 138C262 132 262 124 248 126Z"/><path id="sp" class="lt dick" d="M254 104C274 108 268 80 294 78C314 76 324 96 316 112C308 128 286 126 284 110C283 98 296 94 302 102"/>
              ${T(104, 136, "Luft", "klein mitte n")}${T(118, 34, "Trommelfell", "klein mitte n")}${T(196, 174, "Knöchelchen", "klein mitte n")}${T(290, 34, "Flüssigkeit", "klein mitte n")}`);
            const z = zeile(el), t4 = $$(s, ".t"), zu = [0, 1, 2, 2, 3]; let n = 0;
            lauf(el, (t) => { const q = Math.sin(t * 9) * 2.4; setze($(s, "#tf"), { transform: `translate(${n > 0 ? f1(q) : 0} 0)` }); setze($(s, "#kn"), { transform: `translate(${n > 1 ? f1(q) : 0} 0)` }); setze($(s, "#sp"), { transform: `translate(${n > 2 ? f1(q) : 0} 0)` }); });
            regler(el, { name: "Der Stoß ist bei", min: 0, max: 3, wert: 0, text: (i) => ["Luft", "Trommelfell", "Knöchelchen", "Flüssigkeit"][i] }, (i) => { n = i; t4.forEach((g, j) => setze(g, { class: `t rand ${zu[j] === i ? "fa" : g.dataset.f}` })); $$(s, ".n").forEach((x, j) => setze(x, { class: `klein mitte n ${i === j ? "fett" : ""}` })); z.innerHTML = `<b>${d[i][0]}:</b> ${d[i][1]}`; });
            zeile(el, "Vereinfacht und stark vergrößert.");
          },
        },
      ],
      merk: "Das Trommelfell zittert mit der Luft mit. Drei Knöchelchen drücken dieses Zittern wie ein Reißnagel auf eine kleine Stelle. Nur so kommt es in die Flüssigkeit im Inneren.",
      frage: { f: "Bei einem Menschen ist das Trommelfell gesund, aber die Knöchelchen stecken fest. Was ist die Folge?", a: ["Alles klingt gleich laut, aber höher", "Gar nichts, das Trommelfell genügt", "Alles klingt viel leiser als sonst"], r: 2, w: "Das Trommelfell zittert zwar, aber der Reißnagel fehlt. Der meiste Schall prallt dann an der schweren Flüssigkeit ab." },
    },
    {
      titel: "Wie wird daraus Hören?",
      schritte: [
        {
          h: "Im Ohr liegt ein eingerollter Schlauch",
          t: ["In Teil 2 ist das Zittern bis in eine Flüssigkeit gekommen. Sie füllt einen engen Schlauch, der eingerollt ist wie ein Schneckenhaus. Deshalb heißt er <b>Schnecke</b>.",
            "Roll ihn in Gedanken aus. Der Länge nach läuft ein weiches Band durch. Dieses Band ist das Klavier in deinem Ohr, nur arbeitet es verkehrt herum. Am Klavier drückst du eine Taste, und ein Ton kommt heraus. Hier kommt ein Ton herein, und eine Taste bewegt sich."],
          g(el) {
            const s = bild(el, 340, 200, "Die Schnecke lässt sich ausrollen, in der Mitte läuft ein Band", `<path id="r" class="fb rand"/><path id="b" class="lc fett"/><g id="p"><path class="la fett" d="M-20 0H0M-8 -8L0 0L-8 8"/></g><g id="t">${T(44, 158, "Eingang", "klein mitte")}${T(300, 158, "Spitze", "klein mitte")}${T(170, 62, "Flüssigkeit und Band", "klein mitte")}</g>`), z = zeile(el);
            regler(el, { name: "Ausrollen", min: 0, max: 100, wert: 0, text: (w) => `${w} %` }, (w) => { const r = rolle(w / 100); setze($(s, "#r"), { d: r.rohr }); setze($(s, "#b"), { d: r.band }); setze($(s, "#p"), { transform: `translate(${r.an}) rotate(${f1(r.dreh)})` }); setze($(s, "#t"), { opacity: w > 96 ? 1 : 0 }); z.innerHTML = w < 10 ? "So liegt die <b>Schnecke</b> im Ohr. Roll sie aus." : w < 97 ? "In der Mitte läuft das <b>Band</b> mit." : "Ausgerollt: ein Schlauch voll Flüssigkeit, mittendurch das <b>Band</b>."; });
            zeile(el, "Der Pfeil zeigt, wo der Steigbügel anschiebt. Ausrollen geht nur in Gedanken.");
          },
        },
        {
          h: "Jede Tonhöhe hat ihre Taste",
          t: ["Das Band ist nicht überall gleich. Am Eingang ist es schmal und straff, zur Spitze hin wird es breit und weich. Straffe Dinge zittern gern schnell, weiche lieber langsam.",
            "Darum bewegt sich bei einem hohen Ton vor allem das Band am Eingang. Bei einem tiefen Ton bewegt es sich weit hinten an der Spitze. Jede Tonhöhe hat also ihren festen Platz, wie am Klavier. So sind die Töne schon sortiert."],
          g(el) {
            const N = 22, s = bild(el, 340, 172, "Das Band als Tasten, beim eingestellten Ton bewegt sich eine Stelle", `${schlauch(88, 58)}${tasten(N, 88)}${T(14, 20, "Eingang", "klein")}${T(326, 20, "Spitze", "klein ende")}${T(14, 166, "hohe Töne", "klein fett")}${T(326, 166, "tiefe Töne", "klein ende fett")}`), K = $$(s, ".k"), z = zeile(el);
            let c = 15, w = 30, zeit = 0; const hz = () => 90 * 60 ** (w / 100);
            const mal = (t) => { zeit = t; K.forEach((k, i) => { const e = Math.exp(-(((i - c) / 1.7) ** 2)); setze(k, { transform: `translate(0 ${f1(15 * e * Math.sin(t * 9 - i * 0.5 + 1))})`, class: `${e > 0.5 ? "fa" : "fc"} rand k` }); }); };
            lauf(el, mal);
            regler(el, { name: "Ton", min: 0, max: 100, wert: 25, text: (x) => (x < 34 ? "tief" : x < 67 ? "mittel" : "hoch") }, (x) => { w = x; c = 20 - x * 0.19; mal(zeit); z.innerHTML = x < 34 ? "Ein tiefer Ton bewegt das <b>breite, weiche Ende</b>." : x < 67 ? "Ein mittlerer Ton bewegt das Band <b>in der Mitte</b>." : "Ein hoher Ton bewegt das <b>schmale, straffe</b> Stück am Eingang."; });
            knopf(el, "Anhören", () => { if (!ton(hz(), 6 - w * 0.03)) z.innerHTML = "Dein Browser kann hier keinen Ton abspielen."; });
            zeile(el, "Vereinfacht. Das echte Band hat keine einzelnen Tasten, die Plätze gehen ineinander über.");
          },
        },
        {
          h: "Kleine Härchen machen daraus Strom",
          t: ["Bis jetzt bewegt sich nur etwas. Das Gehirn versteht aber keine Bewegung, es versteht winzige Stromstöße. Jemand muss übersetzen. Das machen die <b>Haarzellen</b>. Sie sitzen dicht an dicht auf dem Band, und jede trägt oben feine Härchen.",
            "Bewegt sich das Band an dieser Stelle, biegen sich die Härchen. Dadurch entsteht in der Zelle ein elektrisches Signal, und ein Nerv leitet es zum Gehirn. Ohne Biegen kein Signal. Hier wird aus Zittern eine Nachricht."],
          g(el) {
            const s = bild(el, 340, 214, "Eine Haarzelle auf dem Band, ihre Härchen biegen sich und der Nerv meldet", `<g class="zu"></g><rect x="-10" y="-10" width="230" height="150" class="fb" opacity=".35"/><g id="z"><path class="fc rand" d="M-10 136H220V156H-10Z"/><path class="fp rand" d="M72 58H142V112Q142 138 107 138T72 112Z"/><circle cx="107" cy="106" r="11" class="fd rand"/><path id="h" class="lt" style="stroke-width:7px"/></g><path id="n" class="ld" style="stroke-width:9px"/><g id="e" class="voll">${Array.from({ length: 8 }, () => `<circle r="6.500" class="fa rand"/>`).join("")}</g><path class="fp rand" d="M262 84Q250 62 268 52Q274 34 294 40Q316 34 322 54Q338 64 328 82Q326 100 306 98Q298 106 288 98Q268 102 262 84Z"/><path class="lt" d="M276 62Q286 58 288 70M296 48Q300 60 312 58M302 84Q304 74 316 76"/>${T(294, 24, "Gehirn", "klein mitte")}${T(150, 78, "Haarzelle", "klein")}${T(6, 176, "Band", "klein")}${T(206, 208, "Nerv", "klein mitte")}`);
            const z = zeile(el), E = $$(s, "#e circle"); let k = 5, zeit = 0, weg = 0;
            const mal = (t) => {
              weg += (t - zeit) * 0.4; zeit = t; const b = k ? Math.sin(t * 8 + 1) * k : 0, y = b * 0.9;
              setze($(s, "#z"), { transform: `translate(0 ${f1(y)})` }); setze($(s, "#h"), { d: [84, 99, 115, 130].map((x) => `M${x} 54Q${x} 36 ${f1(x + b * 2)} ${f1(20 + Math.abs(b) * 0.4)}`).join("") });
              setze($(s, "#n"), { d: `M107 ${f1(138 + y)}C107 200 170 186 214 186S292 176 292 102` });
              const p = [[107, 140], [107, 200], [170, 186], [214, 186]], q = [[214, 186], [258, 186], [292, 176], [292, 104]], bez = (a, u) => [0, 1].map((j) => (1 - u) ** 3 * a[0][j] + 3 * u * (1 - u) ** 2 * a[1][j] + 3 * u * u * (1 - u) * a[2][j] + u ** 3 * a[3][j]), an = k ? Math.ceil(k * 0.8) : 0;
              E.forEach((e, i) => { const u = (i / Math.max(1, an) + weg) % 1, o = u < 0.5 ? bez(p, u * 2) : bez(q, u * 2 - 1); setze(e, { cx: f1(o[0]), cy: f1(o[1]), opacity: i < an ? 1 : 0 }); });
            };
            lauf(el, mal);
            regler(el, { name: "Band zittert", min: 0, max: 10, wert: 5, text: (w) => (w === 0 ? "gar nicht" : w < 4 ? "schwach" : w < 8 ? "mittel" : "stark") }, (w) => { k = w; mal(zeit); z.innerHTML = w === 0 ? "Die Härchen stehen gerade. <b>Keine Meldung</b> ans Gehirn." : w < 4 ? "Die Härchen biegen sich ein wenig: <b>wenige Signale</b>." : w < 8 ? "Die Härchen biegen sich: <b>Signale laufen</b> zum Gehirn." : "Starkes Biegen, <b>viele Signale</b>: Der Ton ist laut."; });
            zeile(el, "Vereinfacht. Eine echte Zelle hat viel mehr Härchen, und ganz still ist der Nerv nie.");
          },
        },
        {
          h: "Das Gehirn schaut, wer sich meldet",
          t: ["Woher weiß das Gehirn, ob ein Ton hoch war? Es schaut, von welchem Platz die Meldung kommt. Melden sich Haarzellen vom Eingang, war der Ton hoch. Melden sie sich von der Spitze, war er tief.",
            "Meistens melden sich viele Plätze gleichzeitig. Eine Stimme, eine Amsel, eine zufallende Tür, jedes Geräusch hat sein eigenes Muster. Das Gehirn vergleicht es mit dem, was du schon kennst. Erst in diesem Moment hörst du: Das ist die Oma."],
          g(el) {
            const P = [0, 1, 2, 3, 4], X = (i) => 45 + i * 62.4, an = [0, 0, 0, 1, 0], N = ["sehr hoch", "hoch", "mittel", "tief", "sehr tief"];
            const s = bild(el, 340, 222, "Fünf Plätze auf dem Band, jeder mit eigenem Draht zum Gehirn", `<path class="fp rand" d="M88 58Q70 30 104 22Q124 2 158 10Q192 -2 222 16Q262 20 254 50Q258 76 222 76Q196 90 170 78Q140 90 118 76Q92 78 88 58Z"/><text id="t" x="171" y="50" class="mitte fett"></text>${P.map((i) => `<path class="w" d="M${X(i)} ${f1(172 - (12 + (i + 0.5) * 4.8) * 0.8)}C${X(i)} 112 ${f1(130 + i * 20)} 128 ${f1(130 + i * 20)} 80"/>`).join("")}${tasten(5, 172, 0.8)}${T(14, 218, "Eingang", "klein")}${T(326, 218, "Spitze", "klein ende")}`);
            const z = zeile(el), K = $$(s, ".k"), mal = () => {
              P.forEach((i) => { setze(K[i], { class: `${an[i] ? "fa" : "fc"} rand k tipp` }); setze($$(s, ".w")[i], { class: `w ${an[i] ? "la fett" : "ld dick"}` }); });
              const m = P.filter((i) => an[i]); $(s, "#t").textContent = m.length === 0 ? "Stille" : m.length === 1 ? N[m[0]] : m.length === 5 ? "ein Rauschen" : `${m.length} Töne zugleich`;
              z.innerHTML = m.length === 0 ? "Niemand meldet sich, du hörst <b>nichts</b>." : m.length === 1 ? `Eine Meldung, ein Ton: <b>${N[m[0]]}</b>. Tipp weitere Plätze an.` : "Mehrere Meldungen ergeben <b>ein Muster</b>. Daran erkennst du ein Geräusch.";
            };
            tippbar(s, ".k", (i) => { an[i] = 1 - an[i]; mal(); }); mal();
            zeile(el, "Tipp auf die Plätze am Band. Fünf stehen hier für sehr viele.");
          },
        },
        {
          h: "Lärm macht Tasten für immer stumm",
          t: ["Bei großem Lärm zittert das Band so heftig, dass die Haarzellen Schaden nehmen. Manche gehen kaputt. Ihre Taste bewegt sich dann zwar noch, aber niemand meldet es dem Gehirn. Der Ton fehlt.",
            "Repariert wird das nicht. Je nach Quelle hast du pro Ohr nur rund 15.000 bis 20.000 Haarzellen, und bei Menschen <b>wachsen sie nicht nach</b>. Es zählt, wie laut es ist und wie lange. Darum nützen Abstand, Pausen und Ohrstöpsel."],
          g(el) {
            const N = 12, folge = [3, 2, 4, 1, 5, 0, 6, 7, 8, 9], s = bild(el, 340, 178, "Tasten mit Haarzellen, bei langem Lärm gehen sie kaputt", `${schlauch(100, 54)}${tasten(N, 116, 0.75)}<g id="h"></g>${T(14, 173, "hohe Töne", "klein fett")}${T(326, 173, "tiefe Töne", "klein ende fett")}`), K = $$(s, ".k"), z = zeile(el);
            let l = 2, d = 3, tot = 0, zeit = 0;
            const mal = (t) => { zeit = t; const a = l * 1.1; $(s, "#h").innerHTML = K.map((_, i) => { const x = TX(i + 0.5, N), y = 116 - (12 + ((i + 0.5) * 24) / N) * 0.75, hin = folge.slice(0, tot).includes(i), b = Math.sin(t * 8 + i * 0.9) * a; return hin ? `<path class="lt dick" d="M${f1(x - 5)} ${f1(y)}l-5 -6M${f1(x + 2)} ${f1(y)}l6 -3"/>` : [-6, 0, 6].map((v) => `<path class="lt dick" d="M${f1(x + v)} ${f1(y)}Q${f1(x + v)} ${f1(y - 11)} ${f1(x + v + b)} ${f1(y - 20)}"/>`).join(""); }).join(""); K.forEach((k, i) => setze(k, { class: `${folge.slice(0, tot).includes(i) ? "fd" : "fc"} rand k` })); };
            const neu = () => { const vor = tot, jetzt = l < 7 ? 0 : Math.min(10, Math.floor((l - 6) * d * 0.28)); tot = Math.max(tot, jetzt); mal(zeit); z.innerHTML = tot === 0 ? (l < 7 ? "Alle Haarzellen sind <b>gesund</b>." : "Laut, aber nur kurz. Hier ist noch alles gesund.") : jetzt >= vor && jetzt ? `<b>${tot} von ${N}</b> Tasten sind stumm. Zuerst trifft es oft hohe Töne.` : `Auch wenn du jetzt leiser oder kürzer stellst: <b>${tot} Tasten bleiben stumm</b>.`; };
            const rl = regler(el, { name: "Lautstärke", min: 0, max: 10, wert: 2, text: (w) => (w < 2 ? "Flüstern" : w < 5 ? "Gespräch" : w < 7 ? "Staubsauger" : w < 9 ? "Disco" : "vor der Box") }, (w) => { l = w; neu(); });
            const rd = regler(el, { name: "Dauer", min: 1, max: 10, wert: 2, text: (w) => (w < 4 ? "kurz" : w < 8 ? "länger" : "sehr lange, oft") }, (w) => { d = w; neu(); });
            lauf(el, mal);
            knopf(el, "Neue Haarzellen (nur hier möglich)", () => { rl.setzen(2); rd.setzen(2); tot = 0; neu(); });
            zeile(el, "Nur ein Modell. Wann im echten Ohr Schaden entsteht, lässt sich daran nicht ablesen.");
          },
        },
      ],
      paare: [["Trommelfell", "Dünne Haut, die mit der Luft mitzittert"], ["Knöchelchen", "Drücken fest auf eine kleine Stelle"], ["Schnecke", "Hier hat jede Tonhöhe ihren Platz"], ["Haarzellen", "Machen aus Bewegung ein Signal"]],
      merk: "In der Schnecke bewegt jede Tonhöhe eine andere Stelle, wie Tasten am Klavier. Haarzellen melden dem Gehirn, welche. Lärm zerstört sie, und sie wachsen nicht nach.",
      frage: { f: "Jemand versteht Stimmen gut, hört aber das hohe Zirpen der Grillen nicht mehr. Wo fehlen wohl Haarzellen?", a: ["Nahe am Eingang der Schnecke", "Ganz hinten an der Spitze", "Überall in der Schnecke gleich"], r: 0, w: "Hohe Töne bewegen das schmale, straffe Stück am Eingang. Fehlen dort die Haarzellen, wird nichts gemeldet. Der Rest des Klaviers funktioniert weiter." },
    },
  ],
  quellen: [
    ["MSD Manual: Ohren", "https://www.msdmanuals.com/de/heim/hals-nasen-und-ohrenerkrankungen/die-biologie-von-hals-nase-und-ohren/ohren"],
    ["Universität Jena: Impedanzanpassung im Mittelohr (PDF)", "https://physik.uni-jena.de/pafmedia/9314/impedanzanpassung-im-mittelohr.pdf"],
    ["Bayerisches Landesamt für Umwelt: So hören wir", "https://www.lfu.bayern.de/laerm/laerm_allgemein/so_hoeren_wir/index.htm"],
    ["Umweltbundesamt: Gehörschäden", "https://www.umweltbundesamt.de/themen/laerm/laermwirkungen/gehoerschaeden"],
    ["BioNumbers: Haarzellen pro Schnecke (nach Ashmore 2008)", "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=117129"],
    ["apotheken.de: Aufbau des Ohrs, Hertz und Dezibel", "https://www.apotheken.de/sondertext/16z25-hoernerv"],
  ],
};
