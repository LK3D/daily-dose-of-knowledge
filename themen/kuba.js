import { $, $$, bild, zeile, regler, wahl, setze, T } from "../grafik.js";

// Vereinfachte Umrisse aus Längen- und Breitengraden.
const px = ([l, b]) => `${((l + 85.6) * 28.6).toFixed(1)} ${((28.1 - b) * 31.3).toFixed(1)}`;
const flaeche = (p) => `M${p.map(px).join("L")}Z`;
export const KUBA = [[-84.95, 21.86], [-84.4, 22.05], [-84.1, 22.6], [-83.3, 22.97], [-82.35, 23.15], [-81.6, 23.12], [-81.2, 23.19], [-80.6, 23.03], [-79.9, 22.9], [-79.3, 22.5], [-78.6, 22.35], [-77.9, 22.1], [-77.1, 21.65], [-76.5, 21.25], [-75.8, 21.1], [-75.7, 20.72], [-74.9, 20.66], [-74.5, 20.3], [-74.15, 20.25], [-74.4, 20.05], [-75.1, 19.9], [-75.9, 19.96], [-77.72, 19.83], [-77.15, 20.35], [-77.25, 20.65], [-78.05, 20.7], [-78.5, 21.05], [-78.7, 21.55], [-79.4, 21.55], [-80.1, 21.8], [-80.5, 22.05], [-81.8, 22.2], [-82.1, 22.4], [-81.75, 22.68], [-82.7, 22.7], [-83.3, 22.25], [-83.95, 22.15], [-84.5, 21.8]];
const FLORIDA = [[-82.75, 28.1], [-82.75, 27.6], [-82.1, 26.7], [-81.8, 26.1], [-81.1, 25.15], [-80.4, 25.2], [-80.12, 25.8], [-80.03, 26.8], [-80.55, 28.1]];
export const umriss = flaeche(KUBA);

export default {
  stand: "31. Dezember 2026",
  einstieg: "Die USA haben Kuba bombardiert, laut ABC News der erste Militäreinsatz gegen das Land seit 1961. Was gesichert ist, was umstritten ist und wie es so weit kam.",
  schritte: [
    {
      h: "Der Angriff auf Havanna",
      t: ["In der Nacht auf den 28. Dezember, um 2:57 Uhr Ortszeit, haben US-Kampfjets vom Typ F-35 den Hafen von Havanna bombardiert. Laut US-Vertretern wurden vier Lagerhallen getroffen.",
        "Kubas Präsident Miguel Díaz-Canel spricht von einem Verletzten und beschädigter Infrastruktur. Der US-Botschafter bei der UNO sagt, es habe keine Opfer gegeben. Unabhängig bestätigt ist das Ausmaß bisher nicht."],
      g(el) {
        bild(el, 340, 272, "Karte: Havanna liegt rund 145 Kilometer von Florida entfernt", `
          <path class="fd rand" d="${flaeche(FLORIDA)}"/><path class="fa rand" d="${umriss}"/><circle cx="80" cy="203" r="7" class="fa rand"/>
          <circle cx="109" cy="111" r="3" class="fl"/><path class="lt punktiert" d="M108 116L94 150"/>
          <circle cx="93" cy="155" r="13" class="lc dick"/><circle cx="93" cy="155" r="5" class="fc"/>
          ${T(114, 150, "Havanna", "fett")}${T(110, 131, "rund 145 km", "klein")}${T(118, 109, "Key West", "klein")}${T(172, 40, "Florida", "fett")}${T(238, 190, "Kuba", "fett")}`);
        zeile(el, "Vereinfachte Karte. Der Hafen liegt rund <b>145 km</b> von Florida entfernt.");
      },
    },
    {
      h: "Wer was sagt",
      t: ["Über den Grund gibt es zwei völlig verschiedene Darstellungen. Tipp dich durch und achte darauf, wer jeweils spricht.",
        "Laut CNN und CBS kommt eine Einschätzung des US-Geheimdienstes CIA zum Schluss, dass in Kuba gebaute Drohnen das US-Festland nicht erreichen könnten. Ein US-Vertreter sagte CNN trotzdem, der Angriff habe eine Bedrohung beseitigt."],
      g(el) {
        const wer = [
          ["USA", "a", ["Der Schlag galt Kubas", "Drohnen- und Raketen-", "programm. Es sei eine", "direkte Bedrohung."]],
          ["Kuba", "b", ["Es gibt keine Angriffs-", "waffen. Der Angriff ist", "unbegründet und bricht", "das Völkerrecht."]],
          ["UNO", "c", ["Generalsekretär Guterres", "verurteilt den Angriff", "und warnt vor weiterer", "Eskalation."]],
          ["EU", "d", ["Von der Leyen und Costa", "fordern Zurückhaltung", "und die Einhaltung des", "Völkerrechts."]],
        ];
        const s = bild(el, 340, 162, "Sprechblase mit der jeweiligen Position", `
          <path id="b" class="rand" d="M16 8H324V124H92L64 150L66 124H16Z"/>${[0, 1, 2, 3].map((i) => `<text id="t${i}" x="34" y="${40 + i * 24}" class="mittel"></text>`).join("")}`);
        wahl(el, wer.map((w) => w[0]), (i) => {
          setze($(s, "#b"), { class: `f${wer[i][1]} rand` });
          wer[i][2].forEach((z, j) => { const t = $(s, `#t${j}`); t.textContent = z; t.setAttribute("class", `mittel ${wer[i][1] === "d" ? "" : `auf${wer[i][1]}`}`); });
        });
        zeile(el, "Positionen sinngemäß zusammengefasst, keine wörtlichen Zitate.");
      },
    },
    {
      h: "Die Tage danach",
      t: ["Kuba hat die diplomatischen Beziehungen zu den USA abgebrochen. Russland und China haben eine Sondersitzung des UN-Sicherheitsrats beantragt.",
        "Ob gerade verhandelt wird, ist unklar. Präsident Trump sagt, Außenminister Rubio führe Gespräche. Kubas Regierung sagt, es gebe weder Verhandlungen noch einen geordneten Dialog."],
      g(el) {
        const tage = [["28.", "US-Angriff auf den Hafen von Havanna. Kuba bricht die diplomatischen Beziehungen ab."], ["29.", "Sondersitzung des UN-Sicherheitsrats. Auch Brasilien, Kanada und Mexiko mahnen zur Zurückhaltung."], ["30.", "Die US-Botschaft rät Amerikanern, eine Ausreise zu überlegen. Menschenrechtsgruppen melden Festnahmen von Oppositionellen in Kuba."], ["31.", "Kuba bestreitet, dass es formelle Gespräche gibt. CNN und CBS berichten über die Einschätzung der CIA."]];
        const s = bild(el, 340, 84, "Kalenderblätter vom 28. bis 31. Dezember", tage.map(([d], i) => `<g class="blattl"><rect x="${10 + i * 82}" y="8" width="74" height="68" rx="5" class="fd rand"/><rect x="${10 + i * 82}" y="8" width="74" height="18" rx="5" class="fl"/>${T(47 + i * 82, 21, "Dez.", "klein mitte aufl")}${T(47 + i * 82, 60, d, "gross mitte")}</g>`).join(""));
        const z = zeile(el);
        regler(el, { name: "Tag", min: 28, max: 31, wert: 28, text: (w) => `${w}. Dezember` }, (w) => {
          $$(s, ".blattl").forEach((b, i) => {
            const an = i === w - 28;
            b.firstElementChild.setAttribute("class", `${an ? "fa" : "fd"} rand`);
            b.lastElementChild.setAttribute("class", `gross mitte ${an ? "aufa" : ""}`);
          });
          z.innerHTML = tage[w - 28][1];
        });
      },
    },
    {
      h: "Wie es so weit kam",
      t: ["Seit der Revolution von 1959 sind die beiden Länder Gegner. Seit 1962 gilt ein Handelsembargo der USA.",
        "2026 hat sich die Lage zugespitzt: Die USA haben Kubas Ölversorgung ins Visier genommen und neue Sanktionen verhängt. Auf der Insel fehlt Treibstoff, das Stromnetz ist mehrmals landesweit ausgefallen. Seit Februar können ausländische Flugzeuge dort nicht mehr auftanken."],
      g(el) {
        const p = [["1959", "Fidel Castros Revolution stürzt den Diktator Batista."], ["1961", "Invasion in der Schweinebucht: Von den USA unterstützte Exilkubaner scheitern."], ["1962", "Handelsembargo. Im Oktober bringt die Kubakrise die Welt an den Rand eines Atomkriegs."], ["2015", "Unter Obama und Raúl Castro öffnen die Botschaften wieder."], ["2026", "Energiekrise, Sanktionen und am 28. Dezember der Luftangriff."]];
        const s = bild(el, 340, 100, "Zeitleiste von 1959 bis 2026", `<path class="lt" d="M14 50H326"/>${p.map(([j], i) => `<circle cx="${34 + i * 68}" cy="50" r="10" class="fd rand punkt"/>${T(34 + i * 68, i % 2 ? 88 : 26, j, "mitte")}`).join("")}`);
        const z = zeile(el);
        regler(el, { name: "Jahr", min: 0, max: 4, wert: 0, text: (i) => p[i][0] }, (i) => {
          $$(s, ".punkt").forEach((c, j) => setze(c, { class: `${j === i ? "fa" : "fd"} rand punkt`, r: j === i ? 14 : 9 }));
          z.innerHTML = `<b>${p[i][0]}:</b> ${p[i][1]}`;
        });
      },
    },
  ],
  merk: "Fest steht: Die USA haben am 28. Dezember 2026 den Hafen von Havanna bombardiert. Umstritten ist, ob von Kuba tatsächlich eine Bedrohung ausging.",
  frage: {
    f: "Mit welchem Ereignis von 1961 wird der Angriff verglichen?",
    a: ["Mit der Kubakrise", "Mit der Invasion in der Schweinebucht", "Mit der Kubanischen Revolution"],
    r: 1, w: "Die gescheiterte Invasion in der Schweinebucht war im April 1961. Die Kubakrise folgte 1962, die Revolution war schon 1959.",
  },
  quellen: [
    ["ABC News: US strikes Cuba", "https://abcnews.com/International/us-launches-precision-strike-cuba-trump/story?id=139204908"],
    ["Al Jazeera: What we know", "https://www.aljazeera.com/news/2026/12/28/us-launches-strike-on-cuba-what-we-know"],
    ["L’essentiel: Liveticker mit Agenturmeldungen", "https://lessentiel.lu/de/story/us-militaerschlag-auf-kuba-exil-kubaner-hoffen-auf-ende-der-kommunistischen-herrschaft-103692540"],
    ["CNN: CIA-Einschätzung zu Kubas Drohnen", "https://www.cnn.com/2026/12/31/us/video/cia-found-cuban-drones-could-not-reach-continental-us-vrtc"],
    ["CBS News über AOL: CIA-Einschätzung", "https://www.aol.com/articles/cia-assessed-cuban-made-drones-033530000.html"],
    ["Rio Times: Hinweis der US-Botschaft", "https://www.riotimesonline.com/us-tells-americans-consider-leaving-cuba-embassy-alert/"],
    ["Auswärtiges Amt: Kuba", "https://www.auswaertiges-amt.de/de/reiseundsicherheit/kubasicherheit-212208"],
    ["CNBC: Vorgeschichte und Sanktionen", "https://www.cnbc.com/2026/12/28/cuba-precision-strike-trump-missile.html"],
    ["Wikipedia: Stromausfälle in Kuba", "https://en.wikipedia.org/wiki/2024%E2%80%932026_Cuba_blackouts"],
  ],
};
