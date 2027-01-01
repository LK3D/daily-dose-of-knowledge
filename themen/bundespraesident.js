import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, pfeil, T } from "../grafik.js";

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ----
   Präsident: fa. Kanzler und Regierung: fb. */
const mensch = (x, y, k, g = 1, t = "") => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${k} rand" d="M-15 0V-14Q-15 -26 0 -26T15 -14V0Z"/><circle cy="-36" r="10" class="fp rand"/>${t ? T(0, -6, t, `mitte fett ${k === "fd" ? "" : `au${k}`}`) : ""}</g>`;
const sessel = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><rect x="-24" y="-62" width="48" height="62" rx="9" class="fd rand"/><path class="lt fett" d="M-30 0V-24M30 0V-24M-30 0H30"/></g>`;
const krone = (x, y, g = 1) => `<path transform="translate(${x} ${y}) scale(${g})" class="fc rand" d="M-10 0V-13L-5 -7L0 -15L5 -7L10 -13V0Z"/>`;
// 183 Sitze im Halbkreis, der Reihe nach von links nach rechts
const SITZE = (() => { const r = [60, 71, 82, 93, 104, 115, 126], n = [17, 20, 23, 26, 29, 32, 36]; return r.flatMap((a, i) => Array.from({ length: n[i] }, (_, j) => { const w = (Math.PI * j) / (n[i] - 1); return [170 - a * Math.cos(w), 138 - a * Math.sin(w), w]; })).sort((a, b) => a[2] - b[2] || a[1] - b[1]); })();
const saal = (k) => `<g class="duenn">${SITZE.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" class="${k(i)} rand voll sitz"/>`).join("")}</g>`;
// Der Kanzler auf seinem Platz in der Mitte, umgeworfen heißt gestürzt
const mitte = (weg, t = "") => `<path class="lt dick" d="M128 142H212"/><g transform="translate(170 140)${weg ? " translate(30 -6) rotate(80)" : ""}">${mensch(0, 0, "fb", 1.05, t)}</g>`;
// Eine Klasse mit 25 Kindern: je Name eine Reihe Köpfe, der Strich steht bei der Hälfte
const KF = ["a", "b", "c"], kopf = (x, y, k) => `<circle cx="${x}" cy="${y}" r="5.4" class="f${k} rand"/>`;
const reihe = (i, y, farben, blass) => `<g opacity="${blass ? 0.35 : 1}"><rect x="2" y="${y - 15}" width="30" height="30" rx="6" class="f${KF[i]} rand"/>${T(17, y + 6, "ABC"[i], `mittel mitte fett auf${KF[i]}`)}<g class="voll duenn">${farben.map((k, j) => kopf(46 + j * 12, y, k)).join("")}</g></g>${blass ? "" : T(336, y + 5, farben.length, "ende fett")}`;
const haelfte = (unten) => `<path class="lt dick punktiert" d="M184 24V${unten}"/>${T(184, 16, "Hälfte", "klein mitte fett")}`;
const viele = (n, k) => Array.from({ length: n }, () => k);

export const karte = {
  id: "bundespraesident", kat: "politik", titel: "Was macht der Bundespräsident?", kurz: "Präsident",
  deckel: `<path class="fp rand" d="M34 18H142V182H34Z"/><path class="lt dick" d="M52 42H124M52 60H124M52 78H104"/><path class="la fett" d="M50 134C58 100 70 104 64 128S82 116 88 124S98 134 118 122"/><path class="fa rand" d="M112 152L102 190L120 180L136 192L132 152Z"/><circle cx="122" cy="146" r="22" class="fc rand"/><circle cx="122" cy="146" r="12" class="fd rand"/><g transform="translate(120 118) rotate(-52)"><path class="fb rand" d="M24 -11H88Q96 0 88 11H24Z"/><path class="fl" d="M24 -11L0 0L24 11Z"/></g>`,
};

export default {
  stand: "1. Jänner 2027",
  einstieg: "Er darf eine ganze Regierung entlassen, und trotzdem hörst du fast nie davon. Wie kommt man in dieses Amt, was darf man dort wirklich, und was hält einen zurück?",
  schaetz: { f: "Wie alt muss man mindestens sein, um für das Amt anzutreten?", min: 16, max: 60, schritt: 1, r: 35, e: "Jahre", w: "35 Jahre, und zwar am Wahltag. Um für den Nationalrat zu kandidieren, reichen 18." },
  teile: [
    {
      titel: "Wie wird er gewählt?",
      schritte: [
        {
          h: "Der Platz an der Spitze wird nicht vererbt",
          t: ["Bis 1918 hatte Österreich einen Kaiser. Wer ganz oben stand, war also eine Frage der Familie. Heute ist Österreich eine <b>Republik</b>: Der Platz an der Spitze gehört niemandem, er wird auf Zeit vergeben.",
            "Dort sitzt der <b>Bundespräsident</b> oder die Bundespräsidentin. Den Alltag der Politik erledigt jemand anderer, der Bundeskanzler. Wie die beiden zusammenhängen, kommt in Teil 2. Zuerst: Wie kommt man auf diesen Platz?"],
          g(el) {
            const s = bild(el, 340, 150, "Ein Platz an der Spitze, daneben wer als Nächstes kommt", `<g transform="translate(0 -24)"><path class="fd rand" d="M28 150H152V166H28Z"/>${sessel(90, 150, 1.35)}<g id="p"></g><path class="lt dick" d="M14 166H326"/><g id="q"></g>${pfeil(206, 92, 164, 92, "lt fett", 12)}</g>`);
            const z = zeile(el);
            let kaiser = true, n = 0;
            const mal = () => {
              const f = ["fa", "fb", "fc", "fa", "fb"];
              $(s, "#p").innerHTML = mensch(90, 150, kaiser ? "fa" : f[n], 1.5, n + 1) + (kaiser ? krone(90, 84, 1.5) : "");
              $(s, "#q").innerHTML = kaiser ? mensch(256, 166, "fa", 1.1, n + 2) + T(256, 106, "aus der Familie", "klein mitte") : `<path class="fp rand" d="M244 78H276V112H244Z"/><path class="l${f[n + 1][1]} fett" d="M253 87L267 101M267 87L253 101"/><rect x="214" y="108" width="92" height="58" rx="4" class="fd rand"/><rect x="236" y="106" width="48" height="6" class="fl"/>${T(260, 142, "Wahl", "mitte fett")}`;
              z.innerHTML = kaiser ? `Auf Nummer ${n + 1} folgt Nummer ${n + 2}, und zwar aus <b>derselben Familie</b>.` : `Wer auf Nummer ${n + 1} folgt, entscheidet eine <b>Wahl</b>.`;
            };
            regler(el, { name: "Wechsel", min: 0, max: 2, wert: 0, text: (w) => `${w + 1}. Person` }, (w) => { n = w; mal(); });
            wahl(el, ["Kaiserreich", "Republik"], (i) => { kaiser = !i; mal(); });
          },
        },
        {
          h: "Du kreuzt direkt einen Namen an",
          t: ["Bei der Bundespräsidentenwahl stehen Personen auf dem Zettel. Du machst dein Kreuz bei einem Namen, und genau diese Stimme zählt. Mitwählen dürfen Staatsbürgerinnen und Staatsbürger ab 16.",
            "Bei der anderen großen Wahl im Bund ist das anders: Da wählst du vor allem eine Partei für den <b>Nationalrat</b>. Das ist der Teil des Parlaments, in dem 183 Abgeordnete Gesetze beschließen. Den Bundeskanzler wählst du nirgends direkt."],
          g(el) {
            const s = bild(el, 340, 190, "Ein Stimmzettel mit drei Zeilen zum Ankreuzen", `<path class="fp rand" d="M50 6H290V184H50Z"/><text id="t" x="170" y="32" class="mitte fett"></text>${[0, 1, 2].map((i) => `<g class="n"><rect x="62" y="${46 + i * 45}" width="216" height="38" rx="6" class="fd rand"/><circle cx="84" cy="${65 + i * 45}" r="11" class="fp rand"/><path class="la fett x" d="M78 ${59 + i * 45}l12 12m0 -12l-12 12"/><g class="w"></g></g>`).join("")}`);
            const z = zeile(el);
            let art = 0, k = -1;
            const mal = () => {
              $(s, "#t").textContent = art ? "Nationalratswahl" : "Bundespräsidentenwahl";
              $$(s, ".w").forEach((g, i) => { const y = 65 + i * 45; g.innerHTML = art ? `<path class="lt" d="M110 ${y + 12}V${y - 13}"/><path class="f${KF[i]} rand" d="M110 ${y - 13}H134V${y + 2}H110Z"/>${T(146, y + 5, `Partei ${i + 1}`)}` : mensch(122, y + 13, `f${KF[i]}`, 0.6) + T(146, y + 5, `Person ${"ABC"[i]}`); });
              $$(s, ".x").forEach((x, i) => setze(x, { opacity: i === k ? 1 : 0 }));
              z.innerHTML = k < 0 ? "Tipp eine Zeile an und mach dein Kreuz." : art ? `Deine Stimme hilft <b>Partei ${k + 1}</b> zu Sitzen im Nationalrat. Ein Kanzler steht nicht auf dem Zettel.` : `Deine Stimme geht direkt an <b>Person ${"ABC"[k]}</b>.`;
            };
            tippbar(s, ".n", (i) => { k = i; mal(); });
            wahl(el, ["Präsident", "Nationalrat"], (i) => { art = i; mal(); });
          },
        },
        {
          h: "Vorne liegen reicht nicht",
          t: ["Denk an eine Klasse mit 25 Kindern, die jemanden zum Klassensprecher wählt. A bekommt 11 Stimmen, B 8 und C 6. A liegt vorne. Aber 14 Kinder wollten jemand anderen.",
            "Beim Bundespräsidenten würde das nicht reichen. Gewählt ist nur, wer <b>mehr als die Hälfte</b> der gültigen Stimmen hat. In der Klasse wären das 13 Kinder. Schieb A über den Strich."],
          g(el) {
            const s = bild(el, 340, 146, "Drei Namen mit je einer Reihe Stimmen, ein Strich bei der Hälfte", `<g id="g"></g>${haelfte(140)}`);
            const z = zeile(el);
            regler(el, { name: "Stimmen für A", min: 5, max: 20, wert: 11, text: (w) => `${w} von 25` }, (a) => {
              const b = Math.round(((25 - a) * 8) / 14), v = [a, b, 25 - a - b];
              $(s, "#g").innerHTML = v.map((n, i) => reihe(i, 44 + i * 40, viele(n, KF[i]), false)).join("");
              z.innerHTML = a > 12 ? `A hat <b>mehr als die Hälfte</b> und ist gewählt.` : `${v[0] > v[1] ? "A liegt vorne" : v[0] === v[1] ? "A und B liegen gleichauf" : "B liegt vorne"}, aber <b>niemand</b> kommt über die Hälfte.`;
            });
            zeile(el, "Erfundenes Beispiel. Ein Kopf ist eine Stimme.");
          },
        },
        {
          h: "Dann wählen alle noch einmal",
          t: ["Kommt niemand über die Hälfte, gibt es eine zweite Runde, die <b>Stichwahl</b>. Antreten dürfen nur die zwei mit den meisten Stimmen. In unserer Klasse sind das A und B.",
            "C ist draußen. Die 6 Kinder, die für C waren, müssen sich also neu entscheiden. Auf sie kommt es jetzt an. Deshalb kann B noch gewinnen, obwohl in der ersten Runde A vorne war."],
          g(el) {
            const s = bild(el, 340, 146, "Stichwahl zwischen A und B, die Stimmen von C verteilen sich neu", `<g id="g"></g>${haelfte(108)}`);
            const z = zeile(el);
            regler(el, { name: "Von C zu B", min: 0, max: 6, wert: 2, text: (w) => (w === 1 ? "1 Kind" : `${w} Kinder`) }, (w) => {
              const a = 17 - w, b = 8 + w;
              $(s, "#g").innerHTML = reihe(0, 44, [...viele(11, "a"), ...viele(6 - w, "c")]) + reihe(1, 84, [...viele(8, "b"), ...viele(w, "c")]) + reihe(2, 124, [], true) + T(46, 129, "nicht mehr dabei", "klein");
              z.innerHTML = a > b ? `${a} zu ${b}: <b>A gewinnt</b> die Stichwahl.` : `${a} zu ${b}: <b>B gewinnt</b>, obwohl A zuerst vorne lag.`;
            });
            zeile(el, "Vereinfacht: Alle anderen bleiben hier bei ihrer ersten Wahl. In echt darf jeder neu entscheiden.");
          },
        },
        {
          h: "Sechs Jahre, höchstens zweimal hintereinander",
          t: ["Wer gewählt ist, bleibt <b>sechs Jahre</b> im Amt. Danach darf dieselbe Person noch einmal antreten. Nach zwei Amtszeiten hintereinander muss aber jemand anderer übernehmen.",
            "Alexander Van der Bellen zum Beispiel ist seit Jänner 2017 im Amt und wurde 2022 wiedergewählt. Bei der nächsten Wahl darf er deshalb nicht antreten."],
          g(el) {
            const s = bild(el, 340, 166, "Ein Amtssessel und zwölf Kalenderblätter für zwei Amtszeiten", `<path class="lt dick" d="M10 152H116"/>${sessel(62, 152, 1.2)}<g id="p"></g>${[0, 1].map((r) => T(130, 18 + r * 76, `${r + 1}. Amtszeit`, "klein fett") + [0, 1, 2, 3, 4, 5].map((j) => `<g class="k"><rect x="${130 + j * 34}" y="${26 + r * 76}" width="28" height="36" rx="3" class="fp rand"/><rect x="${130 + j * 34}" y="${26 + r * 76}" width="28" height="9" class="fa rand"/>${T(144 + j * 34, 54 + r * 76, r * 6 + j + 1, "mitte fett")}</g>`).join("")).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 1, max: 13, wert: 3, text: (w) => `Jahr ${w}` }, (w) => {
              $$(s, ".k").forEach((k, i) => setze(k, { opacity: i + 1 < w ? 0.25 : 1 }));
              $(s, "#p").innerHTML = mensch(62, 152, w > 12 ? "fb" : "fa", 1.35);
              z.innerHTML = w < 7 ? "Die <b>erste</b> Amtszeit läuft." : w < 13 ? "Wiedergewählt: Die <b>zweite</b> Amtszeit läuft." : "Zwölf Jahre sind um. Jetzt ist <b>jemand anderer</b> dran.";
            });
          },
        },
      ],
      merk: "Der Bundespräsident wird direkt gewählt, für sechs Jahre. Er braucht mehr als die Hälfte der gültigen Stimmen. Schafft das niemand, gibt es eine Stichwahl zwischen den besten zwei.",
      frage: { f: "In der ersten Runde bekommt A 42 Prozent, B 35 und C 23. Wer ist gewählt?", a: ["A, denn A hat die meisten Stimmen bekommen", "Noch niemand, A und B müssen in die Stichwahl", "Noch niemand, alle drei treten noch einmal an"], r: 1, w: "42 Prozent sind am meisten, aber weniger als die Hälfte. Also gibt es eine Stichwahl, und dort sind nur die ersten zwei dabei." },
    },
    {
      titel: "Was darf er allein?",
      schritte: [
        {
          h: "Der eine holt den Trainer, der andere trainiert",
          t: ["Stell dir einen Fußballverein vor. Der Vereinspräsident holt den Trainer. Um Training und Aufstellung kümmert sich dann der Trainer, nicht der Präsident.",
            "So ähnlich ist es im Staat. Der gewählte Bundespräsident aus Teil 1 holt den <b>Bundeskanzler</b>. Der Kanzler steht an der Spitze der <b>Regierung</b>. Dazu gehören auch die Ministerinnen und Minister, die sich um je ein Gebiet kümmern, etwa um Schulen oder Straßen."],
          g(el) {
            const s = bild(el, 340, 184, "Präsident, Trainer und Mannschaft, oder Bundespräsident, Kanzler und Regierung", `<path class="lt dick" d="M8 140H332"/>${mensch(52, 140, "fa", 1.75)}${mensch(158, 140, "fb", 1.5)}${[234, 274, 314].map((x) => mensch(x, 140, "fb", 1.05)).join("")}${pfeil(86, 96, 122, 96, "lt fett", 11)}${pfeil(184, 112, 210, 112, "lt fett", 11)}<g id="v"><circle cx="254" cy="132" r="8" class="fp rand"/><path class="fl" d="M254 128l4 3l-1.500 4.500h-5l-1.500 -4.500Z"/></g><g id="r"><path class="fd rand" d="M216 122H332V132H216Z"/><path class="lt dick" d="M224 132V140M324 132V140"/></g><text id="a" x="52" y="162" class="klein mitte fett"></text><text id="b" x="158" y="162" class="klein mitte fett"></text><text id="c" x="274" y="162" class="klein mitte fett"></text><text id="d" x="274" y="178" class="klein mitte fett"></text>`);
            const z = zeile(el);
            wahl(el, ["Verein", "Staat"], (i) => {
              ["Präsident|Trainer|Mannschaft|", "Bundespräsident|Bundeskanzler|Ministerinnen|und Minister"][i].split("|").forEach((t, j) => { $(s, `#${"abcd"[j]}`).textContent = t; });
              setze($(s, "#v"), { opacity: i ? 0 : 1 }); setze($(s, "#r"), { opacity: i ? 1 : 0 });
              z.innerHTML = i ? "Der Bundespräsident holt den Kanzler. Die tägliche Arbeit macht <b>die Regierung</b>." : "Der Präsident holt den Trainer. Das Training macht <b>der Trainer</b>.";
            });
          },
        },
        {
          h: "Den Kanzler sucht er selbst aus",
          t: ["Der Vereinspräsident braucht niemanden, der ihm einen Trainer vorschlägt. Genauso darf der Bundespräsident selbst entscheiden, wen er zum Kanzler macht. Das nennt man <b>ernennen</b>.",
            "Eine Bedingung gibt es: Die Person muss für den Nationalrat kandidieren dürfen, also zum Beispiel mindestens 18 sein. Eine Wahl gewonnen haben muss sie rechtlich nicht. In der Praxis schaut er trotzdem auf das Wahlergebnis. Warum, erfährst du in Teil 3."],
          g(el) {
            const X = [134, 190, 246, 302], n = [["stärkste", "Partei"], ["zweite", "Partei"], ["ohne", "Partei"], ["erst", "17"]];
            const s = bild(el, 340, 196, "Der Bundespräsident und vier Personen, aus denen er einen Kanzler wählen kann", `<path class="lt dick" d="M6 152H334"/>${mensch(42, 152, "fa", 1.6)}${T(42, 172, "Präsident", "klein mitte fett")}${n.map((t, i) => `<g class="p"><rect x="${X[i] - 27}" y="40" width="54" height="154" class="fgp" opacity="0"/><g class="m">${mensch(X[i], 152, "fd", 1.25)}</g>${T(X[i], 172, t[0], "klein mitte")}${T(X[i], 187, t[1], "klein mitte")}</g>`).join("")}<g id="h"></g>`);
            const z = zeile(el);
            const nimm = (i) => {
              $$(s, ".m").forEach((m, j) => { m.innerHTML = mensch(X[j], 152, i === j && i < 3 ? "fb" : "fd", 1.25); });
              $(s, "#h").innerHTML = i === 3 ? `<path class="la fett" d="M${X[3] - 15} 54l30 30m0 -30l-30 30"/>` : `<path class="fb rand" d="M${X[i] - 30} 54H${X[i] + 30}V78H${X[i] + 7}L${X[i]} 87L${X[i] - 7} 78H${X[i] - 30}Z"/>${T(X[i], 71, "Kanzler", "klein mitte fett aufb")}`;
              z.innerHTML = ["Darf er ernennen. So kommt es <b>häufig</b>, es ist aber keine Pflicht.", "Darf er ebenfalls ernennen. Rechtlich muss es <b>nicht die stärkste Partei</b> sein.", "Auch das ist erlaubt. Der Kanzler muss <b>keiner Partei</b> angehören.", "<b>Geht nicht.</b> Wer für den Nationalrat zu jung ist, darf auch nicht Kanzler werden."][i];
            };
            tippbar(s, ".p", nimm); nimm(0);
            zeile(el, "Tipp die vier Personen an. Alle sind erfunden.");
          },
        },
        {
          h: "Bei den Ministern sagt er Ja oder Nein",
          t: ["Steht der Trainer fest, stellt er die Mannschaft zusammen. Auch der Kanzler sucht seine Ministerinnen und Minister aus und <b>schlägt sie vor</b>. Ernannt werden sie erst vom Bundespräsidenten.",
            "Er darf einen Vorschlag ablehnen. Im Jahr 2000 tat das Thomas Klestil bei zwei Personen. Aber er kann niemanden nach seinem eigenen Geschmack einsetzen. Dann muss der Kanzler jemand anderen vorschlagen."],
          g(el) {
            let n = 0, v = 0, sitz = [];
            const s = bild(el, 340, 178, "Der Kanzler schlägt eine Person vor, drei Ministersessel stehen bereit", `<path class="lt dick" d="M6 142H334"/>${mensch(38, 142, "fb", 1.5)}${T(38, 162, "Kanzler", "klein mitte fett")}<g id="v"></g>${[0, 1, 2].map((i) => sessel(206 + i * 52, 142, 0.72)).join("")}<g id="m"></g>${T(258, 162, "drei Ministerien", "klein mitte fett")}`);
            const z = zeile(el), P = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            const mal = (t) => {
              const voll = n === 3;
              $(s, "#v").innerHTML = voll ? "" : `<path class="fp rand" d="M80 30H144V86H80Z"/>${mensch(112, 82, "fd", 0.95, P[v % 26])}<path class="lt fett" d="M66 104L84 88"/>${T(112, 20, "Vorschlag", "klein mitte")}`;
              $(s, "#m").innerHTML = sitz.map((b, i) => mensch(206 + i * 52, 142, "fb", 1, b)).join("");
              z.innerHTML = t;
            };
            const weiter = (ja) => {
              if (n === 3) { n = 0; sitz = []; return mal(`Neue Runde. Der Kanzler schlägt <b>${P[v % 26]}</b> vor.`); }
              const b = P[v % 26]; v++;
              if (ja) { sitz.push(b); n++; mal(n === 3 ? `<b>${b} ist ernannt.</b> Alle drei Plätze sind besetzt.` : `<b>${b} ist ernannt.</b> Der Kanzler schlägt schon ${P[v % 26]} vor.`); }
              else mal(`<b>${b} ist abgelehnt.</b> Aussuchen darf er trotzdem nicht: Der Kanzler schlägt ${P[v % 26]} vor.`);
            };
            mal("Du bist der Bundespräsident. Nimmst du <b>A</b>?");
            knopf(el, "Ja, ernennen", () => weiter(true)); knopf(el, "Nein, ablehnen", () => weiter(false));
            zeile(el, "Vereinfacht, es gibt deutlich mehr als drei Ministerien.");
          },
        },
        {
          h: "Die ganze Regierung darf er entlassen",
          t: ["Ein Vereinspräsident kann den Trainer auch wieder heimschicken. Der Bundespräsident darf das ebenfalls: Er kann den Kanzler oder gleich die ganze Regierung entlassen. Auch dafür braucht er keinen Vorschlag.",
            "Nur bei einem einzelnen Minister geht das nicht. Den kann er erst entlassen, wenn der Kanzler es vorschlägt. Über einzelne Spieler bestimmt eben der Trainer mit."],
          g(el) {
            const X = [146, 214, 262, 310];
            const s = bild(el, 340, 176, "Bundespräsident, Kanzler und drei Minister, einige müssen gehen", `<path class="lt dick" d="M6 134H334"/>${mensch(42, 134, "fa", 1.6)}${T(42, 154, "Präsident", "klein mitte fett")}${X.map((x, i) => `<g class="l"><circle cx="${x}" cy="${i ? 110 : 98}" r="${i ? 22 : 33}" class="leer"/></g><g class="m">${mensch(x, 134, "fb", i ? 1.05 : 1.45)}</g>`).join("")}${T(146, 154, "Kanzler", "klein mitte fett")}${T(262, 154, "Ministerinnen", "klein mitte fett")}${T(262, 170, "und Minister", "klein mitte fett")}<g id="b"></g>`);
            const z = zeile(el);
            wahl(el, ["Kanzler", "Minister", "Alle"], (i) => {
              const weg = [[0], [3], [0, 1, 2, 3]][i];
              $$(s, ".m").forEach((m, j) => setze(m, { opacity: weg.includes(j) ? 0 : 1 })); $$(s, ".l").forEach((m, j) => setze(m, { opacity: weg.includes(j) ? 1 : 0 }));
              $(s, "#b").innerHTML = i === 1 ? `<path class="fp rand" d="M160 8H256V34H180L164 50V34H160Z"/>${T(208, 26, "Vorschlag", "klein mitte fett")}` : "";
              z.innerHTML = ["Den Kanzler darf er <b>von sich aus</b> entlassen.", "Ein einzelner Minister: nur, wenn <b>der Kanzler es vorschlägt</b>.", "Die ganze Regierung auf einmal: auch das <b>von sich aus</b>."][i];
            });
            zeile(el, "Ein leerer Kreis heißt: Diese Person ist entlassen.");
          },
        },
        {
          h: "Fast alles andere beginnt mit einem Vorschlag",
          t: ["Das waren die zwei großen Entscheidungen, die er allein treffen darf: einen Kanzler ernennen und eine Regierung entlassen. Die Verfassung, das oberste Gesetz im Staat, nennt solche Ausnahmen ausdrücklich.",
            "Sonst gilt: Zuerst muss die Regierung oder ein Ministerium etwas <b>vorschlagen</b>. Dann sagt er Ja oder Nein. Leg die fünf Karten auf die richtige Seite."],
          g(el) {
            const a = [["Kanzler ernennen", 0, "Dafür braucht er keinen Vorschlag."], ["Verurteilte begnadigen", 1, "Der Vorschlag kommt aus dem Justizministerium."], ["Nationalrat auflösen", 1, "Das geht nur, wenn die Regierung es vorschlägt. Danach wird neu gewählt."], ["Regierung entlassen", 0, "Auch das darf er von sich aus."], ["Minister ernennen", 1, "Den Vorschlag macht der Kanzler."]];
            let i = 0; const n = [0, 0];
            const korb = (x, k, t) => `<g class="korb"><rect x="${x}" y="92" width="152" height="92" class="fgp" opacity="0"/><g class="st"></g><path class="f${k} rand" d="M${x} 136L${x + 8} 180H${x + 144}L${x + 152} 136H${x + 138}L${x + 134} 152H${x + 18}L${x + 14} 136Z"/>${T(x + 76, 172, t, `mitte fett auf${k}`)}</g>`;
            const s = bild(el, 340, 186, "Eine Karte und zwei Ablagen zum Sortieren", `<path class="fp rand" d="M44 10H296V70H44Z"/><text id="t" x="170" y="46" class="mittel mitte fett"></text>${korb(10, "a", "Allein")}${korb(178, "b", "Auf Vorschlag")}`);
            const z = zeile(el);
            const mal = () => {
              $(s, "#t").textContent = i < a.length ? a[i][0] : "Alles sortiert";
              $$(s, ".st").forEach((g, k) => { g.innerHTML = Array.from({ length: n[k] }, (_, j) => `<rect x="${(k ? 178 : 10) + 26}" y="${146 - j * 11}" width="100" height="11" class="fp rand"/>`).join(""); });
            };
            tippbar(s, ".korb", (k) => {
              if (i >= a.length) { i = 0; n.fill(0); z.innerHTML = "Darf er das allein? Tipp auf eine Ablage."; return mal(); }
              const [, r, w] = a[i]; if (k !== r) { z.innerHTML = `<b>Andere Seite.</b> ${w}`; return; }
              n[k]++; i++; mal(); z.innerHTML = `<b>Richtig.</b> ${w}${i < a.length ? "" : " Tipp für eine neue Runde."}`;
            });
            z.innerHTML = "Darf er das allein? Tipp auf eine Ablage."; mal();
          },
        },
      ],
      merk: "Allein entscheidet der Bundespräsident vor allem zwei Dinge: wen er zum Kanzler ernennt und ob er eine Regierung entlässt. Fast alles andere müssen ihm andere vorschlagen.",
      frage: { f: "Der Bundespräsident will eine Ministerin austauschen. Der Kanzler will sie behalten. Was darf er von sich aus?", a: ["Die Ministerin entlassen und selbst Ersatz aussuchen", "Gar nichts, denn er darf niemanden entlassen", "Nur den Kanzler oder alle zusammen entlassen"], r: 2, w: "Eine einzelne Ministerin kann er nur auf Vorschlag des Kanzlers entlassen. Ohne Vorschlag geht nur der Kanzler oder gleich die ganze Regierung." },
    },
    {
      titel: "Warum greift er fast nie ein?",
      schritte: [
        {
          h: "Der Nationalrat kann jede Regierung stürzen",
          t: ["Der Bundespräsident holt den Kanzler und darf ihn entlassen, wie ein Vereinspräsident den Trainer. Das war Teil 2. Stell dir jetzt vor: Auch die Vereinsmitglieder dürfen den Trainer hinauswerfen, jederzeit.",
            "Im Staat sind das die 183 Abgeordneten im Nationalrat. Stimmt dort eine Mehrheit gegen die Regierung, heißt das <b>Misstrauensvotum</b>. Dann <b>muss</b> der Bundespräsident sie entlassen, ob er will oder nicht. So war es im Mai 2019."],
          g(el) {
            const s = bild(el, 340, 168, "183 Sitze im Halbkreis, in der Mitte der Kanzler", `${saal(() => "fb")}<g id="m"></g>${T(76, 162, "dagegen", "klein mitte fett")}${T(264, 162, "dafür", "klein mitte fett")}`);
            const z = zeile(el), sitze = $$(s, ".sitz");
            regler(el, { name: "Stimmen dagegen", min: 0, max: 183, wert: 60, text: (w) => `${w} von 183` }, (w) => {
              sitze.forEach((c, i) => setze(c, { class: `${i < w ? "fl" : "fb"} rand voll sitz` }));
              $(s, "#m").innerHTML = mitte(w > 91);
              z.innerHTML = w > 91 ? "Die Mehrheit ist dagegen: <b>Die Regierung muss gehen.</b>" : "Keine Mehrheit dagegen: Die Regierung <b>bleibt</b>.";
            });
            zeile(el, "Die Stimmen gegen die Regierung wachsen von links. Vereinfacht: Hier sind alle da und stimmen ab.");
          },
        },
        {
          h: "Also zählt, wer eine Mehrheit findet",
          t: ["Ein Kanzler, den die Mehrheit nicht will, wäre gleich wieder weg. Darum schaut der Bundespräsident vorher: Wer findet im Nationalrat genug Unterstützung? Meist braucht es dafür mehrere Parteien zusammen.",
            "In der Verfassung steht diese Rücksicht nicht, sie ist ein <b>Brauch</b>. Laut Präsidentschaftskanzlei haben sich bisher aber alle Bundespräsidenten daran gehalten. Bau selbst eine Mehrheit."],
          g(el) {
            const g = [58, 52, 41, 32], an = [false, false, false, false], start = [0, 58, 110, 151], wo = (i) => g.findIndex((n, k) => i < start[k] + n);
            const mw = g.map((n, k) => SITZE.slice(start[k], start[k] + n).reduce((a, q) => a + q[2], 0) / n);
            const s = bild(el, 340, 168, "Nationalrat mit vier Parteien zum Antippen", `<g transform="translate(0 18)">${g.map((n, k) => `<g class="p" aria-label="Partei ${k + 1}"><g class="duenn">${SITZE.slice(start[k], start[k] + n).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" class="fgp" opacity="0"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" class="fd rand voll sitz"/>`).join("")}</g>${T((170 - 147 * Math.cos(mw[k])).toFixed(1), (142 - 144 * Math.sin(mw[k])).toFixed(1), n, "mitte fett")}</g>`).join("")}<g id="m"></g></g>`);
            const z = zeile(el);
            const mal = () => {
              const sum = g.reduce((a, n, k) => a + (an[k] ? n : 0), 0);
              $$(s, ".sitz").forEach((c, i) => setze(c, { class: `${an[wo(i)] ? "fb" : "fd"} rand voll sitz` }));
              $(s, "#m").innerHTML = mitte(sum < 92);
              z.innerHTML = sum === 0 ? "Noch steht niemand hinter dem Kanzler. Tipp die Parteien an." : sum < 92 ? `${sum} Sitze stehen hinter ihm. Es fehlen noch <b>${92 - sum}</b>.` : `${sum} Sitze, das ist <b>mehr als die Hälfte</b>. Der Kanzler hält sich.`;
            };
            tippbar(s, ".p", (k) => { an[k] = !an[k]; mal(); }); an[0] = true; mal();
            zeile(el, "Erfundene Sitzverteilung. Sicher ist man ab 92 von 183 Sitzen.");
          },
        },
        {
          h: "Entlassen bringt ihm meist wenig",
          t: ["Warum entlässt er dann nicht einfach eine Regierung, die ihm nicht gefällt? Weil danach wieder eine neue kommen muss. Und über die urteilt derselbe Nationalrat wie vorher.",
            "Steht dort eine Mehrheit hinter der alten Regierung, kann sie die neue gleich wieder stürzen. Laut einem Medienbericht vom Mai 2016 hatte bis dahin noch kein Bundespräsident eine Regierung von sich aus abgesetzt."],
          g(el) {
            const W = ["Kanzler A hat im Nationalrat eine <b>Mehrheit</b>.", "Der Bundespräsident entlässt ihn. Der Platz ist leer, der <b>Nationalrat bleibt gleich</b>.", "Er ernennt B. Aber die Mehrheit wollte A und ist <b>gegen B</b>.", "Sie stimmt gegen ihn: <b>B muss gehen.</b> Alles beginnt von vorne."];
            const s = bild(el, 340, 168, "Nationalrat, in der Mitte wechselt der Kanzler", `${saal(() => "fb")}<g id="m"></g><text id="l" x="76" y="162" class="klein mitte fett"></text><text id="r" x="264" y="162" class="klein mitte fett"></text>`);
            const z = zeile(el), sitze = $$(s, ".sitz");
            regler(el, { name: "Ablauf", min: 0, max: 3, wert: 0, text: (i) => ["vorher", "entlassen", "neu ernannt", "gestürzt"][i] }, (i) => {
              sitze.forEach((c, j) => { const mehr = j < 105; setze(c, { class: `${i === 1 ? "fd" : (i === 0) === mehr ? "fb" : "fl"} rand voll sitz` }); });
              $(s, "#m").innerHTML = i === 1 ? `<path class="lt dick" d="M128 142H212"/><rect x="150" y="92" width="40" height="48" rx="8" class="leer"/>` : mitte(i === 3, i ? "B" : "A");
              $(s, "#l").textContent = ["105 für A", "105 Sitze", "105 gegen B", "105 gegen B"][i]; $(s, "#r").textContent = ["78 gegen A", "78 Sitze", "78 für B", "78 für B"][i];
              z.innerHTML = W[i];
            });
            zeile(el, "Erfundener Fall. Der Nationalrat kann so abstimmen, er muss nicht.");
          },
        },
        {
          h: "Ein Gesetz stoppt er nicht, weil es ihm missfällt",
          t: ["Auch jedes neue Bundesgesetz braucht seine Unterschrift. Er bestätigt damit aber nur, dass es <b>nach den Regeln der Verfassung</b> entstanden ist. Ob er es gut findet, spielt keine Rolle.",
            "Danach unterschreibt noch der Kanzler. Diese zweite Unterschrift heißt <b>Gegenzeichnung</b>. Dass ein Bundespräsident eine Unterschrift verweigert, ist selten. 2008 und 2020 kam es vor, beide Male wegen rechtlicher Fehler."],
          g(el) {
            const s = bild(el, 340, 190, "Ein Gesetz mit zwei Unterschriften, daneben der Bundespräsident", `${mensch(54, 156, "fa", 1.7)}<path class="lt dick" d="M10 156H98"/>${T(54, 176, "Präsident", "klein mitte fett")}<g id="b"></g><path class="fp rand" d="M128 8H326V182H128Z"/>${T(227, 36, "Gesetz", "mittel mitte fett")}<path class="ld dick" d="M146 50H308M146 62H308M146 74H260"/><path class="lt" d="M146 116H308M146 160H308"/><path id="u1" class="la fett" d="M154 110C160 84 170 88 166 104S180 96 184 102S196 110 218 96"/>${T(146, 131, "Bundespräsident", "klein")}<path id="u2" class="lb fett" d="M154 155C158 134 168 138 166 148S180 140 188 146S198 152 214 142"/>${T(146, 175, "Bundeskanzler", "klein")}`);
            const z = zeile(el);
            wahl(el, ["Gefällt", "Missfällt", "Fehler"], (i) => {
              $(s, "#b").innerHTML = `<path class="fp rand" d="M14 14H94V58H62L54 70L46 58H14Z"/>${[`<path class="lt fett" d="M40 37L50 47L70 25"/>`, `<path class="lt fett" d="M38 46Q54 28 70 46"/><circle cx="44" cy="27" r="3.500" class="fl"/><circle cx="64" cy="27" r="3.500" class="fl"/>`, T(54, 45, "§?", "gross mitte")][i]}`;
              ["#u1", "#u2"].forEach((u) => setze($(s, u), { opacity: i === 2 ? 0 : 1 }));
              z.innerHTML = ["Ihm gefällt das Gesetz. Er <b>unterschreibt</b>, dann der Kanzler.", "Ihm gefällt das Gesetz nicht. Er <b>unterschreibt trotzdem</b>, denn es ist richtig entstanden.", "Bei der Entstehung wurden Regeln verletzt. Dann kann er die Unterschrift <b>verweigern</b>."][i];
            });
          },
        },
        {
          h: "Auch beim Heer kommandiert er nicht selbst",
          t: ["Der Bundespräsident hat den <b>Oberbefehl</b> über das Bundesheer. Das klingt, als würde er Soldaten losschicken. Die laufenden Befehle gibt aber der Verteidigungsminister oder die Verteidigungsministerin.",
            "Das ist wie im Verein: Der Präsident steht ganz oben, ruft aber nicht aufs Spielfeld hinein. So passt alles zusammen. Die Arbeit macht die Regierung, und die hängt vom Nationalrat ab. Große Eingriffe von oben bleiben die Ausnahme."],
          g(el) {
            const soldat = (x, y) => `<g transform="translate(${x} ${y})"><path class="fc rand" d="M-13 0V-14Q-13 -25 0 -25T13 -14V0Z"/><circle cy="-34" r="9" class="fp rand"/><path class="fl" d="M-13 -36C-13 -52 13 -52 13 -36Z"/></g>`;
            const s = bild(el, 340, 184, "Präsident, Verteidigungsministerin und Soldaten", `<g class="zu"></g><path class="fd rand" d="M4 92H92V160H4Z"/><path class="lt dick" d="M4 160H336"/><g class="p"><rect x="4" y="10" width="92" height="172" class="fgp" opacity="0"/>${mensch(48, 92, "fa", 1.5)}${T(48, 178, "Präsident", "klein mitte fett")}</g><g class="p"><rect x="104" y="60" width="88" height="122" class="fgp" opacity="0"/>${mensch(146, 160, "fb", 1.5)}${T(146, 178, "Ministerium", "klein mitte fett")}</g><g id="s"></g><g id="b"></g>${T(272, 178, "Bundesheer", "klein mitte fett")}`);
            const z = zeile(el);
            const nimm = (i) => {
              $(s, "#s").innerHTML = [224, 256, 288].map((x) => soldat(x + (i ? 34 : 0), 160)).join("") + (i ? pfeil(198, 142, 232, 142, "lt fett", 11) : "");
              $(s, "#b").innerHTML = i ? `<path class="fp rand" d="M112 34H202V62H158L148 76V62H112Z"/>${T(157, 53, "Vorwärts!", "mitte fett")}` : `<path class="fp rand" d="M104 12H208V44H104L88 34L104 28Z"/>${T(156, 33, "Oberbefehl", "mitte fett")}`;
              z.innerHTML = i ? "Den Befehl gibt das <b>Ministerium</b>, und die Soldaten rücken vor." : "Der Präsident steht <b>ganz oben</b>. Die Soldaten warten trotzdem auf das Ministerium.";
            };
            tippbar(s, ".p", nimm); nimm(0);
            zeile(el, "Tipp auf den Präsidenten oder die Person vom Ministerium. Vereinfacht: In einzelnen Fällen gibt das Gesetz auch ihm Rechte über das Heer.");
          },
        },
      ],
      paare: [["Misstrauensvotum", "Der Nationalrat stürzt die Regierung"], ["Stichwahl", "Zweite Runde mit nur zwei Personen"], ["Gegenzeichnung", "Der Kanzler unterschreibt als Zweiter"], ["Oberbefehl", "Oben stehen, ohne täglich zu kommandieren"]],
      merk: "Eine Regierung hält sich nur, wenn im Nationalrat keine Mehrheit gegen sie stimmt. Darum richtet sich der Bundespräsident nach diesen Mehrheiten und greift selten selbst ein.",
      frage: { f: "Der Bundespräsident ernennt eine Kanzlerin, obwohl die Mehrheit im Nationalrat gegen sie ist. Was gilt?", a: ["Der Nationalrat kann sie gleich wieder stürzen", "Die Ernennung ist verboten und damit ungültig", "Sie bleibt sicher im Amt, bis neu gewählt wird"], r: 0, w: "Ernennen darf er sie. Aber ohne Mehrheit droht ihr sofort ein Misstrauensvotum, und dann muss er sie entlassen." },
    },
  ],
  quellen: [
    ["Präsidentschaftskanzlei: Aufgaben und Rechte", "https://www.bundespraesident.at/aktuelles/detail/aufgaben-und-rechte"],
    ["Parlament: Welche Stellung hat der Bundespräsident in der Republik?", "https://www.parlament.gv.at/fachinfos/rlw/Welche-Stellung-hat-die-bzw.-der-Bundespraesidentin-in-der-Republik"],
    ["Parlament: Stellung und Aufgaben des Bundespräsidenten", "https://www.parlament.gv.at/verstehen/politisches-system/bundespraesident"],
    ["oesterreich.gv.at: Bundespräsident", "https://www.oesterreich.gv.at/de/themen/transparenz_und_partizipation_in_der_demokratie/demokratie-und-wahlen/demokratie/4/Seite.2230007"],
    ["RIS: Bundes-Verfassungsgesetz, Artikel 60 (Wahl und Amtszeit)", "https://www.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40235171/NOR40235171.html"],
    ["RIS: Bundes-Verfassungsgesetz, Artikel 29, 47, 67, 70, 74 und 80", "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10000138"],
    ["vienna.at, 2016: Wie viel Macht der Bundespräsident wirklich hat", "https://www.vienna.at/zwischen-theorie-und-praxis-wie-viel-macht-der-bundespraesident-wirklich-hat/4719702"],
    ["ORF, 2019: Nationalrat setzt Regierung ab", "https://orf.at/live/5074-Kabinett-Kurz-von-Nationalrat-abgesetzt/"],
    ["ORF, 2023: Zweite Angelobung Van der Bellens", "https://orf.at/stories/3302327/"],
  ],
};
