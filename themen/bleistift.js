import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, kurve, wuerfel, T } from "../grafik.js";

export const karte = {
  id: "bleistift", kat: "gemacht", titel: "Wie kommt die Mine in den Bleistift?", kurz: "Bleistift",
  deckel: `<g transform="rotate(45 100 100)"><rect x="-6" y="80" width="22" height="40" rx="8" class="fa rand"/><rect x="14" y="78" width="16" height="44" class="fd rand"/><rect x="30" y="78" width="110" height="44" class="fc rand"/><path class="lt" d="M30 93H140M30 107H140"/><path class="fp rand" d="M140 78L198 97V103L140 122Q134 114 140 107Q134 100 140 93Q134 86 140 78Z"/><path class="fl" d="M176 89.500L208 100L176 110.500Z"/></g>`,
};

/* ---- Bausteine: Lack ist immer fa, Holz fc, Ton fb, Grafit und Mine fl ---- */
// Bleistift mit der Spitze bei 0/0, nach oben. ab = wie viel von der Spitze schon weg ist (0 bis 20)
const stift = (ab = 0, lang = 190, innen = "") => { const b = (8 * ab) / 26; return `<path class="fa rand" d="M-20 -${lang}H20V-66H-20Z"/><path class="lt" d="M-7 -${lang}V-66M7 -${lang}V-66"/><path class="fc rand" d="M-20 -66Q-14 -58 -7 -66Q0 -58 7 -66Q14 -58 20 -66L8 -26H-8Z"/><path class="fl" d="M-8 -26H8L${b} ${-ab}H${-b}Z"/>${innen}`; };
// Ein loses Grafitblättchen
const blatt = (x, y, w, b) => `<path class="fl" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})" d="M${-b / 2} 1.800L${-b / 2 + 3} -1.800H${b / 2}L${b / 2 - 3} 1.800Z"/>`;

// Brettchen schräg von vorne, sechs Rillen nebeneinander, y ist die Seite mit den Rillen
const BX = [0, 1, 2, 3, 4, 5].map((i) => 35 + i * 38), DX = 80, DY = -44, DICK = 24;
const flach = (a, b, y, p = 1) => `M${a} ${y}H${b}L${b + p * DX} ${y + p * DY}H${a + p * DX}Z`;
const kasten = (oben, unten) => `<path class="fc rand" d="M244 ${oben}L${244 + DX} ${oben + DY}V${unten + DY}L244 ${unten}Z"/><path class="fc rand" d="${flach(16, 244, oben)}"/><path class="fc rand" d="M16 ${oben}H244V${unten}H16Z"/>`;
const rille = (a, y, p = 1) => `<path class="fd rand" d="${flach(a - 8, a + 8, y, p)}"/><path class="fd rand" d="M${a - 8} ${y}A8 8 0 0 0 ${a + 8} ${y}Z"/>`;
const unten = (y, p = 1) => kasten(y, y + DICK) + (p > 0 ? BX.map((a) => rille(a, y, p)).join("") : "");
// Vorderseite noch einmal über die liegenden Minen, damit sie dahinter verschwinden, dann die runden Enden
const vorne = (y) => `<g pointer-events="none"><path class="fc rand" d="M16 ${y}H244V${y + DICK}H16Z"/>${BX.map((a) => `<path class="fd rand" d="M${a - 8} ${y}A8 8 0 0 0 ${a + 8} ${y}Z"/>`).join("")}</g>`;
const ende = (a, y) => `<circle cx="${a}" cy="${y}" r="7" class="fl n" pointer-events="none"/>`;
const deckel = (y) => kasten(y - DICK, y) + BX.map((a) => `<path class="fd rand" d="M${a - 8} ${y}A8 8 0 0 1 ${a + 8} ${y}Z"/>`).join("");
const stab = (a, y) => `<path class="fl" d="M${a - 3.4} ${y - 6.1}L${a + DX - 3.4} ${y + DY - 6.1}A7 7 0 0 1 ${a + DX + 3.4} ${y + DY + 6.1}L${a + 3.4} ${y + 6.1}Z"/><path class="lp" d="M${a + 6} ${y - 7}L${a + DX - 4} ${y + DY - 1.5}"/>`;

// Kritzelprobe: s von 0 (hart, blass) bis 1 (weich, kräftig)
const strichArt = (s) => `stroke-width:${(1.2 + s * 4.6).toFixed(1)};opacity:${(0.35 + s * 0.65).toFixed(2)}`;

export default {
  einstieg: "In deinem Bleistift ist kein Blei. Und die Mine wird auch nicht hineingeschoben, obwohl es ganz so aussieht. Nimm einen Stift zur Hand, wir schauen hinein.",
  schaetz: { f: "Bei wie viel Grad wird eine Bleistiftmine gebrannt?", min: 50, max: 2000, schritt: 50, r: 1000, e: "Grad", w: "Ungefähr 1000 Grad, je nach Hersteller etwas mehr oder weniger. Wozu sie überhaupt in den Ofen muss, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Was schreibt da eigentlich?",
      schritte: [
        {
          h: "Dein Strich ist abgeriebene Mine",
          t: ["Zieh mit einem Bleistift einen kräftigen Strich und wisch mit dem Finger darüber. Der Finger wird grau. Da ist nichts eingetrocknet wie bei Tinte. Auf dem Papier liegt feiner, loser Staub.",
            "Der Staub kommt von der <b>Mine</b>, dem dunklen Stab in der Mitte vom Stift. Beim Schreiben reibt sie sich am Papier ab. Darum wird der Strich länger und die Spitze stumpf."],
          g(el) {
            const f = (x) => 168 - 12 * Math.sin((x - 30) / 15);
            const s = bild(el, 340, 200, "Bleistift schreibt eine Wellenlinie, seine Spitze wird dabei stumpf", `<g class="zu"></g><path class="fp rand" d="M-10 128H350V210H-10Z"/><path id="w" class="lt fett"/><g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Schreiben", min: 0, max: 100, wert: 35, text: (w) => (w === 0 ? "Start" : w === 100 ? "fertig" : "") }, (w) => {
              const x = 30 + w * 2.1;
              setze($(s, "#w"), { d: w ? kurve(f, 30, x, Math.max(4, w)) : "" });
              $(s, "#m").innerHTML = `<g transform="translate(${x} ${f(x).toFixed(1)}) rotate(24)"><g transform="translate(0 ${w * 0.18})">${stift(w * 0.18, 230)}</g></g>`;
              z.innerHTML = w === 0 ? "Die Mine ist <b>spitz</b>, das Papier ist leer." : w < 60 ? "Was der Mine fehlt, liegt jetzt <b>am Papier</b>." : "Langer Strich, <b>stumpfe Spitze</b>.";
            });
            zeile(el, "Übertrieben gezeichnet. So schnell wird ein Stift nicht stumpf.");
          },
        },
        {
          h: "Die Mine ist wie ein Kartenstapel",
          t: ["Warum reibt sie sich so leicht ab? Leg einen Stapel Spielkarten auf den Tisch und schieb oben seitlich an. Die Karten rutschen auseinander. Jede einzelne bleibt dabei ganz, nur der Stapel gibt nach.",
            "Der dunkle Stoff in der Mine ist genauso gebaut: lauter Schichten übereinander, nur viel, viel dünner als Karten. Jede Schicht ist in sich fest, hält die nächste aber kaum. Dieser Stoff heißt <b>Grafit</b>."],
          g(el) {
            const N = 9, s = bild(el, 340, 176, "Ein Stapel, dessen obere Schichten zur Seite rutschen", `<g id="k"></g><path id="p" class="fa rand"/>`);
            const z = zeile(el);
            let was = 0, w = 45;
            const mal = () => {
              $(s, "#k").innerHTML = Array.from({ length: N }, (_, i) => {
                const x = 22 + 0.95 * w * (i / (N - 1)) ** 1.5, y = 164 - i * 10, d = `M0 0H150L196 -42H46Z`;
                return `<g transform="translate(${x.toFixed(1)} ${y})"><path class="${was ? "fl" : "fp rand"}" d="${d}"/>${was ? `<path class="lp" d="${d}"/>` : i === N - 1 ? `<path style="fill:#C8323C" d="M98 -10C78 -20 84 -32 98 -26C112 -32 124 -20 98 -10Z"/>` : ""}</g>`;
              }).join("");
              const L = 30 + w * 0.95; setze($(s, "#p"), { d: `M60 16H${60 + L}V8L${76 + L} 21L${60 + L} 34V26H60Z` });
              z.innerHTML = w < 8 ? "Niemand schiebt: Alles liegt <b>gerade übereinander</b>." : was ? "Die Schichten im Grafit <b>rutschen ab</b>, genau wie die Karten." : "Die oberen Karten rutschen weg. <b>Keine davon zerreißt.</b>";
            };
            wahl(el, ["Karten", "Grafit"], (i) => { was = i; mal(); });
            regler(el, { name: "Schieben", min: 0, max: 100, wert: 45, text: (v) => (v < 8 ? "gar nicht" : v < 60 ? "leicht" : "fest") }, (v) => { w = v; mal(); });
            zeile(el, "Beim Grafit sind die Schichten stark vergrößert. In echt sind es unvorstellbar viele.");
          },
        },
        {
          h: "Raues Papier hält die Blättchen fest",
          t: ["Jetzt braucht es noch etwas, das am Stapel schiebt. Das macht das Papier, diesmal von unten. Es fühlt sich glatt an, besteht aber aus vielen winzigen Fasern und ist unter der Lupe rau.",
            "Ziehst du die Mine darüber, bleiben die untersten Schichten an den Fasern hängen. Sie lösen sich als kleine Blättchen und bleiben liegen. Viele Blättchen nebeneinander ergeben deinen Strich. Auf einer glatten Fensterscheibe klappt das kaum."],
          g(el) {
            const r = wuerfel(13), rau = (x) => 142 + 6 * Math.sin(x * 0.13) + 4 * Math.sin(x * 0.31 + 1), B = Array.from({ length: 90 }, () => [22 + r() * 290, r(), r() * 36 - 18, 10 + r() * 7]);
            const s = bild(el, 340, 196, "Die Mine wird über raues Papier oder glattes Glas gezogen", `<g class="zu"></g><g id="u"></g><g id="f" class="voll"></g><g id="m"></g>`);
            const z = zeile(el);
            let glas = 0, weg = 60;
            const mal = () => {
              const h = glas ? () => 142 : rau, x = 20 + weg * 2.5, kante = kurve(h, -5, 345, 70);
              $(s, "#u").innerHTML = `<path class="${glas ? "fd" : "fp"}" d="${kante}V200H-5Z"/>${glas ? `<path class="ld dick" d="M60 186L84 158M76 190L104 158M232 186L256 158"/>` : Array.from({ length: 24 }, (_, i) => `<path class="ld dick" d="M${i * 15 - 10} ${160 + ((i * 17) % 34)}q14 ${i % 2 ? -12 : 10} 30 ${i % 3 ? 2 : -5}"/>`).join("")}<path class="lt" d="${kante}"/>`;
              $(s, "#f").innerHTML = B.slice(0, glas ? 4 : 90).filter((b) => b[0] < x).map(([a, q, w, b]) => blatt(a, h(a) - 2 - (glas ? 0 : q * 6), glas ? 0 : w, b)).join("");
              $(s, "#m").innerHTML = `<g transform="translate(${x} ${(h(x) - 1).toFixed(1)}) rotate(24)"><g transform="translate(0 12) scale(1.3)">${stift(9, 190)}</g></g>`;
              z.innerHTML = weg < 5 ? "Zieh den Stift nach rechts." : glas ? "Glattes Glas: Es bleibt <b>fast nichts</b> hängen." : "Raues Papier: Hinter dem Stift bleiben <b>viele Blättchen</b> liegen.";
            };
            wahl(el, ["Papier", "Glas"], (i) => { glas = i; mal(); });
            regler(el, { name: "Stift ziehen", min: 0, max: 100, wert: 60, text: () => "" }, (w) => { weg = w; mal(); });
            zeile(el, "Stark vergrößert und vereinfacht. Jedes Blättchen ist selbst noch ein Päckchen aus vielen Schichten.");
          },
        },
        {
          h: "Mit Blei wurde Grafit nur verwechselt",
          t: ["Warum heißt er dann Bleistift? Im 16. Jahrhundert stieß man in England auf ein großes Lager Grafit. Er war grau, glänzte und färbte ab. Genau das tut auch das Metall Blei. Also hielt man ihn für eine Art Blei.",
            "Auf der Waage merkt man den Unterschied: Blei ist rund fünfmal so schwer. Grafit ist gar kein Metall, sondern mit der Kohle verwandt. Der Irrtum wurde später aufgeklärt, der Name ist geblieben."],
          g(el) {
            const brocken = (x, y, f) => `<g transform="translate(${x} ${y})"><path fill="${f}" class="rand" d="M-32 0L-36 -20L-16 -40L14 -42L34 -24L30 0Z"/><path fill="#ffffff" opacity=".35" d="M-28 -18L-14 -34L6 -36L-10 -20Z"/></g>`, BLEI = "#8C939B", GRAFIT = "#6C727A";
            const s = bild(el, 340, 204, "Ein Stück Blei und ein Stück Grafit, erst nebeneinander, dann auf der Waage", `<g id="a"></g>`);
            const z = zeile(el);
            wahl(el, ["Anschauen", "Abwiegen"], (i) => {
              if (!i) {
                $(s, "#a").innerHTML = `<path class="fp rand" d="M14 92H326V176H14Z"/>${[[90, BLEI], [250, GRAFIT]].map(([x, f]) => `<path fill="none" stroke="${f}" stroke-width="9" stroke-linecap="round" d="M${x - 54} 146q14 -18 27 0t27 0t27 0t27 0"/>${brocken(x, 104, f)}`).join("")}${T(90, 198, "Blei", "mitte fett")}${T(250, 198, "Grafit", "mitte fett")}`;
                z.innerHTML = "Beide grau, beide glänzen, <b>beide färben ab</b>. Leicht zu verwechseln.";
              } else {
                const seite = (x, y, f, n) => `<path class="lt" d="M${x} ${y}L${x - 44} ${y + 74}M${x} ${y}L${x + 44} ${y + 74}"/>${brocken(x, y + 74, f)}<path class="fd rand" d="M${x - 50} ${y + 74}H${x + 50}Q${x + 40} ${y + 88} ${x} ${y + 88}Q${x - 40} ${y + 88} ${x - 50} ${y + 74}Z"/>${T(x, y + 106, n, "mitte fett")}`;
                $(s, "#a").innerHTML = `<path class="fd rand" d="M164 40H176V186H206V198H134V186H164Z"/><path class="lt sehrfett" d="M76 78L264 18"/><circle cx="170" cy="48" r="8" class="fa rand voll"/>${seite(76, 78, BLEI, "Blei")}${seite(264, 18, GRAFIT, "Grafit")}`;
                z.innerHTML = "Gleich große Stücke, aber Blei ist rund <b>fünfmal so schwer</b>.";
              }
            });
          },
        },
      ],
      merk: "Die Mine reibt sich am rauen Papier ab. Der Strich besteht aus dünnen Blättchen Grafit, die sich wie Karten von einem Stapel lösen. Mit Blei hat man Grafit nur verwechselt.",
      frage: { f: "Ein dunkler Stoff hat Schichten, die ganz fest aneinanderhängen. Kann man damit gut schreiben?", a: ["Ja, er muss nur dunkel genug sein", "Nein, es löst sich kaum etwas ab", "Ja, sogar besser, er hält länger"], r: 1, w: "Ein Strich entsteht nur, wenn etwas am Papier liegen bleibt. Dunkel zu sein reicht nicht. Grafit schreibt so gut, weil seine Schichten leicht loslassen." },
    },
    {
      titel: "Wie entsteht die Mine?",
      schritte: [
        {
          h: "Grafitpulver allein zerbröselt",
          t: ["In Teil 1 hat sich gezeigt: Grafit löst sich leicht ab. Zum Schreiben ist das gut, für einen festen Stab ist es schlecht. In der Fabrik wird der Grafit fein gemahlen. Aus dem Pulver allein hielte so ein dünner Stab nicht.",
            "Es braucht also etwas, das die Körnchen zusammenhält. Die Lösung kennst du aus der Küche, vom Häferl. Es besteht aus <b>Ton</b>, einer feinen Erde. Feucht klebt sie zusammen und lässt sich formen."],
          g(el) {
            const r = wuerfel(7), K = []; for (let i = 0; i < 6000 && K.length < 120; i++) { const x = 78 + r() * 184, y = -9 + r() * 18; if (K.every((k) => Math.hypot(k[0] - x, k[1] - y) > 4.6)) K.push([x, y, r(), r()]); }
            const s = bild(el, 340, 176, "Ein Stab aus Körnchen wird von zwei Haken angehoben", `<path class="lt dick" d="M10 156H330"/><g id="k" class="voll"></g><path id="h" class="la fett"/>`);
            const z = zeile(el);
            let ton = 0, w = 40;
            const mal = () => {
              const y = 143 - w;
              $(s, "#k").innerHTML = K.map(([x, v, a, b], i) => { const faellt = !ton && w > 3 + a * 45, yy = faellt ? 153 - b * b * 20 * Math.max(0, 1 - Math.abs(x - 170) / 130) : y + v; return `<circle cx="${(faellt ? x + (a - 0.5) * 40 : x).toFixed(1)}" cy="${yy.toFixed(1)}" r="3.6" class="${ton && i % 3 === 0 ? "fb rand" : "fl"}"/>`; }).join("");
              setze($(s, "#h"), { d: `M100 10V${y + 13}H112M240 10V${y + 13}H228` });
              z.innerHTML = w < 4 ? "Der Stab liegt noch am Tisch. <b>Heb ihn hoch.</b>" : ton ? "Der Ton klebt alles zusammen. <b>Der Stab hält.</b>" : w > 48 ? "Nur Grafit: Es bleibt <b>ein Häufchen Pulver</b>." : "Nur Grafit: Der Stab <b>zerbröselt</b>.";
            };
            wahl(el, ["Nur Grafit", "Mit Ton"], (i) => { ton = i; mal(); });
            regler(el, { name: "Hochheben", min: 0, max: 100, wert: 25, text: () => "" }, (v) => { w = v; mal(); });
            zeile(el, "Vereinfacht. Die umrandeten Körnchen sind Ton, die anderen Grafit.");
          },
        },
        {
          h: "Aus dem Teig wird eine lange Schnur",
          t: ["Grafit, Ton und Wasser werden zu einem dicken Teig vermischt. Der kommt in eine Presse. Sie drückt ihn durch ein kleines Loch, und heraus kommt eine lange, weiche Schnur.",
            "Das Loch bestimmt, wie dick die Mine wird. Die Schnur schneidet man in Stücke, so lang wie ein Stift, und lässt sie trocknen. Damit hat die Mine schon ihre Form. Gut schreiben könntest du mit ihr noch nicht, sie ist zu schwach."],
          g(el) {
            const L = 146, r = wuerfel(5), P = Array.from({ length: 46 }, () => [r(), r()]);
            const s = bild(el, 340, 204, "Eine Presse drückt Teig durch ein Loch, darunter liegen fertige Stücke", `<g id="t" class="voll"></g><path class="fd rand" d="M14 22H148V34H14ZM14 110H148V122H14ZM136 34H148V65H136ZM136 79H148V110H136Z"/><g id="k"></g><g id="u"></g><path class="lt dick" d="M170 196H330"/>`);
            const z = zeile(el);
            regler(el, { name: "Presse", min: 0, max: 100, wert: 16, text: (w) => (w === 0 ? "Start" : w === 100 ? "leer" : "drückt") }, (w) => {
              const x = 30 + w * 1.06, n = Math.floor(w / 25), rest = ((w % 25) / 25) * L;
              $(s, "#t").innerHTML = `${x < 135 ? `<path class="fl" d="M${x} 34H136V110H${x}Z"/>` : ""}${P.map(([a, b]) => [34 + a * 98, 40 + b * 64]).filter(([a]) => a > x + 4).map(([a, b]) => `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="3" class="fb"/>`).join("")}<path class="fl" d="M134 66H${(148 + rest).toFixed(1)}V78H134Z"/>`;
              $(s, "#k").innerHTML = `<path class="fa rand" d="M${x - 12} 34H${x}V110H${x - 12}Z"/><path class="la sehrfett" d="M2 72H${x - 12}"/>`;
              $(s, "#u").innerHTML = Array.from({ length: n }, (_, i) => `<path class="fl" d="M178 ${180 - i * 16}H${178 + L}V${192 - i * 16}H178Z"/>`).join("");
              z.innerHTML = n === 4 ? "Aus dem Teig sind <b>vier Minen</b> geworden, noch weich." : n ? `Eine Schnur nach der anderen: <b>${n} ${n === 1 ? "Stück" : "Stücke"}</b> abgeschnitten.` : "Der Teig wird durch das <b>kleine Loch</b> gedrückt.";
            });
            zeile(el, "Vereinfacht, von der Seite aufgeschnitten. Die kleinen Punkte im Teig sind der Ton.");
          },
        },
        {
          h: "Im Ofen wird die Mine hart",
          t: ["Ein Häferl, das nur an der Luft getrocknet ist, würde im Geschirrspüler wieder zu Matsch. Erst im Ofen backt der Ton dauerhaft zusammen und wird hart.",
            "Mit der Mine macht man deshalb dasselbe. Sie wird bei ungefähr 1000 Grad gebrannt. Der Ton wird dabei zu einem festen Gerüst, und mittendrin sitzt der Grafit. Jetzt bricht die Mine nicht mehr so leicht und gibt beim Schreiben trotzdem Blättchen ab."],
          g(el) {
            const s = bild(el, 340, 196, "Ofen mit einem Häferl und mehreren Minen", `<path class="fd rand" d="M20 190V70Q20 10 170 10T320 70V190Z"/><path class="fp rand" d="M50 168V84Q50 36 170 36T290 84V168Z"/><path id="g" style="fill:#FF8A1F" opacity="0" d="M50 168V84Q50 36 170 36T290 84V168Z"/><path class="lt dick" d="M50 158H290"/>
              <path class="lb sehrfett" d="M128 100q24 0 24 18t-26 20"/><path class="fb rand" d="M72 92H130V146Q130 157 119 157H83Q72 157 72 146Z"/>${[0, 1, 2, 3].map((i) => `<rect x="${170 + (i % 2) * 6}" y="${147 - i * 13}" width="100" height="10" rx="2" class="fl"/>`).join("")}<g id="o" opacity="0"><path class="sehrfett" style="fill:none;stroke:#FFB347" d="M128 100q24 0 24 18t-26 20"/><path style="fill:#FFB347" d="M72 92H130V146Q130 157 119 157H83Q72 157 72 146Z"/>${[0, 1, 2, 3].map((i) => `<rect x="${170 + (i % 2) * 6}" y="${147 - i * 13}" width="100" height="10" rx="2" style="fill:#FFB347"/>`).join("")}</g>${T(101, 184, "Häferl", "klein mitte fett")}${T(222, 184, "Minen", "klein mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Ofen", min: 20, max: 1000, schritt: 20, wert: 400, text: (w) => `${w} Grad` }, (w) => {
              const q = Math.max(0, (w - 480) / 520); setze($(s, "#g"), { opacity: (q * 0.8).toFixed(2) }); setze($(s, "#o"), { opacity: (q * 0.8).toFixed(2) });
              z.innerHTML = w < 600 ? "Alles ist nur getrocknet und bricht <b>noch leicht</b>." : w < 900 ? "Der Ton <b>beginnt zusammenzubacken</b>." : "Der Ton ist <b>hart</b>, in der Mine genauso wie beim Häferl.";
            });
            zeile(el, "Die Übergänge sind ungefähr. Nach dem Brennen saugt die Mine noch Wachs auf, damit sie besser gleitet.");
          },
        },
        {
          h: "Mehr Ton, hellerer Strich",
          t: ["Wie viel Ton in den Teig kommt, entscheidet über deinen Strich. Mit viel Ton ist das Gerüst dicht und hält den Grafit gut fest. Beim Schreiben lösen sich wenige Blättchen. Die Mine ist hart, der Strich hell, und die Spitze bleibt lange spitz.",
            "Mit wenig Ton ist es umgekehrt. Viele Blättchen lösen sich, der Strich wird dunkel, und die Spitze ist schnell stumpf. So eine Mine nennt man weich."],
          g(el) {
            const r = wuerfel(19), k = []; for (let i = 0; i < 5000 && k.length < 120; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 64, x = 84 + q * Math.cos(a), y = 84 + q * Math.sin(a); if (k.every((c) => Math.hypot(c[0] - x, c[1] - y) > 9.2)) k.push([x, y]); }
            const s = bild(el, 340, 196, "Schnitt durch die Mine, daneben ein Strich auf Papier", `<circle cx="84" cy="84" r="74" class="fp"/><g id="k" class="voll"></g><circle cx="84" cy="84" r="74" class="lt dick"/><circle cx="26" cy="184" r="6" class="fl voll"/>${T(38, 189, "Grafit", "klein")}<circle cx="106" cy="184" r="6" class="fb rand voll"/>${T(118, 189, "Ton", "klein")}<rect x="186" y="10" width="146" height="148" class="fp rand"/><path id="s" class="lt" d="${kurve((x) => 84 - 46 * Math.sin((x - 204) / 8), 204, 314, 90)}"/>${T(259, 189, "dein Strich", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Ton im Teig", min: 0, max: 10, wert: 2, text: (w) => (w < 4 ? "wenig" : w < 7 ? "mittel" : "viel") }, (w) => {
              const n = k.length, ton = Math.round(n * (0.15 + w * 0.045));
              $(s, "#k").innerHTML = k.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" class="${(i * 71) % n < ton ? "fb rand" : "fl"}"/>`).join("");
              $(s, "#s").setAttribute("style", strichArt(1 - w / 10));
              z.innerHTML = w < 4 ? "Wenig Ton: <b>weiche Mine</b>, kräftiger Strich." : w < 7 ? "Mittel viel Ton: gut zum <b>Schreiben</b>." : "Viel Ton: <b>harte Mine</b>, feiner und blasser Strich.";
            });
            zeile(el, "Vereinfachtes Beispiel. Die genauen Mengen sind bei jeder Marke anders.");
          },
        },
        {
          h: "H heißt hart, B heißt weich",
          t: ["Wie weich die Mine ist, steht hinten auf dem Stift. <b>H</b> steht für hart. <b>B</b> steht für das englische Wort black, also schwarz, und meint die weichen, dunklen Minen. HB liegt in der Mitte und passt gut zum Schreiben.",
            "Eine Zahl davor verstärkt den Buchstaben: 4B ist weicher als 2B, und 4H ist härter als 2H. Jetzt weißt du auch, was dahintersteckt: nur mehr oder weniger Ton."],
          g(el) {
            const G = ["4B", "2B", "B", "HB", "H", "2H", "4H"], X = (i) => 35 + i * 45;
            const s = bild(el, 340, 226, "Sieben Strichproben von weich bis hart, ein Bleistift zeigt auf eine davon", `<path class="fp rand" d="M8 132H332V184H8Z"/>${G.map((_, i) => `<path class="lt" style="${strichArt(1 - i / 6)}" d="M${X(i) - 14} 144L${X(i) - 8} 176L${X(i) - 3} 144L${X(i) + 3} 176L${X(i) + 8} 144L${X(i) + 14} 176"/>`).join("")}${G.map((g, i) => T(X(i), 202, g, "mitte fett")).join("")}${T(8, 222, "weich", "klein")}${T(332, 222, "hart", "klein ende")}<g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Stift", min: 0, max: 6, wert: 3, text: (i) => G[i] }, (i) => {
              $(s, "#m").innerHTML = `<g transform="translate(${X(i)} 140)"><g transform="scale(1 .92)"><path class="fa rand" d="M-20 -148H20V-66H-20Z"/><path class="fc rand" d="M-20 -66Q-10 -58 0 -66Q10 -58 20 -66L8 -26H-8Z"/><path class="fl" d="M-8 -26H8L0 0Z"/></g>${T(0, -90, G[i], "mitte fett aufa")}</g>`;
              z.innerHTML = [`<b>4B:</b> sehr weich, nur wenig Ton.`, `<b>2B:</b> weich und kräftig, gut zum Zeichnen.`, `<b>B:</b> etwas weicher als die Mitte.`, `<b>HB:</b> die Mitte, der übliche Schreibstift.`, `<b>H:</b> etwas härter als die Mitte.`, `<b>2H:</b> hart, feiner und blasser Strich.`, `<b>4H:</b> sehr hart, viel Ton.`][i];
            });
            zeile(el, "Eine Auswahl, es gibt noch mehr Stufen. HB ist nicht bei jeder Marke gleich dunkel.");
          },
        },
      ],
      merk: "Grafitpulver wird mit Ton und Wasser zu Teig vermischt, zu dünnen Schnüren gepresst und wie ein Häferl gebrannt. Viel Ton macht die Mine hart (H), wenig Ton macht sie weich (B).",
      frage: { f: "Dein HB-Stift schmiert, und du musst ihn ständig spitzen. Welcher passt besser?", a: ["Einer mit 4B, er hat weniger Ton", "Wieder HB, alle Minen sind gleich", "Einer mit 2H, er hat mehr Ton"], r: 2, w: "Mehr Ton hält den Grafit fester. Es löst sich weniger ab, darum schmiert der Strich weniger und die Spitze hält länger. Dafür schreibt der Stift blasser." },
    },
    {
      titel: "Wie kommt sie ins Holz?",
      schritte: [
        {
          h: "Das Holz besteht aus zwei Hälften",
          t: ["Die fertige Mine aus Teil 2 ist dünn und spröde. Ein Loch durchs Holz müsste so lang sein wie der Stift, ganz schmal und schnurgerade. Die Mine dort hineinzuschieben, wäre mühsam, und sie könnte leicht brechen.",
            "Darum baut man das Holz um die Mine herum. Denk an ein Sandwich: Brot, Belag, Brot. Bei manchen Stiften siehst du am Ende sogar eine feine Linie im Holz. Dort treffen sich die zwei Hälften."],
          g(el) {
            const V = [190, -60], ecke = (p, dy) => `${p[0] + 62} ${p[1] + 150 + dy}`, zug = (a, b, dy, k) => `<path class="${k} rand" d="M${ecke(a, dy)}L${ecke(b, dy)}L${ecke([b[0] + V[0], b[1] + V[1]], dy)}L${ecke([a[0] + V[0], a[1] + V[1]], dy)}Z"/>`, stirn = (p, dy) => `<path class="fc rand" d="M${p.map((q) => ecke(q, dy)).join("L")}Z"/>`;
            const A = [-36, 0], B = [-18, -31], C = [18, -31], D = [36, 0], E = [18, 31], F = [-18, 31];
            const s = bild(el, 340, 196, "Ein Bleistift wird in zwei Hälften geteilt, dazwischen liegt die Mine", `${zug(D, E, 0, "fa")}${zug(A, D, 0, "fc")}${zug([-8, 0], [8, 0], 0, "fd")}<path class="fl" d="M${62 - 2.1} ${150 - 6.7}L${252 - 2.1} ${90 - 6.7}A7 7 0 0 1 ${252 + 2.1} ${90 + 6.7}L${62 + 2.1} ${150 + 6.7}Z"/>${stirn([A, D, E, F], 0)}<path class="fd rand" d="M54 150A8 8 0 0 0 70 150Z"/><g id="o">${zug(B, C, 0, "fa")}${zug(C, D, 0, "fa")}${stirn([A, B, C, D], 0)}<path class="fd rand" d="M54 150A8 8 0 0 1 70 150Z"/></g><circle cx="62" cy="150" r="7" class="fl"/>`);
            const z = zeile(el);
            regler(el, { name: "Aufmachen", min: 0, max: 50, wert: 0, text: (w) => (w < 2 ? "zu" : w < 40 ? "" : "offen") }, (w) => {
              setze($(s, "#o"), { transform: `translate(0 ${-w})` });
              z.innerHTML = w < 2 ? "Sieht aus wie <b>ein Stück Holz</b> mit Loch. Mach den Stift auf." : "Zwei Hälften, und die Mine liegt <b>dazwischen</b>.";
            });
            zeile(el, "Zur Ansicht geöffnet. Ein fertiger Stift ist fest verleimt.");
          },
        },
        {
          h: "Unten: ein Brettchen mit Rillen",
          t: ["Ein einzelner Stift wäre zu klein zum Hantieren. Man nimmt deshalb ein flaches Brettchen, so lang wie ein Stift und breit genug für mehrere nebeneinander. Das ist die untere Scheibe Brot.",
            "Damit die Minen nicht herumrollen, schneidet eine Maschine Rillen hinein, eine pro Stift. Jede Rille ist nur halb so tief, wie die Mine dick ist. Warum nur halb? Das siehst du gleich beim Deckel."],
          g(el) {
            const s = bild(el, 340, 176, "Ein Holzbrettchen, in das sechs Rillen geschnitten werden", `<g id="b"></g><g id="r"></g>`);
            const z = zeile(el);
            regler(el, { name: "Maschine", min: 0, max: 100, wert: 35, text: (w) => (w === 0 ? "Start" : w === 100 ? "fertig" : "schneidet") }, (w) => {
              const p = w / 100, y = 130;
              $(s, "#b").innerHTML = unten(y, p);
              $(s, "#r").innerHTML = w === 100 ? "" : `<path class="lt fett" d="M${BX[0] - 14 + p * DX} ${y - 9 + p * DY}H${BX[5] + 14 + p * DX}"/>${BX.map((a) => `<g transform="translate(${a + p * DX} ${y - 9 + p * DY})"><circle r="13" class="fa rand voll"/><circle r="4" class="fl"/></g>`).join("")}`;
              z.innerHTML = w === 0 ? "Ein <b>glattes Brettchen</b>, sechs Schneideräder stehen bereit." : w < 100 ? "Alle Rillen entstehen <b>gleichzeitig</b>." : "Sechs Rillen, also Platz für <b>sechs Minen</b>.";
            });
            zeile(el, "Vereinfacht. Je nach Brettchen werden es sechs bis neun Stifte.");
          },
        },
        {
          h: "Der Belag: Leim und Minen",
          t: ["Jetzt wird belegt. In die Rillen kommt Leim, und in jede wird eine Mine gelegt. Kein Schieben, kein Bohren. Sie wird von oben hineingelegt wie eine Gurkenscheibe aufs Brot.",
            "Weil die Rille nur halb so tief ist, schaut die obere Hälfte der Mine noch heraus. So wie sie jetzt daliegt, könnte man sie wieder herausnehmen. Es fehlt noch die zweite Scheibe Brot."],
          g(el) {
            const drin = new Set([0, 1]), y = 130;
            const s = bild(el, 340, 176, "Brettchen mit sechs Rillen, in die man Minen legen kann", `${unten(y)}${BX.map((a) => `<g class="q"><path fill="none" pointer-events="all" d="${flach(a - 18, a + 18, y + 20)}"/><path fill="none" pointer-events="all" d="M${a - 18} ${y - 10}H${a + 18}V${y + 26}H${a - 18}Z"/><g class="n">${stab(a, y)}</g></g>`).join("")}${vorne(y)}${BX.map((a) => ende(a, y)).join("")}`);
            const z = zeile(el);
            let k;
            const mal = () => { $$(s, ".n").forEach((g, i) => setze(g, { opacity: drin.has(i % 6) ? 1 : 0 })); z.innerHTML = drin.size === 6 ? "<b>Alle sechs</b> liegen drin. Halb schauen sie noch heraus." : `<b>${drin.size} von 6</b> Minen liegen in ihrer Rille. Tipp auf die leeren.`; if (k) k.textContent = drin.size === 6 ? "Alle herausnehmen" : "Alle einlegen"; };
            tippbar(s, ".q", (i) => { if (drin.has(i)) drin.delete(i); else drin.add(i); mal(); });
            k = knopf(el, "Alle einlegen", () => { const voll = drin.size === 6; drin.clear(); if (!voll) BX.forEach((_, i) => drin.add(i)); mal(); });
            mal();
            zeile(el, "Der Leim ist hier nicht eingezeichnet.");
          },
        },
        {
          h: "Der Deckel hat dieselben Rillen",
          t: ["Oben drauf kommt ein zweites Brettchen mit genau den gleichen Rillen, nur umgedreht. Zwei halbe Rillen ergeben zusammen einen runden Kanal. Darin liegt die Mine, rundum von Holz umgeben.",
            "Dann presst man alles fest zusammen, bis der Leim trocken ist. Deshalb war die Rille nur halb so tief: Die andere Hälfte steckt im Deckel. Das Sandwich ist fertig, aber noch in einem Stück."],
          g(el) {
            const y = 164;
            const s = bild(el, 340, 196, "Ein zweites Brettchen senkt sich auf die Minen", `${unten(y)}${BX.map((a) => stab(a, y)).join("")}${vorne(y)}<g id="d">${deckel(y)}</g>${BX.map((a) => ende(a, y)).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Deckel senken", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "offen" : w === 100 ? "zu" : "") }, (w) => {
              setze($(s, "#d"), { transform: `translate(0 ${-90 * (1 - w / 100)})` });
              z.innerHTML = w < 100 ? "Oben und unten sitzen die Rillen <b>genau übereinander</b>." : "Zu. Um jede Mine ist jetzt <b>rundum Holz</b>.";
            });
          },
        },
        {
          h: "Erst am Schluss werden Stifte daraus",
          t: ["Nun schneidet eine Maschine das Sandwich in Form. Messer von oben formen die obere Hälfte der Stifte. Messer von unten formen die untere Hälfte und trennen die Stifte voneinander.",
            "Du schaust hier von vorne auf das Sandwich. Aus einem Block werden sechs Stifte, und jeder hat seine Mine schon drin. Zum Schluss kommt Lack darüber. Der verdeckt die Linie zwischen den Hälften, und darum glaubt man, die Mine sei hineingeschoben worden."],
          g(el) {
            const R = 25, H = 21.65, y = 100, X0 = 20, M = [0, 1, 2, 3, 4, 5].map((i) => 45 + 50 * i);
            const rand = (p, v) => { let a = []; for (let i = 0; i <= 6; i++) { const x = X0 + 50 * i, t = [x, y + v * (H - p * H)], l = [x - (p * R) / 2, y + v * H], r = [x + (p * R) / 2, y + v * H]; a.push(...(i ? [l] : []), t, ...(i < 6 ? [r] : [])); } return a.map((q) => q.map((n) => n.toFixed(1)).join(" ")); };
            const messer = (v, t) => { const b = y + v * (H + 34 - t), q = [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = X0 + 50 * i; return `M${x - R / 2} ${b}L${x} ${b - v * H}L${x + R / 2} ${b}Z`; }).join(""); return `<path class="fa rand" d="${q}"/><path class="fa rand" d="M4 ${b}H336V${b + v * 12}H4Z"/>`; };
            const s = bild(el, 340, 200, "Messer schneiden aus dem Sandwich sechs sechseckige Stifte", `<g id="b"></g>`);
            const z = zeile(el);
            regler(el, { name: "Schneiden", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "Start" : w <= 50 ? "von oben" : w < 100 ? "von unten" : "fertig") }, (w) => {
              const t = Math.min(34, w * 0.68), u = Math.max(0, (w - 50) * 0.68), p = Math.max(0, (t - 34 + H) / H), q = Math.max(0, (u - 34 + H) / H); // erst anfahren, dann schneiden
              const holz = w === 100 ? M.map((a) => `<g transform="translate(${a} ${y}) scale(.9)"><path class="fc rand" d="M-25 0L-12.5 -21.650H12.5L25 0L12.5 21.650H-12.5Z"/><path class="lt" d="M-25 0H25"/></g>`).join("") : `<path class="fc rand" d="M${rand(p, -1).join("L")}L${rand(q, 1).reverse().join("L")}Z"/><path class="lt" d="M${X0} ${y}H320"/>`;
              $(s, "#b").innerHTML = `${holz}${M.map((a) => `<circle cx="${a}" cy="${y}" r="7" class="fl"/>`).join("")}${messer(-1, w === 100 ? 0 : w <= 50 ? t : 34 - u)}${messer(1, w === 100 ? 0 : u)}`;
              z.innerHTML = w === 0 ? "Das Sandwich von vorne: <b>ein Block</b> mit sechs Minen." : w <= 50 ? "Die Messer formen die <b>obere Hälfte</b>." : w < 100 ? "Jetzt ist die <b>untere Hälfte</b> dran." : "<b>Sechs Stifte</b>, jeder mit seiner Mine in der Mitte.";
            });
            zeile(el, "Vereinfacht. In der Fabrik fährt das Sandwich an den Messern vorbei.");
          },
        },
      ],
      paare: [["Grafit", "Löst sich am Papier in Blättchen ab"], ["Ton", "Hält die Mine zusammen und macht sie hart"], ["4B", "Sehr weiche Mine mit kräftigem Strich"], ["Rille", "Platz für die Mine im Brettchen"]],
      merk: "Die Mine wird nicht hineingeschoben. Man legt sie zwischen zwei Brettchen mit Rillen, verleimt alles zu einem Sandwich und schneidet erst dann die einzelnen Stifte heraus.",
      frage: { f: "Bei einem Stift sitzt die Mine nicht in der Mitte. Was ist da wohl passiert?", a: ["Das Sandwich lag beim Schneiden schief", "Das Loch im Holz wurde schief gebohrt", "Die Mine ist beim Schreiben verrutscht"], r: 0, w: "Ein Loch wird gar nicht gebohrt, und die Mine ist festgeleimt. Aber die Form bekommt das Holz erst am Schluss. Treffen die Messer nicht genau, liegt die Mine daneben." },
    },
  ],
  quellen: [
    ["Dr. Web: Bleistift, Geschichte und Herstellung", "https://www.drweb.de/bleistift/"],
    ["Encyclopedia.com: Pencil (Brettchen, Rillen, Messer, Stückzahl)", "https://encyclopedia.com/manufacturing/news-wires-white-papers-and-books/pencil"],
    ["Wikipedia: Pencil (Verwechslung mit Blei, Mischung, Härtegrade)", "https://en.wikipedia.org/wiki/Pencil"],
    ["Lexikaliker: Bleistiftherstellung Schritt für Schritt", "https://www.lexikaliker.de/?p=1172"],
    ["Chemie.de: Graphit (Schichten, Dichte)", "https://www.chemie.de/lexikon/Graphit.html"],
    ["Blei rund fünfmal so schwer wie Grafit: eigene Rechnung aus den Dichten", ""],
  ],
};
