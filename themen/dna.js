import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, T } from "../grafik.js";

const F = { A: "a", T: "b", C: "c", G: "d" }, PAAR = { A: "T", T: "A", C: "G", G: "C" };
const basen = "ATGCTAACGTCATG";

export default {
  einstieg: "In fast jeder deiner Zellen liegt der komplette Bauplan für dich. Geschrieben ist er mit nur vier Buchstaben.",
  schritte: [
    {
      h: "Eine verdrehte Leiter",
      t: ["DNA ist ein sehr langes, sehr dünnes Molekül. Es sieht aus wie eine Strickleiter, die jemand in sich verdreht hat: die berühmte Doppelhelix.",
        "Die Sprossen bestehen aus vier Bausteinen, abgekürzt A, T, C und G. Auf ihre Reihenfolge kommt es an, wie bei Buchstaben in einem Text. Beim Menschen sind es rund drei Milliarden davon, verteilt auf 23 Chromosomen. Jede Zelle hat den Satz doppelt, einmal von jedem Elternteil."],
      g(el) {
        const n = basen.length, y = (i) => 14 + i * 16.6;
        const s = bild(el, 340, 244, "Doppelhelix, die sich dreht", `<path id="h" class="lt dick"/>${[...basen].map((b, i) => `<path id="l${i}" class="l${F[b]} fett"/><path id="r${i}" class="l${F[PAAR[b]]} fett"/>`).join("")}<path id="v" class="lt fett"/>
          ${"ATCG".split("").map((b, i) => `<rect x="286" y="${66 + i * 30}" width="24" height="24" rx="4" class="f${F[b]} rand"/>${T(298, 83 + i * 30, b, `mitte ${F[b] === "d" ? "" : `auf${F[b]}`}`)}`).join("")}`);
        const dreh = { w: 0 };
        const mal = (t) => {
          const a = dreh.w + t * 0.7, x = (i, k) => 144 + 78 * Math.cos(a + i * 0.52 + k * Math.PI);
          const teil = [0, 1].map((k) => Array.from({ length: n * 4 }, (_, j) => { const i = j / 4; return [x(i, k), y(i), Math.sin(a + i * 0.52 + k * Math.PI) > 0]; }));
          const pfad = (vorne) => teil.map((p) => p.map(([X, Y, v], j) => (v === vorne ? `${j && p[j - 1][2] === vorne ? "L" : "M"}${X.toFixed(1)} ${Y.toFixed(1)}` : "")).join("")).join("");
          setze($(s, "#h"), { d: pfad(false) }); setze($(s, "#v"), { d: pfad(true) });
          for (let i = 0; i < n; i++) { setze($(s, `#l${i}`), { d: `M${x(i, 0)} ${y(i)}H144` }); setze($(s, `#r${i}`), { d: `M144 ${y(i)}H${x(i, 1)}` }); }
        };
        lauf(el, mal);
      },
    },
    {
      h: "A passt nur zu T",
      t: ["Die Bausteine sind wählerisch: A verbindet sich immer mit T, und C immer mit G. Kennst du eine Seite der Leiter, kennst du also automatisch auch die andere.",
        "Genau so kopiert sich die DNA, wenn sich eine Zelle teilt. Die Leiter geht in der Mitte auf wie ein Reißverschluss, und jede Hälfte wird wieder ergänzt. Probier es aus und bau die fehlende Seite."],
      g(el) {
        const oben = "TACGGA";
        const s = bild(el, 340, 132, "Sechs Basen, darunter die passende Gegenseite", `<path class="lt fett" d="M14 14H326"/><path class="lt fett" d="M14 118H326"/>${[...oben].map((b, i) => `<rect x="${22 + i * 51}" y="14" width="40" height="46" class="f${F[b]} rand"/>${T(42 + i * 51, 44, b, `gross mitte ${F[b] === "d" ? "" : `auf${F[b]}`}`)}<rect x="${22 + i * 51}" y="72" width="40" height="46" class="leer" id="u${i}"/><text x="${42 + i * 51}" y="102" class="gross mitte" id="t${i}"></text>`).join("")}`);
        const z = zeile(el, "Welcher Buchstabe passt zum ersten?");
        let i = 0;
        const box = document.createElement("div");
        box.className = "tasten4";
        el.append(box);
        const zeig = () => setze($(s, `#u${i}`), { class: "leer dran" });
        "ATCG".split("").forEach((b) => knopf(box, b, () => {
          if (i >= oben.length) { i = 0; $$(s, "[id^=t]").forEach((t) => { t.textContent = ""; }); $$(s, "[id^=u]").forEach((u) => setze(u, { class: "leer" })); zeig(); z.textContent = "Noch einmal von vorne."; return; }
          if (PAAR[oben[i]] !== b) { z.innerHTML = `${b} passt nicht zu ${oben[i]}. Denk an die Paare: A mit T, C mit G.`; return; }
          setze($(s, `#u${i}`), { class: `f${F[b]} rand` });
          const t = $(s, `#t${i}`); t.textContent = b; t.setAttribute("class", `gross mitte ${F[b] === "d" ? "" : `auf${F[b]}`}`);
          i += 1;
          if (i < oben.length) { zeig(); z.innerHTML = `<b>${oben[i - 1]} mit ${b}</b>, stimmt. Weiter!`; } else z.innerHTML = "<b>Fertig kopiert.</b> Genau das macht die Zelle auch, nur viel schneller.";
        }));
        zeig();
      },
    },
    {
      h: "Vom Buchstaben zum Eiweiß",
      t: ["Ein Gen ist ein Abschnitt, der meist die Anleitung für ein Eiweiß enthält. Die Zelle schreibt ihn ab und liest die Abschrift immer in Dreiergruppen. Jede Gruppe steht für eine Aminosäure, und viele Aminosäuren hintereinander ergeben das Eiweiß.",
        "Der Mensch hat rund 20.000 Gene. Sie machen nur etwa ein Prozent der DNA aus. Der Rest regelt zum Teil, wann welches Gen aktiv ist."],
      g(el) {
        const g = [["ATG", "Start", "a"], ["GCT", "Alanin", "b"], ["AAA", "Lysin", "c"], ["TGG", "Tryptophan", "b"], ["TAA", "Stopp", "d"]];
        const s = bild(el, 340, 142, "Dreiergruppen werden der Reihe nach übersetzt", `${g.map(([c], i) => `<g>${[...c].map((b, j) => T(16 + i * 65 + j * 17, 34, b, "gross mono")).join("")}</g>`).join("")}<rect id="f" y="8" width="60" height="38" rx="6" class="la dick"/>
          ${g.map(([, n, f], i) => `<g id="k${i}" opacity="0">${i && i < 4 ? `<path class="lt dick" d="M${i * 65 - 9} 92H${i * 65 + 11}"/>` : ""}<circle cx="${38 + i * 65}" cy="92" r="${i === 4 ? 18 : 25}" class="f${f} rand"/>${T(38 + i * 65, 134, n, "klein mitte")}</g>`).join("")}`);
        const z = zeile(el);
        regler(el, { name: "Ablesen", min: 1, max: 5, wert: 1, text: (w) => `${w}. Gruppe` }, (w) => {
          setze($(s, "#f"), { x: 10 + (w - 1) * 65 });
          g.forEach((_, i) => setze($(s, `#k${i}`), { opacity: i < w ? 1 : 0 }));
          z.innerHTML = w === 1 ? "<b>ATG</b> heißt: Hier geht’s los. Es steht zugleich für die Aminosäure Methionin." : w === 5 ? "<b>TAA</b> heißt: Aus, das Eiweiß ist fertig." : `<b>${g[w - 1][0]}</b> steht für <b>${g[w - 1][1]}</b>.`;
        });
      },
    },
    {
      h: "Zwei Meter in jeder Zelle",
      t: ["Ein Buchstabe ist nur 0,34 Millionstel Millimeter hoch. Aber es sind viele: zweimal drei Milliarden pro Zelle. Aneinandergereiht ergibt das rund zwei Meter.",
        "Damit das in einen Zellkern passt, ist der Faden mehrfach aufgewickelt, wie Garn auf Spulen. Ganz dicht gepackt sind das die Chromosomen."],
      g(el) {
        const st = [["Zelle", "etwa 0,02 mm"], ["Zellkern", "etwa 0,006 mm"], ["Chromosom", "46 Stück pro Kern"], ["Faden", "ausgerollt rund 2 Meter"]];
        const s = bild(el, 340, 196, "Vergrößerung von der Zelle bis zum DNA-Faden", `
          <g><ellipse cx="170" cy="98" rx="140" ry="84" class="fd rand"/><circle cx="188" cy="92" r="36" class="fa rand"/><circle cx="84" cy="80" r="9" class="fp rand"/><circle cx="106" cy="138" r="12" class="fp rand"/><circle cx="262" cy="138" r="8" class="fp rand"/></g>
          <g><circle cx="170" cy="98" r="88" class="fa rand"/>${[[130, 66, 20], [196, 58, -35], [154, 128, 70], [214, 112, 10], [112, 108, -20], [178, 92, 50]].map(([x, y, w]) => `<g transform="translate(${x} ${y}) rotate(${w})"><path class="lt fett" d="M-9 -15L9 15M9 -15L-9 15"/></g>`).join("")}</g>
          <g><path d="M132 14C116 62 132 86 160 98C132 110 116 134 132 182" class="la sehrfett"/><path d="M208 14C224 62 208 86 180 98C208 110 224 134 208 182" class="lb sehrfett"/><circle cx="170" cy="98" r="15" class="fl"/></g>
          <g><path class="lt dick" d="M16 98H44"/>${[0, 1, 2, 3].map((i) => `<circle cx="${74 + i * 66}" cy="98" r="24" class="f${"abcd"[i]} rand"/><path class="lt dick" d="M${50 + i * 66} 98C${50 + i * 66} 62 ${98 + i * 66} 62 ${98 + i * 66} 98C${98 + i * 66} 130 ${50 + i * 66} 130 ${54 + i * 66} 106"/><path class="lt dick" d="M${98 + i * 66} 98H${116 + i * 66}"/>`).join("")}</g>`);
        const z = zeile(el);
        regler(el, { name: "Vergrößern", min: 0, max: 3, wert: 0, text: (i) => st[i][0] }, (i) => {
          [...s.children].forEach((g, j) => setze(g, { opacity: j === i ? 1 : 0 }));
          z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`;
        });
      },
    },
  ],
  merk: "DNA ist ein Text aus vier Buchstaben. Je drei stehen für einen Baustein der Eiweiße, und weil A nur zu T und C nur zu G passt, lässt sie sich exakt kopieren.",
  frage: {
    f: "Auf einer Seite steht G A T. Was steht gegenüber?",
    a: ["C T A", "G A T", "T C G"],
    r: 0, w: "G passt zu C, A zu T und T zu A.",
  },
  quellen: [
    ["National Human Genome Research Institute: DNA Fact Sheet", "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet"],
    ["Zwei Meter: eigene Rechnung, 6 Milliarden Bausteine mal 0,34 Nanometer", ""],
  ],
};
