import { $, $$, bild, zeile, regler, wahl, knopf, setze, T } from "../grafik.js";

export default {
  einstieg: "Von der Idee bis zum gültigen Gesetz sind es in Österreich fünf Stationen. An jeder kann es hängen bleiben.",
  schritte: [
    {
      h: "Wer ein Gesetz vorschlagen darf",
      t: ["Die meisten Vorschläge kommen von der Bundesregierung. Das nennt man Regierungsvorlage. Vorher können bei der Begutachtung alle ab 14 Jahren online ihre Meinung dazu abgeben.",
        "Es gibt aber noch andere Wege hinein: über Abgeordnete, Ausschüsse, den Bundesrat oder ein Volksbegehren."],
      g(el) {
        const w = [["Regierung", "Im Ministerrat müssen alle Regierungsmitglieder zustimmen."], ["Abgeordnete", "Mindestens fünf Abgeordnete zum Nationalrat stellen gemeinsam einen Antrag."], ["Bundesrat", "Der Bundesrat selbst oder ein Drittel seiner Mitglieder."], ["Ausschuss", "Wenn es zu einem Thema passt, das dort gerade behandelt wird."], ["Volksbegehren", "Ab 100.000 Unterschriften muss sich der Nationalrat damit befassen."]];
        const s = bild(el, 340, 208, "Fünf Wege führen in den Nationalrat", `${w.map(([n], i) => `<path id="p${i}" class="ld dick" d="M138 ${22 + i * 41}C190 ${22 + i * 41} 190 104 232 104"/><g class="tipp" tabindex="0" role="button" aria-label="${n}"><rect x="4" y="${5 + i * 41}" width="134" height="34" rx="6" class="fd rand"/>${T(71, 27 + i * 41, n, "mitte")}</g>`).join("")}
          <path class="fa rand" d="M232 76L282 48L332 76Z"/><rect x="238" y="76" width="88" height="70" class="fp rand"/>${[0, 1, 2, 3].map((i) => `<rect x="${246 + i * 21}" y="82" width="9" height="58" class="fa rand"/>`).join("")}<rect x="232" y="146" width="100" height="10" class="fa rand"/>${T(282, 178, "Nationalrat", "mitte fett")}`);
        const z = zeile(el);
        const nimm = (i) => { $$(s, ".tipp rect").forEach((r, j) => setze(r, { class: `${i === j ? "fb" : "fd"} rand` })); $$(s, ".tipp text").forEach((r, j) => setze(r, { class: `mitte ${i === j ? "aufb" : ""}` })); w.forEach((_, j) => setze($(s, `#p${j}`), { class: `${i === j ? "lb fett" : "ld dick"}` })); z.innerHTML = `<b>${w[i][0]}:</b> ${w[i][1]}`; };
        $$(s, ".tipp").forEach((g, i) => { g.addEventListener("click", () => nimm(i)); g.addEventListener("keydown", (e) => { if (e.key === "Enter") nimm(i); }); });
        nimm(0);
      },
    },
    {
      h: "Abstimmung im Nationalrat",
      t: ["Zuerst berät ein Ausschuss aus Fachpolitikern den Entwurf. Dann stimmen die 183 Abgeordneten ab. Für ein normales Gesetz muss mindestens ein Drittel da sein, und mehr als die Hälfte der abgegebenen Stimmen muss Ja lauten.",
        "Die Verfassung ist besser geschützt: Da müssen mindestens die Hälfte anwesend und zwei Drittel dafür sein."],
      g(el) {
        let art = 0, da = 170, ja = 95;
        const plaetze = [];
        [[52, 20], [70, 27], [88, 34], [106, 41], [124, 61]].forEach(([r, n]) => { for (let i = 0; i < n; i++) { const w = Math.PI - (Math.PI * i) / (n - 1); plaetze.push([170 + r * 1.22 * Math.cos(w), 146 - r * Math.sin(w), w]); } });
        plaetze.sort((a, b) => b[2] - a[2]);
        const s = bild(el, 340, 168, "Sitzplätze im Nationalrat mit Ja- und Nein-Stimmen", `<g class="voll">${plaetze.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`).join("")}</g><text id="t" x="170" y="142" class="gross mitte"></text>`);
        const z = zeile(el);
        const mal = () => {
          const j = Math.min(ja, da);
          $$(s, "circle").forEach((c, i) => setze(c, { class: i < j ? "fa" : i < da ? "fb" : "fd" }));
          const genug = da >= (art ? 92 : 61), mehr = art ? j * 3 >= da * 2 : j * 2 > da;
          $(s, "#t").textContent = genug && mehr ? "Ja" : "Nein";
          z.innerHTML = !genug ? `Zu wenige anwesend, es müssen mindestens <b>${art ? 92 : 61}</b> sein.` : mehr ? `<b>Angenommen</b> mit ${j} von ${da} Stimmen.` : `<b>Abgelehnt.</b> Nötig wären ${art ? Math.ceil((da * 2) / 3) : Math.floor(da / 2) + 1} Stimmen.`;
        };
        wahl(el, ["Normales Gesetz", "Verfassung"], (i) => { art = i; mal(); });
        regler(el, { name: "Anwesend", min: 0, max: 183, wert: da, text: (w) => w }, (w) => { da = w; mal(); });
        regler(el, { name: "Ja-Stimmen", min: 0, max: 183, wert: ja, text: (w) => Math.min(w, da) }, (w) => { ja = w; mal(); });
      },
    },
    {
      h: "Der Bundesrat darf bremsen",
      t: ["Danach geht das Gesetz an den Bundesrat, die Vertretung der neun Bundesländer. Er hat acht Wochen Zeit und kann Einspruch erheben.",
        "Aufhalten kann er es meistens nicht, nur verzögern. Der Nationalrat kann nämlich auf seinem Beschluss beharren. Ein echtes Veto hat der Bundesrat nur in wenigen Fällen, etwa wenn den Ländern Rechte weggenommen würden."],
      g(el) {
        const s = bild(el, 340, 150, "Weg vom Nationalrat über den Bundesrat zur Unterschrift", `
          <path id="w1" class="ld fett" d="M96 58H126"/><path id="w2" class="ld fett" d="M216 58H246"/><path id="w3" class="ld fett" d="M170 88C170 132 54 132 54 90M54 90l-9 11M54 90l9 11"/>
          <rect x="8" y="30" width="90" height="56" rx="8" class="fa rand"/>${T(53, 63, "Nationalrat", "klein mitte aufa")}<rect x="126" y="30" width="90" height="56" rx="8" id="b" class="fb rand"/>${T(171, 63, "Bundesrat", "klein mitte aufb")}<rect x="246" y="30" width="86" height="56" rx="8" id="u" class="fd rand"/>${T(289, 63, "Unterschrift", "klein mitte")}<text id="t" x="112" y="146" class="klein mitte"></text>`);
        const z = zeile(el);
        wahl(el, ["Stimmt zu", "Wartet ab", "Einspruch"], (i) => {
          setze($(s, "#w1"), { class: "lt fett" }); setze($(s, "#w2"), { class: i < 2 ? "lt fett" : "ld fett" }); setze($(s, "#w3"), { class: i === 2 ? "lt fett" : "ld", opacity: i === 2 ? 1 : 0.35 });
          $(s, "#t").textContent = i === 2 ? "zurück" : "";
          z.innerHTML = ["Das Gesetz geht sofort weiter.", "Nach <b>acht Wochen</b> geht es automatisch weiter.", "Zurück in den Nationalrat. Ist dort mindestens die Hälfte da, kann er das Gesetz <b>noch einmal beschließen</b>. Dann gilt es."][i];
        });
      },
    },
    {
      h: "Unterschreiben und verlautbaren",
      t: ["Zum Schluss prüft der Bundespräsident, ob das Gesetz nach den Regeln der Verfassung zustande gekommen ist, und beurkundet es. Der Kanzler unterschreibt als Zweiter.",
        "Dann wird es im Bundesgesetzblatt veröffentlicht, heute online. Steht nichts anderes drin, gilt es ab dem nächsten Tag."],
      g(el) {
        const st = [["Vorschlag", "Jemand bringt den Entwurf ein."], ["Nationalrat", "Ausschuss, Debatte, Abstimmung."], ["Bundesrat", "Zustimmen, abwarten oder Einspruch."], ["Unterschrift", "Bundespräsident und Kanzler."], ["Gesetzblatt", "Veröffentlicht, ab dem nächsten Tag gültig."]];
        const x = [40, 105, 170, 235, 300], y = [140, 108, 80, 54, 28];
        const s = bild(el, 340, 190, "Treppe mit fünf Stationen", `${x.map((X, i) => `<rect x="${X - 32}" y="${y[i] + 16}" width="64" height="${174 - y[i] - 16}" class="fd rand" id="s${i}"/>${T(X, 188, i + 1, "klein mitte")}`).join("")}<g id="p"><rect x="-14" y="-24" width="28" height="36" rx="2" class="fp rand"/>${T(0, 2, "§", "gross mitte")}</g>`);
        const z = zeile(el);
        regler(el, { name: "Station", min: 0, max: 4, wert: 0, text: (i) => `${i + 1} von 5` }, (i) => {
          setze($(s, "#p"), { transform: `translate(${x[i]} ${y[i] + 2})` });
          st.forEach((_, j) => setze($(s, `#s${j}`), { class: `${j < i ? "fb" : j === i ? "fa" : "fd"} rand` }));
          z.innerHTML = `<b>${st[i][0]}:</b> ${st[i][1]}`;
        });
      },
    },
  ],
  merk: "Vorschlag, Nationalrat, Bundesrat, Unterschrift, Gesetzblatt. Der Nationalrat entscheidet, der Bundesrat kann meistens nur verzögern.",
  frage: {
    f: "Der Bundesrat erhebt Einspruch gegen ein normales Gesetz. Ist es damit gescheitert?",
    a: ["Ja, es muss ganz neu begonnen werden", "Nein, der Nationalrat kann es noch einmal beschließen", "Ja, außer der Bundespräsident widerspricht"],
    r: 1, w: "Das ist der Beharrungsbeschluss. Der Einspruch wirkt nur aufschiebend.",
  },
  quellen: [
    ["oesterreich.gv.at: Der Weg der Bundesgesetzgebung", "https://www.oesterreich.gv.at/de/themen/transparenz_und_partizipation_in_der_demokratie/demokratie-und-wahlen/demokratie/3/Seite.2230005"],
    ["Parlament: Weg eines Bundesgesetzes", "https://www.parlament.gv.at/verstehen/gesetzgebung/weg-eines-gesetzes"],
    ["Parlament: Wie wirkt der Bundesrat mit?", "https://www.parlament.gv.at/fachinfos/rlw/Wie-wirkt-der-Bundesrat-im-Gesetzgebungsverfahren-mit"],
    ["Parlament: Technischer Verfahrensablauf", "https://www.parlament.gv.at/verstehen/gesetzgebung/verfahrensablauf/"],
  ],
};
