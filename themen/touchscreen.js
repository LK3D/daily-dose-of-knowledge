import { $, $$, bild, zeile, regler, wahl, lauf, ruhig, setze, tippbar, grenze, zahl, T } from "../grafik.js";

export const karte = {
  id: "touchscreen", kat: "technik", titel: "Wie spürt ein Touchscreen den Finger?", kurz: "Touchscreen",
  deckel: `<rect x="34" y="14" width="96" height="172" rx="16" class="fl"/><rect x="43" y="30" width="78" height="136" rx="4" class="fp"/><path class="ld dick" d="M62 30V166M82 30V166M102 30V166M43 56H121M43 82H121M43 108H121M43 134H121"/><circle cx="82" cy="82" r="32" class="la fett"/><circle cx="82" cy="82" r="18" class="fa"/><path class="fc rand" d="M76 92Q70 72 86 70Q96 70 102 84L118 116L152 118Q176 122 178 144L182 186H118L88 130Q80 112 76 92Z"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const plus = (x, y) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="7" class="fa rand voll"/><path class="lp" style="stroke-width:2.2" d="M-3.5 0H3.5M0 -3.5V3.5"/></g>`;
const minus = (x, y) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="7" class="fl voll"/><path class="lp" style="stroke-width:2.2" d="M-3.5 0H3.5"/></g>`;
// Nullpunkt ist immer die Stelle, die das Glas berührt
const FINGER = `<path class="fc rand" d="M-22 -190V-22A22 22 0 0 0 22 -22V-190Z"/><path class="fp rand" d="M21 -52Q28 -40 26 -24Q24 -13 17 -8Q21 -17 21 -26Z"/>`;
const KULI = `<path class="fd rand" d="M-12 -190V-6Q-12 0 -6 0H6Q12 0 12 -6V-190Z"/><path class="lt dick" d="M12 -84H19V-42"/>`;
const LOEFFEL = `<path class="fp rand" d="M-6 -190V-62Q-22 -52 -22 -28Q-22 0 0 0Q22 0 22 -28Q22 -52 6 -62V-190Z"/><path class="ld dick" d="M-11 -34Q-10 -14 2 -11"/>`;
const STIFT = `<rect x="-10" y="-190" width="20" height="166" class="fb rand"/><path class="fl" d="M-17 -18Q-17 -28 -10 -28H10Q17 -28 17 -18A17 17 0 0 1 -17 -18Z"/>`;
// Handschuh: s ist die Dicke an der Seite, t die Dicke unten
const handschuh = (t, voll = 1) => { const s = 6 + t * 0.3, a = 22 + s, y = -t - 22; return `<path class="${voll ? "fd" : "fp"} rand" d="M${-a} -190V${y}A${a} ${22 + t} 0 0 0 ${a} ${y}V-190Z"/><path class="ld" d="${[0, 1, 2, 3, 4].map((i) => `M${-a} ${y - 8 - i * 17}q${a / 4} 9 ${a / 2} 0t${a / 2} 0 ${a / 2} 0 ${a / 2} 0`).join("")}"/>`; };

// Zwei Leitungen unter dem Glas. Jede Linie verbindet ein Minus links mit einem Plus, das es anzieht.
const H = [12, 22, 30, 46, 66, 88], XL = (i) => 138 - 15 * i, XR = (i) => 202 + 15 * i, GLAS = 118;
const unten = `<rect x="6" y="${GLAS}" width="328" height="28" class="fgp rand"/>${T(14, GLAS + 19, "Glas", "klein")}<rect x="52" y="152" width="97" height="21" rx="6" class="fp rand"/><rect x="191" y="152" width="97" height="21" rx="6" class="fp rand"/>${T(100, 192, "Leitung 1", "klein mitte")}${T(240, 192, "Leitung 2", "klein mitte")}`;
// n Ladungen, weg davon landen bei den Punkten in ziel statt in Leitung 2
const feld = (n, weg = 0, ziel = []) => { let l = "", d = ""; for (let i = 0; i < n; i++) { const k = n - 1 - i, ab = k < weg, x = XL(i), h = H[i] * 1.33; if (ab) { const [a, b] = ziel[k]; l += `<path class="la dick" d="M${x} 152C${x} ${152 - H[i] * 0.8} ${a - 34} ${b + 14} ${a} ${b}"/>`; d += plus(a, b); } else { l += `<path class="la" d="M${x} 152C${x} ${152 - h} ${XR(i)} ${152 - h} ${XR(i)} 152"/>`; d += plus(XR(i), 162.5); } d += minus(x, 162.5); } return [l, d]; };
// Wie viele Linien ragen höher als die Fingerspitze?
const fang = (y) => H.filter((h) => 152 - h < y - 1).length;
const spitze = (y) => [[157, y - 24], [162, y - 13], [174, y - 9]];

/* ---- Gitter: längs A bis F, quer 1 bis 4 ---- */
const GX = (i) => 62 + i * 48, GY = (j) => 52 + j * 42, AB = "ABCDEF";
const gitter = (u = "") => `<rect x="34" y="28" width="296" height="176" rx="10" class="fgp rand"/>${[0, 1, 2, 3].map((j) => `<path class="lt" id="q${j}" d="M36 ${GY(j)}H328"/>${T(18, GY(j) + 5, j + 1, "mitte fett")}`).join("")}${[0, 1, 2, 3, 4, 5].map((i) => `<path class="lb" id="s${i}" d="M${GX(i)} 30V202"/>${T(GX(i), 19, AB[i], "mitte fett")}`).join("")}${u}`;

export default {
  einstieg: "Eine glatte Glasscheibe ohne einen einzigen Knopf, und trotzdem weiß das Handy, wo dein Finger ist. Der Trick dahinter hat mit einem Luftballon zu tun.",
  schaetz: { f: "Das Google Nexus 5, ein älteres Handy, zeigt rund zwei Millionen Bildpunkte. An wie vielen Stellen misst es, ob ein Finger da ist?", min: 0, max: 2000, schritt: 5, r: 405, e: "Stellen", w: "27 mal 15 sind 405. Warum so wenige reichen und dein Tipp trotzdem genau sitzt, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Warum merkt das Glas deinen Finger?",
      schritte: [
        {
          h: "Drücken brauchst du nicht",
          t: ["Probier es gleich aus: Streich mit der Fingerspitze ganz leicht über dein Handy. Es reagiert. Nimm dann den Fingerknöchel. Geht auch.",
            "Jetzt tipp mit dem hinteren Ende eines Plastikkulis, ruhig ein bisschen fester. Nichts passiert. Um Druck geht es also nicht. Dein Körper muss etwas haben, das dem Plastik fehlt."],
          g(el) {
            const s = bild(el, 340, 190, "Finger, Knöchel oder Kuli auf einem Handy", `<g class="zu"></g><g id="o"></g><path id="p" class="lt fett"/><rect x="30" y="138" width="280" height="40" rx="10" class="fl"/><rect id="d" x="42" y="143" width="256" height="15" rx="3"/>`);
            const z = zeile(el), D = [FINGER, `<path class="fc rand" d="M-60 -190L-46 -60Q-40 -4 0 0Q34 0 52 -30L150 -110L120 -150L46 -92L10 -190Z"/><path class="lt" d="M-14 -16Q0 -24 14 -16M-12 -28Q0 -35 12 -28"/>`, KULI];
            let o = 0, w = 1;
            const mal = () => { const an = o < 2; $(s, "#o").innerHTML = `<g transform="translate(170 138)">${D[o]}</g>`; setze($(s, "#d"), { class: an ? "fa" : "fnacht" }); const L = 10 + w * 12; setze($(s, "#p"), { d: w ? `M262 ${120 - L}V120M252 110L262 120L272 110` : "" }); z.innerHTML = an ? `${w < 2 ? "Kaum berührt" : "Fest gedrückt"}, und das Handy <b>reagiert</b>.` : `${w < 2 ? "Leicht berührt" : "Fest gedrückt"}, und das Handy merkt <b>nichts</b>.`; };
            wahl(el, ["Finger", "Knöchel", "Kuli"], (i) => { o = i; mal(); });
            regler(el, { name: "Druck", min: 0, max: 6, wert: 1, text: (x) => (x === 0 ? "nur berührt" : x < 2 ? "ganz leicht" : x < 5 ? "fest" : "sehr fest") }, (x) => { w = x; mal(); });
          },
        },
        {
          h: "Ladung zieht, ohne zu berühren",
          t: ["Kennst du den Trick mit dem Luftballon? Du reibst ihn an den Haaren und hältst ihn über den Kopf. Die Haare stehen auf, obwohl nichts sie berührt.",
            "Durch das Reiben ist der Ballon elektrisch geladen. Es gibt zwei Arten von <b>Ladung</b>, Plus und Minus, und sie ziehen einander an. Den Bereich rundherum, in dem das wirkt, nennt man <b>elektrisches Feld</b>. Ganz nah ist es am stärksten."],
          g(el) {
            const s = bild(el, 340, 236, "Luftballon über einem Kopf mit Haaren", `<g class="zu"></g><path class="fb rand" d="M108 262Q108 222 148 218H192Q232 222 232 262Z"/><circle cx="170" cy="182" r="43" class="fc rand"/><circle cx="155" cy="182" r="4" class="fl"/><circle cx="185" cy="182" r="4" class="fl"/><path class="lt dick" d="M156 202Q170 212 184 202"/><path id="h" class="lt dick"/><g id="e"></g><g id="b"><path class="fd rand" d="M0 -44C34 -44 42 -14 30 10C20 30 8 38 0 42C-8 38 -20 30 -30 10C-42 -14 -34 -44 0 -44Z"/><path class="fd rand" d="M-6 48L0 41L6 48Z"/>${minus(-14, -18)}${minus(12, -22)}${minus(0, 2)}${minus(-12, 18)}${minus(13, 15)}</g>`);
            const z = zeile(el), N = 11;
            regler(el, { name: "Ballon", min: 0, max: 10, wert: 0, text: (w) => (w < 3 ? "ganz nah" : w < 7 ? "ein Stück weg" : "weit weg") }, (w) => {
              const k = grenze(1 - w / 8, 0, 1) ** 1.3, by = 50 - w * 3; let d = "", e = "";
              setze($(s, "#b"), { transform: `translate(${170 + w * 12} ${by})` });
              for (let i = 0; i < N; i++) { const a = ((-160 + (140 * i) / (N - 1)) * Math.PI) / 180, x = 170 + 43 * Math.cos(a), y = 182 + 43 * Math.sin(a), r = i < N / 2 ? -1 : 1, lx = x + r * 20, ly = y + 15, hx = x + (170 - x) * 0.25, hy = y - 32, X = lx + (hx - lx) * k, Y = ly + (hy - ly) * k; d += `M${x.toFixed(1)} ${y.toFixed(1)}Q${(x + (1 - k) * r * 12).toFixed(1)} ${(y - 16).toFixed(1)} ${X.toFixed(1)} ${Y.toFixed(1)}`; if (i % 2) e += plus(X, Y); }
              setze($(s, "#h"), { d }); $(s, "#e").innerHTML = e;
              z.innerHTML = k > 0.5 ? "Der Ballon ist nah: Sein Minus <b>zieht das Plus</b> in den Haaren an." : k > 0 ? "Weiter weg wird der Zug schnell <b>schwächer</b>." : "Zu weit weg: Die Haare <b>bleiben liegen</b>.";
            });
          },
        },
        {
          h: "Unter dem Glas steckt derselbe Trick",
          t: ["Unter dem Glas liegen Leitungen, so fein, dass du sie nicht siehst. Schauen wir uns zwei davon an. Sie berühren einander nicht.",
            "In die erste schickt das Handy Ladung. Die wirkt wie der Ballon: Über den Spalt hinweg zieht sie in der zweiten Leitung Ladung an. Wie viel dort zusammenkommt, misst das Handy. Ein Teil des Feldes ragt dabei durch das Glas nach oben."],
          g(el) {
            const s = bild(el, 340, 200, "Zwei Leitungen unter dem Glas, Linien zeigen das Feld", `<rect width="340" height="200" class="fgp"/>${unten}<g id="l"></g><g id="d"></g>${T(170, 22, "Luft über dem Handy", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Ladung in Leitung 1", min: 0, max: 6, wert: 4, text: (w) => w }, (w) => { const [l, d] = feld(w); $(s, "#l").innerHTML = l; $(s, "#d").innerHTML = d; z.innerHTML = w ? `${w}-mal Minus links zieht <b>${w}-mal Plus</b> nach rechts.${w > 3 ? (w > 4 ? " Die äußeren Linien ragen über das Glas." : " Die äußerste Linie ragt über das Glas.") : ""}` : "Keine Ladung, kein Feld. <b>Rechts tut sich nichts.</b>"; });
            zeile(el, "Jede Linie zeigt, wer wen anzieht. Vereinfacht und stark vergrößert.");
          },
        },
        {
          h: "In dir kann Ladung rutschen",
          t: ["Jetzt kommt dein Körper ins Spiel. Er besteht zum großen Teil aus Wasser, in dem Salz gelöst ist. Darin kann sich Ladung bewegen, ähnlich wie in Metall. Man sagt: Der Körper <b>leitet</b>.",
            "Hältst du den Finger in ein elektrisches Feld, rutscht Ladung bis in die Fingerspitze. In Plastik sitzt sie fest. Da rührt sich nichts, egal wie fest du drückst."],
          g(el) {
            const s = bild(el, 340, 200, "Finger, Löffel oder Kuli über einer geladenen Leitung", `<g class="zu"></g><rect width="340" height="200" class="fgp"/><g id="o"></g><g id="p"></g><rect x="6" y="${GLAS}" width="328" height="28" class="fgp rand"/>${T(14, GLAS + 19, "Glas", "klein")}<rect x="121" y="152" width="98" height="21" rx="6" class="fp rand"/>${[0, 1, 2, 3, 4, 5].map((i) => minus(132.5 + i * 15, 162.5)).join("")}${T(170, 192, "Leitung 1", "klein mitte")}`);
            const z = zeile(el), D = [FINGER, LOEFFEL, KULI];
            const von = [[[-9, -98], [9, -84], [-8, -70], [9, -56], [-9, -44], [8, -30]], [[0, -102], [0, -86], [0, -70], [-8, -50], [9, -40], [-7, -26]], [[0, -102], [0, -86], [0, -70], [0, -54], [0, -38], [0, -22]]], nach = [[-9, -24], [9, -24], [0, -38], [-13, -11], [0, -9], [13, -11]];
            let o = 0, p = 0, alt = 0;
            const mal = () => { const k = o < 2 ? p * p * (3 - 2 * p) : 0; $(s, "#p").innerHTML = von[o].map(([x, y], i) => plus(170 + x + (nach[i][0] - x) * k, GLAS + y + (nach[i][1] - y) * k)).join(""); };
            lauf(el, (t) => { const d = t - alt; alt = t; if (p < 1) { p = Math.min(1, p + d * 0.7); mal(); } });
            wahl(el, ["Finger", "Löffel", "Kuli"], (i) => { o = i; p = ruhig() ? 1 : 0; $(s, "#o").innerHTML = `<g transform="translate(170 ${GLAS})">${D[i]}</g>`; mal(); z.innerHTML = ["Der Finger leitet: Das Plus <b>rutscht in die Spitze</b>.", "Auch Metall leitet: Das Plus <b>rutscht nach unten</b>.", "Plastik leitet nicht: Die Ladung <b>bleibt, wo sie ist</b>."][i]; });
            zeile(el, "Vereinfacht. Gezeichnet ist nur das Plus.");
          },
        },
        {
          h: "Der Finger nimmt sich einen Teil",
          t: ["Nun setzen wir alles zusammen. Dein Finger kommt ans Glas und steckt damit im Feld der ersten Leitung. Ein Teil der Anziehung geht jetzt zu ihm.",
            "Dieser Teil fehlt der zweiten Leitung. Dort kommt weniger Ladung zusammen als vorher, und genau das bemerkt das Handy. Die Ursache ist also dein Finger im Feld. Die Folge ist ein kleinerer Messwert."],
          g(el) {
            const s = bild(el, 340, 200, "Ein Finger nähert sich dem Glas und fängt Feldlinien ab", `<g class="zu"></g><rect width="340" height="200" class="fgp"/><g id="f">${FINGER}</g>${unten}<g id="l"></g><g id="d"></g>`);
            const z = zeile(el);
            regler(el, { name: "Abstand", min: 0, max: 16, wert: 16, text: (w) => (w === 0 ? "berührt" : w < 8 ? "knapp darüber" : "weiter weg") }, (w) => {
              const y = GLAS - w * 4.3, n = fang(y), [l, d] = feld(6, n, spitze(y)); setze($(s, "#f"), { transform: `translate(170 ${y})` }); $(s, "#l").innerHTML = l; $(s, "#d").innerHTML = d;
              z.innerHTML = n === 0 ? "In Leitung 2 kommt <b>alles</b> an: 6 von 6. Komm mit dem Finger näher." : n < 3 ? `Der Finger holt sich ${n}, in Leitung 2 bleiben <b>${6 - n} von 6</b>.` : "Nur mehr <b>3 von 6</b> in Leitung 2. Das Handy weiß: Da ist ein Finger.";
            });
            zeile(el, "Übertrieben gezeichnet. In echt fehlt nur ein kleiner Teil.");
          },
        },
      ],
      merk: "Unter dem Glas zieht Ladung andere Ladung an. Dein Finger leitet und holt sich einen Teil davon. Was dann fehlt, bemerkt das Handy.",
      frage: { f: "Du hast keinen Finger frei und nimmst einen Löffel. Mit welchem reagiert das Display am ehesten?", a: ["Mit einem aus Holz, fest aufgedrückt", "Mit einem aus Metall, leicht aufgesetzt", "Mit einem aus Plastik, vorher angewärmt"], r: 1, w: "Metall leitet, so wie dein Finger. Ladung kann aus deiner Hand durch den Löffel bis ans Glas rutschen. Druck und Wärme spielen keine Rolle." },
    },
    {
      titel: "Woher weiß es, wo er ist?",
      schritte: [
        {
          h: "Viele Leitungen bilden ein Gitter",
          t: ["In Teil 1 waren es zwei Leitungen: Kommt ein Finger, sammelt sich in der zweiten weniger Ladung. In Wahrheit liegen unter dem Glas viele davon, die einen quer, die anderen längs.",
            "Zusammen sehen sie aus wie das karierte Blatt bei Schiffe versenken. Wo sich zwei Leitungen kreuzen, ohne sich zu berühren, passiert genau das aus Teil 1. Jede Kreuzung ist also ein eigener kleiner Fühler."],
          g(el) {
            const q = (u, v) => `${(10 + 164 * u + 52 * (1 - v)).toFixed(1)} ${(54 * v).toFixed(1)}`, platte = (k, m = "") => `<path class="${k}" d="M${q(0, 0)}L${q(1, 0)}L${q(1, 1)}L${q(0, 1)}Z"${m}/>`;
            const reihe = (n, f) => Array.from({ length: n }, (_, i) => f((i + 0.5) / n)).join("");
            const s = bild(el, 340, 214, "Schichten eines Touchscreens, auseinandergezogen", `
              <g class="e">${platte("fnacht rand")}<g class="voll">${[0, 1, 2, 3, 4, 5].map((i) => { const u = 0.1 + (i % 3) * 0.3, v = 0.14 + Math.floor(i / 3) * 0.42; return `<path class="fp" d="M${q(u, v)}L${q(u + 0.2, v)}L${q(u + 0.2, v + 0.3)}L${q(u, v + 0.3)}Z"/>`; }).join("")}</g>${T(236, 34, "Bild")}</g>
              <g class="e">${platte("fgp rand", ' fill-opacity=".45"')}<path class="lt dick" d="${reihe(4, (v) => `M${q(0, v)}L${q(1, v)}`)}"/>${T(236, 34, "quer")}</g>
              <g class="e">${platte("fgp rand", ' fill-opacity=".45"')}<path class="lb dick" d="${reihe(6, (u) => `M${q(u, 0)}L${q(u, 1)}`)}"/>${T(236, 34, "längs")}</g>
              <g class="e">${platte("fd rand", ' fill-opacity=".5"')}<path class="lp dick" d="M${q(0.12, 0.62)}L${q(0.3, 0.2)}M${q(0.2, 0.7)}L${q(0.36, 0.3)}"/>${T(236, 34, "Glas")}</g>`);
            const z = zeile(el);
            regler(el, { name: "Auseinanderziehen", min: 0, max: 100, wert: 75, text: (w) => (w < 15 ? "zusammen" : w < 70 ? "ein Stück" : "ganz") }, (w) => {
              const d = 2 + w * 0.46, u = 107 + 1.5 * d;
              $$(s, ".e").forEach((g, i) => { setze(g, { transform: `translate(0 ${(u - i * d - 27).toFixed(1)})`, opacity: i === 1 || i === 2 ? grenze((w - 4) / 22, 0, 1) : 1 }); setze($(g, "text"), { opacity: d > 20 || i === 3 ? 1 : 0 }); });
              z.innerHTML = w < 15 ? "Zusammengebaut siehst du nur das Bild." : "Zwischen Bild und Glas liegen die Leitungen: eine Schicht <b>quer</b>, eine <b>längs</b>.";
            });
            zeile(el, "Schematisch. In echt ist alles hauchdünn und oft in den Bildschirm eingebaut.");
          },
        },
        {
          h: "Jede Kreuzung hat eine Adresse",
          t: ["Bei Schiffe versenken sagst du C3, und alle wissen, welches Feld gemeint ist. Der Buchstabe steht für die Spalte, die Zahl für die Zeile.",
            "Genauso macht es das Handy. Fehlt an einer Kreuzung Ladung, weiß es sofort, welche zwei Leitungen sich dort treffen. Damit kennt es auch die Stelle auf dem Glas. Tipp ins Gitter und schau dir die Adressen an."],
          g(el) {
            const s = bild(el, 340, 210, "Gitter mit Spalten A bis F und Zeilen 1 bis 4 zum Antippen", gitter(`<g id="f"></g>${[0, 1, 2, 3].map((j) => [0, 1, 2, 3, 4, 5].map((i) => `<g class="k" aria-label="Kreuzung ${AB[i]}${j + 1}"><rect x="${GX(i) - 24}" y="${GY(j) - 21}" width="48" height="42" fill="none" pointer-events="all"/><circle cx="${GX(i)}" cy="${GY(j)}" r="5" class="fl"/></g>`).join("")).join("")}`));
            const z = zeile(el);
            const nimm = (n) => {
              const i = n % 6, j = Math.floor(n / 6);
              [0, 1, 2, 3].forEach((k) => setze($(s, `#q${k}`), { class: k === j ? "lt fett" : "lt" })); [0, 1, 2, 3, 4, 5].forEach((k) => setze($(s, `#s${k}`), { class: k === i ? "lb fett" : "lb" }));
              $(s, "#f").innerHTML = `<circle cx="${GX(i)}" cy="${GY(j)}" r="21" class="fc rand"/>`;
              z.innerHTML = `Spalte ${AB[i]}, Zeile ${j + 1}: Der Finger liegt auf <b>${AB[i]}${j + 1}</b>.`;
            };
            tippbar(s, ".k", nimm); nimm(14);
            zeile(el, "Der Kreis ist die Fingerkuppe von oben.");
          },
        },
        {
          h: "Gefragt wird Zeile für Zeile",
          t: ["Wie merkt das Handy, an welcher Kreuzung etwas fehlt? Es geht der Reihe nach. Zuerst bekommt nur die Querleitung 1 Ladung, und alle Längsleitungen werden gemessen. Dann ist Querleitung 2 dran, und so weiter.",
            "Unten angekommen, fängt es oben wieder an, viele Male pro Sekunde. Weil jede Kreuzung einzeln drankommt, stören auch zwei Finger nicht. Jeder hat seine eigene Adresse."],
          g(el) {
            const s = bild(el, 340, 268, "Gitter, das Zeile für Zeile abgefragt wird, darunter die Messwerte der Spalten", `${gitter(`<g id="f"></g>`)}${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${GX(i) - 11}" y="214" width="22" height="48" rx="3" class="fd rand"/><rect id="m${i}" x="${GX(i) - 11}" width="22" rx="3"/>`).join("")}`);
            const z = zeile(el), FI = [[2, 2], [4, 1]];
            let n = 1, r = 2;
            const mal = () => {
              const da = FI.slice(0, n), weg = da.filter((f) => f[1] === r - 1).map((f) => f[0]);
              $(s, "#f").innerHTML = da.map(([i, j]) => `<circle cx="${GX(i)}" cy="${GY(j)}" r="19" class="fc rand"/>`).join("") + [0, 1, 2, 3, 4].map((i) => minus(GX(i) + 24, GY(r - 1))).join("");
              [0, 1, 2, 3].forEach((k) => setze($(s, `#q${k}`), { class: k === r - 1 ? "lt fett" : "lt" }));
              [0, 1, 2, 3, 4, 5].forEach((i) => { const h = weg.includes(i) ? 20 : 48; setze($(s, `#m${i}`), { y: 262 - h, height: h, class: `${weg.includes(i) ? "fa" : "fb"} rand` }); });
              z.innerHTML = weg.length ? `Zeile ${r} ist dran, in Spalte ${AB[weg[0]]} kommt weniger an: Finger auf <b>${AB[weg[0]]}${r}</b>.` : `Zeile ${r} ist dran, überall kommt gleich viel an: <b>kein Finger</b> in dieser Zeile.`;
            };
            regler(el, { name: "Diese Zeile bekommt Ladung", min: 1, max: 4, wert: 1, text: (w) => w }, (w) => { r = w; mal(); });
            wahl(el, ["1 Finger", "2 Finger"], (i) => { n = i + 1; mal(); });
            zeile(el, "Die Säulen zeigen, wie viel in jeder Spalte ankommt. Vereinfacht.");
          },
        },
        {
          h: "Ein Finger stört mehrere zugleich",
          t: ["Bei Schiffe versenken gibt es nur Treffer oder Wasser. Hier gibt es auch halbe Treffer. Denn eine Fingerkuppe ist breiter als der Abstand zwischen zwei Leitungen. Sie stört also mehrere Kreuzungen auf einmal.",
            "Am meisten Ladung fehlt dort, wo der Finger am nächsten ist. Ein Stück daneben fehlt nur ein bisschen. Das klingt ungenau, ist aber ein Glück. Warum, siehst du im nächsten Schritt."],
          g(el) {
            const s = bild(el, 340, 210, "Finger auf dem Gitter, Punkte zeigen, wo wie viel Ladung fehlt", gitter(`<g id="f"></g>`));
            const z = zeile(el); let x = 2.3, y = 1.4;
            const mal = () => {
              const v = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) v.push([i, j, Math.max(0, 1 - ((x - i) ** 2 + (y - j) ** 2) / 1.7) ** 1.4]);
              $(s, "#f").innerHTML = `<circle cx="${GX(x).toFixed(1)}" cy="${GY(y).toFixed(1)}" r="38" class="fc rand" fill-opacity=".55"/><g class="voll">${v.map(([i, j, k]) => `<circle cx="${GX(i)}" cy="${GY(j)}" r="${(k ? 4 + 12 * k : 3).toFixed(1)}" class="${k ? "fa rand" : "fl"}"/>`).join("")}</g>`;
              const n = v.filter((k) => k[2] > 0).length, m = v.reduce((a, b) => (b[2] > a[2] + 1e-6 ? b : a)), gl = v.filter((k) => m[2] - k[2] < 0.03).length;
              z.innerHTML = `<b>${n} Kreuzungen</b> sind gestört, ${gl > 1 ? `${gl} davon gleich stark` : `am stärksten ${AB[m[0]]}${m[1] + 1}`}.`;
            };
            regler(el, { name: "Nach rechts", min: 0.5, max: 4.5, schritt: 0.1, wert: 2.3, text: () => "" }, (w) => { x = w; mal(); });
            regler(el, { name: "Nach unten", min: 0.5, max: 2.5, schritt: 0.1, wert: 1.4, text: () => "" }, (w) => { y = w; mal(); });
            zeile(el, "Je größer der Punkt, desto mehr Ladung fehlt dort. Vereinfachtes Beispiel.");
          },
        },
        {
          h: "Dazwischen wird gerechnet",
          t: ["Beim Google Nexus 5 liegen die Leitungen rund vier Millimeter auseinander. Trotzdem erkennt das Handy auch Stellen dazwischen. Es vergleicht nämlich, wie viel Ladung wo fehlt.",
            "Fehlt bei C und D gleich viel, liegt der Finger genau in der Mitte. Fehlt bei C dreimal so viel wie bei D, liegt er näher bei C. Gerade weil der Finger breit ist und mehrere Leitungen stört, geht diese Rechnung auf."],
          g(el) {
            const C = 130, D = 210, s = bild(el, 340, 234, "Finger zwischen zwei Leitungen, daneben wie viel Ladung jeweils fehlt", `<rect x="20" y="26" width="300" height="128" rx="10" class="fgp rand"/><path class="lb fett" d="M${C} 28V152M${D} 28V152"/>${T(C, 19, "C", "mitte fett")}${T(D, 19, "D", "mitte fett")}<circle id="f" cy="90" r="60" class="fc rand" fill-opacity=".7"/><path id="k" class="lt fett"/>${[C, D].map((x, i) => `<rect x="${x - 34}" y="166" width="68" height="44" rx="4" class="fd rand"/><rect id="b${i}" x="${x - 34}" width="68" rx="4" class="fa rand"/><text id="t${i}" x="${x}" y="228" class="klein mitte"></text>`).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Finger", min: 0, max: 20, wert: 5, text: () => "" }, (w) => {
              const r = w * 2, l = 40 - r, x = C + (w / 20) * (D - C), mm = w / 5; setze($(s, "#f"), { cx: x }); setze($(s, "#k"), { d: `M${x - 10} 80L${x + 10} 100M${x + 10} 80L${x - 10} 100` });
              [l, r].forEach((v, i) => { const h = Math.max(0.1, v * 1.1); setze($(s, `#b${i}`), { y: 210 - h, height: h }); $(s, `#t${i}`).textContent = `es fehlt ${v}`; });
              z.innerHTML = w === 0 ? "Nur bei C fehlt etwas: Der Finger liegt <b>genau auf C</b>." : w === 20 ? "Nur bei D fehlt etwas: Der Finger liegt <b>genau auf D</b>." : w === 10 ? "Gleich viel auf beiden Seiten: <b>genau in der Mitte</b>." : `${l} zu ${r}, also näher bei <b>${w < 10 ? "C" : "D"}</b>: berechnet ${zahl(w < 10 ? mm : 4 - mm, 1)} mm daneben.`;
            });
            zeile(el, "Vereinfachtes Rechenbeispiel. Das Kreuz ist die berechnete Stelle.");
          },
        },
      ],
      merk: "Längs- und Querleitungen bilden ein Gitter, und jede Kreuzung hat eine Adresse wie bei Schiffe versenken. Weil ein Finger mehrere stört, lässt sich die Stelle dazwischen ausrechnen.",
      frage: { f: "An den Kreuzungen C3 und C4 fehlt genau gleich viel Ladung, sonst kaum wo. Wo liegt der Finger am ehesten?", a: ["Auf C, zwischen den Zeilen 3 und 4", "Auf C3, denn das wird zuerst gemessen", "Nirgends, das müssen zwei Finger sein"], r: 0, w: "Gleich viel auf beiden Seiten heißt: genau in der Mitte. Ein Finger ist breit genug, um beide Kreuzungen zu stören." },
    },
    {
      titel: "Warum geht es mit Handschuhen nicht?",
      schritte: [
        {
          h: "Wolle hält den Finger auf Abstand",
          t: ["Erinnere dich an den Luftballon aus Teil 1. Hältst du ihn weiter weg, legen sich die Haare wieder hin. Auch das Feld über dem Handy reicht nur ein kleines Stück weit.",
            "Steckt dein Finger in dicker Wolle, kommt er nicht mehr nah genug heran. Er holt sich dann fast keine Ladung. So kleine Änderungen übergeht das Handy, sonst würde es bei jeder Störung reagieren."],
          g(el) {
            const s = bild(el, 340, 200, "Finger im Handschuh über dem Glas", `<g class="zu"></g><rect width="340" height="200" class="fgp"/><g id="h" fill-opacity=".6"></g><g id="f">${FINGER}</g>${unten}<g id="l"></g><g id="d"></g>`);
            const z = zeile(el);
            regler(el, { name: "Wolle", min: 0, max: 50, wert: 50, text: (w) => (w < 3 ? "keine" : w < 12 ? "hauchdünn" : w < 26 ? "dünn" : w < 36 ? "mittel" : "dick") }, (w) => {
              const t = w < 3 ? 0 : w, y = GLAS - t, n = fang(y), [l, d] = feld(6, n, spitze(y)); $(s, "#h").innerHTML = t ? `<g transform="translate(170 ${GLAS})">${handschuh(t)}</g>` : ""; setze($(s, "#f"), { transform: `translate(170 ${y})` }); $(s, "#l").innerHTML = l; $(s, "#d").innerHTML = d;
              z.innerHTML = n > 2 ? `${t ? "Der Finger ist noch nah genug" : "Bloße Haut"}: Er holt sich 3 von 6. <b>Erkannt.</b>` : n > 1 ? "Er holt sich nur mehr 2 von 6. Jetzt wird es <b>unsicher</b>." : "Er holt sich nur mehr 1 von 6. Dem Handy ist das <b>zu wenig</b>.";
            });
            zeile(el, "Schematisch und stark vergrößert.");
          },
        },
        {
          h: "Die Wolle selbst bemerkt niemand",
          t: ["Aber der Handschuh liegt doch direkt am Glas. Warum reicht das nicht? Weil Wolle nicht leitet. In ihr sitzt Ladung fest, genau wie im Plastikkuli aus Teil 1.",
            "Der Handschuh kann sich also keine Ladung holen. Das Feld geht durch ihn hindurch, fast als wäre er Luft. Leg einen leeren Wollhandschuh auf dein Handy: Es merkt nichts davon."],
          g(el) {
            const s = bild(el, 340, 200, "Leerer Handschuh oder bloßer Finger über dem Glas", `<g class="zu"></g><rect width="340" height="200" class="fgp"/><g id="f"></g>${unten}<g id="l"></g><g id="d"></g>`);
            const z = zeile(el); let o = 0, w = 0;
            const mal = () => {
              const y = GLAS - w * 4.3, n = o ? fang(y) : 0, [l, d] = feld(6, n, spitze(y)); $(s, "#f").innerHTML = `<g transform="translate(170 ${y})" ${o ? "" : 'fill-opacity=".6"'}>${o ? FINGER : handschuh(26)}</g>`; $(s, "#l").innerHTML = l; $(s, "#d").innerHTML = d;
              z.innerHTML = o ? (n ? `Der Finger holt sich <b>${n} von 6</b>.` : "Zu weit weg, es kommt <b>alles</b> an.") : `Der leere Handschuh ${w ? "kommt näher" : "liegt am Glas"}, und in Leitung 2 kommt trotzdem <b>alles</b> an.`;
            };
            wahl(el, ["Nur Wolle", "Nur Finger"], (i) => { o = i; mal(); });
            regler(el, { name: "Abstand", min: 0, max: 14, wert: 0, text: (x) => (x === 0 ? "berührt" : x < 7 ? "knapp darüber" : "weiter weg") }, (x) => { w = x; mal(); });
            zeile(el, "Schematisch. Ganz ohne Wirkung ist Wolle nicht, aber es ist sehr wenig.");
          },
        },
        {
          h: "Ein Metallfaden baut die Brücke",
          t: ["Es gibt Handschuhe, mit denen es klappt. In ihren Fingerspitzen steckt ein feiner Faden, der leitet, zum Beispiel aus Stahl. Innen berührt er deine Haut, außen das Glas.",
            "Jetzt kann Ladung vom Finger durch den Faden bis ans Glas rutschen. Für das Feld ist das fast so, als wäre dein Finger selbst dort. Der Abstand ist noch da, aber überbrückt."],
          g(el) {
            const t0 = 44, s = bild(el, 340, 200, "Finger im Handschuh, mit oder ohne leitenden Faden", `<g class="zu"></g><rect width="340" height="200" class="fgp"/><g transform="translate(170 ${GLAS})" fill-opacity=".6">${handschuh(t0)}</g><g transform="translate(170 ${GLAS - t0})">${FINGER}</g><path id="m" class="lt fett" d="M170 ${GLAS - t0 - 3}C146 ${GLAS - t0 + 10} 194 ${GLAS - t0 + 16} 172 ${GLAS - t0 + 24}S150 ${GLAS - 10} 150 ${GLAS - 4}H190"/>${unten}<g id="l"></g><g id="d"></g><g id="p"></g>`);
            const z = zeile(el); let an = 0, p = 1, alt = 0;
            const Z = [[150, GLAS - 8], [170, GLAS - 9], [190, GLAS - 8]], mal = () => {
              const fertig = an && p >= 1, [l, d] = an ? feld(6, fertig ? 3 : 1, fertig ? Z : spitze(GLAS - t0)) : feld(6, 1, spitze(GLAS - t0)); $(s, "#l").innerHTML = l; $(s, "#d").innerHTML = d; setze($(s, "#m"), { opacity: an });
              $(s, "#p").innerHTML = an && !fertig ? [0, 1, 2].map((i) => { const k = grenze(p * 1.6 - i * 0.3, 0, 1); return plus(170 + Math.sin(k * 6) * 8, GLAS - t0 - 8 + k * (t0 - 1)); }).join("") : "";
              z.innerHTML = !an ? "Nur Wolle: Der Finger holt sich 1 von 6. <b>Zu wenig.</b>" : fertig ? "Die Ladung ist durch den Faden ans Glas gerutscht: 3 von 6. <b>Erkannt.</b>" : "Plus rutscht durch den Faden <b>nach unten</b>.";
            };
            lauf(el, (t) => { const d = t - alt; alt = t; if (p < 1) { p = Math.min(1, p + d * 0.6); mal(); } });
            wahl(el, ["Nur Wolle", "Mit Faden"], (i) => { an = i; p = ruhig() ? 1 : 0; if (!i) p = 1; mal(); });
            zeile(el, "Schematisch. In echt ist der Faden in den Stoff eingestrickt.");
          },
        },
        {
          h: "Wasser kann Finger spielen",
          t: ["Es geht auch umgekehrt: Manchmal tippt das Handy im Regen wie von selbst, obwohl kein Finger in der Nähe ist. Auch das kannst du jetzt erklären.",
            "Regenwasser leitet nämlich auch, nur schwächer als du. Ein dünner Film liegt direkt am Glas und kann dort Ladung wegziehen. Für das Handy sieht das aus wie ein Finger. Viele Handys messen deshalb auf zwei verschiedene Arten und können so einen Großteil der Nässe ausblenden."],
          g(el) {
            const s = bild(el, 340, 200, "Ein dünner Wasserfilm auf dem Glas", `<g class="zu"></g><rect width="340" height="200" class="fgp"/><path id="w" class="rand" fill="#8CCBF0"/>${unten}<g id="l"></g><g id="d"></g>`);
            const z = zeile(el);
            regler(el, { name: "Wasserfilm", min: 0, max: 10, wert: 9, text: (w) => (w === 0 ? "keiner" : w < 4 ? "winzig" : w < 8 ? "klein" : "groß") }, (w) => {
              const b = 10 + w * 7, h = Math.min(18, 7 + w * 3), n = w < 4 ? 0 : w < 6 ? 1 : w < 8 ? 2 : 3, [l, d] = feld(6, n, [[170 - b * 0.45, GLAS - 8], [170, GLAS - 8], [170 + b * 0.45, GLAS - 8]]);
              setze($(s, "#w"), { d: w ? `M${170 - b} ${GLAS}C${170 - b - 3} ${GLAS - h * 1.25} ${170 + b + 3} ${GLAS - h * 1.25} ${170 + b} ${GLAS}Z` : "" }); $(s, "#l").innerHTML = l; $(s, "#d").innerHTML = d;
              z.innerHTML = w === 0 ? "Trockenes Glas: In Leitung 2 kommt <b>alles</b> an." : n === 0 ? "So wenig Wasser <b>fällt nicht auf</b>." : n < 3 ? `Der Film holt sich <b>${n} von 6</b>. Noch ist das wenig.` : "Der Film holt sich 3 von 6, <b>so viel wie ein Finger</b>.";
            });
            zeile(el, "Vereinfachtes Beispiel mit der Messung aus Teil 1. Dicke Tropfen stören auch, aber auf andere Weise.");
          },
        },
        {
          h: "Zwei Fragen genügen",
          t: ["Jetzt kannst du selbst vorhersagen, was am Handy funktioniert. Frag erstens: Leitet da etwas? Zweitens: Kommt das, was leitet, nah genug ans Glas?",
            "Nur wenn beides stimmt, fehlt genug Ladung, und das Handy reagiert. Tipp die vier Dinge an und rate vorher mit. Der Touchstift hat eine weiche, breite Spitze, die leitet."],
          g(el) {
            const X = [44, 128, 212, 296], D = [FINGER, `<g fill-opacity=".6">${handschuh(36)}</g><g transform="translate(0 -36)">${FINGER}</g>`, KULI, STIFT], A = [[1, 1], [1, 0], [0, 1], [1, 1]];
            const s = bild(el, 340, 232, "Vier Dinge zum Antippen, darunter zwei Fragen", `<g class="zu"></g>${X.map((x, i) => `<g class="o"><rect x="${x - 42}" y="0" width="84" height="172" class="fgp" stroke="none"/><g class="d">${D[i]}</g>${T(x, 168, ["Finger", "Fäustling", "Plastikkuli", "Touchstift"][i], "klein mitte")}</g>`).join("")}<rect x="4" y="132" width="332" height="20" rx="6" class="fl"/><rect id="an" y="136" width="64" height="11" rx="3" class="fa" opacity="0"/>
              ${["Leitet etwas?", "Nah genug?"].map((t, i) => `<circle id="k${i}" cx="${20 + i * 172}" cy="206" r="12" class="fd rand"/><path id="h${i}" class="lt dick" transform="translate(${20 + i * 172} 206)"/>${T(40 + i * 172, 211, t)}`).join("")}`);
            const z = zeile(el), g = $$(s, ".o"); let dran = -1; const tief = [0, 0, 0, 0];
            const mal = () => g.forEach((k, i) => setze($(k, ".d"), { transform: `translate(${X[i]} ${(108 + 24 * tief[i]).toFixed(1)})` }));
            lauf(el, () => { let neu = 0; tief.forEach((v, i) => { const h = i === dran ? 1 : 0; if (v !== h) { tief[i] = Math.abs(h - v) < 0.01 ? h : v + (h - v) * 0.18; neu = 1; } }); if (neu) mal(); });
            const nimm = (i) => {
              dran = i; if (ruhig()) tief.forEach((_, k) => { tief[k] = k === i ? 1 : 0; }); mal(); const ok = A[i][0] && A[i][1];
              A[i].forEach((v, k) => { setze($(s, `#k${k}`), { class: `${v ? "fb" : "fd"} rand` }); setze($(s, `#h${k}`), { d: v ? "M-6 0L-1 5L6 -5" : "M-5 -5L5 5M5 -5L-5 5" }); });
              setze($(s, "#an"), { x: X[i] - 32, opacity: ok ? 1 : 0 });
              z.innerHTML = ["<b>Klappt.</b> Der Finger leitet und berührt das Glas.", "<b>Klappt nicht.</b> Der Finger leitet, aber die Wolle hält ihn zu weit weg.", "<b>Klappt nicht.</b> Der Kuli ist nah genug, aber Plastik leitet nicht.", "<b>Klappt.</b> Die Spitze leitet und liegt breit am Glas."][i];
            };
            tippbar(s, ".o", nimm); mal(); z.innerHTML = "Was erkennt das Handy? <b>Tipp etwas an.</b>";
          },
        },
      ],
      paare: [["Elektrisches Feld", "Wirkt ein kleines Stück durch das Glas hinaus"], ["Gitter", "Gibt jeder Kreuzung eine Adresse"], ["Wollhandschuh", "Leitet nicht und hält den Finger fern"], ["Metallfaden", "Bringt Ladung vom Finger bis ans Glas"]],
      merk: "Das Handy erkennt nur, was leitet und nah genug ist. Dicke Wolle leitet nicht und hält den Finger fern. Ein Metallfaden in der Fingerspitze überbrückt den Abstand.",
      frage: { f: "Es regnet. Du steckst das Handy in ein hauchdünnes Plastiksackerl und tippst von außen mit dem bloßen Finger. Klappt das?", a: ["Nein, denn Plastik leitet ja nicht", "Ja, aber nur mit sehr viel Druck", "Ja, der Finger ist nah genug"], r: 2, w: "Das Sackerl leitet zwar nicht, aber das muss es auch nicht. Es ist so dünn, dass dein Finger trotzdem im Feld steckt." },
    },
  ],
  quellen: [
    ["Le u. a.: A Smartphone Prototype for Touch Interaction on the Whole Device Surface (Nexus 5: 27 mal 15 Messpunkte)", "https://www.medien.ifi.lmu.de/pubdb/publications/pub/le2017asmartphone/le2017asmartphone.pdf"],
    ["Popular Science: Why Does A Drop Of Water Confuse My Touchscreen?", "https://www.popsci.com/why-does-drop-water-confuse-my-touchscreen/"],
    ["DropleX: Liquid sensing on tablet touchscreens (dünner Film und dicker Tropfen)", "https://arxiv.org/pdf/2511.02694"],
    ["MediaDevil: How Do Touchscreen Gloves Actually Work?", "https://mediadevil.com/blogs/guides/how-do-touchscreen-gloves-actually-work-and-why-cheap-ones-stop-working"],
    ["Wikipedia: Capacitive sensing", "https://en.wikipedia.org/wiki/Capacitive_sensors"],
    ["Zahlen zwischen C und D: eigene Rechnung", ""],
  ],
};
