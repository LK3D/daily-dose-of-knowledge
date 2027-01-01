import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, ruhig, wuerfel, T } from "../grafik.js";

export const karte = {
  id: "spanplatte", kat: "gemacht", titel: "Wie wird eine Pressspanplatte gemacht?", kurz: "Spanplatte",
  deckel: `<path class="fc rand" d="M16 92L104 46L186 78L96 130Z"/><path class="fd rand" d="M16 92L96 130V162L16 122Z"/><path class="fa rand" d="M96 130L186 78V108L96 162Z"/>${[[28, 106, 20], [44, 118, 40], [62, 122, 10], [78, 136, 35], [36, 122, 60], [60, 136, 20], [82, 148, 30]].map(([x, y, r], i) => `<rect x="-8" y="-2.500" width="16" height="5" class="f${"abc"[i % 3]} rand" transform="translate(${x} ${y}) rotate(${r})"/>`).join("")}${[[150, 26, 30], [122, 22, -30], [60, 40, 60], [172, 48, -12], [36, 62, 16]].map(([x, y, r], i) => `<rect x="-11" y="-3.500" width="22" height="7" class="f${"abc"[i % 3]} rand" transform="translate(${x} ${y}) rotate(${r})"/>`).join("")}`,
};

/* ---- Bausteine: Holz ist immer fc oder fd, Leim immer fa, Wasser immer fb ---- */
const span = (x, y, l, d, w, k) => `<rect x="${(-l / 2).toFixed(1)}" y="${-d / 2}" width="${l.toFixed(1)}" height="${d}" rx="1" class="${k}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})"/>`;
const tropfen = (x, y, k = 1) => `<path class="fb rand voll" transform="translate(${x} ${y}) scale(${k})" d="M0 -12C8 -2 8 7 0 7S-8 -2 0 -12Z"/>`;
const H = (i) => ["fc", "fd", "fc"][i % 3];
// Zwei raue Späne unter der Lupe: Der obere kommt von oben, der untere von unten. An drei Stellen berühren sie sich.
const OB = [12, 18, 24, 8, 14, 20, 26, 10, 16, 6, 20, 12, 8], UN = [10, 8, 20, 18, 10, 8, 18, 14, 8, 20, 24, 12, 16], LX = (i) => 14 + i * 26;
const oben = (y) => `M14 ${y}H326V${y + 46 + OB[12]}${[...OB.keys()].reverse().map((i) => `L${LX(i)} ${y + 46 + OB[i]}`).join("")}Z`;
const unten = (y) => `M14 ${y}H326V${y - 46 - UN[12]}${[...UN.keys()].reverse().map((i) => `L${LX(i)} ${y - 46 - UN[i]}`).join("")}Z`;
// Holz unter der Lupe: lauter Röhrchen. nass 0 bis 1 macht die Wände dicker, flach 0 bis 1 drückt die Röhrchen zusammen.
const roehren = (x, boden, nass, flach, leim = 0) => {
  const bw = 34, bh = 27 * (1 - flach) + 3, wand = 6 + nass * 5, pw = bw + 6 + nass * 1.5, ph = bh + wand, n = 6, m = 4, B = n * pw + wand, h = m * ph + wand, x0 = x - B / 2, y0 = boden - h;
  let t = `<rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${B.toFixed(1)}" height="${h.toFixed(1)}" rx="5" class="fc rand"/>`;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) t += `<rect x="${(x0 + wand / 2 + 3 + i * pw).toFixed(1)}" y="${(y0 + wand + j * ph).toFixed(1)}" width="${(bw - wand / 2).toFixed(1)}" height="${bh.toFixed(1)}" rx="${Math.min(9, bh / 2).toFixed(1)}" class="${nass > 0.05 ? "fb" : "fp"} rand"/>`;
  if (leim) t += [x0 + B * 0.22, x0 + B * 0.5, x0 + B * 0.78].map((q, i) => (leim === 2 ? `<path class="la sehrfett" d="M${q} ${y0 - 5}V${y0 + 12 + i * 3}M${q} ${boden - 12 + i * 2}V${boden + 5}"/>` : `<path class="la sehrfett" d="M${q} ${y0 - 5}V${boden + 5}"/>`)).join("");
  return { t, h, y0, B };
};

export default {
  einstieg: "In sehr vielen Kästen steckt eine Platte aus Holzresten. Warum hält das überhaupt? Und warum geht sie auf wie ein Germteig, wenn sie nass wird?",
  schaetz: { f: "Wie lang kann die Presse in einem Spanplattenwerk sein?", min: 1, max: 200, schritt: 1, r: 70, e: "Meter", w: "Bis zu 70 Meter. Die Platte entsteht nicht mit einem Schlag, sie läuft durch. Wie das geht, siehst du in Teil 1." },
  teile: [
    {
      titel: "Wie wird aus Holzresten eine Platte?",
      schritte: [
        {
          h: "Ein Stamm ist rund, ein Brett ist eckig",
          t: ["Ein Baumstamm kommt ins Sägewerk. Herauskommen sollen eckige Bretter. Also muss alles Runde weg. Sogar beim größten Balken, der in den Stamm passt, bleibt gut ein Drittel übrig.",
            "Diese Reste sind gutes Holz, nur haben sie die falsche Form. Ein Brett kann man daraus nicht mehr schneiden. Aber man kann eines daraus zusammensetzen. Genau das ist eine <b>Spanplatte</b>."],
          g(el) {
            const seg = `M-55 -55A78 78 0 0 1 55 -55Z`;
            const s = bild(el, 340, 208, "Baumstamm von vorne, vier runde Seiten werden abgesägt", `<rect id="b" x="115" y="49" width="110" height="110" class="fc rand"/><g fill="none"><circle cx="170" cy="104" r="14" class="lt"/><circle cx="170" cy="104" r="30" class="lt"/><circle cx="170" cy="104" r="46" class="lt"/></g>${[0, 90, 180, 270].map((w) => `<g class="r"><path d="${seg}" class="fc rand"/><path class="lt" d="M-36 -62A71 71 0 0 1 36 -62" transform="rotate(0)"/></g>`).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Abgesägte Seiten", min: 0, max: 4, wert: 0 }, (n) => {
              $$(s, ".r").forEach((g, i) => { const ab = i < n; setze(g, { transform: `translate(170 104) rotate(${i * 90}) translate(0 ${ab ? -20 : 0})` }); setze(g.children[0], { class: `${ab ? "fd" : "fc"} rand` }); });
              z.innerHTML = n === 0 ? "Noch ist der Stamm ganz. Säg ihn eckig." : n < 4 ? `${n === 1 ? "Ein Rest ist" : `${n} Reste sind`} schon abgefallen.` : "Der Balken ist fertig. Übrig sind <b>36 Prozent</b> vom Holz.";
            });
            zeile(el, "Eigene Rechnung. Aus den Seiten lassen sich oft noch schmale Bretter schneiden, dann bleibt weniger übrig.");
          },
        },
        {
          h: "Große Reste werden kleine Späne",
          t: ["Denk an einen Müsliriegel. Auch der besteht aus lauter kleinen Flocken, die in eine Form gedrückt werden. Mit ganzen Ähren ginge das nicht. Kleine Teile dagegen füllen jede Form.",
            "Darum kommt das Holz zuerst in eine Maschine mit Messern. Sie macht aus allem kleine, flache Stücke, die <b>Späne</b>. Hinein dürfen Reste aus dem Sägewerk, dünne Stämme aus dem Wald und immer öfter alte Möbel und Paletten."],
          g(el) {
            const holz = [
              ["Sägewerksrest", `<path class="fc rand" d="M0 26C6 4 88 4 96 26Z"/><path class="fd rand" d="M0 26H96V34H0Z"/><path class="lt" d="M18 19Q48 11 78 19"/>`],
              ["Dünner Stamm", `<rect y="12" width="90" height="17" rx="5" class="fc rand"/><path class="fc rand" d="M30 13L42 0L49 3L42 13Z"/><ellipse cx="90" cy="20.500" rx="5" ry="8.500" class="fd rand"/><path class="lt" d="M10 18H34M48 23H78"/>`],
              ["Alte Palette", `${[0, 13, 26].map((y) => `<rect x="0" y="${y}" width="94" height="8" class="fd rand"/>`).join("")}<path class="fc rand" d="M8 0H18V38H8ZM42 0H52V38H42ZM76 0H86V38H76Z"/>`]];
            const y0 = [10, 74, 138], s = bild(el, 340, 200, "Drei Sorten Holz, eine Messerwalze und ein Haufen Späne", `<g class="zu"></g><clipPath id="spanplatte-kl"><rect width="142" height="200"/></clipPath><g clip-path="url(#spanplatte-kl)">
              ${holz.map(([n, g], i) => `<g class="h" aria-label="${n} zerkleinern"><rect x="0" y="${y0[i] - 6}" width="112" height="58" fill="none" pointer-events="all"/><g class="teil" transform="translate(6 ${y0[i]})">${g}</g></g>`).join("")}</g>
              <path class="fp rand" d="M126 4H146L174 62V138L146 196H126Z"/>
              <g transform="translate(196 100)"><circle r="46" class="fp rand"/><g id="w">${[0, 1, 2, 3, 4, 5].map((i) => `<path class="fl" transform="rotate(${i * 60})" d="M-7 -43L9 -54L7 -39Z"/>`).join("")}<circle r="28" class="fgp rand"/><path class="lt" d="M-28 0H28M0 -28V28"/><circle r="9" class="fl"/></g></g>
              <path class="lt dick" d="M232 192H336"/><g id="b" class="duenn"></g><g id="p" class="duenn"></g>`);
            const z = zeile(el, "Tipp auf ein Stück Holz und wirf es hinein.");
            const r = wuerfel(7), fl = Array.from({ length: 24 }, (_, i) => [r(), r(), 6 + r() * 12, r() * 360, H(i)]);
            const haufen = Array.from({ length: 135 }, (_, i) => { const u = (r() + r()) / 2, h = r() * (1 - Math.abs(u - 0.5) * 1.9); return [238 + u * 92, h, 7 + r() * 11, r() * 60 - 30, H(i)]; });
            let jetzt = -1, seit = 0, zeit = 0, n = 0;
            const berg = () => { $(s, "#b").innerHTML = haufen.slice(0, n * 45).map(([x, h, l, w, k]) => span(x, 189 - h * 24 * n, l, 3.6, w, `${k} rand`)).join(""); };
            const ende = () => { n = n >= 3 ? 1 : n + 1; berg(); setze($$(s, ".teil")[jetzt], { transform: `translate(6 ${y0[jetzt]})` }); $(s, "#p").innerHTML = ""; z.innerHTML = `${holz[jetzt][0]}: fertig zerkleinert. Alles sieht jetzt <b>gleich</b> aus.`; jetzt = -1; };
            tippbar(s, ".h", (i) => { if (jetzt >= 0) return; if (n >= 3) { n = 0; berg(); } jetzt = i; seit = zeit; z.innerHTML = `<b>${holz[i][0]}</b> läuft durch die Messer.`; if (ruhig()) ende(); });
            lauf(el, (t) => {
              zeit = t; setze($(s, "#w"), { transform: `rotate(${t * (jetzt < 0 ? 40 : 200)})` });
              if (jetzt < 0) return;
              const q = (t - seit) / 2.4;
              if (q >= 1) { ende(); return; }
              setze($$(s, ".teil")[jetzt], { transform: `translate(${(6 + Math.min(1, q / 0.75) * 138).toFixed(1)} ${y0[jetzt]})` });
              $(s, "#p").innerHTML = q < 0.3 ? "" : fl.map(([u, v, l, w, k]) => { const m = (t * 1.3 + u) % 1; return span(238 + m * (24 + v * 62), 78 + u * 40 + 100 * m * m * (0.5 + v / 2), l, 3.4, w + t * 90, `${k} rand`); }).join("");
            });
          },
        },
        {
          h: "Das Wasser muss zuerst hinaus",
          t: ["Frisches Holz ist voller Wasser. Später wird die Platte heiß gepresst. Dabei würde das Wasser im Inneren zu Dampf, und Dampf braucht viel Platz. Er könnte die Platte von innen aufreißen.",
            "Deshalb werden die Späne vorher getrocknet. Sie purzeln durch eine riesige, langsam drehende Trommel mit heißer Luft, fast wie Wäsche im Trockner. Am Ende ist nur mehr ein winziger Rest Wasser drin, rund 2 Prozent."],
          g(el) {
            const r = wuerfel(31), teile = Array.from({ length: 34 }, () => [58 + r() * 196, r() * 62, 8 + r() * 14, r() * 180, r(), 16 + r() * 22]);
            const s = bild(el, 340, 200, "Trockentrommel mit Spänen und Wassertropfen, daneben die Anzeige für das Wasser", `
              <circle cx="86" cy="172" r="12" class="fl"/><circle cx="222" cy="182" r="12" class="fl"/><path class="lt dick" d="M10 194H270"/>
              <g transform="rotate(4 156 100)"><rect x="36" y="52" width="240" height="104" rx="14" class="fgp rand"/><g id="s" class="duenn"></g><g id="t"></g><rect x="78" y="48" width="14" height="112" rx="4" class="fp rand"/><rect x="216" y="48" width="14" height="112" rx="4" class="fp rand"/><path id="r" class="lt dick"/></g>
              <path id="d" class="lt dick" d="M120 40C112 32 128 26 120 14M160 42C152 34 168 28 160 16M200 44C192 36 208 30 200 18"/>
              <rect x="302" y="26" width="24" height="150" rx="12" class="fp rand"/><rect id="f" x="306" width="16" rx="8" class="fb"/>`);
            const z = zeile(el);
            let w = 0;
            const mal = (t) => {
              const o = teile.map(([x, y, l, g, , v]) => [x, 78 + ((y + t * v) % 62), l, g + t * 40]);
              $(s, "#s").innerHTML = o.map(([x, y, l, g]) => span(x, y, l, 4.4, g, "fc rand")).join("");
              $(s, "#t").innerHTML = o.map(([x, y], i) => (w < 10 && teile[i][4] * 10 + 0.6 > w ? tropfen(x.toFixed(1), (y - 11).toFixed(1), 0.6) : "")).join("");
              const k = (t * 30) % 26; setze($(s, "#r"), { d: [78, 216].map((x) => [0, 1, 2, 3].map((i) => `M${x} ${54 + i * 26 + k}H${x + 14}`).join("")).join("") });
            };
            lauf(el, mal);
            regler(el, { name: "Trocknen", min: 0, max: 10, wert: 0, text: (x) => (x === 0 ? "frisch" : x === 10 ? "fertig" : "läuft") }, (x) => {
              w = x; mal(x);
              const h = 142 - x * 13.6; setze($(s, "#f"), { y: 172 - h, height: h });
              setze($(s, "#d"), { opacity: x === 0 || x === 10 ? 0 : 1 });
              z.innerHTML = x === 10 ? "Nur mehr rund <b>2 Prozent</b> Wasser. Jetzt dürfen sie in die Hitze." : x === 0 ? "Noch steckt viel Wasser in den Spänen." : "Das Wasser zieht als <b>Dampf</b> ab, hier kann es nichts kaputt machen.";
            });
            zeile(el, "Schematisch. Rechts siehst du, wie viel Wasser noch drin ist.");
          },
        },
        {
          h: "Leim drauf und locker streuen",
          t: ["Beim Müsliriegel klebt der Honig die Flocken zusammen. Bei der Platte macht das der <b>Leim</b>. Er wird als feiner Nebel auf die Späne gesprüht.",
            "Dann rieseln die Späne auf ein Förderband und bilden einen dicken, lockeren Teppich. Unten und oben kommen feine hin, in die Mitte grobe. Feine Späne liegen dicht nebeneinander, darum wird die Platte außen schön glatt. Die groben sieht man später nicht mehr."],
          g(el) {
            const r = wuerfel(99), B = [];
            for (let i = 0; i < 190; i++) B.push([18 + r() * 304, r() * 24, 5 + r() * 6, r() * 40 - 20, 2.4]);
            for (let i = 0; i < 130; i++) B.push([26 + r() * 288, 26 + r() * 70, 18 + r() * 18, r() * 60 - 30, 5]);
            for (let i = 0; i < 190; i++) B.push([18 + r() * 304, 98 + r() * 24, 5 + r() * 6, r() * 40 - 20, 2.4]);
            B.sort((a, b) => a[1] - b[1]);
            const s = bild(el, 340, 196, "Späne rieseln auf ein Förderband und bilden drei Schichten", `<rect x="4" y="172" width="332" height="18" rx="9" class="fl"/><g id="s" class="duenn"></g><g id="f" class="duenn"></g><path class="fp rand" d="M100 4H240L222 30H118Z"/>`);
            const z = zeile(el), fall = Array.from({ length: 22 }, () => [r(), r()]);
            let w = 0;
            lauf(el, (t) => { const top = 166 - w * 1.24; $(s, "#f").innerHTML = w >= 100 ? "" : fall.map(([u, v], i) => { const q = (t * 0.9 + v) % 1, fein = w < 20 || w > 78; return span(122 + u * 96 + (u - 0.5) * q * 120, 32 + q * Math.max(0, top - 36), fein ? 8 : 22, fein ? 2.4 : 5, u * 360 + t * 60, `${H(i)} rand`); }).join(""); });
            regler(el, { name: "Streuen", min: 0, max: 100, schritt: 2, wert: 40, text: (x) => (x < 20 ? "feine unten" : x < 79 ? "grobe Mitte" : x < 100 ? "feine oben" : "fertig") }, (x) => {
              w = x; $(s, "#s").innerHTML = B.filter((b) => b[1] <= x * 1.24).map(([a, y, l, d, h], i) => span(a, 168 - y, l, h, d, `${H(i)} rand`)).join("");
              z.innerHTML = x < 20 ? "Zuerst eine Schicht aus <b>feinen</b> Spänen." : x < 79 ? "In die Mitte kommen die <b>groben</b>." : x < 100 ? "Zum Schluss wieder <b>feine</b>." : "Fein, grob, fein: Der Teppich ist fertig, aber noch ganz <b>locker</b>.";
            });
          },
        },
        {
          h: "Die heiße Presse macht ein Brett daraus",
          t: ["Ein Müsliriegel kommt jetzt ins Backrohr. Der Spanteppich läuft in die Presse. Sie besteht aus zwei heißen Stahlbändern, die immer näher zusammenrücken, und ist bis zu 70 Meter lang.",
            "Dort passiert beides zugleich: Der Druck macht den Teppich flach, und die Hitze von rund 200 Grad macht den Leim hart. Hinten kommt ein endloses, festes Brett heraus. Es wird geschnitten, geschliffen und für Möbel meist mit einer bedruckten Schicht beklebt."],
          g(el) {
            const r = wuerfel(5), sp = Array.from({ length: 210 }, (_, i) => [r() * 344, r(), 9 + r() * 16, r() * 50 - 25, H(i)]), d = (x) => (x < 86 ? 104 : x > 226 ? 30 : 104 - ((x - 86) / 140) * 74), m = 98;
            const o = (x) => m - d(x) / 2, u = (x) => m + d(x) / 2;
            const s = bild(el, 340, 196, "Lockerer Spanteppich läuft zwischen zwei Stahlbändern hindurch und wird flach", `<g class="zu"></g><path id="g" class="fgp rand"/><g id="s" class="duenn"></g>
              <path class="fl" d="M78 ${o(86) - 4}L226 ${o(226) - 2}H290V8H78Z"/><path class="fl" d="M78 ${u(86) + 4}L226 ${u(226) + 2}H290V188H78Z"/><path class="lp dick" d="M110 26q7 -8 14 0t14 0 14 0 14 0M200 26q7 -8 14 0t14 0 14 0 14 0M110 172q7 -8 14 0t14 0 14 0 14 0M200 172q7 -8 14 0t14 0 14 0 14 0"/>`);
            const z = zeile(el);
            regler(el, { name: "Förderband", min: 0, max: 100, wert: 35, text: (w) => (w < 15 ? "vor der Presse" : w < 86 ? "in der Presse" : "fertig") }, (w) => {
              const v = 50 + w * 2.96, p = [0, 86, 226, v].filter((x) => x <= v);
              setze($(s, "#g"), { d: `M-4 ${o(0)}${p.map((x) => `L${x} ${o(x)}`).join("")}${[...p].reverse().map((x) => `L${x} ${u(x)}`).join("")}L-4 ${u(0)}Z` });
              $(s, "#s").innerHTML = sp.map(([a, q, l, g, k]) => { const x = v - 8 - a; return x < -10 ? "" : span(x, o(x) + 4 + q * (d(x) - 8), l, 3.6, g * (d(x) / 104), `${k} rand`); }).join("");
              z.innerHTML = w < 15 ? "Der Teppich ist dick und voller Luft." : w < 86 ? "Die Bänder drücken ihn flach, die Hitze <b>härtet den Leim</b>." : "Heraus kommt eine <b>feste, dünne Platte</b>.";
            });
            zeile(el, "Schematisch und stark verkürzt.");
          },
        },
      ],
      merk: "Holzreste werden zu Spänen zerkleinert, getrocknet, mit Leim besprüht und locker gestreut. Erst die heiße Presse macht daraus ein festes Brett.",
      frage: { f: "Im Werk ist der Trockner ausgefallen, und die Späne kommen feucht in die heiße Presse. Was droht?", a: ["Die Platte wird nur dunkler", "Der Leim rinnt seitlich hinaus", "Dampf reißt die Platte auf"], r: 2, w: "In der Hitze wird das Wasser im Inneren zu Dampf, und der braucht viel mehr Platz. Darum müssen die Späne vorher fast ganz trocken sein." },
    },
    {
      titel: "Warum hält das zusammen?",
      schritte: [
        {
          h: "Lose Späne berühren sich kaum",
          t: ["In Teil 1 wurde aus kleinen Spänen ein Brett. Aber warum fällt es nicht wieder auseinander? Nimm eine Handvoll Sägespäne und drück fest zu. Machst du die Hand auf, zerfällt alles.",
            "Unter der Lupe ist jeder Span rau wie ein Gebirge. Legst du zwei aufeinander, treffen sich nur ein paar Spitzen. Dazwischen ist Luft. An so wenigen Stellen kann sich nichts festhalten."],
          g(el) {
            const s = bild(el, 340, 200, "Zwei raue Späne unter der Lupe werden zusammengedrückt", `<g class="zu"></g><path id="o" class="fc rand"/><path id="u" class="fc rand"/><g id="k"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zusammendrücken", min: 0, max: 10, wert: 2, text: (w) => (w < 10 ? "noch Abstand" : "fest") }, (w) => {
              const l = (10 - w) * 2.6, yo = 14 - l / 2, yu = 14 + 46 + 44 + 46 + l / 2;
              setze($(s, "#o"), { d: oben(yo) }); setze($(s, "#u"), { d: unten(yu) });
              $(s, "#k").innerHTML = w < 10 ? "" : OB.map((a, i) => (a + UN[i] >= 44 ? `<circle cx="${LX(i)}" cy="${yo + 46 + a}" r="12" class="lt fett"/>` : "")).join("");
              z.innerHTML = w < 10 ? "Dazwischen ist nur <b>Luft</b>." : "So fest du auch drückst: Sie berühren sich nur an <b>drei Stellen</b>.";
            });
            zeile(el, "Schematisch, stark vergrößert.");
          },
        },
        {
          h: "Der Leim kriecht in beide hinein",
          t: ["Stell dir zwei nasse Schwämme vor. Du legst sie aufeinander ins Gefrierfach. Am nächsten Tag bekommst du sie nicht mehr auseinander. Das Wasser steckt in beiden, und das Eis hält sie fest.",
            "Mit Holz und <b>Leim</b> geht das genauso. Flüssig füllt der Leim die Lücken und kriecht in die feinen Löcher beider Späne. Wird er dort hart, sitzt er in beiden fest wie das Eis in den Schwämmen."],
          g(el) {
            const P = [[2, 40, 0], [4, 30, 0], [7, 36, 0], [9, 34, 0], [11, 38, 0], [1, 34, 1], [3, 40, 1], [5, 32, 1], [8, 32, 1], [10, 36, 1]];
            const yo = 14, yu = 150, loch = P.map(([i, l, un]) => { const x = LX(i) + 8, q = un ? UN : OB, tief = q[i] + ((q[i + 1] - q[i]) * 8) / 26, y = un ? yu - 46 - tief + 15 : yo + 46 + tief - 15; return un ? `M${x - 4} ${y - 14}V${y + l}a4 4 0 0 0 8 0V${y - 14}Z` : `M${x - 4} ${y + 14}V${y - l}a4 4 0 0 1 8 0V${y + 14}Z`; }).join("");
            const s = bild(el, 340, 168, "Leim fließt zwischen die zwei Späne und in ihre feinen Löcher", `<clipPath id="spanplatte-leim"><rect id="c" x="14" y="0" height="170"/></clipPath><rect x="14" y="62" width="312" height="44" class="fp"/><g clip-path="url(#spanplatte-leim)"><rect x="14" y="52" width="312" height="64" class="fa"/></g><path class="fc rand" d="${oben(yo)}"/><path class="fc rand" d="${unten(yu)}"/><path class="fp" d="${loch}"/><g clip-path="url(#spanplatte-leim)"><path class="fa" d="${loch}"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Leim", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "keiner" : w < 10 ? "fließt" : "überall") }, (w) => { setze($(s, "#c"), { width: w * 31.2 }); z.innerHTML = w === 0 ? "Zwischen den Spänen und in ihren Löchern ist Luft." : w < 10 ? "Der Leim füllt die Lücken und kriecht <b>in beide Späne</b>." : "Statt an drei Punkten hängen sie hier jetzt <b>auf ganzer Breite</b> zusammen."; });
            zeile(el, "Das ist nur eine einzige Leimstelle, stark vergrößert. Zusätzlich ziehen sich Leim und Holz auch im Allerkleinsten an.");
          },
        },
        {
          h: "Hitze macht den Leim für immer hart",
          t: ["Wasser wird in der Kälte hart. Beim Leim der Spanplatte ist es umgekehrt, er braucht Hitze. Flüssig besteht er aus vielen kurzen Ketten, die aneinander vorbeirutschen.",
            "In der heißen Presse verbinden sich diese Ketten zu einem einzigen großen Netz. Jetzt kann nichts mehr rutschen, der Leim ist fest. Das nennt man <b>Aushärten</b>. Und anders als Eis schmilzt dieses Netz nicht wieder, auch nicht, wenn es noch einmal warm wird."],
          g(el) {
            const r = wuerfel(23), K = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) K.push([50 + i * 80 + (j % 2 ? 12 : -12), 28 + j * 42, r() * 50 - 25, r() * 6]);
            const V = []; K.forEach((_, n) => { if (n % 4 < 3) V.push([n, n + 1]); if (n < 12) V.push([n, n + 4]); });
            const folge = V.map((v, i) => [(i * 7) % V.length, v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
            const s = bild(el, 340, 184, "Kurze Ketten im Leim verbinden sich zu einem Netz", `<g id="v"></g><g id="k" class="voll"></g>`);
            const z = zeile(el);
            let heiss = 0, t0 = 0;
            const mal = (t) => {
              t0 = t; const n = Math.round(Math.max(0, heiss - 2) / 6 * folge.length), fest = Math.min(1, n / folge.length), ruh = 1 - fest;
              const P = K.map(([x, y, w, p]) => [x + ruh * 13 * Math.sin(t * 1.3 + p), y + ruh * 8 * Math.cos(t * 1.1 + p * 2), w + ruh * 30 * Math.sin(t + p)]);
              $(s, "#v").innerHTML = folge.slice(0, n).map(([a, b]) => `<path class="la fett" d="M${P[a][0].toFixed(1)} ${P[a][1].toFixed(1)}L${P[b][0].toFixed(1)} ${P[b][1].toFixed(1)}"/>`).join("");
              $(s, "#k").innerHTML = P.map(([x, y, w]) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})"><path class="lt fett" d="M-15 0H15"/>${[-15, 0, 15].map((q) => `<circle cx="${q}" r="6" class="fa rand"/>`).join("")}</g>`).join("");
            };
            lauf(el, mal);
            regler(el, { name: "Hitze", min: 0, max: 8, wert: 0, text: (w) => (w < 3 ? "kühl" : w < 7 ? "warm" : "heiß") }, (w) => { const vorher = heiss; heiss = Math.max(heiss, w); mal(t0); z.innerHTML = heiss < 3 ? "Kurze Ketten, alles rutscht: Der Leim ist <b>flüssig</b>." : heiss < 8 ? "Die Ketten <b>verbinden sich</b>, eine nach der anderen." : w < 8 && vorher === 8 ? "Wieder kühler, aber das Netz <b>bleibt</b>. Es gibt kein Zurück." : "Ein einziges Netz: Der Leim ist <b>hart</b>. Dreh die Hitze wieder zurück."; });
            zeile(el, "Schematisch. Gilt für Leime, die in der Hitze aushärten, wie sie bei Spanplatten üblich sind.");
          },
        },
        {
          h: "Druck und Hitze müssen gleichzeitig kommen",
          t: ["Jetzt zur Presse. Der Druck schiebt die Späne eng zusammen, damit der Leim möglichst viele verbindet. Die Hitze macht ihn hart. Aber warum muss beides zugleich passieren?",
            "Nur Druck: Der Leim bleibt weich, und die Späne federn beim Öffnen wieder auseinander. Nur Hitze: Der Leim wird hart, solange die Späne noch locker liegen. Dann bleibt es ein löchriger Haufen. Erst beides zusammen hält die Späne so eng fest, wie die Presse sie gedrückt hat."],
          g(el) {
            const r = wuerfel(77), sp = Array.from({ length: 90 }, (_, i) => [44 + r() * 252, r(), 16 + r() * 18, r() * 60 - 30, H(i)]), W = [[88, 1], [104, 0], [40, 1]];
            const s = bild(el, 340, 196, "Presse mit Spänen, das Ergebnis nach dem Öffnen", `<g class="zu"></g><rect x="24" y="164" width="292" height="24" class="fl"/><g id="s" class="duenn"></g><g id="l" class="voll"></g><g id="p"><rect x="24" y="-24" width="292" height="24" class="fl"/><rect x="150" y="-150" width="40" height="126" class="fl"/></g><path id="h" class="lp dick" d="M60 176q7 -8 14 0t14 0 14 0 14 0M224 176q7 -8 14 0t14 0 14 0 14 0"/>`);
            const z = zeile(el);
            let art = 2, seit = -9, zeit = 0;
            const mal = (t) => {
              zeit = t; const [ende, druck] = W[art], q = Math.max(0, t - seit), zu = Math.min(1, q / 0.8), auf = Math.min(1, Math.max(0, (q - 1.5) / 0.8));
              const pl = druck ? 104 - 64 * zu : 104, platte = pl + auf * (134 - pl), h = druck ? (q < 1.5 ? pl : 40 + (ende - 40) * auf) : 104;
              $(s, "#s").innerHTML = sp.map(([x, y, l, w, k]) => span(x, 160 - y * (h - 8), l, 4.4, w * Math.min(1, h / 104 + 0.05), `${k} rand`)).join("");
              const hart = art > 0;
              $(s, "#l").innerHTML = sp.filter((_, i) => i % (art === 1 ? 5 : 3) === 0).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${(160 - y * (h - 8)).toFixed(1)}" r="${hart ? 4.5 : 3.2}" class="fa ${hart ? "rand" : ""}"/>`).join("");
              setze($(s, "#p"), { transform: `translate(0 ${164 - platte - (auf ? 0 : 0)})` }); setze($(s, "#h"), { opacity: art ? 1 : 0 });
            };
            lauf(el, mal);
            let erst = true;
            wahl(el, ["Nur Druck", "Nur Hitze", "Beides"], (i) => { art = i; seit = erst || ruhig() ? -9 : zeit; erst = false; mal(zeit); z.innerHTML = ["Der Leim blieb weich, die Späne <b>federn zurück</b>.", "Der Leim ist hart, aber alles war noch <b>locker und löchrig</b>.", "Eng <b>und</b> hart: So bleibt die Platte nach dem Öffnen dünn und fest."][i]; }, 2);
            zeile(el, "Schematisch. Die Punkte sind der Leim.");
          },
        },
        {
          h: "Viele kleine Klebestellen halten gemeinsam",
          t: ["Ein einzelner Leimpunkt ist schwach. In der Platte klebt aber jeder Span an vielen Nachbarn, und die kleben wieder an anderen. Ziehst du irgendwo an, verteilt sich die Kraft auf sehr viele Punkte.",
            "Geht einer kaputt, übernehmen die rundherum. Die Platte hat also nicht eine starke Verbindung, sondern unzählige kleine. Probier aus, wie viele du lösen musst, bis sie auseinandergeht."],
          g(el) {
            const C = []; [0, 1, 2, 3].forEach((j) => { const v = j % 2; for (let i = 0; i < (v ? 4 : 3); i++) { const a = v ? [30, 72, 170, 268][i] : [30, 121, 219][i], b = v ? [68, 166, 264, 310][i] : [117, 215, 310][i]; C.push([a, b, j]); } });
            const L = []; C.forEach((p, a) => C.forEach((q, b) => { if (q[2] === p[2] + 1) { const x0 = Math.max(p[0], q[0]), x1 = Math.min(p[1], q[1]); if (x1 - x0 > 20) L.push([a, b, (x0 + x1) / 2, 62 + p[2] * 34]); } }));
            const s = bild(el, 340, 192, "Späne in vier Reihen, mit Leimpunkten verbunden, links und rechts wird gezogen", `<g id="a"></g><g id="b"></g><path class="lt fett" d="M24 96H2M10 87L2 96L10 105M316 96H338M330 87L338 96L330 105"/>${L.map(([, , x, y]) => `<g class="l" aria-label="Leimpunkt lösen"><circle cx="${x}" cy="${y}" r="17" fill="none" pointer-events="all"/><circle cx="${x}" cy="${y}" r="9" class="fa rand voll"/></g>`).join("")}`);
            const z = zeile(el);
            let weg = new Set(), fertig = false;
            const mal = () => {
              const g = C.map((_, i) => i), f = (i) => (g[i] === i ? i : f(g[i]));
              L.forEach(([a, b], i) => { if (!weg.has(i)) g[f(a)] = f(b); });
              const links = new Set(C.map((c, i) => (c[0] === 30 ? f(i) : -1))), haelt = C.some((c, i) => c[1] === 310 && links.has(f(i)));
              fertig = !haelt;
              $(s, "#a").innerHTML = C.map((c, i) => { const r = fertig && !links.has(f(i)) ? 16 : 0; return `<rect x="${c[0] + r - (fertig && !r ? 10 : 0)}" y="${31 + c[2] * 34}" width="${c[1] - c[0]}" height="28" rx="4" class="${H(i + c[2])} rand"/>`; }).join("");
              $$(s, ".l").forEach((k, i) => setze(k, { opacity: weg.has(i) || fertig ? 0 : 1 }));
              z.innerHTML = fertig ? `Nach <b>${weg.size} gelösten Punkten</b> geht sie auseinander. Eine echte Platte hat unzählige mehr.` : weg.size ? `${weg.size} gelöst, ${L.length - weg.size} halten noch. <b>Sie hält.</b>` : `Alle ${L.length} Leimpunkte halten. Tipp sie an, um sie zu lösen.`;
            };
            tippbar(s, ".l", (i) => { if (fertig) return; if (weg.has(i)) weg.delete(i); else weg.add(i); mal(); });
            mal();
            knopf(el, "Neu kleben", () => { weg = new Set(); mal(); });
          },
        },
      ],
      merk: "Der Leim kriecht in die Späne hinein und wird in der heißen Presse hart, während alles eng beisammen ist. Viele kleine Klebestellen halten dann gemeinsam.",
      frage: { f: "Jemand lässt den Leim erst ganz hart werden und drückt die Späne danach zusammen. Was kommt heraus?", a: ["Eine besonders feste Platte", "Ein Haufen, der wieder zerfällt", "Dieselbe Platte, nur etwas dicker"], r: 1, w: "Harter Leim kann nicht mehr in die Späne kriechen und nichts Neues verbinden. Er muss aushärten, während die Späne eng beisammen sind." },
    },
    {
      titel: "Warum mag sie kein Wasser?",
      schritte: [
        {
          h: "Holz trinkt und wird dabei dicker",
          t: ["Trocken hält die Platte aus Teil 2 jahrelang. Was ändert das Wasser? Leg einen Kochlöffel über Nacht hinein: Er saugt sich voll. Unter der Lupe besteht Holz nämlich aus lauter feinen Röhrchen. Durch sie hat der Baum sein Wasser geholt.",
            "Kommt Wasser dazu, füllt es nicht nur die Röhrchen. Es kriecht auch in ihre Wände hinein und macht sie dicker. Dadurch wird das ganze Stück Holz dicker. Das heißt <b>Quellen</b>."],
          g(el) {
            const s = bild(el, 340, 190, "Holz unter der Lupe, die Röhrchen und ihre Wände nehmen Wasser auf", `<g id="h"></g><path id="l" class="lt punktiert"/>`);
            const z = zeile(el), h0 = roehren(170, 184, 0, 0).y0;
            setze($(s, "#l"), { d: `M10 ${h0.toFixed(1)}H330` });
            regler(el, { name: "Wasser", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "trocken" : w < 7 ? "feucht" : "nass") }, (w) => { $(s, "#h").innerHTML = roehren(170, 184, w / 10, 0).t; z.innerHTML = w === 0 ? "Trockenes Holz: dünne Wände, in den Röhrchen ist Luft." : w < 7 ? "Die Wände nehmen Wasser auf und werden <b>dicker</b>." : "Das ganze Stück ist <b>höher</b> als vorher. Gepunktet: so hoch war es trocken."; });
            zeile(el, "Schematisch und übertrieben.");
          },
        },
        {
          h: "In der Platte sind die Späne platt gedrückt",
          t: ["Ein gewachsenes Brett quillt auch ein wenig. Warum ist die Spanplatte so viel schlimmer dran? Denk an die Presse aus den Teilen davor: Sie drückt die Späne mit viel Kraft zusammen. Die Röhrchen im Holz werden dabei flach.",
            "Von selbst bliebe das nicht so. Vor allem der hart gewordene Leim hält die Späne in dieser Lage fest. Stell dir einen Schwamm vor, flach gedrückt und mit Schnüren zugebunden. Er würde gern aufgehen, kann aber nicht."],
          g(el) {
            const s = bild(el, 340, 196, "Das Holz wird flach gedrückt und vom Leim festgehalten", `<g class="zu"></g><rect x="20" y="178" width="300" height="14" class="fl"/><g id="h"></g><g id="p"><rect x="20" y="-16" width="300" height="16" class="fl"/><rect x="152" y="-180" width="36" height="166" class="fl"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Presse", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "offen" : w < 10 ? "drückt" : "ganz zu") }, (w) => { const k = roehren(170, 173, 0, w / 10, w === 10 ? 1 : 0); $(s, "#h").innerHTML = k.t; setze($(s, "#p"), { transform: `translate(0 ${(k.y0 - 6).toFixed(1)})` }); z.innerHTML = w === 0 ? "So sieht das Holz vor der Presse aus." : w < 10 ? "Die Röhrchen werden <b>flach</b>." : "Ganz flach. Der <b>Leim</b> hält es fest wie Schnüre."; });
            zeile(el, "Schematisch und übertrieben. Die drei dicken Striche sind der Leim.");
          },
        },
        {
          h: "Wasser lässt alles wieder aufgehen",
          t: ["Was macht der zugebundene Schwamm, wenn er nass wird? Er will mit aller Kraft auf. In der Platte passiert genau das, und zwar doppelt. Die Wände der Röhrchen quellen, und die flachen Röhrchen gehen wieder auf.",
            "Dieser Druck ist so stark, dass viele Leimstellen reißen. Damit fehlen die Schnüre, und der Span geht noch weiter auf. Die Platte wird dick, bröselig und weich. Das siehst du an alten Küchenkästen als Wulst."],
          g(el) {
            const s = bild(el, 340, 190, "Das flache Holz geht im Wasser wieder auf, der Leim reißt", `<g id="h"></g><path id="l" class="lt punktiert"/><g id="t"></g>`);
            const z = zeile(el), y0 = roehren(170, 178, 0, 1).y0;
            setze($(s, "#l"), { d: `M10 ${y0.toFixed(1)}H330` });
            regler(el, { name: "Wasser", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "trocken" : w < 5 ? "feucht" : "nass") }, (w) => { $(s, "#h").innerHTML = roehren(170, 178, w / 10, 1 - w * 0.08, w < 5 ? 1 : 2).t; $(s, "#t").innerHTML = w ? [[26, 60], [314, 60], [18, 110], [322, 110]].slice(0, Math.ceil(w / 2.5)).map(([x, y]) => tropfen(x, y, 1.1)).join("") : ""; z.innerHTML = w === 0 ? "Trocken und flach, der Leim hält." : w < 5 ? "Die Wände quellen, der Leim <b>spannt</b>." : w < 10 ? "Der Leim <b>reißt</b>, die Röhrchen gehen auf." : "Viel dicker als vorher. Gepunktet: so dünn war es."; });
            zeile(el, "Schematisch und übertrieben. Manchen Leim macht das Wasser auch selbst schwächer.");
          },
        },
        {
          h: "Trocknen macht es nicht mehr gut",
          t: ["Ein nasses Brett aus gewachsenem Holz geht beim Trocknen großteils wieder zurück. Seine Röhrchen waren ja nie zusammengedrückt, nur die Wände werden wieder dünner.",
            "Bei der Spanplatte verschwindet zwar auch das Wasser. Aber die Röhrchen bleiben offen, denn es kommt keine Presse, die sie noch einmal flach drückt. Und der gerissene Leim klebt nicht von selbst wieder. Der Schwamm ist aus den Schnüren heraus. Deshalb bleibt die Platte dick, auch wenn sie längst trocken ist."],
          g(el) {
            const r = wuerfel(19), sp = Array.from({ length: 80 }, (_, i) => [r(), r(), 8 + r() * 12, r() * 30 - 15, H(i)]);
            const s = bild(el, 340, 176, "Brett und Spanplatte nebeneinander, neu, nass und getrocknet", `<path class="lt dick" d="M8 146H332"/><g id="g"></g><path class="lt punktiert" d="M8 92H332"/>${T(88, 168, "Brett", "mitte fett")}${T(252, 168, "Spanplatte", "mitte fett")}`);
            const z = zeile(el);
            wahl(el, ["Neu", "Nass", "Trocken"], (i) => {
              const a = [54, 62, 55][i], b = [54, 92, 82][i], w = i === 1 ? "fb" : "fc";
              $(s, "#g").innerHTML = `<rect x="20" y="${146 - a}" width="136" height="${a}" class="fc rand"/>${[0.2, 0.42, 0.64, 0.84].map((q, j) => `<path class="lt" d="M26 ${146 - a * q}Q88 ${146 - a * q - (j % 2 ? 7 : -7)} 150 ${146 - a * q}"/>`).join("")}<rect x="184" y="${146 - b}" width="136" height="${b}" class="fgp rand"/><g class="duenn">${sp.map(([x, y, l, d, k]) => span(194 + x * 116, 142 - y * (b - 8), l, 4, d * (i ? 2 : 1), `${k} rand`)).join("")}</g>${i === 1 ? [[40, 30], [88, 18], [136, 30], [204, 24], [252, 14], [300, 24]].map(([x, y]) => tropfen(x, y)).join("") : ""}`;
              z.innerHTML = ["Beide sind gleich dick.", "Das Brett quillt ein wenig, die Platte <b>sehr</b>.", "Wieder trocken: Das Brett ist <b>fast wie vorher</b>, die Platte bleibt <b>dick</b>."][i];
            });
            zeile(el, "Schematisch und übertrieben. Gepunktet: die Dicke am Anfang.");
          },
        },
        {
          h: "Die Kante ist die offene Tür",
          t: ["Warum überlebt deine Küche dann das tägliche Wischen? Weil die Flächen meist mit einer dichten Schicht beklebt sind. Ein Tropfen darauf tut nichts, wenn du ihn wegwischst.",
            "Gefährlich sind offene Kanten, etwa dort, wo für die Abwasch ein Loch in die Platte gesägt wurde. Da liegen die Späne frei, und das Wasser kommt direkt hinein. Mit Kantenband, Lack oder Silikon macht man diese Tür zu. Und Pfützen wischt man besser gleich auf."],
          g(el) {
            const r = wuerfel(47), sp = Array.from({ length: 200 }, (_, i) => [24 + r() * 250, r(), 9 + r() * 14, r() * 30 - 15, H(i)]);
            const s = bild(el, 340, 184, "Arbeitsplatte von der Seite mit Tropfen auf der Fläche oder an der Kante", `<g class="zu"></g><g id="g"></g>`);
            const z = zeile(el);
            wahl(el, ["Fläche", "Kante zu", "Kante auf"], (i) => {
              const f = (x) => (i === 2 && x > 196 ? 30 * Math.sin(((x - 196) / 88) * 1.5) : 0), o = (x) => 84 - f(x), u = (x) => 138 + f(x) * 0.25, X = Array.from({ length: 12 }, (_, k) => 196 + k * 8);
              const ob = `M-4 84H196${X.map((x) => `L${x} ${o(x).toFixed(1)}`).join("")}`, un = [...X].reverse().map((x) => `L${x} ${u(x).toFixed(1)}`).join("");
              $(s, "#g").innerHTML = `<path class="fgp rand" d="${ob}${un}L-4 138Z"/><g class="duenn">${sp.map(([x, y, l, d, k]) => span(x - 6, o(x) + 6 + y * (u(x) - o(x) - 11), l, 4, d, `${k} rand`)).join("")}</g><path class="lt sehrfett" d="${ob}"/>${i === 1 ? `<path class="lt sehrfett" d="M284 84V138"/>` : ""}${i === 0 ? [90, 130, 170].map((x) => `<path class="fb rand" d="M${x - 15} 79Q${x} 58 ${x + 15} 79Z"/>`).join("") : [[306, 52], [316, 84], [306, 116]].map(([x, y]) => tropfen(x, y, 1.3)).join("")}${i === 2 ? [[262, 74], [248, 104], [266, 124]].map(([x, y]) => tropfen(x, y, 0.9)).join("") : ""}`;
              z.innerHTML = ["Auf der dichten Fläche <b>bleibt der Tropfen liegen</b>.", "Auch die Kante ist beklebt: Das Wasser <b>rinnt ab</b>.", "Hier liegen die Späne frei: Das Wasser zieht ein, die Platte <b>geht auf</b>."][i];
            });
            zeile(el, "Schematisch. Die dichte Schicht ist der dicke Strich.");
          },
        },
      ],
      paare: [["Späne", "Kleine, flache Stücke aus Holzresten"], ["Leim", "Wird in der Hitze hart und hält alles fest"], ["Presse", "Drückt und heizt zur gleichen Zeit"], ["Offene Kante", "Hier kommt Wasser am leichtesten hinein"]],
      merk: "In der Platte sind die Späne flach gedrückt, und der Leim hält sie so fest. Wasser lässt sie aufgehen, der Leim reißt. Darum bleibt sie auch nach dem Trocknen dick.",
      frage: { f: "Du kürzt ein beschichtetes Regalbrett aus Spanplatte fürs Badezimmer. Was ist jetzt am wichtigsten?", a: ["Die neue Schnittkante dicht machen", "Die glatte Oberseite noch einmal lackieren", "Das Brett vorher gründlich trocknen lassen"], r: 0, w: "Die Oberseite ist schon dicht. Beim Sägen ist aber eine frische Kante entstanden, und dort liegen die Späne offen." },
    },
  ],
  quellen: [
    ["Wikipedia: Spanplatte (Rohstoffe, Trocknen, Schichten, Presse)", "https://de.wikipedia.org/wiki/Spanplatte"],
    ["Wikipedia: Particle board (Leimnebel, Hitze, Feuchte)", "https://en.wikipedia.org/wiki/Particle_board"],
    ["Baustoffshop: Aufgequollene Spanplatten (Zurückfedern, Kanten, Trocknen)", "https://www.baustoffshop.de/infothek/aufgequollene-spanplatten-reparieren-schritt-fur-schritt-zur-rettung-ihrer-mobel-und-boden/"],
    ["Fachartikel zu Faserplatten: Quellen bei Vollholz und Platten, Leim und Wasser", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7795052"],
    ["Rest beim quadratischen Balken: eigene Rechnung", ""],
  ],
};
