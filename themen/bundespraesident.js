import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, pfeil, T } from "../grafik.js";

const mensch = (x, y, k, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${k} rand" d="M-15 0V-14Q-15 -26 0 -26T15 -14V0Z"/><circle cy="-36" r="10" class="fp rand"/></g>`;

export const karte = {
  id: "bundespraesident", kat: "politik", titel: "Was macht der Bundespräsident?", kurz: "Präsident",
  deckel: `<path class="fp rand" d="M34 18H142V182H34Z"/><path class="lt dick" d="M52 42H124M52 60H124M52 78H104"/><path class="la fett" d="M50 134C58 100 70 104 64 128S82 116 88 124S98 134 118 122"/><path class="fa rand" d="M112 152L102 190L120 180L136 192L132 152Z"/><circle cx="122" cy="146" r="22" class="fc rand"/><circle cx="122" cy="146" r="12" class="fd rand"/><g transform="translate(120 118) rotate(-52)"><path class="fb rand" d="M24 -11H88Q96 0 88 11H24Z"/><path class="fl" d="M24 -11L0 0L24 11Z"/></g>`,
};

export default {
  einstieg: "Er kann eine ganze Regierung entlassen und hat den Oberbefehl über das Bundesheer. Trotzdem darf er das meiste nicht allein entscheiden.",
  schaetz: { f: "Wie alt muss man mindestens sein, um für das Amt anzutreten?", min: 16, max: 60, schritt: 1, r: 35, e: "Jahre", w: "35 Jahre, und zwar am Wahltag. Um für den Nationalrat zu kandidieren, reichen 18." },
  schritte: [
    {
      h: "Direkt gewählt, für sechs Jahre",
      t: ["Den Bundespräsidenten oder die Bundespräsidentin wählen die Menschen direkt. Im Bund gilt das sonst nur für den Nationalrat. Die Amtszeit dauert sechs Jahre, danach ist eine unmittelbare Wiederwahl genau einmal möglich.",
        "Gewonnen hat, wer mehr als die Hälfte der gültigen Stimmen bekommt. Schafft das niemand, kommt es zur Stichwahl zwischen den beiden Ersten. Verschieb die Stimmen und schau, wann es eine zweite Runde braucht."],
      g(el) {
        const x = [96, 186, 276], f = ["a", "b", "c"];
        const s = bild(el, 340, 204, "Drei Kandidaten auf Podesten, die so hoch sind wie ihr Stimmenanteil", `<g id="g"></g><path class="lt punktiert" d="M44 100H334"/>${T(4, 104, "50 %", "klein")}<path class="lt dick" d="M44 180H334"/>`);
        const z = zeile(el);
        regler(el, { name: "Stimmen für A", min: 20, max: 70, wert: 40, text: (w) => `${w} %` }, (a) => {
          const b = Math.round((100 - a) * 0.58), v = [a, b, 100 - a - b], sieg = v.findIndex((p) => p > 50), rang = [0, 1, 2].sort((i, j) => v[j] - v[i]);
          $(s, "#g").innerHTML = v.map((p, i) => { const an = sieg < 0 ? rang.indexOf(i) < 2 : i === sieg, h = p * 1.6; return `<g opacity="${an ? 1 : 0.4}">${mensch(x[i], 180 - h, an ? `f${f[i]}` : "fd")}<rect x="${x[i] - 30}" y="${180 - h}" width="60" height="${h}" class="${an ? `f${f[i]}` : "fd"} rand"/>${T(x[i], 174, "ABC"[i], `mittel mitte fett ${an ? `auf${f[i]}` : ""}`)}</g>${T(x[i], 198, `${p} %`, "mitte")}`; }).join("");
          z.innerHTML = sieg < 0 ? `Niemand über der Hälfte: <b>Stichwahl</b> zwischen ${"ABC"[Math.min(rang[0], rang[1])]} und ${"ABC"[Math.max(rang[0], rang[1])]}.` : `${"ABC"[sieg]} hat mehr als die Hälfte und ist <b>gewählt</b>.`;
        });
        zeile(el, "Erfundene Zahlen.");
      },
    },
    {
      h: "Den Kanzler sucht er selbst aus",
      t: ["Wen der Bundespräsident zum Kanzler macht, ist rechtlich seine freie Entscheidung. Die Ministerinnen und Minister ernennt er dann auf Vorschlag des Kanzlers. Er kann vorgeschlagene Personen auch ablehnen.",
        "Den Kanzler oder die ganze Regierung darf er von sich aus entlassen. Eine Grenze setzt aber der Nationalrat: Spricht dieser der Regierung das Misstrauen aus, muss der Präsident sie entlassen. Setz selbst eine Regierung ein."],
      g(el) {
        const x = [36, 82, 128, 212, 258, 304], amt = [false, false, false, false, false, false]; let kanzler = false;
        const platz = (a, g) => `<g class="p"><rect x="${a - 22}" y="${g ? 8 : 30}" width="44" height="${g ? 104 : 82}" class="fgp" opacity="0"/><rect x="${a - (g ? 21 : 17)}" y="${g ? 30 : 52}" width="${g ? 42 : 34}" height="${g ? 80 : 58}" rx="7" class="fd rand"/><rect x="${a - (g ? 14 : 11)}" y="${g ? 38 : 59}" width="${g ? 28 : 22}" height="${g ? 74 : 54}" rx="5" class="fp rand"/><g class="m" opacity="0">${mensch(a, 112, g ? "fa" : "fb", g ? 1.45 : 1.15)}</g></g>`;
        const s = bild(el, 340, 172, "Regierungstisch mit einem Kanzlersessel und sechs Ministersesseln", `${platz(170, 1)}${x.map((a) => platz(a, 0)).join("")}<path class="fc rand" d="M4 112H336L326 128H14Z"/><path class="fc rand" d="M14 128H326V166H14Z"/>${T(170, 152, "Kanzler", "mitte fett aufc")}${T(76, 152, "Minister", "mitte aufc")}${T(264, 152, "Minister", "mitte aufc")}`);
        const z = zeile(el);
        const mal = (t) => { $$(s, ".m").forEach((m, i) => setze(m, { opacity: (i ? amt[i - 1] : kanzler) ? 1 : 0 })); z.innerHTML = t; };
        tippbar(s, ".p", (i) => {
          if (!i) { kanzler = !kanzler; mal(kanzler ? "Ernannt, <b>ohne Vorschlag</b>. Jetzt kann der Kanzler Minister vorschlagen." : "Kanzler entlassen, das geht <b>ohne Vorschlag</b>. Jetzt fehlt, wer Minister vorschlägt."); }
          else if (!kanzler) mal("Geht noch nicht. <b>Zuerst braucht es einen Kanzler</b>, der vorschlägt.");
          else { amt[i - 1] = !amt[i - 1]; const n = amt.filter(Boolean).length; mal(amt[i - 1] ? `Ernannt <b>auf Vorschlag des Kanzlers</b>. ${n === 6 ? "Die Regierung ist komplett." : `${n} von 6.`}` : "Einzelne Minister entlässt er nur <b>auf Vorschlag des Kanzlers</b>."); }
        });
        knopf(el, "Misstrauen im Nationalrat", () => { if (!kanzler && !amt.some(Boolean)) return mal("Noch ist keine Regierung im Amt. Tipp auf den <b>mittleren Sessel</b>."); kanzler = false; amt.fill(false); mal("Der Nationalrat entzieht das Vertrauen. Der Präsident <b>muss</b> die Regierung entlassen."); });
        mal("Alle Sessel sind leer. Tipp auf einen Platz.");
        zeile(el, "Vereinfacht, die Zahl der Ministerien ändert sich.");
      },
    },
    {
      h: "Fast alles braucht einen Vorschlag",
      t: ["Der Grundsatz in der Verfassung lautet: Der Bundespräsident handelt auf Vorschlag der Regierung oder eines Ministers. Meist muss auch der Kanzler oder ein Minister mitunterschreiben. Frei ist er nur, wo es ausdrücklich so geregelt ist.",
        "Einen Vorschlag kann er ablehnen, soll das aber nachvollziehbar begründen. Etwas ganz anderes an seine Stelle setzen kann er nicht. Leg die Akten in die richtige Ablage."],
      g(el) {
        const a = [["Bundeskanzler", "ernennen", 0, "Rechtlich ist er dabei frei. In der Praxis zählt, wer im Nationalrat eine Mehrheit findet."], ["Verurteilte", "begnadigen", 1, "Der Vorschlag kommt aus dem Justizministerium."], ["Nationalrat", "auflösen", 1, "Nur auf Vorschlag der Regierung, und nur einmal aus demselben Anlass."], ["Ganze Regierung", "entlassen", 0, "Dafür braucht er keinen Vorschlag."], ["Minister", "ernennen", 1, "Den Vorschlag macht der Kanzler."], ["Verfassungsrichter", "ernennen", 1, "Vorgeschlagen wird zum Beispiel von der Regierung."]];
        let i = 0; const n = [0, 0];
        const korb = (x, k, t) => `<g class="korb"><rect x="${x}" y="112" width="152" height="86" class="fgp" opacity="0"/><g class="st"></g><path class="f${k} rand" d="M${x} 146L${x + 8} 194H${x + 144}L${x + 152} 146H${x + 138}L${x + 134} 164H${x + 18}L${x + 14} 146Z"/>${T(x + 76, 184, t, `mitte fett auf${k}`)}</g>`;
        const s = bild(el, 340, 202, "Eine Akte und zwei Ablagen zum Sortieren", `<g id="a"><path class="fd rand" d="M66 14H132L142 26H274V104H66Z"/><path class="fp rand" d="M76 32H264V104H76Z"/><path class="fc rand" d="M60 42H280L272 108H68Z"/><text id="t1" x="170" y="72" class="mittel mitte fett aufc"></text><text id="t2" x="170" y="93" class="mitte aufc"></text></g>${korb(10, "a", "Frei")}${korb(178, "b", "Auf Vorschlag")}`);
        const z = zeile(el);
        const mal = () => {
          const fertig = i >= a.length;
          $(s, "#t1").textContent = fertig ? "Alles sortiert" : a[i][0]; $(s, "#t2").textContent = fertig ? "Ablage antippen: neue Runde" : a[i][1];
          $$(s, ".st").forEach((g, k) => { g.innerHTML = Array.from({ length: n[k] }, (_, j) => `<rect x="${(k ? 178 : 10) + 24 + (j % 2) * 4}" y="${156 - j * 8}" width="100" height="8" class="fp rand"/>`).join(""); });
        };
        tippbar(s, ".korb", (k) => {
          if (i >= a.length) { i = 0; n.fill(0); z.innerHTML = "Darf er das frei oder nur auf Vorschlag?"; return mal(); }
          const [, , r, w] = a[i]; if (k !== r) { z.innerHTML = `<b>Andere Ablage.</b> ${w}`; return; }
          n[k]++; i++; mal(); z.innerHTML = i < a.length ? `<b>Richtig.</b> ${w}` : `<b>Richtig.</b> ${w} Am Ende: zwei frei, vier auf Vorschlag.`;
        });
        z.innerHTML = "Darf er das frei oder nur auf Vorschlag?"; mal();
      },
    },
    {
      h: "Unterschrift, Heer und Staatsbesuch",
      t: ["Jedes Bundesgesetz landet auf seinem Tisch. Er bestätigt, dass es nach den Regeln der Verfassung zustande gekommen ist, und der Kanzler unterschreibt mit. Ob er den Inhalt gut findet, ist dabei nicht die Frage.",
        "Beim Bundesheer hat er den Oberbefehl, die laufende Befehlsgewalt liegt aber beim zuständigen Minister. Nach außen vertritt er Österreich: Er empfängt Botschafterinnen und Botschafter und schließt Staatsverträge ab."],
      g(el) {
        const soldat = (x, y) => `<g transform="translate(${x} ${y})"><path class="fb rand" d="M-13 0V-14Q-13 -25 0 -25T13 -14V0Z"/><circle cy="-34" r="9" class="fp rand"/><path class="fl" d="M-13 -36C-13 -52 13 -52 13 -36Z"/></g>`, flagge = (x, d, k) => `<path class="lt fett" d="M${x} 24V172"/><path class="${k[0]} rand" d="M${x} 26H${x + d * 62}V42H${x}Z"/><path class="${k[1]} rand" d="M${x} 42H${x + d * 62}V58H${x}Z"/><path class="${k[2]} rand" d="M${x} 58H${x + d * 62}V74H${x}Z"/>`;
        const s = bild(el, 340, 200, "Drei Aufgaben: Gesetze beurkunden, Heer, Vertretung nach außen", `<g class="s"><path class="fp rand" d="M84 6H252V194H84Z"/>${T(168, 36, "§", "gross mitte")}<path class="ld dick" d="M104 52H232M104 66H232M104 80H190"/><path class="la fett" d="M112 118C118 92 128 96 124 112S138 104 142 110S154 118 176 104"/><path class="lt" d="M104 124H232M104 172H232"/>${T(104, 138, "Bundespräsident", "klein")}<path class="lb fett" d="M112 164C116 146 124 150 122 160S136 152 144 158S152 164 168 154"/>${T(104, 186, "Bundeskanzler", "klein")}<g transform="translate(184 106) rotate(-38)"><path class="fc rand" d="M22 -9H96Q104 0 96 9H22Z"/><path class="fl" d="M22 -9L0 0L22 9Z"/></g></g>
          <g class="s">${mensch(52, 140, "fa", 1.5)}<path class="fc rand" d="M12 140H92V152H12ZM20 152H30V172H20ZM74 152H84V172H74Z"/>${mensch(162, 172, "fc", 1.4)}${soldat(254, 118)}${soldat(302, 118)}${soldat(238, 172)}${soldat(278, 172)}${soldat(318, 172)}${pfeil(100, 112, 132, 112, "lt fett", 11)}${pfeil(190, 112, 226, 112, "lt fett", 11)}${T(52, 192, "Oberbefehl", "klein mitte")}${T(162, 192, "Befehle", "klein mitte")}${T(278, 192, "Bundesheer", "klein mitte")}</g>
          <g class="s">${flagge(24, 1, ["fa", "fp", "fa"])}${flagge(316, -1, ["fb", "fc", "fb"])}${mensch(128, 172, "fa", 1.9)}${mensch(212, 172, "fb", 1.9)}<path class="lt" style="stroke-width:13" d="M144 148L170 142L196 148"/><path class="lp" style="stroke-width:9" d="M144 148L170 142L196 148"/><path class="lt dick" d="M14 174H326"/></g>`);
        const z = zeile(el);
        wahl(el, ["Gesetz", "Heer", "Ausland"], (i) => { $$(s, ".s").forEach((g, j) => setze(g, { opacity: i === j ? 1 : 0 })); z.innerHTML = ["Er beurkundet den <b>korrekten Ablauf</b>, der Kanzler zeichnet gegen.", "Oben steht der Präsident, <b>die Befehle gibt der Minister</b>.", "Er vertritt die <b>Republik nach außen</b>, zum Beispiel bei Staatsverträgen."][i]; });
      },
    },
  ],
  paare: [["Kanzler", "schlägt die Ministerinnen und Minister vor"], ["Nationalrat", "kann der Regierung das Misstrauen aussprechen"], ["Stichwahl", "zweite Runde, wenn niemand über 50 % kommt"], ["Beurkundung", "bestätigt den korrekten Weg eines Gesetzes"]],
  merk: "Frei entscheidet der Bundespräsident vor allem, wer Kanzler wird und ob er eine Regierung entlässt. Fast alles andere tut er nur auf Vorschlag.",
  frage: { f: "Der Bundespräsident möchte den Nationalrat auflösen. Kann er das allein?", a: ["Ja, das kann er jederzeit frei entscheiden", "Nein, auflösen darf sich nur der Nationalrat selbst", "Nein, er braucht einen Vorschlag der Regierung"], r: 2, w: "Auch dafür gilt der Grundsatz vom Vorschlag. Außerdem darf er es nur einmal aus demselben Anlass. Daneben kann sich der Nationalrat selbst auflösen." },
  quellen: [["Präsidentschaftskanzlei: Aufgaben und Rechte", "https://www.bundespraesident.at/aktuelles/detail/aufgaben-und-rechte"], ["oesterreich.gv.at: Bundespräsident", "https://www.oesterreich.gv.at/de/themen/transparenz_und_partizipation_in_der_demokratie/demokratie-und-wahlen/demokratie/4/Seite.2230007"], ["Parlament: Stellung und Aufgaben des Bundespräsidenten", "https://www.parlament.gv.at/verstehen/politisches-system/bundespraesident"], ["RIS: Bundes-Verfassungsgesetz, Artikel 60 (Wahl und Amtszeit)", "https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40235171/NOR40235171.html"], ["RIS: Bundes-Verfassungsgesetz, Artikel 29, 47, 67, 70, 74 und 80", "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10000138"]],
};
