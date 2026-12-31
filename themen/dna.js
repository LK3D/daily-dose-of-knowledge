import { $, $$, bild, zeile, regler, knopf, lauf, setze, tippbar, T } from "../grafik.js";

const F = { A: "a", T: "b", C: "c", G: "d" }, PAAR = { A: "T", T: "A", C: "G", G: "C" };
const basen = "ATGCTAACGTCATG";

export const karte = {
  id: "dna", kat: "natur", titel: "Was ist DNA?", kurz: "DNA",
  deckel: `${[20, 38, 56, 92, 110, 128, 146, 180].map((y, i) => { const b = 46 * Math.abs(Math.cos((y - 20) / 34)); return b > 6 ? `<path class="l${"abcd"[i % 4]} sehrfett" d="M${100 - b} ${y}H100"/><path class="l${"badc"[i % 4]} sehrfett" d="M100 ${y}H${100 + b}"/>` : ""; }).join("")}<path class="lt sehrfett" d="${Array.from({ length: 45 }, (_, i) => `${i ? "L" : "M"}${(100 + 46 * Math.cos((i * 4) / 34)).toFixed(1)} ${20 + i * 4 - 8}`).join("")}"/><path class="lt sehrfett" d="${Array.from({ length: 45 }, (_, i) => `${i ? "L" : "M"}${(100 - 46 * Math.cos((i * 4) / 34)).toFixed(1)} ${20 + i * 4 - 8}`).join("")}"/>`,
};

export default {
  einstieg: "In fast jeder deiner Zellen liegt der komplette Bauplan für dich. Geschrieben ist er mit nur vier Buchstaben.",
  schaetz: { f: "Wie viel Prozent deiner DNA wird direkt in Eiweiße übersetzt?", min: 0, max: 100, schritt: 1, r: 1, e: "Prozent", w: "Nur etwa ein Prozent. Ein Teil vom Rest regelt, wann welches Gen aktiv ist." },
  schritte: [
    {
      h: "Eine verdrehte Leiter",
      t: ["DNA ist ein sehr langes, sehr dünnes Molekül. Es sieht aus wie eine Strickleiter, die jemand in sich verdreht hat: die berühmte Doppelhelix.",
        "Die Sprossen bestehen aus vier Bausteinen, abgekürzt A, T, C und G. Auf ihre Reihenfolge kommt es an, wie bei Buchstaben in einem Text. Beim Menschen sind es rund drei Milliarden davon, verteilt auf 23 Chromosomen. Fast jede Zelle hat den Satz doppelt, einmal von jedem Elternteil."],
      g(el) {
        const n = basen.length, y = (i) => 14 + i * 16.6, auf = (b) => (F[b] === "d" ? "" : `auf${F[b]}`);
        const s = bild(el, 340, 244, "Strickleiter, die sich zur Doppelhelix verdrehen lässt", `<path id="h" class="lt dick"/>${[...basen].map((b, i) => `<path id="l${i}" class="l${F[b]} fett"/><path id="r${i}" class="l${F[PAAR[b]]} fett"/>`).join("")}<path id="v" class="lt fett"/>
          <g id="b">${[...basen].map((b, i) => [b, PAAR[b]].map((c, k) => { const x = k ? 104 : 184; return `<rect x="${x - 26}" y="${y(i) - 7}" width="52" height="14" rx="4" class="f${F[c]} rand"/>${T(x, y(i) + 4.5, c, `klein mitte fett ${auf(c)}`)}`; }).join("")).join("")}</g>
          ${"ATCG".split("").map((b, i) => `<rect x="286" y="${66 + i * 30}" width="24" height="24" rx="4" class="f${F[b]} rand"/>${T(298, 83 + i * 30, b, `mitte ${auf(b)}`)}`).join("")}`);
        const z = zeile(el);
        let dreh = 1, a = 0, vorher = 0;
        const mal = () => {
          const x = (i, k) => 144 + 78 * Math.cos(a + i * 0.52 * dreh + k * Math.PI);
          const teil = [0, 1].map((k) => Array.from({ length: n * 4 - 3 }, (_, j) => { const i = j / 4; return [x(i, k), y(i), Math.sin(a + i * 0.52 * dreh + k * Math.PI) > 0]; }));
          const pfad = (vorne) => teil.map((p) => p.map(([X, Y, v], j) => (v === vorne ? `${j && p[j - 1][2] === vorne ? "L" : "M"}${X.toFixed(1)} ${Y.toFixed(1)}` : "")).join("")).join("");
          setze($(s, "#h"), { d: pfad(false) }); setze($(s, "#v"), { d: pfad(true) });
          for (let i = 0; i < n; i++) { setze($(s, `#l${i}`), { d: `M${x(i, 0).toFixed(1)} ${y(i)}H144` }); setze($(s, `#r${i}`), { d: `M144 ${y(i)}H${x(i, 1).toFixed(1)}` }); }
          setze($(s, "#b"), { opacity: dreh ? 0 : 1 });
        };
        lauf(el, (t) => { a = dreh ? a + (t - vorher) * 0.7 * dreh : 0; vorher = t; mal(); });
        regler(el, { name: "Verdrehen", min: 0, max: 100, schritt: 5, wert: 100, text: (w) => (w === 0 ? "gerade" : w === 100 ? "ganz" : `${w} %`) }, (w) => {
          dreh = w / 100; if (!dreh) a = 0; mal();
          z.innerHTML = w === 0 ? "Aufgedreht ist es eine <b>Leiter</b>. Jede Sprosse besteht aus zwei Buchstaben." : w === 100 ? "Fertig verdreht: die <b>Doppelhelix</b>. Dreh sie einmal ganz auf." : "Die Leiter verdreht sich, die Reihenfolge bleibt gleich.";
        });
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
        "Der Mensch hat rund 20.000 Gene für Eiweiße. Die Teile davon, die wirklich in Eiweiß übersetzt werden, sind nur etwa ein Prozent der DNA. Der Rest regelt zum Teil, wann welches Gen aktiv ist."],
      g(el) {
        const CODE = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", R = "TCAG"; // Standardtabelle, Reihenfolge der Basen T C A G
        const N = { F: "Phenylalanin", L: "Leucin", S: "Serin", Y: "Tyrosin", C: "Cystein", P: "Prolin", W: "Tryptophan", H: "Histidin", Q: "Glutamin", R: "Arginin", I: "Isoleucin", M: "Methionin", T: "Threonin", N: "Asparagin", K: "Lysin", V: "Valin", A: "Alanin", D: "Asparaginsäure", E: "Glutaminsäure", G: "Glycin", "*": "Stopp" };
        const lies = (c) => CODE[R.indexOf(c[0]) * 16 + R.indexOf(c[1]) * 4 + R.indexOf(c[2])], farbe = (x) => "bca"[Object.keys(N).indexOf(x) % 3];
        const start = "GCTAAATGG", mitte = [62, 170, 278], x = (i) => 14 + Math.floor(i / 3) * 108 + (i % 3) * 33;
        let b = [...start];
        const s = bild(el, 340, 206, "Neun Buchstaben zum Antippen, darunter die drei Aminosäuren, die daraus entstehen", `<path class="lt fett" d="M6 10H334"/>${b.map((_, i) => `<g class="b"><rect x="${x(i)}" y="10" width="31" height="44" class="rand"/><text x="${x(i) + 15.5}" y="40" class="gross mitte"></text></g>`).join("")}
          ${mitte.map((m) => `<path class="lt" d="M${m - 46} 62Q${m - 46} 72 ${m - 30} 72H${m - 8}L${m} 82L${m + 8} 72H${m + 30}Q${m + 46} 72 ${m + 46} 62"/>`).join("")}<g id="k"></g>`);
        const z = zeile(el, "Tipp auf einen Buchstaben und tausch ihn aus. Was ändert sich am Eiweiß?");
        let k = null;
        const mal = () => {
          if (k) { k.disabled = b.join("") === start; k.style.opacity = k.disabled ? 0.4 : 1; }
          $$(s, ".b").forEach((g, i) => { setze(g.children[0], { class: `f${F[b[i]]} rand ${b[i] === start[i] ? "" : "dick"}` }); g.children[1].textContent = b[i]; setze(g.children[1], { class: `gross mitte ${F[b[i]] === "d" ? "" : `auf${F[b[i]]}`}` }); setze(g, { "aria-label": `Buchstabe ${i + 1}: ${b[i]}` }); });
          const a = [0, 1, 2].map((i) => lies(b.slice(i * 3, i * 3 + 3).join(""))), halt = a.indexOf("*"), bis = halt < 0 ? 2 : halt - 1;
          $(s, "#k").innerHTML = `${mitte.slice(0, Math.max(0, bis)).map((m) => `<path class="lt sehrfett" d="M${m + 36} 126H${m + 72}"/>`).join("")}${a.map((k, i) => i <= bis ? `<circle cx="${mitte[i]}" cy="126" r="32" class="f${farbe(k)} rand"/><circle cx="${mitte[i] - 10}" cy="115" r="6" class="fp blass"/>${T(mitte[i], 182, N[k], "mitte klein")}` : i === halt ? `<path class="fl" transform="translate(${mitte[i]} 126)" d="M-13 -32H13L32 -13V13L13 32H-13L-32 13V-13Z"/>${T(mitte[i], 131, "Stopp", "mitte fett aufl")}` : `<circle cx="${mitte[i]}" cy="126" r="32" class="leer"/>`).join("")}`;
        };
        tippbar(s, ".b", (i) => {
          const c = Math.floor(i / 3) * 3, vor = lies(b.slice(c, c + 3).join("")); b[i] = "ATCG"["ATCG".indexOf(b[i]) + 1] || "A"; mal();
          const w = b.slice(c, c + 3).join(""), nach = lies(w);
          const frueher = c > 0 && [0, 3].some((q) => q < c && lies(b.slice(q, q + 3).join("")) === "*");
          z.innerHTML = frueher ? "Weiter vorne steht schon ein Stopp. <b>So weit liest die Zelle gar nicht mehr.</b>" : nach === "*" ? `<b>${w}</b> heißt Stopp. Das Eiweiß bricht hier ab.` : nach === vor ? `<b>${w}</b> steht auch für <b>${N[nach]}</b>. Am Eiweiß ändert sich nichts.` : vor === "*" ? `<b>${w}</b> steht für <b>${N[nach]}</b>. Es geht wieder weiter.` : `<b>${w}</b> steht für <b>${N[nach]}</b> statt ${N[vor]}.`;
        });
        k = knopf(el, "Zurück zum Original", () => { b = [...start]; mal(); z.innerHTML = "<b>GCT, AAA, TGG</b> steht für Alanin, Lysin und Tryptophan."; });
        mal();
      },
    },
    {
      h: "Zwei Meter in jeder Zelle",
      t: ["Ein Buchstabe ist nur 0,34 Millionstel Millimeter hoch. Aber es sind viele: zweimal drei Milliarden pro Zelle. Aneinandergereiht ergibt das rund zwei Meter.",
        "Damit das in einen Zellkern passt, ist der Faden mehrfach aufgewickelt, wie Garn auf Spulen. Ganz dicht gepackt sind das die Chromosomen."],
      g(el) {
        const st = [["Zelle", "etwa 0,02 mm"], ["Zellkern", "etwa 0,006 mm"], ["Chromosom", "46 Stück pro Kern"], ["Spulen", "Der Faden ist aufgewickelt wie Garn."], ["Ausgerollt", "alle 46 Fäden aus einer einzigen Zelle, zusammen rund 2 Meter"]];
        const lupe = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" class="lt punktiert"/>`;
        const s = bild(el, 340, 196, "Vergrößerung von der Zelle bis zum ausgerollten DNA-Faden", `
          <g><path class="fd rand" d="M34 96C30 44 96 12 168 14S310 40 308 102S238 184 164 182S38 152 34 96Z"/><circle cx="188" cy="92" r="36" class="fa rand"/><circle cx="198" cy="84" r="9" class="fp blass"/>${[[84, 74, 20], [112, 140, -25], [262, 132, 40], [248, 50, -10]].map(([x, y, w]) => `<g transform="translate(${x} ${y}) rotate(${w})"><ellipse rx="18" ry="9" class="fb rand"/><path class="lt" d="M-11 -3L-6 4L-1 -4L4 4L9 -3"/></g>`).join("")}<circle cx="70" cy="112" r="5" class="fp rand"/><circle cx="140" cy="42" r="6" class="fp rand"/><circle cx="196" cy="156" r="6" class="fp rand"/>${lupe(188, 92, 46)}</g>
          <g><circle cx="170" cy="98" r="88" class="fa rand"/>${[[130, 66, 20], [196, 58, -35], [154, 128, 70], [214, 112, 10], [112, 108, -20], [178, 92, 50], [156, 38, 0], [196, 150, 30]].map(([x, y, w]) => `<g transform="translate(${x} ${y}) rotate(${w})"><path class="lt sehrfett" d="M-9 -15Q0 0 9 15M9 -15Q0 0 -9 15"/><path class="lc fett" d="M-9 -15Q0 0 9 15M9 -15Q0 0 -9 15"/></g>`).join("")}${lupe(214, 112, 25)}</g>
          <g>${[1, -1].map((q) => `<path d="M170 98C${170 + q * 14} 74 ${170 + q * 32} 50 ${170 + q * 36} 22M170 98C${170 + q * 14} 122 ${170 + q * 32} 146 ${170 + q * 36} 174" stroke-width="34" stroke-linecap="round" fill="none" style="stroke:var(--l)"/>`).join("")}${[1, -1].map((q) => `<path d="M170 98C${170 + q * 14} 74 ${170 + q * 32} 50 ${170 + q * 36} 22M170 98C${170 + q * 14} 122 ${170 + q * 32} 146 ${170 + q * 36} 174" stroke-width="29" stroke-linecap="round" fill="none" style="stroke:var(--${q > 0 ? "a" : "b"})"/>`).join("")}<circle cx="170" cy="98" r="13" class="fl"/>${lupe(202, 40, 25)}</g>
          <g><path class="lt fett" d="M6 128C20 128 24 112 34 108"/>${[0, 1, 2, 3].map((i) => { const x = 62 + i * 72; return `<rect x="${x - 25}" y="58" width="50" height="80" rx="9" class="f${"abca"[i]} rand"/><ellipse cx="${x}" cy="60" rx="25" ry="9" class="fp rand"/><path class="lt fett" d="M${x - 28} 108C${x - 12} 124 ${x + 14} 118 ${x + 27} 102M${x - 27} 88C${x - 12} 102 ${x + 14} 98 ${x + 27} 82"/><path class="lt fett" d="M${x + 27} 82C${x + 40} 70 ${x + 34} 116 ${i < 3 ? x + 44 : x + 50} 108"/>`; }).join("")}</g>
          <g><path class="lt" d="M20 184H320"/><path class="ld" d="M252 20V184M244 20H260M244 184H260"/>${T(266, 106, "2 Meter", "fett")}<path class="la fett" d="${Array.from({ length: 83 }, (_, i) => `${i ? "L" : "M"}${(208 + 9 * Math.sin(i / 2.2)).toFixed(1)} ${20 + i * 2}`).join("")}"/><path class="lb fett" d="${Array.from({ length: 83 }, (_, i) => `${i ? "L" : "M"}${(208 - 9 * Math.sin(i / 2.2)).toFixed(1)} ${20 + i * 2}`).join("")}"/>
            <circle cx="110" cy="54" r="14" class="fc rand"/><path class="fb rand" d="M92 72H128Q134 72 135 80L140 122H129L126 94V128H94V94L91 122H80L85 80Q86 72 92 72Z"/><path class="fl" d="M94 128H126V184H113V138H107V184H94Z"/></g>`);
        const z = zeile(el);
        regler(el, { name: "Vergrößern", min: 0, max: 4, wert: 0, text: (i) => st[i][0] }, (i) => {
          [...s.children].forEach((g, j) => setze(g, { opacity: j === i ? 1 : 0 }));
          z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`;
        });
        zeile(el, "Schematisch. Die Größen sind Richtwerte, die Farben sind erfunden.");
      },
    },
  ],
  paare: [["Baustein A", "Passt nur zu T"], ["Dreiergruppe", "Steht für eine Aminosäure"], ["Gen", "Abschnitt mit der Anleitung für ein Eiweiß"], ["Chromosom", "Besonders dicht gepackter DNA-Faden"]],
  merk: "DNA ist ein Text aus vier Buchstaben. Je drei stehen für einen Baustein der Eiweiße, und weil A nur zu T und C nur zu G passt, lässt sie sich exakt kopieren.",
  frage: {
    f: "Auf einer Seite steht G A T. Was steht gegenüber?",
    a: ["C T A", "G A T", "T C G"],
    r: 0, w: "G passt zu C, A zu T und T zu A.",
  },
  quellen: [
    ["National Human Genome Research Institute: DNA Fact Sheet", "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet"],
    ["MedlinePlus: What is noncoding DNA?", "https://medlineplus.gov/genetics/understanding/basics/noncodingdna/"],
    ["NCBI: The Genetic Codes (Tabelle der Dreiergruppen)", "https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi"],
    ["Zwei Meter: eigene Rechnung, 6 Milliarden Bausteine mal 0,34 Nanometer", ""],
  ],
};
