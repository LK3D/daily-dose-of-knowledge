import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, grenze, pfeil, T } from "../grafik.js";

/* ---- Bausteine, die überall gleich aussehen: Faser c, Kitt a, Wasser b, Papier p, Druckfarbe l ---- */
const f1 = (v) => Number(v).toFixed(1);
// Eine Faser: leicht gebogener Strich um den Nullpunkt, mit Rand.
const faser = (l, b = 5, h = 0, k = "lc") => { const d = `M${f1(-l / 2)} 0Q0 ${f1(h)} ${f1(l / 2)} 0`; return `<path class="lt" style="stroke-width:${b + 2.4}px" d="${d}"/><path class="${k}" style="stroke-width:${b}px" d="${d}"/>`; };
const an = (x, y, w, innen) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(w)})">${innen}</g>`;
const tropfen = (x, y, g = 1) => `<path transform="translate(${f1(x)} ${f1(y)}) scale(${g})" class="fb rand voll" d="M0 -11C8 -2 8 8 0 8S-8 -2 0 -11Z"/>`;
const mische = (a, b, q) => a + (b - a) * q;
// Farbe zwischen zwei Hexwerten, nur für echtes Vergilben
const farbe = (a, b, q) => `#${[1, 3, 5].map((i) => Math.round(mische(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), q)).toString(16).padStart(2, "0")).join("")}`;

export const karte = {
  id: "papier", kat: "gemacht", titel: "Wie entsteht Papier?", kurz: "Papier",
  deckel: `<path class="fd rand" d="M58 34L170 20L186 168L74 184Z"/><path class="fp rand" d="M22 26H112L146 60V180H22Z"/><path class="fc rand" d="M112 26V60H146Z"/><path class="fl" d="M78 128H90V162H78Z"/><path class="fb rand" d="M84 58L112 98H100L120 134H48L68 98H56Z"/>`,
};

export default {
  einstieg: "Reiß ein Blatt Papier ein und schau dir die Kante genau an. Lauter feine Härchen stehen heraus. Woher kommen sie? Und was hält sie zusammen, wenn es auch ohne Kleber geht?",
  schaetz: { f: "Im Brei für die Papiermaschine: Wie viele Kilo Wasser kommen auf ein Kilo Fasern?", min: 0, max: 200, schritt: 1, r: 99, e: "Kilo", w: "Rund 99. Fast alles davon muss wieder hinaus. Wozu das viele Wasser gut ist, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Woraus besteht Papier?",
      schritte: [
        {
          h: "Ein Blatt ist ein Haufen Härchen",
          t: ["Papier fühlt sich glatt an, wie aus einem Stück. Reiß es ein, und du siehst, dass das nicht stimmt. An der Kante stehen feine Härchen heraus, die kreuz und quer liegen.",
            "Diese Härchen heißen <b>Fasern</b>. Sie sind nicht irgendwo im Papier drin, sie sind das Papier. Ein Blatt ist vor allem eine dünne Schicht aus sehr vielen Fasern, die aneinander haften."],
          g(el) {
            const r = wuerfel(23), N = 30, kante = Array.from({ length: N + 1 }, () => r() * 7 - 3.5), haar = Array.from({ length: 2 * N }, () => [17 + r() * 17, r() * 80 - 40, r() * 10 - 5]);
            const s = bild(el, 340, 206, "Ein Blatt Papier, das von oben einreißt", `<rect width="340" height="206" rx="10" class="fd"/><path id="b" class="fp rand"/><g id="h" class="voll"></g>`), z = zeile(el);
            regler(el, { name: "Einreißen", min: 0, max: 100, wert: 45, text: (w) => (w === 0 ? "ganz" : w < 50 ? "ein Stück" : "weit") }, (w) => {
              const tief = w * 1.5, oben = 16, n = Math.round((tief / 150) * N), L = [], R = []; let h = "";
              for (let i = 0; i <= n; i++) { const y = oben + (i * 150) / N, auf = ((n - i) * 150) / N * 0.42; L.push([170 - auf + kante[i], y]); R.push([170 + auf + kante[i], y]); }
              const pf = (p) => p.map((q) => `L${f1(q[0])} ${f1(q[1])}`).join("");
              setze($(s, "#b"), { d: `M50 ${oben}${n ? pf(L) + pf(R.reverse()) : ""}L290 ${oben}V194H50Z` }); R.reverse();
              for (let i = 0; i < n; i += 2) { const [l, a, k] = haar[i], [l2, a2, k2] = haar[i + N], eng = Math.min(1, (R[i][0] - L[i][0]) / 46); if (eng < 0.15) continue; h += an(L[i][0] + (l * eng) / 3, L[i][1], a, faser(l * eng + 4, 2.4, k)) + an(R[i][0] - (l2 * eng) / 3, R[i][1], a2, faser(l2 * eng + 4, 2.4, k2)); }
              $(s, "#h").innerHTML = h;
              z.innerHTML = w < 6 ? "Das Blatt sieht glatt aus. Zieh am Regler und <b>reiß es ein</b>." : "An der Kante stehen die <b>Fasern</b> heraus.";
            });
            zeile(el, "Die Fasern sind stark vergrößert gezeichnet.");
          },
        },
        {
          h: "Die Fasern kommen aus dem Baum",
          t: ["Ein Baum sieht massiv aus, ist aber aus Fasern gebaut. Stell dir eine Packung roher Spaghetti vor: lauter lange, dünne Stangen, dicht an dicht, fast alle in dieselbe Richtung. So liegen die Fasern im Holz.",
            "Nur sind sie viel kleiner. Bei einer Fichte ist eine Faser etwa drei Millimeter lang und dünner als ein Haar. Ein Baum besteht aus unzähligen davon."],
          g(el) {
            const reihen = Array.from({ length: 13 }, (_, i) => Array.from({ length: 4 }, (_, j) => an(78 + i * 15.4, -14 + j * 76 + ((i * 29) % 70), 90, faser(70, 10))).join("")).join("");
            const s = bild(el, 340, 208, "Vom Baum zum Holzstück zu den Fasern", `<g class="b"><path class="lt fett" d="M40 198H300"/><path class="fc rand" d="M158 198V150H182V198Z"/><path class="fd rand" d="M170 8L206 62H190L222 108H200L236 158H104L140 108H118L150 62H134Z"/></g>
              <g class="b"><path class="fc rand" d="M70 62L232 34V146L70 174Z"/><ellipse cx="232" cy="90" rx="34" ry="56" class="fp rand"/><ellipse cx="232" cy="90" rx="22" ry="37" class="lt"/><ellipse cx="232" cy="90" rx="10" ry="17" class="lt"/><path class="fc rand" d="M70 62C50 66 50 170 70 174"/><path class="lt" d="M78 84L190 65M70 112L196 91M84 142L190 124"/></g>
              <g class="b"><clipPath id="papier-holz"><circle cx="170" cy="104" r="96"/></clipPath><circle cx="170" cy="104" r="96" class="fp"/><g clip-path="url(#papier-holz)">${reihen}</g><circle cx="170" cy="104" r="96" class="lt fett"/></g>`);
            const z = zeile(el);
            wahl(el, ["Baum", "Stamm", "Lupe"], (i) => { $$(s, ".b").forEach((g, j) => setze(g, { opacity: i === j ? 1 : 0 })); z.innerHTML = ["Ein Baum, von außen ganz <b>massiv</b>. Geh näher hin.", "Ein Stück vom Stamm. Man ahnt schon <b>Linien</b> im Holz.", "Unter der Lupe: <b>Faser neben Faser</b>, wie Spaghetti in der Packung."][i]; });
            zeile(el, "Schematisch.");
          },
        },
        {
          h: "Im Holz hält ein Kitt sie fest",
          t: ["Rohe Spaghetti fallen auseinander, sobald du die Packung öffnest. Holz tut das nicht. Zwischen den Fasern sitzt nämlich ein harter <b>Kitt</b>. Er macht den Baum so steif, dass er im Wind nicht umknickt.",
            "Für den Baum ist das gut, fürs Papier ist es schlecht. Papier soll dünn und biegsam sein. Dafür braucht man die Fasern einzeln und weich. Der Kitt muss also weg."],
          g(el) {
            const r = wuerfel(8), N = 11, P = Array.from({ length: N }, (_, i) => { const li = i < 5 || (i === 5 && r() < 0.5) ? -1 : 1; return { x: 170 + (i - 5) * 13, X: 170 + (i - 5) * 21 + r() * 10, Y: 184 - ((i * 5) % 11) * 2.6, w: 90 + li * (78 + r() * 18) }; });
            const s = bild(el, 340, 204, "Ein Bündel Fasern steht aufrecht, solange Kitt dazwischen ist", `<path class="lt fett" d="M4 196H336"/><rect id="k" x="98" y="44" width="144" height="146" rx="5" class="fa"/><g id="f"></g>`), z = zeile(el);
            regler(el, { name: "Kitt entfernen", min: 0, max: 10, wert: 0, text: (v) => (v === 0 ? "alles noch da" : v < 6 ? "ein Teil ist weg" : v < 10 ? "fast alles weg" : "alles weg") }, (v) => {
              const w = 10 - v;
              const q = grenze((6 - w) / 6, 0, 1), e = q * q * (3 - 2 * q);
              setze($(s, "#k"), { opacity: f1(grenze((w - 4) / 6, 0, 1)) }); $(s, "#f").innerHTML = P.map((p) => an(mische(p.x, p.X, e), mische(115, p.Y, e), mische(90, p.w, e), faser(140, 6))).join("");
              z.innerHTML = w > 5 ? "Der <b>Kitt</b> zwischen den Fasern hält das Bündel aufrecht." : w > 0 ? "Zu wenig Kitt: Das Bündel <b>kippt auseinander</b>." : "Ohne Kitt sind es <b>lauter einzelne Fasern</b>.";
            });
            zeile(el, "Fachleute nennen den Kitt Lignin.");
          },
        },
        {
          h: "Kochen löst den Kitt",
          t: ["Was macht rohe Spaghetti einzeln und weich? Kochen. Mit Holz geht es ähnlich, nur reicht Wasser allein nicht. Eine Fabrik kocht kleine Holzstücke deshalb heiß und unter Druck mit Chemikalien.",
            "Die Chemikalien lösen den Kitt, aber kaum die Fasern. Die Holzstücke zerfallen, und der Kitt schwimmt mit der Brühe davon. Übrig bleiben lange, weiche Fasern. Man wäscht sie, und für weißes Papier bleicht man sie noch."],
          g(el) {
            const r = wuerfel(31), B = [[92, 104, -14], [170, 84, 10], [246, 106, -6], [126, 152, 8], [214, 154, -12]];
            const F = B.flatMap(([x, y, w]) => [0, 1, 2, 3].map((i) => { const a = (w * Math.PI) / 180, o = (i - 1.5) * 10; return { x: x - o * Math.sin(a), y: y + o * Math.cos(a), w, X: 78 + r() * 184, Y: 76 + r() * 92, W: w + r() * 200 - 100, h: r() * 22 - 11 }; }));
            const K = Array.from({ length: 26 }, (_, i) => { const b = B[i % 5]; return [b[0] + r() * 40 - 20, b[1] + r() * 16 - 8, 56 + r() * 228, 66 + r() * 116, 2.5 + r() * 2]; });
            const s = bild(el, 340, 214, "Kochtopf mit Holzstücken, die in Fasern zerfallen", `<path class="fb" opacity=".4" d="M44 56H296V178Q296 196 278 196H62Q44 196 44 178Z"/><g id="k"></g><g id="p"></g><g id="f"></g><path class="lt fett" d="M44 30V178Q44 196 62 196H278Q296 196 296 178V30"/><path class="lt fett" d="M44 74H22V98H44M296 74H318V98H296"/>`), z = zeile(el);
            regler(el, { name: "Kochen", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "noch roh" : w < 60 ? "eine Weile" : w < 100 ? "lange" : "fertig") }, (w) => {
              const q = w / 100, e = grenze((q - 0.25) / 0.75, 0, 1);
              $(s, "#p").innerHTML = B.map(([x, y, a]) => an(x, y, a, `<rect x="-30" y="-19" width="60" height="38" rx="4" class="fa" opacity="${f1(Math.max(0, 1 - q * 2.2))}"/>`)).join("");
              $(s, "#f").innerHTML = F.map((p) => an(mische(p.x, p.X, e), mische(p.y, p.Y, e), mische(p.w, p.W, e), faser(56, 4.5, p.h * e))).join("");
              $(s, "#k").innerHTML = K.map(([x, y, X, Y, g]) => `<circle cx="${f1(mische(x, X, q))}" cy="${f1(mische(y, Y, q))}" r="${f1(g)}" class="fa voll" opacity="${q < 0.08 ? 0 : 1}"/>`).join("");
              z.innerHTML = w < 10 ? "Fünf Holzstücke: Fasern, mit <b>Kitt</b> verbunden." : w < 60 ? "Der Kitt <b>löst sich</b> und wandert als Punkte in die Brühe." : "Die Fasern sind <b>frei und weich</b>, der Kitt ist in der Brühe.";
            });
            zeile(el, "Schematisch und stark vergrößert.");
          },
        },
        {
          h: "Bei Zeitungen bleibt der Kitt oft drin",
          t: ["Es geht auch ohne Kochen: Man schleift das Holz einfach fein. Das nützt mehr vom Baum, aber der Kitt bleibt dabei. Solches Papier war lange typisch für Zeitungen.",
            "Den Unterschied siehst du mit freiem Auge. Licht und Luft verändern den Kitt, er wird gelb. Deshalb vergilbt eine alte Zeitung rasch. Ein Blatt Schreibpapier, aus dem der Kitt herausgekocht wurde, bleibt viel länger hell."],
          g(el) {
            const zeilen = (x, n, a) => Array.from({ length: n }, (_, i) => `<path stroke="#333" stroke-width="3" fill="none" d="M${x} ${76 + i * 15}h${i % 4 === 3 ? a * 0.6 : a}"/>`).join("");
            const s = bild(el, 340, 214, "Zeitung und Schreibpapier liegen in der Sonne", `<g id="o"><path stroke="#F9B81F" stroke-width="3" fill="none" d="M149 20H142M191 20H198M155 35L150 40M185 35L190 40M170 41V47"/><circle cx="170" cy="20" r="13" fill="#F9B81F" class="rand"/></g><path stroke="#333" stroke-width="1.6" id="a" d="M28 44H152V184H28Z"/><path stroke="#333" stroke-width="1.6" id="b" d="M196 44H304V184H196Z"/><rect x="40" y="54" width="100" height="12" fill="#333"/>${zeilen(40, 7, 44)}${zeilen(96, 7, 44)}<path fill="none" stroke="#333" stroke-width="2" d="M212 74q6 -12 12 0t12 0 12 0 12 0M212 96q6 -12 12 0t12 0 12 0 12 0 12 0 12 0M212 118q6 -12 12 0t12 0 12 0"/>${T(90, 206, "mit Kitt", "mitte fett")}${T(250, 206, "ohne Kitt", "mitte fett")}`), z = zeile(el);
            regler(el, { name: "Zeit in der Sonne", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "frisch" : w < 5 ? "einige Tage" : "einige Wochen") }, (w) => {
              setze($(s, "#a"), { fill: farbe("#F4F1E6", "#D8AE58", w / 10) }); setze($(s, "#b"), { fill: farbe("#FDFDFB", "#F7F2DF", w / 10) });
              z.innerHTML = w === 0 ? "Frisch sind beide noch <b>hell</b>." : w < 5 ? "Die Zeitung bekommt einen <b>Gelbstich</b>." : "Die Zeitung ist <b>vergilbt</b>, das Schreibpapier kaum.";
            });
            zeile(el, "Farben und Zeiten sind ungefähr. Es hängt vom Papier und vom Licht ab.");
          },
        },
      ],
      merk: "Papier besteht aus Fasern, meist aus Holz. Im Baum hält sie ein Kitt zusammen. Wer ihn herauskocht, bekommt einzelne, weiche Fasern.",
      frage: { f: "Früher machte man Papier aus alten Leinenhemden. Warum geht das?", a: ["Weil auch Stoff aus Pflanzenfasern besteht", "Weil Stoff von Natur aus so glatt und weiß ist", "Weil im Stoff viel mehr Kitt steckt als im Holz"], r: 0, w: "Leinen kommt aus der Flachspflanze und besteht ebenfalls aus Fasern. In Europa waren solche Lumpen bis ins 19. Jahrhundert der wichtigste Rohstoff für Papier." },
    },
    {
      titel: "Warum hält es ohne Kleber?",
      schritte: [
        {
          h: "Im Wasser schwimmen sie auseinander",
          t: ["Aus dem Holz in Teil 1 wurden einzelne Fasern. Ein Blatt ist das noch nicht. Leg sie auf einen Haufen, und du hast nur einen Klumpen. Sie sollen aber gleichmäßig liegen.",
            "Denk an lange Haare in der Badewanne. Unter Wasser schweben sie auseinander, jedes für sich. Genau das macht man mit den Fasern: Man rührt sie in sehr viel Wasser. Auf ein Kilo Fasern kommen in der Fabrik rund 99 Kilo Wasser."],
          g(el) {
            const r = wuerfel(44), P = Array.from({ length: 30 }, (_, i) => [((i * 7) % 30) / 29, (i % 6) / 5, r() * 180, r() * 20 - 10, r()]);
            const s = bild(el, 340, 206, "Wanne mit Fasern und mehr oder weniger Wasser", `<path id="w" class="fb" opacity=".4"/><g id="f"></g><path class="lt fett" d="M28 20V196H312V20"/>`), z = zeile(el);
            regler(el, { name: "Wasser", min: 5, max: 99, wert: 10, text: (w) => `${w} kg` }, (w) => {
              const q = (w - 5) / 94, h = 26 + 138 * q, br = 0.3 + 0.7 * Math.min(1, q * 1.5);
              setze($(s, "#w"), { d: `M30 ${f1(194 - h)}H310V194H30Z` });
              $(s, "#f").innerHTML = P.map(([x, y, a, k, j]) => an(170 + (x - 0.5) * 226 * br, 194 - 9 - 9 * q - y * (h - 22 - 10 * q) - j * 3, a * Math.min(1, 0.1 + 1.2 * q), faser(38, 5, k))).join("");
              z.innerHTML = w < 30 ? "Wenig Wasser: Die Fasern liegen als <b>Klumpen</b> übereinander." : w < 75 ? "Mehr Wasser: Sie <b>lösen sich</b> voneinander." : "Viel Wasser: Jede Faser <b>schwebt für sich</b>.";
            });
            zeile(el, "Gerechnet für ein Kilo Fasern. Schematisch gezeichnet.");
          },
        },
        {
          h: "Ein Sieb fischt sie heraus",
          t: ["Jetzt muss das Wasser wieder weg, ohne dass die Fasern sich erneut zusammenballen. Dafür nimmt man ein feines Sieb. Das Wasser rinnt durch, die Fasern bleiben oben liegen, gleichmäßig verteilt.",
            "Beim Papierschöpfen hebt man das Sieb mit der Hand aus der Wanne. In der Fabrik läuft es als endloses Band, und der Brei rinnt ständig darauf. Was liegen bleibt, ist schon ein Blatt, nur noch tropfnass und weich."],
          g(el) {
            const r = wuerfel(12), P = Array.from({ length: 26 }, (_, i) => [84 + ((i * 11) % 26) * 6.9, 116 + r() * 46, r() * 150 - 75, r() * 12 - 6, (i * 7) % 3]), D = Array.from({ length: 16 }, (_, i) => [84 + i * 11.5, (i * 0.37) % 1]); let S = 172;
            const s = bild(el, 340, 210, "Sieb wird aus dem Wasser gehoben, die Fasern bleiben darauf liegen", `<path class="fb" opacity=".4" d="M28 104H312V196H28Z"/><g id="t"></g><g id="f"></g><g id="s"><path class="lt dick" stroke-dasharray="5 4" d="M72 0H268"/><path class="fl" d="M62 -12H72V8H62ZM268 -12H278V8H268Z"/></g><path class="lt fett" d="M26 74V198H314V74"/>`), z = zeile(el);
            lauf(el, (t) => { $(s, "#t").innerHTML = S > 98 ? "" : D.map(([x, p]) => { const q = (t * 0.9 + p) % 1; return tropfen(x, mische(S + 10, 100, q), 0.42); }).join(""); });
            regler(el, { name: "Sieb heben", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "unten" : w < 60 ? "im Wasser" : "draußen") }, (w) => {
              S = 182 - w * 1.42; setze($(s, "#s"), { transform: `translate(0 ${f1(S)})` });
              $(s, "#f").innerHTML = P.map(([x, y, a, k, l]) => { const Z = S - 5 - l * 4, da = grenze((y + 14 - Z) / 14, 0, 1); return an(x, Math.min(y, Z), a * (1 - 0.9 * da), faser(40, 4.5, k * (1 - 0.6 * da))); }).join("");
              z.innerHTML = w < 15 ? "Das Sieb liegt unter den schwebenden Fasern. <b>Heb es hoch.</b>" : S > 104 ? "Das Sieb <b>sammelt die Fasern</b> ein." : "Das Wasser rinnt ab, oben liegt eine <b>dünne Schicht Fasern</b>.";
            });
          },
        },
        {
          h: "Wasser zieht sie aneinander",
          t: ["Zieh den Kopf aus der Badewanne, und die Haare kleben in Strähnen zusammen. Schuld ist das Wasser dazwischen. Seine Oberfläche will möglichst klein sein und zieht die Haare dabei zueinander.",
            "Bei den Fasern ist es genauso. Zuerst presst man das nasse Blatt aus, dann trocknet man es mit Hitze. Je weniger Wasser übrig ist, desto enger holt es die Fasern zusammen. Ganz am Schluss liegen sie dicht aneinander."],
          g(el) {
            const s = bild(el, 340, 190, "Zwei Fasern mit Wasser dazwischen", `<path id="w" class="fb" opacity=".55"/><g id="p"></g><g id="f"></g>`), z = zeile(el);
            regler(el, { name: "Trocknen", min: 0, max: 100, wert: 10, text: (w) => (w < 30 ? "nass" : w < 98 ? "feucht" : "trocken") }, (w) => {
              const q = 1 - w / 100, g = 46 * q + 10.8, L = 70 + 70 * q, m = 95, rund = Math.min(26, g * 0.8);
              setze($(s, "#w"), { d: w > 97 ? "M0 0" : `M${170 - L} ${m - g}H${170 + L}Q${170 + L - rund} ${m} ${170 + L} ${m + g}H${170 - L}Q${170 - L + rund} ${m} ${170 - L} ${m - g}Z` });
              $(s, "#f").innerHTML = an(170, m - g, 0, faser(308, 19)) + an(170, m + g, 0, faser(308, 19));
              $(s, "#p").innerHTML = w > 97 ? "" : [110, 230].map((x) => pfeil(x, m - g - 46, x, m - g - 16, "lt fett", 11) + pfeil(x, m + g + 46, x, m + g + 16, "lt fett", 11)).join("");
              z.innerHTML = w < 30 ? "Zwischen den zwei Fasern ist noch <b>viel Wasser</b>." : w < 98 ? "Das Wasser wird weniger und <b>zieht die Fasern zusammen</b>." : "Das Wasser ist fort, die Fasern <b>berühren sich</b>.";
            });
            zeile(el, "Zwei einzelne Fasern, stark vergrößert. Die Pfeile zeigen, wohin das Wasser zieht.");
          },
        },
        {
          h: "Ganz nah haften sie von selbst",
          t: ["Trockene Haare fallen wieder auseinander. Hier endet der Vergleich, denn Fasern bleiben beisammen. Sie sind weich und schmiegen sich eng aneinander. Liegen sie so nah, dass kaum mehr etwas dazwischen passt, ziehen sich ihre Oberflächen gegenseitig an.",
            "Diese Kraft ist an einer einzelnen Stelle winzig. Aber in einem Blatt berühren sich die Fasern an unzähligen Stellen. Alle zusammen halten fest. Das ersetzt den Kleber."],
          g(el) {
            const s = bild(el, 340, 224, "Zwei Fasern haften aneinander und tragen eine Tasche", `<path class="fl" d="M110 6H230V18H110Z"/>${an(160, 72, 90, faser(112, 15))}<g id="u">${an(180, 102, 90, faser(112, 15))}<path class="lt dick" d="M180 158C168 158 160 166 160 178M180 158C192 158 200 166 200 178"/><path class="fd rand" d="M148 176H212L206 214H154Z"/></g><g id="h" class="voll"></g><path class="lt fett" d="M90 220H250"/>`), z = zeile(el);
            const u = $(s, "#u"); u.style.transition = "transform .4s";
            regler(el, { name: "Haftstellen", min: 1, max: 12, wert: 2, text: (w) => `${w}` }, (w) => {
              const halt = w > 6; u.style.transform = halt ? "translate(0,-14px)" : "translate(34px,0)";
              $(s, "#h").innerHTML = Array.from({ length: w }, (_, i) => `<circle cx="170" cy="${f1(42 + i * 7.4)}" r="4" class="fa rand"/>`).join("");
              z.innerHTML = halt ? `${w} Haftstellen zusammen: Die Tasche <b>hängt</b>.` : w === 1 ? "Eine Haftstelle allein ist zu schwach. Die Tasche <b>fällt</b>." : `${w} Haftstellen sind noch zu wenig. Die Tasche <b>fällt</b>.`;
            });
            zeile(el, "Erfundenes Beispiel. Die Punkte sind die Stellen, an denen sich zwei Fasern berühren.");
          },
        },
        {
          h: "Wasser macht die Fasern wieder los",
          t: ["Daraus folgt etwas, das du kennst: Nasses Papier reißt viel leichter. Wasser macht die Fasern weich und drängt sich wieder zwischen sie. Dann sind sie nicht mehr nah genug beisammen, und die Kraft ist weg.",
            "In der Fabrik gibt man oft noch Stärke dazu, damit das Blatt fester und glatter wird. Zusammenhalten würde es auch ohne. Zieh einmal am trockenen und einmal am nassen Blatt."],
          g(el) {
            const r = wuerfel(53), F = Array.from({ length: 46 }, (_, i) => [48 + ((i * 17) % 46) * 5.3, 34 + r() * 92, 40 + r() * 22, r() * 180, r() * 14 - 7]), B = Array.from({ length: 22 }, (_, i) => [52 + ((i * 9) % 22) * 11.2, 38 + ((i * 5) % 7) * 14]);
            const zack = Array.from({ length: 11 }, (_, i) => `${f1(170 + (i % 2 ? 7 : -7) + r() * 6 - 3)} ${f1(22 + i * 11.6)}`);
            const halb = (li) => `<g class="h"><path class="fp" d="M${li ? 34 : 306} 22L${zack.join("L")}V138H${li ? 34 : 306}Z"/><path class="lt" d="M${li ? 34 : 306} 22L${zack[0]}M${li ? 34 : 306} 138H${zack[10].split(" ")[0]}"/><g class="voll">${F.filter(([x]) => x < 170 === li).map(([x, y, l, w, h]) => an(x, y, w, faser(l, 3.4, h))).join("")}${B.filter(([x]) => x < 170 === li).map(([x, y]) => `<circle cx="${f1(x)}" cy="${y}" r="5" class="b fa rand"/><g class="n">${tropfen(x, y, 0.9)}</g>`).join("")}</g><path class="lt dick riss" d="M${zack.join("L")}"/><rect x="${li ? 18 : 302}" y="14" width="20" height="132" rx="4" class="fl"/><path class="lt fett" d="${li ? "M18 80H-60" : "M322 80H400"}"/></g>`;
            const s = bild(el, 340, 184, "Ein Blatt zwischen zwei Klemmen", `<g class="zu"></g>${halb(true)}${halb(false)}<circle cx="40" cy="170" r="5" class="fa rand voll"/>${T(52, 174, "Haftstelle", "klein")}${tropfen(196, 171, 0.9)}${T(210, 174, "Wasser", "klein")}`), H = $$(s, ".h"), z = zeile(el); let nass = 0, uhr = 0;
            H.forEach((h) => { h.style.transition = "transform .35s"; });
            const auf = (x) => H.forEach((h, i) => { h.style.transform = `translate(${i ? x : -x}px,0)`; setze($(h, ".riss"), { opacity: x > 5 ? 1 : 0 }); });
            knopf(el, "Anziehen", () => {
              clearTimeout(uhr);
              if (nass > 5) { auf(15); z.innerHTML = "<b>Gerissen.</b> Zwischen den Fasern ist zu viel Wasser."; return; }
              auf(2.5); uhr = setTimeout(() => auf(0), ruhig() ? 0 : 320);
              z.innerHTML = nass < 3 ? "<b>Hält.</b> Überall haften Fasern aneinander." : "<b>Hält gerade noch.</b> Viele Haftstellen sind schon weg.";
            });
            regler(el, { name: "Nässe", min: 0, max: 10, wert: 0, text: (w) => (w < 3 ? "trocken" : w < 6 ? "feucht" : "tropfnass") }, (w) => {
              nass = w; clearTimeout(uhr); auf(0);
              H.forEach((h) => { const b = $$(h, ".b"), n = $$(h, ".n"), weg = Math.round((b.length * w) / 10); b.forEach((e, i) => setze(e, { opacity: i < weg ? 0 : 1 })); n.forEach((e, i) => setze(e, { opacity: i < weg ? 1 : 0 })); });
              z.innerHTML = w < 3 ? "Trocken: fast überall <b>Haftstellen</b>. Zieh an." : w < 6 ? "Feucht: Wasser <b>verdrängt</b> die ersten Haftstellen." : "Nass: fast nur noch <b>Wasser</b> dazwischen. Zieh an.";
            });
          },
        },
      ],
      merk: "Im Wasser verteilen sich die Fasern, ein Sieb fischt sie heraus. Beim Trocknen rücken sie so eng zusammen, dass sie von selbst aneinander haften. Wasser löst sie wieder.",
      frage: { f: "Du legst zwei frisch geschöpfte, tropfnasse Blätter aufeinander und presst sie, bis sie trocken sind. Was passiert?", a: ["Sie gehen leicht ab, denn es fehlt der Kleber", "Sie haften aneinander und werden ein Blatt", "Sie zerfallen wieder in lauter einzelne Fasern"], r: 1, w: "Beim Trocknen rücken auch die Fasern der beiden Blätter eng zusammen und haften. Wer Papier schöpft, legt deshalb ein Tuch oder einen Filz dazwischen." },
    },
    {
      titel: "Was wird aus Altpapier?",
      schritte: [
        {
          h: "Wasser macht wieder Brei daraus",
          t: ["Fasern haften nur, solange es trocken ist. Das weißt du aus Teil 2, und genau das nützt man beim Altpapier. Es kommt in einen Kessel mit viel Wasser, und unten rührt ein Propeller.",
            "Das Wasser drängt sich zwischen die Fasern, das Rühren zieht sie auseinander. Nach kurzer Zeit ist von den Zeitungen nichts mehr zu erkennen. Im Kessel schwimmt wieder derselbe Brei wie vorher, nur klebt jetzt noch Druckfarbe an den Fasern."],
          g(el) {
            const r = wuerfel(66), B = [[92, 70, -12], [174, 62, 8], [250, 78, -6], [128, 126, 14], [218, 128, -10]];
            const F = B.flatMap(([x, y, w]) => [0, 1, 2, 3, 4, 5].map((i) => [x + ((i % 3) - 1) * 16, y + (i < 3 ? -9 : 9), w, 58 + r() * 224, 52 + r() * 104, r() * 180, r() * 18 - 9]));
            const s = bild(el, 340, 214, "Kessel mit Wasser, Zeitungsblättern und einem Propeller", `<path class="fb" opacity=".4" d="M30 38H310V176Q310 196 290 196H50Q30 196 30 176Z"/><g id="f"></g><g id="b"></g><g id="q"><path class="fl" d="M0 -4C20 -14 40 -10 46 0C40 8 20 4 0 4C-20 14 -40 10 -46 0C-40 -8 -20 -4 0 -4Z"/></g><path class="fl" d="M164 180H176V204H164Z"/><path class="lt fett" d="M30 16V176Q30 196 50 196H290Q310 196 310 176V16"/>`), z = zeile(el); let an2 = 0;
            lauf(el, (t) => setze($(s, "#q"), { transform: `translate(170 180) scale(${an2 ? f1(Math.cos(t * 7)) : 1} 1)` }));
            regler(el, { name: "Rühren", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "noch nicht" : w < 60 ? "kurz" : "lang") }, (w) => {
              an2 = w; const q = w / 100, e = grenze((q - 0.2) / 0.8, 0, 1), g = 1 - 0.75 * q;
              $(s, "#b").innerHTML = q > 0.75 ? "" : B.map(([x, y, a]) => an(x, y, a, `<g transform="scale(${f1(g)})"><path class="fp rand" d="M-32 -24L-20 ${f1(-24 + 14 * q)}L-6 -24L10 ${f1(-24 + 18 * q)}L32 -24L${f1(32 - 14 * q)} 0L32 24L12 ${f1(24 - 16 * q)}L-10 24L-32 24L${f1(-32 + 12 * q)} 2Z"/><path class="lt dick" d="M-20 -10H18M-20 0H18M-20 10H6"/></g>`)).join("");
              $(s, "#f").innerHTML = e === 0 ? "" : `<g opacity="${f1(Math.min(1, e * 4))}">${F.map(([x, y, a, X, Y, W, h], i) => an(mische(x, X, e), mische(y, Y, e), mische(a, W, e), faser(34, 4.5, h * e) + (i % 2 ? `<circle cx="-5" cy="${f1((h * e) / 2 - 1)}" r="3.6" class="fl voll"/>` : ""))).join("")}</g>`;
              z.innerHTML = w === 0 ? "Altes Zeitungspapier im Wasser. <b>Rühr um.</b>" : w < 76 ? "Die Blätter <b>zerfallen</b> in Fetzen und Fasern." : "Nur noch <b>Fasern</b>. An vielen klebt ein Punkt Farbe.";
            });
          },
        },
        {
          h: "Seife löst die Farbe ab",
          t: ["Würde man aus diesem Brei gleich ein Blatt machen, wäre es grau. Die Farbe muss also herunter. Das geht wie bei schmutziger Wäsche: mit Seife.",
            "Seife schiebt sich zwischen Schmutz und Stoff und hebt den Schmutz ab. Hier ist die Faser der Stoff und die Druckfarbe der Schmutz. Nach dem Waschen ist die Faser sauber. Die Farbe ist aber noch nicht weg, sie schwimmt jetzt nur lose im Wasser herum."],
          g(el) {
            const r = wuerfel(17), P = Array.from({ length: 12 }, (_, i) => { const o = i % 2 ? 1 : -1; return [44 + i * 23, 95 + o * (11 + r() * 4), 30 + ((i * 7) % 12) * 25, 95 + o * (44 + r() * 30), 5 + r() * 3]; });
            const s = bild(el, 340, 190, "Eine Faser mit Farbteilchen im Seifenwasser", `<rect x="6" y="6" width="328" height="178" rx="12" class="fb" opacity=".4"/>${an(170, 95, 0, faser(304, 24))}<g id="p" class="voll"></g>`), z = zeile(el);
            regler(el, { name: "Seife", min: 0, max: 12, wert: 0, text: (w) => (w === 0 ? "keine" : w < 7 ? "ein wenig" : w < 12 ? "mehr" : "genug") }, (w) => {
              $(s, "#p").innerHTML = P.map(([x, y, X, Y, g], i) => { const q = (i * 5) % 12 < w ? 1 : 0; return `<circle cx="${f1(q ? X : x)}" cy="${f1(q ? Y : y)}" r="${f1(g)}" class="fl"/>${q ? `<circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1(g + 4)}" class="lp dick"/>` : ""}`; }).join("");
              z.innerHTML = w === 0 ? "Die <b>Farbteilchen</b> sitzen fest auf der Faser." : w < 12 ? "Die Seife <b>löst</b> ein Teilchen nach dem anderen." : "Die Faser ist sauber. Die Farbe <b>schwimmt</b> rundherum.";
            });
            zeile(el, "Eine einzelne Faser, stark vergrößert. Der Ring um ein Teilchen ist die Seife.");
          },
        },
        {
          h: "Luftblasen tragen sie nach oben",
          t: ["Wie bekommt man die lose Farbe aus dem Brei? Mit einem Trick: Man bläst von unten viele kleine Luftblasen hinein. Farbteilchen mögen kein Wasser und hängen sich an die Blasen. Die Fasern bleiben lieber im Wasser.",
            "So steigt die Farbe mit den Blasen auf und sammelt sich oben im Schaum, wie beim Schaumbad. Den Schaum zieht man ab, übrig bleibt heller Brei."],
          g(el) {
            const r = wuerfel(97), F = Array.from({ length: 16 }, (_, i) => [52 + ((i * 5) % 16) * 15.6, 84 + r() * 92, r() * 180, r() * 16 - 8]), P = Array.from({ length: 24 }, (_, i) => [38 + ((i * 7) % 24) * 11.4, 76 + r() * 106]), B = Array.from({ length: 12 }, (_, i) => [44 + ((i * 5) % 12) * 22.5, (i * 0.29) % 1, 0.2 + r() * 0.08, 8 + r() * 4]); let luft = 0;
            const s = bild(el, 340, 208, "Becken mit Brei, Luftblasen und Schaum", `<path class="fb" opacity=".4" d="M20 56H320V196H20Z"/><g id="s"></g>${F.map(([x, y, w, h]) => an(x, y, w, faser(38, 4.5, h))).join("")}<g id="p" class="voll"></g><g id="b"></g><path class="lt fett" d="M20 20V196H320V20"/>`), z = zeile(el);
            lauf(el, (t) => { $(s, "#b").innerHTML = B.slice(0, Math.ceil(luft * 1.2)).map(([x, p, v, g], i) => { const q = (t * v + p) % 1, X = x + 5 * Math.sin(t * 2 + i), Y = 190 - q * 128; return `<circle cx="${f1(X)}" cy="${f1(Y)}" r="${f1(g)}" class="fp rand voll"/>${luft < 10 && q > 0.2 ? `<circle cx="${f1(X + g * 0.8)}" cy="${f1(Y + g * 0.6)}" r="4" class="fl"/>` : ""}`; }).join(""); });
            regler(el, { name: "Luft", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "aus" : w < 5 ? "wenig" : "viel") }, (w) => {
              luft = w; const weg = Math.round(w * 2.2);
              $(s, "#p").innerHTML = P.slice(weg).map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.5" class="fl"/>`).join("");
              $(s, "#s").innerHTML = w ? Array.from({ length: 26 }, (_, i) => `<circle cx="${i < 13 ? 32 + i * 23 : 43 + (i - 13) * 21}" cy="${f1(i < 13 ? 52 : 52 - w * 1.5)}" r="${f1(8 + w * 0.4)}" class="fp rand voll"/>`).join("") + P.slice(0, weg).map(([x], i) => `<circle cx="${f1(x)}" cy="${f1(50 - (i % 3) * w * 0.8)}" r="4.5" class="fl"/>`).join("") : "";
              z.innerHTML = w === 0 ? "Farbe und Fasern schwimmen <b>durcheinander</b>. Dreh die Luft auf." : w < 9 ? "Die Blasen nehmen <b>Farbe</b> mit hinauf." : "Fast die ganze Farbe ist <b>im Schaum</b>. Ein kleiner Rest bleibt.";
            });
            zeile(el, "Schematisch. Punkte: Farbe. Striche: Fasern.");
          },
        },
        {
          h: "Daraus wird Schachtel, Zeitung, Klopapier",
          t: ["Ab hier kennst du den Weg: Brei aufs Sieb, auspressen, trocknen. Ein bisschen Farbe bleibt meist zurück, darum ist Recyclingpapier oft leicht grau. Bei Zeitungen und Schachteln aus Wellpappe stört das kaum. In Deutschland macht man sie fast nur aus Altpapier.",
            "Danach können sie wieder in die Altpapiertonne, und alles beginnt von vorne. Klopapier kommt dagegen nicht zurück. Für seine Fasern ist es die letzte Station."],
          g(el) {
            const g = [["Schachtel", "zurück in die Tonne und wieder zu Brei", 58], ["Zeitung", "zurück in die Tonne und wieder zu Brei", 170], ["Klopapier", "ab in den Kanal, die Fasern sind weg", 282]];
            const s = bild(el, 340, 226, "Schachtel, Zeitung und Klopapier, darunter Altpapiertonne und Klo", `
              <g class="q"><rect x="10" y="2" width="96" height="92" fill="transparent"/><path class="fl2 rand" d="M22 34H94V84H22Z"/><path class="fd rand" d="M22 34L36 16H108L94 34ZM94 34L108 16V66L94 84Z"/><path class="lt dick" d="M58 34V50"/></g>
              <g class="q"><rect x="122" y="2" width="96" height="92" fill="transparent"/><path class="fl2 rand" d="M132 14H208V84H132Z"/><path class="lt fett" d="M142 28H198"/><path class="lt" d="M142 42H166M142 52H166M142 62H166M142 72H166M174 42H198M174 52H198M174 62H198M174 72H198"/></g>
              <g class="q"><rect x="234" y="2" width="96" height="92" fill="transparent"/><path class="fl2 rand" d="M258 22H306V76H258Z"/><ellipse cx="282" cy="76" rx="24" ry="9" class="fl2 rand"/><ellipse cx="282" cy="22" rx="24" ry="9" class="fd rand"/><ellipse cx="282" cy="22" rx="8" ry="3.500" class="fl"/><path class="lt" d="M258 50Q282 62 306 50"/></g><g id="p"></g>
              <path class="fd rand" d="M76 158H152L146 212H82Z"/><path class="fa rand" d="M70 146H158V158H70Z"/><path class="fp rand" d="M98 172H122L130 180V202H98Z"/>
              <path class="fp rand" d="M258 134H308V170H258Z"/><path class="fp rand" d="M246 170H312C312 190 300 198 290 200V214H266V200C256 196 246 186 246 170Z"/>`), z = zeile(el);
            const nimm = (i) => { $$(s, ".fl2").forEach((e, j) => setze(e, { class: `fl2 rand ${[0, 1, 2, 2][j] === i ? "fc" : "fp"}` })); $(s, "#p").innerHTML = i === 2 ? pfeil(282, 94, 282, 126, "lt fett", 12) : pfeil(g[i][2], 94, i ? 136 : 96, 136, "lt fett", 12); z.innerHTML = `<b>${g[i][0]}:</b> ${g[i][1]}.`; };
            tippbar(s, ".q", nimm); nimm(0);
            zeile(el, "Tipp die drei Dinge an. Klopapier gibt es aus Altpapier und aus frischen Fasern.");
          },
        },
        {
          h: "Darum braucht es neue Fasern",
          t: ["Wie oft geht das? Lange hieß es, nach etwa sieben Runden sei eine Faser kaputt. Bei einem Versuch der TU Darmstadt waren die Fasern nach 25 Runden aber kaum kürzer und das Papier noch fest.",
            "Ewig geht es trotzdem nicht ohne Nachschub. Bei jedem Waschen landen auch ein paar Fasern im Abfall. Klopapier und Taschentücher fallen ganz aus. Diese Lücken füllt man mit frischen Fasern aus Holz."],
          g(el) {
            const r = wuerfel(88), P = Array.from({ length: 60 }, (_, i) => [66 + ((i * 7) % 12) * 18.9, 32 + (i % 5) * 34 + r() * 14, r() * 180, r() * 12 - 6]), rang = P.map((_, i) => (i * 37) % 60); let n = 0, neu = 0;
            const s = bild(el, 340, 226, "Ein Blatt aus alten und frischen Fasern", `<rect x="40" y="8" width="260" height="182" class="fp rand"/><g id="f" class="voll"></g>${an(66, 210, 0, faser(28, 5))}${T(86, 214, "alte Fasern", "klein")}${an(196, 210, 0, faser(28, 5, 0, "la"))}${T(216, 214, "frische", "klein")}`), z = zeile(el);
            const mal = () => { const da = Math.round(60 * 0.9 ** n); $(s, "#f").innerHTML = P.map(([x, y, w, h], i) => (rang[i] < da ? an(x, y, w, faser(36, 5, h)) : neu ? an(x, y, w, faser(36, 5, h, "la")) : "")).join(""); z.innerHTML = n === 0 ? "Das Blatt ist voll. Schick es <b>ins Altpapier</b>." : neu ? "Die Lücken sind <b>mit frischen Fasern gefüllt</b>, das Blatt bleibt voll." : n < 5 ? "Jede Runde <b>fehlen ein paar</b> Fasern." : "Es sind <b>zu wenige</b> übrig. Das wird kein gutes Blatt mehr."; };
            wahl(el, ["Ohne frische", "Mit frischen"], (i) => { neu = i; mal(); });
            regler(el, { name: "Runden", min: 0, max: 12, wert: 0, text: (w) => `${w}` }, (w) => { n = w; mal(); });
            zeile(el, "Beispiel mit angenommenen 10 Prozent Verlust pro Runde.");
          },
        },
      ],
      paare: [["Kitt", "Hält die Fasern im Baum zusammen"], ["Sieb", "Lässt Wasser durch und hält Fasern zurück"], ["Seife", "Löst die Druckfarbe von den Fasern"], ["Luftblasen", "Tragen die Druckfarbe in den Schaum"]],
      merk: "Altpapier wird im Wasser wieder zu Brei. Seife und Luftblasen holen die Farbe heraus, dann entsteht ein neues Blatt. Weil immer Fasern verloren gehen, kommen frische dazu.",
      frage: { f: "Angenommen, ab morgen wird Papier nur noch aus Altpapier gemacht, nie mehr aus Holz. Was passiert?", a: ["Nichts, denn die Fasern laufen ewig im Kreis", "Das Papier wird mit jeder Runde ein wenig weißer", "Es gibt nach und nach immer weniger Papier"], r: 2, w: "Jede Runde gehen Fasern verloren, beim Waschen und mit dem Klopapier. Ohne Nachschub aus Holz wird der Vorrat immer kleiner." },
    },
  ],
  quellen: [
    ["Austria-Forum: Papier (Faserlänge, Kochen, Vergilben, Wasseranteil, Auflösen, Farbe entfernen, Lumpen)", "https://austria-forum.org/af/AustriaWiki/Papier"],
    ["Hirn und Schennach, TU Graz: Was Fasern im Papier zusammenhält (2015)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5377052/"],
    ["Papiernetz: Fasern im Recycling, Versuch der TU Darmstadt", "https://www.papiernetz.de/wp-content/uploads/202509_25Fakten_Papierfasern.pdf"],
    ["Umweltbundesamt Deutschland: Altpapier", "https://www.umweltbundesamt.de/daten/abfall-kreislaufwirtschaft/entsorgung-verwertung-ausgewaehlter-abfallarten/altpapier"],
    ["Haftstellen und Faserverlust je Runde: angenommene Beispielwerte", ""],
  ],
};
