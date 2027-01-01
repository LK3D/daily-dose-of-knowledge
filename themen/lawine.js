import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, wuerfel, ruhig, grenze, pfeil, T } from "../grafik.js";

export const karte = {
  id: "lawine", kat: "weltall", titel: "Wie entsteht eine Lawine?", kurz: "Lawinen",
  deckel: `<rect x="16" y="16" width="168" height="168" rx="16" class="fb rand"/><path class="fnacht rand" d="M16 52L184 164V168Q184 184 168 184H32Q16 184 16 168Z"/><path class="fp rand" d="M16 26L70 62L62 82L16 52Z"/><path class="fp rand" d="M88 70L112 86L104 109L80 93ZM124 90L146 101L139 126L117 116Z"/><path class="la sehrfett" d="M72 57L60 88"/><path class="fp rand" d="M116 176a17 17 0 0 1 4 -33a20 20 0 0 1 34 -14a18 18 0 0 1 24 21a14 14 0 0 1 -4 26Z"/>`,
};

/* ---- Bausteine: Reif ist immer b, das Brett immer fp, alter Schnee fd, der Bruch immer a ---- */
const reif = (x, y, h, w = 0) => { const k = h / 44; return `<path class="fb rand" transform="translate(${x} ${y}) rotate(${w}) scale(${k.toFixed(3)})" vector-effect="non-scaling-stroke" d="M0 0L-13 -22L-8 -44H8L13 -22Z"/>`; };
const ski = (g = 1, id = "sk") => `<g id="${id}"><g transform="scale(${g})"><path class="la fett" d="M-19 -2H19Q23 -2 24 -6"/><path class="lt fett" d="M0 -4L5 -15L-1 -28M-1 -26L11 -19"/><path class="lt" d="M11 -19L17 1"/><circle cx="1" cy="-36" r="7" class="fc rand voll"/></g></g>`;
const ort = (s, id, x, y, mehr = "") => setze($(s, id), { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) ${mehr}` });
const korn = (x, y, r) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" class="fp rand"/>`;

export default {
  einstieg: "Ein einziger Mensch kann einen ganzen Hang ins Rutschen bringen. Schuld ist etwas, das man von oben nicht sieht: eine dünne, schwache Schicht im Schnee.",
  schaetz: { f: "Wie viele Tonnen Schnee bewegt eine typische Lawine, die ein Skifahrer auslöst?", min: 0, max: 3000, schritt: 50, r: 1000, e: "Tonnen", w: "Typisch sind etwa 50 Meter Breite, 200 Meter Länge und ein halber Meter Dicke. Das wiegt rund 1.000 Tonnen. Wie ein Mensch so viel in Bewegung bringt, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Was liegt da unter der Oberfläche?",
      schritte: [
        {
          h: "Schnee liegt in Schichten wie eine Torte",
          t: ["Von oben sieht Schnee aus wie eine einzige weiße Decke. Gräbst du hinein, schaut es anders aus. Jeder Schneefall legt eine neue Schicht auf die alte, wie bei einer Torte.",
            "Und wie bei einer Torte ist nicht jede Schicht gleich. Manche ist fest, manche locker. Im Lauf des Winters kommen immer mehr dazu. Ganz unten liegt der erste Schnee, ganz oben der letzte."],
          g(el) {
            const H = [34, 22, 30, 18, 32], F = ["fd", "fp", "fd", "fp", "fd"], C = ["fc", "fp", "fa", "fp", "fc"], r = wuerfel(7), fl = Array.from({ length: 16 }, () => [r() * 190, r() * 180, 20 + r() * 18]);
            const s = bild(el, 340, 204, "Links wächst die Schneedecke, rechts eine Torte", `<g id="fl">${fl.map(() => `<circle r="3" class="fp rand"/>`).join("")}</g><g id="a"></g><rect x="6" y="180" width="200" height="20" class="fl"/>${T(106, 195, "Boden", "klein mitte aufl")}<path class="lt dick" d="M226 181H334M252 196H308M280 181V196"/>`);
            const z = zeile(el); let oben = 180;
            lauf(el, (t) => $$(s, "#fl circle").forEach((c, i) => { const y = (fl[i][1] + t * fl[i][2]) % 180; setze(c, { cx: 8 + fl[i][0], cy: y.toFixed(1), opacity: y < oben - 4 ? 1 : 0 }); }));
            regler(el, { name: "Schneefälle", min: 1, max: 5, wert: 2, text: (w) => w }, (w) => { let y = 180; $(s, "#a").innerHTML = H.slice(0, w).map((h, i) => { y -= h; return `<rect x="6" y="${y}" width="200" height="${h}" class="${F[i]} rand"/><rect x="236" y="${y}" width="88" height="${h}" class="${C[i]} rand"/>`; }).join(""); oben = y; z.innerHTML = w === 1 ? "Der erste Schnee. <b>Eine Schicht</b>, wie ein Tortenboden." : `${["", "", "Zwei", "Drei", "Vier", "Fünf"][w]} Schneefälle, <b>${["", "", "zwei", "drei", "vier", "fünf"][w]} Schichten</b>. Oben liegt immer der neueste Schnee.`; });
          },
        },
        {
          h: "Der Wind macht aus Flocken ein Brett",
          t: ["Frische Flocken haben feine Arme. Sie liegen locker aufeinander, mit viel Luft dazwischen. Kommt Wind, zerbricht er die Arme und packt die kleinen Stücke dicht zusammen.",
            "Das kennst du vom Schneeballen: Gedrückter Schnee hält zusammen. So wird aus einer lockeren Schicht eine zusammenhängende Tafel. Fachleute nennen sie das <b>Brett</b>. Auch ohne Wind rückt Schnee mit der Zeit zusammen, nur langsamer."],
          g(el) {
            const r = wuerfel(11), P = Array.from({ length: 84 }, (_, i) => ({ a: [14 + (i % 14) * 24 + (r() - 0.5) * 12, 30 + Math.floor(i / 14) * 24 + (r() - 0.5) * 10], b: [14 + (i % 28) * 11.6, 142 + Math.floor(i / 28) * 11], w: r() * 3 }));
            const s = bild(el, 340, 190, "Schneeflocken werden vom Wind zu einer dichten Schicht gepackt", `<rect x="0" y="171" width="340" height="18" class="fd rand"/><g id="w"></g><g id="p" class="voll"></g>`);
            const z = zeile(el);
            regler(el, { name: "Wind", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "still" : w < 4 ? "schwach" : w < 8 ? "mittel" : "stark") }, (w) => {
              const k = w / 10;
              $(s, "#p").innerHTML = P.map(({ a, b, w: d }) => { const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k, g = 10 * (1 - k); return (g > 2 ? `<path class="lt" d="${[0, 1, 2].map((q) => { const v = d + (q * Math.PI) / 3, c = Math.cos(v) * g, n = Math.sin(v) * g; return `M${(x - c).toFixed(1)} ${(y - n).toFixed(1)}L${(x + c).toFixed(1)} ${(y + n).toFixed(1)}`; }).join("")}"/>` : "") + (k > 0.35 ? korn(x, y, (2 + 3.6 * k).toFixed(1)) : ""); }).join("");
              $(s, "#w").innerHTML = w ? [0, 1, 2].map((i) => `<path class="lb dick" d="M${20 + i * 16} ${16 + i * 15 + k * 20}H${20 + i * 16 + 60 + k * 190}"/>`).join("") : "";
              z.innerHTML = w === 0 ? "Frische Flocken: <b>locker</b>, mit viel Luft dazwischen." : w < 8 ? "Die Arme brechen ab, die Stücke <b>rücken zusammen</b>." : "Kleine Körner, dicht gepackt. Sie halten zusammen: <b>ein Brett</b>.";
            });
            zeile(el, "Schematisch. In echt sind die Körner viel kleiner.");
          },
        },
        {
          h: "Reif wächst in klaren Nächten",
          t: ["Jetzt kommt die andere Art von Schicht. Du kennst sie vom Auto: Nach einer klaren, kalten Nacht ist die Scheibe weiß. Feuchtigkeit aus der Luft ist dort angefroren. Das ist <b>Reif</b>.",
            "Auf der Schneedecke passiert dasselbe. Über Nacht wachsen glitzernde Kristalle. Schön sind sie, aber sie stehen nur lose nebeneinander. Schneit es danach, verschwinden sie unter dem neuen Schnee."],
          g(el) {
            const r = wuerfel(5), K = Array.from({ length: 15 }, (_, i) => [14 + i * 22.3, (r() - 0.5) * 22, 0.8 + r() * 0.3]);
            const s = bild(el, 340, 200, "Auf der Schneeoberfläche wächst Reif und wird zugeschneit", `<rect width="340" height="160" class="fnacht"/><g id="st">${Array.from({ length: 14 }, () => `<circle cx="${(r() * 330 + 5).toFixed(0)}" cy="${(r() * 76 + 8).toFixed(0)}" r="1.800" class="fp"/>`).join("")}<path class="fc" d="M296 18A18 18 0 1 0 314 44A15 15 0 0 1 296 18Z"/></g><path id="wo" class="fd rand" d="M70 54a20 20 0 0 1 6 -38a28 28 0 0 1 50 -4a22 22 0 0 1 40 8a17 17 0 0 1 4 34Z"/><g id="fk">${Array.from({ length: 24 }, () => `<circle cx="${(r() * 330 + 5).toFixed(0)}" cy="${(r() * 50 + 58).toFixed(0)}" r="2.600" class="fp"/>`).join("")}</g><rect id="n" x="-2" width="344" class="fp rand"/><g id="k" class="voll"></g><rect x="-2" y="156" width="344" height="46" class="fd rand"/>${T(170, 184, "alter Schnee", "klein mitte")}<text id="t" x="170" y="118" class="klein mitte">neuer Schnee</text>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 100, wert: 35, text: (w) => (w < 8 ? "Abend" : w < 55 ? "Nacht" : w < 65 ? "Morgen" : "Schneefall") }, (w) => {
              const g = grenze((w - 5) / 50, 0, 1), n = grenze((w - 65) / 35, 0, 1), h = n * 70;
              $(s, "#k").innerHTML = g ? K.map(([x, d, f]) => reif(x, 157, Math.max(2, 27 * g * f), d)).join("") : "";
              setze($(s, "#n"), { y: 156 - h, height: Math.max(0.1, h), opacity: n ? 1 : 0 }); setze($(s, "#t"), { opacity: n > 0.7 ? 1 : 0 }); setze($(s, "#st"), { opacity: w < 65 ? 1 : 0 }); ["#wo", "#fk"].forEach((q) => setze($(s, q), { opacity: w < 65 ? 0 : 1 }));
              z.innerHTML = w < 8 ? "Der Himmel ist klar, die Oberfläche wird kalt." : w < 55 ? "Feuchtigkeit aus der Luft friert an: <b>Reif wächst</b>." : w < 65 ? "Fertig. Die Kristalle stehen <b>lose nebeneinander</b>." : n < 0.5 ? "Es schneit. Der Reif wird <b>zugedeckt</b>." : "Von oben ist der Reif weg. <b>Drinnen steht er noch.</b>";
            });
            zeile(el, "Die Kristalle sind stark vergrößert.");
          },
        },
        {
          h: "Die eine Schicht hält, die andere kippt",
          t: ["Stell dir die Torte jetzt genauer vor: Zwischen zwei festen Böden liegen nur lose Brösel. Schiebst du oben an, rutscht der obere Boden weg.",
            "Genauso ist es mit dem Reif. Seine Kristalle sind groß und berühren einander kaum. Darum hält diese Schicht wenig aus. Man nennt sie <b>Schwachschicht</b>. Sie ist oft nur ganz dünn. Gefährlich wird es, wenn darüber ein Brett liegt."],
          g(el) {
            let art = 1, p = 2;
            const s = bild(el, 340, 180, "Zwei Schneeblöcke, dazwischen eine Schicht, oben wird geschoben", `<g class="zu"></g><rect x="70" y="122" width="200" height="50" class="fd rand"/><g id="m" class="voll"></g><rect id="o" x="70" y="40" width="200" height="50" class="fp rand"/><g id="pf"></g>`);
            const z = zeile(el);
            const mal = () => {
              const los = art && p >= 4, v = los ? 22 + (p - 4) * 7 : 0;
              $(s, "#m").innerHTML = art ? Array.from({ length: 7 }, (_, i) => reif(86 + i * 28, 122, 32, los ? 62 : p * 4)).join("") : Array.from({ length: 48 }, (_, i) => `<circle cx="${78 + (i % 16) * 12.3}" cy="${95.5 + Math.floor(i / 16) * 10.5}" r="6.200" class="fp rand"/>`).join("");
              setze($(s, "#o"), { x: 70 + v, y: los ? 52 : 40 }); $(s, "#pf").innerHTML = p ? pfeil(56 + v - p * 5, los ? 77 : 65, 64 + v, los ? 77 : 65, "la sehrfett", 14) : "";
              z.innerHTML = art ? (los ? "Die Kristalle kippen um, der obere Block <b>rutscht weg</b>." : "Noch stehen die Reifkristalle. Schieb fester.") : p < 4 ? "Kleine Körner, die einander überall berühren." : "Du schiebst fest an, und die Schicht <b>hält trotzdem</b>.";
            };
            wahl(el, ["Feste Körner", "Reif"], (i) => { art = i; mal(); }, 1);
            regler(el, { name: "Schieben", min: 0, max: 10, wert: p, text: (w) => (w === 0 ? "gar nicht" : w < 4 ? "leicht" : w < 8 ? "fest" : "sehr fest") }, (w) => { p = w; mal(); });
            zeile(el, "Vereinfacht. Reif ist nur eine von mehreren Arten, wie so eine schwache Schicht entsteht.");
          },
        },
        {
          h: "Von oben siehst du davon nichts",
          t: ["Das Tückische: Die Schwachschicht liegt drinnen versteckt, wie die Brösel in der Torte. Zwei Hänge können von außen genau gleich aussehen. Im einen steckt zugeschneiter Reif, im anderen nicht.",
            "Und sie ist nicht nach ein paar Tagen wieder weg. Eingeschneiter Reif kann wochenlang überdauern, manchmal Monate. Es kann also lange schön gewesen sein, und die schwache Schicht ist noch immer da."],
          g(el) {
            let art = 0, d = 34; const r = wuerfel(9), D = Array.from({ length: 11 }, () => (r() - 0.5) * 24);
            const s = bild(el, 340, 218, "Ein Loch wird in den Schnee gegraben und zeigt die Schichten", `<defs><clipPath id="lawine-loch"><rect id="c" x="90" y="40" width="160"/></clipPath></defs><g transform="translate(0 16)"><rect x="0" y="40" width="340" height="160" class="fp rand"/><g clip-path="url(#lawine-loch)"><rect x="90" y="40" width="160" height="30" class="fp rand"/><rect x="90" y="70" width="160" height="40" class="fp rand"/><g id="k"></g><rect x="90" y="132" width="160" height="70" class="fd rand"/>${[[60, "neuer Schnee", ""], [95, "Brett", "fett"], [170, "alter Schnee", ""]].map(([y, t, k]) => T(156, y, t, `klein mitte ${k}`)).join("")}</g><path id="ra" class="lt dick"/><g id="sf"><path class="lc fett" d="M0 -14V-46M-9 -47H9"/><path class="fa rand" d="M-13 -16H13V4Q13 14 0 18Q-13 14 -13 4Z"/></g></g>`);
            const z = zeile(el), tx = $$(s, "text");
            const mal = () => {
              $(s, "#k").innerHTML = art ? `<rect x="90" y="110" width="160" height="22" class="fd rand"/>` : `<g class="voll">${D.map((w, i) => reif(94 + i * 15.4, 133, 22, w)).join("")}</g>`;
              setze($(s, "#c"), { height: d }); setze($(s, "#ra"), { d: d ? `M90 40V${40 + d}H250V40` : "" }); ort(s, "#sf", 230, 21 + d); [26, 60, 136].forEach((q, i) => setze(tx[i], { opacity: d >= q ? 1 : 0 }));
              z.innerHTML = d < 10 ? "Oben ist alles <b>glatt und unberührt</b>. Grab dich hinunter." : d < 60 ? "Zuerst kommt neuer Schnee. Alles sieht <b>harmlos</b> aus." : d < 74 ? "Darunter liegt das feste Brett. Noch sieht alles <b>harmlos</b> aus." : d < 92 ? "Jetzt kommt die Stelle, auf die es ankommt: Was liegt <b>unter dem Brett</b>?" : art ? "Hier folgt gleich fester alter Schnee. <b>Keine Schwachschicht.</b>" : "Da ist er: <b>zugeschneiter Reif</b> unter dem Brett.";
            };
            wahl(el, ["Hang A", "Hang B"], (i) => { art = i; mal(); });
            regler(el, { name: "Graben", min: 0, max: 156, schritt: 2, wert: d, text: (w) => (w < 10 ? "Oberfläche" : w < 70 ? "flach" : w < 110 ? "tiefer" : "tief") }, (w) => { d = w; mal(); });
            zeile(el, "Erfundenes Beispiel. Ein einzelnes Loch sagt noch nicht, ob ein Hang sicher ist.");
          },
        },
      ],
      merk: "Schnee besteht aus Schichten. Heikel ist ein festes Brett, unter dem eine Schwachschicht steckt, zum Beispiel zugeschneiter Reif. Von oben sieht man sie nicht.",
      frage: { f: "Zwei Hänge sind gleich steil und sehen gleich aus. Nur auf einem geht eine Lawine ab. Woran kann das liegen?", a: ["An einer schwachen Schicht im Inneren", "An der glatteren Schneeoberfläche", "Daran, dass dort frischer Schnee fehlt"], r: 0, w: "Ob der Schnee hält, entscheidet sich drinnen. Liegt unter dem Brett eine Schwachschicht, kann der eine Hang abgehen und der andere nicht." },
    },
    {
      titel: "Wie reißt ein ganzer Hang los?",
      schritte: [
        {
          h: "Ein Brett auf lauter Kartenhäusern",
          t: ["Aus Teil 1 weißt du: Oben liegt ein festes Brett, darunter steckt manchmal eine Schwachschicht. Stell dir diese Schicht als viele kleine Kartenhäuser vor, und darauf liegt eine Glasplatte.",
            "Solange niemand drückt, tragen die Kartenhäuser die Platte. Steigt jemand darauf, bricht genau darunter eines zusammen. So fängt es meistens an: Rund neun von zehn Menschen, die in eine Lawine geraten, haben sie selbst ausgelöst."],
          g(el) {
            let art = 0, p = 3;
            const s = bild(el, 340, 188, "Ein Mensch steht auf einer Platte, die von vielen kleinen Stützen getragen wird", `<rect x="-2" y="146" width="344" height="40" class="fd rand"/><g id="k" class="voll"></g><rect id="o" x="-2" class="fp rand" width="344"/>${ski(1.15)}<g id="pf"></g>`);
            const z = zeile(el);
            const mal = () => {
              const br = p >= 7, h = art ? 30 : 10;
              $(s, "#k").innerHTML = Array.from({ length: 13 }, (_, i) => { const x = 14 + i * 26, k = br && i === 6; return art ? reif(x, 146, k ? 12 : 34, k ? 68 : 0) : k ? `<path class="la fett" d="M${x - 12} 143L${x + 2} 140M${x - 2} 144H${x + 13}"/>` : `<path class="lb fett" d="M${x - 9} 145L${x} 115L${x + 9} 145"/>`; }).join("");
              setze($(s, "#o"), { y: 112 - h, height: h }); ort(s, "#sk", 170, 112 - h); $(s, "#pf").innerHTML = p ? pfeil(214, 110 - h - 14 - p * 6, 214, 110 - h - 6, "la sehrfett", 14) : "";
              z.innerHTML = br ? `Zu viel. Genau unter dem Menschen <b>bricht ${art ? "die Schicht" : "ein Kartenhaus"} zusammen</b>.` : art ? "Das Brett liegt auf den Reifkristallen. <b>Noch halten sie.</b>" : "Die Platte liegt auf den Kartenhäusern. <b>Noch halten sie.</b>";
            };
            wahl(el, ["Kartenhäuser", "Schnee"], (i) => { art = i; mal(); });
            regler(el, { name: "Druck", min: 0, max: 10, wert: p, text: (w) => (w < 3 ? "wenig" : w < 7 ? "mittel" : "zu viel") }, (w) => { p = w; mal(); });
          },
        },
        {
          h: "Ein Bruch wirft den nächsten um",
          t: ["Ist ein Kartenhaus weg, müssen seine Nachbarn mehr tragen. Das schaffen sie nicht und brechen auch. Dann trifft es deren Nachbarn. So läuft der Bruch von allein weiter, in alle Richtungen.",
            "Im Schnee reicht dafür meist eine gebrochene Stelle, die kleiner ist als ein Quadratmeter. Ab da braucht es niemanden mehr, der drückt. Das Brett sackt ein wenig ab. Manchmal hört man das als dumpfes <b>Wumm</b>."],
          g(el) {
            const N = 15, X = (i) => -5 + i * 25;
            const s = bild(el, 340, 190, "Der Bruch läuft von der Mitte aus durch die Schwachschicht, das Brett sackt ab", `<g class="zu"></g><rect x="-4" y="150" width="348" height="44" class="fd rand"/><g id="k" class="voll"></g><path id="o" class="fp rand"/>${ski(1.1)}${T(272, 34, "Wumm!", "gross mitte")}`);
            const wumm = s.lastElementChild, z = zeile(el);
            regler(el, { name: "Ablauf", min: 0, max: 9, wert: 1, text: (w) => (w === 0 ? "vorher" : w === 1 ? "erster Bruch" : w < 9 ? "läuft weiter" : "alles gebrochen") }, (w) => {
              const weit = (x) => Math.abs(x - 170) < w * 21 - 10, off = (x) => 13 * grenze((w * 21 - 10 - Math.abs(x - 170)) / 16 + 0.5, 0, 1) * (w ? 1 : 0);
              $(s, "#k").innerHTML = Array.from({ length: N }, (_, i) => (weit(X(i)) ? reif(X(i), 150, 15, i % 2 ? 66 : -66) : reif(X(i), 150, 34))).join("");
              const P = Array.from({ length: 88 }, (_, i) => -4 + i * 4); setze($(s, "#o"), { d: `M${P.map((x) => `${x} ${(82 + off(x)).toFixed(1)}`).join("L")}L${[...P].reverse().map((x) => `${x} ${(116 + off(x)).toFixed(1)}`).join("L")}Z` });
              ort(s, "#sk", 170, 82 + off(170)); setze(wumm, { opacity: w >= 7 ? 1 : 0 });
              z.innerHTML = w === 0 ? "Alle Kristalle stehen, das Brett <b>liegt ruhig</b>." : w === 1 ? "Unter dem Menschen bricht die erste Stelle." : w < 9 ? "Die Nachbarn halten die Last nicht aus. Der Bruch <b>läuft von allein</b>." : "Die ganze Schicht ist gebrochen. Das Brett <b>liegt nur noch lose auf</b>.";
            });
            zeile(el, "Stark übertrieben gezeichnet. In echt sinkt das Brett nur wenig ab, und alles dauert Sekunden.");
          },
        },
        {
          h: "Im Flachen bleibt es liegen, im Steilen nicht",
          t: ["Jetzt liegt die Platte lose da. Rutscht sie? Mach den Versuch: Leg ein Buch auf ein Schneidbrett und heb das Brett an einer Seite an. Zuerst bleibt das Buch liegen, denn die Reibung hält es fest. Irgendwann wird es zu steil.",
            "Beim Schnee ist es genauso. Ab ungefähr 30 Grad zieht das Gewicht stärker nach unten, als die Reibung halten kann. Dann rutscht das lose Brett ab."],
          g(el) {
            const s = bild(el, 340, 208, "Ein loses Schneebrett auf einem Hang, den man steiler stellen kann", `<g class="zu"></g><g id="h"><rect x="-330" y="0" width="660" height="420" class="fd rand"/><g class="voll">${Array.from({ length: 29 }, (_, i) => reif(-322 + i * 23, 1, 13, i % 2 ? 68 : -68)).join("")}</g><g id="b"><rect x="-84" y="-42" width="168" height="34" class="fp rand"/>${T(0, -20, "loses Brett", "mitte fett")}</g></g><g id="p"></g>`);
            const z = zeile(el); let a = 15, weg = 0, v = 0, vorher = 0, pause = 0;
            const mal = () => { setze($(s, "#h"), { transform: `translate(170 128) rotate(${a})` }); setze($(s, "#b"), { transform: `translate(${weg.toFixed(1)} 0)` }); };
            lauf(el, (t) => { const d = t - vorher; vorher = t; if (a >= 30) { v += d * (a - 22) * 9; weg += v * d; if (weg > 330) { weg = 330; pause += d; if (pause > 0.9) { weg = v = pause = 0; } } mal(); } });
            regler(el, { name: "Hang", min: 0, max: 45, wert: a, text: (w) => `${w} Grad` }, (w) => { a = w; weg = a >= 30 ? (ruhig() ? 60 : weg) : 0; if (a < 30) v = pause = 0; mal(); z.innerHTML = w < 30 ? (w < 20 ? "Flach: Die <b>Reibung hält</b> das Brett fest, obwohl die Schicht darunter gebrochen ist." : "Es wird knapp, aber das Brett <b>liegt noch</b>.") : "Steil genug: Das Gewicht gewinnt, das Brett <b>rutscht ab</b>."; });
            zeile(el, "Vereinfacht. 30 Grad sind ein Richtwert und keine sichere Grenze. Etwa so steil ist eine gewöhnliche Stiege im Haus.");
          },
        },
        {
          h: "Dann reißt alles auf einmal",
          t: ["Der Bruch ist in Sekunden unter dem ganzen Hang durchgelaufen. Darum rutscht nicht nur das Stück unter den Skiern. Oben reißt das Brett quer über den Hang ab, und die ganze Tafel fährt los. Der Mensch steht mittendrin.",
            "So eine Lawine heißt <b>Schneebrett</b>. Typisch sind 50 Meter Breite und 200 Meter Länge. Beim Rutschen zerbricht die Tafel in Schollen."],
          g(el) {
            const r = wuerfel(23), B = Array.from({ length: 24 }, () => [(r() - 0.5) * 8, (r() - 0.5) * 24, r()]), baum = (x, y) => `<path class="lt dick" d="M${x} ${y}V${y + 7}"/><path class="fb rand" d="M${x} ${y - 28}L${x + 11} ${y}H${x - 11}Z"/>`;
            const s = bild(el, 340, 212, "Ein Berghang von vorne, eine ganze Tafel Schnee rutscht ab", `<g class="zu"></g><path class="fd rand" d="M-10 220L40 84L96 40L150 12L196 8L248 36L296 90L350 220Z"/><rect x="92" y="54" width="152" height="74" class="fb" opacity="0.5"/><g id="g"></g><path id="r" class="la fett" d="M90 54L108 51L128 55L148 51L170 55L192 51L214 55L246 52"/>${ski(0.62)}${baum(30, 186)}${baum(58, 200)}${baum(312, 192)}${baum(286, 202)}`);
            const z = zeile(el);
            regler(el, { name: "Ablauf", min: 0, max: 100, wert: 0, text: (w) => (w === 0 ? "vorher" : w < 12 ? "Riss" : w < 90 ? "rutscht" : "unten") }, (w) => {
              const p = Math.max(0, w - 10) / 90, v = p * 88;
              $(s, "#g").innerHTML = p === 0 ? `<rect x="92" y="54" width="152" height="74" class="fp rand"/>` : B.map(([x, d, o], i) => `<rect x="-12.200" y="-9" width="24.400" height="18" class="fp rand" transform="translate(${104.7 + (i % 6) * 25.3 + x * p * 1.6} ${63.2 + Math.floor(i / 6) * 18.5 + v * (0.9 + Math.floor(i / 6) * 0.07 + o * 0.08)}) rotate(${d * p})"/>`).join("");
              setze($(s, "#r"), { opacity: w ? 1 : 0 }); ort(s, "#sk", 168, 96 + v * 0.95, `rotate(${(-p * 26).toFixed(0)})`);
              z.innerHTML = w === 0 ? "Ein Mensch fährt in den Hang ein. Alles wirkt <b>fest</b>." : p === 0 ? "Oben reißt das Brett <b>quer über den Hang</b> ab." : w < 90 ? "Die <b>ganze Tafel</b> rutscht auf einmal und zerbricht." : "Oben bleibt die <b>Abrisskante</b> zurück. Daran erkennt man ein Schneebrett.";
            });
            zeile(el, "Nicht maßstäblich.");
          },
        },
        {
          h: "Es kann auch von unten losgehen",
          t: ["Jetzt verstehst du etwas, das viele überrascht. Du stehst im Flachen, unter einem steilen Hang. Unter dir bricht die Schwachschicht. Bei dir rutscht nichts, es ist ja flach.",
            "Aber der Bruch läuft weiter, auch bergauf, wie bei den Kartenhäusern. Erreicht er den steilen Teil, löst sich dort das Brett und kommt zu dir herunter. Gefährlich ist also nicht nur der Hang, auf dem du gerade stehst."],
          g(el) {
            let art = 0, los = -1, jetzt = 0;
            const a = (35 * Math.PI) / 180, K = [146, 172], auf = (d) => [K[0] + d * Math.cos(a), K[1] - d * Math.sin(a)], band = (o) => { const q = o * Math.tan(a / 2), e = auf(240); return [[-10, K[1] - o], [K[0] - q, K[1] - o], [e[0] - o * Math.sin(a), e[1] - o * Math.cos(a)]]; }, L = (P) => P.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L");
            const lin = band(4), G = [Math.hypot(lin[1][0] - lin[0][0], 0), 240], an = (w) => (w < G[0] ? [lin[0][0] + w, lin[0][1]] : [lin[1][0] + (w - G[0]) * Math.cos(a), lin[1][1] - (w - G[0]) * Math.sin(a)]);
            const s = bild(el, 340, 204, "Flacher Boden und steiler Hang, der Bruch läuft durch die Schwachschicht bergauf", `<g class="zu"></g><path class="fd rand" d="M${L(band(0))}L400 260L-10 260Z"/><path class="lb sehrfett" d="M${L(lin)}"/><path id="r" class="la sehrfett"/><path id="f" class="fp rand"/><path id="ob" class="fp rand"/><path id="st" class="fp rand"/><g id="bl"></g><path id="ab" class="la fett"/>${ski(0.95)}`);
            const z = zeile(el), o1 = band(9), o2 = band(32);
            setze($(s, "#f"), { d: `M${L([o1[0], o1[1], o2[1], o2[0]])}Z` });
            const vor = (p, k) => [p[0] + k * Math.cos(a), p[1] - k * Math.sin(a)]; setze($(s, "#ob"), { d: `M${L([vor(o1[1], 173), vor(o1[1], 300), vor(o2[1], 300), vor(o2[1], 173)])}Z` });
            const zeig = (t) => {
              const st = art ? G[0] + 78 : 62, w = Math.max(0, t) * 190, von = Math.max(0, st - w), bis = Math.min(G[0] + 176, st + w), oben = von === bis ? false : bis >= G[0] + 176, d = oben ? Math.min(74, 60 * (t - (G[0] + 176 - st) / 190) ** 2) : 0;
              const P = [an(von)]; if (von < G[0] && bis > G[0]) P.push(an(G[0])); P.push(an(bis)); setze($(s, "#r"), { d: t > 0 ? `M${L(P)}` : "" });
              const v = (p, k) => [p[0] + k * Math.cos(a), p[1] - k * Math.sin(a)], q = d / 74;
              const los2 = d > 0; setze($(s, "#ob"), { opacity: los2 ? 1 : 0 }); setze($(s, "#st"), { opacity: los2 ? 0 : 1, d: `M${L([o1[1], v(o1[1], 300), v(o2[1], 300), o2[1]])}Z` });
              // Schollen: im Steilen auf der Schicht, unten angekommen auf dem flachen Brett
              $(s, "#bl").innerHTML = los2 ? [5, 4, 3, 2, 1, 0].map((i) => { const k = 16 + i * 28.6 - d * (1.15 - i * 0.03), g = grenze(k / 16, 0, 1), m = v([(o1[1][0] + o2[1][0]) / 2, (o1[1][1] + o2[1][1]) / 2], Math.max(0, k)), x = m[0] + Math.min(0, k), y = m[1] - (1 - g) * 22; return `<rect x="-13.500" y="-11.500" width="27" height="23" class="fp rand" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-35 * g + q * ((i % 3) - 1) * 9).toFixed(0)})"/>`; }).join("") : "";
              setze($(s, "#ab"), { d: oben ? `M${L([v(o1[1], 173), v(o2[1], 173)])}` : "" });
              const m = art ? v(o2[1], 78 - d * 0.7) : [62 - 10, o2[0][1]]; ort(s, "#sk", m[0], m[1], art ? `rotate(${(-35 - q * 20).toFixed(0)})` : "");
              z.innerHTML = t <= 0 ? (art ? "Du stehst <b>im Steilen</b>. Unter dem Brett liegt die Schwachschicht." : "Du stehst <b>im Flachen</b>. Unter dem Brett liegt die Schwachschicht.") : !oben ? "Der Bruch läuft durch die Schwachschicht, <b>auch bergauf</b>." : art ? "Das Brett rutscht ab, und du <b>fährst mit</b>." : "Oben löst sich das Brett und <b>kommt zu dir herunter</b>.";
            };
            wahl(el, ["Im Flachen", "Im Steilen"], (i) => { art = i; los = -1; zeig(0); });
            knopf(el, "Belasten", () => { los = jetzt; zeig(ruhig() ? 9 : 0.01); });
            lauf(el, (t) => { jetzt = t; if (los >= 0 && !ruhig() && t - los < 4) zeig(t - los + 0.01); });
            zeile(el, "Vereinfacht und verlangsamt.");
          },
        },
      ],
      merk: "Ein Mensch drückt die Schwachschicht an einer Stelle ein, und der Bruch läuft von allein unter dem ganzen Hang durch. Ab etwa 30 Grad rutscht das Brett dann ab.",
      frage: { f: "Du querst einen flachen Boden unter einem Steilhang. Plötzlich macht es unter dir Wumm. Was bedeutet das?", a: ["Der Schnee hat sich gesetzt und hält jetzt besser", "Eine Schicht ist gebrochen, der Hang kann abgehen", "Im Flachen ist man sicher, es kann nichts passieren"], r: 1, w: "Wumm heißt: Die Schwachschicht unter dir ist gebrochen. Der Bruch kann bis in den Steilhang weiterlaufen und dort das Brett lösen." },
    },
    {
      titel: "Woran erkennt man die Gefahr?",
      schritte: [
        {
          h: "Es gibt einen Wetterbericht für Lawinen",
          t: ["Wer ins Gebirge will, schaut vorher aufs Wetter. Für den Schnee gibt es etwas Ähnliches: den <b>Lawinenlagebericht</b>, kurz Lagebericht. Fachleute der Lawinenwarndienste graben Löcher, messen und schreiben auf, wie es in einer Region ausschaut.",
            "Ganz oben steht eine Zahl von 1 bis 5. Sie sagt, wie groß die Gefahr ist: 1 heißt gering, 5 heißt sehr groß. Die Warndienste in Europa verwenden alle dieselben fünf Stufen."],
          g(el) {
            const N = ["gering", "mäßig", "erheblich", "groß", "sehr groß"], W = ["Der Schnee ist meist fest. An einzelnen, extrem steilen Stellen sind Lawinen <b>trotzdem möglich</b>.", "An manchen steilen Hängen ist der Schnee <b>nur mäßig</b> gefestigt.", "An vielen steilen Hängen ist der Schnee <b>mäßig bis schwach</b> gefestigt.", "An den meisten steilen Hängen ist der Schnee <b>schwach</b>.", "Viele sehr große Lawinen gehen <b>von selbst</b> ab, auch wo es weniger steil ist."];
            const o = [[158, 50], [66, 88], [236, 92], [108, 96], [186, 74], [284, 112], [38, 114], [132, 82], [210, 112], [262, 116], [84, 122], [160, 104], [312, 134], [20, 138]], zahlen = [1, 3, 6, 10, 14], g = [0.55, 0.75, 1, 1.35, 1.9], haus = (x) => `<rect x="${x}" y="182" width="18" height="14" class="fc rand"/><path class="fl" d="M${x - 4} 183L${x + 9} 171L${x + 22} 183Z"/>`;
            const s = bild(el, 340, 204, "Bergpanorama, mit jeder Stufe gibt es mehr Lawinen", `<g class="zu"></g><path class="fd rand" d="M-10 210V146L64 70L104 104L156 32L204 88L236 74L350 158V210Z"/><path class="ld" d="M64 70L56 110L74 146M156 32L148 84L172 128M236 74L244 112L228 146"/><path class="fp rand" d="M-10 210V192Q80 182 170 194T350 190V210Z"/><g id="l" class="duenn"></g>${haus(116)}${haus(150)}${haus(214)}${T(300, 50, "1", "riesig mitte")}`);
            const z = zeile(el), ziffer = s.lastElementChild;
            regler(el, { name: "Stufe", min: 1, max: 5, wert: 1, text: (w) => `${w}, ${N[w - 1]}` }, (w) => { ziffer.textContent = w; $(s, "#l").innerHTML = o.slice(0, zahlen[w - 1]).map(([x, y], i) => `<path class="fa rand voll" transform="translate(${x} ${y}) rotate(${(170 - x) * 0.05}) scale(${g[w - 1] * (1 + (i % 3) * 0.12)})" d="M-5 0L-2 2L1 0L5 1L7 17A4.5 4.5 0 0 1 4.5 24.5A4.5 4.5 0 0 1 -3.5 25A4.5 4.5 0 0 1 -7 17Z"/>`).join(""); z.innerHTML = `<b>Stufe ${w}:</b> ${W[w - 1]}`; });
            zeile(el, "Die Zungen am Berg sind Stellen, an denen Lawinen möglich sind. Anzahl nur als Beispiel.");
          },
        },
        {
          h: "Stufe 3 klingt nach Mitte, ist es aber nicht",
          t: ["Drei von fünf, das klingt nach halb so schlimm. Die Stufen sind aber nicht gleich hoch. Mit jeder wächst die Gefahr stärker als mit der vorigen. Stufe 3 heißt deshalb „erheblich“.",
            "Der große Sprung: Ab Stufe 3 kann an vielen steilen Hängen schon ein einzelner Mensch genügen, um eine Lawine auszulösen. In der Schweiz stirbt rund die Hälfte aller Lawinenopfer bei dieser Stufe."],
          g(el) {
            const H = [16, 32, 62, 104, 152], L = [3, 3, 1, 1, 0], W = ["Meist nur bei <b>großer Belastung</b>, etwa durch eine Gruppe, und nur an wenigen Stellen.", "Vor allem bei <b>großer Belastung</b>, etwa durch eine Gruppe eng beisammen. Auch <b>einer allein</b> kann reichen.", "An vielen steilen Hängen <b>kann schon ein Mensch</b> genügen.", "An vielen steilen Hängen genügt <b>wahrscheinlich ein Mensch</b>.", "Hier braucht es oft <b>niemanden</b> mehr. Der Schnee geht von selbst ab."];
            const s = bild(el, 340, 216, "Eine Treppe mit fünf ungleich hohen Stufen", `${H.map((h, i) => `<g class="t"><rect x="${4 + i * 67}" y="${208 - h}" width="64" height="${h}" class="fd rand"/><rect x="${4 + i * 67}" y="10" width="64" height="198" fill="none" pointer-events="all"/><text x="${36 + i * 67}" y="203" class="mitte fett">${i + 1}</text></g>`).join("")}<g id="p"></g>`);
            const z = zeile(el);
            const nimm = (i) => { $$(s, ".t").forEach((g, j) => { setze(g.children[0], { class: `${i === j ? "fa" : "fd"} rand` }); setze(g.children[2], { class: `mitte fett ${i === j ? "aufa" : ""}` }); }); $(s, "#p").innerHTML = Array.from({ length: L[i] }, (_, k) => `<g transform="translate(${36 + i * 67 + (k - (L[i] - 1) / 2) * 19} ${208 - H[i]})"><path class="lt fett" d="M-4 0L0 -14L4 0M0 -14V-26M-6 -20H6"/><circle cy="-32" r="6.500" class="fc rand voll"/></g>`).join("") + (L[i] ? "" : [[-18, -6, 20], [2, -9, -14], [20, -6, 30], [-6, -24, 48]].map(([x, y, w]) => `<rect x="-8" y="-6" width="16" height="12" class="fp rand" transform="translate(${36 + i * 67 + x} ${208 - H[i] + y}) rotate(${w})"/>`).join("")); z.innerHTML = `<b>Stufe ${i + 1}:</b> ${W[i]}`; };
            tippbar(s, ".t", nimm); nimm(2);
            zeile(el, "Tipp die Stufen an. Die Höhen sind nur schematisch.");
          },
        },
        {
          h: "Der Bericht kennt deinen Hang nicht",
          t: ["Der Wetterbericht sagt: In Kärnten gibt es Regenschauer. Ob es genau in deinem Garten regnet, weiß er nicht. Beim Lagebericht ist es gleich. Die Stufe gilt für eine ganze Region.",
            "Ob gerade in dem Hang vor dir eine Schwachschicht steckt, steht dort nicht. Auch Stufe 2 heißt nicht sicher: In der Schweiz sterben dabei rund drei von zehn Lawinenopfern. Die Zahl hilft beim Planen, aber sie ist kein Ja für einen bestimmten Hang."],
          g(el) {
            const P = [[58, 120, 0], [112, 88, 1], [170, 116, 0], [226, 92, 1], [284, 124, 0]], auf = [0, 0, 0, 0, 0];
            const s = bild(el, 340, 204, "Fünf Hänge in derselben Region", `<g class="zu"></g><path class="fd rand" d="M-10 214V150L58 78L90 104L124 42L176 92L232 48L286 88L350 140V214Z"/><rect x="5" y="5" width="330" height="194" rx="12" class="leer"/>${T(18, 26, "Region: Stufe 2", "fett")}${P.map(([x, y]) => `<g class="h"><circle cx="${x}" cy="${y}" r="22" class="fp rand"/><g class="i"></g></g>`).join("")}`);
            const z = zeile(el);
            const mal = (i) => { $$(s, ".h").forEach((g, j) => { const [x, y, k] = P[j]; setze(g.children[0], { class: `${auf[j] && k ? "fa" : auf[j] ? "fd" : "fp"} rand` }); $(g, ".i").innerHTML = !auf[j] ? T(x, y + 7, "?", "gross mitte") : k ? [-8, 0, 8].map((d) => reif(x + d, y + 9, 20, d * 1.5)).join("") : `<path class="lt dick" d="M${x - 11} ${y - 6}H${x + 11}M${x - 11} ${y}H${x + 11}M${x - 11} ${y + 6}H${x + 11}"/>`; }); z.innerHTML = i === undefined ? "Von außen sehen alle fünf Hänge <b>gleich</b> aus. Tipp sie an." : P[i][2] ? "Hier steckt eine <b>Schwachschicht</b>. Die Zahl allein hat dir das nicht verraten." : "Hier steckt keine. Gewusst hast du es <b>vorher nicht</b>."; };
            tippbar(s, ".h", (i) => { auf[i] = 1; mal(i); }); mal();
            zeile(el, "Erfundenes Beispiel. Der echte Bericht nennt auch, welche Höhen und Himmelsrichtungen besonders heikel sind.");
          },
        },
        {
          h: "Drei Zeichen, mit denen der Schnee warnt",
          t: ["Manchmal verrät sich der Schnee selbst. Diese drei <b>Alarmzeichen</b> solltest du kennen: frische Schneebretter in der Nähe, Risse im Schnee rund um dich und das dumpfe Wumm aus Teil 2.",
            "Alle drei bedeuten: Hier brechen Schwachschichten leicht. Dann heißt es weg von steilen Hängen, auch von denen über dir. Ein einziges Zeichen zählt mehr als jede gute Zahl im Bericht. Umgekehrt gilt: Kein Zeichen heißt nicht, dass es sicher ist."],
          g(el) {
            const W = ["<b>Frisches Schneebrett:</b> Was dort drüben abgegangen ist, kann auch hier passieren.", "<b>Risse:</b> Sie schießen von den Skiern weg. Das Brett löst sich gerade.", "<b>Wumm:</b> Unter dir ist die Schwachschicht gebrochen."];
            const s = bild(el, 340, 204, "Winterlandschaft mit Lawine, Rissen und einem Wumm", `<g class="zu"></g><path class="fd rand" d="M-10 214V120L70 26L150 110L196 70L350 130V214Z"/><path class="fp rand" d="M-10 214V166Q120 134 350 152V214Z"/>
              <g class="w"><rect x="20" y="22" width="104" height="112" fill="none" pointer-events="all"/><path class="fb rand" d="M50 62L96 64L104 104H40Z"/><path class="la fett x" d="M48 61L60 58L72 63L84 59L98 64"/><path class="fp rand" d="M36 104H108Q116 120 104 128H42Q28 120 36 104Z"/></g>
              <g class="w"><rect x="106" y="146" width="150" height="56" fill="none" pointer-events="all"/><path class="la fett x" d="M196 170L176 162L158 168L136 160L114 164M196 180L178 184L162 180L140 190L122 186"/></g>
              <g class="w"><rect x="214" y="18" width="122" height="62" fill="none" pointer-events="all"/><path class="fp rand x" d="M230 22H320Q332 22 332 34V54Q332 66 320 66H262L240 84L244 66H230Q218 66 218 54V34Q218 22 230 22Z"/><text x="275" y="51" class="mittel mitte fett">Wumm!</text></g><g transform="translate(222 176)">${ski(1.15)}</g>`);
            const z = zeile(el);
            const nimm = (i) => { $$(s, ".w").forEach((g, j) => { const an = i === j, x = $(g, ".x"); setze(x, { class: j === 2 ? `${an ? "fa" : "fp"} rand x` : `${an ? "la sehrfett" : "lt dick"} x` }); if (j === 2) setze($(g, "text"), { class: `mittel mitte fett ${an ? "aufa" : ""}` }); }); z.innerHTML = W[i]; };
            tippbar(s, ".w", nimm); nimm(0);
            zeile(el, "Tipp die drei Zeichen im Bild an.");
          },
        },
        {
          h: "Lesen allein reicht nicht",
          t: ["Jetzt weißt du, wie eine Lawine entsteht. Einen Hang richtig beurteilen kannst du damit noch nicht. Das lernt man nur draußen, mit Leuten, die es können. Alpine Vereine bieten dafür Kurse an.",
            "Vor jeder Tour gehört der aktuelle Lagebericht gelesen, in Österreich über lawinen.at. Dazu kommen drei Dinge, mit denen man Verschüttete findet und ausgräbt. Eine Lawine verhindern sie nicht. Dieser Text ersetzt weder Kurs noch Bericht."],
          g(el) {
            const W = [["LVS-Gerät", "Alle tragen es <b>eingeschaltet am Körper</b>. Es sendet, und nach einer Lawine sucht man damit die Verschütteten."], ["Sonde", "Ein langer, dünner Stab. Damit <b>sticht man in den Schnee</b> und ertastet, wo jemand liegt."], ["Schaufel", "Mit den Händen kommt man nicht weit. <b>Zum Ausgraben</b> braucht es eine Schaufel."]], drin = [0, 0, 0];
            const s = bild(el, 340, 204, "Drei Gegenstände und ein Mensch mit Rucksack", `<g class="x"><path class="lt fett" d="M232 92V22"/><path class="lc fett" d="M232 34V42M232 54V62"/></g><g class="x"><path class="lt fett" d="M298 92V20M288 20H308"/></g><rect x="214" y="78" width="100" height="92" rx="14" class="fa rand"/><circle cx="265" cy="46" r="24" class="fp rand"/><path class="fc rand" d="M241 42Q241 16 265 16T289 42Z"/><path class="fb rand" d="M226 200V112Q226 78 265 78T304 112V200Z"/><path class="la fett" d="M240 86V198M290 86V198"/><g class="x"><path class="lt dick" d="M252 79L256 108M278 79L274 108"/><rect x="250" y="106" width="30" height="44" rx="6" class="fc rand"/><rect x="256" y="113" width="18" height="13" class="fp rand"/><circle cx="265" cy="138" r="5" class="fa rand voll"/></g>
              ${W.map(([n], i) => `<g class="d"><rect x="4" y="${4 + i * 67}" width="176" height="61" rx="8" class="fd rand"/>${[`<g transform="translate(38 34)"><rect x="-14" y="-20" width="28" height="40" rx="6" class="fc rand"/><rect x="-8" y="-13" width="16" height="12" class="fp rand"/><circle cy="9" r="5" class="fa rand voll"/></g>`, `<path class="lt fett" d="M18 122L58 82"/><path class="lc fett" d="M18 122L24 116M34 106L40 100"/>`, `<g transform="translate(38 168) rotate(40)"><path class="lt fett" d="M0 4V-26M-8 -27H8"/><path class="fa rand" d="M-11 2H11V16Q11 24 0 27Q-11 24 -11 16Z"/></g>`][i]}${T(76, 40 + i * 67, n, "fett")}</g>`).join("")}`);
            const z = zeile(el);
            const mal = (i) => { [1, 2, 0].forEach((k, j) => setze($$(s, ".x")[j], { opacity: drin[k] })); $$(s, ".d").forEach((g, j) => setze(g.children[0], { class: `${drin[j] ? "fp" : "fd"} rand` })); z.innerHTML = i === undefined ? "Tipp die drei Dinge an, um sie <b>mitzunehmen</b>." : `<b>${W[i][0]}:</b> ${W[i][1]}`; };
            tippbar(s, ".d", (i) => { drin[i] = 1; mal(i); }); mal();
            zeile(el, "LVS steht für Lawinenverschüttetensuche. Auch damit muss man üben.");
          },
        },
      ],
      paare: [["Schwachschicht", "Lose Kristalle, versteckt im Schnee"], ["Schneebrett", "Eine ganze Tafel Schnee rutscht ab"], ["Lagebericht", "Nennt die Gefahrenstufe für eine Region"], ["Wumm", "Unter dir ist gerade etwas gebrochen"]],
      merk: "Der Lagebericht nennt die Gefahr für eine Region, und Stufe 3 ist schon ernst. Wumm, Risse und frische Schneebretter warnen dich vor Ort. Einen Kurs ersetzt beides nicht.",
      frage: { f: "Im Bericht steht Stufe 2. Im Gelände schießen Risse von deinen Skiern weg. Was gilt?", a: ["Der Bericht, denn er stammt ja von Fachleuten", "Keines von beiden, denn Risse sind ganz normal", "Der Riss, denn er zeigt die Gefahr genau hier"], r: 2, w: "Der Bericht beschreibt die ganze Region. Der Riss zeigt dir, dass der Schnee genau hier gerade bricht. Ein Alarmzeichen wiegt deshalb schwerer als eine niedrige Stufe." },
    },
  ],
  quellen: [["SLF: Merkblatt zur Lawinenkunde (PDF)", "https://wsl.ch/fileadmin/user_upload/SLF/Lawinen/Lawinenkunde_und_Praevention/KAT/20221006_Lawinenfolder_d_web.pdf"], ["Deutscher Alpenverein: Hintergrundwissen Schneebrettlawinen", "https://www.alpenverein.de/artikel/hintergrundwissen-schneebrettlawinen_d2261df8-7580-4441-a25f-2f7fe702daeb"], ["Deutscher Alpenverein: Lawinenarten und Lawinengefahren", "https://www.alpenverein.de/artikel/lawinenarten-und-lawinengefahren_e9754429-9353-4c1d-ba39-fc0a266a42f8"], ["Europäische Lawinenwarndienste: Gefahrenskala (PDF)", "https://www.avalanches.org/wp-content/uploads/2022/09/Europaische_Lawinengefahrenskala-EAWS.pdf"], ["Deutscher Alpenverein: Lawinenlagebericht, Möglichkeiten und Grenzen", "https://www.alpenverein.de/artikel/lawinenlagebericht-aufbau-moeglichkeiten-grenzen_9eef6773-f5b8-40c6-b24a-ecfa7ecaa3d2"], ["Landwirtschaftsministerium: Lawine (Verweis auf lawinen.at)", "https://www.bmluk.gv.at/themen/wald/wald-und-naturgefahren/leben-mit-naturgefahren/lawine.html"], ["Gewicht der typischen Lawine: eigene Rechnung mit 200 Kilo je Kubikmeter Schnee", ""]],
};
