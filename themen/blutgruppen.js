import { $, $$, bild, zeile, wahl, knopf, lauf, setze, tippbar, T } from "../grafik.js";

const G = ["A", "B", "AB", "0"], F = { A: "a", B: "b", AB: "c", 0: "d" }, auf = (g) => (g === "0" ? "" : `auf${F[g]}`);
// Rotes Blutkörperchen: Merkmal A als Dreieck, Merkmal B als Kugel
const zelle = (x, y, r, g, n = 10, w = 0) => {
  const m = g === "0" ? "" : Array.from({ length: n }, (_, i) => { const a = (i * 360) / n + w, B = g === "B" || (g === "AB" && i % 2), k = r * 0.2; return `<g transform="rotate(${a}) translate(0 ${-r})">${B ? `<circle cy="${-k * 0.8}" r="${k}" class="fb rand"/>` : `<path class="fc rand" d="M${-k * 1.15} 0H${k * 1.15}L0 ${-k * 2}Z"/>`}</g>`; }).join("");
  return `<g transform="translate(${x} ${y})"><g class="${r < 30 ? "duenn" : ""}">${m}</g><circle r="${r}" class="fa rand${r < 30 ? " voll" : ""}"/><circle r="${r * 0.48}" class="lt" opacity=".55"/></g>`;
};
// Antikörper: gegen A mit spitzer Kerbe, gegen B mit runder Mulde
const anti = (x, y, w, geg, g = 1) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})"><path class="lt fett" d="M0 24V4L-13 -11M0 4L13 -11"/>${[-1, 1].map((s) => `<path class="${geg === "A" ? "lc" : "lb"} fett" transform="translate(${s * 15} -14) rotate(${s * 40})" d="${geg === "A" ? "M-8 -8L0 3L8 -8" : "M-8 -8A8 8 0 0 0 8 -8"}"/>`).join("")}</g>`;
const gegen = { A: ["B"], B: ["A"], AB: [], 0: ["A", "B"] }, merkmale = { A: ["A"], B: ["B"], AB: ["A", "B"], 0: [] };
const passt = (sp, em) => merkmale[sp].every((m) => merkmale[em].includes(m));

export const karte = {
  id: "blutgruppen", kat: "koerper", titel: "Was sind Blutgruppen?", kurz: "Blutgruppen",
  deckel: `<path class="fa rand" d="M100 14C126 58 164 88 164 126a64 62 0 0 1 -128 0C36 88 74 58 100 14Z"/><g transform="translate(100 128)">${[0, 60, 120, 180, 240, 300].map((w, i) => `<g transform="rotate(${w})">${i % 2 ? `<circle cy="-39" r="9" class="fb rand"/>` : `<path class="fc rand" d="M-11 -30H11L0 -50Z"/>`}</g>`).join("")}<circle r="32" class="fp rand"/><circle r="15" class="fa rand"/></g>`,
};

export default {
  einstieg: "Um 1900 mischte Karl Landsteiner in Wien das Blut von 22 Menschen miteinander. Manchmal passierte nichts, manchmal verklumpte es. Er fand heraus, warum, und bekam dafür den Nobelpreis.",
  schaetz: { f: "Die seltenste der vier Blutgruppen in Österreich ist AB. Wie viele von 100 Menschen haben sie?", min: 0, max: 50, schritt: 1, r: 7, e: "von 100", w: "Nur 7 von 100. Am häufigsten ist A mit 41, dann kommen 0 mit 37 und B mit 15." },
  schritte: [
    {
      h: "Zwei Merkmale machen vier Gruppen",
      t: ["Auf der Oberfläche der roten Blutkörperchen sitzen Merkmale, die Antigene. Zwei sind besonders wichtig, sie heißen A und B. Du kannst eines davon haben, beide oder keines. Keines heißt Blutgruppe 0.",
        "Im flüssigen Teil des Bluts schwimmen dazu Antikörper. Sie richten sich gegen das Merkmal, das dir fehlt. Wer Gruppe A hat, trägt also Antikörper gegen B in sich."],
      g(el) {
        const s = bild(el, 340, 216, "Rotes Blutkörperchen mit Merkmalen und Antikörpern", `<rect width="340" height="216" rx="8" class="fd"/><g id="z"></g><g id="a"></g>`), z = zeile(el);
        const pl = [[238, 54, 20], [300, 88, -25], [232, 130, -10], [296, 166, 15]]; let g = "A";
        wahl(el, G, (i) => {
          g = G[i]; $(s, "#z").innerHTML = zelle(106, 108, 62, g, 10);
          z.innerHTML = [`Dreiecke: Merkmal <b>A</b>. Die Antikörper mit runder Mulde passen auf <b>B</b>.`, `Kugeln: Merkmal <b>B</b>. Die Antikörper mit spitzer Kerbe passen auf <b>A</b>.`, `<b>Beide</b> Merkmale, dafür <b>keine</b> Antikörper gegen A oder B.`, `<b>Kein</b> Merkmal, dafür Antikörper gegen <b>A und B</b>.`][i];
        });
        lauf(el, (t) => { const q = gegen[g]; $(s, "#a").innerHTML = q.length ? pl.map(([x, y, w], i) => anti(x + 5 * Math.sin(t * 0.9 + i * 2), y + 5 * Math.cos(t * 0.7 + i), w + 8 * Math.sin(t * 0.8 + i), q[i % q.length], 1.05)).join("") : T(262, 112, "keine Antikörper", "klein mitte"); });
        zeile(el, "Schematisch, die Formen sind erfunden.");
      },
    },
    {
      h: "Falsch gemischt verklumpt es",
      t: ["Bekommst du Blut mit einem fremden Merkmal, heften sich deine Antikörper daran. Die roten Blutkörperchen kleben zusammen, und das kann lebensgefährlich sein. Vor jeder Übertragung wird deshalb genau getestet.",
        "Blutkörperchen der Gruppe 0 haben kein Merkmal und passen darum zu allen. Menschen mit AB vertragen alle vier. Hilf den Patienten und tipp jeden Beutel an, der passt."],
      g(el) {
        let em = 0, ok = new Set(), nein = new Set(), wahlB = -1; const folge = ["A", "0", "B", "AB"], X = [48, 129, 211, 292];
        const lose = [[52, 150], [96, 188], [140, 148], [184, 190], [228, 150], [272, 188], [306, 150]], klump = [[120, 158], [148, 150], [136, 182], [166, 176], [176, 148], [198, 170], [212, 146]], frei = [[96, 146, 20], [184, 148, -30], [268, 146, 15], [140, 190, 200], [228, 192, -15], [56, 188, 40]];
        const s = bild(el, 340, 226, "Vier Blutbeutel und das Blut des Patienten", `<path class="lt fett" d="M12 8H328"/>${G.map((g, i) => `<g class="b"><path class="lt dick" d="M${X[i]} 8V20"/><path class="f${F[g]} rand" d="M${X[i] - 26} 26Q${X[i] - 26} 18 ${X[i] - 18} 18H${X[i] + 18}Q${X[i] + 26} 18 ${X[i] + 26} 26V68Q${X[i] + 26} 84 ${X[i] + 8} 86V94H${X[i] - 8}V86Q${X[i] - 26} 84 ${X[i] - 26} 68Z"/>${T(X[i], 61, g, `gross mitte ${auf(g)}`)}<g class="m"></g></g>`).join("")}<rect x="6" y="122" width="328" height="98" rx="46" class="fd rand"/><text x="170" y="114" class="mitte fett" id="p"></text><g id="i"></g>`);
        const z = zeile(el);
        const mal = () => {
          const e = folge[em], sp = G[wahlB];
          $(s, "#p").textContent = `Patient mit Blutgruppe ${e}`;
          $$(s, ".b").forEach((b, i) => { const [x, y] = [X[i] + 24, 82]; $(b, ".m").innerHTML = ok.has(i) ? `<circle cx="${x}" cy="${y}" r="13" class="fp rand"/><path class="lt dick" d="M${x - 6} ${y}l4 6l8 -11"/>` : nein.has(i) ? `<circle cx="${x}" cy="${y}" r="13" class="fl"/><path class="lp dick" d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10"/>` : ""; });
          const ak = gegen[e], gut = sp && passt(sp, e);
          $(s, "#i").innerHTML = (sp ? (gut ? lose : klump).map(([x, y], i) => zelle(x, y, gut ? 15 : 14, sp, 6, i * 25)).join("") : "") + (ak.length ? (sp && !gut ? [[108, 178, 60], [150, 168, 180], [188, 186, 10], [230, 160, 80]].map(([x, y, w]) => anti(x, y, w, merkmale[sp].find((m) => ak.includes(m)), 0.5)) : frei.map(([x, y, w], i) => anti(x, y, w, ak[i % ak.length], 0.5))).join("") : "");
        };
        const neu = () => { ok = new Set(); nein = new Set(); wahlB = -1; const n = G.filter((g) => passt(g, folge[em])).length; z.innerHTML = `Welche Beutel passen? Es ${n === 1 ? "gibt nur <b>einen</b>" : `sind <b>${["", "", "zwei", "drei", "vier"][n]}</b>`}.`; mal(); };
        tippbar(s, ".b", (i) => {
          wahlB = i; const e = folge[em], gut = passt(G[i], e); (gut ? ok : nein).add(i); mal();
          const alle = G.filter((g) => passt(g, e)).length === ok.size;
          z.innerHTML = !gut ? `<b>Verklumpt.</b> Beutel ${G[i]} bringt ein Merkmal mit, gegen das der Patient Antikörper hat.` : alle ? `<b>Alle gefunden.</b> Weiter zum nächsten Patienten.` : `<b>${G[i]} passt</b>, die Zellen schwimmen frei. Es gibt noch mehr.`;
        });
        knopf(el, "Nächster Patient", () => { em = (em + 1) % 4; neu(); });
        neu();
        zeile(el, "Vereinfacht: nur rote Blutkörperchen, ohne Rhesusfaktor.");
      },
    },
    {
      h: "Dazu kommt Plus oder Minus",
      t: ["Ein drittes Merkmal ist der Rhesusfaktor D. In Österreich haben ihn rund 81 von 100 Menschen, sie sind Rhesus positiv. Den anderen 19 fehlt er. Den Namen hat er von den Rhesusaffen, mit denen Landsteiner 1940 geforscht hat.",
        "Wer Rhesus negativ ist, soll kein positives Blut bekommen. Darum ist 0 negativ für Notfälle so gefragt: kein A, kein B, kein D. Schau dir an, wie sich 100 Menschen aufteilen."],
      g(el) {
        const n = { A: 41, 0: 37, B: 15, AB: 7 }, neg = { A: 8, 0: 7, B: 3, AB: 1 }, R = ["A", "0", "B", "AB"], leute = R.flatMap((g) => Array.from({ length: n[g] }, (_, i) => [g, i >= n[g] - neg[g]]));
        const s = bild(el, 340, 208, "Hundert Menschen nach Blutgruppen", `<g>${leute.map((_, i) => `<path class="p" transform="translate(${11.5 + Math.floor(i / 5) * 16.7} ${32 + (i % 5) * 36})" d="M0 0a5.4 5.4 0 1 1 .01 0ZM-6.5 21V8Q-6.5 3 0 3T6.5 8V21Z"/>`).join("")}</g>${R.map((g, i) => T([76, 206, 287, 323][i], 14, g, "mitte fett")).join("")}`);
        const z = zeile(el); let g = "A", rh = false, k = null;
        const mal = () => { $$(s, ".p").forEach((p, i) => { const [q, m] = leute[i]; setze(p, { class: `p rand ${q !== g ? "fd" : rh && !m ? "fp" : `f${F[g] === "d" ? "l" : F[g]}`}`, opacity: q === g ? 1 : 0.55 }); }); z.innerHTML = rh ? `Rund <b>${neg[g]} von 100</b> ${neg[g] === 1 ? "ist" : "sind"} ${g} negativ. Rhesus positiv sind die leeren Figuren.` : `<b>${n[g]} von 100</b> Menschen haben Blutgruppe ${g}.`; };
        wahl(el, R, (i) => { g = R[i]; mal(); });
        k = knopf(el, "Nur Rhesus negativ zeigen", () => { rh = !rh; k.textContent = rh ? "Alle zeigen" : "Nur Rhesus negativ zeigen"; mal(); });
        zeile(el, "Österreich, gerundet. Rhesus negativ je Gruppe selbst gerechnet.");
      },
    },
    {
      h: "Die Blutgruppe ist geerbt",
      t: ["Von jedem Elternteil bekommst du eine Anlage: A, B oder 0. A und B setzen sich gegen 0 durch. Kommen A und B zusammen, zeigen sich beide. Gruppe 0 hast du nur mit zwei Nullen.",
        "Deshalb können Eltern mit A und B ein Kind mit 0 haben. Beide tragen dann eine versteckte 0 in sich und geben genau die weiter. Tipp auf die runden Anlagen und stell andere Eltern zusammen."],
      g(el) {
        const an = [["A", "0"], ["B", "0"]], R = ["A", "B", "0"], gr = ([a, b]) => (a === b ? a : a === "0" ? b : b === "0" ? a : "AB"), KX = [47, 129, 211, 293], EX = [84, 256];
        const mensch = (x, y, g, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="f${F[g]} rand" d="M-30 58V34Q-30 18 -12 18H12Q30 18 30 34V58Z"/><circle r="16" class="fp rand"/></g>${T(x, y + 47 * k, g, `mittel mitte fett ${auf(g)}`)}`;
        const s = bild(el, 340, 236, "Eltern und vier mögliche Kinder", `<path class="ld dick" d="M${EX[0]} 98V132M${EX[1]} 98V132M${KX[0]} 146V132H${KX[3]}V146M${KX[1]} 132V146M${KX[2]} 132V146"/><g id="e"></g>${[0, 1, 2, 3].map((i) => `<g class="c"><circle cx="${EX[i >> 1] + (i % 2 ? 24 : -24)}" cy="98" r="24" fill="transparent"/><circle cx="${EX[i >> 1] + (i % 2 ? 20 : -20)}" cy="98" r="17"/><text x="${EX[i >> 1] + (i % 2 ? 20 : -20)}" y="104"></text></g>`).join("")}<g id="k"></g>${T(170, 30, "Eltern", "klein mitte")}${T(170, 124, "Kinder", "klein mitte")}`);
        const z = zeile(el);
        const mal = () => {
          $(s, "#e").innerHTML = an.map((a, i) => mensch(EX[i], 20, gr(a), 1)).join("");
          $$(s, ".c").forEach((c, i) => { const v = an[i >> 1][i % 2]; setze(c.children[1], { class: `f${F[v]} rand` }); setze(c.children[2], { class: `mittel mitte fett ${auf(v)}` }); c.children[2].textContent = v; });
          const ki = an[0].flatMap((a) => an[1].map((b) => [a, b])), zahl = {}; ki.forEach((q) => { zahl[gr(q)] = (zahl[gr(q)] || 0) + 25; });
          $(s, "#k").innerHTML = ki.map((q, i) => `${mensch(KX[i], 158, gr(q), 0.86)}${T(KX[i], 226, `${q[0]} + ${q[1]}`, "klein mitte")}`).join("");
          const l = G.filter((g) => zahl[g]).map((g) => `<b>${g}</b>\u00a0${zahl[g]}\u00a0%`);
          z.innerHTML = `Eltern ${gr(an[0])} und ${gr(an[1])}. Kinder: ${l.join(", ")}.`;
        };
        tippbar(s, ".c", (i) => { const a = an[i >> 1]; a[i % 2] = R[(R.indexOf(a[i % 2]) + 1) % 3]; mal(); }); mal();
        zeile(el, "Die Prozente gelten für jedes Kind neu. Vereinfacht, ohne Rhesusfaktor.");
      },
    },
  ],
  paare: [["Antigen", "Merkmal außen am Blutkörperchen"], ["Antikörper", "heftet sich an fremde Merkmale"], ["Blutgruppe 0", "weder A noch B auf den Zellen"], ["Rhesus positiv", "das Merkmal D ist da"]],
  merk: "Die Blutgruppe beschreibt, welche Merkmale auf deinen roten Blutkörperchen sitzen. Fremde Merkmale lösen eine Abwehr aus, deshalb muss Spenderblut passen.",
  frage: { f: "Warum passen rote Blutkörperchen der Gruppe 0 zu allen anderen Gruppen?", a: ["Weil sie alle Merkmale zugleich tragen", "Weil 0 die häufigste Gruppe in Österreich ist", "Weil auf ihnen weder A noch B sitzt"], r: 2, w: "Wo kein fremdes Merkmal ist, haben die Antikörper nichts zum Anheften. Beim Rhesusfaktor muss es trotzdem passen." },
  quellen: [["Gesundheitsportal Österreich: Blutgruppenuntersuchung (Stand Dezember 2022)", "https://www.gesundheit.gv.at/labor/laborwerte/blutgruppenserologie-transfusion/blutgruppenuntersuchung.html"], ["Apotheken Umschau: Blutgruppen A, B, AB, 0", "https://www.apotheken-umschau.de/diagnose/laborwerte/blutgruppen-a-b-ab-0-positiv-und-negativ-742271.html"], ["Planet Wissen: Blutgruppen", "https://www.planet-wissen.de/natur/anatomie_des_menschen/blut_saft_des_lebens/pwieblutgruppen100.html"], ["wissen.de: Wie Karl Landsteiner die Blutgruppen entdeckte", "https://www.wissen.de/wie-karl-landsteiner-die-blutgruppen-entdeckte"], ["Austria-Forum: Karl Landsteiner", "https://austria-forum.org/af/AEIOU/Landsteiner_Karl"], ["Rhesus negativ je Gruppe und Vererbung: eigene Rechnung", ""]],
};
