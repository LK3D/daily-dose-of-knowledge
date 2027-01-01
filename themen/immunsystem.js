import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, lauf, ruhig, grenze, T } from "../grafik.js";

const keim = (x, y, r = 11, k = "fb") => `<g transform="translate(${x} ${y})">${Array.from({ length: 8 }, (_, i) => `<path class="lt dick" d="M0 0L${((r + 5) * Math.cos(i * 0.785)).toFixed(1)} ${((r + 5) * Math.sin(i * 0.785)).toFixed(1)}"/>`).join("")}<circle r="${r}" class="${k} rand"/></g>`;

export const karte = { id: "immunsystem", kat: "koerper", titel: "Wie wehrt sich dein Körper?", kurz: "Immunsystem", deckel: `<path class="fa rand" d="M100 14L172 38V94C172 144 140 172 100 190C60 172 28 144 28 94V38Z"/><path class="lp fett" d="M100 34L154 52V94C154 132 130 154 100 168C70 154 46 132 46 94V52Z"/><path class="lp sehrfett" d="M100 142V102L74 68M100 102L126 68"/>${keim(30, 158, 17)}${keim(174, 150, 13)}${keim(176, 26, 9)}` };

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
const FRESS = `<path class="fa rand" d="M-34 -6C-36 -26 -16 -36 2 -32C24 -38 38 -20 34 -2C40 18 24 34 4 30C-16 38 -38 22 -34 -6Z"/><circle cx="-4" cy="2" r="11" class="fp rand"/>`;
// Schloss und Schlüssel haben drei Spalten mit je drei möglichen Tiefen, z. B. [0, 2, 1]
const tief = (h) => 7 + h * 9;
const keimGross = (p) => `<path class="lt fett" d="M-76 40L-94 34M-80 66L-98 72M76 40L94 34M80 66L98 72M-58 6L-72 -8M58 6L72 -8"/><path class="fb rand" d="M-18 0V${tief(p[0])}H-6V${tief(p[1])}H6V${tief(p[2])}H18V0H42C70 2 84 30 82 56C78 100 40 112 0 112S-78 100 -82 56C-84 30 -70 2 -42 0Z"/>`;
const schluessel = (p, k = "fa") => `<path class="${k} rand" d="M-18 -16H18V${tief(p[2])}H6V${tief(p[1])}H-6V${tief(p[0])}H-18Z"/>`;
const bzelle = (x, y, p, g = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${g})"><circle cy="-36" r="24" class="fc rand"/><circle cy="-38" r="9" class="fp rand"/>${schluessel(p)}</g>`;
const passt = (a, b) => a.join() === b.join();
// So weit steht der Schlüssel heraus, wenn er nicht hineinpasst
const absteh = (key, loch) => Math.max(0, ...key.map((h, i) => tief(h) - tief(loch[i])));
const antikoerper = (x, y, w, g = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w}) scale(${g})"><path class="la sehrfett" d="M0 -46V-28L-13 -12M0 -28L13 -12"/>${[-13, 13].map((d) => `<path class="fa rand" d="M${d - 7} -14H${d + 7}V-2H${d + 2}V2H${d - 2}V-4H${d - 7}Z"/>`).join("")}</g>`;
// Gesicht, das gesund oder krank schaut
const gesicht = (x, y, krank, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><circle r="34" class="fc rand"/><circle cx="-12" cy="-7" r="4" class="fl"/><circle cx="12" cy="-7" r="4" class="fl"/>${krank ? `<path class="lt dick" d="M-13 18Q0 6 13 18"/><path class="fp rand" d="M8 12L38 -4A5 5 0 0 1 43 4L13 20Z"/><path class="la fett" d="M16 14L30 7"/>` : `<path class="lt dick" d="M-14 9Q0 24 14 9"/>`}</g>`;
const reihe = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");

export default {
  einstieg: "Du greifst eine Türschnalle an, und schon kleben winzige Lebewesen an deiner Hand. Trotzdem wirst du selten krank. Wer passt da auf dich auf?",
  schaetz: { f: "Wie viel wiegen alle Abwehrzellen eines Erwachsenen zusammen?", min: 0, max: 5, schritt: 0.1, r: 1.2, e: "Kilo", w: "Rund 1,2 Kilo sind es bei einem 73 Kilo schweren Mann. Sie sind über den ganzen Körper verteilt. Was sie tun, erfährst du jetzt." },
  teile: [
    {
      titel: "Wie kommen Keime überhaupt herein, und wer hält sie auf?",
      schritte: [
        {
          h: "Winzige Mitbewohner sind überall",
          t: ["Auf jeder Türschnalle sitzen <b>Bakterien</b>. Das sind winzige Lebewesen, mit freiem Auge unsichtbar. Dazu kommen <b>Viren</b>. Die sind noch viel kleiner und können sich nur im Inneren von fremden Zellen vermehren. Zellen sind die kleinen Bausteine, aus denen auch du bestehst.",
            "Die meisten tun dir nichts. Einige machen aber krank, wenn sie in deinen Körper gelangen. Diese Krankmacher nennen wir hier <b>Keime</b>."],
          g(el) {
            const D = [`<path class="fd rand" d="M14 -10H70V204H14Z"/><rect x="30" y="58" width="26" height="92" rx="8" class="fp rand"/><path class="fd rand" d="M34 82H112Q124 82 124 93T112 104H34Z"/><circle cx="43" cy="130" r="5" class="fl"/>`,
              `<rect x="28" y="14" width="88" height="168" rx="13" class="fl"/><rect x="35" y="28" width="74" height="134" rx="4" class="fp rand"/>${reihe(9, (i) => `<rect x="${42 + (i % 3) * 21}" y="${40 + Math.floor(i / 3) * 24}" width="16" height="16" rx="4" class="fd rand"/>`)}<circle cx="72" cy="172" r="4" class="fp"/>`,
              `<path class="fp rand" d="M12 44H98V150Q98 172 76 172H34Q12 172 12 150Z"/><path class="lt" style="stroke-width:11" d="M100 70Q134 68 134 100T100 130"/><path style="stroke:var(--p);stroke-width:7;fill:none" d="M98 70Q134 68 134 100T98 130"/><ellipse cx="55" cy="44" rx="43" ry="11" class="fd rand"/>`];
            const K = [[[200, 62, 0], [262, 52, 1], [292, 104, 0], [224, 112, 0], [190, 132, 1], [262, 150, 0]], [[206, 54, 1], [268, 66, 0], [236, 100, 0], [292, 120, 0], [196, 122, 0], [244, 156, 1]], [[214, 66, 0], [278, 58, 0], [246, 108, 1], [198, 112, 0], [288, 134, 0], [228, 152, 0]]], L = [[96, 93], [80, 92], [84, 50]];
            const s = bild(el, 340, 196, "Ein Gegenstand aus dem Alltag, daneben stark vergrößert, was darauf sitzt", `<g class="zu"></g><g id="d"></g><path id="l" class="lt"/><circle id="p" r="14" class="lt dick"/><circle cx="242" cy="100" r="88" class="fp rand"/><g id="k"></g>`);
            const z = zeile(el);
            let n = 0;
            const mal = (t) => { $(s, "#k").innerHTML = K[n].map(([x, y, krank], i) => { const X = x + 5 * Math.sin(t * 1.1 + i * 2), Y = y + 5 * Math.cos(t * 0.9 + i); return krank ? keim(X.toFixed(1), Y.toFixed(1), 13) : `<rect x="-19" y="-9" width="38" height="18" rx="9" transform="translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${i * 50 + 12 * Math.sin(t + i)})" class="fd rand"/>`; }).join(""); };
            lauf(el, mal);
            wahl(el, ["Tür", "Handy", "Häferl"], (i) => { n = i; const [x, y] = L[i]; $(s, "#d").innerHTML = D[i]; setze($(s, "#p"), { cx: x, cy: y }); setze($(s, "#l"), { d: `M${x + 8} ${y - 12}L214 17M${x + 8} ${y + 12}L214 183` }); mal(0); const m = K[i].filter((k) => k[2]).length; z.innerHTML = `Die meisten hier sind <b>harmlos</b>. Nur ${m === 1 ? "der eine" : "die zwei"} mit Stacheln ${m === 1 ? "kann" : "können"} krank machen.`; });
            zeile(el, "Erfundenes Beispiel. In echt sieht man es ihnen nicht so leicht an.");
          },
        },
        {
          h: "Die Haut ist deine Hausmauer",
          t: ["Denk dir deinen Körper als Haus. Die Haut ist die Mauer rundherum. Ganz außen liegen viele Schichten flacher, toter Zellen dicht aufeinander, fast wie Ziegel. Daran kommen Keime nicht vorbei.",
            "Hinein schaffen sie es erst, wenn die Mauer ein Loch hat. Ein Schnitt oder ein Kratzer genügt, und der Weg ist frei. Darum bildet sich dort schnell eine Kruste. Sie ist der Notverschluss."],
          g(el) {
            const s = bild(el, 340, 204, "Haut im Querschnitt wie eine Ziegelmauer, Keime versuchen durch einen Schnitt zu kommen", `<g class="zu"></g><rect x="0" y="150" width="340" height="60" class="fd"/><g id="w"></g>${T(8, 196, "innen", "fett")}${T(8, 18, "außen", "fett")}<g id="k"></g>`);
            const z = zeile(el);
            let tiefe = 1;
            const halb = (r) => (r < tiefe ? 13 + (tiefe - r) * 4 : 0);
            const X = [52, 112, 170, 232, 296];
            const mal = (t) => {
              $(s, "#k").innerHTML = X.map((x, i) => {
                const q = (t * 0.3 + i * 0.37 + 0.35) % 1, mitte = i === 2, boden = mitte ? (tiefe >= 4 ? 226 : 62 + tiefe * 22) : 62;
                const weg = mitte && tiefe >= 4, y = weg ? -14 + q * 240 : 20 + (boden - 20) * (1 - Math.abs(2 * q - 1));
                return keim(x + (weg ? 0 : 6 * Math.sin(t + i)), y.toFixed(1), 9);
              }).join("");
            };
            lauf(el, mal);
            regler(el, { name: "Schnitt", min: 0, max: 4, wert: 1, text: (w) => ["keiner", "Kratzer", "flach", "tiefer", "ganz durch"][w] }, (w) => {
              tiefe = w;
              $(s, "#w").innerHTML = reihe(4, (r) => reihe(9, (c) => { let a = c * 46 - 32 + (r % 2) * 23, b = a + 44; const h = halb(r), y = 76 + r * 20; if (h && a < 170 + h && b > 170 - h) { const teile = [[a, 170 - h], [170 + h, b]].filter(([p, q]) => q - p > 3); return teile.map(([p, q]) => `<rect x="${p}" y="${y}" width="${q - p}" height="18" rx="3" class="fc rand"/>`).join(""); } return `<rect x="${a}" y="${y}" width="44" height="18" rx="3" class="fc rand"/>`; }));
              mal(0);
              z.innerHTML = w === 0 ? "Die Mauer ist dicht. <b>Alle Keime prallen ab.</b>" : w < 4 ? "Ein paar Ziegel fehlen, aber <b>sie hält noch</b>." : "Die Mauer hat ein Loch. <b>Jetzt kommen Keime hinein.</b>";
            });
            zeile(el, "Vereinfacht. Keime und Zellen sind nicht im richtigen Größenverhältnis.");
          },
        },
        {
          h: "Bei jeder Tür wartet eine Falle",
          t: ["Ein Haus braucht Türen. Du musst atmen, essen und schauen, also gibt es Öffnungen ohne Haut davor. Genau dort versuchen es viele Keime.",
            "Deshalb ist jede Öffnung gesichert. In der Nase bleiben sie im Schleim kleben, und feine Härchen schieben ihn fort. Aus den Augen werden sie von Tränen gespült. Und was du schluckst, landet in der Magensäure. Die überleben die meisten nicht."],
          g(el) {
            const o = [["Augen", "Tränen <b>spülen die Keime weg</b>."], ["Nase", "Die Keime <b>bleiben im Schleim kleben</b>."], ["Magen", "Die Säure <b>tötet die meisten Keime ab</b>."]];
            const weg = [[[258, 24], [194, 56], [206, 110]], [[262, 82], [178, 75], [222, 112]], [[258, 106], [176, 88], [170, 150], [186, 182]]], stopp = [0.55, 0.55, 0.78]; let wo = 0;
            const s = bild(el, 340, 224, "Oberkörper, Keime versuchen durch Auge, Nase oder Mund hineinzukommen", `<g class="zu"></g><circle cx="129" cy="62" r="8" class="fd rand"/><circle cx="211" cy="62" r="8" class="fd rand"/><path class="fd rand" d="M154 90V122H186V90Z"/><path class="fd rand" d="M92 244V164C92 128 122 114 170 114S248 128 248 164V244Z"/><circle cx="170" cy="58" r="41" class="fd rand"/><path class="fl" d="M129 54C124 18 148 6 172 8C200 6 216 26 211 54C204 42 198 34 186 32C166 40 144 32 137 40Z"/>
              <ellipse cx="153" cy="58" rx="9" ry="6" class="fp rand"/><ellipse cx="187" cy="58" rx="9" ry="6" class="fp rand"/><circle cx="153" cy="58" r="3.500" class="fl"/><circle cx="187" cy="58" r="3.500" class="fl"/><path class="lt dick" d="M170 62L165 76H174M156 87Q170 94 184 87"/><path class="ld sehrfett" d="M170 100V152"/><path class="fp rand" d="M164 150H177C198 148 212 166 204 186C198 202 176 202 166 194C176 184 174 168 164 150Z"/><path class="lt" d="M118 244V190M222 244V190"/><g id="x"></g><g id="k"></g>`);
            const z = zeile(el);
            const ort = (q) => { const w = weg[wo], n = w.length - 1, st = stopp[wo], k = q < st ? (q / st) * (n - 1) : n - 1 + (q - st) / (1 - st), i = Math.min(n - 1, Math.floor(k)); return [0, 1].map((a) => w[i][a] + (w[i + 1][a] - w[i][a]) * (k - i)); };
            const mal = (t) => {
              $(s, "#x").innerHTML = [[153, 187].map((x, k) => { const q = (t * 0.6 + k * 0.4) % 1; return `<path class="fc rand" transform="translate(${x + 3} ${70 + q * 26}) scale(.55)" d="M0 -14C10 -2 10 10 0 10S-10 -2 0 -14Z"/>`; }).join(""), `<path class="fc rand" d="M163 72C160 80 168 82 170 79C174 84 182 78 176 71Z"/>`, `<path class="fc rand" d="M172 172H206C208 190 198 198 184 198C176 198 170 196 166 194C171 188 173 180 172 172Z"/>${reihe(4, (k) => { const q = (t * 0.7 + k * 0.27) % 1; return `<circle cx="${180 + ((k * 7) % 17)}" cy="${192 - q * 24}" r="3.500" class="fc rand voll"/>`; })}`][wo];
              $(s, "#k").innerHTML = [0, 1, 2].map((k) => { const q = (t * 0.22 + k / 3 + 0.12) % 1, [x, y] = ort(q), aus = q > stopp[wo], g = aus ? 1 - (q - stopp[wo]) / (1 - stopp[wo]) : 1; return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.4 + 0.4 * g).toFixed(2)}) rotate(${(t * 60).toFixed(0)})">${keim(0, 0, 11, aus ? "fd" : "fb")}</g>`; }).join("");
            };
            lauf(el, mal);
            wahl(el, o.map((v) => v[0]), (i) => { wo = i; mal(0); z.innerHTML = o[i][1]; });
          },
        },
        {
          h: "Drinnen warten die Fresszellen",
          t: ["Manchmal kommt ein Keim trotzdem durch. Dann trifft er auf die Wächter im Haus, die <b>Fresszellen</b>. Das sind Zellen deines Körpers, die herumkriechen, Eindringlinge umschließen und verdauen.",
            "Sie müssen den Keim dafür nicht kennen. Viele Keime tragen außen Stoffe, die es in deinem Körper gar nicht gibt. Das reicht schon als Verdacht. Darum sind Fresszellen sofort zur Stelle, auch beim allerersten Mal. Hilf ihnen und tipp auf die Keime."],
          g(el) {
            const p = [[52, 42], [276, 38], [296, 134], [70, 152], [186, 160]], da = new Set(p.keys()); let zx = 168, zy = 92, ziel = null, wer = -1;
            const s = bild(el, 340, 196, "Eine Fresszelle und fünf Keime zum Antippen", `<rect width="340" height="196" rx="8" class="fd"/>${p.map(([x, y]) => `<g class="k"><circle cx="${x}" cy="${y}" r="26" fill="transparent"/>${keim(x, y, 13)}</g>`).join("")}<g id="z">${FRESS}</g>`);
            const z = zeile(el), stand = () => { z.innerHTML = da.size ? `Noch <b>${da.size}</b> ${da.size === 1 ? "Keim" : "Keime"} übrig.` : "<b>Alles sauber.</b> Meistens reicht das schon."; };
            const friss = (i) => { da.delete(i); setze($$(s, ".k")[i], { opacity: 0, "pointer-events": "none" }); stand(); };
            tippbar(s, ".k", (i) => { if (!da.has(i)) return; ziel = p[i]; if (wer >= 0 && da.has(wer)) friss(wer); wer = i; if (ruhig()) { [zx, zy] = ziel; setze($(s, "#z"), { transform: `translate(${zx} ${zy})` }); friss(i); } });
            lauf(el, () => { if (ziel) { zx += (ziel[0] - zx) * 0.14; zy += (ziel[1] - zy) * 0.14; if (Math.hypot(ziel[0] - zx, ziel[1] - zy) < 8 && da.has(wer)) friss(wer); } setze($(s, "#z"), { transform: `translate(${zx.toFixed(1)} ${zy.toFixed(1)})` }); });
            stand();
          },
        },
        {
          h: "Rot, warm und dick heißt: Hilfe kommt",
          t: ["Sind es zu viele Keime, rufen die Fresszellen Verstärkung. Sie geben Stoffe ab, und davon werden die kleinen Adern in der Nähe weiter. Jetzt fließt mehr Blut hin. Darum wird die Stelle rot und warm.",
            "Außerdem werden die Adern durchlässig. Neue Fresszellen zwängen sich hinaus, und Flüssigkeit kommt mit. Darum wird es dick. Das alles heißt <b>Entzündung</b>. Gemacht hat sie nicht der Keim, sondern deine eigene Abwehr."],
          g(el) {
            const s = bild(el, 340, 214, "Haut mit einem Splitter, darunter eine Ader, aus der Fresszellen kommen", `<g class="zu"></g><path id="h" class="fc rand"/><path id="i" class="fd"/><path id="r" class="fa"/><path class="fl" d="M164 18L176 14L180 92L172 102Z"/><g id="k"></g><path id="a" class="fp rand"/><g id="b"></g><g id="f"></g>${T(8, 208, "Ader", "klein fett")}`);
            const z = zeile(el);
            let q = 0;
            const mal = (t) => { const r = 11 + 12 * q, n = 9; $(s, "#b").innerHTML = reihe(n, (i) => { const x = ((i * 42 + t * (24 + 40 * q)) % 378) - 20; return `<ellipse cx="${x.toFixed(1)}" cy="${(168 + (i % 2 ? 1 : -1) * (r - 10) * 0.75).toFixed(1)}" rx="10" ry="6" class="fa rand voll"/>`; }); };
            lauf(el, mal);
            regler(el, { name: "Verstärkung", min: 0, max: 100, schritt: 5, wert: 0, text: (w) => (w === 0 ? "noch keine" : w < 50 ? "wird gerufen" : w < 90 ? "kommt an" : "ist da") }, (w) => {
              q = w / 100; const o = 52 - 30 * q, r = 11 + 12 * q;
              setze($(s, "#h"), { d: `M-4 52H70C110 52 120 ${o} 170 ${o}S230 52 270 52H344V70H270C230 70 220 ${o + 18} 170 ${o + 18}S110 70 70 70H-4Z` });
              setze($(s, "#i"), { d: `M-4 70H70C110 70 120 ${o + 18} 170 ${o + 18}S230 70 270 70H344V220H-4Z` });
              setze($(s, "#r"), { d: `M90 66C120 60 130 ${o + 20} 170 ${o + 20}S220 60 250 66C250 110 210 134 170 134S90 110 90 66Z`, opacity: (0.4 * q).toFixed(2) });
              setze($(s, "#a"), { d: `M-6 ${168 - r}H346V${168 + r}H-6Z` });
              const frei = Math.max(0, 4 - Math.floor(q * 4.5));
              $(s, "#k").innerHTML = [[146, 92], [200, 88], [188, 116], [156, 120]].slice(0, frei).map(([x, y]) => keim(x, y, 7)).join("");
              $(s, "#f").innerHTML = [[112, 104], [226, 104], [170, 118]].map(([x, y], i) => { const e = grenze(q * 2.2 - 0.4 - i * 0.35, 0, 1); return e <= 0 ? "" : `<g transform="translate(${x} ${(168 + (y - 168) * e).toFixed(1)}) scale(.56)">${FRESS}</g>`; }).join("");
              mal(0);
              z.innerHTML = w === 0 ? "Ein Splitter hat <b>Keime mitgebracht</b>. Die Ader ist noch eng." : w < 50 ? "Die Ader wird weiter, mehr Blut kommt: <b>rot und warm</b>." : w < 90 ? "Fresszellen und Flüssigkeit treten aus: Es wird <b>dick</b>." : "Die Verstärkung ist da und <b>räumt auf</b>.";
            });
            zeile(el, "Schematisch gezeichnet.");
          },
        },
      ],
      merk: "Die Haut hält dicht, bei den Öffnungen warten Fallen, und drinnen verdauen Fresszellen, was durchkommt. Rot, warm und dick heißt: Die Abwehr arbeitet.",
      frage: { f: "Eine Gelse hat dich gestochen, und die Stelle wird warm. Woher kommt die Wärme?", a: ["Die Keime heizen die Stelle auf", "Es fließt mehr warmes Blut hin", "Durch die Öffnung entweicht Körperwärme"], r: 1, w: "Auch hier schlägt die Abwehr Alarm, und die Adern werden weiter. Mehr Blut heißt: rot und warm. Mit Keimen muss das gar nichts zu tun haben." },
    },
    {
      titel: "Wie erkennt dein Körper einen Keim, den er nie gesehen hat?",
      schritte: [
        {
          h: "Die Abwehr sieht nichts, sie tastet",
          t: ["Aus Teil 1 kennst du die Fresszellen. Die verschlingen alles, was verdächtig wirkt. Manche Keime entwischen ihnen aber. Dann braucht es jemanden, der genau diesen einen Keim erkennt.",
            "Nur woran? Zellen haben keine Augen. Sie können nur ertasten, welche Form ein Keim außen hat. Jede Art hat ihre eigene Form, mit Höckern und Kerben, wie das Schloss in einer Tür. Wer den passenden Schlüssel hat, erkennt den Keim."],
          g(el) {
            const K = [[2, 0, 1], [0, 1, 2]], g = 1.75;
            const s = bild(el, 340, 200, "Ein Fühler fährt über die Oberfläche eines Keims und zeichnet die Form auf", `<g class="zu"></g>${T(8, 16, "ertastete Form", "klein fett")}<path id="s" class="la fett"/><g id="k" transform="translate(170 98) scale(${g})"></g><path id="f" class="lt dick"/><circle id="p" r="6" class="fa rand voll"/>`);
            const z = zeile(el);
            let n = 0, w = 45;
            const t0 = (x) => { const u = (x - 170) / g; return u <= -18 || u >= 18 ? 0 : tief(K[n][u < -6 ? 0 : u < 6 ? 1 : 2]) * g; };
            const mal = () => {
              const A = 106, B = 234, x = A + ((B - A) * w) / 100; let d = `M${A} 30`, alt = 0;
              for (let q = A; q <= x; q += 1) { const h = t0(q); if (h !== alt) d += `H${q}V${(30 + h * 0.85).toFixed(1)}`; alt = h; }
              $(s, "#k").innerHTML = keimGross(K[n]); setze($(s, "#s"), { d: `${d}H${x}` }); const y = 98 + t0(x) - 5; setze($(s, "#p"), { cx: x, cy: y }); setze($(s, "#f"), { d: `M${x} ${30 + t0(x) * 0.85}V${y}` });
              z.innerHTML = w < 100 ? "Zieh den Fühler ganz nach rechts über den Keim." : n ? "Keim 2 hat <b>eine andere Form</b> als Keim 1." : "Fertig. <b>Diese Form hat nur dieser Keim.</b>";
            };
            wahl(el, ["Keim 1", "Keim 2"], (i) => { n = i; mal(); });
            regler(el, { name: "Abtasten", min: 0, max: 100, wert: 45, text: () => "" }, (v) => { w = v; mal(); });
            zeile(el, "Schematisch. Schloss und Schlüssel sind ein Vergleich für Formen, die ineinanderpassen.");
          },
        },
        {
          h: "Millionen Schlüssel auf Verdacht",
          t: ["Dein Körper weiß nicht, welche Keime noch kommen. Also macht er etwas Verblüffendes: Er stellt Schlüssel her, die nach dem <b>Zufall</b> geformt sind. Millionen davon, und zwar im Voraus.",
            "Das erledigen die <b>B-Zellen</b>. Jede trägt außen nur eine einzige Schlüsselform, und jede bekommt eine zufällige. Passt eine davon auf deinen eigenen Körper, wird sie in der Regel aussortiert. Alle anderen warten auf ihren Einsatz."],
          g(el) {
            const s = bild(el, 340, 216, "Zehn B-Zellen mit zufällig geformten Schlüsseln", `<g id="g"></g>`), z = zeile(el), wurf = () => [0, 0, 0].map(() => Math.floor(Math.random() * 3)); let runde = 0;
            const neu = () => { runde++; const alle = Array.from({ length: 10 }, wurf); $(s, "#g").innerHTML = alle.map((p, i) => bzelle(36 + (i % 5) * 67, 72 + Math.floor(i / 5) * 108, p)).join(""); const v = new Set(alle.map((p) => p.join())).size; z.innerHTML = `Zehn Zellen, <b>${v} verschiedene Schlüssel</b>. ${runde > 1 ? "Kein Plan dahinter, nur Zufall." : "Würfle noch einmal."}`; };
            knopf(el, "Neue B-Zellen auswürfeln", neu); neu();
            zeile(el, "Rund ist die Zelle, unten hängt ihr Schlüssel. Hier gibt es nur 27 Formen, in echt fast unbegrenzt viele.");
          },
        },
        {
          h: "Einer davon passt zufällig",
          t: ["Jetzt kommt ein Keim, den dein Körper noch nie getroffen hat. Er treibt an unzähligen B-Zellen vorbei. Fast keine passt, also passiert auch nichts.",
            "Irgendwann stößt er auf eine, deren Schlüssel genau in sein Schloss passt. Erst jetzt ist er erkannt. Der Keim hat den Schlüssel also nicht geformt. Der war schon vorher da, weil es so viele verschiedene gibt. Welche B-Zelle passt zu diesem hier?"],
          g(el) {
            const R = [{ k: [1, 0, 2], b: [[0, 2, 1], [1, 2, 0], [2, 0, 1], [1, 0, 2], [2, 1, 0]] }, { k: [2, 0, 0], b: [[0, 0, 2], [2, 0, 0], [0, 2, 0], [2, 2, 0], [1, 0, 2]] }, { k: [0, 2, 0], b: [[2, 0, 2], [0, 1, 2], [2, 0, 0], [1, 2, 1], [0, 2, 0]] }]; let n = 0, w = 0;
            const s = bild(el, 340, 254, "Fünf B-Zellen mit verschiedenen Schlüsseln, darunter ein Keim mit einem Schloss", `<g class="zu"></g>${reihe(5, (i) => `<g class="b"><rect x="${4 + i * 67}" y="0" width="64" height="94" fill="none" pointer-events="all"/><circle cx="${36 + i * 67}" cy="34" r="22" class="leer"/><g></g></g>`)}<g id="k" transform="translate(170 192)"></g><g id="a"></g>`);
            const z = zeile(el);
            const mal = () => {
              const { k, b } = R[n]; $(s, "#k").innerHTML = keimGross(k);
              $$(s, ".b").forEach((g, i) => { g.children[2].innerHTML = i === w ? "" : bzelle(36 + i * 67, 66, b[i], 0.94); setze(g, { "aria-label": `B-Zelle ${i + 1}` }); });
              const ok = passt(b[w], k), h = absteh(b[w], k); $(s, "#a").innerHTML = bzelle(170, 192 - h, b[w]);
              z.innerHTML = ok ? "<b>Passt genau.</b> Der Keim ist erkannt." : h ? "Der Schlüssel <b>steckt fest</b>. Tipp auf eine andere." : "Der Schlüssel <b>wackelt</b>, er füllt das Schloss nicht aus. Tipp auf eine andere.";
            };
            tippbar(s, ".b", (i) => { w = i; mal(); });
            knopf(el, "Anderer Keim", () => { n = (n + 1) % 3; w = 0; mal(); }); mal();
          },
        },
        {
          h: "Die passende Zelle vervielfacht sich",
          t: ["Eine einzige B-Zelle richtet gegen Scharen von Keimen wenig aus. Doch das Einrasten ist ihr Startsignal: Sie teilt sich. Aus einer werden zwei, aus zwei vier, aus vier acht. Alle tragen denselben Schlüssel.",
            "Das dauert einige Tage. In dieser Zeit vermehren sich auch die Keime. Deshalb fühlst du dich bei einer neuen Krankheit zuerst einmal elend. Erkannt ist der Keim da oft schon, nur die Truppe ist noch zu klein."],
          g(el) {
            const s = bild(el, 340, 224, "Aus einer B-Zelle werden immer mehr mit demselben Schlüssel", `<g id="g"></g>`), z = zeile(el), sp = [1, 2, 4, 4, 8, 8], gr = [1.7, 1.6, 1.25, 1.2, 0.72, 0.61];
            regler(el, { name: "Teilungen", min: 0, max: 5, wert: 1, text: (w) => w }, (w) => {
              const n = 2 ** w, c = sp[w], r = n / c, g = gr[w], H = 82 * g, b = Math.min(150, 330 / c);
              $(s, "#g").innerHTML = reihe(n, (i) => bzelle(170 + ((i % c) - (c - 1) / 2) * b, 112 + (Math.floor(i / c) - (r - 1) / 2) * Math.max(H, r > 2 ? 54 : 0) + 20 * g, [1, 0, 2], g));
              z.innerHTML = w === 0 ? "Am Anfang passt nur <b>eine einzige</b>." : `<b>${n} Zellen</b>, alle mit demselben Schlüssel.${w === 5 ? " Nach zehn Teilungen wären es schon 1.024." : ""}`;
            });
            zeile(el, "Vereinfacht. In echt laufen nicht alle Teilungen im Gleichschritt.");
          },
        },
        {
          h: "Lose Schlüssel bleiben am Keim kleben",
          t: ["Jetzt geben die vielen Zellen ihre Schlüssel massenhaft ins Blut ab. So ein loser Schlüssel heißt <b>Antikörper</b>. Er schwimmt herum, bis er auf das passende Schloss trifft, und bleibt daran kleben.",
            "Das hat zwei Folgen. Der Keim ist rundherum verklebt und kommt schwerer in deine Zellen hinein. Und er ist markiert: Für die Fresszellen sind die Antikörper wie Griffe zum Festhalten. Jetzt entwischt er ihnen nicht mehr."],
          g(el) {
            const s = bild(el, 340, 216, "Antikörper heften sich an einen Keim, dann kommt eine Fresszelle", `<g class="zu"></g><g id="f"></g><g id="k">${keim(206, 108, 32)}</g><g id="a"></g>`), z = zeile(el), W = [0, 180, 60, 240, 120, 300];
            regler(el, { name: "Antikörper", min: 0, max: 6, wert: 2, text: (w) => w }, (w) => {
              $(s, "#a").innerHTML = W.slice(0, w).map((g) => antikoerper(206 + 41 * Math.sin((g * Math.PI) / 180), 108 - 41 * Math.cos((g * Math.PI) / 180), g, 0.8)).join("");
              const q = grenze((w - 3) / 3, 0, 1), x = 46 + 160 * q; $(s, "#f").innerHTML = `<g transform="translate(${x} 108) scale(${(1.15 + 1.95 * q).toFixed(2)})"><path class="fa rand" d="M-34 -6C-36 -26 -16 -36 2 -32C24 -38 38 -20 34 -2C40 18 24 34 4 30C-16 38 -38 22 -34 -6Z"/><circle cx="${-4 - 25 * q}" cy="2" r="${11 - 6 * q}" class="fp rand"/></g>${q === 1 ? `<circle cx="206" cy="108" r="82" class="fd rand"/>` : ""}`;
              z.innerHTML = w === 0 ? "Ohne Antikörper <b>findet die Fresszelle hier kaum Halt</b>." : w < 4 ? "Die ersten Antikörper <b>kleben</b> am Keim." : w < 6 ? "Der Keim ist markiert. <b>Die Fresszelle kommt.</b>" : "Die Fresszelle hat ihn <b>umschlossen und verdaut ihn</b>.";
            });
            zeile(el, "Vereinfacht. Andere Abwehrzellen helfen mit, manche zerstören auch befallene Körperzellen.");
          },
        },
      ],
      merk: "Dein Körper hat Millionen B-Zellen mit zufälligen Schlüsseln. Passt einer zum Keim, wird er massenhaft nachgemacht. Als Antikörper klebt er am Keim und verrät ihn.",
      frage: { f: "Irgendwo entsteht gerade ein ganz neues Virus. Hast du schon eine B-Zelle, die dazu passt?", a: ["Wahrscheinlich ja, aus reinem Zufall", "Nein, sie wird erst nach dem Virus geformt", "Nur, wenn deine Eltern das Virus hatten"], r: 0, w: "Die Schlüssel entstehen im Voraus und ohne Plan. Weil es so viele verschiedene gibt, passt meist einer auch auf etwas völlig Neues." },
    },
    {
      titel: "Warum bekommst du manche Krankheiten nur einmal?",
      schritte: [
        {
          h: "Nach dem Sieg bleiben einige übrig",
          t: ["Aus Teil 2 weißt du: Jeder Keim hat eine eigene Form, wie ein Schloss. Ist er neu, muss sich erst die eine Abwehrzelle finden, die den passenden Schlüssel trägt, eine <b>B-Zelle</b>. Dann muss sie sich vermehren. Das dauert Tage, und so lange bist du krank.",
            "Ist der Keim besiegt, hat die große Truppe nichts mehr zu tun. Die meisten dieser Zellen sterben. Einige bleiben, manche jahrzehntelang. Sie heißen <b>Gedächtniszellen</b> und haben den richtigen Schlüssel schon."],
          g(el) {
            const st = [["Ansteckung", 1, 2, "Erst <b>eine einzige</b> Zelle hat den passenden Schlüssel."], ["einige Tage", 6, 7, "Die Truppe wächst, aber <b>du bist krank</b>."], ["etwas später", 14, 1, "Jetzt ist die Truppe groß. <b>Die Keime verlieren.</b>"], ["Monate später", 4, 0, "Die meisten sind gestorben. Übrig bleiben <b>Gedächtniszellen</b>."], ["Jahre später", 4, 0, "Die <b>Gedächtniszellen</b> sind noch immer da."]];
            const s = bild(el, 340, 218, "Zahl der passenden Abwehrzellen und der Keime im Lauf der Zeit", `<g id="z"></g><g id="k"></g><g id="g"></g>`), z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 4, wert: 0, text: (i) => st[i][0] }, (i) => {
              const [, n, k, text] = st[i];
              $(s, "#z").innerHTML = reihe(i > 2 ? 14 : n, (j) => { const x = 28 + (j % 7) * 47, y = 50 + Math.floor(j / 7) * 72; return j < n ? bzelle(x, y, [1, 0, 2], 0.84) : `<circle cx="${x}" cy="${y - 30}" r="18" class="leer" opacity=".45"/>`; });
              $(s, "#k").innerHTML = reihe(k, (j) => keim(96 + j * 36, 186, 10)); $(s, "#g").innerHTML = gesicht(36, 184, i === 1, 0.82); z.innerHTML = text;
            });
            zeile(el, "Schematisch. Gestrichelt heißt: Diese Zelle ist gestorben.");
          },
        },
        {
          h: "Beim zweiten Mal geht es schnell",
          t: ["Kommt derselbe Keim noch einmal, fällt das lange Suchen weg. Die Gedächtniszellen erkennen ihn sofort und vermehren sich rasch. Schon bald schwimmen massenhaft lose Schlüssel im Blut, die am Keim kleben bleiben. Das sind die <b>Antikörper</b>.",
            "Du bist also nicht unverwundbar. Der Keim kommt genauso herein wie beim ersten Mal. Er verliert nur so schnell, dass du davon oft gar nichts merkst."],
          g(el) {
            const K = [[1, 2, 3, 5, 7, 8, 8, 6, 4, 2, 0], [1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0]], A = [[0, 0, 0, 0, 1, 2, 4, 6, 7, 8, 8], [1, 4, 7, 8, 8, 8, 8, 8, 8, 8, 8]]; let art = 0, tag = 2;
            const s = bild(el, 340, 196, "Gesicht, darunter Keime und Antikörper am gewählten Tag", `<g id="g"></g><text id="t" x="100" y="52" class="mittel fett"></text>${T(6, 118, "Keime", "klein fett")}${T(6, 168, "Antikörper", "klein fett")}<path class="ld" d="M6 138H334"/><g id="k"></g><g id="a"></g>`), z = zeile(el);
            const mal = () => {
              const k = K[art][tag], a = A[art][tag], krank = k > 3;
              $(s, "#g").innerHTML = gesicht(44, 46, krank); $(s, "#t").textContent = krank ? "krank" : "nichts zu merken";
              $(s, "#k").innerHTML = reihe(k, (i) => keim(106 + i * 31, 114, 8)); $(s, "#a").innerHTML = reihe(a, (i) => antikoerper(106 + i * 31, 184, 0, 0.7));
              z.innerHTML = art ? (k ? "Das Gedächtnis reagiert <b>sofort</b>, die Keime kommen nicht weit." : "<b>Schon vorbei</b>, bevor es richtig angefangen hat.") : k === 0 ? "Geschafft, aber es hat <b>lang gedauert</b>." : a === 0 ? "Noch <b>keine Antikörper</b>. Die Keime vermehren sich." : tag < 7 ? "Die ersten Antikörper kommen, aber <b>die Keime sind in der Überzahl</b>." : "Jetzt <b>gewinnen die Antikörper</b>.";
            };
            wahl(el, ["Erstes Mal", "Zweites Mal"], (i) => { art = i; mal(); });
            regler(el, { name: "Tage danach", min: 0, max: 10, wert: 2, text: (w) => w }, (w) => { tag = w; mal(); });
            zeile(el, "Schematisch. Wie viele Tage es wirklich dauert, hängt von der Krankheit ab.");
          },
        },
        {
          h: "Warum der Schnupfen trotzdem wiederkommt",
          t: ["Wer Masern hatte, bekommt sie in der Regel nie wieder. Das Schloss dieses Virus bleibt so gut wie gleich, der alte Schlüssel passt also weiterhin.",
            "Beim Schnupfen ist es anders. Dahinter stecken mehr als 200 verschiedene Viren, jedes mit eigenem Schloss. Gegen eines hilft dir dein Gedächtnis, aber das nächste ist wieder ein neues. Dein Gedächtnis ist also nicht schlecht. Es steht nur jedes Mal jemand anderer vor der Tür."],
          g(el) {
            const V = [[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0], [0, 0, 2], [2, 0, 1]]; let art = 0, n = 1;
            const s = bild(el, 340, 226, "Eine Gedächtniszelle probiert ihren Schlüssel am neuen Keim aus", `<g class="zu"></g><g id="k" transform="translate(170 130)"></g><g id="b"></g>${T(8, 20, "Gedächtnis", "klein fett")}${T(8, 216, "Keim", "klein fett")}<text id="t" x="332" y="20" class="klein ende fett"></text>`), z = zeile(el);
            const mal = () => {
              const neu = art ? V[n % 6] : V[0], alt = art ? V[(n - 1) % 6] : V[0], ok = passt(neu, alt);
              $(s, "#k").innerHTML = keimGross(neu); $(s, "#b").innerHTML = bzelle(170, 130 - absteh(alt, neu), alt, 1); $(s, "#t").textContent = `${n + 1}. Kontakt`;
              z.innerHTML = ok ? "Dasselbe Schloss wie damals. <b>Der Schlüssel passt sofort.</b>" : "Ein anderes Schnupfenvirus, ein anderes Schloss. <b>Der Schlüssel passt nicht.</b>";
            };
            wahl(el, ["Masern", "Schnupfen"], (i) => { art = i; n = 1; mal(); });
            knopf(el, "Noch ein Kontakt", () => { n = n > 4 ? 1 : n + 1; mal(); });
            zeile(el, "Vereinfacht. Manche Schnupfenviren sind verwandt, dann hilft das Gedächtnis ein wenig.");
          },
        },
        {
          h: "Eine Impfung ist eine Übung",
          t: ["Das Gedächtnis entsteht, weil die Abwehr das Schloss des Keims kennenlernt. Krank sein muss man dafür nicht unbedingt. Darauf beruht die <b>Impfung</b>: Sie zeigt dem Körper den Keim nur abgeschwächt, abgetötet oder bloß ein Stück davon.",
            "Die passenden B-Zellen vermehren sich auch dann, und Gedächtniszellen bleiben zurück. Kommt später der echte Keim, sind sie schon da. Wie gut und wie lange das schützt, ist je nach Krankheit verschieden."],
          g(el) {
            const P = [1, 0, 2], stueck = (x, y) => `<g transform="translate(${x} ${y}) scale(.8)"><path class="fb rand" d="M-30 0H-18V${tief(P[0])}H-6V${tief(P[1])}H6V${tief(P[2])}H18V0H30V34H-30Z"/></g>`; let art = 0, w = 1;
            const Z = [1, 5, 10, 3], n = ["Ansteckung", "Die Truppe wächst", "Die Truppe ist groß", "Danach"];
            const s = bild(el, 340, 214, "Links der Keim oder ein Stück davon, rechts die Abwehrzellen, unten das Befinden", `<path class="ld" d="M128 10V204"/><g id="l"></g><g id="r"></g><g id="g"></g>`), z = zeile(el);
            const mal = () => {
              const k = art ? [3, 3, 1, 0][w] : [2, 7, 2, 0][w], krank = !art && w === 1;
              $(s, "#l").innerHTML = reihe(k, (i) => (art ? stueck(60, 14 + i * 38) : keim([40, 84, 62, 26, 98, 40, 84][i], [28, 28, 60, 64, 64, 98, 98][i], 10)));
              $(s, "#r").innerHTML = reihe(w === 3 ? 10 : Z[w], (i) => { const x = 160 + (i % 4) * 48, y = 46 + Math.floor(i / 4) * 70; return i < Z[w] ? bzelle(x, y, P, 0.74) : `<circle cx="${x}" cy="${y - 27}" r="16" class="leer" opacity=".45"/>`; });
              $(s, "#g").innerHTML = gesicht(56, 172, krank, 0.9);
              z.innerHTML = [art ? "Es kommen nur <b>Stücke des Keims</b>. Eine B-Zelle passt." : "Der <b>echte Keim</b> kommt. Eine B-Zelle passt.", art ? "Die B-Zellen vermehren sich. <b>Die Stücke tun das nicht.</b>" : "Die B-Zellen vermehren sich. <b>Der Keim auch.</b>", art ? "Die Übung ist fast vorbei." : "Die Abwehr gewinnt.", "Übrig bleiben <b>Gedächtniszellen</b>, in beiden Fällen."][w];
            };
            wahl(el, ["Echter Keim", "Impfung"], (i) => { art = i; mal(); });
            regler(el, { name: "Ablauf", min: 0, max: 3, wert: 1, text: (i) => (i ? n[i] : art ? "Impfung" : n[0]) }, (i) => { w = i; mal(); });
            zeile(el, "Beispiel: eine Impfung mit Stücken. Manche liefern nur den Bauplan für so ein Stück. Auch beim Üben kann man sich kurz matt fühlen.");
          },
        },
      ],
      paare: [["Fresszelle", "Umschließt Eindringlinge und verdaut sie"], ["B-Zelle", "Trägt einen zufällig geformten Schlüssel"], ["Antikörper", "Loser Schlüssel, der am Keim klebt"], ["Gedächtniszelle", "Bleibt nach der Krankheit übrig"]],
      merk: "Nach einer Krankheit bleiben Gedächtniszellen mit dem passenden Schlüssel. Kommt derselbe Keim wieder, verliert er schnell. Hat er ein anderes Schloss, beginnt alles von vorne.",
      frage: { f: "Du hattest schon Masern. Bist du dadurch auch vor Windpocken geschützt?", a: ["Ja, die Abwehr ist jetzt insgesamt stärker", "Ja, aber nur ein paar Jahre lang", "Nein, der Schlüssel passt nur zu Masern"], r: 2, w: "Das Gedächtnis merkt sich immer nur ein bestimmtes Schloss. Windpocken kommen von einem anderen Virus mit einem anderen Schloss." },
    },
  ],
  quellen: [
    ["Gesundheitsportal Österreich: Das Immunsystem", "https://www.gesundheit.gv.at/krankheiten/immunsystem/Das-Immunsystem-und-seine-Aufgaben.html"],
    ["MSD Manual: Erworbene Immunität", "https://www.msdmanuals.com/de/heim/immunstörungen/die-biologie-des-immunsystems/erworbene-immunität"],
    ["MSD Manual: Zelluläre Komponenten des Immunsystems", "https://www.msdmanuals.com/de/profi/immunologie-allergien/biologie-des-immunsystems/zelluläre-komponenten-des-immunsystems"],
    ["OpenStax Microbiology: Viral Infections of the Respiratory Tract", "https://openstax.org/books/microbiology/pages/22-3-viral-infections-of-the-respiratory-tract"],
    ["Pharmazeutische Zeitung: Neuvermessung unseres zellulären Immunsystems", "https://www.pharmazeutische-zeitung.de/neuvermessung-unseres-zellulaeren-immunsystems-143208/"],
    ["1.024 Zellen nach zehn Teilungen: eigene Rechnung", ""],
  ],
};
