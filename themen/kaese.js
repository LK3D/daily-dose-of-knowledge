import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, wuerfel, grenze, T } from "../grafik.js";

export const karte = {
  id: "kaese", kat: "gemacht", titel: "Wie wird aus Milch Käse?", kurz: "Käse",
  deckel: `<path class="fc rand" d="M14 108L126 40C162 48 186 76 186 108V162H14Z"/><path class="fa rand" d="M126 40C162 48 186 76 186 108V162H172V108C172 82 150 58 114 47Z"/><path class="lt" d="M14 108H172"/><circle cx="56" cy="136" r="15" class="fp rand"/><circle cx="106" cy="126" r="10" class="fp rand"/><circle cx="142" cy="143" r="12" class="fp rand"/><ellipse cx="112" cy="80" rx="20" ry="11" class="fp rand"/><ellipse cx="66" cy="94" rx="11" ry="6" class="fp rand"/>`,
};

/* ---- Bausteine, die überall gleich aussehen: Eiweiß a, Wasser und Molke b, Käse c, Fett und Salz p ---- */
const f1 = (v) => Number(v).toFixed(1);
// Eiweißkügelchen mit oder ohne Härchen
const kugel = (x, y, r = 24, haar = 1, h = 14) => `<g transform="translate(${f1(x)} ${f1(y)})">${haar ? `<path class="lt dick" d="${Array.from({ length: 16 }, (_, i) => { const w = (i * Math.PI) / 8, c = Math.cos(w), q = Math.sin(w); return `M${f1(r * c)} ${f1(r * q)}L${f1((r + h) * c)} ${f1((r + h) * q)}`; }).join("")}"/>` : ""}<circle r="${r}" class="fa rand ${r < 12 ? "voll" : ""}"/></g>`;
const fett = (x, y, r) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" class="fp rand ${r < 12 ? "voll" : ""}"/>`;
const tropfen = (x, y, g = 1) => `<path transform="translate(${f1(x)} ${f1(y)}) scale(${g})" class="fb rand" d="M0 -11C8 -2 8 8 0 8S-8 -2 0 -11Z"/>`;
const wellen = (y, x0 = 20, x1 = 320) => `<path class="ld" d="M${x0} ${y}${"q8 -6 16 0t16 0".repeat(Math.floor((x1 - x0) / 32))}"/>`;
// Kette aus Bausteinen. n Perlen, alle "stueck" Perlen ist ein Schnitt, dort klafft eine Lücke.
const kette = (x, y, n, stueck, k, abstand = 15, r = 6.5) => { let a = ""; const P = Array.from({ length: n }, (_, i) => { const t = Math.floor(i / stueck), frei = stueck < n; return [x + i * abstand + (frei ? (t % 2 ? 2 : -2) : 0), y + 7 * Math.sin(i * 0.9) + (frei ? (t % 2 ? 8 : -8) : 0)]; }); P.forEach((p, i) => { if (i && Math.floor(i / stueck) === Math.floor((i - 1) / stueck)) a += `M${f1(P[i - 1][0])} ${f1(P[i - 1][1])}L${f1(p[0])} ${f1(p[1])}`; }); return `<path class="lt dick" d="${a || "M0 0"}"/><g class="voll">${P.map((p) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" class="f${k} rand"/>`).join("")}</g>`; };

export default {
  einstieg: "Milch rinnt dir aus dem Glas, Käse kannst du schneiden. Dazwischen kommt kein Mehl und kein Kleber dazu. Was macht die Milch fest, und wo kommen die Löcher her?",
  schaetz: { f: "Wie viele Liter Milch braucht man für ein Kilo Hartkäse?", min: 1, max: 30, schritt: 1, r: 13, e: "Liter", w: "Es sind rund 13 Liter. Der größte Teil davon rinnt wieder heraus. Wie das geht, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Wie wird flüssige Milch fest?",
      schritte: [
        {
          h: "Milch ist Wasser, in dem etwas schwimmt",
          t: ["Milch sieht aus, als wäre sie überall gleich. Das stimmt nur für unser Auge. Sie besteht zum größten Teil aus Wasser, und darin schwimmen winzige Dinge.",
            "Zwei davon sind für Käse wichtig: Tröpfchen aus Fett und noch viel kleinere Kügelchen aus <b>Eiweiß</b>. Solange alles frei herumschwimmt, ist die Milch flüssig. Käse machen heißt: Diese Teile müssen zusammenhalten, und ein Teil vom Wasser muss weg."],
          g(el) {
            const s = bild(el, 340, 204, "Milchglas, daneben ein vergrößerter Blick in die Milch", `<path class="fp rand" d="M24 66H104L96 178H32Z"/><path class="lt dick" d="M20 34H108L96 180H32Z"/><path class="lt" d="M78 104L158 52M78 112L168 166"/><circle cx="78" cy="108" r="6" class="lt dick"/><clipPath id="kaese-lupe"><circle cx="236" cy="102" r="90"/></clipPath><circle cx="236" cy="102" r="90" class="fp"/><g id="i" clip-path="url(#kaese-lupe)"></g><circle cx="236" cy="102" r="90" class="lt fett"/>`);
            const z = zeile(el), r = wuerfel(11), streu = (n, weit) => { const P = []; for (let i = 0; i < 4000 && P.length < n; i++) { const x = 152 + r() * 168, y = 18 + r() * 168; if (P.every((p) => Math.hypot(p[0] - x, p[1] - y) > weit)) P.push([x, y, r()]); } return P; };
            const klein = streu(46, 21), gross = [[196, 72, 30], [284, 136, 36]], ei = streu(40, 23).filter(([x, y]) => gross.every(([a, b, q]) => Math.hypot(a - x, b - y) > q + 12));
            const blau = `<rect x="140" y="6" width="200" height="200" class="fb" opacity=".35"/>`;
            wahl(el, ["Auge", "Mikroskop", "Noch näher"], (i) => {
              $(s, "#i").innerHTML = i === 0 ? "" : i === 1 ? blau + klein.map(([x, y, q]) => fett(x, y, f1(4 + q * 5))).join("") : blau + gross.map((g) => fett(...g)).join("") + ei.map(([x, y]) => kugel(x, y, 7, 0)).join("") + gross.map(([x, y]) => T(x, y + 5, "Fett", "mitte")).join("");
              z.innerHTML = ["Mit freiem Auge: <b>überall gleich</b>.", "Jetzt siehst du <b>Fetttröpfchen</b>, die im Wasser schwimmen.", "Dazwischen schwimmen noch kleinere Kügelchen: das <b>Eiweiß</b>."][i];
            });
            zeile(el, "Schematisch. In echter Milch ist auch Zucker gelöst.");
          },
        },
        {
          h: "Die Kügelchen halten Abstand",
          t: ["Warum kleben die Eiweißkügelchen nicht von selbst zusammen? Denk an ein volles Schwimmbecken, in dem jeder einen Schwimmreifen trägt. Die Leute stoßen ständig zusammen, aber nur mit den Reifen. An den Händen nehmen können sie sich so nicht.",
            "Die Eiweißkügelchen haben auch so einen Reifen. Er besteht aus feinen Härchen, die rundherum abstehen. Sie schieben jedes andere Kügelchen weg. Deshalb bleibt Milch flüssig."],
          g(el) {
            const s = bild(el, 340, 150, "Zwei Eiweißkügelchen mit Härchen im Wasser", `<rect y="14" width="340" height="122" class="fb" opacity=".35"/>${wellen(30, 24)}${wellen(122, 40)}<g id="k"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zusammenschieben", min: 0, max: 100, wert: 30, text: (w) => (w < 42 ? "noch weit weg" : "sie berühren sich") }, (w) => {
              const re = 288 - w * 1.34, li = Math.min(144, re - 88);
              $(s, "#k").innerHTML = kugel(li, 76, 26, 1, 17) + kugel(re, 76, 26, 1, 17);
              z.innerHTML = re - 88 > 144 ? "Schieb das rechte Kügelchen näher heran." : "Die Härchen stoßen an. Das linke <b>weicht aus</b>, die Kugeln selbst berühren sich nie.";
            });
          },
        },
        {
          h: "Lab schneidet die Härchen ab",
          t: ["Jetzt gibt der Käser ein paar Tropfen <b>Lab</b> in die warme Milch. Lab wirkt wie eine winzige Schere, die nur diese Härchen abschneidet. Im Becken hieße das: Allen werden die Schwimmreifen weggenommen.",
            "Nun kommen sich die Kügelchen ganz nahe und haften aneinander. Lab stammt ursprünglich aus dem Magen von Kälbern, denn dort macht es die getrunkene Milch fest. Heute stellt man es meist mit Mikroben her."],
          g(el) {
            const P = [[66, 52], [170, 52], [274, 52], [66, 142], [170, 142], [274, 142]], N = [[0, 1], [1, 2], [3, 4], [4, 5], [0, 3], [1, 4], [2, 5]], kahl = new Set([0]);
            const s = bild(el, 340, 196, "Sechs Eiweißkügelchen, denen man die Härchen abschneiden kann", `<rect y="2" width="340" height="192" class="fb" opacity=".35"/><g id="l"></g>${P.map(([x, y]) => `<g class="k" aria-label="Kügelchen"><rect x="${x - 48}" y="${y - 44}" width="96" height="88" fill="none" pointer-events="all"/><g class="i"></g></g>`).join("")}`);
            const z = zeile(el);
            const mal = () => {
              // Wer kahl ist, rückt zur Mitte und findet dort die anderen
              const ort = (i) => (kahl.has(i) ? [170 + (P[i][0] - 170) * 0.66, 97 + (P[i][1] - 97) * 0.72] : P[i]);
              $$(s, ".i").forEach((g, i) => { const [x, y] = ort(i); g.innerHTML = kugel(x, y, 25, !kahl.has(i), 13); });
              const v = N.filter(([a, b]) => kahl.has(a) && kahl.has(b));
              $(s, "#l").innerHTML = `<path class="la sehrfett" d="${v.map(([a, b]) => `M${ort(a).map(f1).join(" ")}L${ort(b).map(f1).join(" ")}`).join("") || "M0 0"}"/>`;
              z.innerHTML = kahl.size === 6 ? "Alle Härchen sind ab. <b>Alle Kügelchen hängen zusammen.</b>" : v.length ? "Zwei kahle Nachbarn <b>haften aneinander</b>. Mach weiter." : "Du bist das Lab. <b>Tipp die Kügelchen an</b>, um die Härchen abzuschneiden.";
            };
            tippbar(s, ".k", (i) => { if (kahl.has(i) && kahl.size === 6) { kahl.clear(); } else kahl.add(i); mal(); });
            mal();
          },
        },
        {
          h: "Das Netz fängt Wasser und Fett",
          t: ["In jedem Tropfen Milch passiert das mit unzähligen Kügelchen zugleich. Sie hängen sich in alle Richtungen aneinander. So entsteht ein Netz, das durch den ganzen Kessel reicht.",
            "Wasser und Fett sind noch da. Sie stecken aber in den Maschen und können nicht mehr davonrinnen. Nach rund einer halben Stunde ist aus der Milch eine weiche, zittrige Masse geworden, ähnlich wie Pudding. Das ist noch kein Käse, aber man kann sie schneiden."],
          g(el) {
            const r = wuerfel(5), K = [];
            for (let i = 0; i < 3000 && K.length < 27; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 84, x = 240 + q * Math.cos(a), y = 100 + q * Math.sin(a); if (K.every((k) => Math.hypot(k[0] - x, k[1] - y) > 25)) K.push([x, y, r() * 6.28, 0.7 + r()]); }
            const L = K.flatMap((a, i) => K.flatMap((b, j) => (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 39 ? [[i, j, r()]] : []))).sort((a, b) => a[2] - b[2]), F = [];
            for (let i = 0; i < 4000 && F.length < 6; i++) { const x = 180 + r() * 120, y = 40 + r() * 120; if (K.every((k) => Math.hypot(k[0] - x, k[1] - y) > 15) && F.every((k) => Math.hypot(k[0] - x, k[1] - y) > 40)) F.push([x, y]); }
            const s = bild(el, 340, 204, "Schief gehaltenes Glas mit Milch, daneben das wachsende Netz", `<g transform="translate(72 104) rotate(-28)"><clipPath id="kaese-glas"><path d="M-34 -60H34L28 54H-28Z"/></clipPath><path id="m" class="fp rand" clip-path="url(#kaese-glas)"/><path class="lt fett" d="M-36 -62L-28 55H28L36 -62"/></g><clipPath id="kaese-netz"><circle cx="240" cy="100" r="94"/></clipPath><circle cx="240" cy="100" r="94" class="fp"/><circle cx="240" cy="100" r="94" class="fb" opacity=".35"/><g id="n" clip-path="url(#kaese-netz)"></g><circle cx="240" cy="100" r="94" class="lt fett"/>`);
            const z = zeile(el);
            let v = 0;
            lauf(el, (t) => {
              const a = 9 * (1 - v) + 0.5, p = K.map(([x, y, w, f]) => [x + a * Math.sin(t * 2 * f + w), y + a * Math.cos(t * 1.7 * f + w * 2)]);
              $(s, "#n").innerHTML = `<path class="la fett" d="${L.slice(0, Math.round(L.length * v)).map(([i, j]) => `M${p[i].map(f1).join(" ")}L${p[j].map(f1).join(" ")}`).join("") || "M0 0"}"/>${F.map(([x, y], i) => fett(x + a * Math.sin(t + i), y + a * Math.cos(t * 1.2 + i), 11.5)).join("")}${p.map(([x, y]) => kugel(x, y, 6.5, 0)).join("")}`;
            });
            regler(el, { name: "Zeit seit dem Lab", min: 0, max: 30, wert: 0, text: (w) => `${w} Minuten` }, (w) => {
              v = grenze((w - 6) / 24, 0, 1);
              const k = Math.tan(((28 * Math.PI) / 180) * (1 - grenze((w - 10) / 16, 0, 1)));
              setze($(s, "#m"), { d: `M-50 ${f1(-4 - 50 * k)}L50 ${f1(-4 + 50 * k)}V70H-50Z` });
              z.innerHTML = v <= 0 ? "<b>Flüssig.</b> Im schiefen Glas bleibt die Oberfläche waagrecht." : v < 1 ? "Das <b>Netz wächst</b>, die Milch wird immer träger." : "<b>Fest.</b> Die Masse kippt mit dem Glas mit. Das Fett sitzt in den Maschen.";
            });
            zeile(el, "Schematisch. Die großen Kugeln sind das Fett, die kleinen das Eiweiß, rundherum ist Wasser.");
          },
        },
      ],
      merk: "In der Milch schwimmen Eiweißkügelchen, die einander auf Abstand halten. Lab schneidet ihre Härchen ab. Dann haften sie aneinander und bilden ein Netz, in dem Wasser und Fett stecken bleiben.",
      frage: { f: "Warum wird Milch im Kühlschrank nicht einfach von selbst zu einem Netz?", a: ["Weil die Kügelchen Abstand halten", "Weil das Fett wie ein Öl dazwischen liegt", "Weil zu viel Wasser in der Milch ist"], r: 0, w: "Die Härchen sind noch dran, also haften die Kügelchen nicht aneinander. Erst wenn das Lab sie abschneidet, entsteht das Netz. Auch viel Säure kann das auslösen, darum flockt saure Milch aus." },
    },
    {
      titel: "Warum ist einer weich und einer hart?",
      schritte: [
        {
          h: "Hart heißt: weniger Wasser",
          t: ["In Teil 1 wurde die Milch fest, weil Eiweiß ein Netz bildet. Das ganze Wasser steckt aber noch in diesem Netz. Ab jetzt geht es nur noch um eine Frage: Wie viel davon darf bleiben?",
            "Das kennst du vom Brot. Frisches Brot ist weich. Verliert es Wasser, wird es hart. Bei Käse ist es genauso: Körniger Frischkäse besteht zu rund vier Fünfteln aus Wasser, Emmentaler nur zu gut einem Drittel."],
          g(el) {
            const K = [[80, "Ein Kilo <b>Frischkäse</b>: Das meiste davon ist Wasser. Man braucht einen Löffel."], [55, "Ein Kilo <b>Feta</b>: gut die Hälfte Wasser. Er hält zusammen, bröselt aber."], [37, "Ein Kilo <b>Emmentaler</b>: nur mehr gut ein Drittel Wasser. Man braucht ein Messer."]];
            const form = [`<path class="fc rand" d="M32 106Q40 74 66 84Q84 58 108 80Q138 72 142 106Z"/><path class="fd rand" d="M22 104H152Q146 160 87 162Q28 160 22 104Z"/>`, `<path class="fc rand" d="M30 92L58 70H150L124 92Z"/><path class="fc rand" d="M124 92L150 70V136L124 160Z"/><path class="fc rand" d="M30 92H124V160H30Z"/><path class="lt" d="M46 112l12 5M84 104l9 8M62 138l12 -4M100 142l8 5"/>`, `<path class="fc rand" d="M22 104L112 60Q146 74 152 104V160H22Z"/><path class="lt" d="M22 104H152"/><circle cx="52" cy="134" r="12" class="fp rand"/><circle cx="92" cy="126" r="8" class="fp rand voll"/><circle cx="124" cy="140" r="11" class="fp rand voll"/>`];
            const s = bild(el, 340, 196, "Ein Kilo Käse und daneben das Wasser, das darin steckt", `<g id="k"></g><path id="w" class="fb"/><path class="lt fett" d="M214 34L222 164H302L310 34"/><path class="ld dick" d="M8 166H332"/><text id="t" x="262" y="188" class="mitte fett"></text>${T(87, 188, "1 Kilo Käse", "mitte fett")}`);
            const z = zeile(el);
            wahl(el, ["Frisch", "Feta", "Hart"], (i) => {
              const h = K[i][0] * 1.24, y = 162 - h, d = (h / 130) * 8;
              $(s, "#k").innerHTML = form[i]; setze($(s, "#w"), { d: `M${f1(223 - d)} ${f1(y)}H${f1(301 + d)}L301 162H223Z` });
              $(s, "#t").textContent = `${K[i][0] * 10} g Wasser`; z.innerHTML = K[i][1];
            });
            zeile(el, "Gerundete Werte. Sie schwanken je nach Sorte.");
          },
        },
        {
          h: "Klein schneiden heißt: mehr Rand",
          t: ["Das Netz zieht sich nach und nach zusammen und drückt dabei Wasser hinaus. Hinaus kann es aber nur am Rand. Auch ein ganzer Laib Brot bleibt lange saftig, kleine Würfel davon sind bald trocken.",
            "Also schneidet der Käser die feste Masse in Stücke, den <b>Bruch</b>. Was abrinnt, heißt <b>Molke</b>. Für weichen Käse bleiben die Stücke so groß wie Spielwürfel. Für harten werden sie so klein wie Reiskörner und verlieren viel mehr Molke."],
          g(el) {
            const R = [[1, 1], [4, 2], [8, 4], [16, 8]], M = [6, 34, 66, 100], tx = ["Nur <b>ein großes Stück</b>, wenig Rand. Es rinnt kaum Molke ab.", "<b>Große Stücke</b>: Daraus wird weicher Käse.", "Mehr Schnitte, <b>mehr Rand, mehr Molke</b>.", "<b>Winzige Stücke</b>, sehr viel Rand: Daraus wird harter Käse."];
            const s = bild(el, 340, 184, "Becken mit Bruch und ein Glas für die Molke", `<rect x="10" y="38" width="216" height="112" class="fb" opacity=".35"/><g id="b"></g><path class="lt fett" d="M8 26V152H228V26"/><path id="m" class="fb"/><path class="lt fett" d="M256 34V152H324V34"/>${T(118, 174, "Bruch", "mitte fett")}${T(290, 174, "Molke", "mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Schneiden", min: 0, max: 3, wert: 1, text: (w) => ["gar nicht", "grob", "mittel", "fein"][w] }, (i) => {
              const [n, m] = R[i], b = 208 / n, h = 104 / m, l = [0.5, 2, 1.8, 1.5][i];
              $(s, "#b").innerHTML = `<g class="${i > 2 ? "duenn" : ""}">${Array.from({ length: n * m }, (_, q) => `<rect x="${f1(14 + (q % n) * b + l)}" y="${f1(44 + Math.floor(q / n) * h + l)}" width="${f1(b - 2 * l)}" height="${f1(h - 2 * l)}" rx="${i ? 3 : 0}" class="fc rand"/>`).join("")}</g>`;
              setze($(s, "#m"), { d: `M257 ${150 - M[i]}H323V150H257Z` }); z.innerHTML = tx[i];
            });
            zeile(el, "Schematisch. Das Glas zeigt nur mehr oder weniger, keine gemessenen Mengen.");
          },
        },
        {
          h: "Wärme zieht das Netz enger",
          t: ["Für harten Käse reicht das Schneiden nicht. Der Käser rührt den Bruch und macht ihn im Kessel wärmer. In der Wärme zieht sich das Netz stärker zusammen und drückt noch mehr Molke hinaus.",
            "Die Körner werden dabei kleiner und fester. Für Emmentaler erwärmt man sie auf mehr als 50 Grad. Weichkäse bekommt diese Hitze nicht. Seine Stücke bleiben groß, feucht und weich, wie das Innere von frischem Brot."],
          g(el) {
            const P = [[78, 70], [128, 62], [180, 72], [232, 62], [268, 88], [96, 112], [150, 108], [204, 112], [248, 128], [126, 146], [178, 150], [222, 156]];
            const s = bild(el, 340, 214, "Kessel mit Bruchkörnern über einer Flamme", `<path class="fb" opacity=".35" d="M42 42H298V118C298 172 250 184 170 184S42 172 42 118Z"/><g id="k"></g><path class="lt fett" d="M36 26H42V118C42 172 90 184 170 184S298 172 298 118V26H304"/><g id="f"></g>`);
            const z = zeile(el);
            regler(el, { name: "Kessel", min: 32, max: 54, wert: 36, text: (w) => `${w} Grad` }, (w) => {
              const q = (w - 32) / 22, g = 1 - 0.45 * q, b = 19 * g;
              $(s, "#k").innerHTML = P.map(([x, y], i) => `<rect x="${f1(x - b)}" y="${f1(y - b)}" width="${f1(2 * b)}" height="${f1(2 * b)}" rx="6" class="fc rand" transform="rotate(${(i * 37) % 50 - 25} ${x} ${y})"/><path class="lt" d="${i < 99 ? [-0.34, 0.34].map((d) => `M${f1(x - b * 0.62)} ${f1(y + d * b)}H${f1(x + b * 0.62)}M${f1(x + d * b)} ${f1(y - b * 0.62)}V${f1(y + b * 0.62)}`).join("") : ""}" transform="rotate(${(i * 37) % 50 - 25} ${x} ${y})"/>`).join("");
              $(s, "#f").innerHTML = [-34, 0, 34].map((d) => `<path class="fa rand" transform="translate(${170 + d} 212) scale(${f1(0.45 + 0.55 * q)})" d="M0 0C-12 0 -12 -10 -5 -16C-4 -12 -1 -12 0 -24C9 -14 12 0 0 0Z"/>`).join("");
              z.innerHTML = w < 40 ? "Die Körner sind <b>groß und feucht</b>. So bleibt es für weichen Käse." : w < 50 ? "Das Netz zieht sich zusammen, <b>Molke tritt aus</b>." : "<b>Klein und fest.</b> So kommen die Körner für Emmentaler aus dem Kessel.";
            });
            zeile(el, "Die Linien in den Körnern sind das Netz. Vereinfacht, auch Rühren und Säure helfen mit.");
          },
        },
        {
          h: "Aus Körnern wird ein Laib",
          t: ["Jetzt kommt der Bruch in eine Form mit Löchern, damit die Molke weiter abrinnen kann. Bei weichem Käse reicht dafür meist sein eigenes Gewicht.",
            "Harter Käse kommt unter eine Presse. Am Anfang drückt sie nur sanft, dann immer fester. Würde man gleich voll pressen, wäre der Rand sofort dicht, und die Molke bliebe innen gefangen. Am Ende sind die Körner zu einem einzigen Stück zusammengewachsen: dem <b>Laib</b>."],
          g(el) {
            const s = bild(el, 340, 212, "Käseform mit Löchern unter einer Presse", `<g id="k"></g><path class="fd rand" d="M92 52H104V170H236V52H248V182H92Z"/><g class="voll">${[74, 98, 122, 146].map((y) => `<circle cx="98" cy="${y}" r="3.5" class="fl"/><circle cx="242" cy="${y}" r="3.5" class="fl"/>`).join("")}</g><g id="p"></g><path class="fl" d="M48 10H292V22H48ZM48 22H60V196H48ZM280 22H292V196H280ZM34 196H306V204H34Z"/><g id="t"></g>`);
            const z = zeile(el);
            let d = 0;
            lauf(el, (t) => { $(s, "#t").innerHTML = [[78, 0], [262, 0.5], [78, 0.5], [262, 0]].slice(0, d > 0 ? 4 : 2).map(([x, v], i) => tropfen(x, 112 + (i % 2) * 8 + ((t * (d > 0 ? 0.8 : 0.4) + v) % 1) * 64, 0.55 + d * 0.035)).join(""); });
            regler(el, { name: "Druck", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "nur Eigengewicht" : w < 4 ? "sanft" : w < 8 ? "fester" : "ganz fest") }, (w) => {
              d = w; const q = w / 10, H = 104 - 30 * q, o = 169 - H, n = 7, m = 5, b = 130 / n, h = H / m, l = 2.2 * (1 - q);
              $(s, "#k").innerHTML = `<rect x="105" y="${f1(o)}" width="130" height="${f1(H)}" class="fc ${w === 10 ? "rand" : ""}"  opacity="${w ? 1 : 0.25}"/>${w === 10 ? "" : Array.from({ length: n * m }, (_, i) => `<rect x="${f1(105 + (i % n) * b + l)}" y="${f1(o + Math.floor(i / n) * h + l)}" width="${f1(b - 2 * l)}" height="${f1(h - 2 * l)}" rx="${f1(6 * (1 - q))}" class="fc rand" opacity="${f1(1.15 - q * 0.8)}"/>`).join("")}`;
              $(s, "#p").innerHTML = w ? `<rect x="106" y="${f1(o - 12)}" width="128" height="11" class="fl"/><rect x="160" y="22" width="20" height="${f1(o - 34)}" class="fl"/>` : `<rect x="106" y="34" width="128" height="11" class="fl"/><rect x="160" y="22" width="20" height="14" class="fl"/>`;
              z.innerHTML = w === 0 ? "Die Körner liegen locker. So wird <b>weicher Käse</b> geformt." : w < 10 ? "Die Lücken schließen sich, <b>Molke rinnt ab</b>." : "Keine Lücken mehr: <b>ein fester Laib</b>.";
            });
          },
        },
        {
          h: "Im Salzbad wird die Rinde fest",
          t: ["Zum Schluss schwimmt der Laib in stark gesalzenem Wasser. Salz zieht Wasser an, das kennst du von gesalzenen Gurkenscheiben: Bald stehen sie in einer Pfütze.",
            "Beim Käse trocknet so vor allem die äußerste Schicht aus. Sie wird zur festen <b>Rinde</b>, ähnlich wie die Kruste beim Brot. Gleichzeitig wandert ein wenig Salz hinein. Das gibt Geschmack und macht den Käse haltbar. Jetzt ist er fest, schmeckt aber noch recht fad. Dafür braucht es den Keller."],
          g(el) {
            const r = wuerfel(8), aus = Array.from({ length: 16 }, (_, i) => { const o = i < 8; return o ? [70 + i * 29, 156 + r() * 6] : [i % 2 ? 36 : 304, 72 + ((i - 8) >> 1) * 23]; });
            const s = bild(el, 340, 196, "Aufgeschnittener Käselaib im Salzwasser", `<rect x="14" y="52" width="312" height="130" class="fb" opacity=".35"/><path class="lt fett" d="M12 30V184H328V30"/><rect x="58" y="40" width="224" height="100" rx="14" class="fa rand"/><rect id="i" class="fc"/><g id="s" class="voll"></g><g id="w"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit im Salzbad", min: 0, max: 10, wert: 2, text: (w) => (w === 0 ? "gerade hinein" : w < 5 ? "kurz" : w < 10 ? "länger" : "fertig") }, (w) => {
              const d = 1.5 + w * 1.25, n = Math.round(w * 0.9);
              setze($(s, "#i"), { x: 58 + d, y: 40 + d, width: 224 - 2 * d, height: 100 - 2 * d, rx: Math.max(3, 14 - d) });
              $(s, "#s").innerHTML = aus.map(([x, y], i) => { const innen = i % 2 === 0 && i / 2 < n * 0.9, X = innen ? (i < 8 ? x : x < 170 ? 65 : 275) : x, Y = innen ? (i < 8 ? 133 : y) : y; return `<rect x="${f1(X - 4)}" y="${f1(Y - 4)}" width="8" height="8" class="fp rand"/>`; }).join("");
              $(s, "#w").innerHTML = w ? [[113, 168], [171, 170], [229, 168], [304, 168], [36, 168]].slice(0, Math.ceil(w / 2)).map(([x, y]) => tropfen(x, y, 0.95)).join("") : "";
              z.innerHTML = w === 0 ? "Außen ist der Laib <b>noch feucht</b>. Die kleinen Würfel sind Salz." : w < 10 ? "Wasser tritt aus, ein wenig Salz geht hinein. <b>Außen wird es fest.</b>" : "<b>Die Rinde ist fest</b>, innen bleibt der Käse weicher.";
            });
            zeile(el, "Schematisch, Rinde übertrieben dick. Manche Käse werden stattdessen trocken gesalzen.");
          },
        },
      ],
      merk: "Je mehr Molke der Käse verliert, desto härter wird er. Darum schneidet man den Bruch für harten Käse ganz klein, erwärmt ihn und presst ihn. Salz macht außen die Rinde fest.",
      frage: { f: "Ein Käser will Weichkäse machen, schneidet den Bruch aber aus Versehen winzig klein. Was passiert?", a: ["Er wird weicher, weil alles feiner ist", "Er wird trockener, als er sein soll", "Nichts, es ist ja dieselbe Milch"], r: 1, w: "Kleine Stücke haben zusammen viel mehr Rand. Dort rinnt die Molke ab, und mit ihr verschwindet das Wasser, das den Käse weich macht." },
    },
    {
      titel: "Was passiert im Keller?",
      schritte: [
        {
          h: "Kleine Teile schmeckt man besser",
          t: ["Kau ein Stück Brot einmal eine Minute lang, ohne zu schlucken. Es wird langsam süß. Zucker ist keiner dazugekommen. Im Brot steckt etwas, das wie eine lange Perlenkette gebaut ist. Dein Speichel zerlegt sie.",
            "Die ganze Kette schmeckt nach fast nichts, die kleinen Stücke schon. Genau darum geht es im Käsekeller. Der frische Laib aus Teil 2 ist noch fad. Denn auch die Eiweißkügelchen sind aus langen Ketten gebaut, und die sind noch fast ganz."],
          g(el) {
            const s = bild(el, 340, 176, "Perlenkette über einer Zunge", `<g class="zu"></g><path class="fa rand" d="M30 190V136Q30 98 96 96Q170 94 244 96Q310 98 310 136V190Z"/><path class="lt dick" d="M170 122V176"/>${T(74, 158, "Zunge", "mitte fett aufa")}<g id="k"></g><g id="f"></g>`);
            const z = zeile(el), S = [18, 18, 9, 6, 3, 2, 1];
            regler(el, { name: "Kauen", min: 0, max: 60, schritt: 10, wert: 0, text: (w) => `${w} Sekunden` }, (w) => {
              const i = w / 10, n = S[i], tief = i < 2 ? 0 : (i - 1) * 9;
              $(s, "#k").innerHTML = kette(42, 44 + tief, 18, n, "c", 15, 6.5);
              z.innerHTML = n > 9 ? "Eine lange Kette. Deine Zunge <b>merkt fast nichts</b>." : n > 2 ? "Der Speichel schneidet die Kette <b>in Stücke</b>." : "Lauter kleine Teile: Jetzt schmeckt es <b>süß</b>.";
            });
            zeile(el, "Schematisch. Echte Ketten sind viel länger, und ein Teil bleibt auch nach dem Kauen ganz.");
          },
        },
        {
          h: "Winzige Helfer zerlegen den Käse",
          t: ["Im Keller kaut niemand. Die Arbeit machen <b>Bakterien</b>, also winzige Lebewesen. Der Käser hat sie schon am Anfang in die Milch gegeben. Oft schneidet auch ein Rest vom Lab weiter.",
            "Sie zerlegen das Eiweiß und auch ein wenig Fett in kleine Teile, und die schmeckt man. Das dauert, denn der Keller ist eher kühl. Feucht ist er auch, damit der Käse nicht austrocknet. Dieses Warten heißt <b>Reifen</b>. Je länger, desto kräftiger wird der Geschmack."],
          g(el) {
            const B = [[34, 46, 20], [150, 100, -30], [306, 58, 60], [60, 150, -15], [250, 152, 30], [196, 42, 80]], S = [18, 18, 9, 9, 6, 6, 3, 3, 3, 2, 2, 2, 1];
            const bak = (x, y, w) => `<rect x="-13" y="-7" width="26" height="14" rx="7" class="fb rand" transform="translate(${x} ${y}) rotate(${w})"/>`;
            const s = bild(el, 340, 184, "Blick in den Käse: Ketten aus Eiweiß und Bakterien", `<rect x="2" y="12" width="336" height="164" rx="14" class="fc rand"/><g id="k"></g><g id="b"></g>`);
            const z = zeile(el);
            lauf(el, (t) => { $(s, "#b").innerHTML = B.map(([x, y, w], i) => bak(f1(x + 6 * Math.sin(t * 0.8 + i * 2)), f1(y + 5 * Math.cos(t * 0.7 + i)), f1(w + 14 * Math.sin(t * 0.6 + i)))).join(""); });
            regler(el, { name: "Zeit im Keller", min: 0, max: 12, wert: 1, text: (w) => (w === 1 ? "1 Monat" : `${w} Monate`) }, (w) => {
              $(s, "#k").innerHTML = [70, 126].map((y) => kette(43, y, 18, S[w], "a", 15, 6.5)).join("");
              z.innerHTML = w < 2 ? "Lange Ketten aus Eiweiß: Der Käse ist <b>noch fad</b>." : w < 6 ? "Die Ketten werden kürzer, er schmeckt <b>mild</b>." : w < 12 ? "Viele kleine Teile: Er schmeckt <b>würzig</b>." : "Fast nur noch kleine Teile: <b>sehr kräftig</b>.";
            });
            zeile(el, "Die Perlen sind Eiweiß, die Stäbchen Bakterien. Schematisch für harten Käse. Weichkäse ist oft schon nach wenigen Wochen reif.");
          },
        },
        {
          h: "Manche bekommen Hilfe vom Schimmel",
          t: ["Bei einigen Sorten hilft auch <b>Schimmel</b> mit. Er ist kein Zufall, sondern eine ausgesuchte Art, die man essen kann. Auch er zerlegt Eiweiß und Fett, und zwar dort, wo er wächst.",
            "Bei Camembert wächst er außen als weiße Haut. Darum wird so ein Käse von außen nach innen cremig. Für Blauschimmelkäse sticht man Löcher mit Nadeln, denn Schimmel braucht Luft. Entlang dieser Kanäle wachsen die blauen Adern."],
          g(el) {
            const s = bild(el, 340, 176, "Aufgeschnittener Käse, in dem Schimmel wächst", `<g id="k"></g><path class="fd rand" d="M16 148H324V162H16Z"/>`);
            const z = zeile(el), X = [84, 127, 170, 213, 256];
            let art = 0, w = 4;
            const ader = (x, i, g) => `<path class="lb sehrfett" d="${Array.from({ length: Math.round(5 * g) }, (_, j) => { const y = 56 + j * 19, q = (i + j) % 2 ? 1 : -1, l = 7 + 9 * g; return `M${x} ${y}q${f1(q * l * 0.5)} ${-6} ${f1(q * l)} ${f1(2 * g)}`; }).join("") || "M0 0"}"/>`;
            const mal = () => {
              const g = w / 8, d = g * 45;
              $(s, "#k").innerHTML = art === 0
                ? `<rect x="42" y="38" width="256" height="110" rx="20" class="${g > 0 ? "fp" : "fc"} rand"/>${g ? `<g class="voll">${Array.from({ length: Math.round(22 * g) }, (_, i) => { const j = (i * 9) % 22; return `<circle cx="${f1(58 + j * 10.7)}" cy="${37 - (j % 2) * 2}" r="6" class="fp rand"/>`; }).join("")}</g>` : ""}<rect x="50" y="46" width="240" height="94" rx="14" class="fc" opacity=".35"/>${g < 1 ? `<rect x="${f1(50 + d)}" y="${f1(46 + d)}" width="${f1(240 - 2 * d)}" height="${f1(94 - 2 * d)}" rx="${g > 0.8 ? 6 : 10}" class="fc rand"/>` : ""}${T(170, 98, g < 0.8 ? "noch fest" : "", "mitte")}`
                : `<rect x="42" y="38" width="256" height="110" rx="8" class="fc rand"/>${X.map((x, i) => `<path class="lt dick" d="M${x} 38V138"/>${ader(x, i, g)}`).join("")}${w === 0 ? X.map((x) => `<path class="lt" d="M${x} 8V36M${x - 5} 8H${x + 5}"/>`).join("") : ""}`;
              z.innerHTML = art === 0 ? (w === 0 ? "Noch <b>keine Haut</b>, innen überall fest." : w < 8 ? "Die Haut aus Schimmel wächst. Unter ihr wird es <b>cremig</b>." : "Durchgereift: <b>cremig bis zur Mitte</b>.") : w === 0 ? "Nadeln haben <b>Kanäle für die Luft</b> gestochen." : w < 8 ? "Entlang der Kanäle wachsen die <b>Schimmeladern</b>." : "Gut durchzogen: <b>kräftig und würzig</b>.";
            };
            wahl(el, ["Camembert", "Blauschimmel"], (i) => { art = i; mal(); });
            regler(el, { name: "Reifen", min: 0, max: 8, wert: 4, text: (x) => (x === 0 ? "am Anfang" : x < 8 ? "mittendrin" : "fertig") }, (x) => { w = x; mal(); });
            zeile(el, "Schematisch. Wilder Schimmel auf anderem Essen ist etwas anderes und kann giftig sein.");
          },
        },
        {
          h: "Ein Gas bläst die Löcher auf",
          t: ["Und die Löcher? Die macht beim Emmentaler eine eigene Sorte Bakterien. Sie arbeiten erst richtig, wenn es warm ist. Darum kommt der Laib für einige Wochen in einen Keller mit mehr als 20 Grad.",
            "Dort geben sie ein Gas ab: Kohlendioxid, dasselbe wie im Mineralwasser. Durch den dichten Käse und die Rinde kommt es kaum hinaus. Also sammelt es sich und drückt den warmen, weichen Teig auseinander. Jede Gasblase wird ein Loch."],
          g(el) {
            const l = [[76, 104, 15, 0], [122, 84, 12, 0.15], [158, 116, 17, 0.05], [206, 88, 15, 0], [246, 116, 13, 0.1], [112, 128, 9, 0.35], [262, 82, 8, 0.35]];
            const s = bild(el, 340, 190, "Aufgeschnittener Emmentaler, in dem Löcher wachsen", `<path id="r" class="fa rand"/><path id="i" class="fc"/><g id="l"></g><path class="fd rand" d="M8 156H288V168H8Z"/><path class="lt fett" d="M30 168V186M266 168V186"/><rect x="306" y="20" width="18" height="122" rx="9" class="fp rand"/><rect id="q" x="310" width="10" class="fa"/><circle cx="315" cy="148" r="14" class="fa rand"/>`);
            const z = zeile(el);
            regler(el, { name: "Zeit im Keller", min: 0, max: 14, wert: 2, text: (w) => `${w} Wochen` }, (w) => {
              const g = grenze((w - 4) / 6, 0, 1), o = 66 - g * 34, warm = w >= 4 && w < 11, h = warm ? 92 : 44;
              setze($(s, "#r"), { d: `M20 70Q20 64 32 64Q150 ${f1(o)} 268 64Q280 64 280 70V144Q280 155 268 155H32Q20 155 20 144Z` });
              setze($(s, "#i"), { d: `M28 73Q150 ${f1(o + 10)} 272 73V147H28Z` });
              $(s, "#l").innerHTML = l.map(([x, y, R, a]) => { const c = R * Math.sqrt(grenze((g - a) / (1 - a), 0, 1)); return c > 1 ? `<circle cx="${x}" cy="${f1(y - g * 2)}" r="${f1(c)}" class="fp rand ${R < 12 ? "voll" : ""}"/>` : ""; }).join("");
              setze($(s, "#q"), { y: 140 - h, height: h });
              z.innerHTML = w < 4 ? "Kühler Keller: Der Teig ist <b>noch ganz dicht</b>." : w === 4 ? "Jetzt kommt er in den <b>warmen Keller</b>." : warm ? "Die Bakterien machen Gas, die <b>Löcher wachsen</b>. Der Laib wölbt sich." : "Wieder kühl: Die Löcher <b>bleiben</b>, der Geschmack wird weiter kräftiger.";
            });
            zeile(el, "Schematisch. Das Thermometer zeigt nur kühl oder warm.");
          },
        },
      ],
      paare: [["Lab", "schneidet dem Eiweiß die Härchen ab"], ["Bruch", "die klein geschnittene, feste Milch"], ["Molke", "die Flüssigkeit, die abrinnt"], ["Reifen", "langsames Zerlegen im Keller"]],
      merk: "Im Keller zerlegen Bakterien, Lab und manchmal Schimmel das Eiweiß in kleine Teile, die man schmeckt. Beim Emmentaler machen Bakterien auch ein Gas, das die Löcher aufbläst.",
      frage: { f: "Zwei Stücke stammen aus demselben Laib. Eines hast du nach drei Monaten gegessen, das andere nach einem Jahr. Warum schmeckt das zweite kräftiger?", a: ["Es wurde im Keller nachgesalzen", "Es hat mehr Löcher bekommen", "Mehr Eiweiß ist schon zerlegt"], r: 2, w: "Lange Ketten schmecken nach wenig, kleine Teile nach viel. Je länger der Käse reift, desto mehr Ketten sind zerlegt." },
    },
  ],
  quellen: [["Tetra Pak: Handbuch der Milch- und Molkereitechnik, Käse", "https://dairyprocessinghandbook.tetrapak.com/de/node/2164"], ["Planet Wissen: Käse", "https://www.planet-wissen.de/gesellschaft/lebensmittel/kaese/index.html"], ["ZHAW: Das Geheimnis von Emmentaler & Co", "https://www.zhaw.ch/de/lsfm/institute-zentren/ilgi/lebensmittelrecht-und-qm/news/detailansicht-news/event-news/das-geheimnis-von-emmentaler-co"], ["Wikipedia: Cheese (Wassergehalt, Reifung)", "https://en.wikipedia.org/wiki/Cheese"], ["Wikipedia: Rennet (wie Lab wirkt)", "https://en.wikipedia.org/wiki/Rennet"], ["WEB.DE: Wie viel Milch in Käse steckt", "https://web.de/magazine/ratgeber/essen-trinken/kalorientabelle-kaese-kalorien-stecken-gouda-co-34407548"]],
};
