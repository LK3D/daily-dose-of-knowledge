import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, T } from "../grafik.js";

export const karte = {
  id: "bluetooth", kat: "technik", titel: "Wie funktioniert Bluetooth?", kurz: "Bluetooth",
  deckel: `<path class="lt sehrfett" d="M52 122V98a48 48 0 0 1 96 0v24"/><rect x="38" y="108" width="28" height="58" rx="12" class="fa rand"/><rect x="134" y="108" width="28" height="58" rx="12" class="fa rand"/><path class="lb fett" d="M26 116Q10 137 26 158M174 116Q190 137 174 158"/><path class="lc fett" d="M82 124v26M94 114v46M106 122v30M118 130v14"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const handy = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-19" y="-36" width="38" height="72" rx="7" class="fa rand"/><rect x="-13" y="-28" width="26" height="50" class="fgp rand"/><circle cy="29" r="3" class="fl"/></g>`;
const hoerer = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="lb sehrfett" d="M-22 6V-6a22 22 0 0 1 44 0V6"/><rect x="-31" y="0" width="17" height="32" rx="7" class="fb rand"/><rect x="14" y="0" width="17" height="32" rx="7" class="fb rand"/></g>`;
const mensch = (x, y, k) => `<g transform="translate(${x} ${y})"><path class="f${k} rand" d="M-17 62V16Q-17 0 0 0T17 16V62Z"/><circle cy="-15" r="14" class="fp rand"/></g>`;
const kreuz = (x, y, r = 7) => `<path class="lt fett" d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}"/>`;
const haken = (x, y) => `<path class="lb fett" d="M${x - 8} ${y}L${x - 2} ${y + 7}L${x + 9} ${y - 7}"/>`;
const schluessel = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="lt fett" d="M4 0H26M18 0V8M25 0V8"/><circle r="9" class="fc rand"/><circle r="3" class="fgp"/></g>`;
// Lautsprecher von der Seite. Die Membran steht auf einem Platz von 0 bis 7.
const box = (x, y, g = 14) => `<g transform="translate(${x} ${y})"><rect y="-24" width="22" height="48" rx="3" class="fl"/><path class="lt" d="${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${42 + i * g} 54v8`).join("")}"/><path id="mem" class="fd rand"/><path id="haut" class="lb sehrfett"/><path id="zeig" class="fl"/>${T(42, 78, "0", "klein mitte")}${T(42 + 7 * g, 78, "7", "klein mitte")}</g>`;
const stell = (s, p, g = 14) => { const x = 42 + p * g; setze($(s, "#mem"), { d: `M22 -9L${x} -42V42L22 9Z` }); setze($(s, "#haut"), { d: `M${x} -42V42` }); setze($(s, "#zeig"), { d: `M${x - 4} 50H${x + 4}V62H${x - 4}Z` }); };
const dreier = (n) => [4, 2, 1].map((w) => (n & w ? 1 : 0));

/* ---- Das Haus mit den Zimmern: 16 gezeichnete Zimmer stehen für die Kanäle ---- */
const ZW = 62, ZH = 36, zx = (i) => 46 + (i % 4) * ZW, zy = (i) => 36 + Math.floor(i / 4) * ZH;
const haus = `<path class="fd rand" d="M30 36L170 6L310 36Z"/>${Array.from({ length: 16 }, (_, i) => `<g class="z"><rect x="${zx(i)}" y="${zy(i)}" width="${ZW}" height="${ZH}" class="fp rand"/></g>`).join("")}<g id="leute" pointer-events="none"></g>`;
const paar = (i, dx = 0, fremd = false) => { const x = zx(i) + ZW / 2 + dx, y = zy(i) + ZH / 2; return fremd ? `<g transform="translate(${x} ${y})" class="voll"><circle cx="-7" r="6" class="fc rand"/><circle cx="8" r="6" class="fc rand"/></g>` : `<g class="voll">${handy(x - 10, y, 0.36)}${hoerer(x + 9, y - 1, 0.36)}</g>`; };
const r1 = wuerfel(11), r2 = wuerfel(64), reihe = (r) => { const a = [0]; while (a.length < 97) { const n = Math.floor(r() * 16); if (n !== a[a.length - 1]) a.push(n); } return a; };
const PLAN = reihe(r1), FREMD = reihe(r2);
// Die letzten zwölf Stücke Musik als Streifen unter dem Haus
const streifen = (y, gut) => gut.map((g, i) => `<rect x="${24 + i * 25}" y="${y}" width="21" height="20" rx="3" class="${g ? "fb" : "fp"} rand"/>${g ? "" : `<path class="lt dick" d="M${29 + i * 25} ${y + 5}l11 10m0 -10l-11 10"/>`}`).join("");

export default {
  einstieg: "Kopfhörer auf, und die Musik kommt aus der Luft. Kein Kabel, und trotzdem hörst nur du sie. Wir fangen ganz vorne an: mit einem Seil.",
  schaetz: { f: "Dein Handy und dein Kopfhörer weichen beim Funken ständig anderen aus. Wie oft pro Sekunde können sie das tun?", min: 0, max: 5000, schritt: 100, r: 1600, e: "Mal", w: "Bis zu 1600-mal pro Sekunde. Wohin sie ausweichen und warum, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Wie kommt Musik durch die Luft?",
      schritte: [
        {
          h: "Mit einem Seil kannst du reden",
          t: ["Du hältst ein Seil, ein Freund hält das andere Ende. Wackelst du mit der Hand auf und ab, läuft eine Welle durch das Seil. Kurz darauf wackelt auch die Hand deines Freundes.",
            "Jetzt macht ihr etwas aus: Schnelles Wackeln heißt Ja, langsames heißt Nein. Schon kannst du ihm etwas sagen, ohne einen Ton. Genau so macht es Bluetooth, nur ohne Seil."],
          g(el) {
            const s = bild(el, 340, 176, "Zwei Freunde halten ein Seil, eine Welle läuft hindurch", `<path class="ld dick" d="M4 168H336"/>${mensch(38, 104, "a")}${mensch(302, 104, "b")}<path id="w" class="lt fett"/><path id="l" class="la sehrfett"/><path id="r" class="lb sehrfett"/><path class="fp rand" d="M212 14H326V52H300L302 66L282 52H212Z"/><text id="t" x="269" y="41" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            let k = 0.05, ph = 0, vorher = 0;
            const mal = (t) => {
              ph += (t - vorher) * k * 75; vorher = t;
              const y = (x) => 112 + 17 * Math.sin(ph - (x - 72) * k); let d = "";
              for (let x = 72; x <= 268; x += 3) d += `${d ? "L" : "M"}${x} ${y(x).toFixed(1)}`;
              setze($(s, "#w"), { d }); setze($(s, "#l"), { d: `M44 116L72 ${y(72).toFixed(1)}` }); setze($(s, "#r"), { d: `M296 116L268 ${y(268).toFixed(1)}` });
            };
            lauf(el, mal);
            wahl(el, ["Langsam", "Schnell"], (i) => { k = i ? 0.16 : 0.05; mal(vorher); $(s, "#t").textContent = i ? "Ja!" : "Nein."; z.innerHTML = i ? "Du wackelst <b>schnell</b>, die Hand gegenüber auch. Er versteht: Ja." : "Du wackelst <b>langsam</b>, die Hand gegenüber auch. Er versteht: Nein."; });
          },
        },
        {
          h: "Funk ist ein Wackeln ohne Seil",
          t: ["In jedem Metall stecken winzige Teilchen, die <b>Elektronen</b>. Dein Handy schiebt sie in einem kleinen Stück Metall, der <b>Antenne</b>, rasend schnell auf und ab. Im Kopfhörer steckt auch eine Antenne. Dort wackeln die Elektronen dann mit.",
            "Und dazwischen? Kein Seil, keine Berührung. Das geht wie bei zwei Magneten: Bewegst du den einen, spürt es der andere auch auf Abstand. Dieses Wackeln, das durch die Luft läuft, heißt <b>Funkwelle</b>."],
          g(el) {
            const s = bild(el, 340, 190, "Links wackeln Elektronen in der Antenne des Handys, rechts in der des Kopfhörers", `<rect x="16" y="10" width="80" height="156" rx="14" class="fa rand"/><rect x="244" y="10" width="80" height="156" rx="38" class="fb rand"/>${[56, 284].map((x) => `<rect x="${x - 12}" y="24" width="24" height="128" rx="12" class="fp rand"/>`).join("")}${T(56, 184, "Handy", "klein mitte")}${T(284, 184, "Kopfhörer", "klein mitte")}<path id="w" class="lt fett"/><g id="e" class="voll">${[0, 1, 2, 3, 4, 5].map(() => `<circle r="9" class="fc rand"/>`).join("")}</g>`);
            const z = zeile(el), e = $$(s, "#e circle");
            let v = 0, ph = 0, vorher = 0, a = 0;
            const mal = (t) => {
              const dt = t - vorher; vorher = t; ph += dt * v * 1.5; a = ruhig() ? (v ? 1 : 0) : a + ((v ? 1 : 0) - a) * Math.min(1, dt * 5); if (ruhig()) ph = 1.2;
              const y = (x) => a * Math.sin(ph - (x - 56) * v * 0.017); let d = "";
              for (let x = 104; x <= 236; x += 3) d += `${d ? "L" : "M"}${x} ${(88 + 26 * y(x)).toFixed(1)}`;
              setze($(s, "#w"), { d, opacity: a < 0.05 ? 0 : 1 });
              e.forEach((c, i) => { const re = i > 2, x = re ? 284 : 56; setze(c, { cx: x, cy: (88 + ((i % 3) - 1) * 30 + (re ? 11 : 19) * y(x)).toFixed(1) }); });
            };
            lauf(el, mal);
            regler(el, { name: "Elektronen im Handy", min: 0, max: 6, wert: 0, text: (w) => (w === 0 ? "Ruhe" : w < 4 ? "langsam" : "schnell") }, (w) => { v = w; mal(vorher); z.innerHTML = w === 0 ? "Links bewegt sich nichts, also auch <b>rechts nicht</b>. Schieb an." : "Links ist die Ursache, rechts die Folge: Die Elektronen im Kopfhörer <b>wackeln mit</b>."; });
            zeile(el, "Stark verlangsamt. In echt sind es rund 2,4 Milliarden Mal pro Sekunde.");
          },
        },
        {
          h: "Musik lässt sich als Zahlen aufschreiben",
          t: ["Wackeln können wir jetzt. Aber wie wird Musik daraus? Schau auf einen Lautsprecher: Vorne sitzt eine dünne Haut, die <b>Membran</b>. Sie bewegt sich vor und zurück und stößt dabei die Luft an. Das hörst du als Ton.",
            "Die Bewegung der Membran ist also die ganze Musik. Und die kann man aufschreiben: Wo steht die Membran jetzt, wo gleich danach? Musik wird so zu einer langen Liste von Zahlen."],
          g(el) {
            const L = [4, 6, 7, 5, 2, 0, 1, 3];
            const s = bild(el, 340, 190, "Lautsprecher von der Seite, darunter eine Liste von Zahlen", `${box(88, 54)}<g id="l"></g>`);
            const z = zeile(el);
            regler(el, { name: "Augenblick", min: 1, max: 8, wert: 2, text: (w) => `${w} von 8` }, (w) => {
              stell(s, L[w - 1]);
              $(s, "#l").innerHTML = L.map((n, i) => `<rect x="${12 + i * 40}" y="148" width="36" height="36" rx="5" class="${i === w - 1 ? "fb" : i < w ? "fd" : "fp"} rand"/>${i < w ? T(30 + i * 40, 174, n, `gross mitte ${i === w - 1 ? "aufb" : ""}`) : ""}`).join("");
              z.innerHTML = `Die Membran steht gerade auf Platz <b>${L[w - 1]}</b>. Das kommt auf die Liste.`;
            });
            zeile(el, "Vereinfacht. Auf einer CD sind es 44.100 Zahlen pro Sekunde und viel mehr Plätze als acht.");
          },
        },
        {
          h: "Zwei Zeichen reichen für jede Zahl",
          t: ["Jetzt gibt es ein Problem. Wir können nur schnell oder langsam wackeln, das sind bloß zwei Zeichen. Wie schickt man damit eine 5?",
            "Mit drei Schaltern. Der erste zählt 4, der zweite 2, der dritte 1. Was eingeschaltet ist, wird zusammengezählt. 4 und 1 ein, 2 aus: Das ergibt 5. Schreibt man 1 für ein und 0 für aus, steht da 101. So wird aus jeder Zahl eine Reihe von <b>Nullen und Einsen</b>."],
          g(el) {
            const s = bild(el, 340, 160, "Drei Schalter, die zusammen eine Zahl ergeben, daneben die Membran", `<g id="k">${[4, 2, 1].map((w, i) => `<g class="k"><rect x="${8 + i * 52}" y="28" width="46" height="62" rx="7" class="fd rand"/><text x="${31 + i * 52}" y="68" class="gross mitte"></text></g>${T(31 + i * 52, 112, `zählt ${w}`, "klein mitte")}`).join("")}</g>${box(186, 62)}`);
            const z = zeile(el);
            let n = 5;
            const mal = () => {
              dreier(n).forEach((b, i) => { const g = $$(s, ".k")[i]; setze(g.children[0], { class: `${b ? "fa" : "fd"} rand` }); g.children[1].textContent = b; setze(g.children[1], { class: `gross mitte ${b ? "aufa" : ""}` }); g.setAttribute("aria-label", `Schalter ${[4, 2, 1][i]} ist ${b ? "ein" : "aus"}`); });
              stell(s, n); const an = [4, 2, 1].filter((w) => n & w);
              z.innerHTML = `${an.length ? an.join(" + ") : "Alles aus"} ergibt <b>${n}</b>. Die Membran geht auf Platz ${n}.`;
            };
            tippbar(s, ".k", (i) => { n ^= [4, 2, 1][i]; mal(); }); mal();
            zeile(el, "Tipp auf die Schalter. Für größere Zahlen nimmt man einfach mehr davon.");
          },
        },
        {
          h: "Das Handy wackelt, der Kopfhörer spielt",
          t: ["Jetzt fügt sich alles zusammen. Das Handy nimmt die nächste Zahl der Musik und schreibt sie mit Nullen und Einsen. Für eine 1 lässt es die Funkwelle ein klein wenig schneller wackeln, für eine 0 ein wenig langsamer.",
            "Der Kopfhörer spürt den Unterschied, liest 1 oder 0 und rechnet die Zahl zurück. Dann stellt er seine Membran auf diesen Platz. Erst jetzt entsteht ein Ton. Durch die Luft ist nur das Wackeln gelaufen."],
          g(el) {
            const s = bild(el, 340, 168, "Handy, Funkwelle mit drei Zeichen und die Membran im Kopfhörer", `${handy(24, 78)}<path id="w" class="la dick"/><g id="b"></g>${box(232, 78, 8)}`);
            const z = zeile(el);
            regler(el, { name: "Nächste Zahl", min: 0, max: 7, wert: 5 }, (n) => {
              const b = dreier(n); let ph = 0, d = "";
              for (let x = 52; x <= 220; x += 0.7) { ph += b[Math.min(2, Math.floor((x - 52) / 56))] ? 0.62 : 0.28; d += `${d ? "L" : "M"}${x.toFixed(1)} ${(96 - 24 * Math.sin(ph)).toFixed(1)}`; }
              setze($(s, "#w"), { d }); stell(s, n, 8);
              $(s, "#b").innerHTML = b.map((v, i) => `<path class="ld" d="M${52 + i * 56} 20V132M${108 + i * 56} 20V132"/><rect x="${63 + i * 56}" y="20" width="34" height="36" rx="6" class="${v ? "fa" : "fd"} rand"/>${T(80 + i * 56, 46, v, `gross mitte ${v ? "aufa" : ""}`)}`).join("");
              z.innerHTML = `Gefunkt wird <b>${b.join(" ")}</b>, der Kopfhörer stellt die Membran auf Platz <b>${n}</b>.`;
            });
            zeile(el, "Stark übertrieben. Vereinfacht: Die Musik wird vorher verkleinert, und schnellere Arten von Bluetooth haben mehr als zwei Zeichen.");
          },
        },
      ],
      merk: "Das Handy schreibt die Musik mit Nullen und Einsen. Für eine 1 wackelt die Funkwelle etwas schneller, für eine 0 etwas langsamer. Der Kopfhörer liest mit und macht daraus wieder Ton.",
      frage: { f: "Du hältst ein extrem gutes Ohr genau zwischen Handy und Kopfhörer. Hörst du dort die Musik?", a: ["Ja, sie ist dort nur sehr leise", "Nein, dort ist kein Ton unterwegs", "Ja, aber viel zu schnell abgespielt"], r: 1, w: "Zwischen den beiden läuft nur eine Funkwelle mit Nullen und Einsen. Ton wird erst daraus, wenn sich im Kopfhörer die Membran bewegt." },
    },
    {
      titel: "Warum stören sich die vielen Geräte nicht?",
      schritte: [
        {
          h: "Alle reden im selben Raum",
          t: ["In Teil 1 hat das Handy eine Funkwelle losgeschickt, und der Kopfhörer hat sie gelesen. Jetzt sitzt du in der vollen Straßenbahn. Zwanzig Leute hören Musik, und alle Funkwellen laufen durch dieselbe Luft.",
            "Stell dir vor, lauter Paare unterhalten sich in einem einzigen Raum. Reden alle zugleich, verstehst du kein Wort mehr. Mit Funkwellen, die gleich schnell wackeln, ist es genauso: Sie vermischen sich zu einem Brei."],
          g(el) {
            const satz = "Kommst du mit?", stoer = "rnebkaihlotsuge", ab = [3, 1, 5, 2, 4, 1, 0, 2, 5, 0, 3, 1, 4, 2];
            const ort = [[46, 34], [136, 34], [226, 34], [84, 146], [174, 146], [264, 146]];
            const s = bild(el, 340, 180, "Ein Raum voller Leute von oben, in der Mitte ein Satz", `<rect x="4" y="4" width="332" height="172" rx="8" class="fgp rand"/><g id="o"></g><circle cx="38" cy="90" r="17" class="fa rand"/><circle cx="302" cy="90" r="17" class="fb rand"/><path class="fp rand" d="M76 70H264V110H76V98L60 90L76 82Z"/><text id="t" x="170" y="96" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Andere, die reden", min: 0, max: 6, wert: 0 }, (w) => {
              $(s, "#o").innerHTML = ort.slice(0, w).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" class="fc rand"/><rect x="${x + 20}" y="${y - 9}" width="28" height="16" rx="5" class="fp rand"/><path class="lt dick" d="M${x + 26} ${y - 1}h3m4 0h3m4 0h3"/>`).join("");
              $(s, "#t").textContent = [...satz].map((b, i) => (ab[i] && ab[i] <= w ? stoer[i] : b)).join("");
              z.innerHTML = w === 0 ? "Ihr seid allein, der Satz kommt <b>sauber</b> an." : w < 3 ? "Ein paar Buchstaben gehen schon unter." : "Zu viele auf einmal: <b>nur noch Brei</b>.";
            });
          },
        },
        {
          h: "Jedes Paar sucht sich ein Zimmer",
          t: ["Die Lösung: Jedes Paar geht in ein eigenes Zimmer. Beim Funk ist ein Zimmer ein bestimmtes Wackeltempo, mit etwas Spielraum für die 1 und die 0 aus Teil 1. Dein Kopfhörer achtet nur auf das Tempo eures Zimmers. Was schneller oder langsamer wackelt, lässt er weg.",
            "Das kennst du vom Radio. Alle Sender laufen gleichzeitig, du hörst nur den eingestellten. So ein Zimmer heißt <b>Kanal</b>. Das klassische Bluetooth hat 79 davon."],
          g(el) {
            const voll = [2, 5, 11, 12];
            const s = bild(el, 340, 232, "Ein Haus mit Zimmern, darunter eine Funkwelle", `${haus}<path id="w" class="la dick"/>`);
            const z = zeile(el);
            const nimm = (i) => {
              const zu = voll.includes(i);
              $$(s, ".z").forEach((g, j) => setze(g.children[0], { class: `${j === i ? (zu ? "fd" : "fgp") : "fp"} rand` }));
              $(s, "#leute").innerHTML = voll.map((v) => paar(v, v === i ? 15 : 0, true)).join("") + paar(i, zu ? -14 : 0);
              let d = "", ph = 0; for (let x = 20; x <= 320; x += 1) { ph += 0.2 + i * 0.018; d += `${d ? "L" : "M"}${x} ${(208 - 15 * Math.sin(ph)).toFixed(1)}`; } setze($(s, "#w"), { d });
              z.innerHTML = zu ? "Hier redet schon jemand im selben Tempo: <b>wieder Brei</b>." : "Freies Zimmer, eigenes Tempo: <b>Alles kommt an</b>.";
            };
            tippbar(s, ".z", nimm); nimm(4);
            zeile(el, "Tipp auf ein Zimmer. Unten siehst du das Tempo dazu, stark übertrieben. Gezeichnet sind 16 statt 79 Kanäle.");
          },
        },
        {
          h: "Nach jedem Satz ins nächste Zimmer",
          t: ["Nur: Wer verteilt die Zimmer? Niemand. Ein leeres Zimmer kann im nächsten Augenblick besetzt sein. Wer dann stur sitzen bleibt, versteht die ganze Zeit nichts.",
            "Darum bleibt Bluetooth nie sitzen. Das Handy zerlegt die Musik in winzige Stücke. Nach jedem Stück wechseln beide das Zimmer, bis zu 1600-mal pro Sekunde. Treffen sie dort auf ein anderes Paar, ist nur dieses eine Stück weg."],
          g(el) {
            const s = bild(el, 340, 224, "Ein Haus, in dem Paare von Zimmer zu Zimmer springen, darunter die letzten zwölf Stücke", `${haus}<g id="st"></g>`);
            const z = zeile(el);
            let springt = 0, t0 = 0;
            const ich = (k) => (springt ? PLAN[k % 97] : 6), er = (k) => (springt ? FREMD[k % 97] : 6);
            const mal = (t) => {
              t0 = t; const k = 14 + Math.floor(t * 2.2), a = ich(k), b = er(k), eins = a === b;
              $(s, "#leute").innerHTML = paar(a, eins ? -14 : 0) + paar(b, eins ? 15 : 0, true);
              $(s, "#st").innerHTML = streifen(194, Array.from({ length: 12 }, (_, i) => ich(k - 11 + i) !== er(k - 11 + i)));
            };
            lauf(el, mal);
            wahl(el, ["Sitzen bleiben", "Springen"], (i) => { springt = i; mal(t0); z.innerHTML = i ? "Beide Paare springen. Sie treffen sich <b>selten und nur kurz</b>." : "Zwei Paare sitzen im selben Zimmer: <b>Jedes Stück geht verloren</b>."; });
            zeile(el, "Unten die letzten zwölf Stücke, ein Kreuz heißt verloren. Stark verlangsamt.");
          },
        },
        {
          h: "Was verloren geht, kommt noch einmal",
          t: ["Und das verlorene Stück? Der Kopfhörer bestätigt jedes, das gut angekommen ist. Bleibt die Bestätigung aus, schickt das Handy dasselbe Stück noch einmal, und zwar schon im nächsten Zimmer.",
            "Du merkst davon nichts, weil der Kopfhörer immer ein bisschen Musik auf Vorrat hat. Er spielt aus dem Vorrat weiter, während die Wiederholung unterwegs ist. Erst wenn sehr viel hintereinander schiefgeht, ist der Vorrat leer, und der Ton setzt aus."],
          g(el) {
            const s = bild(el, 340, 196, "Oben die Versuche des Handys, unten der Vorrat im Kopfhörer", `${handy(28, 50, 0.95)}${hoerer(302, 48, 0.95)}<g id="v"></g><path class="ld" d="M4 102H336"/>${T(8, 126, "Vorrat im Kopfhörer")}<g id="r"></g>`);
            const z = zeile(el);
            regler(el, { name: "Fehlversuche", min: 0, max: 4, wert: 1 }, (n) => {
              $(s, "#v").innerHTML = [0, 1, 2, 3, 4].map((i) => { const x = 62 + i * 40; return `<rect x="${x}" y="32" width="36" height="36" class="${i > n ? "fgp" : "fp"} rand" ${i > n ? 'opacity=".4"' : ""}/>${i < n ? kreuz(x + 18, 50) : i === n ? `<rect x="${x + 4}" y="36" width="28" height="28" rx="4" class="fb rand"/>${T(x + 18, 56, "5", "mittel mitte fett aufb")}` : ""}`; }).join("");
              $(s, "#r").innerHTML = [1, 2, 3, 4, 5].map((k, i) => { const weg = k <= n; return `<rect x="${8 + i * 52}" y="140" width="44" height="44" rx="6" class="${weg ? "fgp" : "fb"} rand" ${weg ? 'opacity=".4"' : ""}/>${weg ? "" : T(30 + i * 52, 170, k, "gross mitte aufb")}`; }).join("");
              z.innerHTML = n === 0 ? "Stück 5 kommt gleich an. Der Vorrat ist voll." : n < 4 ? `${n === 1 ? "Ein Versuch ging" : `${n} Versuche gingen`} daneben, Stück 5 kommt <b>trotzdem rechtzeitig</b>.` : "Zu viel Pech: Der Vorrat war leer, bevor Stück 5 kam. <b>Der Ton setzt kurz aus.</b>";
            });
            zeile(el, "Oben steht jedes Kästchen für ein Zimmer. Schematisch, echte Vorräte sind größer.");
          },
        },
        {
          h: "Um laute Zimmer macht es einen Bogen",
          t: ["Ein Nachbar ist besonders lästig: das WLAN. Es funkt im selben Bereich und braucht viel Platz. Es besetzt gleich rund zwanzig Zimmer auf einmal und geht dort so schnell nicht weg.",
            "Springt Bluetooth blind weiter, landet es jedes vierte Mal im Lärm. Deshalb führen die Geräte Buch: Wo oft etwas verloren geht, dort ist es laut. Diese Zimmer werden von der Liste gestrichen, und beide springen nur mehr durch die ruhigen."],
          g(el) {
            const s = bild(el, 340, 224, "Haus, in dem das WLAN ein ganzes Stockwerk besetzt", `${haus}<g id="st"></g>`);
            const z = zeile(el), lage = (i) => i >= 4 && i < 8;
            let klug = 0, t0 = 0;
            const ich = (k) => { const p = PLAN[k % 97]; return klug && lage(p) ? [1, 9, 14, 10][p - 4] : p; };
            const wlan = `<rect x="46" y="72" width="248" height="36" class="fc rand"/><path class="lt dick" d="M136 93a11 11 0 0 1 16 0M130 87a19 19 0 0 1 28 0"/><circle cx="144" cy="99" r="3" class="fl"/>${T(168, 95, "WLAN", "fett aufc")}`;
            const mal = (t) => {
              t0 = t; const k = 14 + Math.floor(t * 2.2);
              $(s, "#leute").innerHTML = wlan + (klug ? kreuz(77, 90, 9) + kreuz(263, 90, 9) : "") + paar(ich(k));
              $(s, "#st").innerHTML = streifen(194, Array.from({ length: 12 }, (_, i) => !lage(ich(k - 11 + i))));
            };
            lauf(el, mal);
            wahl(el, ["Blind springen", "Ausweichen"], (i) => { klug = i; mal(t0); z.innerHTML = i ? "Der laute Stock ist gestrichen: <b>Alles kommt an.</b>" : "Jeder Sprung in den lauten Stock kostet <b>ein Stück Musik</b>."; });
            zeile(el, "Unten die letzten zwölf Stücke. Vereinfacht: Gezeichnet sind 16 statt 79 Kanäle.");
          },
        },
      ],
      merk: "Bluetooth hat 79 Kanäle und springt bis zu 1600-mal pro Sekunde weiter. So stoßen zwei Geräte nur selten zusammen. Was dabei verloren geht, wird noch einmal geschickt.",
      frage: { f: "Dein Kopfhörer springt auf einen Kanal, auf dem gerade ein fremdes Handy funkt. Was passiert?", a: ["Du hörst kurz die fremde Musik", "Die Musik steht, bis der Kanal wieder frei ist", "Das Stück kommt gleich noch einmal woanders"], r: 2, w: "Auf dem besetzten Kanal geht nur ein winziges Stück verloren. Die beiden sind sofort woanders, und dort wird es wiederholt. Bis dahin spielt der Vorrat." },
    },
    {
      titel: "Woher weiß dein Kopfhörer, zu wem er gehört?",
      schritte: [
        {
          h: "Auf jedem Stück steht ein Absender",
          t: ["Rund um dich fliegen viele Stücke Musik durch die Luft. Dein Kopfhörer fängt auch fremde auf. Trotzdem spielt er nur deine. Das geht wie bei der Post: Ein Blick auf den Absender genügt.",
            "Jedes Bluetooth-Gerät hat dafür eine eigene Nummer, seine <b>Adresse</b>. Dein Handy schickt vor jedem Stück ein Kennzeichen mit, das aus seiner Adresse gemacht ist. Dein Kopfhörer kennt es. Was ein anderes trägt, lässt er liegen."],
          g(el) {
            const A = [17, 42, 88], y = [36, 98, 160];
            const s = bild(el, 340, 196, "Drei Briefe mit verschiedenen Absendern, rechts der Kopfhörer", `${A.map((a, i) => `<g class="b" aria-label="Brief von ${a}"><rect x="8" y="${y[i] - 26}" width="118" height="52" rx="4" class="fp rand"/><path class="lt" d="M8 ${y[i] - 26}L67 ${y[i] - 2}L126 ${y[i] - 26}"/>${T(67, y[i] + 18, `von ${a}`, "mitte fett hof")}</g>`).join("")}<g id="p"></g>${hoerer(278, 78, 1.25)}<rect x="228" y="134" width="100" height="44" rx="6" class="fd rand"/>${T(278, 152, "Ich gehöre zu", "klein mitte")}${T(278, 170, "42", "mitte fett")}`);
            const z = zeile(el);
            const nimm = (i) => {
              $$(s, ".b").forEach((g, j) => setze(g.children[0], { class: `${i === j ? (j === 1 ? "fa" : "fc") : "fp"} rand` }));
              setze($$(s, ".b")[1].children[2], { class: `mitte fett ${i === 1 ? "aufa" : ""}` }); [0, 2].forEach((j) => setze($$(s, ".b")[j].children[2], { class: `mitte fett ${i === j ? "aufc" : ""}` }));
              $(s, "#p").innerHTML = i === 1 ? `<path class="lb fett" d="M134 98H222M210 87L222 98L210 109"/>` : `<path class="ld fett" d="M134 ${y[i]}H170"/>${kreuz(188, y[i], 9)}`;
              z.innerHTML = i === 1 ? "Absender 42, das ist dein Handy: <b>Wird gespielt.</b>" : `Absender ${A[i]} kennt er nicht: <b>Bleibt liegen.</b>`;
            };
            tippbar(s, ".b", nimm); nimm(0);
            zeile(el, "Tipp auf die Briefe. Echte Adressen sind viel länger, es gibt rund 281 Billionen davon.");
          },
        },
        {
          h: "Beim ersten Mal musst du sie bekannt machen",
          t: ["Woher kennt der Kopfhörer die Adresse deines Handys? Von dir. Frisch aus der Schachtel gehört er zu niemandem. Würde er jeden nehmen, könnte sich in der Straßenbahn irgendwer dazuschalten.",
            "Darum musst du ihm sagen, dass jetzt ein Neuer kommen darf. Meist hältst du dafür eine Taste. Dann verrät er jedem Handy, das gerade sucht, seine Adresse. Deines zeigt ihn an, du tippst ihn an, und beide merken sich den anderen. Das heißt <b>Koppeln</b>."],
          g(el) {
            const s = bild(el, 340, 208, "Links der Kopfhörer mit Taste, rechts das Handy mit einer Liste", `${hoerer(76, 74, 1.5)}<circle id="ta" cx="110" cy="98" r="8" class="fp rand voll"/><path id="ruf" class="lb fett" d="M140 62Q154 86 140 110M156 50Q176 86 156 122"/>
              <rect x="206" y="6" width="116" height="196" rx="14" class="fa rand"/><rect x="215" y="22" width="98" height="158" class="fp rand"/>${T(264, 44, "Bluetooth", "klein mitte fett")}<g id="li"><rect id="lr" x="221" y="58" width="86" height="40" rx="5" class="fb rand"/>${T(264, 83, "Kopfhörer", "klein mitte aufb")}</g><g id="n1"><rect x="26" y="146" width="100" height="42" rx="6" class="fd rand"/>${T(76, 163, "gemerkt:", "klein mitte")}${T(76, 181, "dein Handy", "klein mitte fett")}</g><g id="n2">${T(264, 128, "gemerkt", "klein mitte fett")}${haken(264, 148)}</g>`);
            const z = zeile(el);
            let n = 0;
            const zeig = () => {
              setze($(s, "#ta"), { class: `${n === 1 ? "fc" : "fp"} rand voll` }); setze($(s, "#ruf"), { opacity: n === 1 ? 1 : 0 }); setze($(s, "#li"), { opacity: n ? 1 : 0 });
              ["#n1", "#n2"].forEach((i) => setze($(s, i), { opacity: n === 2 ? 1 : 0 }));
              z.innerHTML = ["Der Kopfhörer ist still, die Liste am Handy ist <b>leer</b>.", "Taste gehalten: Er ruft „Hier bin ich“ und <b>taucht in der Liste auf</b>.", "Gekoppelt. <b>Beide</b> haben sich den anderen gemerkt."][n];
            };
            zeig();
            knopf(el, "Taste halten", (k) => { n = (n + 1) % 3; zeig(); k.textContent = ["Taste halten", "Am Handy antippen", "Noch einmal"][n]; });
          },
        },
        {
          h: "Dazu gehört ein geheimer Schlüssel",
          t: ["Eine Adresse allein ist nicht sicher. Die könnte jemand abhören und sich als dein Handy ausgeben. Ein Absender auf einem Brief ist ja auch schnell gefälscht.",
            "Deshalb machen sich die zwei beim Koppeln eine geheime Zahl aus, den <b>Schlüssel</b>. Ein Rechentrick sorgt dafür, dass die Zahl selbst nie durch die Luft geht. Mit ihr sperrt das Handy jedes Stück Musik zu, wie einen Brief in eine Kassette. Aufsperren kann nur, wer denselben Schlüssel hat."],
          g(el) {
            const note = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" class="fl"/><path class="lt dick" d="M${x + 6} ${y}V${y - 22}"/>`;
            const s = bild(el, 340, 196, "Eine versperrte Kassette fliegt vom Handy zum Empfänger", `${handy(32, 64)}${schluessel(18, 122)}<path class="ld dick" d="M60 64H226"/><path class="lt fett" d="M128 48V36a16 16 0 0 1 32 0V48"/><rect x="112" y="46" width="64" height="44" rx="6" class="fc rand"/><circle cx="144" cy="64" r="6" class="fl"/><path class="lt fett" d="M144 64V78"/><g id="e"></g><rect x="196" y="140" width="134" height="48" rx="6" class="fp rand"/><g id="m"></g>${T(186, 169, "hört", "ende")}`);
            const z = zeile(el);
            wahl(el, ["Dein Kopfhörer", "Fremder"], (i) => {
              $(s, "#e").innerHTML = i ? `<g transform="translate(278 52)"><path class="fd rand" d="M-22 60V22Q-22 0 0 0T22 22V60Z"/><circle cy="-18" r="17" class="fp rand"/></g>` : `${hoerer(276, 46, 1.2)}${schluessel(266, 116)}`;
              $(s, "#m").innerHTML = i ? `<path class="lt dick" d="M204 164${Array.from({ length: 29 }, (_, k) => `L${208 + k * 4} ${164 + (k % 2 ? -1 : 1) * (5 + ((k * 7) % 11))}`).join("")}"/>` : [218, 244, 270, 296].map((x, k) => note(x + 4, 176 - [0, 6, 3, 9][k])).join("");
              z.innerHTML = i ? "Er fängt alles auf, aber ohne Schlüssel bleibt es <b>wirres Rauschen</b>." : "Gleicher Schlüssel auf beiden Seiten: <b>Die Musik ist lesbar</b>.";
            });
          },
        },
        {
          h: "Ab dann erkennen sie sich von selbst",
          t: ["Adresse und Schlüssel bleiben gespeichert, in beiden Geräten. Schaltest du den Kopfhörer morgen ein, meldet er sich bei der gemerkten Adresse. Dein Handy antwortet. Dann stellen sie einander eine Rechenaufgabe, die nur mit dem richtigen Schlüssel aufgeht. Stimmt das Ergebnis, läuft die Musik.",
            "Deshalb musst du nur einmal koppeln. Löschst du den Kopfhörer am Handy aus der Liste, ist dort auch der Schlüssel weg. Dann sind sich die zwei wieder fremd."],
          g(el) {
            const s = bild(el, 340, 184, "Ein Handy stellt sich vor, der Kopfhörer prüft Adresse und Schlüssel", `<g id="h"></g><path class="fp rand" d="M64 12H190V50H84L66 62L70 50H64Z"/>${T(127, 37, "Ich bin 42", "mitte")}<g id="k"></g><g id="v"></g>${hoerer(286, 56, 1.15)}<rect x="234" y="112" width="102" height="62" rx="5" class="fp rand"/>${T(285, 132, "gemerkt: 42", "klein mitte fett")}${schluessel(272, 152)}`);
            const z = zeile(el);
            wahl(el, ["Deines", "Fremdes", "Gelöscht"], (i) => {
              $(s, "#h").innerHTML = i === 1 ? `<g transform="translate(36 96)"><rect x="-22" y="-42" width="44" height="84" rx="8" class="fd rand"/><rect x="-15" y="-33" width="30" height="58" class="fgp rand"/><circle cy="34" r="3.500" class="fl"/></g>` : handy(36, 96, 1.16);
              $(s, "#k").innerHTML = i ? `<circle cx="36" cy="164" r="11" class="ld punktiert"/>${T(54, 169, "kein Schlüssel", "klein")}` : schluessel(24, 160);
              $(s, "#v").innerHTML = i ? `<path class="ld fett" d="M72 98H128M186 98H228"/>${kreuz(157, 98, 11)}` : `<path class="lb fett" d="M72 98H134M176 98H228"/>${haken(155, 98)}`;
              z.innerHTML = ["Adresse stimmt, Schlüssel stimmt: <b>verbunden</b>.", "Die Adresse ist geschwindelt, der Schlüssel fehlt: <b>abgewiesen</b>.", "Dein Handy, aber ohne Schlüssel: Du musst <b>neu koppeln</b>."][i];
            });
          },
        },
        {
          h: "Zusammen springen sie im Takt",
          t: ["Ein Rätsel ist noch offen. In Teil 2 haben die beiden ständig den <b>Kanal</b> gewechselt, wie Leute von Zimmer zu Zimmer. Woher weiß der Kopfhörer, wohin es als Nächstes geht?",
            "Er rechnet es aus. Die Adresse des Handys kennt er. Beim Verbinden gleichen die zwei noch ihre Uhren ab. Aus Adresse und Uhr ergibt sich bei beiden derselbe Sprungplan. Ein anderes Handy hat eine andere Adresse, also einen anderen Plan. So bleibt jedes Paar beisammen."],
          g(el) {
            const s = bild(el, 340, 184, "Haus mit Zimmern, Handy und Kopfhörer springen", haus);
            const z = zeile(el);
            let k = 20, gleich = 1;
            const mal = () => {
              const a = PLAN[k], b = gleich ? a : FREMD[k], eins = a === b;
              $$(s, ".z").forEach((g, j) => setze(g.children[0], { class: `${j === a && eins ? "fgp" : "fp"} rand` }));
              const m = (i) => [zx(i) + ZW / 2, zy(i) + ZH / 2], [ax, ay] = m(a), [bx, by] = m(b);
              $(s, "#leute").innerHTML = `<g class="voll">${handy(ax - (eins ? 12 : 0), ay, 0.4)}${hoerer(bx + (eins ? 11 : 0), by - 1, 0.42)}</g>`;
              z.innerHTML = gleich ? "Gleiche Adresse, gleiche Uhr: <b>immer im selben Zimmer</b>." : eins ? "Zufällig getroffen. Beim nächsten Sprung ist es <b>wieder vorbei</b>." : "Der Kopfhörer hat einen anderen Plan: <b>Sie verfehlen sich</b>.";
            };
            regler(el, { name: "Uhr", min: 0, max: 20, wert: 4, text: (w) => `Sprung ${w + 1}` }, (w) => { k = 20 + w; mal(); });
            wahl(el, ["Gleicher Plan", "Anderer Plan"], (i) => { gleich = !i; mal(); });
            zeile(el, "In echt dauern alle 21 Sprünge zusammen nur gut eine Hundertstelsekunde.");
          },
        },
      ],
      paare: [["Koppeln", "Zwei Geräte machen sich miteinander bekannt"], ["Adresse", "Die eigene Nummer eines Geräts"], ["Schlüssel", "Geheime Zahl, die nur die beiden kennen"], ["Kanal", "Ein Platz zum Funken, wie ein Zimmer im Haus"]],
      merk: "Beim Koppeln merken sich Handy und Kopfhörer die Adresse des anderen und einen geheimen Schlüssel. Daran erkennen sie sich später von selbst. Fremde ohne Schlüssel verstehen nichts.",
      frage: { f: "Du kaufst einen gebrauchten Kopfhörer. Warum verbindet er sich nicht von selbst mit deinem Handy?", a: ["Ihnen fehlt ein gemeinsamer Schlüssel", "Er funkt für immer nur mit dem ersten Handy", "Er muss vorher ins Internet und sich anmelden"], r: 0, w: "Gespeichert sind nur Adresse und Schlüssel vom alten Handy. Koppelst du neu, machen sich dein Handy und der Kopfhörer einen eigenen Schlüssel aus." },
    },
  ],
  quellen: [
    ["Wikipedia: Bluetooth (Kanäle, Sprünge, Adresse, Koppeln, Schlüssel)", "https://en.wikipedia.org/wiki/Bluetooth"],
    ["University of Edinburgh: Lecture Bluetooth (Wackeltempo für 0 und 1, Bestätigung, Sprungplan)", "https://www.inf.ed.ac.uk/teaching/courses/iotssc/slides/Lecture_4-Bluetooth.pdf"],
    ["Bluetooth SIG: Adaptive Frequency Hopping", "https://www.bluetooth.com/blog/how-bluetooth-technology-uses-adaptive-frequency-hopping-to-overcome-packet-interference/"],
    ["Bluetooth SIG: Technology Overview", "https://www.bluetooth.com/learn-about-bluetooth/tech-overview/"],
    ["Fachartikel zum Koppeln: Wie beide denselben Schlüssel errechnen", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6427610"],
    ["Zahl der möglichen Adressen (2 hoch 48), Dauer der Sprünge und Platz fürs WLAN (20 von 79 Megahertz): eigene Rechnung", ""],
  ],
};
