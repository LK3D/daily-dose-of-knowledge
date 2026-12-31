import { $, $$, bild, zeile, regler, knopf, lauf, setze, tippbar, zahl, ruhig, T } from "../grafik.js";

const MONATE = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const heuer = new Date().getFullYear();

export const karte = {
  id: "neujahr", kat: "geschichte", titel: "Warum beginnt das Jahr am 1. Jänner?", kurz: "Neujahr",
  deckel: `<rect x="34" y="34" width="132" height="146" rx="8" class="fp rand"/><path class="fa rand" d="M34 76V42a8 8 0 0 1 8-8H158a8 8 0 0 1 8 8V76Z"/><path class="lt sehrfett" d="M66 22V46M134 22V46"/><path class="fl" d="M88 100L112 90V160H98V108L88 112Z"/><path class="fc rand" d="M166 148V180H132Z"/>`,
};

export default {
  einstieg: "Mitten im Winter, kein besonderer Sonnenstand, keine Ernte. Dass das Jahr gerade am 1. Jänner anfängt, haben wir römischen Beamten zu verdanken.",
  schaetz: { f: "1582 ließ der Papst Kalendertage ersatzlos streichen. Wie viele waren es?", min: 0, max: 60, schritt: 1, r: 10, e: "Tage", w: "Auf den 4. Oktober folgte gleich der 15. Der alte Kalender ging pro Jahr nur elf Minuten falsch, aber das summiert sich." },
  schritte: [
    {
      h: "Früher begann das Jahr im März",
      t: ["Im alten Rom startete das Jahr im Frühling, mit dem März. Vier Monatsnamen verraten das bis heute: Septem, octo, novem und decem heißen auf Latein sieben, acht, neun und zehn.",
        "Der September war also wirklich der siebte Monat und der Dezember der zehnte. Seit das Jahr im Jänner beginnt, stimmen die Namen nicht mehr."],
      g(el) {
        const cx = 170, cy = 118, um = (r, g) => [cx + r * Math.cos((g * Math.PI) / 180), cy + r * Math.sin((g * Math.PI) / 180)].map((x) => x.toFixed(1)).join(" ");
        const alt = [["septem", 7], ["octo", 8], ["novem", 9], ["decem", 10]];
        const s = bild(el, 340, 236, "Jahresrad mit zwölf Monaten, der Jahresanfang lässt sich verschieben", `${MONATE.map((m, i) => {
          const g = i * 30 - 90, [x, y] = um(89, g).split(" ").map(Number), [u, v] = um(66, g).split(" ").map(Number);
          return `<g class="m" aria-label="Jahr beginnt im ${m}"><path d="M${um(49, g - 15)}L${um(106, g - 15)}A106 106 0 0 1 ${um(106, g + 15)}L${um(49, g + 15)}A49 49 0 0 0 ${um(49, g - 15)}Z"/><text x="${x}" y="${y + 6}" class="mittel mitte fett"></text>${T(u, v + 4, m.slice(0, 3), "klein mitte")}</g>`;
        }).join("")}<g id="z"><path class="fl" d="M-9 -119H9L0 -105Z"/></g>${alt.map(([w, n], i) => T(cx, 96 + i * 17, `${w} ${n}`, "klein mitte")).join("")}`);
        const z = zeile(el), teile = $$(s, ".m");
        const nimm = (a) => {
          const passt = a === 2;
          teile.forEach((g, i) => {
            const n = ((i - a + 12) % 12) + 1, k = i >= 8 ? "a" : i === a ? "c" : "d", auf = k === "d" ? "" : `auf${k}`;
            setze(g.children[0], { class: `f${k} rand` });
            g.children[1].textContent = n; setze(g.children[1], { class: `mittel mitte fett ${auf}` }); setze(g.children[2], { class: `klein mitte ${auf}` });
          });
          setze($(s, "#z"), { transform: `translate(${cx} ${cy}) rotate(${a * 30})` });
          z.innerHTML = passt ? "<b>Passt!</b> Mit dem Start im März ist der September der siebte Monat und der Dezember der zehnte." : `Start im ${MONATE[a]}: Der September ist Nummer <b>${((8 - a + 12) % 12) + 1}</b>, sein Name sagt aber sieben.`;
        };
        tippbar(s, ".m", nimm); nimm(0);
        zeile(el, "Tipp auf den Monat, mit dem das Jahr beginnen soll. Wann passen die Zahlen zu den Namen in der Mitte?");
      },
    },
    {
      h: "Ein Krieg verschiebt den Anfang",
      t: ["In Rom begann das Jahr mit dem Amtsantritt der beiden Konsuln. 153 vor Christus gab es einen Aufstand in Spanien, und der neue Konsul sollte rechtzeitig zum Feldzug bereit sein. Also trat er schon am 1. Jänner an statt im März.",
        "Dabei blieb es, aber nicht überall. Im Mittelalter feierten manche Länder Neujahr zu Ostern oder zu Weihnachten. Endgültig setzte sich der 1. Jänner erst ab dem 16. Jahrhundert durch."],
      g(el) {
        const p = [["153 v. Chr.", "Die Konsuln treten erstmals am 1. Jänner an.", "1.", "Jänner"], ["45 v. Chr.", "Caesars neuer Kalender startet, mit dem 1. Jänner als Jahresbeginn.", "1.", "Jänner"], ["Mittelalter", "Je nach Land beginnt das Jahr zu Ostern, zu Weihnachten oder im März.", "?", "je nach Land"], ["1564", "Bis dahin beginnt das Jahr in Frankreich noch zu Ostern.", "?", "Ostern"], ["1582", "Papst Gregor XIII. reformiert den Kalender.", "1.", "Jänner"]];
        const x = (i) => 30 + i * 70, ei = (k) => `<path class="f${k} rand" d="M0 -34C16 -34 26 -8 26 6a26 26 0 0 1 -52 0C-26 -8 -16 -34 0 -34Z"/><path class="lt dick" d="M-24 -4L-14 -12L-5 -4L5 -12L14 -4L24 -10M-24 14Q0 22 24 14"/>`;
        const szene = [
          `<path class="fa rand" d="M-44 -4C-40 -62 40 -62 44 -4L30 -8C24 -40 -24 -40 -30 -8Z"/><path class="fc rand" d="M-32 40V4C-32 -36 32 -36 32 4V40L16 46V14H8V22H-8V14H-16V46Z"/><path class="lt" d="M-32 4H-16M16 4H32"/>`,
          `<path class="fc rand" d="M-56 -22L0 -52L56 -22Z"/><rect x="-52" y="-22" width="104" height="9" class="fp rand"/>${[-42, -18, 6, 30].map((q) => `<path class="fd rand" d="M${q} -13H${q + 12}V34H${q}Z"/><path class="lt" d="M${q + 4} -9V30M${q + 8} -9V30"/>`).join("")}<path class="fp rand" d="M-58 34H58V41H-58ZM-64 41H64V48H-64Z"/>`,
          `<g transform="translate(-34 2)"><rect x="-6" y="32" width="12" height="14" class="fl"/><path class="fb rand" d="M0 -52L18 -26H10L25 -2H15L32 32H-32L-15 -2H-25L-10 -26H-18Z"/><circle cx="-4" cy="-12" r="4" class="fc rand voll"/><circle cx="8" cy="10" r="4" class="fa rand voll"/><circle cx="-12" cy="18" r="4" class="fc rand voll"/></g><g transform="translate(38 16)">${ei("a")}</g>`,
          `<g transform="translate(0 16)">${ei("a")}</g><path class="fc rand" d="M-24 -20L-30 -50L-13 -36L0 -56L13 -36L30 -50L24 -20Z"/>`,
          `<path class="fp rand" d="M-32 34C-38 -4 -22 -34 0 -54C22 -34 38 -4 32 34Z"/><path class="fc rand" d="M-6 -46V34H6V-46L0 -54Z"/><path class="fc rand" d="M-33 8H33V18H-33Z"/><path class="fa rand" d="M-35 34H35V46H-35Z"/>`];
        const s = bild(el, 340, 196, "Bild zur jeweiligen Zeit, Kalenderblatt mit dem Jahresbeginn und Zeitleiste", `
          ${szene.map((g) => `<g class="sz" transform="translate(98 60)">${g}</g>`).join("")}
          <rect x="196" y="16" width="112" height="94" rx="8" class="fp rand"/><path class="fa rand" d="M196 40V24a8 8 0 0 1 8 -8H300a8 8 0 0 1 8 8V40Z"/><path class="lt fett" d="M224 10V24M280 10V24"/><text id="a" x="252" y="74" class="gross mitte"></text><text id="b" x="252" y="98" class="mitte"></text>
          <path class="lt" d="M10 156H330"/>${p.map((_, i) => `<circle cx="${x(i)}" cy="156" r="9" class="fd rand punkt"/>`).join("")}<path id="z" class="fa voll" d="M-9 -26H9L0 -12Z"/>${T(10, 188, "153 v. Chr.", "klein")}${T(310, 188, "1582", "klein mitte")}`);
        const z = zeile(el);
        regler(el, { name: "Zeitreise", min: 0, max: 4, wert: 0, text: (i) => p[i][0] }, (i) => {
          $$(s, ".punkt").forEach((c, j) => c.setAttribute("class", `${j <= i ? "fa" : "fd"} rand punkt`));
          $$(s, ".sz").forEach((g, j) => setze(g, { opacity: j === i ? 1 : 0 }));
          $(s, "#a").textContent = p[i][2]; $(s, "#b").textContent = p[i][3];
          setze($(s, "#z"), { transform: `translate(${x(i)} 156)` });
          z.innerHTML = `<b>${p[i][0]}:</b> ${p[i][1]}`;
        });
      },
    },
    {
      h: "Elf Minuten zu viel",
      t: ["Caesars Kalender hatte 365 Tage und alle vier Jahre einen Schalttag, im Schnitt also 365,25 Tage. Von Frühlingsbeginn zu Frühlingsbeginn dauert es aber nur rund 365,2422 Tage. Das sind elf Minuten weniger.",
        "Klingt harmlos, summiert sich aber. Um 1580 kam der Frühling schon zehn Tage zu früh. Papst Gregor XIII. ließ deshalb zehn Tage streichen: Auf den 4. Oktober 1582 folgte gleich der 15."],
      g(el) {
        const blatt = (y, k, von) => Array.from({ length: 14 }, (_, i) => `<g class="${k}"><rect x="${10 + i * 23}" y="${y}" width="21" height="32" rx="3" class="fd rand"/>${T(20.5 + i * 23, y + 21, von + i, "klein mitte")}</g>`).join("");
        const s = bild(el, 340, 226, "Frühlingsblume wandert über die Kalenderblätter im März, darunter der Oktober 1582", `
          <path class="fd" d="M4 96C50 58 92 62 130 84C176 50 236 50 270 80C296 66 320 70 336 80V96Z"/><path class="lt" d="M4 96H336"/>
          ${blatt(100, "tag", 9)}${T(10, 150, "März laut Kalender", "klein")}
          <g id="f"><path class="lb fett" d="M0 0V-30"/><path class="fb rand" d="M0 -8C-14 -8 -18 -18 -18 -22C-8 -22 0 -18 0 -8ZM0 -12C12 -12 16 -22 16 -26C8 -26 0 -22 0 -12Z"/>${[0, 72, 144, 216, 288].map((w) => `<ellipse cx="0" cy="-10" rx="6.500" ry="9" class="fa rand" transform="translate(0 -40) rotate(${w})"/>`).join("")}<circle cy="-40" r="6" class="fc rand voll"/>${T(0, -66, "Frühling", "klein mitte fett")}</g>
          ${blatt(164, "okt", 2)}<path id="w" class="la sehrfett" d="M86 180H301"/>${T(10, 214, "Oktober 1582", "klein")}`);
        const z = zeile(el), okt = $$(s, ".okt");
        let weg = false, k = null;
        const mal = (w) => {
          const d = weg ? 0 : (w - 325) * 0.0078, x = 10 + 23 * (21 - d - 9) + 10.5;
          setze($(s, "#f"), { transform: `translate(${Math.min(306, x)} 96)` });
          okt.forEach((g, i) => setze(g, { opacity: weg && i > 2 && i < 13 ? 0.25 : 1 }));
          setze($(s, "#w"), { opacity: weg ? 1 : 0 });
          if (k) k.textContent = weg ? "Tage zurückgeben" : "10 Tage streichen";
          z.innerHTML = weg ? "Nach dem 4. Oktober kommt gleich der <b>15.</b> Der Frühling liegt wieder beim 21. März." : w === 1582 ? "Kalender und Sonne liegen <b>10 Tage</b> auseinander. Zeit für eine Reform." : `Der Kalender hinkt <b>${zahl(d, 1)} Tage</b> nach.`;
        };
        const r = regler(el, { name: "Jahr", min: 325, max: 1582, wert: 325, text: (w) => w }, (w) => { weg = false; mal(w); });
        k = knopf(el, "10 Tage streichen", () => { if (weg) { weg = false; mal(r.wert); return; } r.setzen(1582); weg = true; mal(1582); });
        zeile(el, "Start ist das Jahr 325: Damals lag der Frühlingsbeginn um den 21. März, und dorthin sollte ihn die Reform zurückbringen.");
      },
    },
    {
      h: "Wann ist ein Schaltjahr?",
      t: ["Damit es nicht wieder auseinanderläuft, gilt seither eine genauere Regel. Durch 4 teilbar heißt Schaltjahr. Volle Hunderter zählen aber nicht, außer sie sind auch durch 400 teilbar.",
        "So hat das Jahr im Schnitt 365,2425 Tage. Der Rest ist so klein, dass er erst nach rund 3000 Jahren einen ganzen Tag ausmacht."],
      g(el) {
        const jahre = [2028, 1900, 2000, 2027, 2400], tor = [52, 148, 244], aus = [[52, 365], [148, 366], [244, 365], [312, 366]];
        const s = bild(el, 340, 226, "Kugelbahn: Das Jahr rollt durch drei Prüfungen in den Eimer mit 365 oder 366 Tagen", `
          <path class="ld sehrfett" d="M12 66H312V140${tor.map((x) => `M${x} 66V140`).join("")}"/><path id="weg" class="lb sehrfett"/>
          ${tor.map((x, i) => `<rect x="${x - 40}" y="6" width="80" height="26" rx="6" class="fd rand" id="t${i}"/><text x="${x}" y="24" class="klein mitte" id="s${i}">durch ${[4, 100, 400][i]}?</text><path class="lt" d="M${x} 32V40"/><path id="k${i}" class="lt fett" d="M${x - 14} 82H${x + 14}"/>${T(x + 12, 104, "nein", "klein")}${T(i < 2 ? x + 46 : x + 34, 58, "ja", "klein mitte")}`).join("")}
          ${aus.map(([x, n], i) => `<g class="e"><path class="fd rand" d="M${x - 27} 150H${x + 27}L${x + 20} 196H${x - 20}Z"/><path class="lt dick" d="M${x - 27} 150H${x + 27}"/>${T(x, 182, n, "mittel mitte fett")}${T(x, 216, "Tage", "klein mitte")}</g>`).join("")}
          <g id="b"><circle r="19" class="fa rand"/><text y="5" class="mitte fett aufa"></text></g>`);
        const z = zeile(el), kasten = document.createElement("div");
        kasten.className = "wahl"; kasten.setAttribute("role", "group");
        let r = 0, gut = 0, start = -1, zeit = 0, strecke = [], ziel = 0;
        const ort = (d) => { for (let i = 1; i < strecke.length; i++) { const [a, b] = strecke[i - 1], [c, e] = strecke[i], l = Math.hypot(c - a, e - b); if (d <= l) return [a + ((c - a) * d) / l, b + ((e - b) * d) / l]; d -= l; } return strecke.at(-1); };
        const stell = ([x, y]) => setze($(s, "#b"), { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` });
        const fertig = () => { stell(strecke.at(-1)); $$(s, ".e").forEach((e, i) => { setze(e.children[0], { class: `${i === ziel ? "fc" : "fd"} rand` }); setze(e.children[2], { class: `mittel mitte fett ${i === ziel ? "aufc" : ""}`, opacity: i === ziel ? 0 : 1 }); }); };
        const neu = () => {
          start = -1; $(s, "#b text").textContent = jahre[r]; stell([22, 66]); setze($(s, "#weg"), { d: "" });
          $$(s, ".e").forEach((e) => { setze(e.children[0], { class: "fd rand" }); setze(e.children[2], { class: "mittel mitte fett", opacity: 1 }); });
          tor.forEach((x, i) => setze($(s, `#t${i}`), { class: "fd rand" }));
          tasten.forEach((k) => { k.disabled = false; }); kasten.hidden = false; weiter.hidden = true;
          z.innerHTML = `Runde ${r + 1} von ${jahre.length}: Ist <b>${jahre[r]}</b> ein Schaltjahr?`;
        };
        const rate = (tipp) => {
          const j = jahre[r], ja = j % 4 === 0 && (j % 100 !== 0 || j % 400 === 0);
          ziel = j % 4 ? 0 : j % 100 ? 1 : j % 400 ? 2 : 3;
          strecke = [[22, 66], [aus[ziel][0], 66], [aus[ziel][0], 172]];
          setze($(s, "#weg"), { d: `M22 66H${aus[ziel][0]}V140` });
          if (tipp === ja) gut += 1;
          const warum = ["nicht durch 4 teilbar", "durch 4 teilbar und kein voller Hunderter", "ein voller Hunderter, aber nicht durch 400 teilbar", "durch 400 teilbar"][ziel];
          z.innerHTML = `<b>${tipp === ja ? "Richtig." : "Leider nein."}</b> ${j} ist ${warum}, also ${ja ? "ein" : "kein"} Schaltjahr.${r === jahre.length - 1 ? ` Du hattest <b>${gut} von ${jahre.length}</b>.` : ""}`;
          kasten.hidden = true; weiter.hidden = false; weiter.textContent = r === jahre.length - 1 ? "Noch einmal spielen" : "Nächstes Jahr";
          if (ruhig()) fertig(); else start = zeit;
        };
        el.append(kasten);
        const tasten = [knopf(kasten, "Schaltjahr", () => rate(true)), knopf(kasten, "Kein Schaltjahr", () => rate(false))];
        const weiter = knopf(el, "Nächstes Jahr", () => { r += 1; if (r >= jahre.length) { r = 0; gut = 0; } neu(); });
        neu();
        lauf(el, (t) => { zeit = t; if (start < 0) return; const d = (t - start) * 230, l = strecke[1][0] - 22 + 106; if (d >= l) { start = -1; fertig(); } else stell(ort(d)); });
      },
    },
  ],
  paare: [["153 v. Chr.", "Konsuln starten erstmals am 1. Jänner"], ["September", "War in Rom einmal der siebte Monat"], ["Elf Minuten", "So viel war Caesars Jahr zu lang"], ["1582", "Zehn Tage fallen aus dem Kalender"]],
  merk: "Der 1. Jänner war der Amtsantritt der römischen Konsuln. Die Schaltregel von 1582 hält den Kalender seither im Takt mit der Sonne.",
  frage: {
    f: "Ist 2100 ein Schaltjahr?",
    a: ["Ja, weil 2100 durch 4 teilbar ist", "Nein, weil 2100 nicht durch 400 teilbar ist", "Ja, weil volle Hunderter immer Schaltjahre sind"],
    r: 1, w: "2100 geht durch 4 und durch 100, aber nicht durch 400. Der 29. Februar 2100 fällt also aus.",
  },
  quellen: [
    ["Planet Wissen: Eckdaten zur Kalendergeschichte", "https://www.planet-wissen.de/gesellschaft/ordnungssysteme/kalender/pwieeckdatenzurkalendergeschichte100.html"],
    ["Universität Rostock: Merkblatt Historische Chronologie", "https://www.geschichte.uni-rostock.de/storages/uni-rostock/Alle_PHF/HI/Studium/Starthilfe/Downloadbereich/2025/Merkblatt-Historische-Chronologie_2025.pdf"],
    ["History.com: New Year in Ancient Rome", "https://www.history.com/articles/new-year-march-ancient-rome"],
    ["Spektrum: Die Kalenderreform von 1582", "https://www.spektrum.de/news/die-reform-des-kalenders-im-jahr-1572/2333796"],
  ],
};
