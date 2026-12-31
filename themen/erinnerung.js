import { $, $$, bild, zeile, regler, knopf, lauf, ruhig, setze, tippbar, zahl, grenze, T } from "../grafik.js";

const HIRN = "M120 118C106 94 118 64 142 52C160 34 192 24 220 27C256 24 292 42 310 70C328 96 326 124 310 140C298 150 282 150 268 150C258 172 234 176 214 167C194 172 174 164 166 150C146 152 128 138 120 118Z";
const FURCHEN = "M136 112C132 92 144 76 160 76M164 128C184 118 176 100 158 98M178 40C170 54 184 64 194 58M214 30C206 48 222 60 232 50M236 70C222 76 204 72 196 82M262 36C254 52 268 64 280 56M300 74C284 74 276 86 286 98M316 112C300 106 288 114 292 128M250 100C262 92 270 100 268 112";
const symbole = [
  `<path class="fc rand" d="M0 -13L4 -4L13 -4L6 2L9 11L0 6L-9 11L-6 2L-13 -4L-4 -4Z"/>`,
  `<path class="fa rand" d="M0 12C-10 4 -13 -1 -13 -5A6.500 6.500 0 0 1 0 -7A6.500 6.500 0 0 1 13 -5C13 -1 10 4 0 12Z"/>`,
  `<path class="fb rand" d="M-10 11V-1H10V11Z"/><path class="fa rand" d="M-14 -1L0 -13L14 -1Z"/>`,
  `<path class="fb rand" d="M0 -14C8 -3 10 1 10 4A10 10 0 0 1 -10 4C-10 1 -8 -3 0 -14Z"/>`,
  `<path class="lt fett" d="M-2 0H13M8 0V6M12 0V6"/><circle cx="-6" r="6" class="fc rand"/>`,
  `<path class="fc rand" d="M5 -13A13 13 0 1 0 12 7A11 11 0 0 1 5 -13Z"/>`,
  `<path class="lt dick" d="M0 0V13"/>${[0, 72, 144, 216, 288].map((w) => `<circle cy="-7" r="5" class="fa rand" transform="translate(0 -3) rotate(${w})"/>`).join("")}<circle cy="-3" r="4" class="fc rand"/>`,
  `<path class="fb rand" d="M-12 11C-14 -6 -2 -14 13 -13C14 2 6 13 -12 11Z"/><path class="lt" d="M-12 11L5 -5"/>`,
  `<circle r="11" class="fp rand"/><path class="lt dick" d="M0 -6V0L5 3"/>`,
  `<path class="fa rand" d="M-12 -4H10V4A8 8 0 0 1 2 12H-4A8 8 0 0 1 -12 4Z"/><path class="lt dick" d="M10 -1C17 -1 17 7 9 7"/><path class="lt" d="M-5 -13V-8M2 -13V-8"/>`,
];

// Gemessene Ersparnis nach Ebbinghaus: Minuten und Anteil.
const MESS = [[1, 1], [20, 0.582], [60, 0.442], [540, 0.358], [1440, 0.337], [2880, 0.278], [8640, 0.254], [44640, 0.211]];
const rest = (tage) => {
  const m = Math.max(1, tage * 1440), i = Math.max(1, MESS.findIndex(([x]) => x >= m)), [a, b] = [MESS[i - 1], MESS[i]];
  return a[1] + ((b[1] - a[1]) * Math.log(m / a[0])) / Math.log(b[0] / a[0]);
};

export const karte = {
  id: "erinnerung", kat: "koerper", titel: "Wie merkt sich das Gehirn etwas?", kurz: "Erinnerung",
  deckel: `<g transform="translate(-89 11) scale(.87)"><path class="lt" style="stroke-width:24px" d="M250 158C252 176 256 184 260 192"/><path class="fa rand" d="${HIRN}"/></g><path class="lt sehrfett" style="stroke-width:7px" d="M38 98L76 60L114 92L158 72M76 60L90 134L114 92M90 134L148 122L158 72M38 98L90 134"/>${[[38, 98], [76, 60], [114, 92], [158, 72], [90, 134], [148, 122]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 13 : 11}" class="${i % 2 ? "fc" : "fp"} rand"/>`).join("")}`,
};

export default {
  einstieg: "Was hast du vorgestern zu Mittag gegessen? Und wie hat es bei deiner Oma in der Küche gerochen? Das eine ist oft schon weg, das andere bleibt Jahrzehnte. Dein Gehirn sortiert ständig aus.",
  schaetz: { f: "Jemand lernt sinnlose Silben auswendig und am nächsten Tag noch einmal. Wie viel Prozent der Arbeit erspart er sich beim zweiten Mal?", min: 0, max: 100, schritt: 1, r: 34, e: "Prozent", w: "Rund ein Drittel. Das hat Hermann Ebbinghaus um 1880 an sich selbst gemessen. Den Rest der Arbeit musste er noch einmal machen." },
  schritte: [
    {
      h: "Eine Erinnerung ist ein Netz",
      t: ["Im Kopf gibt es keine Schublade für Omas Küche. Die Erinnerung steckt in vielen Nervenzellen, die gemeinsam aktiv werden. Verbunden sind sie über Synapsen, das sind winzige Kontaktstellen.",
        "Wird eine Verbindung oft benutzt, wird sie stärker. Liegt sie brach, wird sie schwächer oder wieder abgebaut. Lernen heißt also vor allem: Leitungen ausbauen. Ist das Netz fest genug, reicht ein einziger Geruch, und alles andere ist wieder da."],
      g(el) {
        const N = [["Zimt", 56, 52], ["Kuchen", 170, 40], ["Radio", 284, 56], ["Schürze", 52, 154], ["Lachen", 172, 146], ["Fliesen", 288, 158]], V = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 4], [2, 5], [3, 4], [4, 5]];
        const zelle = `<path class="a lt fett" style="stroke-width:3.6px" d="M0 0C-3 -14 -4 -20 -10 -27M-3 -16Q2 -23 8 -28M0 0C12 -6 18 -10 28 -11M15 -8Q22 -4 27 2M0 0C12 8 15 13 18 23M12 9Q20 11 28 14M0 0C-3 12 -6 17 -5 27M0 0C-13 7 -18 9 -26 9M-15 8Q-18 14 -21 20M0 0C-12 -5 -19 -7 -28 -14M-15 -6Q-21 -3 -29 -3"/><circle r="13" class="f rand"/><circle r="5" class="fp rand voll"/>`;
        const s = bild(el, 340, 204, "Sechs Nervenzellen, die eine Erinnerung bilden, zum Antippen", `${V.map(([a, b]) => { const [, x, y] = N[a], [, X, Y] = N[b]; return `<path class="v lt" d="M${x} ${y}Q${(x + X) / 2 + (Y - y) * 0.12} ${(y + Y) / 2 - (X - x) * 0.08} ${X} ${Y}"/>`; }).join("")}${N.map(([n, x, y]) => `<g class="n"><circle cx="${x}" cy="${y}" r="34" fill="transparent"/><g transform="translate(${x} ${y})">${zelle}</g>${T(x, y + 42, n, "klein mitte hof")}</g>`).join("")}`);
        let kraft = 0, start = null, t0 = 0, jetzt = 0, gleich = true;
        const z = zeile(el), Z = $$(s, ".n"), L = $$(s, ".v");
        const tiefe = (i) => { if (gleich) return 0; const weit = [0, 1, 1, 3][Math.min(3, kraft)]; let d = 0, da = new Set([start]); while (d <= weit) { if (da.has(i)) return d; da = new Set([...da, ...V.flatMap(([a, b]) => (da.has(a) ? [b] : da.has(b) ? [a] : []))]); d++; } return 99; };
        const mal = (t) => {
          jetzt = t;
          N.forEach((_, i) => { const d = start === null ? 99 : tiefe(i), an = d < 99 && (ruhig() || t - t0 >= d * 0.4); setze($(Z[i], ".f"), { class: `f rand ${an ? "fa" : "fd"}` }); setze($(Z[i], ".a"), { class: `a ${an ? "la" : "lt"} fett` }); });
          V.forEach(([a, b], i) => { const an = start !== null && (gleich ? t - t0 < 1.2 : Math.max(tiefe(a), tiefe(b)) < 99 && kraft > 0); L[i].style.strokeWidth = `${1 + kraft * 2.2}px`; setze(L[i], { class: `v ${an ? "la" : "lt"}`, "stroke-dasharray": kraft ? "none" : "4 6" }); });
        };
        lauf(el, mal);
        const tipp = (i) => { start = i; gleich = false; t0 = jetzt; mal(jetzt); z.innerHTML = kraft === 0 ? `Nur <b>${N[i][0]}</b> leuchtet. Die Verbindungen sind noch zu schwach.` : kraft < 3 ? `<b>${N[i][0]}</b> weckt schon die direkten Nachbarn.` : `<b>${N[i][0]}</b> genügt, und die ganze Küche ist wieder da.`; };
        tippbar(s, ".n", tipp);
        z.innerHTML = "Tipp eine Zelle an. Dann erlebe alles gemeinsam und probier es noch einmal.";
        zeile(el, "Vereinfachtes Beispiel. In echt sind viel mehr Zellen beteiligt.");
        const k = knopf(el, "Alles gemeinsam erleben", () => {
          if (kraft === 3) { kraft = 0; start = null; k.textContent = "Alles gemeinsam erleben"; z.innerHTML = "Von vorne: Die Verbindungen sind wieder dünn."; mal(jetzt); return; }
          kraft++; start = 0; gleich = true; t0 = jetzt; mal(jetzt);
          z.innerHTML = kraft < 3 ? `${kraft}-mal erlebt: Die Verbindungen werden <b>stärker</b>. Tipp jetzt eine Zelle an.` : "Dreimal erlebt: Das Netz sitzt <b>fest</b>. Tipp jetzt eine Zelle an.";
          if (kraft === 3) k.textContent = "Von vorne";
        });
      },
    },
    {
      h: "Vom Notizzettel ins Archiv",
      t: ["Das Kurzzeitgedächtnis ist wie ein kleiner Notizzettel. Etwa drei bis fünf Dinge haben darauf Platz, wenn sie nur einmal vorkommen. Nach spätestens einer Minute sind sie weg, falls nichts weiter damit passiert.",
        "Was wichtig ist oder oft wiederkehrt, darf bleiben. Dabei hilft der Hippocampus, ein kleiner Bereich tief im Schläfenlappen. Er arbeitet mit der Großhirnrinde zusammen und bringt Neues ins Langzeitgedächtnis. Gib deinem Gehirn etwas zu tun."],
      g(el) {
        const platz = [0, 1, 2, 3].map((i) => [40, 50 + i * 44]), ziel = [[206, 50], [150, 70], [262, 54], [298, 84], [142, 110], [238, 84], [182, 82], [302, 122], [184, 108], [270, 112]];
        let zettel = [0, 1], archiv = [], flug = [], raus = null, jetzt = 0, naechst = 2;
        const s = bild(el, 340, 226, "Notizzettel mit vier Plätzen, daneben das Gehirn mit dem Hippocampus", `<g class="zu"></g>
          <path class="fd rand" d="M246 150C248 180 254 200 252 232H282C276 200 274 180 276 150Z"/><ellipse cx="290" cy="162" rx="32" ry="20" class="fd rand"/><path class="fd rand" d="${HIRN}"/><path class="ld dick" d="${FURCHEN}"/>
          <path class="lt" style="stroke-width:19px" d="M188 146C200 126 232 124 244 138C250 146 242 154 234 148"/><path class="lc" style="stroke-width:15px" d="M188 146C200 126 232 124 244 138C250 146 242 154 234 148"/><path class="lt" d="M196 152L176 190"/>${T(166, 206, "Hippocampus", "mitte")}${T(214, 15, "Großhirnrinde", "klein mitte")}
          <path class="fp rand" d="M10 24H70V194L62 206H10Z"/><path class="ld" d="M10 72H70M10 116H70M10 160H70"/><rect x="26" y="17" width="28" height="13" rx="3" class="fa rand"/>${T(58, 222, "Kurzzeit", "klein")}
          ${platz.map(([x, y]) => `<g class="platz"><rect x="${x - 29}" y="${y - 21}" width="58" height="42" fill="transparent"/><g class="i" transform="translate(${x} ${y})"></g></g>`).join("")}<g id="f"></g>`);
        $(s, "#f").style.pointerEvents = "none";
        const z = zeile(el), I = $$(s, ".i"), bei = (n, [x, y], g = 1, o = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${g})" opacity="${o.toFixed(2)}">${symbole[n]}</g>`;
        const mal = (t) => {
          jetzt = t; const zw = ([a, b], [c, d], p) => [a + (c - a) * p, b + (d - b) * p];
          $(s, "#f").innerHTML = archiv.map((n, i) => { const f = flug.find((q) => q.n === n), p = !f || ruhig() ? 1 : grenze((t - f.t) / 1.6, 0, 1); return p < 0.5 ? bei(n, zw(f.von, [216, 138], p * 2)) : bei(n, zw([216, 138], ziel[i], p * 2 - 1), 1 - (p - 0.5) * 0.3); }).join("") + (raus && !ruhig() && t - raus.t < 0.9 ? bei(raus.n, [40, 182 + (t - raus.t) * 60], 1, 1 - (t - raus.t) / 0.9) : "");
        };
        const neu = () => { I.forEach((g, i) => { g.innerHTML = zettel[i] === undefined ? "" : symbole[zettel[i]]; }); mal(jetzt); };
        lauf(el, mal);
        tippbar(s, ".platz", (i) => { if (zettel[i] === undefined) return; const [n] = zettel.splice(i, 1); archiv.push(n); flug.push({ n, t: jetzt, von: platz[i] }); neu(); z.innerHTML = "Über den <b>Hippocampus</b> ins Langzeitgedächtnis. Das bleibt."; });
        neu(); z.innerHTML = "Tipp auf dem Zettel an, was wichtig ist. Der Rest geht wieder verloren.";
        zeile(el, "Schematisch. Eine Erinnerung sitzt nicht an einem einzelnen Punkt.");
        knopf(el, "Neuer Eindruck", () => {
          if (archiv.length > 7) { archiv = []; flug = []; }
          while (zettel.includes(naechst) || archiv.includes(naechst)) naechst = (naechst + 1) % symbole.length;
          zettel.unshift(naechst); naechst = (naechst + 1) % symbole.length;
          if (zettel.length > 4) { raus = { n: zettel.pop(), t: jetzt }; z.innerHTML = "Der Zettel ist voll. Das Älteste fällt hinaus und ist <b>vergessen</b>."; }
          else z.innerHTML = `<b>${zettel.length} von 4</b> Plätzen sind belegt.`;
          neu();
        });
      },
    },
    {
      h: "Am Anfang vergisst du am schnellsten",
      t: ["Hermann Ebbinghaus lernte um 1880 lange Reihen sinnloser Silben und maß, wie viel Arbeit er sich beim Neulernen ersparte. Nach 20 Minuten waren es 58 Prozent, nach einer Stunde 44, nach einem Tag 34 und nach einem Monat 21.",
        "Ein Team aus Amsterdam hat das 2015 nachgemacht und eine ähnliche Kurve gefunden. Dagegen hilft Wiederholen: Jedes Mal wird die Spur fester, und das Vergessen bremst sich ein. Such dir einen Tag aus und wiederhole."],
      g(el) {
        const zeit = [0, 1 / 72, 1 / 24, 0.375, 1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 17, 20, 23, 27, 31], name = (d) => (d === 0 ? "sofort" : d < 0.03 ? "20 Minuten" : d < 0.1 ? "1 Stunde" : d < 1 ? "9 Stunden" : d === 1 ? "1 Tag" : `${d} Tage`);
        const X = (d) => 46 + d * 9, Y = (q) => 146 - q * 128, silben = ["WUX", "KEB", "ZOF", "LAJ", "PIM", "DUR", "HIB", "NAZ", "GEK", "TOS"]; let mals = [], tag = 1;
        const R = (d) => { const vor = mals.filter((m) => m <= d); return vor.length ? rest((d - vor[vor.length - 1]) / 10 ** vor.length) : rest(d); };
        const linie = (fn) => { const p = [0, 0.004, 0.0139, 0.0417, 0.12, 0.375, ...Array.from({ length: 61 }, (_, i) => 0.7 + i * 0.505)].concat(mals.flatMap((m) => [m - 0.001, m, m + 0.02, m + 0.1, m + 0.4])).filter((d) => d >= 0 && d <= 31).sort((a, b) => a - b); return p.map((d, i) => `${i ? "L" : "M"}${X(d).toFixed(1)} ${Y(fn(d)).toFixed(1)}`).join(""); };
        const s = bild(el, 340, 236, "Vergessenskurve über 31 Tage, darunter verblassende Silben", `<path class="ld" d="M46 18V146H328M46 82H328"/>${T(40, 22, "100", "klein ende")}${T(40, 86, "50", "klein ende")}${T(40, 150, "0", "klein ende")}${T(46, 164, "0", "klein mitte")}${[10, 20, 30].map((d) => T(X(d), 164, d === 30 ? "30 Tage" : d, "klein mitte")).join("")}
          <path id="g" class="lt punktiert"/><path id="k" class="la dick"/><path id="l" class="lt punktiert"/><circle id="p" r="8" class="fc rand voll"/>${silben.map((w, i) => `<g class="s" transform="translate(${8 + (i % 5) * 66} ${174 + Math.floor(i / 5) * 31})"><rect width="60" height="26" rx="4" class="rand"/>${T(30, 18, w, "mitte")}</g>`).join("")}`);
        const z = zeile(el), S = $$(s, ".s");
        zeile(el, "Prozent heißt hier: ersparte Arbeit beim Neulernen. Einmal gelernt: Messwerte von Ebbinghaus. Mit Wiederholen: vereinfachtes Modell.");
        const mal = () => {
          const q = R(tag), da = Math.round(q * 10);
          setze($(s, "#k"), { d: linie(R) }); setze($(s, "#g"), { d: linie(rest), opacity: mals.length ? 1 : 0 });
          setze($(s, "#p"), { cx: X(tag), cy: Y(q) }); setze($(s, "#l"), { d: `M${X(tag)} ${Y(q) + 8}V146` });
          S.forEach((g, i) => { const an = (i * 7) % 10 < da; setze(g.firstElementChild, { class: `rand ${an ? "fb" : "fp"}` }); setze(g.lastElementChild, { class: `mitte ${an ? "aufb fett" : ""}`, opacity: an ? 1 : 0.25 }); });
          z.innerHTML = tag === 0 ? "Frisch gelernt: Alles ist da. Schieb weiter und schau, was übrig bleibt." : `${mals.some((m) => m <= tag) ? "Mit Wiederholen ist" : "Ohne Wiederholen ist"} nach ${name(tag).replace("Tage", "Tagen")} noch etwa <b>${zahl(q * 100)} Prozent</b> übrig.`;
        };
        regler(el, { name: "Zeit seit dem Lernen", min: 0, max: zeit.length - 1, wert: 4, text: (i) => name(zeit[i]) }, (i) => { tag = zeit[i]; if (!tag) mals = []; mal(); });
        knopf(el, "Jetzt wiederholen", () => { if (tag > 0 && !mals.includes(tag)) { mals.push(tag); mals.sort((a, b) => a - b); mal(); z.innerHTML = "Aufgefrischt: Alles ist wieder da, und die Kurve fällt jetzt <b>flacher</b>. Schieb weiter."; } else if (!tag) z.innerHTML = "Lass zuerst ein bisschen Zeit vergehen."; });
      },
    },
    {
      h: "Bei jedem Abruf ein bisschen neu",
      t: ["Spiel zuerst, dann lies weiter. „Bett“ und „Schlaf“ waren nämlich nie dabei. In einem ähnlichen Versuch meinte trotzdem rund die Hälfte, das Wort „Bett“ gehört zu haben. Das Gehirn ergänzt eben, was gut dazupasst.",
        "Eine Erinnerung ist keine Filmaufnahme. Rufst du sie ab, kann sie kurz veränderbar werden und wird danach neu gespeichert. Dabei können sich fremde Details einschleichen. Deshalb kann sich jemand ganz ehrlich an etwas erinnern, das so nie passiert ist."],
      g(el) {
        const liste = ["müde", "Polster", "Traum", "Decke", "gähnen", "Nacht", "Wecker", "schnarchen", "Ruhe", "Pyjama"], test = ["Traum", "Bett", "Gabel", "Schlaf", "Wecker", "Decke"];
        let lage = 0, an = test.map(() => false);
        const s = bild(el, 340, 190, "Merkspiel mit Wörtern auf Karten", `<g id="a"><g transform="rotate(-3 170 95)"><rect x="50" y="24" width="240" height="140" rx="6" class="fc rand"/></g><rect x="50" y="24" width="240" height="140" rx="6" class="fp rand"/><path class="ld" d="M50 50H290M66 138H274"/>${[80, 110, 140, 170, 200, 230, 260].map((x) => `<path class="lt dick" d="M${x} 16V34"/>`).join("")}<text id="w" x="170" y="106" class="gross mitte"></text><text id="n" x="170" y="154" class="klein mitte"></text></g>
          <g id="b">${test.map((w, i) => { const x = 8 + (i % 3) * 110, y = 14 + Math.floor(i / 3) * 84; return `<g class="c"><rect x="${x}" y="${y}" width="104" height="74" rx="8" class="rand"/>${T(x + 52, y + 32, w, "mitte fett")}<text x="${x + 52}" y="${y + 56}" class="klein mitte"></text></g>`; }).join("")}</g>`);
        const z = zeile(el), C = $$(s, ".c");
        const zeig = () => {
          [["#a", lage < 2], ["#b", lage > 1]].forEach(([q, da]) => { setze($(s, q), { opacity: da ? 1 : 0 }); $(s, q).style.visibility = da ? "visible" : "hidden"; });
          C.forEach((g, i) => { const [r, w, u] = g.children, da = liste.includes(test[i]); setze(r, { class: `rand ${an[i] ? "fc" : "fd"}` }); setze(w, { class: `mitte fett ${an[i] ? "aufc" : ""}` }); setze(u, { class: `klein mitte ${an[i] ? "aufc" : ""}` }); u.textContent = lage === 3 ? (da ? "war dabei" : "nie gezeigt") : an[i] ? "gewählt" : ""; });
        };
        tippbar(s, ".c", (i) => { if (lage !== 2) return; an[i] = !an[i]; zeig(); });
        $(s, "#w").textContent = "10 Wörter"; $(s, "#n").textContent = "je eine gute Sekunde"; zeig();
        z.innerHTML = "Schau dir die Wörter an. Danach tippst du die an, die <b>dabei waren</b>.";
        const k = knopf(el, "Los geht’s", () => {
          if (lage === 1) return;
          if (lage === 2) { lage = 3; zeig(); const f = [1, 3].filter((i) => an[i]).map((i) => `„${test[i]}“`); z.innerHTML = f.length ? `${f.join(" und ")} ${f.length > 1 ? "waren" : "war"} <b>nicht dabei</b>. Dein Gehirn hat es ergänzt, weil es so gut passt.` : "Sehr genau! Viele tippen auch „Bett“ oder „Schlaf“ an, weil es so gut passt."; k.textContent = "Noch einmal"; return; }
          lage = 1; an = test.map(() => false); zeig(); k.textContent = "Merken …"; z.innerHTML = "Einfach nur mitlesen."; let i = 0;
          const weiter = () => {
            if (!el.isConnected) return;
            if (i === liste.length) { lage = 2; zeig(); k.textContent = "Auflösen"; z.innerHTML = "Welche waren dabei? <b>Tipp sie an</b> und lös dann auf."; return; }
            $(s, "#w").textContent = liste[i]; $(s, "#n").textContent = `${++i} von ${liste.length}`; setTimeout(weiter, 1200);
          };
          weiter();
        });
      },
    },
  ],
  paare: [["Synapse", "Kontaktstelle zwischen zwei Nervenzellen"], ["Kurzzeitgedächtnis", "Notizzettel für höchstens eine Minute"], ["Hippocampus", "bringt Neues ins Langzeitgedächtnis"], ["Vergessenskurve", "fällt zuerst steil und dann immer flacher"]],
  merk: "Erinnerungen stecken in Verbindungen zwischen Nervenzellen, und Gebrauch macht sie stärker. Ohne Wiederholen geht oft schon am ersten Tag viel verloren. Und jeder Abruf kann sie ein bisschen verändern.",
  frage: { f: "Warum hilft es, Gelerntes zu wiederholen?", a: ["Weil benutzte Verbindungen im Gehirn stärker werden", "Weil das Kurzzeitgedächtnis dadurch mehr Platz bekommt", "Weil das Gehirn dafür einen neuen Speicherort anlegt"], r: 0, w: "Was oft gemeinsam aktiv ist, wird fester verknüpft. Deshalb vergisst du nach jedem Wiederholen langsamer." },
  quellen: [["Murre und Dros 2015: Ebbinghaus’ Vergessenskurve wiederholt", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4492928"], ["Cowan 2010: Wie viel ins Arbeitsgedächtnis passt", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/"], ["Planet Wissen: Wie Erinnerung funktioniert", "https://www.planet-wissen.de/natur/anatomie_des_menschen/nerven/pwiedienervenzellen100.html"], ["DocCheck Flexikon: Gedächtnis", "https://flexikon.doccheck.com/de/Ged%C3%A4chtnis"], ["Spektrum: Warum wir vergessen", "https://www.spektrum.de/news/gedaechtnis-warum-wir-vergessen/1580324"], ["AOK: Wie das Gedächtnis die Vergangenheit formt", "https://www.aok.de/pk/magazin/koerper-psyche/gehirn-nerven/erinnerungen-wie-das-gedaechtnis-die-vergangenheit-formt/"]],
};
