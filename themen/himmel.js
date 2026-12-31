import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, kurve, wuerfel, grenze, T } from "../grafik.js";

// Echte Lichtfarben: Näherung für die Wellenlänge in Nanometern
const STUFEN = [[410, 150, 84, 255], [450, 62, 128, 255], [490, 40, 190, 230], [530, 60, 200, 90], [580, 255, 214, 40], [610, 255, 146, 36], [650, 240, 58, 44], [680, 214, 34, 34]];
const farbe = (nm) => { const i = Math.max(0, Math.min(STUFEN.length - 2, STUFEN.findIndex((s) => s[0] >= nm) - 1)), [a, b] = [STUFEN[i], STUFEN[i + 1]], t = (nm - a[0]) / (b[0] - a[0]); return `rgb(${[1, 2, 3].map((k) => Math.round(a[k] + (b[k] - a[k]) * t)).join(",")})`; };
const ALL = "#0E1220", mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;
const strahl = (x1, y1, x2, y2, f, d = 2.4, mehr = "") => `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${f}" stroke-width="${d}" stroke-linecap="round" fill="none" ${mehr}/>`;

export const karte = {
  id: "himmel", kat: "weltall", titel: "Warum ist der Himmel blau?", kurz: "Himmelsblau",
  deckel: `<circle cx="100" cy="100" r="82" fill="#3E8DEB"/><path fill="#8FC4FA" d="M22 126A82 82 0 0 0 178 126Q100 100 22 126Z"/><circle cx="68" cy="66" r="24" fill="#FFD54A"/><path fill="#fff" d="M80 142a19 19 0 0 1 2-38 27 27 0 0 1 51-8 23 23 0 0 1 14 46Z"/><circle cx="100" cy="100" r="82" class="lt"/>`,
};

export default {
  einstieg: "Sonnenlicht ist weiß, Luft ist durchsichtig, und das All dahinter ist schwarz. Woher kommt dann das Blau? Die Antwort erklärt auch gleich, warum die Sonne am Abend rot wird.",
  schaetz: { f: "Wie viel Mal so stark wirft Luft blaues Licht zur Seite wie rotes?", min: 1, max: 20, schritt: 1, r: 4, e: "Mal", w: "Rund viermal. Kurze Wellen werden viel stärker abgelenkt als lange, und Blau hat kurze Wellen." },
  schritte: [
    {
      h: "Weißes Licht ist bunt",
      t: ["Im weißen Sonnenlicht stecken alle Farben des Regenbogens. Ein Prisma, also ein geschliffenes Stück Glas, zieht sie auseinander. Regentropfen können das auch, dann siehst du einen Regenbogen.",
        "Licht ist eine Welle, und jede Farbe hat ihre eigene Länge. Rot schwingt in langen Wellen, etwa 650 Nanometer, Blau in kurzen, etwa 450. Ein Nanometer ist ein Millionstel Millimeter. Tipp die Farben an."],
      g(el) {
        const d = [["Rot", 650, "lange Wellen, etwa 650 Nanometer"], ["Orange", 610, "ein bisschen kürzer als Rot"], ["Gelb", 580, "liegt in der Mitte"], ["Grün", 530, "auch noch mittellang"], ["Blau", 450, "kurze Wellen, etwa 450 Nanometer"], ["Violett", 410, "die kürzesten Wellen, die wir sehen"]]; let an = 4;
        const s = bild(el, 340, 214, "Ein Prisma zerlegt weißes Licht in Farben", `<g class="zu"></g><rect width="340" height="214" rx="8" fill="${ALL}"/>
          ${d.map(([, nm], i) => `<path class="b" fill="${farbe(nm)}" d="M112 ${62 + i * 1.5}L340 ${14 + i * 22}V${36 + i * 22}L112 ${63.5 + i * 1.5}Z"/>`).join("")}
          <path d="M0 96L76 70" stroke="#fff" stroke-width="7"/><path d="M76 70L122 68" stroke="#fff" stroke-width="7" opacity=".55"/><path d="M96 22L146 112H46Z" fill="#fff" fill-opacity=".2" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M0 154H340" stroke="#fff" stroke-opacity=".3"/><path id="w" fill="none" stroke-width="4"/><path id="m" fill="none" stroke="#fff" stroke-width="1.8"/>`);
        const z = zeile(el), nimm = (i) => {
          an = i; $$(s, ".b").forEach((b, j) => setze(b, { opacity: i === j ? 1 : 0.38 })); setze($(s, "#w"), { stroke: farbe(d[i][1]) });
          const l = d[i][1] / 7; setze($(s, "#m"), { d: `M${170 - l / 2} 200V210M${170 - l / 2} 205H${170 + l / 2}M${170 + l / 2} 200V210` });
          z.innerHTML = `<b>${d[i][0]}:</b> ${d[i][2]}.`;
        };
        tippbar(s, ".b", nimm); nimm(4);
        lauf(el, (t) => { const l = d[an][1] / 7; setze($(s, "#w"), { d: kurve((x) => 178 - 15 * Math.sin(((x - 170 - t * 30) / l) * 2 * Math.PI), -4, 344, 150) }); });
        zeile(el, "Der weiße Strich zeigt eine Wellenlänge, stark vergrößert. Schematisch.");
      },
    },
    {
      h: "Luft wirft Blau zur Seite",
      t: ["Auf dem Weg zu dir trifft das Licht auf Luftteilchen, vor allem Stickstoff und Sauerstoff. Die sind viel kleiner als die Lichtwellen. Je kürzer die Welle, desto eher wird sie dabei zur Seite geworfen.",
        "Blau wird so rund viermal so stark abgelenkt wie Rot. Es springt kreuz und quer durch die Luft und kommt am Ende aus allen Richtungen bei dir an. Das nennt man Rayleigh-Streuung."],
      g(el) {
        const r = wuerfel(29), rang = Array.from({ length: 20 }, (_, i) => (i * 7 + 3) % 20), teil = rang.map((_, i) => [70 + r() * 190, 14 + i * 9.6, r() * 180, (r() * 1.3 + 0.35) * (r() > 0.5 ? 1 : -1) + (r() > 0.6 ? Math.PI : 0)]);
        const s = bild(el, 340, 210, "Zwanzig Lichtstrahlen treffen auf Luftteilchen", `<g class="zu"></g><rect width="340" height="210" rx="8" fill="${ALL}"/><g id="l"></g>${teil.map(([x, y, w]) => `<g transform="translate(${x.toFixed(1)} ${y}) rotate(${w.toFixed(0)})" fill="#C9D2E6" stroke="${ALL}"><circle cx="-2.8" r="3.6"/><circle cx="2.8" r="3.6"/></g>`).join("")}`);
        const z = zeile(el);
        regler(el, { name: "Wellenlänge", min: 430, max: 670, schritt: 10, wert: 650, text: (w) => `${w} nm` }, (w) => {
          const n = Math.round(13 * (450 / w) ** 4), f = farbe(w);
          $(s, "#l").innerHTML = teil.map(([x, y, , a], i) => (rang[i] < n ? strahl(0, y, x, y, f) + strahl(x, y, x + 400 * Math.cos(a), y + 400 * Math.sin(a), f, 2.4) : strahl(0, y, 340, y, f))).join("");
          z.innerHTML = `<b>${n} von 20</b> Strahlen werden abgelenkt. ${n < 4 ? "Rot geht fast ungestört durch." : n > 11 ? "Blau verteilt sich in alle Richtungen." : ""}`;
        });
        zeile(el, "Vereinfachtes Beispiel. Das Verhältnis folgt der Formel von Lord Rayleigh.");
      },
    },
    {
      h: "Am Abend bleibt nur Rot übrig",
      t: ["Steht die Sonne hoch, ist der Weg durch die Luft kurz. Am Abend kommt das Licht flach herein und muss durch viel mehr Luft, direkt am Horizont rund 40-mal so viel wie von ganz oben.",
        "Unterwegs geht das Blau fast ganz verloren. Es wird zur Seite gestreut und färbt anderswo den Himmel. Bei dir kommen vor allem Orange und Rot an. Schieb die Sonne hinunter."],
      g(el) {
        const px = 208, py = 176, R = 420, D = 40, zuf = wuerfel(5), streu = Array.from({ length: 16 }, () => [zuf(), zuf() * 6.28]);
        const s = bild(el, 340, 204, "Weg des Sonnenlichts durch die Lufthülle", `<g class="zu"></g><rect width="340" height="204" rx="8" fill="${ALL}"/><circle cx="${px}" cy="${py + R}" r="${R + D}" fill="#3F8CF0" fill-opacity=".42"/><g id="b"></g><defs><linearGradient id="himmel-weg" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset="1"/></linearGradient><linearGradient id="himmel-blick" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset="1"/></linearGradient></defs>
          <path id="a" stroke="#fff" stroke-width="5" fill="none"/><path id="w" stroke="url(#himmel-weg)" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${px}" cy="${py + R}" r="${R}" class="fb rand"/><path d="M${px} ${py}V${py - 10}M${px - 4} ${py - 7}H${px + 4}" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="${px}" cy="${py - 14}" r="4" fill="#fff"/>
          <rect x="230" y="10" width="100" height="92" rx="6" fill="url(#himmel-blick)"/><circle id="o" cx="280" r="10"/><path d="M230 90Q250 80 270 88T310 84T330 90V96Q330 102 324 102H236Q230 102 230 96Z" fill="#22304A"/><rect x="230" y="10" width="100" height="92" rx="6" fill="none" stroke="#fff" stroke-width="2"/>${T(280, 119, "Dein Blick", "klein mitte aufnacht")}${T(10, 22, "Weltall", "klein aufnacht")}`);
        const z = zeile(el);
        regler(el, { name: "Sonnenhöhe", min: 0, max: 60, wert: 5, text: (w) => `${60 - w}°` }, (w) => {
          const h = 60 - w, v = (h * Math.PI) / 180, c = Math.cos(v), n = Math.sin(v), lang = (r, d) => Math.sqrt((r * n) ** 2 + 2 * r * d + d * d) - r * n;
          const weg = lang(R, D), X = lang(6371, 8) / 8, ex = px - weg * c, ey = py - 8 - weg * n, ax = px, ay = py - 8;
          const sonne = [255, Math.round(255 * Math.exp((-0.045 * X) / 2.2)), Math.round(255 * Math.exp((-0.17 * X) / 2.2))], f = `rgb(${sonne})`, t = grenze(1 - h / 22, 0, 1) ** 1.6;
          setze($(s, "#a"), { d: `M${ex - 300 * c} ${ey - 300 * n}L${ex} ${ey}` }); setze($(s, "#w"), { d: `M${ex} ${ey}L${ax} ${ay + 0.01}` });
          setze($(s, "#himmel-weg"), { x1: ex, y1: ey, x2: ax, y2: ay }); setze($$(s, "#himmel-weg stop")[1], { "stop-color": f });
          const st = $$(s, "#himmel-blick stop"); setze(st[0], { "stop-color": mix([58, 136, 236], [62, 84, 140], t) }); setze(st[1], { "stop-color": mix([168, 212, 255], [255, 150, 78], t) });
          setze($(s, "#o"), { cy: 84 - h, fill: f });
          $(s, "#b").innerHTML = streu.slice(0, Math.round(weg / 12)).map(([p, a]) => { const x = ex + p * weg * c * 0.92, y = ey + p * weg * n * 0.92; return strahl(x, y, x + 24 * Math.cos(a), y + 24 * Math.sin(a), "#7FB6FF", 2.4); }).join("");
          z.innerHTML = X > 1.35 ? `Der Weg durch die Luft ist <b>${X < 10 ? "rund" : "etwa"} ${X > 15 ? Math.round(X / 5) * 5 : Math.round(X)}-mal</b> so lang wie von ganz oben.${h < 6 ? " Das Blau ist fast weg." : ""}` : "Kurzer Weg durch die Luft, die Sonne ist <b>fast weiß</b>.";
        });
        zeile(el, "Lufthülle stark übertrieben gezeichnet, Farben schematisch.");
      },
    },
    {
      h: "Violett geht unter, Wolken bleiben weiß",
      t: ["Violett hat noch kürzere Wellen als Blau und wird noch stärker gestreut. Trotzdem ist der Himmel nicht violett. Die Sonne schickt weniger davon, und unser Auge ist für Violett weniger empfindlich als für Blau.",
        "Wolken bestehen aus Wassertropfen, und die sind viel größer als Luftteilchen. Sie werfen alle Farben ungefähr gleich stark zurück. Zusammen ergibt das wieder Weiß, deshalb stehen am blauen Himmel weiße Wolken."],
      g(el) {
        const ort = [[34, 40], [86, 66], [74, 153]], lx = 250, ly = 94, lr = 80, F = [650, 580, 450, 410].map(farbe);
        const weg = (n, r0, fs, d) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283 + 0.4; return strahl(lx + r0 * Math.cos(a), ly + r0 * Math.sin(a), lx + 100 * Math.cos(a), ly + 100 * Math.sin(a), fs[i % fs.length], d); }).join("");
        const ein = F.map((f, i) => strahl(lx - 100, ly - 12 + i * 8, lx, ly - 12 + i * 8, f, 3.6)).join("");
        const inhalt = [
          `${ein}${F.slice(0, 2).map((f, i) => strahl(lx, ly - 12 + i * 8, lx + 100, ly - 12 + i * 8, f, 3.6)).join("")}${weg(9, 4, [F[2], F[2], F[3]], 3)}<circle cx="${lx - 7}" cy="${ly}" r="10" fill="#C9D2E6" stroke="${ALL}" stroke-width="2"/><circle cx="${lx + 7}" cy="${ly}" r="10" fill="#C9D2E6" stroke="${ALL}" stroke-width="2"/>`,
          `${ein}${weg(16, 30, F, 3.6)}<circle cx="${lx}" cy="${ly}" r="38" fill="#BFE0FF" stroke="#fff" stroke-width="2.5"/><path d="M${lx - 20} ${ly - 12}Q${lx - 14} ${ly - 24} ${lx - 2} ${ly - 26}" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>`,
          `${[-22, -11, 0, 11].map((d) => strahl(lx - 100, ly + d, lx + 16, ly + d * 0.3, F[2], 4.5)).join("")}${strahl(lx - 100, ly + 22, lx + 16, ly + 6, F[3], 2)}<path d="M${lx - 6} ${ly}Q${lx + 24} ${ly - 46} ${lx + 74} ${ly - 30}V${ly + 30}Q${lx + 24} ${ly + 46} ${lx - 6} ${ly}Z" fill="#fff" fill-opacity=".92"/><ellipse cx="${lx + 17}" cy="${ly}" rx="12" ry="21" fill="#4A7F5E"/><ellipse cx="${lx + 14}" cy="${ly}" rx="6" ry="11" fill="${ALL}"/><path d="M${lx - 10} ${ly - 2}Q${lx + 22} ${ly - 54} ${lx + 78} ${ly - 36}M${lx - 10} ${ly + 2}Q${lx + 22} ${ly + 50} ${lx + 78} ${ly + 34}" stroke="#E8B58E" stroke-width="7" stroke-linecap="round" fill="none"/>`];
        const s = bild(el, 340, 196, "Himmel, Wolke und Auge unter der Lupe", `<defs><clipPath id="himmel-lupe"><circle cx="${lx}" cy="${ly}" r="${lr}"/></clipPath></defs><rect x="0" y="6" width="160" height="176" rx="8" fill="#4C97EE"/><path d="M0 150Q80 128 160 154V174Q160 182 152 182H8Q0 182 0 174Z" fill="#3B7A4B"/><path fill="#fff" d="M62 84a14 14 0 0 1 2-28 21 21 0 0 1 40-6 17 17 0 0 1 8 34Z"/><circle cx="74" cy="153" r="8" fill="#F1C7A4"/><path d="M62 182V174a12 12 0 0 1 24 0V182Z" fill="#22304A"/>
          <path id="v" class="lt"/><circle id="k" r="13" class="lt dick"/><circle cx="${lx}" cy="${ly}" r="${lr}" fill="${ALL}"/><g id="i" clip-path="url(#himmel-lupe)"></g><circle cx="${lx}" cy="${ly}" r="${lr}" class="lt fett"/>`);
        const z = zeile(el);
        wahl(el, ["Luft", "Wolke", "Auge"], (i) => {
          const [x, y] = ort[i], w = Math.atan2(ly - y, lx - x), dx = lx - x, dy = ly - y, dd = Math.hypot(dx, dy), q = Math.asin((lr - 13) / dd), tan = (v, r) => [Math.sin(v) * r, -Math.cos(v) * r];
          $(s, "#i").innerHTML = inhalt[i]; setze($(s, "#k"), { cx: x, cy: y });
          const [a, b] = [w - q, w + q], [p1, p2] = [tan(a, 1), tan(b, -1)];
          setze($(s, "#v"), { d: `M${x + p1[0] * 13} ${y + p1[1] * 13}L${lx + p1[0] * lr} ${ly + p1[1] * lr}M${x + p2[0] * 13} ${y + p2[1] * 13}L${lx + p2[0] * lr} ${ly + p2[1] * lr}` });
          z.innerHTML = ["Winzige Luftteilchen werfen vor allem <b>Blau und Violett</b> zur Seite.", "Große Wassertropfen verteilen <b>alle Farben</b>. Das ergibt Weiß.", "Wenig Violett kommt an, und das Auge sieht <b>Blau besser</b>."][i];
        });
        zeile(el, "Schematisch, Teilchen und Tropfen sind nicht im selben Maßstab.");
      },
    },
  ],
  paare: [["Blaues Licht", "kurze Wellen, wird stark gestreut"], ["Rotes Licht", "lange Wellen, kommt meist gerade durch"], ["Wolken", "große Tropfen, die alle Farben verteilen"], ["Abendrot", "langer Weg des Lichts durch die Luft"]],
  merk: "Luft wirft blaues Licht rund viermal so stark zur Seite wie rotes. Tagsüber kommt dieses Blau von überall, am Abend bleibt vom direkten Sonnenlicht vor allem Rot übrig.",
  frage: { f: "Der Mond hat keine Luft. Wie sieht dort der Himmel bei Tag aus?", a: ["Blau, so wie bei uns", "Rot, so wie am Abend", "Schwarz, trotz Sonne"], r: 2, w: "Ohne Luft gibt es nichts, was das Licht zur Seite wirft. Neben der Sonne bleibt es schwarz." },
  quellen: [["H. Joachim Schlichting: Rote Sonne, blaue Berge (PDF)", "https://www.uni-muenster.de/imperia/md/content/fachbereich_physik/didaktik_physik/publikationen/rote_sonne_phiuz6_2005.pdf"], ["Spektrum: Warum ist der Himmel blau?", "https://www.spektrum.de/frage/warum-ist-der-himmel-blau/1223163"], ["Wikipedia (englisch): Luftweg am Horizont, rund 38- bis 40-mal", "https://en.wikipedia.org/wiki/Air_mass_(astronomy)"], ["Streuverhältnis: eigene Rechnung nach Rayleigh, (650/450)⁴ ist rund 4,4", ""], ["Weglängen in der Grafik: eigene Rechnung mit gleichmäßiger Lufthülle", ""]],
};
