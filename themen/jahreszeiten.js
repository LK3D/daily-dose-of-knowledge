import { $, $$, bild, zeile, regler, wahl, setze, zahl, tippbar, T } from "../grafik.js";

const BOGEN = Math.PI / 180, NEIGUNG = 23.4 * BOGEN;
const MONATE = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
// Tageslänge in Stunden am 21. des Monats m (1 bis 12, auch dazwischen), ohne Lichtbrechung in der Luft
const tag = (breite, m) => {
  const d = Math.asin(Math.sin(NEIGUNG) * Math.sin(30 * (m - 3) * BOGEN)), k = -Math.tan(breite * BOGEN) * Math.tan(d);
  return (24 / Math.PI) * Math.acos(Math.min(1, Math.max(-1, k)));
};

export const karte = {
  id: "jahreszeiten", kat: "weltall", titel: "Warum ist es im Winter kalt?", kurz: "Jahreszeiten",
  deckel: `<circle cx="46" cy="152" r="20" class="fc rand"/><path class="lc sehrfett" d="M46 121V114M68 130L72 126M77 152H82M68 174L73 179M46 183V190M24 174L19 179M15 152H8M24 130L19 125"/><path class="lt sehrfett" d="M159 12L88 173"/><circle cx="124" cy="92" r="61" class="fnacht rand"/><path class="fb rand" d="M87.4 43.200A61 61 0 0 0 160.6 140.800Z"/><path class="fp rand" d="M116 31.500Q132 60 173 56A61 61 0 0 0 116 31.500Z"/><path class="lt sehrfett" d="M148.5 36L159 12"/>`,
};

export default {
  einstieg: "Im Jänner ist die Erde der Sonne näher als im Juli, und trotzdem frierst du genau dann. Schuld ist eine Schieflage, die du mit einer Taschenlampe nachstellen kannst.",
  schaetz: { f: "Wie hoch steht die Sonne in Österreich am 21. Dezember zu Mittag? Ganz oben wären 90 Grad.", min: 0, max: 90, schritt: 1, r: 19, e: "Grad", w: "Nur rund 19 Grad. Am 21. Juni sind es rund 66 Grad, also mehr als dreimal so viel." },
  schritte: [
    {
      h: "Am Abstand liegt es nicht",
      t: ["Die Erdbahn ist kein perfekter Kreis. Anfang Jänner trennen uns rund 147 Millionen Kilometer von der Sonne, Anfang Juli sind es 152. Dadurch bekommt die Erde im Jänner sogar rund 7 Prozent mehr Sonnenenergie.",
        "Wäre der Abstand entscheidend, müsste im Jänner auf der ganzen Welt zugleich Sommer sein. In Australien ist dann tatsächlich Sommer, bei uns nicht. Es muss also etwas anderes dahinterstecken."],
      g(el) {
        const d = [["Anfang Jänner", 20, 147, 107, "am nächsten bei der Sonne. Und bei uns ist <b>Winter</b>."], ["Anfang Juli", 319, 152, 100, "am weitesten weg. Und bei uns ist <b>Sommer</b>."]];
        const s = bild(el, 340, 196, "Erde im Jänner und im Juli, Abstand zur Sonne maßstäblich", `<ellipse cx="169.6" cy="62" rx="149.6" ry="38" class="ld punktiert"/><path id="l" class="la fett"/><circle cx="167" cy="62" r="17" class="fc rand"/><text id="t" y="50" class="mitte fett hof"></text>
          <g class="e"><rect x="0" y="8" width="66" height="118" fill="transparent"/><circle cx="20" cy="62" r="12" class="rand k"/><circle cx="24" cy="114" r="11" class="fp rand"/><circle cx="24" cy="97" r="7.5" class="fp rand"/><path class="fl" d="M17 90H31V88H28V81H20V88H17Z"/>${T(6, 24, "Jänner", "")}</g>
          <g class="e"><rect x="274" y="8" width="66" height="118" fill="transparent"/><circle cx="319" cy="62" r="12" class="rand k"/><path class="fc rand" d="M307 101H325L316 125Z"/><path class="fa rand" d="M305 101A11 11 0 0 1 327 101Z"/>${T(334, 24, "Juli", "ende")}</g>
          ${d.map(([, , , e], i) => `<rect x="10" y="${136 + i * 30}" width="${e * 3}" height="24" class="rand b"/><text x="18" y="${153 + i * 30}" class="">Sonnenenergie: ${e} %</text>`).join("")}`);
        const z = zeile(el), nimm = (i) => {
          const [wann, x, km, , was] = d[i];
          setze($(s, "#l"), { d: `M${i ? 184 : 150} 62H${i ? x - 12 : x + 12}` }); setze($(s, "#t"), { x: i ? 246 : 92 }); $(s, "#t").textContent = `${km} Mio. km`;
          $$(s, ".k").forEach((c, j) => setze(c, { class: `${i === j ? "fb" : "fd"} rand k` }));
          $$(s, ".b").forEach((c, j) => { setze(c, { class: `${i === j ? "fc" : "fd"} rand b` }); setze(c.nextElementSibling, { class: i === j ? "aufc fett" : "" }); });
          z.innerHTML = `${wann}: ${was}`;
        };
        tippbar(s, ".e", nimm); nimm(0);
        zeile(el, "Tipp auf die beiden Erden. Die Abstände sind maßstäblich, die Größen nicht.");
      },
    },
    {
      h: "Die Erde steht schief",
      t: ["Die Erdachse ist um 23,4 Grad gekippt. Auf dem Weg um die Sonne zeigt sie immer in dieselbe Richtung. Zieh die Erde einmal durchs Jahr und schau, wohin sich die obere Hälfte neigt.",
        "Im Juni ist die Nordhalbkugel der Sonne zugeneigt, im Dezember ist sie weggekippt. Auf der Südhalbkugel ist es genau umgekehrt. Deshalb fällt Weihnachten in Australien in den Sommer."],
      g(el) {
        const R = 132, r = 34, my = 116, blick = 30 * BOGEN, breite = 47.5 * BOGEN;
        // Raum: x nach rechts, y nach hinten, z nach oben. Die Achse kippt nach rechts, dort steht die Erde im Dezember.
        const sicht = ([x, y, z]) => [x * r, -(z * Math.cos(blick) + y * Math.sin(blick)) * r, z * Math.sin(blick) - y * Math.cos(blick)];
        const achse = [Math.sin(NEIGUNG), 0, Math.cos(NEIGUNG)], quer = [Math.cos(NEIGUNG), 0, -Math.sin(NEIGUNG)];
        const kreis = (b) => { let o = "", an = false; for (let k = 0; k <= 72; k++) { const w = k * 5 * BOGEN, p = [0, 1, 2].map((i) => Math.sin(b) * achse[i] + Math.cos(b) * (Math.cos(w) * quer[i] + (i === 1 ? Math.sin(w) : 0))), [x, y, t] = sicht(p); if (t > 0) { o += `${an ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; an = true; } else an = false; } return o; };
        const [ax, ay] = sicht(achse), s = bild(el, 340, 230, "Die schiefe Erde kreist um die Sonne", `<ellipse cx="170" cy="${my}" rx="${R}" ry="${R * Math.sin(blick)}" class="ld punktiert"/><circle cx="170" cy="${my}" r="21" class="fc rand"/>
          <g id="e"><path class="lt fett" d="M${-ax * 1.5} ${-ay * 1.5}L${ax * 1.5} ${ay * 1.5}"/><circle r="${r}" class="fnacht"/><path id="t" class="fb"/><path class="lp" d="${kreis(0)}"/><path class="lp punktiert" d="${kreis(breite)}"/><circle r="${r}" class="lt"/><path class="lt fett" d="M${ax} ${ay}L${ax * 1.5} ${ay * 1.5}"/><circle id="o" r="5" class="fa rand voll"/></g>`);
        const z = zeile(el);
        regler(el, { name: "Monat", min: 0, max: 11, wert: 0, text: (w) => MONATE[(w + 11) % 12] }, (w) => {
          const v = w * 30 * BOGEN, son = [-Math.cos(v), -Math.sin(v), 0], [sx, sy, st] = sicht(son), k = Math.abs(st) * r;
          setze($(s, "#e"), { transform: `translate(${170 + R * Math.cos(v)} ${my - R * Math.sin(v) * Math.sin(blick)})` });
          setze($(s, "#t"), { d: `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${k} ${r} 0 0 ${st > 0 ? 1 : 0} 0 ${-r}Z`, transform: `rotate(${Math.atan2(sy, sx) / BOGEN})` });
          const a = son[0] * quer[0], b = son[1], l = Math.hypot(a, b), p = [0, 1, 2].map((i) => Math.sin(breite) * achse[i] + (Math.cos(breite) * (a * quer[i] + (i === 1 ? b : 0))) / l), [ox, oy, ot] = sicht(p);
          setze($(s, "#o"), { cx: ox, cy: oy, opacity: ot > 0 ? 1 : 0 });
          const n = -Math.cos(v);
          z.innerHTML = Math.abs(n) < 0.1 ? "Beide Hälften bekommen <b>gleich viel Licht</b>." : n > 0 ? "Der Norden neigt sich <b>zur Sonne hin</b>. Warme Jahreshälfte bei uns." : "Der Norden neigt sich <b>von der Sonne weg</b>. Kalte Jahreshälfte bei uns.";
        });
        zeile(el, "Der Punkt ist Österreich zu Mittag. Größen und Abstände sind nicht maßstäblich.");
      },
    },
    {
      h: "Flaches Licht wärmt weniger",
      t: ["Leuchte mit einer Taschenlampe gerade auf den Tisch: ein kleiner, heller Fleck. Hältst du sie schräg, wird der Fleck länger und dunkler. Es ist gleich viel Licht, aber auf mehr Fläche verteilt.",
        "Genau das macht die Sonne mit uns. In Österreich steht sie am 21. Juni zu Mittag rund 66 Grad hoch, am 21. Dezember nur rund 19. Jeder Quadratmeter Boden bekommt dann nur gut ein Drittel so viel Licht."],
      g(el) {
        const cx = 214, y = 164, b = 58, weit = 152;
        const s = bild(el, 340, 214, "Schräges Sonnenlicht verteilt sich auf mehr Boden", `<rect x="0" y="${y}" width="340" height="16" class="fd"/><path id="s" class="fc zart"/><g id="l"></g><rect id="f" y="${y}" height="16" class="fc rand"/><path class="lt dick" d="M0 ${y}H340"/><path id="w" class="lt"/><g id="o"><circle r="${b / 2}" class="fc rand"/>${T(0, 5, "1 m²", "mitte aufc fett")}</g><path id="m" class="lt"/><text id="t" x="${cx}" y="208" class="mitte fett"></text>`);
        const z = zeile(el);
        regler(el, { name: "Sonnenhöhe", min: 19, max: 66, wert: 66, text: (w) => `${w}°` }, (w) => {
          const v = w * BOGEN, c = Math.cos(v), n = Math.sin(v), halb = b / 2 / n, ox = cx - weit * c, oy = y - weit * n;
          const oben = (q) => [ox + q * n, oy - q * c], unten = (q) => cx + q / n;
          setze($(s, "#s"), { d: `M${oben(-b / 2).join(" ")}L${oben(b / 2).join(" ")}L${unten(b / 2)} ${y}L${unten(-b / 2)} ${y}Z` });
          $(s, "#l").innerHTML = [-2, -1, 0, 1, 2].map((i) => { const q = i * 12, [x, h] = oben(q); return `<path class="lc dick" d="M${x} ${h}L${unten(q)} ${y}"/>`; }).join("");
          setze($(s, "#f"), { x: cx - halb, width: 2 * halb }); setze($(s, "#o"), { transform: `translate(${ox} ${oy})` });
          setze($(s, "#w"), { d: `M${cx - 46} ${y}A46 46 0 0 1 ${cx - 46 * c} ${y - 46 * n}` });
          setze($(s, "#m"), { d: `M${cx - halb} 186V194M${cx - halb} 190H${cx + halb}M${cx + halb} 186V194` });
          $(s, "#t").textContent = `${zahl(1 / n, 1)} m² Boden`;
          z.innerHTML = `Ein Lichtbündel von 1 m² beleuchtet <b>${zahl(1 / n, 1)} m²</b> Boden.${w > 64 ? " So steht die Sonne am 21. Juni." : w < 21 ? " So steht sie am 21. Dezember." : ""}`;
        });
      },
    },
    {
      h: "Und der Tag ist nur halb so lang",
      t: ["Im Winter kommt das Licht nicht nur flacher, sondern auch kürzer. Am 21. Dezember ist die Sonne bei uns gut 8 Stunden über dem Horizont, am 21. Juni sind es fast 16.",
        "Rechnet man beides zusammen, kommt im Dezember pro Tag nur rund ein Fünftel der Sonnenenergie vom Juni an. Wolken und Luft sind da noch gar nicht dabei. Am Äquator bleibt der Tag dagegen immer gleich lang."],
      g(el) {
        const x = (m) => 38 + (m - 1) * 25.5, y = (h) => 10 + h * 6, orte = [47.5, 0, 66.6], namen = ["Österreich", "Am Äquator", "Am Polarkreis"]; let ort = 0, mon = 12;
        const s = bild(el, 340, 180, "Tag und Nacht im Lauf des Jahres", `<rect x="26" y="10" width="306" height="144" class="fnacht rand"/><path id="d" class="fc"/>${[0, 12, 24].map((h) => T(20, y(h) + (h ? (h > 12 ? 2 : 4) : 9), h, "klein ende")).join("")}${[..."JFMAMJJASOND"].map((b, i) => T(x(i + 1), 172, b, "klein mitte")).join("")}${T(178, 87, "Tag", "klein mitte aufc")}${T(64, 30, "Nacht", "klein mitte aufnacht")}<path id="m" class="la dick"/><circle id="a" r="6" class="fa rand voll"/><circle id="b" r="6" class="fa rand voll"/>`);
        const z = zeile(el), mal = () => {
          const p = Array.from({ length: 93 }, (_, i) => 0.55 + (i * 11.9) / 92), h = (m) => tag(orte[ort], m) / 2;
          setze($(s, "#d"), { d: `M${p.map((m) => `${x(m).toFixed(1)} ${y(12 - h(m)).toFixed(1)}`).join("L")}L${p.reverse().map((m) => `${x(m).toFixed(1)} ${y(12 + h(m)).toFixed(1)}`).join("L")}Z` });
          const t = tag(orte[ort], mon); setze($(s, "#m"), { d: `M${x(mon)} ${y(12 - t / 2)}V${y(12 + t / 2) + 0.01}` });
          setze($(s, "#a"), { cx: x(mon), cy: y(12 - t / 2) }); setze($(s, "#b"), { cx: x(mon), cy: y(12 + t / 2) });
          z.innerHTML = `${namen[ort]} am 21. ${MONATE[mon - 1]}: ${t < 0.4 ? "Die Sonne geht <b>gar nicht auf</b>." : t > 23.6 ? "Die Sonne geht <b>gar nicht unter</b>." : `<b>${zahl(t, 1)} Stunden</b> Tag.`}`;
        };
        wahl(el, ["Österreich", "Äquator", "Polarkreis"], (i) => { ort = i; mal(); });
        regler(el, { name: "Monat", min: 1, max: 12, wert: 12, text: (w) => MONATE[w - 1] }, (w) => { mon = w; mal(); });
        zeile(el, "Links die Uhrzeit nach dem Sonnenstand. Vereinfacht gerechnet, ohne Lichtbrechung in der Luft.");
      },
    },
  ],
  paare: [["Erdachse", "ist um 23,4 Grad gekippt"], ["Anfang Jänner", "Die Erde ist der Sonne am nächsten"], ["Flaches Licht", "verteilt sich auf mehr Boden"], ["21. Juni", "längster Tag des Jahres bei uns"]],
  merk: "Nicht der Abstand zur Sonne macht den Winter, sondern die gekippte Erdachse. Das Licht kommt dann flacher an und scheint kürzer.",
  frage: { f: "Was wäre, wenn die Erdachse genau gerade stünde?", a: ["Es gäbe kaum noch Jahreszeiten", "Es wäre überall gleich warm", "Unser Winter wäre viel kälter"], r: 0, w: "Die Sonne stünde zu Mittag das ganze Jahr gleich hoch. Am Äquator bliebe es trotzdem wärmer als am Pol, weil sie dort höher steht." },
  quellen: [["VOL.AT: Erde erreicht größten Abstand zur Sonne", "https://www.vol.at/mitten-im-sommer-erde-erreicht-groessten-abstand-zur-sonne/10294502"], ["DLR: Warum es im Jänner nicht warm ist", "https://www.dlr.de/de/next/raumfahrt/universum/42-astronomische-fragen/warum-war-ist-es-bei-uns-im-januar-nicht-kuschelig-warm"], ["Spektrum: Erde in Sonnennähe", "https://www.spektrum.de/news/erde-in-sonnennaehe-warum-die-supersonne-keinen-sommer-bringt/2303257"], ["Sonnenhöhe, Tageslänge und Tagesenergie für 47,5° Nord: eigene Rechnung", ""]],
};
