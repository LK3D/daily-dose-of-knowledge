import { $, $$, bild, zeile, regler, wahl, lauf, setze, wuerfel, grenze, pfeil, T } from "../grafik.js";

const TAU = 2 * Math.PI;
/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Stein: unregelmäßiges Vieleck mit ungefährem Radius r
const stein = (x, y, r, s = 1, k = "fc rand") => { const w = wuerfel(s * 97 + 11); w(); return `<path class="${k}" d="M${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * TAU + s, q = r * (0.84 + 0.16 * w()); return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join("L")}Z"/>`; };
const tropfen = (x, y, g = 1) => `<path class="fb" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${g})" d="M0 -8C4 -2 6 0 6 4A6 6 0 0 1 -6 4C-6 0 -4 -2 0 -8Z"/>`;
const igel = (x, y, innen, aussen, n = 22, s = 1) => { const w = wuerfel(s * 131 + 7); w(); return Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU + (w() - 0.5) * 0.3, l = innen + (aussen - innen) * (0.7 + 0.3 * w()); return `M${(x + innen * Math.cos(a)).toFixed(1)} ${(y + innen * Math.sin(a)).toFixed(1)}L${(x + l * Math.cos(a)).toFixed(1)} ${(y + l * Math.sin(a)).toFixed(1)}`; }).join(""); };
const sack = (x, y) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-15" y="-16" width="30" height="16" rx="6" class="fp rand"/><path class="lt" d="M-8 -12V-5"/></g>`;
const flamme = (x, y, g) => `<path class="fa rand" transform="translate(${x} ${y}) scale(${g.toFixed(2)})" d="M-12 0C-16 -14 -4 -20 -3 -36C8 -28 16 -14 12 0Z"/><path class="fc" transform="translate(${x} ${y}) scale(${(g * 0.5).toFixed(2)})" d="M-12 0C-16 -14 -4 -20 -3 -36C8 -28 16 -14 12 0Z"/>`;
const wolke = (x, y, g) => `<path class="fd rand" transform="translate(${x} ${y}) scale(${g})" d="M-34 16C-50 16 -50 -4 -34 -5C-34 -22 -10 -26 -3 -14C8 -26 30 -18 28 -4C46 -4 46 16 30 16Z"/>`;
const ofen = (x) => `<path class="fd rand" d="M${x} 196V84Q${x} 40 ${x + 80} 40T${x + 160} 84V196Z"/><path class="fnacht rand" d="M${x + 18} 150V92Q${x + 18} 58 ${x + 80} 58T${x + 142} 92V150Z"/><rect x="${x + 18}" y="160" width="124" height="36" class="fnacht rand"/>`;
const SAECKE = [[0, 0], [-1, 0], [1, 0], [-0.5, 1], [0.5, 1], [0, 2], [-2, 0], [2, 0], [-1.5, 1], [1.5, 1]];
// Balken auf zwei Stützen. lage: 0 ohne Stahl, 1 Stahl oben, 2 Stahl unten
const balken = (last, lage) => {
  const o = 92, u = 136, bruch = lage < 2 && last > 4, d = last * (lage === 2 ? 1.1 : 2), saecke = (dy) => SAECKE.slice(0, last).map(([x, e]) => sack(170 + x * 32, o + dy - e * 17)).join("");
  let b = `<path class="fl" d="M34 136L50 186H18ZM306 136L322 186H290Z"/>`;
  if (bruch) return b + `<g transform="rotate(14 34 136)"><path class="fd rand" d="M16 ${o}H168L160 ${o + 16}L170 ${o + 28}L162 ${u}H16Z"/></g><g transform="rotate(-14 306 136)"><path class="fd rand" d="M324 ${o}H172L180 ${o + 14}L170 ${o + 30}L178 ${u}H324Z"/></g>${lage ? `<path class="la fett" d="M34 100L170 138L306 100"/>` : ""}${saecke(38)}`;
  const risse = lage === 2 ? Math.max(0, last - 4) : Math.max(0, last - 1), bogen = (y) => `M24 ${y}Q170 ${y + 2 * d} 316 ${y}`;
  b += `<path class="fd rand" d="M16 ${o}Q170 ${o + 2 * d} 324 ${o}V${u}Q170 ${u + 2 * d} 16 ${u}Z"/>`;
  b += `<path class="lt dick" d="${[0, -1, 1, -2, 2, -3].slice(0, risse).map((i) => `M${170 + i * 24} ${(u + d - Math.abs(i) * 0.5).toFixed(1)}l${i % 2 ? 2 : -2} -${lage === 2 ? 5 : 4 + last * 2}l${i % 2 ? -4 : 4} -${lage === 2 ? 4 : 2 + last * 2}`).join("") || "M0 0"}"/>`;
  if (lage) b += `<path class="la fett" d="${bogen(lage === 1 ? o + 10 : u - 11)}"/>`;
  return b + saecke(d);
};

export const karte = {
  id: "beton", kat: "gemacht", titel: "Warum wird Beton hart?", kurz: "Beton",
  deckel: `<path class="lt sehrfett" d="M104 112L66 176M112 112L154 176M50 176H172"/><circle cx="62" cy="170" r="16" class="fd rand"/><g transform="rotate(-24 108 86)"><path class="fa rand" d="M34 62H52L88 34H140Q168 40 168 86T140 138H88L52 110H34Z"/><rect x="98" y="31" width="16" height="110" class="fl"/><ellipse cx="34" cy="86" rx="9" ry="24" class="fnacht rand"/></g><g><path class="fb rand" d="M14 146L26 138L38 146L34 160H18Z"/><path class="fc rand" d="M34 124L44 118L52 128L44 138L32 134Z"/><circle cx="24" cy="122" r="7" class="fd rand"/></g>`,
};

export default {
  einstieg: "In der Mischmaschine ist es grauer Gatsch, ein paar Wochen später trägt es ein ganzes Haus. Warum? Mit Trocknen hat das fast nichts zu tun.",
  schaetz: { f: "Ein Sack Zement wiegt 25 Kilo. Wie viele Liter Wasser kann er beim Hartwerden binden?", min: 0, max: 40, schritt: 1, r: 10, e: "Liter", w: "Rund 10 Liter, das ist ein voller Kübel. Wohin dieses Wasser verschwindet, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Woraus besteht Beton?",
      schritte: [
        {
          h: "Beton ist gebaut wie ein Nusskuchen",
          t: ["Schneid einen Nusskuchen auf: Du siehst viele Nüsse, und dazwischen Teig, der sie zusammenhält. Genau so schaut aufgeschnittener Beton aus.",
            "Statt der Nüsse stecken Steine und Sand darin. Sie machen den größten Teil aus. Der Teig ist ein grauer Kleber. Er umhüllt jeden Stein und füllt die Lücken. Steine und Kleber, mehr ist Beton im Grunde nicht."],
          g(el) {
            const r = wuerfel(9), K = [[222, 82, 15]]; // Steine dicht an dicht, nur bei der Markierung für den Teig bleibt Platz
            for (let i = 0; i < 6000; i++) { const x = 70 + r() * 184, y = 70 + r() * 88; let q = Math.min(17, x - 64, 260 - x, y - 64, 162 - y, Math.hypot(x - 206, y - 152) - 5); for (const k of K) q = Math.min(q, Math.hypot(x - k[0], y - k[1]) - k[2] - 2.5); if (q > (i < 600 ? 11 : 5)) K.push([x, y, q]); }
            const s = bild(el, 340, 190, "Aufgeschnittener Nusskuchen oder aufgeschnittener Beton", `<path id="f" class="fd rand"/><path id="g" class="fl"/>${K.map(([x, y, r], i) => stein(x, y, r, i + 1)).join("")}<path class="lt" d="M222 82L268 40M206 152L268 168"/><circle cx="222" cy="82" r="3" class="fl"/><circle cx="206" cy="152" r="3" class="fl"/><text id="a" x="272" y="38" class="fett"></text><text id="b" x="272" y="174" class="fett"></text>`);
            const z = zeile(el);
            wahl(el, ["Nusskuchen", "Beton"], (i) => {
              setze($(s, "#f"), { d: i ? "M58 46H266V166H58Z" : "M62 166L52 74Q60 44 96 50Q130 30 166 46Q202 32 234 50Q270 46 272 78L262 166Z" });
              setze($(s, "#g"), { d: i ? "M0 0" : "M52 74Q60 44 96 50Q130 30 166 46Q202 32 234 50Q270 46 272 78Q240 58 222 62Q190 52 166 60Q130 48 100 64Q70 60 52 74Z" });
              $(s, "#a").textContent = i ? "Stein" : "Nuss"; $(s, "#b").textContent = i ? "Kleber" : "Teig";
              z.innerHTML = i ? "Viele <b>Steine</b>, dazwischen grauer <b>Kleber</b>." : "Viele <b>Nüsse</b>, dazwischen <b>Teig</b>. Jetzt tipp auf Beton.";
            });
          },
        },
        {
          h: "Kleine Steine füllen die Lücken",
          t: ["Füll ein Glas mit großen Steinen: Dazwischen bleibt viel Luft. Schütte kleinere dazu, sie rutschen in die Lücken. Dann Sand, der füllt die Lücken zwischen den kleinen.",
            "Warum macht man das? Weil alles, was jetzt noch leer ist, Kleber werden muss. Und der kostet mehr als Steine. Mit einer guten Mischung aus Groß und Klein reicht deshalb wenig davon."],
          g(el) {
            const r = wuerfel(77), K = [], X0 = 84, X1 = 256, Y0 = 22, Y1 = 170;
            [[108, 146], [156, 148], [206, 146], [234, 110], [184, 106], [132, 106], [106, 66], [156, 62], [208, 64]].forEach(([x, y], i) => K.push([x, y, [23, 23, 23, 21, 24, 24, 22, 23, 24][i], 0]));
            const streu = (n, von, bis, stufe) => { for (let i = 0; i < n; i++) { const x = X0 + r() * (X1 - X0), y = Y0 + 14 + r() * (Y1 - Y0 - 14); let p = Math.min(bis, x - X0 - 1, X1 - x - 1, Y1 - y - 1); for (const k of K) { p = Math.min(p, Math.hypot(x - k[0], y - k[1]) - k[2] * 0.95); if (p < von) break; } if (p >= von) K.push([x, y, p, stufe]); } };
            streu(5000, 6, 10, 1); streu(9000, 1.9, 3.6, 2);
            const s = bild(el, 340, 186, "Glas, das nach und nach mit großen und kleinen Steinen gefüllt wird", `<rect x="${X0 - 4}" y="${Y0}" width="${X1 - X0 + 8}" height="${Y1 - Y0 + 4}" class="fgp"/><rect id="k" x="${X0 - 4}" y="${Y0 + 12}" width="${X1 - X0 + 8}" height="${Y1 - Y0 - 8}" class="fd"/>${[0, 1].map((n) => `<g id="s${n}" class="duenn">${K.filter((k) => k[3] === n).map(([x, y, q], i) => stein(x, y, q * 1.04, i + n * 20 + 1)).join("")}</g>`).join("")}<g id="s2">${K.filter((k) => k[3] === 2).map(([x, y, q]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${q.toFixed(1)}" class="fc"/>`).join("")}</g><path class="lt dick" d="M${X0 - 5} 12V168Q${X0 - 5} 176 ${X0 + 4} 176H${X1 - 4}Q${X1 + 5} 176 ${X1 + 5} 168V12"/>`);
            const z = zeile(el);
            wahl(el, ["Groß", "Klein", "Sand", "Kleber"], (i) => {
              setze($(s, "#s1"), { opacity: i > 0 ? 1 : 0 }); setze($(s, "#s2"), { opacity: i > 1 ? 1 : 0 }); setze($(s, "#k"), { opacity: i > 2 ? 1 : 0 });
              z.innerHTML = ["Nur große Steine: <b>viel Luft</b> dazwischen.", "Kleinere Steine rutschen in die Lücken.", "Sand füllt fast alles, was noch frei war.", "Für den Kleber bleibt <b>nur der kleine Rest</b>."][i];
            });
            zeile(el, "Vereinfacht. Auf der Baustelle kommt alles gleichzeitig in die Mischmaschine.");
          },
        },
        {
          h: "Der Kleber: Pulver und Wasser",
          t: ["Was ist dieser Kleber? Ein graues Pulver, fein wie Mehl, mit Wasser verrührt. Das Pulver heißt <b>Zement</b>. Viele sagen Zement, wenn sie Beton meinen. Zement ist aber nur das Pulver im Teig, Beton der ganze Kuchen.",
            "Wie beim Teig kommt es auf das Wasser an. Ungefähr halb so viel wie Zement passt gut. Dann überzieht ein dicker Brei jeden Stein."],
          g(el) {
            const r = wuerfel(21), P = Array.from({ length: 70 }, () => [60 + r() * 220, 158 - r() * r() * 26]);
            const s = bild(el, 340, 176, "Ein Stein wird mit Zement und Wasser überzogen", `<path id="l" class="fd rand"/><path id="m" class="fd rand"/><g id="p" class="duenn">${P.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" class="fd rand"/>`).join("")}</g>${stein(170, 104, 46, 3)}<path class="lt dick" d="M14 162H326"/>`);
            const z = zeile(el);
            regler(el, { name: "Wasser für 10 kg Zement", min: 0, max: 10, schritt: 1, wert: 1, text: (w) => `${w} kg` }, (w) => {
              const trocken = w < 4, nass = w > 6, t = nass ? Math.max(2, 14 - (w - 6) * 3) : 15, a = 50 + t, b = nass ? 78 + (w - 6) * 17 : 0;
              setze($(s, "#m"), { d: trocken ? "M0 0" : `M${170 - a} 161C${170 - a - 2} ${100 - t} ${170 - a * 0.6} ${58 - t} 170 ${58 - t}S${170 + a + 2} ${100 - t} ${170 + a} 161Z` });
              setze($(s, "#l"), { d: nass ? `M${170 - b} 161Q${176 - b} 148 170 146T${170 + b} 161Z` : "M0 0" });
              $$(s, "#p circle").forEach((c, i) => setze(c, { opacity: trocken && i < 70 - w * 14 ? 1 : 0, r: 3 + w * 1.1 }));
              z.innerHTML = trocken ? w ? "<b>Zu trocken.</b> Es bröselt und klebt nicht am Stein." : "Nur <b>Pulver</b>. Das klebt nicht." : nass ? "<b>Zu nass.</b> Der Brei rinnt vom Stein herunter." : "<b>Passt.</b> Ein dicker Brei überzieht den Stein.";
            });
            zeile(el, "Vereinfachtes Beispiel. Die genauen Grenzen hängen von der Mischung ab.");
          },
        },
        {
          h: "Zement ist gebrannter Stein",
          t: ["Woher kommt das Pulver? Aus zwei Dingen, die du kennst: Kalkstein, aus dem viele unserer Berge sind, und Ton, eine feine, klebrige Erde.",
            "Beides wird gemahlen, gemischt und in einem riesigen Ofen auf rund 1450 Grad erhitzt. Dort schmilzt es ein wenig an und backt zu harten, grauen Klumpen zusammen. Das ist nicht mehr Kalk und Ton nebeneinander, sondern ein neuer Stoff."],
          g(el) {
            const L = [[64, 138, 9], [84, 140, 8], [104, 137, 10], [126, 139, 8], [146, 138, 9], [74, 124, 8], [94, 122, 9], [115, 122, 8], [136, 123, 9], [84, 109, 8], [105, 107, 8], [125, 109, 7]], X = 105;
            const s = bild(el, 340, 206, "Ofen mit Kalk und Ton, rechts ein Thermometer", `${ofen(25)}<g id="k"></g><g id="f"></g><path class="lt dick" d="M6 198H238"/><rect x="262" y="20" width="18" height="146" rx="9" class="fp rand"/><rect id="q" x="266" width="10" class="fa"/><circle cx="271" cy="176" r="15" class="fa rand"/><path class="lt" d="M284 26H292"/>${T(296, 31, "1450°", "klein fett")}`);
            const z = zeile(el);
            regler(el, { name: "Hitze", min: 50, max: 1450, schritt: 50, wert: 50, text: (w) => `${w} Grad` }, (w) => {
              const q = (w - 50) / 1400, fertig = w >= 1400;
              $(s, "#k").innerHTML = fertig ? [[72, 133, 15], [103, 131, 17], [135, 134, 14], [88, 111, 13], [119, 109, 13]].map(([x, y, g], i) => stein(x, y, g, i + 40, "fd rand")).join("") : L.map(([x, y, g], i) => `${stein(X + (x - X) * (1 - q * 0.14), y, g * (1 + q * 0.14), i + 5, i % 3 === 1 ? "fp rand voll" : "fc rand voll")}`).join("");
              $(s, "#f").innerHTML = [60, 90, 120, 150].map((x, i) => flamme(x, 194, 0.28 + q * (i % 2 ? 0.58 : 0.68))).join("");
              const h = 4 + q * 136; setze($(s, "#q"), { y: 166 - h, height: h });
              z.innerHTML = fertig ? "Alles ist zu <b>grauen Klumpen</b> zusammengebacken." : w < 700 ? "Noch liegen Kalk und Ton einfach <b>nebeneinander</b>." : "Die Hitze verändert die Stoffe schon, aber sie <b>backen noch nicht</b> zusammen.";
            });
            zeile(el, "Vereinfacht. In echt ist der Ofen ein langes Rohr, das sich langsam dreht.");
          },
        },
        {
          h: "Erst das Brennen macht ihn zum Kleber",
          t: ["Die Klumpen werden ganz fein gemahlen, und fertig ist der Zement. Aber wozu der ganze Aufwand? Könnte man nicht einfach Kalkstein mahlen?",
            "Nein. Rührst du rohes Steinmehl mit Wasser an, bleibt es Gatsch. Gebrannter Zement dagegen reagiert mit dem Wasser und wird fest. Darum kann er Steine zusammenkleben. Was da genau passiert, schauen wir uns in Teil 2 an."],
          g(el) {
            let art = 0, k = 0;
            // Becher in echten Bildkoordinaten, damit die Oberfläche vom Gatsch waagrecht bleibt
            const dreh = ([x, y], g = (k * Math.PI) / 180) => [150 + x * Math.cos(g) - y * Math.sin(g), 78 + x * Math.sin(g) + y * Math.cos(g)];
            const unter = (P, h) => P.flatMap((v, i) => { const n = P[(i + 1) % P.length], q = (h - v[1]) / (n[1] - v[1] || 1e-9), m = [v[0] + (n[0] - v[0]) * q, h]; return [...(v[1] >= h ? [v] : []), ...((v[1] >= h) !== (n[1] >= h) ? [m] : [])]; });
            const flaeche = (P) => Math.abs(P.reduce((u, v, i) => { const n = P[(i + 1) % P.length]; return u + v[0] * n[1] - n[0] * v[1]; }, 0)) / 2;
            const weg = (P) => (P.length > 2 ? `M${P.map((v) => v.map((n) => n.toFixed(1)).join(" ")).join("L")}Z` : "M0 0");
            const INNEN = [[-35, -46], [-26, 44], [26, 44], [35, -46]], FEST = [[-32, -14], [-26, 44], [26, 44], [32, -14]], VOLL = flaeche(FEST);
            const s = bild(el, 340, 200, "Becher wird am nächsten Tag umgedreht", `<path class="lt dick" d="M14 190H326"/><path id="l" class="fd rand"/><path id="p" class="fd rand"/><path id="i" class="fd rand"/><path id="n" class="lt"/><path id="b" class="lt dick"/>`);
            const z = zeile(el);
            const mal = () => {
              const P = INNEN.map((v) => dreh(v)), rand = Math.max(P[0][1], P[3][1]); let o = 0, u = 200;
              for (let i = 0; i < 30; i++) { const m = (o + u) / 2; if (flaeche(unter(P, m)) > VOLL) o = m; else u = m; }
              const rest = unter(P, k > 20 ? Math.max(o, rand) : o), aus = art ? 0 : 1 - Math.min(1, flaeche(rest) / VOLL), [x, y] = P[3];
              setze($(s, "#b"), { d: `M${[[-37, -46], [-27, 45], [27, 45], [37, -46]].map((v) => dreh(v).map((n) => n.toFixed(1)).join(" ")).join("L")}` });
              setze($(s, "#i"), { d: weg(art ? FEST.map((v) => dreh(v)) : rest) });
              setze($(s, "#n"), { d: art ? [[-18, 4], [2, 0], [-8, 24], [12, 22]].map((v) => `M${dreh(v).join(" ")}L${dreh([v[0] + 7, v[1] + 8]).join(" ")}`).join("") : "M0 0" });
              setze($(s, "#p"), { d: aus > 0.02 && aus < 0.99 ? `M${x - 6} ${y - 2}Q${x + 12} ${y + 4} ${x + 8} 188H${x + 20}Q${x + 22} ${y - 2} ${x - 2} ${y - 9}Z` : "M0 0" });
              setze($(s, "#l"), { d: aus > 0.02 ? `M${212 - 80 * aus} 190Q212 ${188 - 34 * aus} ${216 + 80 * aus} 190Z` : "M0 0" });
              z.innerHTML = art ? (k < 50 ? "Gestern angerührt. Dreh den Becher um." : "Der Zement ist über Nacht <b>fest geworden</b>. Nichts rinnt.") : aus > 0.02 ? "Das Steinmehl ist noch immer <b>Gatsch</b> und rinnt heraus." : "Gestern angerührt. Dreh den Becher um.";
            };
            wahl(el, ["Steinmehl", "Zement"], (i) => { art = i; mal(); });
            regler(el, { name: "Becher kippen", min: 0, max: 180, schritt: 5, wert: 0, text: (w) => `${w}°` }, (w) => { k = w; mal(); });
          },
        },
      ],
      merk: "Beton besteht aus Steinen und Sand, die ein Kleber zusammenhält. Der Kleber ist Zement mit Wasser. Zement ist gebrannter, fein gemahlener Kalkstein mit Ton.",
      frage: { f: "Jemand rührt nur Zement und Wasser an und sagt: Das ist Beton. Was fehlt?", a: ["Gar nichts, Zement und Beton sind dasselbe", "Der Kleber, der alles zusammenhält", "Der größte Teil, nämlich Steine und Sand"], r: 2, w: "Das ist nur der Teig ohne Nüsse. Erst mit Steinen und Sand wird Beton daraus." },
    },
    {
      titel: "Warum wird er hart?",
      schritte: [
        {
          h: "Beton trocknet nicht",
          t: ["Nasse Wäsche wird trocken, weil ihr Wasser in die Luft verschwindet. Beim Beton aus Teil 1 denkt man sich das genauso: erst nass, dann trocken, also hart.",
            "Die Probe zeigt, dass das nicht stimmt. Leg beides unter Wasser. Die Wäsche bleibt dort nass, egal wie lange du wartest. Der Beton wird trotzdem hart. So kann man sogar Brückenpfeiler mitten im Fluss bauen. Es muss also etwas anderes passieren."],
          g(el) {
            const s = bild(el, 340, 190, "Links hängt ein Handtuch, rechts steht ein Trog mit Beton, auf dem eine schwere Kugel liegt", `<g class="zu"></g><path class="lt dick" d="M20 40H150M24 40V182M146 40V182"/><path id="h" class="fc rand"/><g id="t"></g>
              <path id="b" class="fd rand"/><path class="lt dick" d="M196 100L204 182H296L304 100"/><circle id="k" cx="250" r="22" class="fl"/><rect id="w" x="0" y="14" width="340" height="176" class="fb"/><path id="o" class="lb fett" d="M0 14H340"/>`);
            const z = zeile(el);
            let nass = 0, spaet = 0;
            const mal = () => {
              const feucht = nass || !spaet;
              setze($(s, "#h"), { d: nass ? "M52 40H118L124 78Q112 92 120 130Q86 122 50 130Q60 92 46 78Z" : "M52 40H118V130H52Z" });
              $(s, "#t").innerHTML = feucht && !nass ? [[62, 142], [84, 152], [106, 142], [74, 166], [98, 168]].map(([x, y]) => tropfen(x, y)).join("") : "";
              setze($(s, "#b"), { d: spaet ? "M199 120L205 181H295L301 120Z" : "M199 118Q224 116 230 128Q250 158 270 128Q276 116 301 118L295 181H205Z" });
              setze($(s, "#k"), { cy: spaet ? 97 : 132 }); setze($(s, "#w"), { opacity: nass ? 0.32 : 0 }); setze($(s, "#o"), { opacity: nass ? 1 : 0 });
              z.innerHTML = !spaet ? "Frisch: Das Tuch ist nass, die Kugel <b>sinkt in den Beton</b> ein." : nass ? "Das Tuch ist noch nass. Der Beton ist <b>trotzdem hart</b>." : "Das Tuch ist trocken, der Beton hart. Jetzt probier es unter Wasser.";
            };
            wahl(el, ["An der Luft", "Unter Wasser"], (i) => { nass = i; mal(); });
            wahl(el, ["Frisch", "1 Woche später"], (i) => { spaet = i; mal(); });
            zeile(el, "Die schwere Kugel ist die Probe. Sie wird jedes Mal neu daraufgelegt.");
          },
        },
        {
          h: "Das Wasser wird eingebaut",
          t: ["Schau dir ein einziges Körnchen Zement an, viel kleiner als ein Sandkorn. Es liegt im Wasser. Seine Oberfläche löst sich ein wenig auf und verbindet sich mit dem Wasser zu einem neuen, festen Stoff. Der wächst in winzigen Nadeln aus dem Korn heraus.",
            "Das Wasser ist also nicht weg. Es steckt jetzt in den Nadeln, fest eingebaut. Aus Pulver und Wasser ist Stein geworden."],
          g(el) {
            const r = wuerfel(55), W = Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * TAU, d = 78 + r() * 56; return [170 + Math.cos(a) * d * 1.14, 100 + Math.sin(a) * Math.min(d, 86), r()]; });
            const s = bild(el, 340, 200, "Zementkorn im Wasser, aus dem Nadeln wachsen", `<rect x="2" y="2" width="336" height="196" rx="12" class="fgp rand"/><path id="n" class="lt dick"/><g id="k"></g><g id="w"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 100, schritt: 2, wert: 0, text: (w) => (w === 0 ? "frisch gemischt" : w < 30 ? "nach Stunden" : w < 70 ? "nach Tagen" : "nach Wochen") }, (w) => {
              const q = w / 100, kern = 34 - q * 12;
              setze($(s, "#n"), { d: w ? igel(170, 100, kern - 2, kern + q * 74, 34, 4) : "M0 0" }); $(s, "#k").innerHTML = stein(170, 100, kern, 9, "fl");
              $(s, "#w").innerHTML = W.map(([x, y], i) => { const p = grenze(q * 2.6 - (i / 18) * 1.6, 0, 1); return p >= 1 ? "" : tropfen(x + (170 - x) * p * 0.55, y + (100 - y) * p * 0.55, 1 - p * 0.5); }).join("");
              z.innerHTML = w === 0 ? "Ein Zementkorn, rundherum <b>freies Wasser</b>." : w < 70 ? "Jeder Tropfen, der verschwindet, steckt danach <b>in den Nadeln</b>." : "Das meiste Wasser ist jetzt <b>fest eingebaut</b>.";
            });
            zeile(el, "Schematisch und stark vergrößert. Die neuen Kristalle sind teils Nadeln, teils Plättchen.");
          },
        },
        {
          h: "Die Nadeln verhaken sich",
          t: ["Warum wird das Ganze dadurch fest? Denk an einen Klettverschluss. Jedes Häkchen ist winzig, aber Tausende greifen ineinander, und nichts verrutscht mehr.",
            "Genauso im Beton. Am Anfang gleiten die Körner aneinander vorbei, darum kann man ihn gießen. Dann wachsen ihre Nadeln, treffen auf die vom Nachbarn und verhaken sich. Der Unterschied zum Klett: Diese Häkchen wachsen fest zusammen. Aufmachen geht nicht mehr."],
          g(el) {
            const X = [52, 130, 208, 286], s = bild(el, 340, 200, "Zwei Reihen Zementkörner, die obere wird hin und her gerüttelt", `<g class="zu"></g><rect x="0" y="186" width="340" height="12" class="fp rand"/><g id="u"><path id="nu" class="lt dick"/>${X.map((x, i) => stein(x, 142, 15, i + 3, "fl")).join("")}</g><g id="o"><rect x="-30" y="16" width="400" height="12" class="fp rand"/><path class="la fett" d="M146 8H194M154 2L146 8L154 14M186 2L194 8L186 14"/><path id="no" class="lt dick"/>${X.map((x, i) => stein(x + 6, 80, 15, i + 8, "fl")).join("")}</g>`);
            const z = zeile(el);
            let g = 0;
            lauf(el, (t) => setze($(s, "#o"), { transform: `translate(${(Math.sin(t * 3) * 22 * grenze(1 - (g - 0.45) / 0.35, 0, 1)).toFixed(1)} 0)` }));
            regler(el, { name: "Nadeln", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "noch keine" : w < 5 ? "kurz" : w < 8 ? "länger" : "lang") }, (w) => {
              g = w / 10; const a = 13 + g * 33;
              setze($(s, "#nu"), { d: w ? X.map((x, i) => igel(x, 142, 12, a, 22, i + 2)).join("") : "M0 0" }); setze($(s, "#no"), { d: w ? X.map((x, i) => igel(x + 6, 80, 12, a, 22, i + 7)).join("") : "M0 0" });
              z.innerHTML = w < 5 ? "Die obere Reihe <b>rutscht</b> beim Rütteln hin und her: flüssig." : w < 8 ? "Die Nadeln berühren sich, es bewegt sich <b>kaum mehr</b> etwas." : "<b>Verhakt.</b> Rütteln hilft nichts mehr: fest.";
            });
            zeile(el, "Schematisch. Oben wird die ganze Zeit gleich stark gerüttelt.");
          },
        },
        {
          h: "Das Verhaken braucht Wochen",
          t: ["Die Nadeln wachsen anfangs schnell, dann immer langsamer. Nach etwa einem Tag ist Beton schon recht fest. Nach drei Tagen trägt er je nach Sorte ungefähr halb so viel wie später.",
            "Irgendwann muss man messen, ob er gut genug ist. Dafür hat man sich auf einen festen Tag geeinigt: den achtundzwanzigsten. Danach wird er noch ein bisschen härter, aber nicht mehr viel."],
          g(el) {
            const A = [["frisch", 0, "Noch flüssig. Er trägt <b>gar nichts</b>."], ["3 Tage", 5, "Schon ungefähr <b>halb so stark</b> wie am Messtag."], ["7 Tage", 7, "Es wird mehr, aber <b>langsamer</b>."], ["28 Tage", 10, "<b>Messtag.</b> Diese Stärke zählt offiziell."], ["90 Tage", 11, "Nur mehr <b>ein bisschen</b> stärker."]], P = [[-1.5, 0], [-0.5, 0], [0.5, 0], [1.5, 0], [-1, 1], [0, 1], [1, 1], [-0.5, 2], [0.5, 2], [0, 3], [-1.5, 2]];
            P[10] = [1.5, 2]; P[7] = [-0.5, 2];
            const s = bild(el, 340, 196, "Betonwürfel, auf dem sich je nach Alter mehr Säcke stapeln", `<path class="lt dick" d="M20 186H320"/><path id="b" class="fd rand"/><path id="n" class="lt"/><g id="s"></g>`);
            const z = zeile(el);
            regler(el, { name: "Alter", min: 0, max: 4, wert: 0, text: (i) => A[i][0] }, (i) => {
              setze($(s, "#b"), { d: i ? "M95 104H245V185H95Z" : "M62 185C70 156 110 138 170 138S270 156 278 185Z" });
              setze($(s, "#n"), { d: i ? [[120, 130], [160, 122], [200, 134], [226, 120], [138, 160], [182, 164], [220, 160]].map(([x, y], j) => igel(x, y, 1, 3 + A[i][1] * 1.5, 9, j + 1)).join("") : "M0 0" });
              $(s, "#s").innerHTML = P.slice(0, A[i][1]).map(([x, e]) => sack(170 + x * 33, 104 - e * 18)).join(""); z.innerHTML = A[i][2];
            });
            zeile(el, "Beispiel mit 10 Säcken am Messtag. Wie schnell es geht, hängt von der Zementsorte und der Wärme ab.");
          },
        },
        {
          h: "Zu viel Sonne schadet ihm",
          t: ["Jetzt verstehst du, warum Arbeiter frischen Beton im Sommer mit Folie zudecken oder sogar mit Wasser besprühen. Bei Wäsche wäre das verrückt.",
            "Verdunstet das Wasser zu früh, fehlt es den Nadeln. Sie hören auf zu wachsen und erreichen einander nicht. Der Beton ist dann zwar trocken, bleibt aber schwach und bröselt an der Oberfläche leichter. Trocknen macht ihn also nicht hart, zu frühes Trocknen verhindert es sogar."],
          g(el) {
            const X = [50, 98, 146, 194, 242, 290], r = wuerfel(18), W = Array.from({ length: 24 }, (_, i) => [26 + (i % 12) * 26 + r() * 8, i < 12 ? 114 + r() * 6 : 172 - r() * 6]);
            const s = bild(el, 340, 196, "Betonboden in der Sonne, mit und ohne Folie", `<g class="zu"></g><circle cx="300" cy="28" r="17" class="fc rand"/><path class="lc dick" d="M300 2V-6M272 28H264M279 48L273 54M279 8L273 2M300 54V62M321 48L327 54M328 28H336"/><rect x="14" y="100" width="312" height="84" class="fd rand"/><path id="n" class="lt dick"/>${X.map((x, i) => stein(x, 143, 11, i + 2, "fl")).join("")}<g id="w"></g><path id="f" class="la fett" d="M6 184V98Q6 92 14 92H326Q334 92 334 98V184"/>`);
            const z = zeile(el);
            let folie = 0, tag = 0;
            const mal = () => {
              const g = folie ? tag / 7 : Math.min(tag, 2) / 7, weg = folie ? tag / 7 : Math.min(1, tag / 2.5);
              setze($(s, "#n"), { d: tag ? X.map((x, i) => igel(x, 143, 9, 11 + g * 31, 20, i + 3)).join("") : "M0 0" });
              $(s, "#w").innerHTML = W.slice(Math.round(24 * weg)).map(([x, y]) => tropfen(x, y, 0.7)).join("") + (!folie && tag > 0 && tag < 3 ? [60, 110, 160, 210].map((x, i) => `<path class="lb dick" d="M${x} ${88 - (i % 2) * 6}q-7 -9 0 -18t0 -18M${x - 5} ${58 - (i % 2) * 6}l5 -7l6 6"/>`).join("") : "");
              setze($(s, "#f"), { opacity: folie ? 1 : 0 });
              z.innerHTML = !tag ? "Frischer Boden, die Sonne brennt herunter." : folie ? (tag < 7 ? "Die Folie hält das Wasser im Beton, die Nadeln <b>wachsen weiter</b>." : "<b>Gut verhakt.</b> Das Wasser steckt in den Nadeln.") : tag < 3 ? "Das Wasser <b>verdunstet</b> nach oben." : "Kein Wasser mehr da: Die Nadeln bleiben <b>zu kurz</b>.";
            };
            wahl(el, ["Ohne Schutz", "Mit Folie"], (i) => { folie = i; mal(); });
            regler(el, { name: "Heiße Tage", min: 0, max: 7, wert: 1, text: (w) => `${w}` }, (w) => { tag = w; mal(); });
            zeile(el, "Schematisch und übertrieben. Betroffen ist in echt vor allem die oberste Schicht.");
          },
        },
      ],
      merk: "Beton trocknet nicht, er reagiert. Der Zement baut das Wasser in winzige Nadeln ein. Die verhaken sich und halten alles zusammen. Ohne Wasser werden sie nicht fertig.",
      frage: { f: "Jemand will, dass frischer Beton schneller hart wird, und föhnt ihn trocken. Was passiert?", a: ["Er wird schneller fest, weil das Wasser weg ist", "Er bleibt schwach, weil den Nadeln Wasser fehlt", "Er wird wieder flüssig, weil ihn die Luft erwärmt"], r: 1, w: "Die Nadeln bestehen zum Teil aus Wasser. Nimmst du es ihnen weg, hören sie auf zu wachsen, bevor sie sich verhaken." },
    },
    {
      titel: "Warum steckt Stahl drin?",
      schritte: [
        {
          h: "Drücken ja, ziehen nein",
          t: ["Press deine Handflächen gegeneinander. Das ist <b>Druck</b>. Jetzt hak die Finger ineinander und zieh. Das ist <b>Zug</b>. Ein Material kann das eine gut vertragen und das andere gar nicht.",
            "Beton ist so ein Fall. Die verhakten Nadeln aus Teil 2 lassen sich kaum zusammendrücken. Beim Ziehen reißen sie aber leicht auseinander. Zug hält Beton nur etwa ein Zehntel so gut aus wie Druck."],
          g(el) {
            let art = 0, k = 4;
            const s = bild(el, 340, 130, "Betonblock wird gedrückt oder gezogen", `<g id="b"></g><g id="p"></g>`), z = zeile(el);
            const mal = () => {
              const ab = art && k > 1, l = 22 + k * 4.4;
              $(s, "#b").innerHTML = ab ? `<path class="fd rand" d="M92 30H158L150 48L162 64L148 82L156 100H92Z"/><path class="fd rand" d="M248 30H188L180 48L192 64L178 82L186 100H248Z"/>` : `<rect x="105" y="30" width="130" height="70" class="fd rand"/>`;
              const h = ab ? 88 : 101, r = 340 - h;
              $(s, "#p").innerHTML = !k ? "" : art ? pfeil(h, 65, h - l, 65, "la sehrfett", 15) + pfeil(r, 65, r + l, 65, "la sehrfett", 15) : pfeil(h - 4 - l, 65, h - 4, 65, "lt sehrfett", 15) + pfeil(r + 4 + l, 65, r + 4, 65, "lt sehrfett", 15);
              z.innerHTML = !k ? "Keine Kraft, nichts passiert." : ab ? "<b>Gerissen.</b> So viel Zug hält er nicht aus." : art ? "So wenig Zug geht gerade noch." : k < 10 ? "Druck macht ihm <b>nichts aus</b>." : "Selbst bei 10 <b>hält er noch</b>. Beim Ziehen war schon nach 1 Schluss.";
            };
            wahl(el, ["Drücken", "Ziehen"], (i) => { art = i; mal(); });
            regler(el, { name: "Kraft", min: 0, max: 10, wert: 4, text: (w) => `${w}` }, (w) => { k = w; mal(); });
            zeile(el, "Vereinfachtes Beispiel: Bei Zug ist über 1 Schluss, bei Druck erst über 10.");
          },
        },
        {
          h: "Beim Biegen passiert beides",
          t: ["Nimm einen Radiergummi, zeichne seitlich ein paar Striche darauf und bieg ihn durch wie eine Hängematte. Schau auf die Striche.",
            "Oben rücken sie zusammen: Dort wird gedrückt. Unten gehen sie auseinander: Dort wird gezogen. In der Mitte ändert sich fast nichts. Wer etwas biegt, drückt und zieht also gleichzeitig, nur an verschiedenen Stellen. Merk dir vor allem: unten Zug."],
          g(el) {
            const s = bild(el, 340, 190, "Radiergummi mit Strichen wird durchgebogen", `<path id="g" class="fp rand"/><path id="l" class="lt"/><path id="o" class="lt sehrfett"/><path id="u" class="la sehrfett"/><g id="p"></g><text id="a" x="170" class="mitte fett"></text><text id="b" x="170" class="mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Biegen", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "gerade" : w < 5 ? "leicht" : "stark") }, (w) => {
              const th = Math.max(0.002, w * 0.13), R = 250 / th, cy = 88 + w * 1.6 - R, p = (u, v) => `${(170 + (R + v) * Math.sin(u * th)).toFixed(1)} ${(cy + (R + v) * Math.cos(u * th)).toFixed(1)}`, N = Array.from({ length: 21 }, (_, i) => i / 20 - 0.5), zug = (v, n = N) => n.map((u) => p(u, v)).join("L");
              setze($(s, "#g"), { d: `M${zug(-28)}L${zug(28, [...N].reverse())}Z` }); setze($(s, "#l"), { d: Array.from({ length: 11 }, (_, i) => `M${p((i - 5) / 11, -28)}L${p((i - 5) / 11, 28)}`).join("") });
              setze($(s, "#o"), { d: w ? `M${zug(-28)}` : "M0 0" }); setze($(s, "#u"), { d: w ? `M${zug(28)}` : "M0 0" });
              const m = 88 + w * 1.6; setze($(s, "#a"), { y: m - 44 }); setze($(s, "#b"), { y: m + 54 }); $(s, "#a").textContent = w ? "Druck" : ""; $(s, "#b").textContent = w ? "Zug" : "";
              $(s, "#p").innerHTML = w ? pfeil(110, m - 50, 138, m - 46, "lt dick") + pfeil(230, m - 50, 202, m - 46, "lt dick") + pfeil(146, m + 49, 112, m + 45, "la dick") + pfeil(194, m + 49, 228, m + 45, "la dick") : "";
              z.innerHTML = w ? "Oben sind die Striche <b>enger</b>, unten <b>weiter</b> auseinander." : "Gerade: Alle Striche haben oben und unten den gleichen Abstand.";
            });
          },
        },
        {
          h: "Deshalb reißt ein Balken unten",
          t: ["Leg jetzt einen Betonbalken auf zwei Stützen und stell Säcke darauf. Er biegt sich durch, so wenig, dass du es kaum siehst. Trotzdem passiert dasselbe wie beim Radiergummi.",
            "Oben wird gedrückt, das hält er locker aus. Unten wird gezogen, und das kann Beton nicht. Also beginnt der Riss unten, wandert nach oben, und der Balken bricht plötzlich durch."],
          g(el) {
            const s = bild(el, 340, 196, "Betonbalken auf zwei Stützen, mit Säcken belastet", `<g class="zu"></g><g id="b"></g>`), z = zeile(el);
            regler(el, { name: "Last", min: 0, max: 6, wert: 1, text: (w) => `${w} ${w === 1 ? "Sack" : "Säcke"}` }, (w) => { $(s, "#b").innerHTML = balken(w, 0); z.innerHTML = w < 2 ? "Noch hält er. Leg mehr Säcke drauf." : w < 5 ? "Der Riss <b>beginnt unten</b> und wandert hinauf." : "<b>Gebrochen.</b> Der Zug unten war zu groß."; });
            zeile(el, "Vereinfachtes Beispiel, die Durchbiegung ist stark übertrieben.");
          },
        },
        {
          h: "Stahl übernimmt den Zug",
          t: ["Was verträgt Zug besonders gut? Stahl, das kennst du vom Abschleppseil. Man legt also Stahlstäbe in die Form und gießt den Beton rundherum. Wichtig ist die Stelle: unten, wo gezogen wird.",
            "Jetzt teilen sich die zwei die Arbeit. Der Beton hält oben den Druck, der Stahl unten den Zug. Damit der Stab nicht herausrutscht, hat er Rippen, in denen sich der Beton festhält. Das Ganze heißt <b>Stahlbeton</b>."],
          g(el) {
            let lage = 0, last = 4;
            const s = bild(el, 340, 196, "Balken ohne Stahl, mit Stahl oben oder mit Stahl unten", `<g class="zu"></g><g id="b"></g>`), z = zeile(el);
            const mal = () => { $(s, "#b").innerHTML = balken(last, lage); z.innerHTML = lage === 2 ? (last > 4 ? "Unten entstehen feine Risse, aber der <b>Stahl hält</b> alles zusammen." : "Der Stahl liegt <b>dort, wo gezogen wird</b>.") : last > 4 ? (lage ? "<b>Gebrochen.</b> Oben nützt der Stahl nichts, gerissen ist es unten." : "<b>Gebrochen.</b> Unten hat niemand den Zug gehalten.") : lage ? "Der Stahl liegt oben. Hilft er dort? Leg mehr Säcke drauf." : "Ohne Stahl. Leg mehr Säcke drauf."; };
            wahl(el, ["Ohne", "Oben", "Unten"], (i) => { lage = i; mal(); });
            regler(el, { name: "Last", min: 0, max: 10, wert: 4, text: (w) => `${w} ${w === 1 ? "Sack" : "Säcke"}` }, (w) => { last = w; mal(); });
            zeile(el, "Vereinfachtes Beispiel. Die dicke Linie im Balken ist der Stahl.");
          },
        },
        {
          h: "Der Haken: viel CO2",
          t: ["Erst mit Stahl wurden weite Brücken und hohe Häuser aus Beton möglich. Darum wird so viel davon gebaut. Der Preis dafür ist CO2, ein Gas, das die Erde erwärmt.",
            "Schuld ist vor allem der Zement. Beim Brennen entweicht CO2 aus dem Kalkstein selbst, das sind rund 60 Prozent. Der Rest kommt vor allem vom Heizen. Ein sauberer Ofen allein löst das Problem also nicht. Auf Zement entfallen bis zu 8 Prozent des weltweiten CO2-Ausstoßes."],
          g(el) {
            const s = bild(el, 340, 208, "Zementofen mit zwei Wolken, eine aus dem Stein und eine aus dem Feuer", `<g class="zu"></g>${ofen(98)}${[[130, 139, 9], [150, 137, 10], [172, 138, 9], [192, 139, 9], [212, 138, 8], [140, 122, 8], [161, 120, 9], [182, 121, 9], [202, 123, 8], [172, 105, 8]].map(([x, y, g], i) => stein(x + 8, y, g, i + 5, i % 3 === 1 ? "fp rand voll" : "fc rand voll")).join("")}<g id="f"></g><path class="lt dick" d="M10 198H330"/><path class="lt dick punktiert" d="M118 108Q82 106 70 84"/>${wolke(67, 54, 1.36)}${T(64, 52, "60 %", "mitte fett")}${T(64, 67, "aus dem Stein", "klein mitte")}<g id="w"><path class="lt dick punktiert" d="M242 178Q288 168 290 88"/>${wolke(287, 62, 1.1)}${T(284, 57, "40 %", "mitte fett")}${T(284, 71, "vom Heizen", "klein mitte")}</g>`);
            const z = zeile(el);
            wahl(el, ["Mit Feuer", "Sauber geheizt"], (i) => {
              $(s, "#f").innerHTML = i ? `<path class="lc fett" d="M126 180L136 168L148 190L160 168L172 190L184 168L196 190L208 168L220 190L230 178"/>` : [132, 163, 194, 225].map((x, j) => flamme(x, 194, j % 2 ? 0.72 : 0.84)).join(""); setze($(s, "#w"), { opacity: i ? 0 : 1 });
              z.innerHTML = i ? "Die Wolke vom Heizen ist weg. Das CO2 <b>aus dem Stein bleibt</b>." : "Hier brennt Kohle oder Abfall: <b>zwei Quellen</b> von CO2.";
            });
            zeile(el, "Vereinfacht und gerundet. Man versucht daher auch, mit weniger gebranntem Kalk auszukommen oder das Gas aufzufangen.");
          },
        },
      ],
      paare: [["Zement", "Gebrannter, gemahlener Kalkstein und Ton"], ["Nadeln", "Entstehen aus Zement und Wasser, verhaken sich"], ["Druck", "Hält Beton von allein sehr gut aus"], ["Zug", "Dafür legt man Stahl in den Beton"]],
      merk: "Beton verträgt Druck sehr gut, Zug fast gar nicht. Biegt sich ein Balken, wird er unten gezogen. Genau dort liegt der Stahl und hält ihn zusammen.",
      frage: { f: "Ein Balkon ragt aus der Hauswand, sein freies Ende hängt ein wenig nach unten. Wo braucht er den Stahl?", a: ["Oben, weil er dort gedehnt wird", "Unten, so wie beim Balken auf zwei Stützen", "Überall gleich viel, die Stelle ist egal"], r: 0, w: "Halt den Radiergummi an einem Ende fest und drück das andere hinunter: Jetzt gehen die Striche oben auseinander. Der Stahl gehört immer dorthin, wo gezogen wird." },
    },
  ],
  quellen: [
    ["Baunetz Wissen: Wasserzementwert", "https://www.baunetzwissen.de/beton/fachwissen/herstellung/wasserzementwert-150934"],
    ["InformationsZentrum Beton: Zement (Rohstoffe, Brennen, Festigkeit nach Tagen)", "https://beton.org/fileadmin/beton-org/media/Dokumente/PDF/Service/Zementmerkbl%C3%A4tter/B1_Zement_2024-10.pdf"],
    ["Sanier.de: Hydratation von Beton", "https://www.sanier.de/wissen/hydratation-von-beton"],
    ["Chemie.de: Stahlbeton", "https://www.chemie.de/lexikon/Stahlbeton.html"],
    ["Baunetz Wissen: Betonherstellung und Klimaschutz", "https://www.baunetzwissen.de/beton/fachwissen/herstellung/betonherstellung-und-klimaschutz-7229519"],
    ["Wasser pro Sack Zement: eigene Rechnung mit 40 Prozent", ""],
  ],
};
