import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, grenze, ruhig, T } from "../grafik.js";

export const karte = {
  id: "gesetz", kat: "politik", titel: "Wie entsteht ein Gesetz in Österreich?", kurz: "Gesetzgebung",
  deckel: `<path class="fa rand" d="M16 72L100 22L184 72Z"/><rect x="26" y="72" width="148" height="14" class="fb rand"/>${[0, 1, 2, 3].map((i) => `<rect x="${36 + i * 37}" y="86" width="17" height="66" class="fp rand"/>`).join("")}<rect x="26" y="152" width="148" height="12" class="fb rand"/><rect x="14" y="164" width="172" height="14" class="fa rand"/><circle cx="100" cy="53" r="9" class="fc rand"/>`,
};

/* ---- Bausteine: Nationalrat ist immer a, Bundesrat immer b, der Vorschlag ist immer das Blatt mit § ---- */
const mensch = (x, y, k = "fd", g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${k} rand" d="M-12 17Q-12 1 0 1T12 17Z"/><circle cy="-7" r="8" class="fp rand"/></g>`;
const blatt = (id, g = 1) => `<g id="${id}"><g transform="scale(${g})"><rect x="-14" y="-19" width="28" height="38" rx="2" class="fp rand"/>${T(0, 6, "§", "mittel mitte fett")}</g></g>`;
const parlament = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="fa rand" d="M-44 -58L0 -86L44 -58Z"/><circle cy="-68" r="4.500" class="fc rand voll"/><rect x="-38" y="-58" width="76" height="48" class="fp rand"/>${[0, 1, 2, 3].map((i) => `<rect x="${-31 + i * 18}" y="-53" width="8" height="38" class="fa rand"/>`).join("")}<rect x="-44" y="-10" width="88" height="10" class="fa rand"/></g>`;
const radl = (x, y, k, w = 0, g = 1) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})"><circle cx="-19" r="13" class="fp rand"/><circle cx="19" r="13" class="fp rand"/><path class="${k} dick" d="M-19 0L-9 -19H12L1 0H-19M-9 -19L1 0M19 0L10 -25H17"/><path class="lt fett" d="M-15 -23H-4"/></g>`;
const tausend = (w) => (w ? `${w}.000` : "0");
const haken = (x, y) => `<path class="lp dick" d="M${x - 5} ${y}l4 4l7 -8"/>`;
const ort = (s, id, x, y, mehr = "") => setze($(s, id), { transform: `translate(${x} ${y}) ${mehr}` });
// 183 Sitze im Halbkreis, von links nach rechts
const SITZE = (() => { const p = []; [[52, 20], [70, 27], [88, 34], [106, 41], [124, 61]].forEach(([r, n]) => { for (let i = 0; i < n; i++) { const w = Math.PI - (Math.PI * i) / (n - 1); p.push([170 + r * 1.22 * Math.cos(w), 142 - r * Math.sin(w), w]); } }); return p.sort((a, b) => b[2] - a[2]); })();
const sitze = `<g class="voll">${SITZE.map(([x, y]) => `<circle class="fd" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4"/>`).join("")}</g>`;
// Nationalrat links, Tor des Bundesrats in der Mitte, Ziel rechts
const weg = `<path class="ld fett" d="M4 160H336"/><path id="u" class="ld dick punktiert" d="M52 84C96 -14 238 -14 292 120"/>${parlament(52, 160)}
  <g id="g">${[0, 1, 2, 3, 4].map((i) => `<path class="lt dick" d="M${156 + i * 9} 96V158"/>`).join("")}<path class="lt dick" d="M152 112H196M152 134H196"/></g><rect x="140" y="92" width="12" height="68" class="fb rand"/><rect x="196" y="92" width="12" height="68" class="fb rand"/><rect x="132" y="76" width="84" height="18" rx="3" class="fb rand"/>
  <path class="fc rand" d="M250 142H334V150H250Z"/><path class="fd rand" d="M258 150H266V160H258ZM318 150H326V160H318Z"/>${T(52, 182, "Nationalrat", "klein mitte")}${T(174, 182, "Bundesrat", "klein mitte")}${T(292, 182, "weiter", "klein mitte")}`;
const tor = (s, auf) => setze($(s, "#g"), { transform: `translate(174 94) scale(1 ${1 - auf * 0.88}) translate(-174 -94)` });

export default {
  einstieg: "Ein Gesetz fängt als Zettel auf einem Tisch an. Wir verfolgen diesen Zettel: Wer legt ihn hin, wer stimmt ab, und wann musst du dich daran halten?",
  schaetz: { f: "Im Nationalrat sitzen 183 Abgeordnete. Wie viele Ja-Stimmen reichen für ein normales Gesetz im Extremfall?", min: 1, max: 183, schritt: 1, r: 31, e: "Stimmen", w: "Es muss nur ein Drittel da sein, also 61. Davon müssen mehr als die Hälfte Ja sagen, das sind 31. Meistens sind viel mehr da. Wie das Abstimmen geht, kommt in Teil 2." },
  teile: [
    {
      titel: "Wer darf ein Gesetz vorschlagen?",
      schritte: [
        {
          h: "Ein Gesetz ist eine Hausordnung",
          t: ["Stell dir ein großes Wohnhaus vor. Im Gang stehen Räder kreuz und quer, und niemand kommt mehr zur Tür. Also macht man eine Regel aus: Räder gehören an die Wand.",
            "So eine Regel nützt nur, wenn sie für alle im Haus gilt. Ein <b>Gesetz</b> ist dasselbe, nur für ein ganzes Land. Die Frage ist: Wer darf sich so eine Regel ausdenken?"],
          g(el) {
            const s = bild(el, 340, 184, "Hausgang mit Rädern, einer Tür und einem Bewohner", `<rect x="4" y="4" width="332" height="150" class="fd rand"/><rect x="4" y="154" width="332" height="26" class="fp rand"/><rect x="270" y="52" width="50" height="102" class="fa rand"/><circle cx="279" cy="106" r="4" class="fc rand voll"/><g id="i"></g>`);
            const z = zeile(el);
            wahl(el, ["Ohne Regel", "Mit Regel"], (i) => {
              $(s, "#i").innerHTML = i ? `${radl(56, 66, "la")}${radl(126, 66, "lb")}${radl(196, 66, "lc")}${[56, 126, 196].map((x) => `<path class="lt dick" d="M${x - 2} 22V47"/>`).join("")}<g transform="translate(246 70)">${blatt("re", 0.8)}</g>${mensch(244, 146, "fc", 1.5)}` : `${radl(122, 141, "la")}${radl(176, 128, "lb", -28)}${radl(232, 139, "lc", 14)}${mensch(44, 146, "fc", 1.5)}`;
              z.innerHTML = i ? "<b>Eine Regel für alle</b>, und der Weg zur Tür ist frei." : "Alle stellen ihr Rad irgendwohin. <b>Kein Weg zur Tür.</b>";
            });
          },
        },
        {
          h: "183 Gewählte stimmen für alle ab",
          t: ["In einem Haus kann man sich noch zusammensetzen. In einem Land mit neun Millionen Menschen geht das nicht. Darum wählen wir 183 Leute, die für uns über Regeln abstimmen. Sie heißen <b>Abgeordnete</b>, alle zusammen sind der <b>Nationalrat</b>.",
            "Abstimmen können sie aber erst, wenn ein fertiger Text vor ihnen liegt. Jemand muss also einen Zettel auf den Tisch legen."],
          g(el) {
            const s = bild(el, 340, 190, "Sitze im Nationalrat, in der Mitte ein leerer Tisch", `${sitze}<rect x="132" y="138" width="76" height="9" class="fc rand"/><path class="lt dick" d="M142 147V168M198 147V168"/><rect x="157" y="100" width="26" height="34" class="leer"/>${T(170, 186, "leerer Tisch", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Gewählt", min: 0, max: 183, wert: 70, text: (w) => `${w} von 183` }, (w) => { $$(s, "circle").forEach((c, i) => setze(c, { class: i < w ? "fa" : "fd" })); z.innerHTML = w < 183 ? `Noch <b>${183 - w}</b> ${w === 182 ? "Platz ist" : "Plätze sind"} frei. Nach der Wahl sitzt überall jemand.` : "Alle da. Jetzt <b>fehlt nur noch ein Vorschlag</b>."; });
            zeile(el, "Es geht hier um Gesetze für ganz Österreich. Die Bundesländer machen auch eigene.");
          },
        },
        {
          h: "Oft kommt der Zettel von der Regierung",
          t: ["Die <b>Regierung</b>, das sind der Kanzler oder die Kanzlerin und die Minister. Ein Ministerium schreibt den Text. Danach können alle ab 14 Jahren online ihre Meinung dazu abgeben.",
            "Dann setzt sich die Regierung zusammen. Hier gilt eine strenge Regel: Alle müssen zustimmen. Erst dann geht der Vorschlag weiter an den Nationalrat. Ein einzelner Minister kann ihn also nicht allein einbringen."],
          g(el) {
            const X = [34, 76, 118, 160, 202], ja = [1, 1, 0, 1, 0];
            const s = bild(el, 340, 190, "Fünf Regierungsmitglieder am Tisch, rechts der Nationalrat", `${X.map((x) => `<g class="m"><rect x="${x - 21}" y="18" width="42" height="92" fill="none" pointer-events="all"/><circle cx="${x}" cy="34" r="13" class="rand"/><g class="h">${haken(x, 34)}</g>${mensch(x, 86, "fc", 1.35)}</g>`).join("")}<ellipse cx="118" cy="130" rx="112" ry="26" class="fd rand"/>${parlament(290, 168, 0.95)}${T(290, 186, "Nationalrat", "klein mitte")}${T(118, 176, "Regierung", "klein mitte")}${blatt("b", 0.95)}`);
            const z = zeile(el);
            const mal = () => { const n = ja.reduce((a, b) => a + b, 0); $$(s, ".m").forEach((g, i) => { setze(g.children[1], { class: `${ja[i] ? "fb" : "fp"} rand` }); setze($(g, ".h"), { opacity: ja[i] }); }); ort(s, "#b", n === 5 ? 290 : 118, n === 5 ? 60 : 126); z.innerHTML = n === 5 ? "Alle sagen Ja. Der Vorschlag ist <b>beim Nationalrat</b>." : `${5 - n === 1 ? "Ein Ja fehlt" : `${5 - n} Ja fehlen`} noch, der Zettel <b>bleibt liegen</b>. Tipp die Leute an.`; };
            tippbar(s, ".m", (i) => { ja[i] = 1 - ja[i]; mal(); }); mal();
            zeile(el, "In echt sitzen mehr Leute am Regierungstisch.");
          },
        },
        {
          h: "Fünf Abgeordnete können es auch",
          t: ["Abgeordnete stimmen nicht nur ab, sie dürfen auch selbst etwas vorschlagen. Dafür braucht es mindestens fünf, die den Zettel gemeinsam unterstützen. So können auch Parteien Vorschläge machen, die nicht in der Regierung sitzen.",
            "Es gibt noch mehr Wege. Auch der <b>Bundesrat</b> darf etwas vorschlagen, das ist die Vertretung der neun Bundesländer. Was er sonst macht, kommt in Teil 2."],
          g(el) {
            const s = bild(el, 340, 168, "Abgeordnete unterstützen gemeinsam einen Zettel", `<g id="l"></g><rect x="252" y="106" width="80" height="9" class="fc rand"/><path class="lt dick" d="M262 115V144M322 115V144"/>${T(292, 162, "Tisch", "klein mitte")}${T(118, 162, "Abgeordnete", "klein mitte")}${blatt("b", 1.25)}`);
            const z = zeile(el);
            regler(el, { name: "Unterstützen", min: 1, max: 8, wert: 3, text: (w) => w }, (w) => { $(s, "#l").innerHTML = Array.from({ length: 8 }, (_, i) => mensch(32 + (i % 4) * 46, i < 4 ? 120 : 74, i < w ? "fa" : "fp", 1.2)).reverse().join(""); ort(s, "#b", w < 5 ? 220 : 292, w < 5 ? 62 : 81); z.innerHTML = w < 5 ? `${w === 1 ? "Eine Person ist" : `${w} sind`} zu wenig. Es ${5 - w === 1 ? "fehlt" : "fehlen"} noch <b>${5 - w}</b>.` : "Fünf oder mehr: Der Zettel <b>liegt auf dem Tisch</b>."; });
          },
        },
        {
          h: "Mit 100.000 Unterschriften redet das Volk mit",
          t: ["Auch wer kein Amt hat, kann etwas anstoßen: mit einem <b>Volksbegehren</b>. Dafür sammelt man Unterschriften von Wahlberechtigten. Sind es mindestens 100.000, muss sich der Nationalrat mit dem Anliegen befassen.",
            "Befassen heißt: darüber beraten. Ein Gesetz daraus machen muss er nicht. Denn wer auch immer den Zettel hinlegt, entschieden wird erst bei der Abstimmung. Die kommt in Teil 2."],
          g(el) {
            const s = bild(el, 340, 190, "Ein Stapel Unterschriften wächst, rechts der Nationalrat", `<path class="ld fett" d="M4 168H336"/><g id="st"></g><path class="la dick punktiert" d="M14 88H196"/>${T(196, 80, "100.000", "ende fett")}${parlament(284, 168, 1.1)}<rect id="t" x="272" y="110" width="24" height="47" class="fl"/>${blatt("b", 0.85)}${T(70, 186, "Unterschriften", "klein mitte")}${T(284, 186, "Nationalrat", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Unterschriften", min: 0, max: 150, schritt: 5, wert: 60, text: (w) => tausend(w) }, (w) => {
              const da = w >= 100; $(s, "#st").innerHTML = Array.from({ length: w / 5 }, (_, i) => `<rect x="${34 + (i % 3) * 3}" y="${164 - i * 4}" width="72" height="4" class="fp rand"/>`).join("");
              setze($(s, "#t"), { opacity: da ? 1 : 0 }); ort(s, "#b", da ? 284 : 150, da ? 140 : 145);
              z.innerHTML = da ? "Die Tür ist offen: Der Nationalrat <b>muss darüber beraten</b>. Beschließen muss er es nicht." : `Es fehlen noch <b>${tausend(100 - w)}</b>. Der Nationalrat muss sich nicht damit befassen.`;
            });
          },
        },
      ],
      merk: "Vorschlagen dürfen vor allem die Regierung, wenn sie sich einig ist, und mindestens fünf Abgeordnete. Ein Volksbegehren mit 100.000 Unterschriften muss der Nationalrat beraten.",
      frage: { f: "Deine Nachbarin hat eine Idee für ein Gesetz. Wie kommt sie damit sicher auf den Tisch des Nationalrats?", a: ["Sie überzeugt fünf Abgeordnete davon", "Sie überzeugt einen einzelnen Minister", "Sie schickt den fertigen Text selbst hin"], r: 0, w: "Fünf Abgeordnete dürfen gemeinsam einen Vorschlag einbringen. Ein Minister braucht dafür die ganze Regierung, und ein Brief allein ist noch kein Vorschlag, über den abgestimmt wird." },
    },
    {
      titel: "Wer stimmt darüber ab?",
      schritte: [
        {
          h: "Zuerst liest eine kleine Gruppe genau",
          t: ["In Teil 1 ist der Vorschlag auf dem Tisch des Nationalrats gelandet. Abgestimmt wird noch nicht. Mit 183 Leuten jeden Satz zu besprechen, wäre mühsam.",
            "Darum schaut sich eine kleinere Gruppe von Abgeordneten den Text zuerst an, der <b>Ausschuss</b>. Dort sitzen Leute aus mehreren Parteien, größere Parteien haben mehr Plätze. Sie beraten und schlagen Änderungen vor. Erst dann kommt der Text zu allen."],
          g(el) {
            const W = [["Für wen?", "für alle Räder", "nicht für Kinderräder"], ["Wo?", "überall", "nur auf der Straße"], ["Ab wann?", "ab sofort", "ab nächstem Jahr"]], neu = [0, 0, 0];
            const s = bild(el, 340, 204, "Ein Gesetzestext mit drei Sätzen, daneben der Ausschuss", `${mensch(40, 56, "fa", 1.4)}${mensch(40, 112, "fa", 1.4)}${mensch(40, 168, "fa", 1.4)}<rect x="88" y="4" width="246" height="196" rx="3" class="fp rand"/>${T(211, 28, "§ Licht am Fahrrad", "mitte fett")}${W.map((w, i) => `<g class="a"><rect x="98" y="${42 + i * 51}" width="226" height="45" rx="5" class="rand"/>${T(108, 59 + i * 51, w[0], "klein")}<text class="n fett" x="108" y="${79 + i * 51}"></text></g>`).join("")}`);
            const z = zeile(el);
            const mal = (i) => { $$(s, ".a").forEach((g, j) => { setze(g.children[0], { class: `${neu[j] ? "fc" : "fd"} rand` }); setze(g.children[1], { class: `klein ${neu[j] ? "aufc" : ""}` }); setze(g.children[2], { class: `n fett ${neu[j] ? "aufc" : ""}` }); g.children[2].textContent = W[j][1 + neu[j]]; }); z.innerHTML = i === undefined ? "Tipp einen Satz an. Der Ausschuss kann <b>Änderungen vorschlagen</b>." : neu[i] ? `Geändert: statt „${W[i][1]}“ heißt es jetzt <b>„${W[i][2]}“</b>.` : `Zurück zum ersten Text: <b>„${W[i][1]}“</b>.`; };
            tippbar(s, ".a", (i) => { neu[i] = 1 - neu[i]; mal(i); }); mal();
            zeile(el, "Der Vorschlag ist erfunden. Wir begleiten ihn bis zum Ende.");
          },
        },
        {
          h: "Mehr als die Hälfte muss Ja sagen",
          t: ["Jetzt stimmen alle Abgeordneten ab, die gerade im Saal sind. Es ist wie bei einer Versammlung im Wohnhaus: Gezählt wird, wer da ist. Sagt mehr als die Hälfte Ja, ist das Gesetz beschlossen.",
            "Damit nicht drei Leute für alle entscheiden, gibt es eine Untergrenze. Mindestens ein Drittel muss da sein, also 61 von 183."],
          g(el) {
            let da = 150, p = 40;
            const s = bild(el, 340, 184, "Sitze im Nationalrat mit Ja und Nein", `${sitze}<text id="t" x="170" y="140" class="gross mitte"></text>${[["fa", "Ja"], ["fc", "Nein"], ["fd", "nicht da"]].map(([k, n], i) => `<circle cx="${62 + i * 82}" cy="172" r="6" class="${k} voll"/>${T(73 + i * 82, 176, n, "klein")}`).join("")}`);
            const z = zeile(el);
            const mal = () => {
              const j = Math.round((da * p) / 100), ok = da >= 61, mehr = j * 2 > da;
              $$(s, "g.voll circle").forEach((c, i) => setze(c, { class: i < j ? "fa" : i < da ? "fc" : "fd" })); $(s, "#t").textContent = `${j} : ${da - j}`;
              z.innerHTML = !ok ? "Zu wenige da, <b>61 müssen es mindestens sein</b>. Das Ergebnis zählt nicht." : mehr ? `<b>Beschlossen.</b> ${j} sind mehr als die Hälfte von ${da}.` : `<b>Abgelehnt.</b> Nötig wären ${Math.floor(da / 2) + 1} Ja-Stimmen.`;
            };
            regler(el, { name: "Ja sagen", min: 0, max: 100, wert: p, text: (w) => `${w} %` }, (w) => { p = w; mal(); });
            regler(el, { name: "Im Saal sind", min: 0, max: 183, wert: da, text: (w) => w }, (w) => { da = w; mal(); });
          },
        },
        {
          h: "Danach kommen die neun Länder dran",
          t: ["Stell dir vor, das Wohnhaus hat neun Stiegen, und jede hat eigene Sorgen. Darum darf jede ein paar Leute schicken, die neue Regeln noch einmal anschauen.",
            "Österreich hat neun Bundesländer, und genau so eine Runde gibt es: den <b>Bundesrat</b>. Seine Mitglieder werden nicht direkt von uns gewählt, sondern von den Ländern geschickt. Er schaut sich an, was der Nationalrat beschlossen hat."],
          g(el) {
            const L = [["V", "Vorarlberg"], ["T", "Tirol"], ["S", "Salzburg"], ["OÖ", "Oberösterreich"], ["K", "Kärnten"], ["St", "Steiermark"], ["NÖ", "Niederösterreich"], ["W", "Wien"], ["B", "Burgenland"]], da = [1, 0, 0, 0, 1, 0, 0, 0, 0], X = (i) => 26 + i * 36;
            const s = bild(el, 340, 196, "Neun Häuser schicken Leute in den Bundesrat", `<path class="fb rand" d="M30 62H310V74H30Z"/>${T(170, 15, "Bundesrat", "klein mitte")}<g id="r"></g><path class="lt dick" d="M44 74V88M296 74V88"/>${L.map(([k], i) => `<g class="l"><rect x="${X(i) - 18}" y="100" width="36" height="96" fill="none" pointer-events="all"/><path class="d rand" d="M${X(i) - 16} 130L${X(i)} 112L${X(i) + 16} 130V172H${X(i) - 16}Z"/><rect x="${X(i) - 6}" y="148" width="12" height="24" class="fl"/>${T(X(i), 190, k, "klein mitte fett")}</g>`).join("")}`);
            const z = zeile(el);
            const mal = (i) => { const n = da.reduce((a, b) => a + b, 0); $$(s, ".l").forEach((g, j) => setze(g.children[1], { class: `d rand ${da[j] ? "fb" : "fd"}` })); $(s, "#r").innerHTML = L.map((_, j) => (da[j] ? mensch(50 + j * 30, 45, "fb", 0.95) : "")).join(""); z.innerHTML = n === 9 ? "Alle neun Länder sind da. <b>Der Bundesrat ist komplett.</b>" : i === undefined ? "Tipp die Länder an, damit sie ihre Leute schicken." : `<b>${L[i][1]}</b> ${da[i] ? "ist jetzt vertreten" : "ist wieder weg"}. ${n} von 9 Ländern sind da.`; };
            tippbar(s, ".l", (i) => { da[i] = 1 - da[i]; mal(i); }); mal();
            zeile(el, "Eine Figur steht für alle Leute eines Landes. Größere Länder schicken mehr.");
          },
        },
        {
          h: "Der Bundesrat kann Nein sagen",
          t: ["Umschreiben darf der Bundesrat das Gesetz nicht. Er hat nur drei Möglichkeiten. Ist er einverstanden, geht es gleich weiter. Rührt er sich nicht, geht es nach acht Wochen von selbst weiter.",
            "Oder er sagt Nein und schreibt dazu, warum. Das nennt man <b>Einspruch</b>. Dann wandert der Zettel zurück an den Nationalrat."],
          g(el) {
            let art = 0, t0 = 0, jetzt = 0;
            const s = bild(el, 340, 190, "Der Zettel wandert vom Nationalrat zum Tor des Bundesrats", `${weg}<g id="k">${Array.from({ length: 8 }, (_, i) => `<rect class="w rand" x="${111 + i * 16}" y="44" width="13" height="16"/>`).join("")}${T(174, 36, "8 Wochen", "klein mitte")}</g>${blatt("b")}`);
            setze($(s, "#u"), { opacity: 0 });
            const z = zeile(el), m = (q, a, b) => grenze((q - a) / (b - a), 0, 1);
            const zeig = (q) => {
              const w = art === 1 ? 2.4 : 0, auf = art < 2 ? m(q, w + 0.3, w + 0.8) : 0; tor(s, auf);
              if (art < 2) ort(s, "#b", 118 + m(q, w + 0.8, w + 2) * 174, 140 - m(q, w + 1.6, w + 2) * 18); else ort(s, "#b", 118 - m(q, 0.8, 1.7) * 66, 140 - m(q, 0.8, 1.7) * 20);
              $$(s, ".w").forEach((r, i) => setze(r, { class: `w rand ${q * 3.4 > i + 0.5 ? "fc" : "fp"}` }));
            };
            wahl(el, ["Ja", "Schweigt", "Nein"], (i) => { art = i; t0 = jetzt; setze($(s, "#k"), { opacity: i === 1 ? 1 : 0 }); zeig(ruhig() ? 9 : 0); z.innerHTML = ["Einverstanden: Das Tor geht auf, es geht <b>gleich weiter</b>.", "Acht Wochen ohne Antwort, dann geht es <b>von selbst weiter</b>.", "Einspruch: Der Zettel geht <b>zurück an den Nationalrat</b>."][i]; });
            zeile(el, "Bei manchen Beschlüssen, etwa beim Budget, redet der Bundesrat gar nicht mit.");
            lauf(el, (t) => { jetzt = t; if (!ruhig()) zeig(t - t0); });
          },
        },
        {
          h: "Meistens bremst er nur",
          t: ["Ist das Gesetz nach einem Einspruch tot? Nein. Der Nationalrat kann dasselbe Gesetz noch einmal beschließen. Dafür muss wenigstens die Hälfte der Abgeordneten da sein. Dann gilt das Nein des Bundesrats nicht mehr. Er hat also nur Zeit gewonnen.",
            "Anders ist es in wenigen Fällen, zum Beispiel wenn den Ländern Rechte weggenommen werden. Dann muss der Bundesrat zustimmen. Sonst ist Schluss."],
          g(el) {
            let art = 0, los = -1, jetzt = 0;
            const s = bild(el, 340, 190, "Der Nationalrat stimmt noch einmal ab, der Zettel fliegt über das Tor oder prallt ab", `${weg}<g id="n"><circle cx="174" cy="58" r="14" class="fb rand"/><path class="lt fett" d="M168 52L180 64M180 52L168 64"/></g>${blatt("b")}`);
            const z = zeile(el), m = (q, a, b) => grenze((q - a) / (b - a), 0, 1);
            const zeig = (q) => {
              if (q < 0) { ort(s, "#b", 52, 120); z.innerHTML = art ? "Das Gesetz nimmt den Ländern Rechte weg. Der Bundesrat hat <b>Nein</b> gesagt." : "Ein normales Gesetz. Der Bundesrat hat <b>Nein</b> gesagt, der Zettel ist zurück."; return; }
              if (!art) { const l = $(s, "#u"), k = m(q, 0.5, 2), p = l.getPointAtLength(l.getTotalLength() * k), h = m(q, 0, 0.5); ort(s, "#b", p.x, q < 0.5 ? 120 - 36 * h : p.y); } else { const h = m(q, 0, 0.8) - 0.35 * m(q, 0.8, 1.2); ort(s, "#b", 52 + 72 * h, 120 + 20 * m(q, 0, 0.8)); }
              z.innerHTML = q < (art ? 0.8 : 2) ? "Der Nationalrat stimmt noch einmal ab." : art ? "Das hilft hier nichts. <b>Ohne Ja des Bundesrats ist Schluss.</b>" : "Noch einmal beschlossen: Das Gesetz kommt <b>trotz Einspruch</b> durch.";
            };
            wahl(el, ["Normales Gesetz", "Länderrechte"], (i) => { art = i; los = -1; setze($(s, "#u"), { opacity: i ? 0 : 1 }); zeig(-1); });
            knopf(el, "Noch einmal abstimmen", () => { los = jetzt; zeig(ruhig() ? 9 : 0); });
            lauf(el, (t) => { jetzt = t; if (los >= 0 && !ruhig() && t - los < 3) zeig(t - los); });
          },
        },
      ],
      merk: "Der Nationalrat beschließt das Gesetz mit mehr als der Hälfte der Stimmen. Der Bundesrat vertritt die neun Länder und kann es meistens nur bremsen.",
      frage: { f: "Der ganze Bundesrat ist gegen das neue Fahrradlicht-Gesetz. Es nimmt den Ländern keine Rechte weg. Was kann nun passieren?", a: ["Der Bundesrat schreibt das Gesetz einfach um", "Das Gesetz ist endgültig gescheitert", "Der Nationalrat beschließt es noch einmal"], r: 2, w: "Auch wenn im Bundesrat alle dagegen sind, ist es nur ein Einspruch. Der bremst. Bleibt der Nationalrat bei seiner Meinung, kommt das Gesetz trotzdem." },
    },
    {
      titel: "Ab wann gilt es?",
      schritte: [
        {
          h: "Zwei Unterschriften fehlen noch",
          t: ["Der Nationalrat hat beschlossen, der Bundesrat hält nichts mehr auf. Trotzdem gilt das Gesetz noch nicht. Zuerst unterschreibt der <b>Bundespräsident</b>. Er bestätigt damit, dass alles nach den Regeln abgelaufen ist.",
            "Es geht also nicht darum, ob ihm das Gesetz gefällt. Danach unterschreibt als Zweites der Bundeskanzler. Erst mit beiden Unterschriften ist der Zettel bereit."],
          g(el) {
            let n = 0;
            const sag = ["Tipp auf das Feld für den <b>Bundespräsidenten</b>.", "Er bestätigt: <b>richtig zustande gekommen</b>. Jetzt das Feld für den Kanzler.", "Beide haben unterschrieben. <b>Aber es gilt noch immer nicht.</b> Warum, kommt im nächsten Schritt."];
            const s = bild(el, 340, 208, "Gesetz mit zwei Feldern für Unterschriften", `<path class="fp rand" d="M60 4H280V204H60Z"/>${T(170, 28, "§ Licht am Fahrrad", "mitte fett")}<path class="ld dick" d="M80 44H258M80 57H240"/>${[["Bundespräsident", "M118 106q6 -24 13 -5t13 -3q7 -15 12 0t13 -2q9 -12 14 2t22 -4"], ["Bundeskanzler", "M116 172q9 -26 15 -3q7 -18 14 0t15 -5q7 -9 11 5t27 -8"]].map(([t, d], i) => `<g class="f"><rect x="82" y="${76 + i * 65}" width="176" height="40" class="leer"/><path d="${d}" class="la dick u" pathLength="1"/>${T(170, 131 + i * 65, t, "klein mitte")}</g>`).join("")}`);
            const z = zeile(el);
            const mal = () => { $$(s, ".u").forEach((u, i) => setze(u, { opacity: n > i ? 1 : 0 })); $$(s, ".f").forEach((g, i) => setze(g.firstElementChild, { class: `leer ${n === i ? "dran" : ""}` })); z.innerHTML = sag[n]; };
            tippbar(s, ".f", (i) => { if (i < n) { n = i; mal(); return; } if (i > n) { z.innerHTML = "Noch nicht. Zuerst ist der <b>Bundespräsident</b> dran."; return; } n++; mal(); if (!ruhig()) $$(s, ".u")[i].animate([{ strokeDasharray: "1", strokeDashoffset: 1 }, { strokeDasharray: "1", strokeDashoffset: 0 }], 700); });
            mal();
          },
        },
        {
          h: "Eine Regel muss man lesen können",
          t: ["Denk wieder an das Wohnhaus. Jemand schreibt eine neue Hausregel, lässt den Zettel aber in der Lade liegen. Darf man dann mit dir schimpfen? Das wäre unfair, du konntest ja nichts davon wissen.",
            "Darum muss jedes neue Gesetz öffentlich ausgehängt werden. Das schwarze Brett der Republik heißt <b>Bundesgesetzblatt</b>. Es steht im Internet, und alle können es lesen."],
          g(el) {
            const s = bild(el, 340, 190, "Schwarzes Brett, Kommode und drei Leute aus dem Haus", `<path class="ld fett" d="M4 180H336"/><rect x="18" y="14" width="128" height="92" rx="4" class="fd rand"/><rect x="26" y="22" width="112" height="76" class="fp rand"/><rect x="36" y="130" width="92" height="50" class="fc rand"/><g id="b">${blatt("bb")}</g><rect id="la" x="42" y="140" width="80" height="24" class="fc rand"/><circle id="kn" cx="82" cy="152" r="4" class="fl voll"/><circle id="na" cx="82" cy="36" r="5" class="fa rand voll"/>${[196, 246, 296].map((x, i) => mensch(x, 154, ["fa", "fb", "fd"][i], 1.55)).join("")}<g id="f">${[196, 246, 296].map((x) => T(x, 110, "?", "gross mitte")).join("")}</g>`);
            const z = zeile(el);
            wahl(el, ["In der Lade", "Am Brett"], (i) => { ort(s, "#b", 82, i ? 62 : 128, `scale(${i ? 1.4 : 1})`); setze($(s, "#na"), { opacity: i }); setze($(s, "#f"), { opacity: 1 - i }); z.innerHTML = i ? "Jetzt können es <b>alle lesen</b>. Niemand kann mehr sagen: Das war geheim." : "Die Regel ist fertig, aber <b>niemand weiß davon</b>."; });
          },
        },
        {
          h: "Am Tag danach geht es los",
          t: ["Und ab wann musst du dich daran halten? Steht im Gesetz kein Datum, dann gilt es ab dem nächsten Tag. Heute veröffentlicht, ab morgen gültig.",
            "Oft braucht eine Regel aber Vorbereitung. Beim Fahrradlicht müssten viele erst eine Lampe kaufen. Dann schreibt man einfach ein späteres Datum in den Text. Bis dahin bleibt alles, wie es war."],
          g(el) {
            let art = 0, h = 10;
            const s = bild(el, 340, 178, "Kalender mit dem Tag der Veröffentlichung, daneben ein Fahrrad", `<g id="k"></g><g transform="translate(282 112)"><path id="li" class="fc" d="M17 -24L62 -44V4Z"/>${radl(0, 0, "la", 0, 1.25)}<circle cx="24" cy="-28" r="6" class="rand voll" id="lp"/></g><text id="t" x="280" y="158" class="mitte fett"></text>`);
            const z = zeile(el);
            const mal = () => {
              const ab = art ? 20 : 11, gilt = h >= ab;
              $(s, "#k").innerHTML = `<rect x="4" y="6" width="214" height="150" rx="6" class="fp rand"/>${Array.from({ length: 21 }, (_, i) => { const d = i + 8, x = 10 + (i % 7) * 29, y = 14 + Math.floor(i / 7) * 46; return `<rect x="${x}" y="${y}" width="26" height="42" rx="3" class="${d >= ab ? "fa" : "fd"}"/>${d === h ? `<rect x="${x}" y="${y}" width="26" height="42" rx="3" fill="none" class="lt fett"/>` : ""}${T(x + 13, y + 17, d, `klein mitte fett ${d >= ab ? "aufa" : ""}`)}${d === 10 ? T(x + 13, y + 36, "§", "mitte fett") : ""}`; }).join("")}${T(111, 174, "§ = veröffentlicht am 10.", "klein mitte")}`;
              setze($(s, "#li"), { opacity: gilt ? 1 : 0 }); setze($(s, "#lp"), { class: `${gilt ? "fc" : "fp"} rand voll` }); $(s, "#t").textContent = gilt ? "Licht an" : "ohne Licht";
              z.innerHTML = gilt ? `Heute ist der ${h}. Das Gesetz <b>gilt</b>${h === ab ? ", und zwar ab heute" : ""}.` : h < 10 ? `Heute ist der ${h}. Es ist <b>noch nicht einmal veröffentlicht</b>.` : `Heute ist der ${h}. Man kann es lesen, aber es <b>gilt noch nicht</b>.`;
            };
            wahl(el, ["Kein Datum drin", "„Ab dem 20.“"], (i) => { art = i; mal(); });
            regler(el, { name: "Heute", min: 8, max: 28, wert: 10, text: (w) => `der ${w}.` }, (w) => { h = w; mal(); });
          },
        },
        {
          h: "Über jedem Gesetz steht die Verfassung",
          t: ["Auch in einem Wohnhaus darf der Aushang nicht alles verlangen. Es gibt Grundregeln, an die er sich halten muss. Für Österreich stehen sie in der <b>Verfassung</b>, zum Beispiel: Vor dem Gesetz sind alle gleich.",
            "So ein Fundament soll nicht jede knappe Mehrheit umbauen können. Darum braucht es für Änderungen an der Verfassung zwei Drittel der Stimmen, nicht nur mehr als die Hälfte."],
          g(el) {
            let art = 1, p = 58;
            const s = bild(el, 340, 196, "Haus mit Fundament, daneben eine Säule mit Ja-Stimmen", `<path class="lt dick" d="M4 186H220"/><rect id="f" x="18" y="146" width="188" height="40" class="rand"/><text id="ft" x="112" y="171" class="mitte fett">Verfassung</text><rect x="34" y="74" width="156" height="72" class="fp rand"/><path class="fa rand" d="M20 74L112 18L204 74Z"/><g id="w"><rect id="g" x="62" y="88" width="100" height="44" class="rand"/><text id="gt" x="112" y="115" class="mitte fett">Gesetz</text></g>
              <rect x="258" y="16" width="44" height="150" class="fd rand"/><rect id="b" x="258" width="44" class="fa rand"/><path id="l" class="lt fett"/><text x="280" y="186" class="klein mitte">Ja-Stimmen</text>`);
            const z = zeile(el);
            const mal = () => {
              const ok = art ? p * 3 >= 200 : p > 50, h = p * 1.5, y = 166 - 150 * (art ? 2 / 3 : 0.5);
              setze($(s, "#b"), { y: 166 - h, height: Math.max(0.1, h) }); setze($(s, "#l"), { d: `M248 ${y}H312` });
              setze($(s, "#f"), { class: `${art && ok ? "fc" : "fd"} rand` }); setze($(s, "#ft"), { class: `mitte fett ${art && ok ? "aufc" : ""}` }); setze($(s, "#g"), { class: `${!art && ok ? "fc" : "fd"} rand` }); setze($(s, "#gt"), { class: `mitte fett ${!art && ok ? "aufc" : ""}` });
              z.innerHTML = art ? (ok ? "Zwei Drittel sind erreicht: Das <b>Fundament</b> darf geändert werden." : p > 50 ? "Mehr als die Hälfte, aber für die Verfassung <b>zu wenig</b>." : "Zu wenig. Die Verfassung <b>bleibt, wie sie ist</b>.") : ok ? "Mehr als die Hälfte: genug für ein <b>normales Gesetz</b>." : "Zu wenig, auch für ein normales Gesetz.";
            };
            wahl(el, ["Gesetz", "Verfassung"], (i) => { art = i; mal(); }, 1);
            regler(el, { name: "Ja-Stimmen", min: 0, max: 100, wert: p, text: (w) => `${w} %` }, (w) => { p = w; mal(); });
            zeile(el, "Bei der Verfassung muss außerdem mindestens die Hälfte der Abgeordneten da sein.");
          },
        },
        {
          h: "Ein Gericht kann es wieder aufheben",
          t: ["Und wenn ein Gesetz gegen diese Grundregeln verstößt? Dafür gibt es den <b>Verfassungsgerichtshof</b>. Er sucht nicht von sich aus alle Gesetze durch. Meist stößt ihn jemand an, zum Beispiel ein anderes Gericht, ein Drittel der Abgeordneten oder jemand, den das Gesetz direkt trifft.",
            "Gibt er ihnen recht, hebt er die verbotene Stelle auf, sofort oder mit einer Frist. In dieser Zeit kann das Parlament eine bessere Regel schreiben."],
          g(el) {
            let art = 1, m = 6;
            const s = bild(el, 340, 190, "Gesetz mit drei Absätzen, der zweite wird aufgehoben", `<path class="fp rand" d="M30 4H310V186H30Z"/>${T(170, 30, "§ Licht am Fahrrad", "mitte fett")}${["Alle Räder brauchen Licht.", "Lehrer brauchen keines.", "Wer keines hat, zahlt Strafe."].map((t, i) => `<g class="a"><rect x="42" y="${46 + i * 45}" width="256" height="37" rx="4"/>${T(54, 69 + i * 45, `${i + 1}`, "fett")}${T(74, 69 + i * 45, t)}</g>`).join("")}<path id="x" class="la dick" d="M50 110H290"/>`);
            const z = zeile(el), a = $$(s, ".a");
            a.forEach((g) => setze(g.firstElementChild, { class: "fd" }));
            const mal = () => { const weg = !art || m >= 18; setze(a[1].children[0], { class: weg ? "fp" : "fc" }); [1, 2].forEach((i) => setze(a[1].children[i], { class: `${i === 1 ? "fett " : ""}${weg ? "blass" : "aufc"}` })); setze($(s, "#x"), { opacity: weg ? 1 : 0 }); z.innerHTML = weg ? `${art ? "Die Frist ist um" : "Sofort aufgehoben"}: Satz 2 <b>gilt nicht mehr</b>. Der Rest bleibt.` : `Satz 2 bevorzugt Lehrer ohne Grund. Er gilt noch <b>${18 - m} ${18 - m === 1 ? "Monat" : "Monate"}</b>, das Parlament kann ihn inzwischen ersetzen.`; };
            wahl(el, ["Sofort", "Mit Frist"], (i) => { art = i; mal(); }, 1);
            regler(el, { name: "Seit dem Urteil", min: 0, max: 24, wert: m, text: (w) => `${w} ${w === 1 ? "Monat" : "Monate"}` }, (w) => { m = w; mal(); });
            zeile(el, "Erfundenes Beispiel. Mehr als 18 Monate darf die Frist nicht dauern.");
          },
        },
      ],
      paare: [["Nationalrat", "Hier stimmen 183 Abgeordnete ab"], ["Bundesrat", "Vertritt die Länder und bremst meistens nur"], ["Bundesgesetzblatt", "Hier wird jedes neue Gesetz ausgehängt"], ["Verfassungsgerichtshof", "Hebt auf, was den Grundregeln widerspricht"]],
      merk: "Ein Gesetz gilt erst, wenn es unterschrieben und veröffentlicht ist, und zwar ab dem nächsten Tag oder ab dem Datum im Text. Verstößt es gegen die Verfassung, kann ein Gericht es aufheben.",
      frage: { f: "Ein neues Gesetz ist beschlossen und unterschrieben, aber noch nicht veröffentlicht. Musst du dich daran halten?", a: ["Ja, denn der Nationalrat hat ja entschieden", "Nein, denn noch hängt es nicht am Brett", "Ja, denn der Präsident hat unterschrieben"], r: 1, w: "Solange es nicht im Bundesgesetzblatt steht, kannst du nichts davon wissen. Darum gilt es frühestens am Tag nach der Veröffentlichung." },
    },
  ],
  quellen: [
    ["oesterreich.gv.at: Der Weg der Bundesgesetzgebung", "https://www.oesterreich.gv.at/de/themen/transparenz_und_partizipation_in_der_demokratie/demokratie-und-wahlen/demokratie/3/Seite.2230005"],
    ["Parlament: Wie behandelt der Nationalrat Volksbegehren?", "https://www.parlament.gv.at/fachinfos/rlw/Wie-behandelt-der-Nationalrat-Volksbegehren"],
    ["Parlament: Wie wirkt der Bundesrat mit?", "https://www.parlament.gv.at/fachinfos/rlw/Wie-wirkt-der-Bundesrat-im-Gesetzgebungsverfahren-mit"],
    ["RIS: Bundes-Verfassungsgesetz, Artikel 140", "https://ris.bka.gv.at/eli/bgbl/1930/1/A140/NOR40152548"],
    ["Kleinste mögliche Mehrheit von 31 Stimmen: eigene Rechnung", ""],
  ],
};
