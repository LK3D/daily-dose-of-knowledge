import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, grenze, ruhig, T } from "../grafik.js";

export const karte = {
  id: "gesetz", kat: "politik", titel: "Wie entsteht ein Gesetz in Österreich?", kurz: "Gesetzgebung",
  deckel: `<path class="fa rand" d="M16 72L100 22L184 72Z"/><rect x="26" y="72" width="148" height="14" class="fb rand"/>${[0, 1, 2, 3].map((i) => `<rect x="${36 + i * 37}" y="86" width="17" height="66" class="fp rand"/>`).join("")}<rect x="26" y="152" width="148" height="12" class="fb rand"/><rect x="14" y="164" width="172" height="14" class="fa rand"/><circle cx="100" cy="53" r="9" class="fc rand"/>`,
};

export default {
  einstieg: "Von der Idee bis zum gültigen Gesetz sind es in Österreich fünf Stationen. An jeder kann es hängen bleiben.",
  schaetz: { f: "Im Nationalrat sitzen 183 Abgeordnete. Wie viele Ja-Stimmen reichen für ein normales Gesetz im Extremfall?", min: 1, max: 183, schritt: 1, r: 31, e: "Stimmen", w: "31. Es muss nur ein Drittel da sein, also 61 Abgeordnete, und davon mehr als die Hälfte mit Ja stimmen." },
  schritte: [
    {
      h: "Wer ein Gesetz vorschlagen darf",
      t: ["Die meisten Vorschläge kommen von der Bundesregierung. Das nennt man Regierungsvorlage. Vorher können bei der Begutachtung alle ab 14 Jahren online ihre Meinung dazu abgeben.",
        "Es gibt aber noch andere Wege hinein: über Abgeordnete, Ausschüsse, den Bundesrat oder ein Volksbegehren."],
      g(el) {
        const w = [["Regierung", "Der Ministerrat muss den Entwurf einstimmig beschließen."], ["Abgeordnete", "Mindestens fünf Abgeordnete zum Nationalrat stellen gemeinsam einen Antrag."], ["Bundesrat", "Der Bundesrat selbst oder ein Drittel seiner Mitglieder."], ["Ausschuss", "Wenn es zu einem Thema passt, das dort gerade behandelt wird."], ["Volksbegehren", "Ab 100.000 Unterschriften muss sich der Nationalrat damit befassen."]];
        const wer = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="fp rand" d="M-6 9a6 7 0 0 1 12 0Z"/><circle cy="-3" r="4" class="fp rand"/></g>`;
        const icon = [
          `${wer(-9, -4, 0.9)}${wer(9, -4, 0.9)}${wer(0, -7, 0.9)}<ellipse cy="7" rx="15" ry="6" class="fc rand"/>`,
          `${wer(-10, -5, 0.8)}${wer(0, -5, 0.8)}${wer(10, -5, 0.8)}${wer(-5, 6, 0.8)}${wer(5, 6, 0.8)}`,
          `<path class="fp rand" d="M-13 -13H13V2Q13 11 0 15Q-13 11 -13 2Z"/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<circle cx="${c * 7 - 7}" cy="${r * 7 - 8}" r="2" class="fl"/>`).join("")).join("")}`,
          `<rect x="-12" y="-13" width="19" height="25" rx="1" class="fp rand"/><path class="lt" d="M-8 -7H3M-8 -2H0"/><path class="lt dick" d="M9 8L15 14"/><circle cx="4" cy="3" r="7" class="fc rand"/>`,
          `<rect x="-12" y="-13" width="21" height="26" rx="1" class="fp rand"/><path class="lt" d="M-8 -7q3 -4 5 0t5 0M-8 0q3 -4 5 0t5 0M-8 7q3 -4 5 0"/><path class="fc rand" d="M3 9L13 -5L17 -2L7 12L2 13Z"/>`];
        const s = bild(el, 340, 212, "Fünf Wege führen in den Nationalrat", `${w.map(([n], i) => `<path id="p${i}" class="ld dick" d="M154 ${22 + i * 42}C200 ${22 + i * 42} 196 128 244 128"/><g class="weg" aria-label="${n}"><rect x="4" y="${3 + i * 42}" width="150" height="38" rx="7" class="fd rand"/><g transform="translate(24 ${22 + i * 42})">${icon[i]}</g>${T(46, 27 + i * 42, n)}</g>`).join("")}
          <path class="fa rand" d="M236 84L286 52L336 84Z"/><circle cx="286" cy="72" r="5" class="fc rand voll"/><rect x="242" y="84" width="88" height="74" class="fp rand"/>${[0, 1, 2, 3].map((i) => `<rect x="${250 + i * 21}" y="90" width="9" height="62" class="fa rand"/>`).join("")}<rect x="236" y="158" width="100" height="10" class="fa rand"/>${T(286, 188, "Nationalrat", "mitte fett")}
          <g id="b"><rect x="-9" y="-12" width="18" height="24" rx="1" class="fp rand"/>${T(0, 5, "§", "mitte fett")}</g>`);
        const z = zeile(el); let akt = 0, t0 = 0, jetzt = 0;
        const flug = (k) => { const l = $(s, `#p${akt}`), p = l.getPointAtLength(l.getTotalLength() * k); setze($(s, "#b"), { transform: `translate(${p.x} ${p.y})` }); };
        const nimm = (i) => {
          akt = i; t0 = jetzt; if (ruhig()) flug(1);
          $$(s, ".weg").forEach((g, j) => { setze(g.firstElementChild, { class: `${i === j ? "fb" : "fd"} rand` }); setze(g.lastElementChild, { class: i === j ? "aufb" : "" }); });
          w.forEach((_, j) => setze($(s, `#p${j}`), { class: i === j ? "lb fett" : "ld dick" })); z.innerHTML = `<b>${w[i][0]}:</b> ${w[i][1]}`;
        };
        tippbar(s, ".weg", nimm); nimm(0);
        lauf(el, (t) => { jetzt = t; const k = Math.min(1, (t - t0) / 1.1); flug(1 - (1 - k) ** 2); });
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
        let art = 0, t0 = 0, jetzt = 0;
        const s = bild(el, 340, 196, "Der Entwurf wandert vom Nationalrat durch das Tor des Bundesrats zur Unterschrift", `
          <path class="ld fett" d="M4 160H336"/><path id="u" class="ld dick punktiert" d="M52 118C96 6 238 6 288 112"/>
          <path class="fa rand" d="M8 92L52 64L96 92Z"/><circle cx="52" cy="82" r="4.500" class="fc rand voll"/><rect x="14" y="92" width="76" height="58" class="fp rand"/>${[0, 1, 2, 3].map((i) => `<rect x="${21 + i * 18}" y="98" width="8" height="46" class="fa rand"/>`).join("")}<rect x="8" y="150" width="88" height="10" class="fa rand"/>
          <g id="g">${[0, 1, 2, 3, 4].map((i) => `<path class="lt dick" d="M${156 + i * 9} 96V158"/>`).join("")}<path class="lt dick" d="M152 112H196M152 134H196"/></g>
          <rect x="140" y="92" width="12" height="68" class="fb rand"/><rect x="196" y="92" width="12" height="68" class="fb rand"/><rect x="132" y="76" width="84" height="18" rx="3" class="fb rand"/><g class="voll">${Array.from({ length: 9 }, (_, i) => `<circle cx="${142 + i * 8}" cy="85" r="2.600" class="fc"/>`).join("")}</g>
          <path class="fc rand" d="M246 134H332V142H246Z"/><path class="fd rand" d="M254 142H264V160H254ZM314 142H324V160H314Z"/><path class="lt dick" d="M316 134V126"/><path class="fa rand" d="M312 126L316 100H322L320 126Z"/>
          <g id="k"><rect x="106" y="8" width="136" height="50" rx="4" class="fp rand"/><path class="fa rand" d="M106 29V12Q106 8 110 8H238Q242 8 242 12V29Z"/>${T(174, 23, "8 Wochen", "klein mitte aufa")}${Array.from({ length: 8 }, (_, i) => `<rect class="fd rand wo" x="${112 + i * 16}" y="36" width="12" height="14"/>`).join("")}</g>
          <g id="p"><rect x="-14" y="-19" width="28" height="38" rx="2" class="fp rand"/>${T(0, 0, "§", "mittel mitte fett")}<path id="st" class="la dick" d="M-9 11q3 -8 6 0t6 -2t6 0"/></g>
          ${T(52, 184, "Nationalrat", "klein mitte")}${T(174, 184, "Bundesrat", "klein mitte")}${T(289, 184, "Unterschrift", "klein mitte")}`);
        const z = zeile(el);
        // Zeigt den Entwurf q Sekunden nach dem Knopfdruck. m = Stück vom Weg, a bis b in Sekunden.
        const zeig = (q) => {
          const m = (a, b) => grenze((q - a) / (b - a), 0, 1), warte = art === 1 ? 2.4 : 0;
          let x = 116, y = 140, tor = 0;
          if (art < 2) { tor = m(warte + 0.2, warte + 0.7); x += m(warte + 0.7, warte + 2) * 172; y -= m(warte + 1.7, warte + 2) * 26; } else {
            const l = $(s, "#u"), k = m(1.9, 3.4), p = l.getPointAtLength(l.getTotalLength() * k); x -= m(0.5, 1.2) * 64; if (q > 1.9) { x = p.x; y = p.y; } else y -= m(0.5, 1.2) * 22;
          }
          setze($(s, "#p"), { transform: `translate(${x} ${y})` }); setze($(s, "#g"), { transform: `translate(174 94) scale(1 ${1 - tor * 0.88}) translate(-174 -94)` });
          setze($(s, "#st"), { opacity: (art === 1 ? q > 4.5 : art ? q > 3.4 : q > 2.1) ? 1 : 0 });
          $$(s, ".wo").forEach((r, i) => setze(r, { class: `${q * 3.4 > i + 0.5 ? "fc" : "fd"} rand wo` }));
        };
        wahl(el, ["Stimmt zu", "Wartet ab", "Einspruch"], (i) => {
          art = i; t0 = jetzt; setze($(s, "#k"), { opacity: i === 1 ? 1 : 0 }); setze($(s, "#u"), { opacity: i === 2 ? 1 : 0 }); zeig(ruhig() ? 9 : 0);
          z.innerHTML = ["Das Tor geht auf, das Gesetz geht sofort weiter.", "Nach <b>acht Wochen</b> geht es automatisch weiter.", "Zurück in den Nationalrat. Ist dort mindestens die Hälfte da, kann er das Gesetz <b>noch einmal beschließen</b>. Dann gilt es."][i];
        });
        lauf(el, (t) => { jetzt = t; if (!ruhig()) zeig(t - t0); });
      },
    },
    {
      h: "Unterschreiben und verlautbaren",
      t: ["Zum Schluss prüft der Bundespräsident, ob das Gesetz nach den Regeln der Verfassung zustande gekommen ist, und beurkundet es. Der Kanzler unterschreibt als Zweiter.",
        "Dann wird es im Bundesgesetzblatt veröffentlicht, heute online. Steht nichts anderes drin, gilt es ab dem nächsten Tag."],
      g(el) {
        const sag = ["Tipp zuerst auf das Feld für den <b>Bundespräsidenten</b>.", "<b>Beurkundet:</b> Das Gesetz ist nach den Regeln der Verfassung zustande gekommen. Jetzt das Feld für den Kanzler.", "Der <b>Kanzler</b> hat als Zweiter unterschrieben. Jetzt veröffentlichen, tipp auf den Bildschirm.", "<b>Veröffentlicht.</b> Steht nichts anderes drin, gilt das Gesetz ab morgen. Noch einmal tippen fängt von vorne an."];
        let n = 0;
        const s = bild(el, 340, 218, "Gesetz mit zwei Unterschriftsfeldern und einem Bildschirm", `
          <path class="fd rand" d="M18 12H202V214H18Z"/><path class="fp rand" d="M10 4H194V206H10Z"/>${T(102, 28, "§ Bundesgesetz", "mitte fett")}<path class="ld dick" d="M26 44H178M26 56H170M26 68H176"/>
          ${[["Bundespräsident", "M52 104q6 -24 13 -5t13 -3q7 -15 12 0t13 -2q9 -12 14 2t22 -4"], ["Bundeskanzler", "M50 168q9 -26 15 -3q7 -18 14 0t15 -5q7 -9 11 5t27 -8"]].map(([t, d], i) => `<g class="f"><rect x="22" y="${80 + i * 64}" width="160" height="36" class="leer"/><path d="${d}" class="lb dick u" pathLength="1"/>${T(102, 132 + i * 64, t, "klein mitte")}</g>`).join("")}
          <g id="si"><path class="fa rand" d="M156 84l4 5 6 -2 1 6 6 2 -3 6 3 6 -6 2 -1 6 -6 -2 -4 5 -4 -5 -6 2 -1 -6 -6 -2 3 -6 -3 -6 6 -2 1 -6 6 2Z"/><circle cx="156" cy="101" r="6" class="fp rand"/></g>
          <g class="f"><rect x="214" y="46" width="120" height="84" rx="6" class="fl"/><rect x="221" y="53" width="106" height="70" class="fnacht"/><path class="fl" d="M264 130H284L290 146H258Z"/><rect x="246" y="146" width="56" height="7" class="fl"/><g id="bl"><rect x="254" y="58" width="40" height="60" rx="1" class="fp rand"/>${T(274, 78, "§", "mittel mitte fett")}<path class="ld" d="M260 88H288M260 96H288M260 104H280"/></g><path id="cu" class="la dick" d="M262 88H286M274 76V100"/>${T(272, 174, "Bundesgesetzblatt", "klein mitte")}</g>`);
        const z = zeile(el);
        const mal = () => {
          $$(s, ".u").forEach((u, i) => setze(u, { opacity: n > i ? 1 : 0 })); setze($(s, "#si"), { opacity: n > 0 ? 1 : 0 }); setze($(s, "#bl"), { opacity: n > 2 ? 1 : 0 }); setze($(s, "#cu"), { opacity: n > 2 ? 0 : 1 });
          $$(s, ".f").forEach((g, i) => { if (i < 2) setze(g.firstElementChild, { class: `leer ${n === i ? "dran" : ""}` }); else setze(g.firstElementChild, { class: n === 2 ? "fa" : "fl" }); });
          z.innerHTML = sag[n];
        };
        tippbar(s, ".f", (i) => {
          if (n === 3) { n = 0; mal(); return; }
          if (i === n) { n++; mal(); if (i < 2 && !ruhig()) $$(s, ".u")[i].animate([{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }], 700); return; }
          z.innerHTML = i < n ? `Das ist schon unterschrieben. ${n === 1 ? "Jetzt ist der <b>Kanzler</b> dran." : "Jetzt fehlt noch das <b>Gesetzblatt</b>."}` : `Noch nicht. Zuerst ist der <b>${n ? "Kanzler" : "Bundespräsident"}</b> dran.`;
        });
        mal();
      },
    },
  ],
  paare: [["Nationalrat", "Stimmt mit 183 Abgeordneten ab"], ["Bundesrat", "Kann meistens nur verzögern"], ["Bundespräsident", "Beurkundet das fertig beschlossene Gesetz"], ["Bundesgesetzblatt", "Hier wird es veröffentlicht"]],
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
    ["Kleinste mögliche Mehrheit von 31 Stimmen: eigene Rechnung", ""],
  ],
};
