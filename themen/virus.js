import { $, $$, bild, zeile, regler, wahl, setze, tippbar, wuerfel, T } from "../grafik.js";

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Virus mit Stacheln, Bakterium als Stäbchen, Bauplan als Knäuel
const vir = (x, y, r, k = "fa rand") => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${Array.from({ length: 12 }, (_, i) => { const a = i * 0.5236, c = Math.cos(a), s = Math.sin(a); return `<path class="lt" d="M${(c * r).toFixed(1)} ${(s * r).toFixed(1)}L${(c * r * 1.3).toFixed(1)} ${(s * r * 1.3).toFixed(1)}"/><circle cx="${(c * r * 1.36).toFixed(1)}" cy="${(s * r * 1.36).toFixed(1)}" r="${(r * 0.13).toFixed(1)}" class="fl"/>`; }).join("")}<circle r="${r.toFixed(1)}" class="${k}${r < 14 ? " voll" : ""}"/></g>`;
const stab = (x, y, l, h, w = 0, k = "fb rand") => `<rect x="${-l / 2}" y="${-h / 2}" width="${l}" height="${h}" rx="${h / 2}" class="${k}${h < 18 ? " voll" : ""}" transform="translate(${x} ${y}) rotate(${w})"/>`;
const knaeuel = "M-34 2C-40 -18 -14 -20 -10 -4S8 14 14 -4S40 -16 36 4S10 22 0 12S-28 22 -34 2Z";
const plan = (x, y, g = 1, k = "lt dick") => `<path class="${k}" transform="translate(${x} ${y}) scale(${g})" d="${knaeuel}"/>`;
const maschine = (x, y) => `<g transform="translate(${x} ${y})"><circle r="8" class="fp rand voll"/><circle r="2.500" class="fl"/></g>`;
// Der Bauplan des Virus ist ein kurzer Faden
const faden = (x, y, g = 1, k = "la dick") => `<path class="${k}" transform="translate(${x} ${y}) scale(${g})" d="M-14 0q4.500 -10 9 0t9 0 9 0"/>`;
// Offenes Virus, in dem man den Bauplan sieht
const virOffen = (x, y, r) => `${vir(x, y, r)}<circle cx="${x}" cy="${y}" r="${r * 0.76}" class="fp rand"/>${faden(x, y, r / 24, "lt dick")}`;
// Körperzelle mit eigenem Bauplan
const zelle = (x, y, r, k = "fd rand") => `<circle cx="${x}" cy="${y}" r="${r}" class="${k}"/><circle cx="${x}" cy="${y}" r="${(r * 0.38).toFixed(1)}" class="fp rand"/>${plan(x, y, r * 0.0075, "lt")}`;
const mittel = (x, y, g = 1) => `<path class="fl" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${g})" d="M0 -5L5 0L0 5L-5 0Z"/>`;

export const karte = {
  id: "virus", kat: "natur", titel: "Virus oder Bakterium?", kurz: "Virus",
  deckel: `<path class="lt sehrfett" d="M44 146C24 150 34 172 16 178M58 160C44 174 58 184 42 194"/>${stab(108, 104, 150, 76, -42)}<path class="lt fett" transform="translate(108 104) rotate(-42)" d="${knaeuel}"/>${vir(48, 52, 19)}${vir(158, 150, 19)}`,
};

export default {
  einstieg: "Beide sind unsichtbar klein, beide können krank machen. Trotzdem sind Virus und Bakterium so verschieden wie ein Kochrezept und eine Bäckerei. Und darum hilft ein Antibiotikum nur gegen eines der beiden.",
  schaetz: { f: "Ein Bakterium wird zu zwei. Beide werden wieder zu zwei, und so weiter, 20 Runden lang. Wie viele sind es am Ende?", min: 0, max: 2000000, schritt: 10000, r: 1050000, e: "Bakterien", w: "Genau sind es 1.048.576. Jede Runde verdoppelt die Zahl, und das geht viel schneller hinauf, als man glaubt. Wie aus einem zwei werden, siehst du in Teil 1." },
  teile: [
    {
      titel: "Was ist ein Bakterium?",
      schritte: [
        {
          h: "Ein ganzes Lebewesen, nur winzig",
          t: ["Dein Körper besteht aus winzigen Bausteinen, den <b>Zellen</b>. Jede ist ein eigenes kleines Kammerl, in dem gearbeitet wird. Du hast Billionen davon.",
            "Ein <b>Bakterium</b> hat nur eine einzige Zelle. Mehr braucht es nicht, um zu leben. Mit freiem Auge siehst du es nicht: Quer über ein Haar passen ungefähr 35 Stück hintereinander. Unter dem Mikroskop schaut es oft aus wie ein Stäbchen oder eine Kugel."],
          g(el) {
            const B = 300 / 35, s = bild(el, 340, 190, "Ein Haar, stark vergrößert, darauf eine Reihe Bakterien", `<g class="zu"></g><rect x="20" y="92" width="300" height="110" class="fd"/><path class="lt dick" d="M20 92V200M320 92V200"/><path class="ld" d="M70 92V122L90 130M150 92V116M230 92V120L210 128M280 92V114M50 190V166M130 190V170L150 162M214 190V172"/><g id="b"></g><path class="ld" d="M22 142L36 66M30 142L100 66"/><circle cx="68" cy="44" r="38" class="fgp rand"/>${stab(68, 44, 58, 24)}${plan(68, 44, 0.5, "lt")}${T(118, 38, "ein Bakterium", "klein")}${T(118, 54, "unter der Lupe", "klein")}${T(312, 182, "ein einziges Haar", "klein ende")}`), z = zeile(el);
            regler(el, { name: "Bakterien hintereinander", min: 1, max: 35, wert: 1, text: (n) => n }, (n) => {
              $(s, "#b").innerHTML = Array.from({ length: n }, (_, i) => stab(20 + B * (i + 0.5), 146, B - 0.6, 4.4)).join("");
              z.innerHTML = n < 35 ? `Das kleine Stricherl links ist das erste Bakterium. ${n > 20 ? "Das Haar ist <b>noch nicht überquert</b>." : "Schieb weiter bis zum rechten Rand."}` : "<b>35 Bakterien</b> reichen einmal quer über das Haar.";
            });
            zeile(el, "Eigene Rechnung: Haar 0,07 Millimeter dick, Bakterium 2 Tausendstelmillimeter lang. Beides schwankt.");
          },
        },
        {
          h: "Innen wie eine kleine Bäckerei",
          t: ["Stell dir das Bakterium wie eine winzige Bäckerei vor. Außen steht eine feste Mauer, die <b>Zellwand</b>. Drinnen liegt ein Rezeptbuch, in dem steht, wie alles gebaut wird. Das ist der <b>Bauplan</b>, auch Erbgut genannt.",
            "Nach diesem Plan arbeiten viele kleine <b>Maschinen</b>, das sind die Bäcker. Von außen kommt Nahrung herein, das ist das Mehl. Ein Bakterium macht also alles selbst: Es frisst, baut und wächst."],
          g(el) {
            const B = [[124, 116], [262, 74], [284, 112]], baecker = (x, y) => `<g transform="translate(${x} ${y})"><path class="fd rand" d="M-14 24V16Q-14 8 0 8T14 16V24Z"/><circle r="9" class="fp rand"/><path class="fp rand" d="M-8 -5V-12Q-14 -20 -4 -20Q0 -25 4 -20Q14 -20 8 -12V-5Z"/></g>`;
            const s = bild(el, 340, 206, "Eine Bäckerei oder ein Bakterium mit denselben vier Teilen", `<g id="g"></g>`), z = zeile(el);
            const schild = (N) => `<path class="lt" d="M200 26V40M42 160V134M172 160V116M284 160V${132}"/>${T(200, 20, N[0], "mitte fett")}${T(42, 178, N[1], "mitte fett")}${T(172, 178, N[2], "mitte fett")}${T(284, 178, N[3], "mitte fett")}`;
            wahl(el, ["Bäckerei", "Bakterium"], (i) => {
              $(s, "#g").innerHTML = i ? `${stab(200, 94, 236, 104)}<rect x="82" y="42" width="236" height="104" rx="52" class="lt fett"/>${plan(190, 92, 1.25)}${[[116, 92], [136, 122], [262, 74], [284, 112], [140, 64], [232, 126]].map(([x, y]) => maschine(x, y)).join("")}${[[28, 92], [50, 112], [56, 82], [32, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" class="fc rand voll"/>`).join("")}${schild(["Zellwand", "Nahrung", "Bauplan", "Maschinen"])}`
                : `<path class="fp rand" d="M84 146V42H316V146Z"/><path class="lt sehrfett" d="M84 146V42H316V146Z"/><path class="fp" d="M79 92H89V130H79Z"/><path class="fa rand" d="M160 80Q176 72 192 80V112Q176 104 160 112ZM192 80Q208 72 224 80V112Q208 104 192 112Z"/><path class="lt" d="M167 88H185M167 96H185M199 88H217M199 96H217"/>${B.map(([x, y]) => baecker(x, y)).join("")}<path class="fc rand" d="M26 96H58L62 130H22Z"/><path class="lt dick" d="M28 96Q42 88 56 96"/>${schild(["Mauer", "Mehl", "Rezeptbuch", "Bäcker"])}`;
              z.innerHTML = i ? "Alles da, nur heißt es anders. Das Bakterium <b>arbeitet selbst</b>." : "Mauer, Rezeptbuch, Bäcker, Mehl: So eine Bäckerei <b>läuft von allein</b>.";
            });
            zeile(el, "Vereinfacht gezeichnet. Einige wenige Arten haben keine Zellwand.");
          },
        },
        {
          h: "Aus einem werden zwei",
          t: ["Ist genug Nahrung da, verdoppelt sich die ganze Bäckerei. Das Bakterium schreibt seinen Bauplan ab, wird länger und zieht in der Mitte eine neue Wand ein. Dann trennen sich die Hälften. Aus einem sind zwei geworden.",
            "Beide können sich wieder teilen: 4, 8, 16. In echt wird irgendwann der Platz oder die Nahrung knapp. Wichtig ist: Ein Bakterium <b>vermehrt sich selbst</b>. Es braucht dafür nur etwas zu fressen."],
          g(el) {
            const L = 56, H = 26, P = [[[170, 100]], [[108, 100], [232, 100]], [[64, 62], [126, 140], [214, 62], [276, 140]], [[44, 38], [118, 64], [60, 162], [136, 132], [206, 64], [290, 38], [206, 138], [286, 164]]];
            const s = bild(el, 340, 200, "Bakterien teilen sich", `<g id="g"></g>`), z = zeile(el);
            regler(el, { name: "Runde", min: 0, max: 3, schritt: 0.05, wert: 0.4, text: (v) => `${Math.floor(v + 0.001)} fertig` }, (v) => {
              const g = Math.floor(v + 0.001), f = v - g < 0.01 ? 0 : v - g, a = P[g]; let mitte = [];
              a.forEach(([x, y], i) => { if (!f) { mitte.push([x, y]); return; } const u = Math.min(1, f / 0.6), q = Math.max(0, (f - 0.6) / 0.4); [-1, 1].forEach((d, j) => { const [zx, zy] = P[g + 1][2 * i + j], sx = x + (d * u * L) / 2; mitte.push([sx + (zx - sx) * q, y + (zy - y) * q]); }); });
              $(s, "#g").innerHTML = mitte.map(([x, y]) => stab(x.toFixed(1), y.toFixed(1), L, H)).join("") + mitte.map(([x, y]) => stab(x.toFixed(1), y.toFixed(1), L - 2, H - 2, 0, "fb")).join("") + mitte.map(([x, y]) => plan(x.toFixed(1), y.toFixed(1), 0.42, "lt")).join("");
              z.innerHTML = !f ? (g ? `${g === 1 ? "Eine Runde" : `${g} Runden`}: Jetzt sind es <b>${2 ** g} Bakterien</b>.` : "<b>Ein Bakterium</b>, gut gefüttert.") : f < 0.6 ? "Der Bauplan wird <b>verdoppelt</b>, die Zelle wird länger." : "In der Mitte entsteht eine Wand, die Hälften <b>trennen sich</b>.";
            });
          },
        },
        {
          h: "Die meisten tun dir nichts",
          t: ["Bakterien gibt es fast überall, auch auf dir und in dir. Die meisten schaden dir nicht, viele helfen sogar. Im Darm zerlegen sie Essen, mit dem du allein nichts anfangen kannst. Andere machen aus Milch Joghurt.",
            "Nur ein kleiner Teil macht krank. Solche Bakterien geben zum Beispiel Gift ab oder schädigen die Stelle, an der sie sich vermehren. Wie man sie wieder loswird, kommt in Teil 3."],
          g(el) {
            const O = [[112, 76, "Hals", "Manche Bakterien machen hier <b>krank</b>, dann tut der Hals weh."], [56, 128, "Haut", "Harmlose Bakterien besetzen den Platz. Schädliche haben es dadurch <b>schwerer</b>."], [112, 152, "Darm", "Hier <b>helfen</b> sehr viele Bakterien beim Verdauen."], [270, 128, "Joghurt", "Bakterien machen die Milch <b>sauer und dick</b>. So wird sie zu Joghurt."]];
            const s = bild(el, 340, 218, "Ein Mensch und ein Glas Joghurt mit vier Stellen zum Antippen", `<g class="zu"></g><path class="fd rand" d="M100 54H124V74Q160 78 166 104L178 226H148L144 130V226H80V130L76 226H46L58 104Q64 78 100 74Z"/><circle cx="112" cy="36" r="26" class="fp rand"/><circle cx="103" cy="33" r="2.500" class="fl"/><circle cx="121" cy="33" r="2.500" class="fl"/><path class="lt dick" d="M103 46Q112 52 121 46"/>
              <path class="fp rand" d="M232 88H308L300 196H240Z"/><path class="fd" d="M235 104H305L299 194H241Z"/><path class="fc rand" d="M228 78H312V92H228Z"/>
              ${O.map(([x, y, n], i) => `<g class="o"><circle cx="${x}" cy="${y}" r="24" fill="none" pointer-events="all"/><circle cx="${x}" cy="${y}" r="19" class="fgp rand ho"/>${stab(x - 3, y - 6, 20, 8, -20)}${stab(x + 3, y + 6, 20, 8, 15)}</g>${i % 2 ? "" : `<path class="lt" d="M${x + 20} ${y}L184 ${i ? 160 : 62}"/>`}${T([188, 8, 188, 270][i], [66, 102, 165, 172][i], n, i === 3 ? "klein mitte fett" : "klein fett")}`).join("")}`), z = zeile(el);
            const nimm = (i) => { $$(s, ".ho").forEach((c, j) => { setze(c, { class: `${i === j ? "fc" : "fgp"} rand ho` }); c.style.strokeWidth = i === j ? 4 : ""; }); z.innerHTML = `<b>${O[i][2]}:</b> ${O[i][3]}`; };
            tippbar(s, ".o", nimm); nimm(2);
            zeile(el, "Tipp die Kreise an.");
          },
        },
      ],
      merk: "Ein Bakterium ist ein ganzes Lebewesen aus einer einzigen Zelle. Es frisst, arbeitet und teilt sich selbst. Die meisten schaden dir nicht, manche helfen sogar.",
      frage: { f: "Du rührst einen Löffel Joghurt in warme Milch. Am nächsten Tag sind darin viel mehr Bakterien. Woher kommen die meisten?", a: ["Sie sind aus der Luft hineingefallen", "Die Milch hat sie selbst hergestellt", "Sie haben gefressen und sich geteilt"], r: 2, w: "In der Milch finden sie Nahrung, und warm ist es auch. Mehr braucht ein Bakterium nicht, um sich selbst zu verdoppeln. Nach genug Runden wird aus der Milch Joghurt." },
    },
    {
      titel: "Was ist ein Virus?",
      schritte: [
        {
          h: "Nur ein Rezept in einem Kuvert",
          t: ["Das Bakterium aus Teil 1 war wie eine ganze Bäckerei, mit Mauer, Rezeptbuch und Bäckern. Ein <b>Virus</b> ist viel weniger: nur ein Rezept in einem Kuvert.",
            "Das Rezept ist sein Bauplan, das Kuvert eine <b>Hülle</b>. Eigene Maschinen hat es nicht. Ein Virus frisst nicht, wächst nicht und kann sich allein nicht vermehren. Ob man es überhaupt lebendig nennen soll, ist umstritten."],
          g(el) {
            const M = [[46, 76], [60, 112], [154, 74], [146, 114], [98, 118]], N = [[22, 24], [60, 18], [150, 20]];
            const s = bild(el, 340, 204, "Links ein Bakterium, rechts ein Virus, beide offen", `${stab(100, 94, 172, 84)}<rect x="14" y="52" width="172" height="84" rx="42" class="lt fett"/><g id="p"></g><g id="m">${M.map(([x, y]) => maschine(x, y)).join("")}</g><g id="n">${N.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" class="fc rand voll"/>`).join("")}</g><path id="pf" class="lt dick" d="M100 24V46M93 38L100 46L107 38"/>${virOffen(270, 94, 40)}<path id="v" class="lc fett" transform="translate(270 94) scale(1.67)" d="M-14 0q4.500 -10 9 0t9 0 9 0"/>${T(100, 172, "Bakterium", "klein mitte")}${T(270, 172, "Virus", "klein mitte")}${T(100, 194, "hat es", "mitte fett")}<text id="t" x="270" y="194" class="mitte fett"></text>`), z = zeile(el);
            wahl(el, ["Bauplan", "Maschine", "Nahrung"], (i) => {
              $(s, "#p").innerHTML = plan(100, 88, 1, i ? "lt dick" : "lc sehrfett"); $$(s, "#m g").forEach((g) => setze(g.firstElementChild, { class: `${i === 1 ? "fc" : "fp"} rand voll` }));
              setze($(s, "#n"), { opacity: i === 2 ? 1 : 0 }); setze($(s, "#pf"), { opacity: i === 2 ? 1 : 0 }); setze($(s, "#v"), { opacity: i ? 0 : 1 }); $(s, "#t").textContent = ["hat einen", "hat keine", "braucht keine"][i]; $$(s, "text")[2].textContent = ["hat einen", "hat viele", "braucht sie"][i];
              z.innerHTML = ["Einen <b>Bauplan</b> haben beide.", "Ohne <b>Maschinen</b> kann das Virus seinen Plan nicht selbst umsetzen.", "Wo nichts arbeitet, braucht es auch <b>keine Nahrung</b>."][i];
            });
            zeile(el, "Nicht im gleichen Maßstab. Manche Viren haben außen noch eine zweite Hülle.");
          },
        },
        {
          h: "Ein Winzling neben dem Bakterium",
          t: ["Weil so wenig drinsteckt, kommt ein Virus mit viel weniger Platz aus. Typisch ist ungefähr ein Zwanzigstel von der Länge eines Bakteriums.",
            "Wäre das Virus ein Tischtennisball, dann wäre das Bakterium ein Fass von 80 Zentimetern. Bakterien sieht man mit einem guten Lichtmikroskop. Für die meisten Viren reicht das nicht, die zeigt erst ein Elektronenmikroskop."],
          g(el) {
            const s = bild(el, 340, 166, "Ein Bakterium, darunter eine Reihe Viren", `${stab(170, 62, 300, 104)}<rect x="24" y="14" width="292" height="96" rx="48" class="lt"/>${plan(170, 62, 2.1)}<path class="ld punktiert" d="M20 62V158M320 62V158"/><g id="v"></g>`), z = zeile(el);
            regler(el, { name: "Viren hintereinander", min: 1, max: 20, wert: 1, text: (n) => n }, (n) => { $(s, "#v").innerHTML = Array.from({ length: n }, (_, i) => vir(27.5 + i * 15, 138, 5.3)).join(""); z.innerHTML = n < 20 ? "Oben ein Bakterium, darunter die Viren. <b>Noch zu kurz.</b>" : "<b>20 Viren</b> sind so lang wie ein Bakterium."; });
            zeile(el, "Gerechnet mit 0,1 und 2 Tausendstelmillimetern. Es gibt auch größere und kleinere.");
          },
        },
        {
          h: "Es braucht eine fremde Bäckerei",
          t: ["Ein Rezept allein backt kein Brot. Das Virus braucht eine Bäckerei, die schon läuft: eine lebende Zelle. Auch deine Körperzellen haben einen Bauplan und Maschinen.",
            "Suchen kann das Virus nicht, es wird nur mitgetragen, etwa in Tröpfchen beim Husten. Trifft es zufällig auf eine Zelle, muss seine Außenseite genau zu einer Stelle an der Zelle passen. Nur dann bleibt es hängen."],
          g(el) {
            const s = bild(el, 340, 200, "Ein Virus treibt auf eine Zelle zu", `<g class="zu"></g><g id="d"></g><circle cx="330" cy="100" r="130" class="fd rand"/><circle cx="316" cy="100" r="42" class="fp rand"/>${plan(312, 100, 0.8)}<g id="v"></g>${T(282, 172, "deine Zelle", "klein mitte")}`), z = zeile(el);
            let p = 0, w = 0;
            const mal = () => {
              const ab = p && w > 90, x = ab ? 131.5 - (w - 90) * 6 : 50 + w * 0.905, y = ab ? 100 - (w - 90) * 2 : 100;
              $(s, "#d").innerHTML = [-44, -22, 0, 22, 44].map((a) => `<g transform="rotate(${a} 330 100)">${p ? `<path class="fc rand" d="M201 90L185 100L201 110Z"/>` : `<path class="lt fett" d="M200 100H193"/><path class="lc sehrfett" d="M183 91Q194 91 194 100T183 109"/>`}</g>`).join("");
              $(s, "#v").innerHTML = virOffen(x, y, 34);
              z.innerHTML = ab ? "Die Stelle <b>passt nicht</b>. Das Virus prallt ab, nichts passiert." : w > 97 ? "Es passt und <b>bleibt hängen</b>. Jetzt kommt der Bauplan hinein." : "Das Virus <b>treibt</b> zufällig auf die Zelle zu.";
            };
            wahl(el, ["Passt", "Passt nicht"], (i) => { p = i; mal(); });
            regler(el, { name: "Weg zur Zelle", min: 0, max: 100, wert: 30, text: () => "" }, (x) => { w = x; mal(); });
            zeile(el, "Schematisch. Darum befällt ein bestimmtes Virus nur bestimmte Zellen.");
          },
        },
        {
          h: "Die Zelle backt das fremde Rezept",
          t: ["Jetzt kommt der Bauplan des Virus in die Zelle. Ihre Maschinen merken nicht, dass er fremd ist. Sie arbeiten ab, was man ihnen vorlegt, und bauen lauter Virusteile.",
            "Die Teile setzen sich zu vielen neuen Viren zusammen. Dann kommen sie frei, und die Zelle geht dabei oft zugrunde. Das Virus hat sich also nicht selbst vermehrt. Die Zelle hat es getan, nach fremdem Plan."],
          g(el) {
            const innen = [[112, 92], [122, 146], [158, 176], [206, 172], [234, 136], [226, 88]], M = [[140, 62], [204, 62], [100, 120], [244, 112], [184, 182]], aus = [[40, 40], [300, 44], [32, 118], [312, 126], [60, 190], [284, 190], [146, 104], [200, 140]];
            const V = [["angedockt", "Das Virus <b>hängt</b> außen an der Zelle."], ["Plan hinein", "Sein <b>Bauplan</b> gelangt in die Zelle."], ["Teile bauen", "Die Maschinen der Zelle bauen <b>Hüllen</b> und schreiben den Plan ab."], ["fertig", "Aus den Teilen werden <b>neue Viren</b>."], ["frei", "Die Viren kommen <b>frei</b>. Die Zelle ist zerstört."]];
            const s = bild(el, 340, 218, "Eine Zelle, in der aus einem Virus viele werden", `<g id="g"></g>`), z = zeile(el);
            regler(el, { name: "Ablauf", min: 0, max: 4, wert: 0, text: (k) => `${k + 1}. ${V[k][0]}` }, (k) => {
              $(s, "#g").innerHTML = `${k < 4 ? zelle(172, 124, 84) + M.map(([x, y]) => maschine(x, y)).join("") : `<circle cx="172" cy="124" r="84" class="leer"/>`}${k < 2 ? vir(172, 22, 13, k ? "fp rand" : "fa rand") : ""}${k === 1 ? faden(172, 62, 1.5) : ""}${k === 2 ? innen.map(([x, y], i) => (i % 2 ? faden(x, y, 1.1) : vir(x, y, 9, "fp rand"))).join("") : ""}${k === 3 ? innen.map(([x, y]) => vir(x, y, 10)).join("") : ""}${k === 4 ? aus.map(([x, y]) => vir(x, y, 12)).join("") : ""}`;
              z.innerHTML = V[k][1];
            });
            zeile(el, "Kleine Kreise mit Punkt: Maschinen der Zelle. Stark vereinfacht, der genaue Weg ist von Virus zu Virus verschieden.");
          },
        },
        {
          h: "Und dann die nächste Zelle",
          t: ["Die neuen Viren treiben zu den Nachbarzellen, und dort beginnt alles von vorne. Runde für Runde sind mehr Zellen betroffen. Irgendwann spürst du es, zum Beispiel als Halsweh oder Schnupfen.",
            "Dein Körper schaut dabei nicht zu. Seine Abwehr, das <b>Immunsystem</b>, räumt Viren und befallene Zellen weg. Auch Beschwerden wie Fieber kommen von diesem Kampf. Mit einem gewöhnlichen Schnupfen wird der Körper meist allein fertig."],
          g(el) {
            const Z = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 6 - (r % 2); c++) Z.push([30 + c * 56 + (r % 2) * 28, 28 + r * 49]);
            const ring = Z.map(([x, y]) => Math.round(Math.hypot(x - 170, y - 77) / 56));
            const s = bild(el, 340, 204, "Viele Zellen, das Virus breitet sich aus", `<g id="g"></g>`), z = zeile(el);
            regler(el, { name: "Runde", min: 0, max: 3, wert: 0, text: (k) => k }, (k) => {
              let b = 0, t = 0;
              $(s, "#g").innerHTML = Z.map(([x, y], i) => { if (ring[i] < k) { t++; return `<circle cx="${x}" cy="${y}" r="23" class="leer"/>`; } if (ring[i] === k) { b++; return `<circle cx="${x}" cy="${y}" r="24" class="fd rand"/>${[[-8, -6], [9, -5], [0, 10]].map(([a, c]) => vir(x + a, y + c, 5)).join("")}`; } return zelle(x, y, 24); }).join("");
              z.innerHTML = k ? `<b>${b} ${b === 1 ? "Zelle" : "Zellen"}</b> gerade befallen, ${t} schon zerstört.` : "Am Anfang ist es <b>eine einzige</b> Zelle.";
            });
            zeile(el, "So wäre es ohne Abwehr. Das Immunsystem bremst das Ganze. Schematisch.");
          },
        },
      ],
      merk: "Ein Virus ist ein Bauplan in einer Hülle. Allein kann es nichts. Erst eine fremde Zelle baut nach seinem Plan neue Viren und geht dabei oft zugrunde.",
      frage: { f: "Auf einer warmen Türschnalle kleben Viren. Werden es über Nacht von selbst mehr?", a: ["Nein, ihnen fehlt eine lebende Zelle", "Ja, sie teilen sich wie die Bakterien", "Ja, denn Wärme lässt sie schnell wachsen"], r: 0, w: "Ohne Zelle ist ein Virus nur ein Rezept, das niemand liest. Mehr werden es erst, wenn sie in passende Zellen kommen." },
    },
    {
      titel: "Warum hilft ein Antibiotikum nur gegen eines?",
      schritte: [
        {
          h: "Ein Mittel braucht ein Ziel",
          t: ["Manche Bakterien machen krank. Dann will man sie treffen, deine eigenen Zellen aber nicht. Beide sind wie kleine Bäckereien, mit Bauplan und Maschinen. Einen großen Unterschied gibt es: Das Bakterium hat eine feste Mauer, die Zellwand. Deine Zellen haben keine.",
            "Genau so etwas sucht man: ein Ziel, das nur das Bakterium hat. Mittel, die Bakterien auf diese Art angreifen, heißen <b>Antibiotika</b>."],
          g(el) {
            const s = bild(el, 340, 186, "Links ein Bakterium, rechts eine Körperzelle, Ziele sind markiert", `<g id="g"></g>${T(90, 180, "Bakterium", "klein mitte")}${T(262, 180, "deine Zelle", "klein mitte")}`), z = zeile(el);
            const ziel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" class="la fett"/><path class="la dick" d="M${x - r - 7} ${y}H${x - r + 7}M${x + r - 7} ${y}H${x + r + 7}M${x} ${y - r - 7}V${y - r + 7}M${x} ${y + r - 7}V${y + r + 7}"/>`;
            wahl(el, ["Bauplan", "Maschine", "Zellwand"], (i) => {
              $(s, "#g").innerHTML = `${stab(90, 86, 160, 84)}<rect x="10" y="44" width="160" height="84" rx="42" class="${i === 2 ? "la" : "lt"} fett"/>${plan(82, 82, 0.8)}${maschine(138, 78)}${maschine(128, 108)}${maschine(40, 104)}${zelle(262, 86, 66)}${maschine(262, 40)}${maschine(218, 110)}${maschine(308, 104)}${i === 0 ? ziel(82, 84, 35) + ziel(262, 86, 32) : ""}${i === 1 ? ziel(138, 78, 15) + ziel(262, 40, 15) : ""}`;
              z.innerHTML = ["Einen Bauplan haben <b>beide</b>. Einfach draufzielen würde auch dir schaden.", "Maschinen haben beide, aber <b>etwas anders gebaut</b>. Manche Antibiotika nützen genau das.", "Die Wand hat <b>nur das Bakterium</b>. Ein gutes Ziel."][i];
            });
            zeile(el, "Was soll das Mittel treffen? Probier alle drei. Nicht im gleichen Maßstab.");
          },
        },
        {
          h: "Ohne Mauer geht nichts mehr",
          t: ["Das bekannteste Beispiel ist Penicillin. Wächst ein Bakterium, muss es seine Wand ständig vergrößern, wie Maurer an einem Haus. Penicillin hält diese Maurer auf.",
            "Das Bakterium wächst weiter, aber die Wand bekommt Lücken. Von innen drückt Wasser dagegen, bis sie nachgibt. Dann geht das Bakterium zugrunde. Andere Antibiotika haben andere Ziele, aber das Prinzip bleibt: Sie treffen etwas, das zum Bakterium gehört."],
          g(el) {
            const r = wuerfel(9), tr = Array.from({ length: 40 }, () => [12 + r() * 316, 10 + r() * 166]).filter(([x, y]) => Math.abs(x - 170) > 126 || Math.abs(y - 93) > 62), saft = Array.from({ length: 16 }, () => [(r() - 0.5) * 170, (r() - 0.5) * 60]);
            const s = bild(el, 340, 186, "Ein Bakterium, dessen Wand Lücken bekommt", `<g id="t"></g><rect id="k" x="60" y="46" width="220" height="94" rx="47" class="fb"/><g id="p">${plan(170, 92, 1.2)}</g><g id="i"></g><rect id="w" x="58" y="44" width="224" height="98" rx="49" class="lt fett"/>`), z = zeile(el);
            regler(el, { name: "Penicillin", min: 0, max: 100, wert: 0, text: (w) => (w < 5 ? "keines" : w < 45 ? "wirkt kurz" : w < 80 ? "wirkt länger" : "wirkt lange") }, (w) => {
              const p = w / 100, a = Math.max(0, (p - 0.35) / 0.65);
              $(s, "#t").innerHTML = tr.slice(0, Math.round(p * tr.length)).map(([x, y]) => mittel(x, y)).join(""); setze($(s, "#k"), { opacity: (1 - a * 0.75).toFixed(2) }); setze($(s, "#p"), { opacity: (1 - a * 0.7).toFixed(2) });
              setze($(s, "#w"), { "stroke-dasharray": w < 5 ? "none" : `${(34 - 26 * p).toFixed(1)} ${(4 + 24 * p).toFixed(1)}` });
              $(s, "#i").innerHTML = saft.map(([x, y]) => `<circle cx="${(170 + x * (1 + a * 0.7)).toFixed(1)}" cy="${(93 + y * (1 + a * 1.3)).toFixed(1)}" r="4" class="fp rand voll"/>`).join("");
              z.innerHTML = w < 5 ? "Die Wand ist <b>dicht</b>." : w < 45 ? "Der Nachschub fehlt, die Wand bekommt <b>Lücken</b>." : w < 80 ? "Die Wand hält nicht mehr, der Inhalt <b>rinnt aus</b>." : "Das Bakterium ist <b>zerstört</b>.";
            });
            zeile(el, "Schematisch. Die kleinen Rauten sind das Penicillin.");
          },
        },
        {
          h: "Beim Virus gibt es nichts zu treffen",
          t: ["Und das Virus? Das ist ja nur ein Rezept im Kuvert. Es hat keine Mauer und keine eigenen Maschinen. Ein Antibiotikum findet dort nichts, was es kaputt machen könnte.",
            "Vermehrt wird das Virus in deinen Zellen, von deinen Maschinen. Auch die lässt das Mittel in Ruhe, und das soll es ja. Gegen manche Viren gibt es eigene Mittel. Impfungen bereiten das Immunsystem auf bestimmte Viren oder Bakterien vor. Beides ist kein Antibiotikum."],
          g(el) {
            const X = [58, 168, 278], W = ["<b>Getroffen.</b> Die Wand bricht, das Bakterium geht zugrunde.", "<b>Nichts passiert.</b> Es gibt keine Wand und keine Maschinen.", "<b>Nichts passiert.</b> Deine Zelle hat keine Zellwand, und die Viren darin auch nicht."], da = [0, 0, 0];
            const s = bild(el, 340, 196, "Bakterium, Virus und befallene Körperzelle zum Antippen", X.map((x, i) => `<g class="o"><rect x="${x - 54}" y="4" width="108" height="190" fill="none" pointer-events="all"/><g class="k"></g>${T(x, 168, ["Bakterium", "Virus", "Zelle mit"][i], "klein mitte")}${i === 2 ? T(x, 184, "Viren", "klein mitte") : ""}</g>`).join("")), z = zeile(el, "Tipp etwas an, um das Antibiotikum <b>draufzutropfen</b>.");
            const mal = () => $$(s, ".k").forEach((g, i) => {
              const x = X[i], tropf = da[i] ? [[-40, 40], [40, 46], [-42, 118], [41, 124], [-16, 18], [18, 134], [20, 20], [-18, 138]].map(([a, y]) => mittel(x + a, y)).join("") : "";
              g.innerHTML = [`<g opacity="${da[0] ? 0.3 : 1}">${stab(x, 78, 96, 46, 90)}<g transform="rotate(90 ${x} 78)">${plan(x, 78, 0.75)}</g></g><rect x="${x - 23}" y="30" width="46" height="96" rx="23" class="lt fett"${da[0] ? ` stroke-dasharray="9 17"` : ""}/>`, virOffen(x, 78, 27), `${zelle(x, 78, 42)}${[[-26, -14], [25, -16], [0, 29]].map(([a, b]) => vir(x + a, 78 + b, 7)).join("")}`][i] + tropf;
            });
            tippbar(s, ".o", (i) => { da[i] = 1; mal(); z.innerHTML = W[i]; }); mal();
            zeile(el, "Am Beispiel Penicillin. Schematisch, nicht im gleichen Maßstab.");
          },
        },
        {
          h: "Die Unempfindlichen bleiben übrig",
          t: ["Beim Abschreiben des Bauplans passieren Bakterien kleine Fehler. Die meisten bringen ihnen nichts. Ganz selten macht einer das Bakterium zufällig unempfindlich gegen ein Mittel. Man sagt, es ist <b>resistent</b>.",
            "Kommt nun das Antibiotikum, sterben die anderen, und das resistente hat allen Platz für sich. Es teilt sich, und seine Nachkommen erben den Schutz. Das Mittel hat es also nicht resistent gemacht. Es hat nur die anderen weggeräumt."],
          g(el) {
            const P = Array.from({ length: 20 }, (_, i) => [38 + (i % 5) * 66, 26 + Math.floor(i / 5) * 44, [12, -18, 6, 24, -8][(i * 3 + Math.floor(i / 5)) % 5]]), R = 12, folge = P.map((_, i) => i).sort((a, b) => Math.hypot(P[a][0] - P[R][0], P[a][1] - P[R][1]) - Math.hypot(P[b][0] - P[R][0], P[b][1] - P[R][1]));
            const V = [["vorher", "Eines von 20 ist zufällig <b>resistent</b>, das andersfarbige."], ["Mittel kommt", "Das Mittel trifft alle, <b>nur das resistente</b> überlebt."], ["Zeit vergeht", "Es teilt sich. Alle neuen sind <b>auch resistent</b>."], ["Mittel nochmal", "Diesmal <b>wirkt es nicht mehr</b>."]];
            const s = bild(el, 340, 186, "Zwanzig Bakterien, eines davon ist resistent", `<g id="g"></g>`), z = zeile(el);
            regler(el, { name: "Ablauf", min: 0, max: 3, wert: 0, text: (k) => `${k + 1}. ${V[k][0]}` }, (k) => {
              $(s, "#g").innerHTML = folge.map((i, j) => { const [x, y, w] = P[i], c = i === R || k > 1; return k === 1 && !c ? stab(x, y, 44, 20, w, "leer") : stab(x, y, 44, 20, w, c ? "fc rand" : "fb rand"); }).join("") + (k % 2 ? P.map(([x, y], i) => (i % 5 < 4 ? mittel(x + 33, y + (i % 2 ? 12 : -4)) : "")).join("") : "");
              z.innerHTML = V[k][1];
            });
            zeile(el, "Vereinfacht. Resistente sind in echt viel seltener als eines von 20. Bakterien können den Schutz auch untereinander weitergeben.");
          },
        },
        {
          h: "Nützen kann es nur gegen Bakterien",
          t: ["Jeder Einsatz kann also resistente Bakterien übrig lassen und auch nützliche treffen. Steckt hinter einer Krankheit ein Bakterium, kann sich das trotzdem auszahlen. Bei einem Virus bleibt nur der Nachteil.",
            "Laut WHO war 2023 weltweit ungefähr jede sechste im Labor bestätigte Infektion mit Bakterien resistent. Ob hinter deinem Husten ein Virus oder ein Bakterium steckt, spürst du nicht sicher. Ob du ein Antibiotikum brauchst, entscheidet darum die Ärztin oder der Arzt."],
          g(el) {
            const P = [[-34, -22], [28, -30], [-4, 4], [-36, 32], [34, 28]], W = [18, -24, 8, -14, 30]; let v = 0, m = 0;
            const s = bild(el, 340, 190, "Links der Krankmacher, rechts nützliche Bakterien im Darm", `<circle cx="88" cy="84" r="72" class="fd rand"/><circle cx="252" cy="84" r="72" class="fd rand"/><g id="g"></g>${T(88, 180, "Krankmacher", "klein mitte fett")}${T(252, 180, "nützliche Helfer", "klein mitte fett")}`), z = zeile(el);
            const mal = () => {
              $(s, "#g").innerHTML = P.map(([x, y], i) => (v ? vir(88 + x, 84 + y, 11) : stab(88 + x, 84 + y, 40, 18, W[i], m ? "leer" : "fb rand"))).join("") + P.map(([x, y], i) => stab(252 + x, 84 + y, 40, 18, -W[i], m && i % 2 === 0 ? "leer" : "fb rand")).join("") + (m ? [88, 252].map((a) => [[0, -46], [-54, 4], [46, 0], [2, 44], [-8, -22]].map(([x, y]) => mittel(a + x, 84 + y)).join("")).join("") : "");
              z.innerHTML = !m ? (v ? "Dahinter steckt ein <b>Virus</b>. Was würde das Mittel bringen?" : "Dahinter steckt ein <b>Bakterium</b>. Was würde das Mittel bringen?") : v ? "Die Viren bleiben, nur Helfer sind weg. <b>Kein Nutzen, nur Schaden.</b>" : "Die Krankmacher sind weg, ein paar Helfer auch. <b>Nutzen und Schaden.</b>";
            };
            wahl(el, ["Bakterium", "Virus"], (i) => { v = i; mal(); });
            wahl(el, ["Ohne Mittel", "Mit Mittel"], (i) => { m = i; mal(); });
            zeile(el, "Schematisch. Zum Verstehen, nicht als Ratschlag.");
          },
        },
      ],
      paare: [["Bakterium", "Eine ganze Zelle, die frisst und sich teilt"], ["Virus", "Ein Bauplan in einer Hülle, allein untätig"], ["Antibiotikum", "Greift an, was zum Bakterium gehört"], ["Resistent", "Unempfindlich gegen ein Mittel"]],
      merk: "Ein Antibiotikum greift etwas an, das Bakterien haben, zum Beispiel ihre Wand. Ein Virus hat das alles nicht. Und jeder Einsatz kann resistente Bakterien übrig lassen.",
      frage: { f: "Jemand hat die Grippe, und die kommt von einem Virus. Was macht Penicillin mit den Viren?", a: ["Es wirkt auch, nur etwas langsamer", "Gar nichts, es findet kein Ziel", "Es macht Löcher in ihre Hülle"], r: 1, w: "Penicillin stört den Bau der Zellwand, und die hat ein Virus nicht. Seine Hülle ist etwas ganz anderes. Treffen würde das Mittel nur Bakterien, auch nützliche." },
    },
  ],
  quellen: [
    ["Apotheken Umschau: Unterschied zwischen Viren und Bakterien", "https://www.apotheken-umschau.de/krankheiten-symptome/infektionskrankheiten/der-unterschied-zwischen-bakterien-und-viren-713415.html"],
    ["Fonds der Chemischen Industrie: Unterrichtsmaterial Antibiotika", "https://www.vci.de/fonds/downloads-fonds/unterrichtsmaterialien/2017-09-unterrichtsmaterial-antibiotika-arbeitsblaetter-fuer-schueler.pdf"],
    ["Gesundheit.gv.at: Antibiotikaresistenz", "https://www.gesundheit.gv.at/gesundheitsleistungen/medikamente/antibiotikaresistenz.html"],
    ["WHO: Antimicrobial resistance (jede sechste Infektion, 2023)", "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance"],
    ["Haarbreite, Tischtennisball und Verdopplung: eigene Rechnung", ""],
  ],
};
