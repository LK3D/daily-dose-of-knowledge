import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, wuerfel, zahl, T } from "../grafik.js";

// Virus mit Stacheln, Bakterium als Stäbchen
const vir = (x, y, r, k = "fa rand") => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${Array.from({ length: 12 }, (_, i) => { const a = i * 0.5236, c = Math.cos(a), s = Math.sin(a); return `<path class="lt" d="M${(c * r).toFixed(1)} ${(s * r).toFixed(1)}L${(c * r * 1.3).toFixed(1)} ${(s * r * 1.3).toFixed(1)}"/><circle cx="${(c * r * 1.36).toFixed(1)}" cy="${(s * r * 1.36).toFixed(1)}" r="${(r * 0.13).toFixed(1)}" class="fl"/>`; }).join("")}<circle r="${r.toFixed(1)}" class="${k}${r < 14 ? " voll" : ""}"/></g>`;
const stab = (x, y, l, h, w = 0, k = "fb rand") => `<rect x="${-l / 2}" y="${-h / 2}" width="${l}" height="${h}" rx="${h / 2}" class="${k}${h < 18 ? " voll" : ""}" transform="translate(${x} ${y}) rotate(${w})"/>`;
const knaeuel = "M-34 2C-40 -18 -14 -20 -10 -4S8 14 14 -4S40 -16 36 4S10 22 0 12S-28 22 -34 2Z";

export const karte = {
  id: "virus", kat: "natur", titel: "Virus oder Bakterium?", kurz: "Virus",
  deckel: `<path class="lt sehrfett" d="M44 146C24 150 34 172 16 178M58 160C44 174 58 184 42 194"/>${stab(108, 104, 150, 76, -42)}<path class="lt fett" transform="translate(108 104) rotate(-42)" d="${knaeuel}"/>${vir(48, 52, 19)}${vir(158, 150, 19)}`,
};

export default {
  einstieg: "Beide sind unsichtbar klein, und beide können krank machen. Trotzdem ist nur eines der beiden ganz sicher ein Lebewesen. Das andere ist eher ein verpackter Bauplan.",
  schaetz: { f: "Ein Bakterium teilt sich in zwei. Beide teilen sich wieder, und so weiter, 20 Runden lang. Wie viele sind es am Ende?", min: 0, max: 2000000, schritt: 10000, r: 1050000, e: "Bakterien", w: "Es sind genau 1.048.576. Jede Runde verdoppelt die Zahl, und das geht viel schneller hinauf, als man glaubt." },
  schritte: [
    {
      h: "Viren sind noch viel kleiner",
      t: ["Bakterien sind meist zwischen 0,5 und 10 Tausendstelmillimeter groß. Das reicht für ein gutes Lichtmikroskop. Viren kommen meist nur auf 0,02 bis 0,3 Tausendstelmillimeter, sie sieht man erst mit einem Elektronenmikroskop.",
        "Stell dir ein typisches Virus so groß wie einen Tischtennisball vor. Dann wäre ein typisches Bakterium ein 80 Zentimeter langes Fass. Zoom hinein und vergleich selbst."],
      g(el) {
        const s = bild(el, 340, 220, "Bakterium mit Viren beim Vergrößern", `<g class="zu"></g><g id="g"></g><g id="m"></g>`), z = zeile(el);
        const mehr = [[0.62, -0.34], [0.95, 0.05], [-0.75, 1.12], [0.5, 1.16], [-1.42, 0.62]];
        regler(el, { name: "Vergrößerung", min: 0, max: 100, wert: 0, text: (w) => (w < 35 ? "Bakterium im Bild" : w < 75 ? "näher heran" : "Virus im Bild") }, (w) => {
          const k = 100 * 8.4 ** (w / 100), X = 190 - w * 0.2, Y = 74 + w * 0.42, p = (x, y) => [X + x * k, Y + y * k], [bx, by] = p(-0.2, 0.41), L = 2 * k, H = 0.7 * k;
          const d = w < 60 ? Array.from({ length: 31 }, (_, i) => `${i ? "L" : "M"}${(bx - L / 2 - i * k * 0.028).toFixed(1)} ${(by + Math.sin(i * 0.62) * k * 0.07).toFixed(1)}`).join("") : "";
          $(s, "#g").innerHTML = `<path class="lt dick" d="${d}"/>${stab(bx, by, L, H)}${stab(bx, by, L - 0.07 * k, H - 0.07 * k, 0, "lt")}<path transform="translate(${bx} ${by}) scale(${k / 74})" class="lt" stroke-width=".9" style="stroke-width:.9" d="${knaeuel}"/>${mehr.map(([x, y]) => { const [a, b] = p(x, y); return a > -80 && a < 420 && b > -80 && b < 300 ? vir(a, b, k * 0.05) : ""; }).join("")}${vir(X, Y, k * 0.05)}`;
          const u = [1, 0.5, 0.2, 0.1].find((q) => q * k < 125) ?? 0.1;
          $(s, "#m").innerHTML = `<path class="lt dick" d="M12 14V26M12 20H${12 + u * k}M${12 + u * k} 14V26"/>${T(12, 42, `${zahl(u, u < 1 ? 1 : 0)} Tausendstelmillimeter`, "klein hof")}`;
          z.innerHTML = w < 35 ? "Das große Stäbchen ist ein <b>Bakterium</b>. Die winzigen Kugeln sind <b>Viren</b>." : w < 75 ? "Das Virus wird größer, das Bakterium passt schon nicht mehr ins Bild." : "Jetzt siehst du das <b>Virus</b>. Vom Bakterium ist nur noch ein Stück Rand da.";
        });
        zeile(el, "Maßstab stimmt, gezeichnet für 0,1 und 2 Tausendstelmillimeter.");
      },
    },
    {
      h: "Eine Zelle gegen einen Bauplan",
      t: ["Ein Bakterium ist ein vollständiges Lebewesen aus einer einzigen Zelle. Es hat eine Wand, Erbgut, einen eigenen Stoffwechsel und kleine Maschinen, die Eiweiß herstellen. Viele können sogar schwimmen.",
        "Ein Virus ist im Grunde nur Erbgut in einer Hülle aus Eiweiß. Kein Stoffwechsel, keine Maschinen. Ob man das überhaupt lebendig nennen soll, ist umstritten. Tipp die Teile an."],
      g(el) {
        const o = [["Zellwand", 6, 6, 60, 67, "Feste Außenwand. Sie gibt dem Bakterium Halt.", "#wa"], ["Ribosomen", 116, 6, 151, 77, "Kleine Maschinen, die nach Plan <b>Eiweiß bauen</b>.", "#ri"], ["Hülle", 232, 6, 295, 80, "Eiweiß rundherum. Manche Viren haben außen noch eine Fettschicht.", "#hu"], ["Geißel", 6, 182, 22, 124, "Damit schwimmen viele Bakterien.", "#ge"], ["Erbgut", 116, 182, 122, 128, "Der Bauplan. Die Zelle kann ihn <b>selbst</b> umsetzen.", "#eb"], ["Erbgut", 232, 182, 275, 116, "Auch hier ein Bauplan, aber <b>niemand</b>, der ihn umsetzt.", "#ev"]];
        const k = [[62, 90], [84, 83], [106, 81], [128, 81], [150, 82], [175, 89], [190, 106], [188, 126], [170, 139], [146, 143], [122, 143], [98, 140], [72, 131], [62, 111]];
        const s = bild(el, 340, 214, "Aufbau von Bakterium und Virus", `<path id="ge" class="lt dick" d="M36 110C26 96 22 130 12 116S4 122 2 130"/><rect id="wa" x="36" y="64" width="176" height="92" rx="46" class="lt fett"/><rect x="41" y="69" width="166" height="82" rx="41" class="fb rand"/><g id="ri">${k.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" class="fp rand voll"/>`).join("")}</g><path id="eb" class="lt dick" transform="translate(126 111) scale(1.05)" d="${knaeuel}"/><g id="hu">${vir(286, 110, 32)}</g><circle cx="286" cy="110" r="25" class="fp rand"/><path id="ev" class="lt dick" d="M270 112C268 98 282 98 282 108S292 120 294 106S306 104 302 116S286 126 282 120"/>
          ${o.map(([n, x, y, a, b]) => `<path class="lt" d="M${x + 51} ${y < 50 ? 34 : 182}L${a} ${b}"/><g class="t"><rect x="${x}" y="${y}" width="102" height="28" rx="6" class="fd rand"/>${T(x + 51, y + 19, n, "mitte")}</g>`).join("")}`);
        const z = zeile(el), alt = o.map((q) => $(s, q[6]).getAttribute("class"));
        const nimm = (i) => {
          $$(s, ".t").forEach((g, j) => { setze(g.children[0], { class: `${i === j ? "fc" : "fd"} rand` }); setze(g.children[1], { class: `mitte ${i === j ? "aufc fett" : ""}` }); });
          o.forEach((q, j) => { const e = $(s, q[6]); if (q[6] === "#ri") $$(e, "circle").forEach((c) => setze(c, { class: `${i === j ? "fc" : "fp"} rand voll`, r: i === j ? 6.5 : 4.5 })); else if (q[6] === "#hu") setze(e.firstElementChild.lastElementChild, { class: `${i === j ? "fc" : "fa"} rand` }); else { setze(e, { class: i === j ? "lc sehrfett" : alt[j] }); e.style.strokeWidth = i === j && !j ? 9 : ""; } });
          z.innerHTML = `<b>${o[i][0]} ${i % 3 === 2 ? "beim Virus" : "beim Bakterium"}:</b> ${o[i][5]}`;
        };
        tippbar(s, ".t", nimm); nimm(1);
        zeile(el, "Schematisch und nicht im gleichen Maßstab.");
      },
    },
    {
      h: "Der eine teilt sich, der andere kapert",
      t: ["Bakterien vermehren sich allein. Sie kopieren ihr Erbgut, wachsen und teilen sich in der Mitte. Aus einem werden zwei, aus zwei werden vier, und nach sechs Runden sind es schon 64.",
        "Ein Virus kann das nicht. Es braucht eine fremde Zelle, schleust sein Erbgut hinein und programmiert sie um. Dann baut die Zelle lauter neue Viren. Oft geht sie dabei zugrunde, und die neuen Viren suchen sich die nächste."],
      g(el) {
        let art = 0, k = 0; const r = wuerfel(5), feld = Array.from({ length: 70 }, (_, i) => [26 + (i % 10) * 32, 18 + Math.floor(i / 10) * 30, (r() - 0.5) * 50]).sort((a, b) => Math.hypot(a[0] - 170, a[1] - 108) - Math.hypot(b[0] - 170, b[1] - 108));
        const s = bild(el, 340, 216, "Vermehrung in Schritten", `<g class="zu"></g><g id="g"></g>`), z = zeile(el);
        zeile(el, "Vereinfacht und nicht im gleichen Maßstab.");
        const erb = (x, y, g = 1) => `<path class="la dick" transform="translate(${x} ${y}) scale(${g})" d="M-12 0q4 -9 8 0t8 0 8 0"/>`, innen = [[116, 96], [128, 146], [160, 172], [204, 166], [230, 134], [222, 88]], aus = [[40, 40], [300, 44], [32, 118], [310, 122], [66, 190], [276, 188]];
        const vt = ["Ein Virus <b>dockt</b> an einer Körperzelle an.", "Es schleust sein <b>Erbgut</b> hinein.", "Die Zelle liest den fremden Plan und baut <b>Virusteile</b>.", "Aus den Teilen werden fertige <b>Viren</b>.", "Die Viren kommen <b>frei</b>. Die Zelle geht dabei oft zugrunde."];
        const mal = () => {
          if (!art) { const n = 2 ** k, q = [3.4, 2.7, 2.1, 1.7, 1.35, 1.1, 1][k]; $(s, "#g").innerHTML = !k ? stab(170, 108, 92, 41, 8) : feld.slice(0, n).map(([x, y, w]) => stab(170 + (x - 170) * q, 108 + (y - 108) * q, 27 * q, 12 * q, w)).join(""); z.innerHTML = k ? `Nach ${k} ${k === 1 ? "Teilung" : "Teilungen"}: <b>${n} Bakterien</b>.` : "Am Anfang ist es <b>ein</b> Bakterium."; return; }
          const kern = `<circle cx="172" cy="122" r="25" class="fc rand"/>`;
          $(s, "#g").innerHTML = `<circle cx="172" cy="122" r="86" class="${k === 4 ? "leer" : "fd rand"}"/>${k < 4 ? kern : ""}${k < 2 ? vir(172, 22, 13, k ? "fp rand" : "fa rand") : ""}${k === 1 ? erb(172, 62, 1.4) : ""}${k === 2 ? innen.map(([x, y], i) => (i % 2 ? erb(x, y) : `<circle cx="${x}" cy="${y}" r="12" class="leer"/>`)).join("") : ""}${k === 3 ? innen.map(([x, y]) => vir(x, y, 11)).join("") : ""}${k === 4 ? [...aus, [140, 110], [206, 142]].map(([x, y]) => vir(x, y, 12)).join("") : ""}`;
          z.innerHTML = vt[k];
        };
        let t = null; wahl(el, ["Bakterium", "Virus"], (i) => { art = i; k = 0; mal(); if (t) t.textContent = "Weiter"; });
        t = knopf(el, "Weiter", () => { const m = art ? 4 : 6; k = k >= m ? 0 : k + 1; mal(); t.textContent = k === m ? "Von vorne" : "Weiter"; });
      },
    },
    {
      h: "Antibiotika brauchen ein Ziel",
      t: ["Antibiotika greifen an, was es nur bei Bakterien gibt. Penicillin zum Beispiel stört den Bau der Zellwand. Ein Virus hat weder Zellwand noch Stoffwechsel, also findet das Mittel dort nichts zum Angreifen.",
        "Zwischen nützlich und schädlich unterscheidet es nicht. Viele Bakterien leben nämlich ständig auf und in uns, sie schützen die Haut und helfen beim Verdauen. Auch solche Helfer kann es treffen."],
      g(el) {
        const r = wuerfel(9), tr = Array.from({ length: 48 }, () => [10 + r() * 320, 10 + r() * 150]), saft = Array.from({ length: 12 }, () => [(r() - 0.5) * 30, (r() - 0.5) * 80]);
        const s = bild(el, 340, 208, "Antibiotikum wirkt auf zwei Bakterien, aber nicht auf ein Virus", `<g id="t"></g>${[60, 174].map((x, i) => `<g class="b" transform="translate(${x} 86)"><rect x="-27" y="-60" width="54" height="120" rx="27" class="${i ? "fb" : "fc"}"/><g class="i"></g><rect x="-30" y="-63" width="60" height="126" rx="30" class="lt fett w"/></g>`).join("")}${vir(284, 86, 27)}${T(60, 180, "Bakterium,", "klein mitte")}${T(60, 197, "schädlich", "klein mitte")}${T(174, 180, "Bakterium,", "klein mitte")}${T(174, 197, "nützlich", "klein mitte")}${T(284, 180, "Virus", "klein mitte")}`);
        const z = zeile(el);
        regler(el, { name: "Penicillin", min: 0, max: 100, wert: 0, text: (w) => (w < 5 ? "keines" : w < 45 ? "wenig" : w < 80 ? "mehr" : "viel") }, (w) => {
          const p = w / 100;
          $(s, "#t").innerHTML = tr.slice(0, Math.round(p * 48)).map(([x, y]) => `<path class="fl" d="M${x} ${y - 4}l4 4l-4 4l-4 -4Z"/>`).join("");
          $$(s, ".b").forEach((g) => { setze(g.children[0], { opacity: 1 - p * 0.75 }); setze($(g, ".w"), { "stroke-dasharray": p ? `${(22 - 17 * p).toFixed(1)} ${(22 * p).toFixed(1)}` : "none" }); $(g, ".i").innerHTML = saft.map(([x, y]) => `<circle cx="${(x * (1 + p * 1.5)).toFixed(1)}" cy="${(y * (1 + p * 0.55)).toFixed(1)}" r="3.8" class="fp rand voll" opacity="${1 - p * 0.4}"/>`).join(""); });
          z.innerHTML = w < 5 ? "Noch ist die Wand der Bakterien dicht." : w < 80 ? "Die Zellwand bekommt <b>Lücken</b>. Dem Virus passiert nichts." : "Beide Bakterien sind <b>zerstört</b>, auch das nützliche. Das Virus ist unverändert.";
        });
        zeile(el, "Schematisch. Zum Verstehen, nicht als Ratschlag.");
      },
    },
  ],
  paare: [["Bakterium", "ganze Zelle, die sich selbst teilt"], ["Virus", "Erbgut in einer Hülle, sonst fast nichts"], ["Wirtszelle", "wird zur Fabrik für fremde Baupläne"], ["Zellwand", "Schwachstelle, an der Penicillin ansetzt"]],
  merk: "Bakterien sind eigene Lebewesen und vermehren sich selbst. Viren sind verpackte Baupläne und brauchen dafür eine fremde Zelle. Antibiotika wirken nur dort, wo es etwas Bakterielles zum Angreifen gibt.",
  frage: { f: "Warum kann ein Antibiotikum gegen Viren nichts ausrichten?", a: ["Weil ihnen Zellwand und Stoffwechsel fehlen", "Weil sie zu klein sind, um getroffen zu werden", "Weil sie sich zu schnell bewegen"], r: 0, w: "Das Mittel braucht einen Angriffspunkt. Alles, worauf es zielt, gibt es nur bei Bakterien." },
  quellen: [["Apotheken Umschau: Unterschied zwischen Viren und Bakterien", "https://www.apotheken-umschau.de/krankheiten-symptome/infektionskrankheiten/der-unterschied-zwischen-bakterien-und-viren-713415.html"], ["Fonds der Chemischen Industrie: Unterrichtsmaterial Antibiotika", "https://www.vci.de/fonds/downloads-fonds/unterrichtsmaterialien/2017-09-unterrichtsmaterial-antibiotika-arbeitsblaetter-fuer-schueler.pdf"], ["Apotheke adhoc: Viren und Bakterien im Vergleich", "https://www.apotheke-adhoc.de/rubriken/detail/atemwegsinfekte/tot-oder-lebendig-viren-vs-bakterien-erkaeltungs-tipp/"], ["t-online: Warum Antibiotika gegen Viren wirkungslos sind", "https://www.t-online.de/gesundheit/krankheiten-symptome/id_59820734/warum-antibiotika-gegen-viren-wirkungslos-sind.html"], ["Tischtennisball-Vergleich und Verdopplung: eigene Rechnung", ""]],
};
