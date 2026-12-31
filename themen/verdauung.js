import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, zahl, T } from "../grafik.js";

// Rohr im Bild: dunkler Rand außen, Farbe innen.
const rohr = (d, b, k = "") => `<path class="lt" style="stroke-width:${b + 3}px" d="${d}"/><path class="lp ${k}" style="stroke-width:${b}px" d="${d}"/>`;
const halb = (v) => `<g class="${v < 0 ? "kl" : "kr"}"><path class="lt fett" style="stroke-width:3.4px" d="M${v * 5} -9L${-v * 3.5} 10"/><circle cx="${v * 7}" cy="-13" r="4.500" class="lt dick"/></g>`;
const schere = (x, y, w = 0) => `<g transform="translate(${x} ${y}) rotate(${w})">${halb(-1)}${halb(1)}</g>`;

export const karte = {
  id: "verdauung", kat: "koerper", titel: "Was passiert mit deinem Essen?", kurz: "Verdauung",
  deckel: `<path class="fa rand" d="M64 14H98V54C98 66 108 66 116 58C140 34 184 52 184 98C184 152 142 184 92 180C62 178 50 168 34 176L20 150C38 138 58 142 72 134C86 126 64 104 64 74Z"/><path class="fc rand" d="M84 108C104 98 120 116 140 106C156 98 164 104 170 106C168 142 134 166 92 164C76 162 70 156 60 154C96 146 92 124 84 108Z"/><circle cx="118" cy="134" r="9" class="fp rand"/><circle cx="142" cy="124" r="6" class="fp rand"/><circle cx="96" cy="146" r="6" class="fp rand"/>`,
};

export default {
  einstieg: "Ein Bissen Brot ist nach ein paar Sekunden im Magen. Bis sein Rest wieder draußen ist, vergehen aber meist ein bis drei Tage. Dazwischen wird er so klein zerlegt, dass er durch eine Wand passt.",
  schaetz: { f: "Wie viele Quadratmeter misst die Innenseite deines ganzen Verdauungstrakts, mit allen Falten und Härchen?", min: 0, max: 300, schritt: 1, r: 32, e: "Quadratmeter", w: "Etwa 32, sagt eine schwedische Studie von 2014. Davor schätzte man 180 bis 300, also so viel wie ein Tennisplatz." },
  schritte: [
    {
      h: "Eine Reise mit langem Aufenthalt",
      t: ["Im Mund wird der Bissen zerkaut und mit Speichel vermischt. Dann schieben ihn die Muskeln der Speiseröhre in vier bis sechs Sekunden hinunter. Er fällt also nicht einfach, er wird befördert.",
        "Im Magen bleibt der Brei ein bis sechs Stunden, je nachdem, wie fett das Essen war. Saurer Magensaft setzt ihm zu, dann geht es portionsweise in den Dünndarm. Am längsten dauert es zum Schluss: Im Dickdarm vergehen ein bis drei Tage."],
      g(el) {
        const st = [["Mund", "Kauen", "und einspeicheln", "Zähne zerkleinern, Speichel macht alles rutschig."], ["Speiseröhre", "4 bis 6", "Sekunden", "Muskeln schieben den Bissen nach unten."], ["Magen", "1 bis 6", "Stunden", "Saurer Saft macht daraus einen dünnen Brei."], ["Dünndarm", "Zügig", "durch alle Schlingen", "Hier wandern die Nährstoffe ins Blut."], ["Dickdarm", "1 bis 3", "Tage", "Bakterien arbeiten mit, Wasser geht zurück in den Körper."], ["Ende", "Fertig", "und hinaus", "Übrig sind Wasser, Unverdauliches und viele Bakterien."]];
        const weg = ["M86 44Q98 42 101 50", "M101 50C103 66 99 82 104 98", "M104 98C116 92 138 96 138 116C138 136 116 142 92 134", "M92 134C74 132 72 150 84 152H112C126 152 126 167 112 167H86C72 167 72 182 86 182H112C126 182 126 197 112 197H84C70 197 66 200 54 202", "M54 202V160C54 148 60 146 68 146L134 146C146 146 148 150 148 160V196C148 212 128 206 114 212C102 216 100 220 100 226", "M100 226V238"], br = [7, 7, 20, 8, 13, 8];
        const s = bild(el, 340, 244, "Körper mit Mund, Speiseröhre, Magen, Dünndarm und Dickdarm, daneben eine Lupe", `<g class="zu"></g>
          <path class="fd rand" d="M100 4C124 4 128 24 126 40C124 54 118 62 116 70C120 80 152 78 170 92C186 106 186 160 184 250H16C14 160 14 106 30 92C48 78 80 80 84 70C82 62 76 56 75 46L68 42L75 32C75 14 82 4 100 4Z"/><circle cx="90" cy="26" r="3" class="fl"/>
          <g id="o">${[4, 3, 2, 1, 0, 5].map((i) => `<g data-i="${i}">${rohr(weg[i], br[i])}</g>`).join("")}</g><circle id="b" r="7" class="fc rand voll"/>
          <text id="g" x="264" y="34" class="gross mitte"></text><text id="u" x="264" y="54" class="klein mitte"></text><path class="lt dick" d="M302 196L328 226"/><circle cx="264" cy="142" r="66" class="fp rand"/><g id="l" class="voll"></g>`);
        // Weg einmal abtasten, damit der Regler gleichmäßig läuft.
        const punkte = weg.flatMap((d, i) => { const p = $(s, `[data-i="${i}"] path`), L = p.getTotalLength(), n = [4, 10, 12, 34, 34, 6][i]; return Array.from({ length: n }, (_, j) => { const q = p.getPointAtLength((L * (j + 0.5)) / n); return [q.x, q.y, i]; }); });
        const r = wuerfel(41), teile = Array.from({ length: 24 }, () => { const w = r() * 6.28, d = Math.sqrt(r()) * 48; return [264 + d * Math.cos(w), 142 + d * Math.sin(w), r() * 90, r()]; }), z = zeile(el);
        const lupe = (i) => {
          const viele = [5, 9, 24, 24, 15, 11][i], gr = [15, 11, 6, 2.6, 5, 9][i];
          let o = teile.slice(0, viele).map(([x, y, w, q], n) => `<rect x="${-gr}" y="${-gr * 0.8}" width="${gr * 2}" height="${gr * 1.6}" rx="${gr * 0.5}" class="f${i === 3 ? "abc"[n % 3] : "c"} rand" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})"/>`).join("");
          if (i < 3) o += teile.slice(12, 12 + [5, 7, 11][i]).map(([x, y]) => `<path class="fb rand" transform="translate(${(528 - x).toFixed(1)} ${(284 - y).toFixed(1)})" d="M0 -8C6 -1 5 6 0 6S-6 -1 0 -8Z"/>`).join("");
          if (i > 3) o += teile.slice(4, 22).map(([x, y, w]) => `<rect x="-6" y="-2.500" width="12" height="5" rx="2.500" class="fb rand" transform="translate(${(528 - x).toFixed(1)} ${y.toFixed(1)}) rotate(${(w * 3).toFixed(0)})"/>`).join("");
          $(s, "#l").innerHTML = o;
        };
        regler(el, { name: "Unterwegs", min: 0, max: punkte.length - 1, wert: 2, text: (w) => st[punkte[w][2]][0] }, (w) => {
          const [x, y, i] = punkte[w];
          setze($(s, "#b"), { cx: x, cy: y, r: [6, 6, 8, 5, 6, 5][i] });
          $$(s, "#o g").forEach((g) => setze(g.lastElementChild, { class: +g.dataset.i === i ? "la" : +g.dataset.i < i ? "lb" : "lp" }));
          $(s, "#g").textContent = st[i][1]; $(s, "#u").textContent = st[i][2]; lupe(i);
          z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][3]}`;
        });
        zeile(el, "Schematisch. Rechts unter der Lupe: So sieht der Bissen gerade aus.");
      },
    },
    {
      h: "Enzyme sind winzige Scheren",
      t: ["Stärke aus dem Brot ist eine lange Kette aus lauter Zuckerteilchen. Eiweiß ist eine Kette aus Aminosäuren. So große Stücke kommen nicht durch die Darmwand, sie müssen vorher zerschnitten werden.",
        "Das erledigen Enzyme, und jedes kann nur eine Sorte. Amylase im Speichel zerteilt Stärke, Pepsin im Magen Eiweiß, Lipasen spalten Fett. Nachschub liefert die Bauchspeicheldrüse direkt in den Dünndarm. Such dir eine Schere aus."],
      g(el) {
        const sechs = "M-11 0L-5.500 -9.500H5.500L11 0L5.500 9.500H-5.500Z", form = [`<circle r="10" class="fa rand"/>`, `<rect x="-9" y="-9" width="18" height="18" class="fb rand"/>`, `<path class="fc rand" d="M0 -11L11 9H-11Z"/>`];
        const kette = (y, gr, mal) => { let n = 0; return gr.map((k) => { const von = n; n += k; return `<g class="stk"><path class="lt dick" d="M${82 + von * 25} ${y}H${82 + (n - 1) * 25}"/>${Array.from({ length: k }, (_, j) => `<g transform="translate(${82 + (von + j) * 25} ${y})">${mal(von + j)}</g>`).join("")}</g>`; }).join(""); };
        const G1 = [2, 2, 2, 2, 2], G2 = [3, 2, 3, 2], F = [1, 0, 2, 0, 1, 2, 0, 1, 2, 1], stelle = (g) => g.slice(0, -1).map((_, i) => 69.5 + 25 * g.slice(0, i + 1).reduce((a, b) => a + b, 0));
        const schwanz = (y) => `<path class="la fett" d="M96 ${y}${Array.from({ length: 9 }, (_, i) => `L${116 + i * 23} ${y + (i % 2 ? 5 : -5)}`).join("")}"/>`;
        const s = bild(el, 340, 224, "Ketten aus Stärke, Eiweiß und Fett, Scheren schneiden die passende durch", `
          ${T(4, 47, "Stärke", "klein")}${T(4, 113, "Eiweiß", "klein")}${T(4, 185, "Fett", "klein")}
          <g class="reihe"><path class="lt dick naht" d="M82 43H307"/>${kette(43, G1, () => `<path class="fc rand" d="${sechs}"/>`)}</g><g class="reihe"><path class="lt dick naht" d="M82 109H307"/>${kette(109, G2, (i) => form[F[i]])}</g>
          <g class="reihe"><g></g><g class="stk">${schwanz(162)}</g><g class="stk"><rect x="78" y="152" width="18" height="58" rx="5" class="fb rand"/>${schwanz(181)}</g><g class="stk">${schwanz(200)}</g></g>
          <g class="s">${stelle(G1).map((x) => schere(x, 20)).join("")}</g><g class="s">${stelle(G2).map((x) => schere(x, 86)).join("")}</g><g class="s">${schere(106, 142)}${schere(106, 219, 180)}</g>`);
        const z = zeile(el), reihe = $$(s, ".reihe"), sch = $$(s, ".s");
        $$(s, ".stk").forEach((g) => { g.style.transition = "transform .45s"; });
        lauf(el, (t) => { const w = 9 + 9 * Math.sin(t * 7); $$(s, ".kl").forEach((k) => setze(k, { transform: `rotate(${-w} 0 0)` })); $$(s, ".kr").forEach((k) => setze(k, { transform: `rotate(${w} 0 0)` })); });
        wahl(el, ["Amylase", "Pepsin", "Lipase"], (i) => {
          sch.forEach((g, j) => setze(g, { opacity: j === i ? 1 : 0 }));
          reihe.forEach((g, j) => {
            const an = j === i, st = $$(g, ".stk"); setze(g.firstElementChild, { opacity: an ? 0 : 1 });
            st.forEach((k, n) => { k.style.transform = !an ? "" : j === 2 ? `translate(${n === 1 ? 0 : 24}px,${(n - 1) * 5}px)` : `translate(${(n - (st.length - 1) / 2) * 7}px,${n % 2 ? 7 : 2}px)`; });
          });
          z.innerHTML = ["Die <b>Stärke</b> zerfällt in kurze Zuckerstücke. Eiweiß und Fett bleiben ganz.", "Das <b>Eiweiß</b> zerfällt in kürzere Ketten, weitere Enzyme machen damit weiter.", "Vom <b>Fett</b> werden Fettsäuren abgetrennt."][i];
        });
        zeile(el, "Schematisch. Echte Ketten sind viel länger.");
      },
    },
    {
      h: "32 Quadratmeter, zusammengefaltet",
      t: ["Durch die Wand des Dünndarms wandern die Nährstoffe ins Blut. Das braucht viel Fläche. Wäre er innen glatt wie ein Schlauch, käme er auf nicht einmal einen Viertelquadratmeter. Falten, Zotten und feinste Härchen auf den Zellen machen rund 30 daraus.",
        "Vielleicht hast du gelernt, der Darm sei so groß wie ein Tennisplatz. Das steht noch auf vielen Seiten, auch bei einer unserer Quellen. Forschende in Göteborg haben 2014 neu gemessen und gerechnet: Der ganze Verdauungstrakt hat etwa 32 Quadratmeter. Das ist ungefähr ein halber Badmintonplatz."],
      g(el) {
        const st = [["glatt", 0.23, "Ein <b>glattes Rohr</b> hätte kaum Fläche."], ["mit Falten", 0.36, "<b>Falten</b> bringen etwa das 1,6-Fache."], ["mit Zotten", 2.3, "<b>Zotten</b>, winzige Finger auf den Falten, bringen noch einmal das 6,5-Fache."], ["mit Härchen", 30, "<b>Härchen</b> auf jeder Zelle bringen noch einmal etwa das 13-Fache."]];
        const wand = (n) => {
          const B = (x) => 76 - (n ? 16 * Math.cos((x * 2 * Math.PI) / 136) : 0), P = [];
          for (let x = 0; x <= 340; x += 0.5) {
            const y = B(x), dx = 0.5, dy = B(x + dx) - y, L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L, f = n > 1 ? 23 * (0.5 - 0.5 * Math.cos((x * 2 * Math.PI) / 11.33)) ** 0.6 : 0;
            P.push([x + nx * f, y + ny * f]);
          }
          let haar = "";
          if (n > 2) for (let i = 2, seit = 0; i < P.length - 2; i++) { const [a, b] = P[i - 1], [c, d] = P[i + 1], L = Math.hypot(c - a, d - b) || 1; seit += L / 2; if (seit > 2.8) { seit = 0; haar += `M${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)}l${(((d - b) / L) * 3.4).toFixed(1)} ${((-(c - a) / L) * 3.4).toFixed(1)}`; } }
          return `<path class="fa rand" d="M-4 128L${P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L")}L344 128Z"/><path class="la" d="${haar || "M0 0"}"/>`;
        };
        const s = bild(el, 340, 236, "Darmwand im Schnitt, darunter ihre Fläche im Vergleich zu einem Tennisplatz", `<g class="zu"></g><g id="w"></g><path class="fd rand" d="M-4 118H344V130H-4Z"/>
          <rect x="164" y="146" width="166" height="77" class="fd rand"/><path class="lp dick" d="M164 156H330M164 213H330M202 156V213M292 156V213M202 184.500H292M247 146V223"/><rect id="f" class="fa rand"/>
          ${T(6, 160, "Tennisplatz und", "klein")}${T(6, 176, "Darmfläche im", "klein")}${T(6, 192, "selben Maßstab", "klein")}<text id="t" x="6" y="220" class="mittel fett"></text>`);
        const z = zeile(el);
        regler(el, { name: "Oberfläche", min: 0, max: 3, wert: 0, text: (i) => st[i][0] }, (i) => {
          $(s, "#w").innerHTML = wand(i); const a = Math.sqrt(st[i][1]) * 7;
          setze($(s, "#f"), { x: 247 - a / 2, y: 184.5 - a / 2, width: a, height: a });
          $(s, "#t").textContent = `${i < 3 ? zahl(st[i][1], 1) : "rund 30"} m²`; z.innerHTML = st[i][2];
        });
        zeile(el, "Die Wand ist schematisch, die Flächen unten stimmen im Maßstab.");
      },
    },
    {
      h: "Zum Schluss übernehmen Bakterien",
      t: ["Was jetzt noch da ist, können unsere eigenen Enzyme kaum zerlegen, vor allem Ballaststoffe aus Pflanzen. Im Dickdarm warten darauf Billionen Bakterien. Sie machen daraus kurze Fettsäuren, die der Körper aufnimmt, und erzeugen nebenbei Vitamin K.",
        "Außerdem holt der Dickdarm Wasser zurück, deshalb wird der Brei immer fester. Was am Ende herauskommt, ist nicht nur Essensrest: Ein großer Teil davon sind Bakterien. Tipp die Fasern an und schau zu."],
      g(el) {
        const r = wuerfel(77), F = [[64, 86, -12], [128, 128, 10], [176, 78, 6], [232, 126, -8], [284, 84, 14]], leer = () => F.map(() => null); let weg = leer(), jetzt = 0;
        const bak = Array.from({ length: 30 }, (_, i) => ({ x: 28 + r() * 284, y: 58 + r() * 92, w: r() * 360, p: r() * 6.28, f: i % 5, dx: r() * 44 - 22, dy: r() * 20 - 10 }));
        const bogen = (y, h, vor) => Array.from({ length: 5 }, (_, i) => { const a = vor ? -6 + i * 70.4 : 346 - i * 70.4, b = a + (vor ? 70.4 : -70.4); return `C${a + (b - a) * 0.15} ${y + h} ${a + (b - a) * 0.85} ${y + h} ${b} ${y}`; }).join("");
        const s = bild(el, 340, 206, "Stück Dickdarm mit Bakterien und Fasern", `<g class="zu"></g><path class="fa rand" d="M-6 26${bogen(26, -24, 1)}V180${bogen(180, 24, 0)}Z"/><path class="fp rand" d="M-6 42${bogen(42, -22, 1)}V164${bogen(164, 22, 0)}Z"/>
          ${F.map(([x, y, w]) => `<g class="fa-s" transform="translate(${x} ${y}) rotate(${w})"><rect x="-34" y="-20" width="68" height="40" fill="transparent"/><g class="k"><path class="lt" style="stroke-width:12px" d="M-26 4Q-12 -10 2 2T28 -4"/><path class="lc" style="stroke-width:8.500px" d="M-26 4Q-12 -10 2 2T28 -4"/></g></g>`).join("")}<g id="s" class="voll"></g><g id="b" class="voll">${bak.map(() => `<rect x="-7" y="-3" width="14" height="6" rx="3" class="fb rand"/>`).join("")}</g>`);
        $(s, "#b").style.pointerEvents = "none"; $(s, "#s").style.pointerEvents = "none";
        const z = zeile(el), B = [...$(s, "#b").children], K = $$(s, ".k"), fertig = (i) => (weg[i] === null ? 0 : ruhig() ? 1 : Math.min(1, (jetzt - weg[i]) / 1.8));
        const mal = (t) => {
          jetzt = t; const q = F.map((_, i) => fertig(i));
          B.forEach((e, i) => { const b = bak[i], hin = weg[b.f] === null ? 0 : Math.sin(Math.PI * Math.min(1, q[b.f] * 1.05)) ** 0.5 || 0, x = b.x + 8 * Math.sin(t * 0.7 + b.p), y = b.y + 6 * Math.cos(t * 0.9 + b.p); setze(e, { transform: `translate(${(x + (F[b.f][0] + b.dx - x) * hin).toFixed(1)} ${(y + (F[b.f][1] + b.dy - y) * hin).toFixed(1)}) rotate(${(b.w + 30 * Math.sin(t + b.p)).toFixed(0)})` }); });
          K.forEach((k, i) => setze(k, { opacity: Math.max(0, 1 - q[i] * 1.4).toFixed(2) }));
          $(s, "#s").innerHTML = F.map(([x, y], i) => (q[i] < 0.35 ? "" : [-24, -8, 8, 24].map((d, j) => { const p = (q[i] - 0.35) / 0.65, oben = y < 105; return `<circle cx="${x + d}" cy="${(y + (oben ? 1 : -1) * 0 + ((oben ? 38 : 168) - y) * p + (j % 2) * 5).toFixed(1)}" r="4.500" class="fc rand"/>`; }).join(""))).join("");
        };
        const sag = () => { const n = weg.filter((x) => x !== null).length; z.innerHTML = !n ? "Fünf Fasern sind noch ganz. <b>Tipp sie an.</b>" : n < 5 ? `Bakterien zerlegen die Faser. Die <b>kurzen Fettsäuren</b> gehen zur Wand. Noch ${5 - n}.` : "Alles zerlegt. Die <b>Fettsäuren</b> nimmt der Körper auf."; };
        lauf(el, mal);
        tippbar(s, ".fa-s", (i) => { weg[i] ??= jetzt; sag(); mal(jetzt); }); sag();
        zeile(el, "Schematisch. In Wirklichkeit sind die Bakterien viel kleiner und viel mehr.");
        knopf(el, "Neue Fasern", () => { weg = leer(); sag(); mal(jetzt); });
      },
    },
  ],
  paare: [["Amylase", "schneidet Stärke in Zuckerstücke"], ["Pepsin", "zerteilt Eiweiß im Magen"], ["Zotten", "winzige Finger, die viel Fläche schaffen"], ["Dickdarm", "holt Wasser zurück, voller Bakterien"]],
  merk: "Enzyme schneiden das Essen in kleine Bausteine, und der Dünndarm nimmt sie über rund 30 gefaltete Quadratmeter auf. Um den Rest kümmern sich Bakterien im Dickdarm.",
  frage: { f: "Warum ist der Dünndarm innen nicht glatt, sondern voller Falten und Zotten?", a: ["Damit der Brei nicht zurückrutscht", "Damit er sich im Bauch besser biegen lässt", "Damit mehr Nährstoffe durch die Wand können"], r: 2, w: "Aus nicht einmal einem Viertelquadratmeter werden so rund 30. Mehr Fläche heißt mehr Platz zum Aufnehmen." },
  quellen: [["ScienceDaily: Neue Messung aus Göteborg, 2014", "https://www.sciencedaily.com/releases/2014/04/140423111505.htm"], ["BioNumbers: Flächen im Verdauungstrakt nach Helander und Fändriks", "https://bionumbers.hms.harvard.edu/bionumber.aspx?id=111126"], ["Gesundheitsportal Österreich: Magen und Darm", "https://www.gesundheit.gv.at/krankheiten/verdauung/info/magen-darm.html"], ["Helsana: So funktioniert unsere Verdauung", "https://www.helsana.ch/de/blog/koerper/koerperwissen/verdauung.html"], ["t-online: Fakten über unsere Verdauung", "https://www.t-online.de/gesundheit/id_61716918/verdauung-unangenehme-aber-wichtige-fakten-ueber-unsere-verdauung.html"], ["Glatter Schlauch und Zwischenschritte: eigene Rechnung mit den Maßen von BioNumbers", ""]],
};
