import { $, $$, bild, zeile, regler, wahl, setze, tippbar, T } from "../grafik.js";

// Vereinfachte Umrisse aus Längen- und Breitengraden.
const px = ([l, b]) => `${((l + 85.6) * 28.6).toFixed(1)} ${((28.1 - b) * 31.3).toFixed(1)}`;
const flaeche = (p) => `M${p.map(px).join("L")}Z`;
const KUBA = [[-84.95, 21.86], [-84.4, 22.05], [-84.1, 22.6], [-83.3, 22.97], [-82.35, 23.15], [-81.6, 23.12], [-81.2, 23.19], [-80.6, 23.03], [-79.9, 22.9], [-79.3, 22.5], [-78.6, 22.35], [-77.9, 22.1], [-77.1, 21.65], [-76.5, 21.25], [-75.8, 21.1], [-75.7, 20.72], [-74.9, 20.66], [-74.5, 20.3], [-74.15, 20.25], [-74.4, 20.05], [-75.1, 19.9], [-75.9, 19.96], [-77.72, 19.83], [-77.15, 20.35], [-77.25, 20.65], [-78.05, 20.7], [-78.5, 21.05], [-78.7, 21.55], [-79.4, 21.55], [-80.1, 21.8], [-80.5, 22.05], [-81.8, 22.2], [-82.1, 22.4], [-81.75, 22.68], [-82.7, 22.7], [-83.3, 22.25], [-83.95, 22.15], [-84.5, 21.8]];
const FLORIDA = [[-82.75, 28.1], [-82.75, 27.6], [-82.1, 26.7], [-81.8, 26.1], [-81.1, 25.15], [-80.4, 25.2], [-80.12, 25.8], [-80.03, 26.8], [-80.55, 28.1]];

export const karte = {
  id: "kuba", kat: "politik", aktuell: true, titel: "Was ist gerade in Kuba passiert?", kurz: "Kuba",
  deckel: `<circle cx="100" cy="100" r="86" class="fd rand"/><path class="lb fett" d="M62 40q10 -9 20 0t20 0 20 0 20 0M54 158q10 -9 20 0t20 0 20 0 20 0"/><g transform="translate(-6 -27) scale(.614)"><path class="fa rand" d="${flaeche(KUBA)}"/><circle cx="80" cy="203" r="10" class="fa rand voll"/></g><circle cx="51" cy="68" r="15" class="lt fett"/><circle cx="51" cy="68" r="6" class="fc rand voll"/>`,
};

export default {
  stand: "31. Dezember 2026",
  einstieg: "Die USA haben Kuba bombardiert, laut ABC News der erste Militäreinsatz gegen das Land seit 1961. Was gesichert ist, was umstritten ist und wie es so weit kam.",
  schaetz: { f: "Wie viele Kilometer trennen Havanna und Key West in Florida?", min: 0, max: 1000, schritt: 5, r: 170, e: "Kilometer", w: "Es sind rund 170 Kilometer Luftlinie, dazwischen liegt nur Meer." },
  schritte: [
    {
      h: "Der Angriff auf Havanna",
      t: ["In der Nacht auf den 28. Dezember, um 2:57 Uhr Ortszeit, haben US-Kampfjets vom Typ F-35 den Hafen von Havanna bombardiert. Laut US-Vertretern wurden vier Lagerhallen getroffen.",
        "Kubas Präsident Miguel Díaz-Canel spricht von einem Verletzten und beschädigter Infrastruktur. Der US-Botschafter bei der UNO sagt, zivile Opfer seien vermieden worden. Unabhängig bestätigt ist das Ausmaß bisher nicht."],
      g(el) {
        const s = bild(el, 340, 272, "Karte: Havanna liegt rund 170 Kilometer von Key West in Florida entfernt", `
          <path class="lb" d="M20 60q8 -7 16 0t16 0M30 78q8 -7 16 0t16 0M206 96q8 -7 16 0t16 0M224 114q8 -7 16 0t16 0M20 226q8 -7 16 0t16 0M150 246q8 -7 16 0t16 0M282 142q8 -7 16 0t16 0"/>
          <g class="o" aria-label="Florida"><path d="${flaeche(FLORIDA)}"/><circle cx="109" cy="111" r="4" class="fl"/>${T(172, 40, "Florida", "fett")}${T(118, 109, "Key West", "klein")}</g>
          <g class="o" aria-label="Kuba"><path d="${flaeche(KUBA)}"/><circle cx="80" cy="203" r="7" class="fa rand"/>${T(238, 190, "Kuba", "fett")}</g>
          <path id="l" d="M108 116L94 150"/>${T(110, 131, "rund 170 km", "klein")}
          <g class="o" aria-label="Havanna"><circle cx="93" cy="155" r="24" fill="none" pointer-events="all"/><circle cx="93" cy="155" r="13" class="lc dick"/><circle cx="93" cy="155" r="5" class="fc rand voll"/>${T(114, 150, "Havanna", "fett")}</g>`);
        const z = zeile(el), text = ["<b>Florida:</b> Von Key West bis Havanna sind es rund <b>170 km</b> Luftlinie.", "<b>Kuba:</b> Seit der Revolution von 1959 sind das Land und die USA Gegner.", "<b>Havanna:</b> Hier wurde in der Nacht auf den 28.&nbsp;Dezember um 2:57&nbsp;Uhr der Hafen bombardiert."], o = $$(s, ".o");
        const nimm = (i) => {
          setze(o[0].children[0], { class: `${i === 0 ? "fb" : "fd"} rand` });
          setze(o[1].children[0], { class: `${i === 1 ? "fb" : "fa"} rand` }); setze(o[1].children[1], { class: `${i === 1 ? "fb" : "fa"} rand` });
          setze(o[2].children[1], { r: i === 2 ? 17 : 11 });
          setze($(s, "#l"), { class: i === 0 ? "lt dick" : "lt punktiert" });
          z.innerHTML = text[i];
        };
        tippbar(s, ".o", nimm); nimm(2);
        zeile(el, "Vereinfachte Karte. Tipp auf Havanna, Kuba oder Florida.");
      },
    },
    {
      h: "Wer was sagt",
      t: ["Über den Grund gibt es zwei völlig verschiedene Darstellungen. Tipp dich durch und achte darauf, wer jeweils spricht.",
        "Laut CNN und CBS kommt eine Einschätzung des US-Geheimdienstes CIA zum Schluss, dass in Kuba gebaute Drohnen das US-Festland nicht erreichen könnten. Ein US-Vertreter sagte CNN trotzdem, der Angriff habe eine Bedrohung beseitigt."],
      g(el) {
        const wer = [
          ["USA", ["Der Schlag galt Kubas", "Drohnen- und Raketen-", "programm. Es sei eine", "direkte Bedrohung."]],
          ["Kuba", ["Es gibt keine Angriffs-", "waffen. Der Angriff ist", "unbegründet und bricht", "das Völkerrecht."]],
          ["UNO", ["Generalsekretär Guterres", "verurteilt den Angriff", "und warnt vor weiterer", "Eskalation."]],
          ["EU", ["Von der Leyen und Costa", "fordern Zurückhaltung", "und die Einhaltung des", "Völkerrechts."]],
        ], x = (i) => 46 + i * 82.7;
        const s = bild(el, 340, 236, "Vier Rednerpulte, darüber die Sprechblase mit der jeweiligen Position", `
          <path id="b" class="fp rand"/>${[0, 1, 2, 3].map((i) => `<text id="t${i}" x="34" y="${34 + i * 24}" class="mittel"></text>`).join("")}
          ${wer.map(([n], i) => `<g class="pult" transform="translate(${x(i).toFixed(1)} 0)" aria-label="${n}"><rect x="-38" y="142" width="76" height="92" fill="none" pointer-events="all"/><circle cy="156" r="11" class="fd rand"/><path class="fd rand" d="M-22 194C-22 176 -13 170 0 170S22 176 22 194Z"/><path class="lt dick" d="M12 192L6 178"/><circle cx="5" cy="176" r="3.500" class="fl"/><path d="M-33 192H33L28 202V232H-28V202Z"/>${T(0, 221, n, "mitte fett")}</g>`).join("")}`);
        const w = { nimm() {} };
        tippbar(s, ".pult", (i) => w.nimm(i));
        zeile(el, "Positionen sinngemäß zusammengefasst, keine wörtlichen Zitate.");
        w.nimm = wahl(el, wer.map((q) => q[0]), (i) => {
          const m = x(i);
          setze($(s, "#b"), { d: `M16 8H324V122H${(m + 12).toFixed(1)}L${m.toFixed(1)} 138L${(m - 12).toFixed(1)} 122H16Z` });
          wer[i][1].forEach((z, j) => { $(s, `#t${j}`).textContent = z; });
          $$(s, ".pult").forEach((g, j) => { setze(g.children[5], { class: `${i === j ? "fb" : "fd"} rand` }); setze(g.lastElementChild, { class: `mitte fett ${i === j ? "aufb" : ""}` }); });
        }).nimm;
      },
    },
    {
      h: "Die Tage danach",
      t: ["Kuba hat die diplomatischen Beziehungen zu den USA abgebrochen. Auf Antrag von Russland und China kam am 29. Dezember der UN-Sicherheitsrat zu einer Sondersitzung zusammen.",
        "Ob gerade verhandelt wird, ist unklar. Präsident Trump sagt, Außenminister Rubio führe Gespräche. Kubas Regierung sagt, es gebe zwar Kontakt, aber weder Verhandlungen noch einen geordneten Dialog."],
      g(el) {
        const tage = [["28.", "US-Angriff auf den Hafen von Havanna. Kuba bricht die diplomatischen Beziehungen ab."], ["29.", "Sondersitzung des UN-Sicherheitsrats. Brasilien und Mexiko verurteilen den Angriff, Argentinien und Kolumbien unterstützen ihn."], ["30.", "Kuba bestreitet, dass verhandelt wird. Die US-Botschaft rät Amerikanern, eine Ausreise zu überlegen. Menschenrechtsgruppen melden Festnahmen von Oppositionellen in Kuba."], ["31.", "CNN und CBS berichten über die Einschätzung der CIA zu Kubas Drohnen. Präsident Díaz-Canel sagt, Kuba werde sich nicht ergeben."]];
        const bildchen = [
          `<path class="lb dick" d="M-24 18q6 -5 12 0t12 0 12 0 12 0"/><path class="fp rand" d="M-24 11V-2H-4V11Z"/><path class="lt dick" d="M10 11V-16H-8M10 -16H22M10 -6L18 -16M-4 -16V-9"/>`,
          `<path class="lt sehrfett" d="M-18 14V2a18 16 0 0 1 36 0V14"/>${[[-26, 8], [-22, -8], [-10, -18], [10, -18], [22, -8], [26, 8]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" class="fc rand voll"/>`).join("")}`,
          `<path class="lt dick" d="M-8 -9V-17H8V-9"/><rect x="-22" y="-9" width="44" height="28" rx="4" class="fc rand"/><path class="lt" d="M-12 -9V19M12 -9V19"/>`,
          `<path class="fp rand" d="M-24 -17H12V5H-10L-17 12V5H-24Z"/><path class="fc rand" d="M-4 -4H25V14H19V20L12 14H-4Z"/><path class="lt" d="M-18 -10H4M2 2H19M2 8H14"/>`];
        const s = bild(el, 340, 128, "Kalenderblätter vom 28. bis 31. Dezember", tage.map(([d], i) => `<g class="blattl" aria-label="${d} Dezember"><rect x="${10 + i * 82}" y="8" width="74" height="112" rx="5" class="fd rand"/><rect x="${10 + i * 82}" y="8" width="74" height="18" rx="5" class="fl"/>${T(47 + i * 82, 21, "Dez.", "klein mitte aufl")}<rect x="${15 + i * 82}" y="66" width="64" height="48" rx="4" class="fgp"/><g transform="translate(${47 + i * 82} 90)">${bildchen[i]}</g>${T(47 + i * 82, 56, d, "gross mitte")}</g>`).join(""));
        const z = zeile(el);
        const r = regler(el, { name: "Tag", min: 28, max: 31, wert: 28, text: (w) => `${w}. Dezember` }, (w) => {
          $$(s, ".blattl").forEach((b, i) => {
            const an = i === w - 28;
            b.firstElementChild.setAttribute("class", `${an ? "fa" : "fd"} rand`);
            b.lastElementChild.setAttribute("class", `gross mitte ${an ? "aufa" : ""}`);
          });
          z.innerHTML = tage[w - 28][1];
        });
        tippbar(s, ".blattl", (i) => r.setzen(28 + i));
        zeile(el, "Datum nach österreichischer Zeit.");
      },
    },
    {
      h: "Wie es so weit kam",
      t: ["Seit der Revolution von 1959 sind die beiden Länder Gegner. Seit 1962 gilt ein Handelsembargo der USA.",
        "2026 hat sich die Lage zugespitzt: Die USA haben Kubas Ölversorgung ins Visier genommen und neue Sanktionen verhängt. Auf der Insel fehlt Treibstoff, das Stromnetz ist mehrmals landesweit ausgefallen. Seit Februar können ausländische Flugzeuge dort nicht mehr auftanken."],
      g(el) {
        const p = [["1959", "Fidel Castros Revolution stürzt den Diktator Batista."], ["1961", "Invasion in der Schweinebucht: Von den USA unterstützte Exilkubaner scheitern."], ["1962", "Handelsembargo. Im Oktober bringt die Kubakrise die Welt an den Rand eines Atomkriegs."], ["2015", "Unter Obama und Raúl Castro öffnen die Botschaften wieder."], ["2026", "Energiekrise, Sanktionen und am 28. Dezember der Luftangriff."]];
        const ort = [[40, 60], [104, 128], [170, 60], [236, 128], [300, 60]];
        const zeichen = [
          `<path class="lt dick" d="M-11 20V-20"/><path class="fa rand" d="M-11 -20C-3 -26 5 -14 17 -20V0C5 6 -3 -6 -11 0Z"/>`,
          `<path class="fb rand" d="M-22 4H22L14 15H-15Z"/><path class="fp rand" d="M-8 4V-8H8V4Z"/><path class="lt dick" d="M0 -8V-19M-24 21q6 -5 12 0t12 0 12 0 12 0"/>`,
          `<path class="fb rand" d="M-24 6H24L17 17H-18Z"/><rect x="-14" y="-5" width="12" height="11" class="fc rand"/><rect x="0" y="-5" width="12" height="11" class="fp rand"/><rect x="-8" y="-16" width="12" height="11" class="fp rand"/><path class="la fett" d="M-22 -20L22 20"/>`,
          `<path class="fc rand" d="M-22 -8L0 -22L22 -8Z"/><path class="fp rand" d="M-18 -8H18V18H-18Z"/><path class="fl" d="M-5 18V0H5V18Z"/><path class="fa rand" d="M5 0L14 4V22L5 18Z"/><path class="lt dick" d="M-12 -3V13"/>`,
          `<path class="fp rand" d="M-7 10C-7 3 -16 0 -16 -9a16 16 0 0 1 32 0C16 0 7 3 7 10Z"/><path class="fl" d="M-7 12H7V17L4 21H-4L-7 17Z"/><path class="lt" d="M-5 -6L-2 3M5 -6L2 3M-5 -6L0 -2L5 -6"/>`];
        const s = bild(el, 340, 190, "Fünf Stationen von 1959 bis 2026", `<path class="ld fett" d="M${ort.map((o) => o.join(" ")).join("L")}"/>${p.map(([j], i) => `<g class="o" transform="translate(${ort[i][0]} ${ort[i][1]})" aria-label="${j}"><circle r="30"/><g>${zeichen[i]}</g>${T(0, i % 2 ? 50 : -38, j, "mitte fett")}</g>`).join("")}`);
        const z = zeile(el), nimm = (i) => {
          $$(s, ".o").forEach((g, j) => { setze(g.children[0], { class: `${j === i ? "fgp" : "fd"} rand ${j === i ? "dick" : ""}` }); setze(g.children[1], { transform: `scale(${j === i ? 0.95 : 0.8})` }); });
          z.innerHTML = `<b>${p[i][0]}:</b> ${p[i][1]}`;
        };
        tippbar(s, ".o", nimm); nimm(0);
        zeile(el, "Tipp auf die Bilder.");
      },
    },
  ],
  paare: [["Díaz-Canel", "Präsident von Kuba"], ["Guterres", "Generalsekretär der UNO"], ["Rubio", "Außenminister der USA"], ["Key West", "Ort in Florida, rund 170 km von Havanna"]],
  merk: "Fest steht: Die USA haben am 28. Dezember 2026 den Hafen von Havanna bombardiert. Umstritten ist, ob von Kuba tatsächlich eine Bedrohung ausging.",
  frage: {
    f: "Der Angriff gilt als erster US-Militäreinsatz gegen Kuba seit 1961. Was war damals?",
    a: ["Die Kubakrise", "Die Invasion in der Schweinebucht", "Der Beginn der Revolution"],
    r: 1, w: "Die gescheiterte Invasion in der Schweinebucht war im April 1961. Die Kubakrise folgte 1962, die Revolution war schon 1959.",
  },
  quellen: [
    ["ABC News: US strikes Cuba", "https://abcnews.com/International/us-launches-precision-strike-cuba-trump/story?id=139204908"],
    ["Al Jazeera: What we know", "https://www.aljazeera.com/news/2026/12/28/us-launches-strike-on-cuba-what-we-know"],
    ["L’essentiel: Liveticker mit Agenturmeldungen", "https://lessentiel.lu/de/story/us-militaerschlag-auf-kuba-exil-kubaner-hoffen-auf-ende-der-kommunistischen-herrschaft-103692540"],
    ["CNN: CIA-Einschätzung zu Kubas Drohnen", "https://www.cnn.com/2026/12/31/us/video/cia-found-cuban-drones-could-not-reach-continental-us-vrtc"],
    ["CBS News: Liveticker vom 29. und 30. Dezember", "https://www.cbsnews.com/live-updates/cuba-us-strikes-trump-un-world-response/"],
    ["CBS News über AOL: CIA-Einschätzung", "https://www.aol.com/articles/cia-assessed-cuban-made-drones-033530000.html"],
    ["Rio Times: Hinweis der US-Botschaft", "https://www.riotimesonline.com/us-tells-americans-consider-leaving-cuba-embassy-alert/"],
    ["Auswärtiges Amt: Kuba", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/kubasicherheit-212208"],
    ["CNBC: Vorgeschichte und Sanktionen", "https://www.cnbc.com/2026/12/28/cuba-precision-strike-trump-missile.html"],
    ["Wikipedia: Stromausfälle in Kuba", "https://en.wikipedia.org/wiki/2024%E2%80%932026_Cuba_blackouts"],
    ["Luftlinie Havanna bis Key West: eigene Rechnung aus den Koordinaten", ""],
  ],
};
