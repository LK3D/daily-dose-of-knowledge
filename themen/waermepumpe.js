import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, zahl, wuerfel, ruhig, T } from "../grafik.js";

// Etwas im Bild mit dem Finger ziehen. an(x, y) beim Anfassen, bei(x, y) bei jeder Bewegung, in Bildkoordinaten.
const ziehen = (s, g, an, bei) => {
  g.classList.add("tipp"); g.style.touchAction = "none";
  const wo = (e, fn) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); fn(p.x, p.y); };
  g.addEventListener("pointerdown", (e) => { g.setPointerCapture(e.pointerId); wo(e, an); });
  g.addEventListener("pointermove", (e) => { if (g.hasPointerCapture(e.pointerId)) wo(e, bei); });
};

export const karte = {
  id: "waermepumpe", kat: "technik", titel: "Wie funktioniert eine Wärmepumpe?", kurz: "Wärmepumpe",
  deckel: `<path class="la fett" d="M56 52q-12 -11 0 -21t0 -19M100 52q-12 -11 0 -21t0 -19M144 52q-12 -11 0 -21t0 -19"/><path class="fl" d="M36 168H60V184H36ZM140 168H164V184H140Z"/><rect x="16" y="62" width="168" height="110" rx="12" class="fb rand"/><circle cx="84" cy="117" r="46" class="fp rand"/><path class="fa rand" d="M84 117C66 104 70 82 88 78C98 88 96 104 84 117ZM84 117C102 104 122 114 120 132C108 138 92 132 84 117ZM84 117C86 138 68 152 54 142C54 128 66 118 84 117Z"/><circle cx="84" cy="117" r="9" class="fc rand"/><path class="lt fett" d="M146 86H170M146 104H170M146 122H170M146 140H170"/>`,
};

export default {
  einstieg: "Draußen hat es null Grad, und trotzdem holt eine Wärmepumpe von dort die Wärme fürs Wohnzimmer. Du hast so ein Gerät schon daheim: den Kühlschrank.",
  schaetz: { f: "Wie viele Grad unter null muss Luft haben, damit gar keine Wärme mehr in ihr steckt?", min: 0, max: 400, schritt: 1, r: 273, e: "Grad", w: "Erst bei minus 273 Grad ist Schluss, kälter geht es nicht. Bei null Grad ist also noch jede Menge zu holen." },
  schritte: [
    {
      h: "Ein Kühlschrank, nur umgekehrt",
      t: ["Ein Kühlschrank erzeugt keine Kälte. Er trägt die Wärme von innen nach außen, deshalb ist er hinten warm.",
        "Eine Wärmepumpe macht dasselbe mit dem ganzen Haus. Sie nimmt der Luft, dem Boden oder dem Grundwasser Wärme weg und bringt sie hinein. Auch in kalter Luft steckt nämlich noch jede Menge Wärme, richtig leer wäre sie erst bei minus 273 Grad."],
      g(el) {
        // Jeder Punkt: Start, Durchgang durchs Gerät, Ziel
        const wege = [
          [[[52, 42], [246, 40]], [[84, 60], [300, 66]], [[116, 40], [212, 72]], [[58, 100], [272, 96]], [[108, 104], [320, 34]], [[80, 152], [218, 116]], [[116, 158], [316, 112]], [[52, 164], [256, 132]]],
          [[[20, 34], [208, 96]], [[56, 20], [300, 92]], [[96, 40], [246, 84]], [[128, 22], [276, 122]], [[34, 74], [222, 130]], [[78, 72], [258, 158]], [[118, 82], [308, 142]], [[14, 104], [212, 168]]]];
        const tor = [[164, 118], [62, 158]]; let art = 0, n = 0, weg = Array(8).fill(0), dreh = 0;
        const s = bild(el, 340, 214, "Kühlschrank und Haus, Wärme wird Punkt für Punkt hinausgetragen", `<g class="zu"></g>
          <g id="s0"><path class="ld dick" d="M4 192H336"/><rect x="22" y="6" width="132" height="186" rx="9" class="fd rand"/><rect x="34" y="18" width="108" height="152" rx="3" class="fp rand"/><rect id="k0" x="34" y="18" width="108" height="152" class="fb"/><path class="lt" d="M34 78H142M34 128H142"/>
            <path class="fb rand" d="M40 78V58L44 50V44H51V50L55 58V78Z"/><path class="fc rand" d="M92 78L134 64V78Z"/><circle cx="108" cy="73" r="2" class="fl"/><rect x="64" y="112" width="22" height="16" rx="2" class="fd rand"/><rect x="62" y="107" width="26" height="6" rx="2" class="fl"/><path class="fd rand" d="M90 170a14 14 0 0 1 28 0Z"/>
            <g id="f0"><path class="lb fett" d="M75 134V158M64.600 140L85.400 152M85.400 140L64.600 152"/></g><path class="lt dick" d="M154 60H168V74H158V88H168V102H158V116H168V130H158V144H168V158H154"/>
            <rect id="w0" x="184" y="6" width="156" height="184" class="fa"/><path class="fc rand" d="M214 156H322V164H214Z"/><path class="fd rand" d="M224 164H232V192H224ZM304 164H312V192H304Z"/><path class="fp rand" d="M252 156V140H276V156Z"/><path class="lt dick" d="M276 144q9 0 9 5t-9 4"/>${T(88, 208, "innen", "klein mitte")}${T(262, 208, "in der Küche", "klein mitte")}</g>
          <g id="s1"><path class="fd" d="M-4 188Q70 182 344 190V220H-4Z"/><path class="fl" d="M124 176H132V192H124Z"/><path class="fb rand" d="M102 180L128 136L154 180ZM107 156L128 116L149 156ZM113 132L128 96L143 132Z"/><path class="fp rand" d="M128 96L120 115L125 112L129 117L136 114Z"/>
            <path class="fp rand" d="M182 192V88L254 34L328 88V192Z"/><path id="w1" class="fa" d="M182 192V88L254 34L328 88V192Z"/><path class="fa rand" d="M168 94L254 26L340 94L332 104L254 44L176 104Z"/><path class="ld dick" d="M-4 192H344"/>
            <g>${[0, 1, 2, 3, 4].map((i) => `<rect x="${276 + i * 9}" y="150" width="7" height="34" rx="3" class="fc rand"/>`).join("")}</g><path class="fd rand" d="M196 184V168Q196 160 204 160H242Q250 160 250 168V184Z"/>
            <rect x="30" y="126" width="64" height="62" rx="5" class="fb rand"/><circle cx="62" cy="157" r="23" class="fp rand"/><g id="v"><path class="lt fett" d="M0 0L14 -12M0 0L13 13M0 0L-13 13M0 0L-14 -12"/><circle r="4" class="fl"/></g><path class="lt dick" d="M94 172H182"/>${T(62, 208, "draußen", "klein mitte")}${T(254, 208, "im Haus", "klein mitte")}</g><g id="p" class="voll"></g>`);
        const z = zeile(el);
        const mal = () => { $(s, "#p").innerHTML = weg.map((q, i) => { const [a, b] = wege[art][i], m = tor[art], e = q * q * (3 - 2 * q), [u, v, k] = e < 0.5 ? [a, m, e * 2] : [m, b, e * 2 - 1]; return `<circle cx="${(u[0] + (v[0] - u[0]) * k).toFixed(1)}" cy="${(u[1] + (v[1] - u[1]) * k).toFixed(1)}" r="7" class="fa rand"/>`; }).join(""); };
        const stand = () => {
          [0, 1].forEach((i) => setze($(s, `#s${i}`), { opacity: art === i ? 1 : 0 }));
          setze($(s, "#k0"), { opacity: n * 0.09 }); setze($(s, "#f0"), { opacity: n === 4 ? 1 : 0 }); setze($(s, "#w0"), { opacity: n * 0.04 }); setze($(s, "#w1"), { opacity: n * 0.08 });
          kn.textContent = n === 4 ? "Von vorne" : art ? "Wärme hereinholen" : "Wärme hinaustragen";
          z.innerHTML = art ? ["Auch in der kalten Luft draußen steckt Wärme. Hol sie herein.", "Die Wärme wandert <b>von draußen ins Haus</b>.", "Die Wärme wandert <b>von draußen ins Haus</b>.", "Im Haus wird es wärmer, das meiste davon kommt <b>von draußen</b>.", "Im Haus ist es <b>warm</b>. Der Großteil der Wärme war schon da, nur am falschen Ort."][n] : ["Im Kühlschrank steckt noch Wärme. Trag sie hinaus.", "Die Wärme wandert von innen <b>in die Küche</b>.", "Die Wärme wandert von innen <b>in die Küche</b>.", "Innen wird es kälter, die Küche ein bisschen wärmer.", "<b>Innen kalt</b>, hinten warm. Kälte erzeugt hat dabei niemand."][n];
        };
        const kn = knopf(el, "", () => { n = n === 4 ? 0 : n + 1; if (!n || ruhig()) weg = weg.map((_, i) => (i < n * 2 ? 1 : 0)); stand(); mal(); });
        wahl(el, ["Kühlschrank", "Wärmepumpe"], (i) => { art = i; n = 0; weg.fill(0); stand(); mal(); }); el.append(kn);
        let vor = 0;
        lauf(el, (t) => { const d = t - vor; vor = t; const los = weg.some((q, i) => i < n * 2 && q < 1); dreh += d * (los ? 500 : 60); setze($(s, "#v"), { transform: `translate(62 157) rotate(${dreh % 360})` }); if (los) { weg = weg.map((q, i) => (i < n * 2 ? Math.min(1, q + d * (i % 2 ? 0.75 : 0.95)) : q)); mal(); } });
        zeile(el, "Vereinfacht: Jeder Punkt steht für ein bisschen Wärme.");
      },
    },
    {
      h: "Vier Stationen im Kreis",
      t: ["Den Transport übernimmt ein Kältemittel. Das ist eine Flüssigkeit, die schon bei sehr niedrigen Temperaturen verdampft, also auch bei Frost.",
        "Sie läuft in einem geschlossenen Rohr im Kreis. Draußen nimmt sie Wärme auf, drinnen gibt sie sie wieder ab. Schick sie einmal rundherum."],
      g(el) {
        const st = [["Verdampfer", "Das kalte Kältemittel nimmt draußen Wärme auf und wird zu Gas.", "nimmt Wärme auf"], ["Verdichter", "Ein Kompressor drückt das Gas zusammen. Dadurch wird es heiß. Hier wird der meiste Strom gebraucht.", "macht heiß"], ["Verflüssiger", "Das heiße Gas gibt seine Wärme an die Heizung ab und wird wieder flüssig.", "gibt Wärme ab"], ["Ventil", "Der Druck fällt, das Kältemittel wird schlagartig kalt. Es geht von vorne los.", "macht kalt"]];
        const p = [[62, 118], [170, 44], [278, 118], [170, 192]]; let ist = 0, soll = 0, dreh = 0, vor = 0;
        const s = bild(el, 340, 238, "Kreislauf mit vier Stationen: Ventilator, Kompressor, Heizkörper und Ventil", `<g class="zu"></g>
          <path class="fd" d="M170 238V28L254 2L340 28V238Z"/><path class="ld dick" d="M170 238V218M200 19L254 2L340 28"/>
          <path id="r0" class="lb sehrfett" d="M62 118V64Q62 44 82 44H170"/><path id="r1" class="la sehrfett" d="M170 44H258Q278 44 278 64V118"/><path id="r2" class="la sehrfett" d="M278 118V172Q278 192 258 192H170"/><path id="r3" class="lb sehrfett" d="M170 192H82Q62 192 62 172V118"/><g id="t" class="voll"></g>
          <g class="st"><rect x="28" y="86" width="68" height="64" rx="6" class="fp rand"/><circle cx="62" cy="118" r="24" class="fb rand"/><g id="v"><path class="lt fett" d="M0 0L15 -11M0 0L11 15M0 0L-15 11M0 0L-11 -15"/></g><path class="la fett" d="M2 104H20l-6 -6M20 104l-6 6M2 132H20l-6 -6M20 132l-6 6"/></g>
          <g class="st"><rect x="136" y="16" width="68" height="56" rx="20" class="fp rand"/><path class="lt" d="M136 30H204M136 58H204"/><path class="fc rand" d="M174 24L158 47H168L165 64L182 40H172Z"/></g>
          <g class="st"><rect x="244" y="86" width="68" height="64" rx="6" class="fp rand"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${250 + i * 12}" y="92" width="8.500" height="52" rx="4" class="fa rand"/>`).join("")}<path class="la fett" d="M318 104H336l-6 -6M336 104l-6 6M318 132H336l-6 -6M336 132l-6 6"/></g>
          <g class="st"><rect x="136" y="166" width="68" height="52" rx="8" class="fp rand"/><path class="fb rand" d="M146 180V212L170 196Z"/><path class="fa rand" d="M194 180V212L170 196Z"/><path class="lt dick" d="M170 196V174M161 174H179"/></g>
          <text id="n" x="170" y="116" class="mitte fett"></text><text id="u" x="170" y="136" class="klein mitte"></text>${T(6, 232, "draußen", "klein")}${T(334, 232, "drinnen", "klein ende")}`);
        const z = zeile(el);
        const zeig = () => { $(s, "#t").innerHTML = [0, 1, 2, 3].map((i) => { const gas = ist % 4 < 2, u = (((ist - i * (gas ? 0.13 : 0.07)) % 4) + 4) % 4, l = $(s, `#r${Math.floor(u)}`), q = l.getPointAtLength(l.getTotalLength() * (u % 1)); return `<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="5" class="fc rand"/>`; }).join(""); };
        const nimm = (i) => {
          while (soll % 4 !== i) soll++;
          if (ruhig()) ist = soll; zeig();
          $$(s, ".st").forEach((g, j) => setze(g.firstElementChild, { class: `${i === j ? "fc" : "fp"} rand` }));
          $(s, "#n").textContent = st[i][0]; $(s, "#u").textContent = st[i][2]; z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`;
        };
        tippbar(s, ".st", nimm); nimm(0);
        lauf(el, (t) => { const d = t - vor; vor = t; dreh += d * 160; setze($(s, "#v"), { transform: `translate(62 118) rotate(${dreh % 360})` }); if (ist < soll) { ist = Math.min(soll, ist + d * 1.1); zeig(); } });
        zeile(el, "Tipp der Reihe nach im Uhrzeigersinn auf die Stationen.");
      },
    },
    {
      h: "Zusammendrücken macht heiß",
      t: ["Das kennst du von der Fahrradpumpe: Pumpst du kräftig, wird sie unten warm. Drückt man ein Gas zusammen, werden seine Teilchen schneller, und genau das spüren wir als Wärme.",
        "So wird aus lauwarmem Kältemittel richtig heißes. Erst damit kann es das Heizwasser aufwärmen."],
      g(el) {
        const r = wuerfel(11), t0 = Array.from({ length: 26 }, () => [r(), r(), r() * 6.28, 0.5 + r() * 0.6]); let w = 0, zeit = 0;
        const s = bild(el, 340, 184, "Luftpumpe: Der Kolben drückt Gas zusammen, das Thermometer steigt", `<path class="fd rand" d="M112 40H270V146H112Z"/><rect x="112" y="40" width="158" height="106" id="q0" class="fa"/><g id="g" class="voll"></g><path class="fl" d="M104 32H118V154H104ZM264 32H276V154H264Z"/><path class="fd rand" d="M276 84H290V102H276Z"/>
          <g id="k"><rect x="-6" y="-8" width="16" height="16" class="fl"/><rect x="-104" y="-7" width="102" height="14" class="fp rand"/><rect x="-6" y="-51" width="16" height="102" rx="3" class="fc rand"/><rect x="-118" y="-36" width="18" height="72" rx="8" class="fa rand"/><rect x="-132" y="-52" width="46" height="104" fill="transparent"/></g><path id="f" class="lt dick" d="M0 0H26l-7 -6M26 0l-7 6"/>
          <rect x="304" y="12" width="20" height="130" rx="10" class="fp rand"/><rect id="q" x="309" width="10" class="fa"/><circle cx="314" cy="152" r="17" class="fa rand"/>${[0, 1, 2, 3, 4].map((i) => `<path class="lt" d="M298 ${30 + i * 24}H304"/>`).join("")}`);
        const z = zeile(el);
        const gas = () => { const t = zeit, L = 140 + w * 0.92, B = 258 - L; $(s, "#g").innerHTML = t0.map(([x, y, a, v]) => { const f = v * (1 + w / 40) * t * 40, dr = (q, m) => { const k = ((q % (2 * m)) + 2 * m) % (2 * m); return k > m ? 2 * m - k : k; }; return `<circle cx="${(L + dr(x * B + f * Math.cos(a), B)).toFixed(1)}" cy="${(48 + dr(y * 90 + f * Math.sin(a), 90)).toFixed(1)}" r="4.500" class="${w > 60 ? "fa" : w > 25 ? "fc" : "fb"} rand"/>`; }).join(""); };
        const reg = regler(el, { name: "Zusammendrücken", min: 0, max: 100, wert: 0, text: (x) => (x < 25 ? "wenig" : x < 65 ? "mittel" : "stark") }, (x) => { w = x; const K = 124 + x * 0.92; setze($(s, "#k"), { transform: `translate(${K} 93)` }); setze($(s, "#f"), { transform: `translate(${K - 118} 160)`, opacity: x > 4 ? 0 : 1 }); setze($(s, "#q0"), { opacity: x * 0.0035 }); const h = 16 + x; setze($(s, "#q"), { y: 140 - h, height: h }); z.innerHTML = x < 25 ? "Viel Platz, langsame Teilchen: <b>kühl</b>." : x < 65 ? "Weniger Platz, die Teilchen werden schneller." : "Eng und schnell: <b>heiß</b>."; gas(); });
        lauf(el, (t) => { zeit = t; gas(); });
        let griff = 0;
        ziehen(s, $(s, "#k"), (x) => { griff = x - reg.wert * 0.92; }, (x) => reg.setzen(Math.round((x - griff) / 0.92)));
        zeile(el, "Du kannst auch den Griff der Pumpe direkt schieben. Schematisch.");
      },
    },
    {
      h: "Aus eins mach vier",
      t: ["Der Strom treibt vor allem den Kompressor an. Die Wärme selbst kommt zum größten Teil gratis aus der Umgebung, oft rund zwei Drittel, bei sehr guten Anlagen drei Viertel.",
        "Wie gut eine Anlage arbeitet, zeigt die Jahresarbeitszahl. Vier heißt: Aus einer Kilowattstunde Strom werden vier Kilowattstunden Wärme. Je weniger heiß das Heizwasser sein muss, desto besser wird der Wert. Deshalb passt eine Fußbodenheizung so gut dazu."],
      g(el) {
        const s = bild(el, 340, 184, "Blöcke aus Strom und Umweltwärme ergeben Heizwärme im Haus", `
          <path class="fd rand" d="M222 154V48L276 12L330 48V154Z"/><path class="fa rand" d="M212 52L276 6L340 52L334 60L276 20L218 60Z"/><path class="lt dick" d="M4 154H336"/><g id="g"></g>${T(40, 174, "Strom", "klein mitte")}${T(134, 174, "Umwelt", "klein mitte")}${T(276, 174, "Heizwärme", "klein mitte")}${T(87, 100, "+", "gross mitte")}${T(193, 100, "=", "gross mitte")}`);
        const z = zeile(el);
        // Blöcke zu je einer Kilowattstunde: Blitz für Strom, Welle für Luft und Boden, Flamme für Wärme
        const zeichen = { c: `<path class="fp rand" d="M3 -9L-7 2H-1L-3 9L7 -2H1Z"/>`, b: `<path class="lt dick" d="M-13 -3q4 -5 8 0t8 0 8 0M-13 4q4 -5 8 0t8 0 8 0"/>`, a: `<path class="fc rand" d="M0 -9C8 -2 8 8 0 8S-8 0 -4 -4Q-2 -2 -1 -3Q-2 -6 0 -9Z"/>` };
        regler(el, { name: "Jahresarbeitszahl", min: 1, max: 5, schritt: 0.5, wert: 3, text: (w) => zahl(w, 1) }, (w) => {
          const e = 23, saeule = (x, v, f) => { let o = ""; for (let k = 0; k < v; k += 1) { const h = Math.min(1, v - k) * e; o += `<rect x="${x - 29}" y="${153 - k * e - h}" width="58" height="${h - 2}" rx="3" class="f${f} rand"/>${h > 20 ? `<g transform="translate(${x} ${153 - k * e - 12.5}) scale(.9)">${zeichen[f]}</g>` : ""}`; } return o; };
          $(s, "#g").innerHTML = saeule(40, 1, "c") + saeule(134, w - 1, "b") + saeule(276, w, "a");
          z.innerHTML = w === 1 ? "Zum Vergleich ein <b>Heizlüfter</b>: Ohne Umweltwärme wird aus 1 kWh Strom nur 1 kWh Wärme." : `1 kWh Strom und ${zahl(w - 1, 1)} kWh Umweltwärme ergeben <b>${zahl(w, 1)} kWh</b> Wärme.`;
        });
        zeile(el, "Ein Block ist eine Kilowattstunde (kWh). In Feldtests kamen Wärmepumpen mit Luft auf 2,4 bis 3,3, mit Erdwärme auf 3,0 bis 4,3.");
      },
    },
  ],
  paare: [["Verdampfer", "Nimmt draußen Wärme auf"], ["Verdichter", "Drückt das Gas zusammen und macht es heiß"], ["Verflüssiger", "Gibt die Wärme an die Heizung ab"], ["Ventil", "Lässt den Druck fallen, es wird wieder kalt"]],
  merk: "Eine Wärmepumpe erzeugt den Großteil der Wärme nicht selbst, sie holt ihn von draußen herein. Der Strom drückt das Kältemittel zusammen, damit es heiß genug wird.",
  frage: { f: "Wofür braucht die Wärmepumpe den Strom hauptsächlich?", a: ["Um einen Heizdraht glühen zu lassen", "Um das Kältemittel zusammenzudrücken", "Um die Außenluft vorzuwärmen"], r: 1, w: "Der Kompressor ist der große Verbraucher. Durch den Druck wird das Kältemittel heiß." },
  quellen: [["Umweltbundesamt: Umgebungswärme und Wärmepumpen", "https://umweltbundesamt.de/print/60414"], ["BDEW: Wie funktioniert eine Wärmepumpe?", "https://www.bdew.de/online-magazin-zweitausend50/verdichtung/energiewende-wie-fuktioniert-eine-waermepumpe/"], ["Viessmann: Funktion der Wärmepumpe", "https://www.viessmann.de/de/wissen/technik-und-systeme/waermepumpe/funktion.html"]],
};
