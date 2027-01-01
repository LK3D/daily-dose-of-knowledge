import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, pfeil, zahl, T } from "../grafik.js";

// Bundesstaat: Kürzel, Name, Wahlleute 2024 und 2028, Spalte, Zeile
const STAATEN = [["AK", "Alaska", 3, 0, 0], ["ME", "Maine", 4, 10, 0], ["WI", "Wisconsin", 10, 5, 1], ["VT", "Vermont", 3, 9, 1], ["NH", "New Hampshire", 4, 10, 1], ["WA", "Washington", 12, 0, 2], ["ID", "Idaho", 4, 1, 2], ["MT", "Montana", 4, 2, 2], ["ND", "North Dakota", 3, 3, 2], ["MN", "Minnesota", 10, 4, 2], ["IL", "Illinois", 19, 5, 2], ["MI", "Michigan", 15, 6, 2], ["NY", "New York", 28, 8, 2], ["MA", "Massachusetts", 11, 9, 2], ["OR", "Oregon", 8, 0, 3], ["NV", "Nevada", 6, 1, 3], ["WY", "Wyoming", 3, 2, 3], ["SD", "South Dakota", 3, 3, 3], ["IA", "Iowa", 6, 4, 3], ["IN", "Indiana", 11, 5, 3], ["OH", "Ohio", 17, 6, 3], ["PA", "Pennsylvania", 19, 7, 3], ["NJ", "New Jersey", 14, 8, 3], ["CT", "Connecticut", 7, 9, 3], ["RI", "Rhode Island", 4, 10, 3], ["CA", "Kalifornien", 54, 0, 4], ["UT", "Utah", 6, 1, 4], ["CO", "Colorado", 10, 2, 4], ["NE", "Nebraska", 5, 3, 4], ["MO", "Missouri", 10, 4, 4], ["KY", "Kentucky", 8, 5, 4], ["WV", "West Virginia", 4, 6, 4], ["VA", "Virginia", 13, 7, 4], ["MD", "Maryland", 10, 8, 4], ["DE", "Delaware", 3, 9, 4], ["AZ", "Arizona", 11, 1, 5], ["NM", "New Mexico", 5, 2, 5], ["KS", "Kansas", 6, 3, 5], ["AR", "Arkansas", 6, 4, 5], ["TN", "Tennessee", 11, 5, 5], ["NC", "North Carolina", 16, 6, 5], ["SC", "South Carolina", 9, 7, 5], ["DC", "Die Hauptstadt Washington", 3, 8, 5], ["OK", "Oklahoma", 7, 3, 6], ["LA", "Louisiana", 8, 4, 6], ["MS", "Mississippi", 6, 5, 6], ["AL", "Alabama", 9, 6, 6], ["GA", "Georgia", 16, 7, 6], ["HI", "Hawaii", 4, 0, 7], ["TX", "Texas", 40, 3, 7], ["FL", "Florida", 30, 8, 7]];
const stern = (x, y, r, f = "fp") => `<path class="${f}" d="${Array.from({ length: 10 }, (_, i) => { const w = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; return `${i ? "L" : "M"}${(x + q * Math.cos(w)).toFixed(1)} ${(y + q * Math.sin(w)).toFixed(1)}`; }).join("")}Z"/>`;

export const karte = {
  id: "uswahl", kat: "politik", titel: "Wie wählen die USA ihren Präsidenten?", kurz: "US-Wahl",
  deckel: `<g transform="rotate(-8 100 50)"><rect x="62" y="14" width="76" height="84" rx="4" class="fp rand"/><path class="lt sehrfett" d="M80 40L95 56L122 26"/></g><rect x="24" y="86" width="152" height="94" rx="6" class="fp rand"/>${[86, 112.800, 139.600].map((y) => `<rect x="24" y="${y}" width="152" height="13.400" class="fa"/>`).join("")}<rect x="24" y="166.400" width="152" height="13.600" class="fa"/><rect x="24" y="86" width="74" height="53.600" class="fb rand"/>${stern(44, 102, 9)}${stern(78, 102, 9)}${stern(61, 113, 9)}${stern(44, 125, 9)}${stern(78, 125, 9)}<rect x="24" y="86" width="152" height="94" rx="6" class="lt dick"/><path class="lt sehrfett" d="M46 86H154"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen: A ist fa, B ist fb, noch offen ist fc ---- */
// Wahlleute sind Figuren mit Schärpe, Stimmen sind Zettel mit Kreuz
const mann = (x, y, f, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="${f} rand" d="M-12 14V2Q-12 -6 0 -6T12 2V14Z"/><circle cy="-13" r="7" class="${f} rand voll"/><path class="lp" style="stroke-width:3.5" d="M-8 -3L8 12"/></g>`;
const zettel = (x, y, f, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-8" y="-10" width="16" height="20" rx="2" class="f${f} rand voll"/><path class="lp dick" d="M-4 -4L4 4M4 -4L-4 4"/></g>`;
const urne = (x, y, b = 60, h = 50) => `<rect x="${x - b / 2}" y="${y}" width="${b}" height="${h}" rx="4" class="fd rand"/><path class="lt fett" d="M${x - b * 0.28} ${y + 1}H${x + b * 0.28}"/>`;
const umschlag = (x, y, k = 1, f = "fp") => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-22" y="-14" width="44" height="28" rx="2" class="${f} rand"/><path class="lt" d="M-22 -13L0 4L22 -13"/></g>`;
const kalender = (x, y, monat, tag) => `<g transform="translate(${x} ${y})"><rect width="62" height="62" rx="4" class="fp rand"/><path class="fl" d="M0 4q0 -4 4 -4H58q4 0 4 4V20H0Z"/>${T(31, 15, monat, "klein mitte fett aufl")}${T(31, 50, tag, "gross mitte")}</g>`;
// Balken für alle 538 Wahlleute mit Strich bei 270, a von links, b von rechts, c dazwischen
const X270 = 6 + (270 / 538) * 328;
const balken = (y, a, b, c = 0) => { const k = 328 / 538; return `<rect x="6" y="${y}" width="328" height="24" class="fd rand"/>${a ? `<rect x="6" y="${y}" width="${(a * k).toFixed(1)}" height="24" class="fa rand"/>` : ""}${b ? `<rect x="${(334 - b * k).toFixed(1)}" y="${y}" width="${(b * k).toFixed(1)}" height="24" class="fb rand"/>` : ""}${c ? `<rect x="${(6 + a * k).toFixed(1)}" y="${y}" width="${(c * k).toFixed(1)}" height="24" class="fc rand"/>` : ""}${a > 30 ? T(13, y + 17, a, "fett aufa") : ""}${b > 30 ? T(327, y + 17, b, "ende fett aufb") : ""}`; };
// Parlamentsgebäude mit Kuppel
const kapitol = (x, y) => `<g transform="translate(${x} ${y})"><path class="lt dick" d="M0 -116V-106"/><path class="fp rand" d="M-30 -62C-30 -92 -16 -106 0 -106S30 -92 30 -62Z"/><rect x="-36" y="-62" width="72" height="12" class="fp rand"/><rect x="-74" y="-50" width="148" height="50" class="fp rand"/>${[-67, -49, -31, -13, 5, 23, 41, 59].map((q) => `<rect x="${q}" y="-42" width="8" height="40" class="fd rand"/>`).join("")}<rect x="-80" y="0" width="160" height="7" class="fl"/></g>`;

export default {
  einstieg: "In den USA kann jemand Präsident werden, obwohl insgesamt mehr Menschen für jemand anderen gestimmt haben. Wie das geht, versteht man erst, wenn man weiß, wen die Leute dort eigentlich wählen.",
  schaetz: { f: "Weit über 100 Millionen Menschen stimmen in den USA ab. Wie viele Personen wählen den Präsidenten danach tatsächlich?", min: 0, max: 2000, schritt: 2, r: 538, e: "Personen", w: "Es sind 538 Wahlleute. Wer sie sind und woher sie kommen, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Wen wählt man da eigentlich?",
      schritte: [
        {
          h: "Man wählt Leute, die dann wählen",
          t: ["Stell dir einen Verein mit 50 Ortsgruppen vor, der einen Obmann sucht. Jede Gruppe stimmt daheim ab. Dann schickt sie Boten los, und diese Boten wählen den Obmann. So ähnlich läuft es in den USA.",
            "Auf dem Stimmzettel stehen zwar die Kandidaten. Dein Kreuz zählt aber für eine Gruppe von Personen, die versprochen haben, für deinen Kandidaten zu stimmen. Diese Boten heißen <b>Wahlleute</b>. Meist sucht sie die jeweilige Partei aus."],
          g(el) {
            const s = bild(el, 340, 190, "Ein Stimmzettel mit A und B, daneben zwei Gruppen von Wahlleuten", `<rect x="6" y="14" width="98" height="162" rx="4" class="fp rand"/>${T(55, 38, "Stimmzettel", "klein mitte")}
              ${["A", "B"].map((n, i) => `<g class="w"><rect x="12" y="${50 + i * 62}" width="86" height="54" fill="none" pointer-events="all"/><rect x="18" y="${62 + i * 62}" width="30" height="30" class="fp rand"/>${T(74, 86 + i * 62, n, "gross mitte")}</g>`).join("")}<path id="x" class="lt sehrfett"/><g id="p"></g>
              ${["fa", "fb"].map((f, i) => `<g id="g${i}">${[0, 1, 2, 3].map((k) => mann(192 + k * 40, 72 + i * 80, f, 1.25)).join("")}${T(252, 104 + i * 80, `Wahlleute für ${"AB"[i]}`, "klein mitte")}</g>`).join("")}`);
            const z = zeile(el);
            const nimm = (i) => { const y = 77 + i * 62; setze($(s, "#x"), { d: `M24 ${y - 9}L42 ${y + 9}M42 ${y - 9}L24 ${y + 9}` }); $(s, "#p").innerHTML = pfeil(110, y, 164, 72 + i * 80, "lt fett", 11); [0, 1].forEach((k) => setze($(s, `#g${k}`), { opacity: k === i ? 1 : 0.25 })); z.innerHTML = `Dein Kreuz steht bei ${"AB"[i]}. Es zählt für <b>die Wahlleute, die ${"AB"[i]} wählen wollen</b>.`; };
            tippbar(s, ".w", nimm); nimm(0);
            zeile(el, "Tipp auf A oder B. Die beiden sind erfunden.");
          },
        },
        {
          h: "Jeder Bundesstaat zählt für sich",
          t: ["Bei der Bundespräsidentenwahl in Österreich kommen alle Stimmen in einen gemeinsamen Topf. In den USA gibt es diesen großen Topf nicht. Jeder der 50 Bundesstaaten zählt für sich, auch die Hauptstadt. So entstehen 51 eigene Ergebnisse, und jedes bestimmt nur die Wahlleute von dort.",
            "Warum so umständlich? 1787 wollten manche, dass das Parlament den Präsidenten wählt, andere wollten eine Wahl durch das Volk. Beides setzte sich nicht durch. Die Wahlleute waren der Kompromiss."],
          g(el) {
            const s = bild(el, 340, 190, "Stimmzettel fallen in Urnen", `<g id="z"></g><g id="u"></g><path class="lt dick" d="M6 150H334"/>`);
            const z = zeile(el), F = "abbaababbabaabab"; let us = 0, zeit = 1.3;
            const mal = (t) => { zeit = t; $(s, "#z").innerHTML = [...F].map((f, i) => { const q = ((t * 0.45 + i * 0.37) % 1), x0 = 22 + i * 19.7, ziel = us ? 46 + Math.floor(i / 4) * 83 : 170, e = Math.min(1, q * 1.1); return zettel((x0 + (ziel - x0) * e ** 2).toFixed(1), (12 + 92 * e).toFixed(1), f, 0.85); }).join(""); };
            lauf(el, (t) => mal(t + 1.3));
            wahl(el, ["Österreich", "USA"], (i) => { us = i; mal(zeit); $(s, "#u").innerHTML = i ? [0, 1, 2, 3].map((k) => urne(46 + k * 83, 100, 66) + T(46 + k * 83, 174, `Staat ${k + 1}`, "klein mitte")).join("") : urne(170, 100, 150) + T(170, 174, "alle Stimmen gemeinsam", "klein mitte"); z.innerHTML = i ? "Viele Töpfe: In jedem Staat gibt es ein <b>eigenes Ergebnis</b>." : "Ein Topf für das ganze Land: <b>ein einziges Ergebnis</b>."; }, 1);
            zeile(el, "Bei den USA sind nur vier von 50 Bundesstaaten gezeigt.");
          },
        },
        {
          h: "Große Staaten schicken mehr",
          t: ["Ein Staat mit vielen Menschen schickt mehr Wahlleute als ein kleiner. Die Zahl richtet sich nach den Sitzen im Parlament der USA, dem <b>Kongress</b>. Er hat zwei Teile.",
            "Im Repräsentantenhaus bekommt ein Staat Sitze je nach Einwohnerzahl, mindestens einen. Im Senat hat jeder Staat genau zwei. Beides zusammen ergibt die Wahlleute. Weniger als drei hat also kein Staat. Auch die Hauptstadt Washington, die kein Staat ist, darf drei schicken."],
          g(el) {
            const S = [["Wyoming", 3], ["Colorado", 10], ["Texas", 40]];
            const s = bild(el, 340, 214, "Wahlleute eines Bundesstaates, zwei feste und die übrigen nach Einwohnern", `<rect x="6" y="26" width="78" height="184" rx="6" class="fd"/>${T(46, 16, "Senat", "klein mitte fett")}${T(216, 16, "Repräsentantenhaus", "klein mitte fett")}${mann(28, 56, "fc")}${mann(62, 56, "fc")}<text id="p" x="46" y="200" class="gross mitte">2</text><text id="q" x="216" y="200" class="gross mitte"></text>${T(98, 200, "+", "gross mitte")}<g id="g"></g>`);
            const z = zeile(el);
            wahl(el, S.map((x) => x[0]), (i) => { const n = S[i][1] - 2; $(s, "#g").innerHTML = Array.from({ length: n }, (_, j) => mann(n < 10 ? 216 + (j - (n - 1) / 2) * 28 : 110 + (j % 10) * 24, 56 + Math.floor(j / 10) * 33, "fc", n < 10 ? 1 : 0.85)).join(""); $(s, "#q").textContent = n; z.innerHTML = `${S[i][0]}: 2 für den Senat plus ${n} nach Einwohnern macht <b>${n + 2} Wahlleute</b>.`; }, 1);
            zeile(el, "Gültig für die Wahlen 2024 und 2028.");
          },
        },
        {
          h: "Wer 270 zusammenbringt, gewinnt",
          t: ["Zählt man die Wahlleute aller Staaten und der Hauptstadt zusammen, kommt man auf 538. Die Hälfte davon ist 269. Für die Mehrheit braucht es also eine Stimme mehr: 270.",
            "Darum geht es in einer Wahlnacht. Die Frage ist nicht, wer im ganzen Land mehr Stimmen hat, sondern wer in genug Staaten die Wahlleute holt. Auf der Karte kannst du selbst sammeln, bis es reicht."],
          g(el) {
            const an = new Set(), G = STAATEN.map((x, i) => [x[2], i]).sort((a, b) => b[0] - a[0]).slice(0, 12).map((x) => x[1]);
            const s = bild(el, 340, 244, "Karte der USA mit einem Kästchen pro Bundesstaat", `<text id="t" x="170" y="22" class="gross mitte"></text>${STAATEN.map(([k, , , x, y]) => `<g class="k"><rect x="${5 + x * 30}" y="${2 + y * 26}" width="28" height="24" rx="3" class="fd rand"/>${T(19 + x * 30, 18.5 + y * 26, k, "klein mitte")}</g>`).join("")}<g id="b"></g><path class="lt fett" d="M${X270} 214V244"/>`);
            const z = zeile(el);
            const mal = (i) => {
              const n = [...an].reduce((a, j) => a + STAATEN[j][2], 0);
              $$(s, ".k").forEach((g, j) => { setze(g.children[0], { class: `${an.has(j) ? "fc" : "fd"} rand` }); setze(g.children[1], { class: `klein mitte ${an.has(j) ? "aufc fett" : ""}` }); });
              $(s, "#t").textContent = `${n} Wahlleute`; $(s, "#b").innerHTML = balken(218, 0, 0, n);
              z.innerHTML = i === -2 ? `Die zwölf größten Staaten bringen zusammen <b>${n}</b>. Das würde schon reichen.` : i < 0 ? "Noch nichts gesammelt. Tipp auf einen Staat." : `${STAATEN[i][1]}: <b>${STAATEN[i][2]} Wahlleute</b>. ${n >= 270 ? "Das reicht für den Sieg." : `Es fehlen noch ${270 - n}.`}`;
            };
            tippbar(s, ".k", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(i); });
            $$(s, ".k").forEach((g, i) => setze(g, { "aria-label": STAATEN[i][1] })); mal(-1);
            zeile(el, "Grobe Karte, ein Kästchen pro Staat. Der Strich im Balken steht bei 270.");
            knopf(el, "Die zwölf größten nehmen", () => { an.clear(); G.forEach((i) => an.add(i)); mal(-2); });
          },
        },
      ],
      merk: "Die Menschen stimmen in ihrem Bundesstaat ab und bestimmen damit Wahlleute. 538 gibt es insgesamt. Wer mindestens 270 davon hinter sich hat, gewinnt.",
      frage: { f: "In einen Bundesstaat ziehen über Jahre sehr viele Menschen. Was kann sich dadurch ändern?", a: ["Er kann mehr Wahlleute bekommen", "Seine Stimmen zählen künftig doppelt", "Er entscheidet die Wahl ganz allein"], r: 0, w: "Die Sitze im Repräsentantenhaus werden alle zehn Jahre nach Einwohnern neu verteilt. Bekommt ein Staat dort einen Sitz dazu, bekommt er auch eine Wahlperson dazu. Die Gesamtzahl 538 bleibt gleich." },
    },
    {
      titel: "Warum kann man mit weniger Stimmen gewinnen?",
      schritte: [
        {
          h: "Im Tennis geht das auch",
          t: ["Ein Tennismatch: A gewinnt den ersten Satz knapp, verliert den zweiten haushoch und gewinnt den dritten wieder knapp. Zählst du alle Games zusammen, hat B mehr. Trotzdem gewinnt A, denn es zählen nur die Sätze.",
            "Bei der Wahl in den USA sind die Bundesstaaten die Sätze. Es kommt darauf an, welche man gewinnt, und nicht, wie hoch. In Teil 1 hast du gesehen: Jeder Staat zählt für sich."],
          g(el) {
            const X = [84, 132, 180], s = bild(el, 340, 176, "Anzeigetafel eines Tennismatches zwischen A und B", `<rect x="4" y="6" width="332" height="164" rx="8" class="fd rand"/>${["1.", "2.", "3."].map((n, i) => T(X[i], 32, n, "klein mitte")).join("")}${T(132, 158, "die drei Sätze", "klein mitte")}${T(244, 32, "alle Games", "klein mitte")}${T(308, 32, "Sieg", "klein mitte")}${T(36, 79, "A", "gross mitte")}${T(36, 129, "B", "gross mitte")}<g id="g"></g>`);
            const z = zeile(el);
            regler(el, { name: "Games von A im 2. Satz", min: 0, max: 4, wert: 1, text: (w) => w }, (w) => {
              const a = [7, w, 7], b = [6, 6, 6], sa = 14 + w, sb = 18;
              $(s, "#g").innerHTML = X.map((x, i) => [a[i], b[i]].map((v, k) => { const sieg = k ? b[i] > a[i] : a[i] > b[i]; return `<rect x="${x - 20}" y="${50 + k * 50}" width="40" height="42" rx="4" class="${sieg ? (k ? "fb" : "fa") : "fp"} rand"/>${T(x, 79 + k * 50, v, `gross mitte ${sieg ? (k ? "aufb" : "aufa") : ""}`)}`; }).join("")).join("") + T(244, 79, sa, "gross mitte") + T(244, 129, sb, "gross mitte") + `<rect x="286" y="50" width="44" height="42" rx="4" class="fa rand"/>${T(308, 79, 2, "gross mitte aufa")}${T(308, 129, 1, "gross mitte")}`;
              z.innerHTML = sa < sb ? `B hat ${sb} Games, A nur ${sa}. Gewonnen hat <b>trotzdem A</b>, mit 2 zu 1 Sätzen.` : "Gleich viele Games, aber A hat <b>zwei Sätze</b> und gewinnt.";
            });
          },
        },
        {
          h: "Wer im Staat vorne liegt, bekommt alle",
          t: ["Fast überall gilt: Wer in einem Bundesstaat die meisten Stimmen hat, bekommt dort sämtliche Wahlleute. Wer knapp dahinter liegt, bekommt keine, auch wenn fast die Hälfte der Leute so gewählt hat.",
            "Das steht nicht in der Verfassung. Die Staaten regeln es selbst, und 48 von 50 machen es so, ebenso die Hauptstadt. Nur Maine und Nebraska teilen zum Teil nach Wahlkreisen auf."],
          g(el) {
            const s = bild(el, 340, 168, "Stimmenanteile in einem Bundesstaat und seine zehn Wahlleute", `${T(8, 16, "Stimmen im Staat", "klein")}<g id="b"></g><path class="lt fett" d="M170 20V60"/>${T(8, 90, "seine zehn Wahlleute", "klein")}<g id="g"></g>`);
            const z = zeile(el);
            regler(el, { name: "Stimmen für A", min: 40.5, max: 59.5, schritt: 1, wert: 49.5, text: (w) => `${zahl(w, 1)} %` }, (w) => {
              const a = w > 50, x = 6 + w * 3.28;
              $(s, "#b").innerHTML = `<rect x="6" y="24" width="${x - 6}" height="32" class="fa rand"/><rect x="${x}" y="24" width="${334 - x}" height="32" class="fb rand"/>${T(14, 45, "A", "fett aufa")}${T(326, 45, "B", "ende fett aufb")}`;
              $(s, "#g").innerHTML = Array.from({ length: 10 }, (_, i) => mann(22 + i * 33, 130, a ? "fa" : "fb", 1.15)).join("");
              z.innerHTML = `${Math.abs(w - 50) < 1 ? "Hauchdünn" : Math.abs(w - 50) < 5 ? "Knapp" : "Klar"} vorne liegt ${a ? "A" : "B"}. <b>Alle zehn</b> gehen an ${a ? "A" : "B"}.`;
            });
            zeile(el, "Erfundener Staat mit zehn Wahlleuten.");
          },
        },
        {
          h: "Ein hoher Sieg bringt nicht mehr",
          t: ["Jetzt zwei gleich große Staaten. Im Norden gewinnt A hauchdünn, im Süden gewinnt B. Beide bekommen zehn Wahlleute. Es steht unentschieden.",
            "Nun legt B im Süden immer weiter zu. Insgesamt sammelt B damit viel mehr Stimmen als A. Bei den Wahlleuten ändert sich nichts, es bleiben zehn zu zehn. Jede Stimme über den knappen Sieg hinaus ist wie ein 6:0 im Tennis: schön, aber der Satz zählt trotzdem nur einmal."],
          g(el) {
            const s = bild(el, 340, 216, "Zwei Staaten mit je hundert Stimmen und zehn Wahlleuten", `${T(86, 14, "Norden", "mitte fett")}${T(254, 14, "Süden", "mitte fett")}${[86, 254].map((x, k) => Array.from({ length: 10 }, (_, i) => mann(x - 64 + (i % 5) * 32, 42 + Math.floor(i / 5) * 32, k ? "fb" : "fa", 0.8)).join("")).join("")}<g id="b"></g><path class="ld" d="M6 148H334"/><g id="t"></g>`);
            const z = zeile(el), b = (x, a) => `<rect x="${x - 74}" y="100" width="${a * 1.48}" height="30" class="fa rand"/><rect x="${x - 74 + a * 1.48}" y="100" width="${(100 - a) * 1.48}" height="30" class="fb rand"/><path class="lt dick" d="M${x} 95V135"/>${a > 15 ? T(x - 67, 120, a, "fett aufa") : ""}${T(x + 67, 120, 100 - a, "ende fett aufb")}`;
            regler(el, { name: "B im Süden", min: 51, max: 99, schritt: 4, wert: 51, text: (w) => `${w} von 100` }, (w) => {
              $(s, "#b").innerHTML = b(86, 51) + b(254, 100 - w);
              $(s, "#t").innerHTML = `${T(170, 176, "Stimmen", "klein mitte")}${T(170, 206, "Wahlleute", "klein mitte")}${T(90, 178, `A ${151 - w}`, "mittel mitte fett")}${T(250, 178, `B ${49 + w}`, "mittel mitte fett")}${T(90, 208, "A 10", "mittel mitte fett")}${T(250, 208, "B 10", "mittel mitte fett")}`;
              z.innerHTML = w === 51 ? "Zwei knappe Siege: <b>alles ausgeglichen</b>." : `B hat jetzt ${2 * w - 102} Stimmen mehr als A, aber <b>keine einzige Wahlperson mehr</b>.`;
            });
            zeile(el, "Erfundenes Beispiel, je 100 Stimmen pro Staat.");
          },
        },
        {
          h: "Es kommt darauf an, wo die Stimmen sind",
          t: ["Nimm noch einen dritten Staat dazu. A hat insgesamt weniger Stimmen als B, und daran ändert sich im Bild nichts. Verschieben kannst du nur, in welchem Staat sie sind.",
            "Ballen sich die Stimmen von A in einem Staat, gewinnt A nur diesen einen. Verteilen sie sich so, dass es in zwei Staaten knapp reicht, gewinnt A zwei von drei und damit die Wahl. Gleich viele Stimmen, anderes Ergebnis."],
          g(el) {
            const X = [60, 170, 280], s = bild(el, 340, 206, "Drei Staaten mit je 99 Stimmen und zehn Wahlleuten", `<g id="g"></g><path class="ld" d="M6 146H334"/>${T(170, 168, "Stimmen", "klein mitte")}${T(170, 196, "Wahlleute", "klein mitte")}<g id="t"></g>`);
            const z = zeile(el);
            regler(el, { name: "Stimmen von A verteilen", min: 0, max: 7, wert: 2, text: (i) => (i < 3 ? "geballt" : i < 7 ? "gemischt" : "verteilt") }, (i) => {
              const v = [80 - 4 * i, 30 + 3 * i, 30 + i], n = v.filter((a) => a > 49).length;
              $(s, "#g").innerHTML = v.map((a, k) => { const h = (a / 99) * 84, f = a > 49 ? "fa" : "fb"; return `${mann(X[k] - 30, 20, f, 0.8)}${T(X[k] + 12, 26, "× 10", "mitte fett")}<rect x="${X[k] - 46}" y="44" width="92" height="${84 - h}" class="fb rand"/><rect x="${X[k] - 46}" y="${128 - h}" width="92" height="${h}" class="fa rand"/><path class="lt dick" d="M${X[k] - 51} 86H${X[k] + 51}"/>${T(X[k], 122, `A ${a}`, "mitte fett aufa")}${T(X[k], 60, `B ${99 - a}`, "mitte fett aufb")}`; }).join("");
              $(s, "#t").innerHTML = `${T(80, 170, "A 140", "mittel mitte fett")}${T(260, 170, "B 157", "mittel mitte fett")}${T(80, 198, `A ${n * 10}`, "mittel mitte fett")}${T(260, 198, `B ${30 - n * 10}`, "mittel mitte fett")}`;
              z.innerHTML = n === 2 ? "A hat noch immer weniger Stimmen, aber zwei Staaten. <b>A gewinnt.</b>" : "A gewinnt nur einen Staat. <b>B gewinnt die Wahl.</b>";
            });
            zeile(el, "Erfundenes Beispiel. Jeder Staat hat 99 Stimmen und zehn Wahlleute, der Strich zeigt die Hälfte.");
          },
        },
        {
          h: "Fünfmal ist es so gekommen",
          t: ["Meistens wird Präsident, wer auch die meisten Stimmen hat, zuletzt 2024. Fünfmal war es anders: dreimal im 19. Jahrhundert, dann 2000 und 2016.",
            "Ob das System gut ist, darüber wird in den USA gestritten. Gegner sagen: Jede Stimme im Land soll gleich viel zählen, egal wo jemand wohnt. Befürworter sagen: So muss man in vielen Landesteilen Rückhalt finden und nicht nur dort, wo die meisten Menschen leben."],
          g(el) {
            const W = [["Bush", "Gore", 50.5, 51, 271, 266], ["Trump", "Clinton", 63, 65.9, 304, 227], ["Trump", "Harris", 77.3, 75, 312, 226]];
            const s = bild(el, 340, 172, "Stimmen und Wahlleute der beiden stärksten Kandidaten", `<g id="g"></g>`);
            const z = zeile(el);
            wahl(el, ["2000", "2016", "2024"], (i) => {
              const [a, b, sa, sb, wa, wb] = W[i], bar = (y, p, q, k, n) => { const x = 6 + (328 * p) / (p + q); return `${T(170, y - 11, n, "klein mitte")}<rect x="6" y="${y}" width="${x - 6}" height="32" class="fa rand"/><rect x="${x}" y="${y}" width="${334 - x}" height="32" class="fb rand"/><path class="lt dick" d="M170 ${y - 4}V${y + 36}"/>${T(14, y + 21, zahl(p, k), "fett aufa")}${T(326, y + 21, zahl(q, k), "ende fett aufb")}`; };
              $(s, "#g").innerHTML = T(8, 16, a, "mittel fett") + T(332, 16, b, "mittel ende fett") + bar(50, sa, sb, 1, "Millionen Stimmen") + bar(118, wa, wb, 0, "Wahlleute");
              z.innerHTML = i < 2 ? `${b} hatte <b>mehr Stimmen</b>, ${a} <b>mehr Wahlleute</b>. Präsident wurde ${a}.` : `${a} hatte <b>mehr Stimmen und mehr Wahlleute</b> und wurde Präsident.`;
            }, 1);
            zeile(el, "Der Strich ist die Mitte zwischen beiden. 2000 und 2016 stimmten einzelne Wahlleute anders als versprochen oder gar nicht. Beim ältesten der fünf Fälle, der Wahl 1824, entschied das Parlament.");
          },
        },
      ],
      merk: "In fast jedem Staat bekommt die Nummer eins alle Wahlleute, egal wie knapp es war. Wer viele Staaten knapp gewinnt, kann deshalb mit weniger Stimmen Präsident werden.",
      frage: { f: "A gewinnt einen Staat sonst mit 51 Prozent, diesmal mit 70. Was bringt das bei den Wahlleuten?", a: ["Deutlich mehr Wahlleute von dort", "Nichts, es sind gleich viele", "Ein paar aus dem Nachbarstaat"], r: 1, w: "In fast allen Staaten gehen schon bei 51 Prozent alle Wahlleute an die Nummer eins. Mehr als alle gibt es nicht." },
    },
    {
      titel: "Was passiert zwischen November und Jänner?",
      schritte: [
        {
          h: "November: Das Volk wählt",
          t: ["Stell dir einen Staffellauf vor. Die Entscheidung ist der Stab, und er wird dreimal weitergegeben. Den ersten Lauf haben die Wählerinnen und Wähler, am Dienstag nach dem ersten Montag im November. Das nächste Mal ist das der 7. November 2028.",
            "Dann zählt jeder Staat selbst. In der Wahlnacht nennen Medien oft schon einen Sieger. Das ist eine Hochrechnung. Das amtliche Ergebnis der Staaten kommt erst danach, denn das Auszählen kann dauern."],
          g(el) {
            const s = bild(el, 340, 196, "Eine Urne wird ausgezählt, darunter der Zwischenstand", `${kalender(8, 8, "Nov", "7")}${urne(160, 46, 80, 60)}<g id="u"></g><g id="h"></g>${T(6, 144, "ausgezählte Stimmen", "klein")}<g id="b"></g>`);
            const z = zeile(el);
            regler(el, { name: "Ausgezählt", min: 5, max: 100, schritt: 5, wert: 40, text: (w) => `${w} %` }, (w) => {
              const c = w / 100, a = c * (0.58 - 0.095 * c), b = c - a, rest = Math.ceil((1 - c) * 8), fertig = 8 - rest;
              $(s, "#u").innerHTML = Array.from({ length: rest }, (_, i) => zettel(134 + (i % 4) * 17, 64 + Math.floor(i / 4) * 23, "d", 0.8)).join("");
              $(s, "#h").innerHTML = Array.from({ length: fertig }, (_, i) => zettel(240 + (i % 4) * 26, 54 + Math.floor(i / 4) * 32, "abaababb"[i], 1.1)).join("");
              $(s, "#b").innerHTML = `<rect x="6" y="152" width="328" height="30" class="fd rand"/><rect x="6" y="152" width="${a * 328}" height="30" class="fa rand"/><rect x="${6 + a * 328}" y="152" width="${b * 328}" height="30" class="fb rand"/>${a > 0.1 ? T(12, 172, "A", "fett aufa") : ""}${b > 0.1 ? T(c * 328, 172, "B", "ende fett aufb") : ""}`;
              z.innerHTML = w === 100 ? "Alles ausgezählt. <b>B gewinnt diesen Staat knapp</b>, obwohl lange A vorne war." : `Zwischenstand: <b>${a > b + 1e-9 ? "A" : "B"} liegt vorne</b>. ${100 - w} Prozent fehlen noch.`;
            });
            zeile(el, "Erfundenes Beispiel. Der Stand kann kippen, weil nicht überall gleichzeitig gezählt wird.");
          },
        },
        {
          h: "Dezember: Die Wahlleute wählen",
          t: ["Jetzt übernehmen die Wahlleute den Stab, also die Boten, die im November bestimmt wurden. Im Dezember treffen sie sich, jeweils im eigenen Staat, und geben ihre Stimmen ab. Erst das ist die eigentliche Wahl. Die Ergebnisse gehen nach Washington.",
            "Könnten sie es sich anders überlegen? Das kam vor, ist aber selten: bis 2016 bei weniger als einem von hundert. Außerdem dürfen die Staaten sie an ihr Versprechen binden. Das hat das Höchstgericht 2020 entschieden."],
          g(el) {
            const s = bild(el, 340, 190, "Fünf Wahlleute stecken ihre Stimmen in einen Umschlag", `${[0, 1, 2, 3, 4].map((i) => mann(106 + i * 50, 52, "fb", 1.5)).join("")}${kalender(8, 20, "Dez", "")}${T(39, 64, "Mitte", "klein mitte")}<g id="z"></g><g id="e"></g><path class="lt dick" d="M6 178H334"/>`);
            const z = zeile(el); let n = 0;
            const mal = () => {
              $(s, "#z").innerHTML = [0, 1, 2, 3, 4].map((i) => (i < n ? (n < 5 ? zettel(186 + i * 10, 118, "b", 0.9) : "") : zettel(106 + i * 50, 92, "b", 0.9))).join("");
              $(s, "#e").innerHTML = n < 5 ? `<path class="fp rand" d="M166 120H246V170H166Z"/><path class="lt dick" d="M166 120L206 146L246 120"/>` : `<g transform="translate(60 0)">${umschlag(146, 145, 1.8)}</g>${pfeil(252, 145, 322, 145, "lt fett", 12)}${T(150, 150, "nach Washington", "klein ende")}`;
              z.innerHTML = n === 0 ? "Fünf Wahlleute halten ihre Stimme bereit." : n < 5 ? `<b>${n} von 5</b> ${n === 1 ? "hat" : "haben"} abgestimmt.` : "Alle haben gewählt. Der Umschlag geht <b>nach Washington</b>.";
            };
            mal();
            const k = knopf(el, "Stimme abgeben", () => { n = (n + 1) % 6; mal(); k.textContent = n === 5 ? "Von vorne" : "Stimme abgeben"; });
            zeile(el, "Erfundener Staat, den B gewonnen hat. Der genaue Tag wechselt, 2024 war es der 17. Dezember.");
          },
        },
        {
          h: "6. Jänner: Der Kongress zählt",
          t: ["Nun hat der Kongress den Stab, also das Parlament. Am 6. Jänner kommen beide Teile zusammen, Repräsentantenhaus und Senat. Die Umschläge aus allen Staaten werden geöffnet und die Stimmen der Wahlleute zusammengezählt.",
            "Gewählt wird hier nicht mehr. Der Kongress stellt fest, was die Wahlleute entschieden haben. Sobald jemand 270 Stimmen erreicht, ist die Mehrheit da. Am Ende wird das Ergebnis verkündet."],
          g(el) {
            const s = bild(el, 340, 218, "Parlamentsgebäude, ein Stapel Umschläge und der Zählstand", `${kalender(8, 8, "Jän", "6")}${kapitol(176, 142)}<g id="u"></g><g id="b"></g><path class="lt fett" d="M${X270} 180V214"/>${T(X270, 174, "270", "klein mitte fett")}`);
            const z = zeile(el), A = STAATEN.map((_, i) => (i * 7) % 51 % 2 === 0);
            regler(el, { name: "Geöffnete Umschläge", min: 0, max: 51, wert: 20, text: (w) => `${w} von 51` }, (w) => {
              let a = 0, b = 0; STAATEN.slice(0, w).forEach((x, i) => { if (A[i]) a += x[2]; else b += x[2]; });
              const rest = Math.ceil((51 - w) / 6); $(s, "#u").innerHTML = Array.from({ length: rest }, (_, i) => umschlag(300, 136 - i * 13, 1)).join("");
              $(s, "#b").innerHTML = balken(184, a, b);
              z.innerHTML = w === 51 ? `Fertig: ${a} zu ${b}. <b>${a > b ? "A" : "B"} ist gewählt.</b>` : a > 269 || b > 269 ? `<b>${a > 269 ? "A" : "B"} hat die Mehrheit</b>, der Rest wird noch gezählt.` : `Stand: ${a} für A, ${b} für B. Noch hat <b>niemand 270</b>.`;
            });
            zeile(el, "Erfundenes Ergebnis. 51 Umschläge: 50 Staaten und die Hauptstadt.");
          },
        },
        {
          h: "Und wenn niemand 270 hat?",
          t: ["Das kann passieren, etwa bei Gleichstand oder wenn auch eine dritte Person Wahlleute holt. Dann entscheidet das Repräsentantenhaus. Zur Wahl stehen die drei Personen mit den meisten Wahlleuten.",
            "Dabei gilt eine eigene Regel: Jeder Bundesstaat hat genau eine Stimme, der kleinste wie der größte. Es braucht 26 von 50. Einen Präsidenten hat das Haus so zuletzt im Jahr 1825 bestimmt."],
          g(el) {
            const s = bild(el, 340, 204, "Balken mit Wahlleuten für A, B und C, darunter fünfzig Staaten", `${T(8, 14, "A", "fett")}${T(332, 14, "B", "ende fett")}<g id="b"></g><path class="lt fett" d="M${X270} 20V52"/><g id="h"></g>`);
            const z = zeile(el);
            regler(el, { name: "Wahlleute für C", min: 0, max: 60, schritt: 2, wert: 10, text: (w) => w }, (w) => {
              const a = 282 - w / 2, b = 256 - w / 2, aus = a < 270;
              $(s, "#b").innerHTML = balken(24, a, b, w) + T(X270, 68, "270", "klein mitte fett");
              $(s, "#h").innerHTML = `<g opacity="${aus ? 1 : 0.25}">${Array.from({ length: 50 }, (_, i) => `<rect x="${37 + (i % 10) * 27}" y="${80 + Math.floor(i / 10) * 19}" width="23" height="15" rx="2" class="fc rand voll"/>`).join("")}</g>${aus ? T(170, 194, "50 Staaten, je eine Stimme", "klein mitte") : ""}`;
              z.innerHTML = aus ? `A hat nur ${a}. Niemand erreicht 270, also wählt <b>das Repräsentantenhaus</b>.` : `A hat ${a} Wahlleute und gewinnt. Das Repräsentantenhaus <b>wird nicht gebraucht</b>.`;
            });
            zeile(el, "Erfundenes Beispiel. Schieb C höher und schau, wann A unter den Strich rutscht.");
          },
        },
        {
          h: "20. Jänner: Der Wechsel zu Mittag",
          t: ["Am 20. Jänner kommt der Stab ins Ziel. Bei der <b>Angelobung</b> in Washington legt die gewählte Person den Eid ab. Um Punkt zwölf Uhr beginnt die neue Amtszeit. Sie dauert vier Jahre.",
            "Bis dahin bleibt im Amt, wer es bisher war, auch nach einer verlorenen Wahl. Zwischen Wahl und Wechsel liegen also rund elf Wochen. Wurde jemand wiedergewählt, beginnt einfach die nächste Amtszeit."],
          g(el) {
            const s = bild(el, 340, 192, "Uhr und zwei Personen, eine davon steht am Rednerpult", `${kalender(8, 8, "Jän", "20")}<circle cx="62" cy="128" r="46" class="fp rand"/>${Array.from({ length: 12 }, (_, i) => { const w = (i * Math.PI) / 6; return `<path class="lt dick" d="M${(62 + 38 * Math.sin(w)).toFixed(1)} ${(128 - 38 * Math.cos(w)).toFixed(1)}L${(62 + 43 * Math.sin(w)).toFixed(1)} ${(128 - 43 * Math.cos(w)).toFixed(1)}"/>`; }).join("")}<path id="s" class="lt fett"/><path id="m" class="la fett"/><circle cx="62" cy="128" r="4" class="fl"/><path class="lt dick" d="M130 166H334"/><g id="p"></g>${T(180, 184, "bisher", "klein mitte")}${T(282, 184, "neu gewählt", "klein mitte")}`);
            const z = zeile(el), kopf = (x, y, f) => `<g transform="translate(${x} ${y}) scale(2.100)"><path class="${f} rand" d="M-12 14V2Q-12 -6 0 -6T12 2V14Z"/><circle cy="-13" r="7" class="${f} rand voll"/></g>`;
            regler(el, { name: "Uhrzeit", min: -60, max: 60, schritt: 5, wert: -30, text: (w) => `${w < 0 ? 11 : w === 60 ? 13 : 12}:${String((w + 60) % 60).padStart(2, "0")} Uhr` }, (w) => {
              const neu = w >= 0, h = ((12 + w / 60) * Math.PI) / 6, m = (w * Math.PI) / 30, x = neu ? 282 : 180;
              setze($(s, "#s"), { d: `M62 128L${(62 + 23 * Math.sin(h)).toFixed(1)} ${(128 - 23 * Math.cos(h)).toFixed(1)}` }); setze($(s, "#m"), { d: `M62 128L${(62 + 35 * Math.sin(m)).toFixed(1)} ${(128 - 35 * Math.cos(m)).toFixed(1)}` });
              $(s, "#p").innerHTML = kopf(180, neu ? 137 : 113, neu ? "fd" : "fc") + kopf(282, neu ? 113 : 137, neu ? "fc" : "fd") + `<path class="fp rand" d="M${x - 34} 130H${x + 34}L${x + 27} 166H${x - 27}Z"/>${stern(x, 148, 11, "fl")}`;
              z.innerHTML = neu ? "Ab zwölf Uhr ist die <b>neu gewählte Person</b> im Amt." : "Vor zwölf Uhr ist noch die <b>bisherige Person</b> im Amt.";
            });
          },
        },
      ],
      paare: [["Wahlleute", "Geben im Dezember ihre Stimmen ab"], ["270", "So viele braucht man für die Mehrheit"], ["Kongress", "Zählt am 6. Jänner die Stimmen zusammen"], ["Angelobung", "Der Eid zu Beginn der Amtszeit"]],
      merk: "Im November wählt das Volk, im Dezember wählen die Wahlleute, am 6. Jänner zählt der Kongress, und am 20. Jänner zu Mittag beginnt die neue Amtszeit.",
      frage: { f: "In der Wahlnacht melden Fernsehsender, dass A gewonnen hat. Ist A damit schon gewählt?", a: ["Ja, damit ist alles offiziell entschieden", "Ja, wenn alle Sender dasselbe melden", "Nein, die Wahlleute stimmen erst ab"], r: 2, w: "Die Sender rechnen hoch, was die Auszählung ergeben wird. Gewählt wird im Dezember von den Wahlleuten, und der Kongress zählt ihre Stimmen im Jänner." },
    },
  ],
  quellen: [
    ["National Archives: What is the Electoral College?", "https://archives.gov/electoral-college/about"],
    ["National Archives: Wahlleute je Bundesstaat 2024 und 2028", "https://www.archives.gov/electoral-college/allocation"],
    ["National Archives: Key Dates", "https://archives.gov/electoral-college/key-dates"],
    ["CRS: Electoral College Overview", "https://www.everycrsreport.com/reports/IF12682.html"],
    ["Wikipedia: United States Electoral College (Entstehung, Argumente, abweichende Wahlleute, 1825)", "https://en.wikipedia.org/wiki/United_States_Electoral_College"],
    ["Wikipedia: Stimmen und Wahlleute der Präsidentschaftswahlen", "https://en.wikipedia.org/wiki/List_of_United_States_presidential_elections_by_popular_vote_margin"],
    ["Wahltag 2028 und alle Beispiele mit A, B und C: eigene Rechnung", ""],
  ],
};
