import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, wuerfel, zahl, grenze, T } from "../grafik.js";

const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const schieb = (wort, k) => [...wort].map((b) => (ABC.includes(b) ? ABC[(ABC.indexOf(b) + k + 260) % 26] : b)).join("");
export const karte = {
  id: "verschluesselung", kat: "technik", titel: "Was ist Verschlüsselung?", kurz: "Verschlüsseln",
  deckel: `<path class="lt" style="stroke-width:20" d="M62 94V66a38 38 0 0 1 76 0v28"/><path class="lb" style="stroke-width:11" d="M62 94V66a38 38 0 0 1 76 0v28"/><rect x="32" y="86" width="136" height="98" rx="16" class="fa rand"/><circle cx="100" cy="124" r="15" class="fl"/><path class="fl" d="M92 130H108L113 162H87Z"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Du, Mia und Fremde sehen im ganzen Thema gleich aus
const person = (x, y, f, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${f} rand" d="M-22 22Q-22 -4 0 -4T22 22Z"/><circle cy="-16" r="12" class="${f} rand"/><circle cx="-4" cy="-17" r="1.8" class="fl"/><circle cx="4" cy="-17" r="1.8" class="fl"/></g>`;
const DU = "fb", MIA = "fc", FREMD = "fd";
const schloss = (zu = 1, g = 1) => `<g transform="scale(${g})"><path class="lt fett" d="M-8 -4V${zu ? -10 : -17}a8 8 0 0 1 16 0${zu ? "V-4" : "v3"}"/><rect x="-14" y="-5" width="28" height="22" rx="4" class="fa rand"/><circle cy="4" r="3" class="fl voll"/><path class="lt" d="M0 4V11"/></g>`;
const schluessel = (g = 1) => `<g transform="scale(${g})"><circle cx="-11" r="8" class="lt fett"/><path class="lt fett" d="M-3 0H20M12 0V7M19 0V8"/></g>`;
const zettel = (text, g = 1, b = 92) => `<g transform="scale(${g})"><rect x="${-b / 2}" y="-16" width="${b}" height="32" rx="3" class="fp rand"/>${T(0, 5, text, "mitte fett")}</g>`;
const kiste = (auf) => `<path class="fd rand" d="M-34 -14V-20Q-34 -30 -24 -30H24Q34 -30 34 -20V-14Z" transform="translate(0 ${auf ? -18 : 0})"/>${auf ? `<rect x="-22" y="-28" width="44" height="24" rx="2" class="fp rand"/><path class="lt" d="M-14 -20H14M-14 -13H6"/>` : ""}<rect x="-34" y="-14" width="68" height="36" rx="3" class="fd rand"/>`;
const dauer = (s) => {
  const j = s / 31557600;
  if (s < 90) return `${zahl(Math.round(s))} ${Math.round(s) === 1 ? "Sekunde" : "Sekunden"}`;
  if (s < 5400) return `${zahl(Math.round(s / 60))} Minuten`;
  if (s < 129600) return `${zahl(Math.round(s / 3600))} Stunden`;
  if (j < 1) return `${zahl(Math.round(s / 86400))} Tage`;
  return `${zahl(Math.round(j))} ${Math.round(j) === 1 ? "Jahr" : "Jahre"}`;
};
// Geheimtext mit durcheinandergewürfeltem Alphabet
const SATZ = ["WENN ES IM WINTER", "SCHNEIT FREUEN", "SICH ALLE KINDER"];
const TAUSCH = (() => { const r = wuerfel(2027), a = [...ABC]; for (let i = 25; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
const HERZ = ["0000000000000", "0011100011100", "0111110111110", "0111111111110", "0111111111110", "0011111111100", "0001111111000", "0000111110000", "0000011100000", "0000001000000", "0000000000000"];

export default {
  einstieg: "Du schickst eine Nachricht, und unterwegs könnten viele mitlesen. Trotzdem versteht sie nur, wer sie bekommen soll. Wie geht das?",
  schaetz: { f: "Stell dir ein Zahlenschloss vor, das so sicher ist wie ein heute üblicher, starker Computer-Schlüssel. Wie viele Rädchen hat es?", min: 1, max: 120, r: 77, e: "Rädchen", w: "Rund 77. An einem Fahrradschloss sind es meistens drei bis fünf. Warum jedes Rädchen so viel ausmacht, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Wie macht man einen Text unlesbar?",
      schritte: [
        {
          h: "Unterwegs können viele mitlesen",
          t: ["Erinnere dich an die Schule: Du schickst Mia einen Zettel quer durch die Klasse. Er geht von Hand zu Hand, und alle dazwischen können ihn lesen.",
            "Im Internet ist es ähnlich. Deine Nachricht geht nicht direkt zu Mia, sondern über viele fremde Geräte. Verhindern kannst du das nicht. Du kannst aber den Text so umschreiben, dass die anderen nichts damit anfangen können. Genau das heißt <b>Verschlüsseln</b>."],
          g(el) {
            const X = [34, 102, 170, 238, 306], F = [DU, FREMD, FREMD, FREMD, MIA], N = ["Du", "", "", "", "Mia"];
            const s = bild(el, 340, 184, "Ein Zettel wandert durch fünf Personen", `<g id="b"></g>${X.map((x, i) => person(x, 130, F[i], 1.15) + T(x, 176, N[i], "mitte fett")).join("")}<g id="z"></g>`);
            const z = zeile(el); let i = 1, geheim = 0;
            const mal = () => {
              const x = grenze(X[i], 54, 286), text = geheim ? "NLQR?" : "KINO?", kann = !geheim || i === 0 || i === 4;
              $(s, "#z").innerHTML = `<g transform="translate(${x} 40)">${zettel(text)}</g><path class="lt dick" d="M${X[i]} 60V88"/>`;
              $(s, "#b").innerHTML = `<circle cx="${X[i]}" cy="124" r="33" class="${kann ? "fa" : "fp"} rand" opacity=".5"/>`;
              z.innerHTML = i === 0 ? "Du schreibst den Zettel und gibst ihn weiter." : i === 4 ? (geheim ? "Mia weiß, wie es geht, und macht wieder <b>KINO?</b> daraus." : "Mia bekommt ihn. Aber <b>drei Fremde</b> haben mitgelesen.") : geheim ? "Der Fremde sieht nur <b>Buchstabensalat</b>." : "Der Fremde <b>liest mit</b>.";
            };
            regler(el, { name: "Weg", min: 0, max: 4, wert: 1, text: (w) => ["bei dir", "erste Hand", "zweite Hand", "dritte Hand", "bei Mia"][w] }, (w) => { i = w; mal(); });
            wahl(el, ["Normal", "Verschlüsselt"], (k) => { geheim = k; mal(); });
          },
        },
        {
          h: "Jeder Buchstabe rutscht weiter",
          t: ["Wie schreibt man so etwas um? Eine uralte Regel: Ersetze jeden Buchstaben durch den, der im Alphabet drei Plätze später kommt. Aus A wird D, aus B wird E. Nach Z geht es wieder bei A los.",
            "So wird aus KINO das Wort NLQR. Diese Methode ist nach Julius <b>Cäsar</b> benannt. Wer sie nicht kennt, sieht nur Salat."],
          g(el) {
            const W = "KINO", ort = (i) => [26 + (i % 9) * 36, 122 + Math.floor(i / 9) * 36];
            const s = bild(el, 340, 220, "Vier Buchstaben und das Alphabet", `${[...W].map((b, i) => `<g class="q"><rect x="${38 + i * 68}" y="2" width="60" height="88" rx="8" class="fd rand"/>${T(68 + i * 68, 30, b, "gross mitte fett")}<path class="lt dick" d="M${68 + i * 68} 38V54M${62 + i * 68} 48L${68 + i * 68} 55L${74 + i * 68} 48"/>${T(68 + i * 68, 80, schieb(b, 3), "gross mitte fett")}</g>`).join("")}<g id="a"></g>`);
            const z = zeile(el);
            const nimm = (i) => {
              const v = ABC.indexOf(W[i]);
              $$(s, ".q").forEach((g, j) => setze(g.firstChild, { class: `${i === j ? "fp" : "fd"} rand ${i === j ? "dick" : ""}` }));
              $(s, "#a").innerHTML = [...ABC].map((b, k) => { const [x, y] = ort(k), d = k - v, kl = d === 0 ? "fb" : d === 3 ? "fa" : d > 0 && d < 3 ? "fd" : "fp"; return `<rect x="${x - 16}" y="${y - 16}" width="32" height="32" rx="6" class="${kl} rand"/>${T(x, y + 5, b, `mitte ${d === 0 ? "aufb fett" : d === 3 ? "aufa fett" : ""}`)}`; }).join("");
              z.innerHTML = `Von <b>${W[i]}</b> drei Plätze weiter: ${ABC[v + 1]}, ${ABC[v + 2]}, <b>${ABC[v + 3]}</b>.`;
            };
            tippbar(s, ".q", nimm); nimm(0);
            zeile(el, "Tipp oben auf einen Buchstaben.");
          },
        },
        {
          h: "Die Zahl ist der Schlüssel",
          t: ["Warum gerade drei Plätze? Es könnten auch fünf sein, oder zwölf. Mit jeder Zahl kommt ein anderer Salat heraus. Diese geheime Zahl ist der <b>Schlüssel</b>.",
            "Wichtig ist der Unterschied: Die Regel „Buchstaben verschieben“ dürfen ruhig alle kennen. Geheim bleiben muss nur der Schlüssel, also um wie viel. Bei einem Türschloss ist es genauso. Jeder weiß, wie es funktioniert, aber nur du hast den passenden Schlüssel."],
          g(el) {
            const ort = (i, r) => { const w = (i / 26) * 2 * Math.PI - Math.PI / 2; return [170 + r * Math.cos(w), 116 + r * Math.sin(w)]; };
            const s = bild(el, 340, 276, "Drehscheibe mit zwei Alphabeten", `<circle cx="170" cy="116" r="112" class="fp rand"/><circle cx="170" cy="116" r="82" class="fa rand"/><circle cx="170" cy="116" r="50" class="fp rand"/>${[...ABC].map((b, i) => { const [x, y] = ort(i, 97); return T(x.toFixed(1), (y + 5).toFixed(1), b, "mitte fett"); }).join("")}<g id="i"></g><g transform="translate(170 96)">${schluessel(0.9)}</g><text id="n" x="170" y="138" class="gross mitte"></text><text id="w" x="170" y="262" class="gross mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Schlüssel", min: 0, max: 25, wert: 3, text: (w) => w }, (k) => {
              $(s, "#i").innerHTML = [...ABC].map((_, i) => { const [x, y] = ort(i, 66); return T(x.toFixed(1), (y + 4.5).toFixed(1), ABC[(i + k) % 26], "klein mitte aufa fett"); }).join("");
              $(s, "#n").textContent = k; $(s, "#w").textContent = `KINO → ${schieb("KINO", k)}`;
              z.innerHTML = k ? `Außen steht das Original, innen der Ersatz: Aus A wird <b>${ABC[k]}</b>.` : "Schlüssel null: Es wird <b>nichts verschoben</b>.";
            });
          },
        },
        {
          h: "Mia schiebt alles wieder zurück",
          t: ["Mia bekommt Buchstabensalat. Sie kennt aber den Schlüssel, weil ihr ihn vorher in der Pause ausgemacht habt. Also schiebt sie jeden Buchstaben um genauso viele Plätze zurück, und der Text steht wieder da. Das heißt <b>Entschlüsseln</b>.",
            "Nur der richtige Schlüssel macht aus dem Salat wieder einen Text. Ein einziger Platz daneben, und es bleibt Unsinn. Probier es aus."],
          g(el) {
            const G = schieb("UM ACHT IM KINO", 7), s = bild(el, 340, 176, "Mia entschlüsselt einen Zettel", `<rect x="60" y="6" width="220" height="44" rx="4" class="fd rand"/>${T(170, 35, G, "mittel mitte fett")}<path class="lt dick" d="M170 56V82M162 75L170 83L178 75"/>${person(34, 126, MIA, 1.15)}${T(34, 172, "Mia", "mitte fett")}<rect id="r" x="76" y="92" width="250" height="52" rx="4" class="fp rand"/><text id="t" x="201" y="125" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Zurückschieben", min: 0, max: 25, wert: 3, text: (w) => `${w} ${w === 1 ? "Platz" : "Plätze"}` }, (k) => {
              const gut = k === 7; $(s, "#t").textContent = schieb(G, -k); setze($(s, "#r"), { class: `${gut ? "fc" : "fp"} rand` }); setze($(s, "#t"), { class: `mittel mitte fett ${gut ? "aufc" : ""}` });
              z.innerHTML = gut ? "<b>Der Schlüssel passt.</b> Jetzt ist der Zettel lesbar." : "Noch immer <b>Salat</b>. Ausgemacht waren 7 Plätze.";
            });
          },
        },
        {
          h: "Das Handy macht es mit Nullen und Einsen",
          t: ["Dein Handy kennt keine Buchstaben, nur Nullen und Einsen. Jedes Zeichen wird als Reihe davon gespeichert. So eine einzelne Stelle heißt <b>Bit</b>.",
            "Auch der Schlüssel ist dann so eine Reihe. Die einfachste Regel: Wo im Schlüssel eine Eins steht, wird das Bit der Nachricht umgedreht. Dann kommt ein anderes Zeichen heraus. Dreht man dieselben Stellen noch einmal um, steht das Original wieder da."],
          g(el) {
            const Z = `·${ABC}!?+%#`, M = ABC.indexOf("K") + 1, bits = (n) => [16, 8, 4, 2, 1].map((b) => (n & b ? 1 : 0)), X = (i) => 128 + i * 42;
            let k = [0, 1, 0, 0, 1];
            const s = bild(el, 340, 184, "Fünf Bits der Nachricht, fünf Bits Schlüssel, fünf Bits Ergebnis", `${T(4, 32, "Nachricht", "klein fett")}${T(4, 94, "Schlüssel", "klein fett")}${T(4, 156, "Ergebnis", "klein fett")}<g id="a"></g>${[0, 1, 2, 3, 4].map((i) => `<g class="q"><rect x="${X(i) - 20}" y="66" width="40" height="44" fill="none" pointer-events="all"/><rect x="${X(i) - 17}" y="70" width="34" height="36" rx="17" class="fa rand"/><text x="${X(i)}" y="94" class="mittel mitte fett"></text></g>`).join("")}<g id="b"></g>`);
            const z = zeile(el);
            const reihe = (b, y, zeichen, neu) => `${T(92, y + 26, zeichen, "gross mitte fett")}${b.map((v, i) => `<rect x="${X(i) - 17}" y="${y}" width="34" height="36" rx="4" class="${neu && k[i] ? "fc" : "fp"} rand"/>${T(X(i), y + 24, v, `mittel mitte fett ${neu && k[i] ? "aufc" : ""}`)}`).join("")}`;
            const mal = () => {
              const e = bits(M).map((v, i) => v ^ k[i]), n = e.reduce((a, v) => a * 2 + v, 0);
              $(s, "#a").innerHTML = reihe(bits(M), 8, "K"); $(s, "#b").innerHTML = reihe(e, 132, Z[n], 1);
              $$(s, ".q").forEach((g, i) => { setze(g.children[1], { class: `${k[i] ? "fa" : "fd"} rand` }); g.children[2].textContent = k[i]; setze(g.children[2], { class: `mittel mitte fett ${k[i] ? "aufa" : ""}` }); });
              const u = k.filter(Boolean).length; z.innerHTML = u ? `<b>${u} ${u === 1 ? "Bit" : "Bits"}</b> umgedreht: Aus K wird <b>${Z[n]}</b>.` : "Kein Bit umgedreht: Das <b>K bleibt</b> ein K.";
            };
            tippbar(s, ".q", (i) => { k[i] = 1 - k[i]; mal(); }); mal();
            zeile(el, "Tipp auf den Schlüssel in der Mitte. Vereinfacht: In echt hat ein Zeichen mehr Bits, und es wird viel gründlicher gemischt.");
          },
        },
      ],
      merk: "Verschlüsseln heißt: einen Text nach einer Regel umschreiben. Die Regel dürfen alle kennen. Geheim bleiben muss der Schlüssel, denn nur mit ihm kommt man zurück.",
      frage: { f: "Die ganze Klasse weiß, dass du Buchstaben verschiebst. Ist deine Botschaft damit automatisch offen?", a: ["Nein, denn die Zahl fehlt ihnen noch", "Ja, denn die Regel ist das Geheimnis", "Ja, denn jetzt sieht man das Original"], r: 0, w: "Die Regel allein genügt nicht, man braucht auch den Schlüssel. Ob man ihn vielleicht einfach erraten kann, ist die Frage in Teil 2." },
    },
    {
      titel: "Warum kann man den Schlüssel nicht erraten?",
      schritte: [
        {
          h: "Cäsar ist schnell geknackt",
          t: ["In Teil 1 war der Schlüssel eine Zahl: um wie viele Plätze man jeden Buchstaben verschiebt. Wer einen solchen Zettel abfängt, kennt die Zahl nicht. Aber er kann raten.",
            "Bei 26 Buchstaben gibt es nur 25 mögliche Verschiebungen. Man schreibt einfach alle auf. 24-mal kommt Unsinn heraus, einmal ein echtes Wort. Der Fehler liegt also nicht an der Regel. Es gibt schlicht zu wenige Schlüssel."],
          g(el) {
            const G = schieb("TAUBE", 9), L = Array.from({ length: 25 }, (_, i) => schieb(G, -(i + 1)));
            const s = bild(el, 340, 226, "Alle 25 Möglichkeiten", `${T(170, 20, `Abgefangen: ${G}`, "mitte fett")}${L.map((w, i) => { const x = 36 + (i % 5) * 67, y = 50 + Math.floor(i / 5) * 39; return `<g class="q"><rect x="${x - 32}" y="${y - 17}" width="64" height="35" rx="5" class="fp rand"/>${T(x, y + 5, w, "klein mitte")}</g>`; }).join("")}`);
            const z = zeile(el, "Eine davon ist ein echtes Wort. <b>Findest du sie?</b>");
            tippbar(s, ".q", (i) => {
              const gut = L[i] === "TAUBE";
              $$(s, ".q").forEach((g, j) => { const an = i === j; setze(g.children[0], { class: `${an ? (gut ? "fc" : "fd") : "fp"} rand` }); setze(g.children[1], { class: `klein mitte ${an && gut ? "aufc fett" : ""}` }); });
              z.innerHTML = gut ? "<b>TAUBE!</b> Der Schlüssel war 9, und niemand hat ihn verraten." : `${L[i]} ergibt <b>keinen Sinn</b>. Such weiter.`;
            });
          },
        },
        {
          h: "Jedes Rädchen macht es zehnmal schwerer",
          t: ["Denk an ein Zahlenschloss am Fahrrad. Mit einem Rädchen gibt es zehn Möglichkeiten, von 0 bis 9. Ein zweites Rädchen kann zu jeder davon wieder zehn Stellungen haben. Das sind schon hundert.",
            "Mit jedem Rädchen dauert das Durchprobieren also zehnmal so lang. Das Schloss wird nur ein kleines Stück größer, die Arbeit für den Dieb wächst gewaltig. Mehr Stellen schlagen jede Geduld."],
          g(el) {
            const s = bild(el, 340, 156, "Zahlenschloss mit mehr oder weniger Rädchen", `<path id="b" class="lt" style="stroke-width:13"/><rect id="k" y="62" height="84" rx="14" class="fa rand"/><g id="r"></g>`);
            const z = zeile(el); let n = 3, t0 = 0, zt = 0, F = [];
            const dreh = (t) => { zt = t; const v = String(Math.floor(t - t0) % 10 ** n).padStart(n, "0"); F.forEach((f, i) => { if (f.textContent !== v[i]) f.textContent = v[i]; }); };
            lauf(el, dreh);
            regler(el, { name: "Rädchen", min: 1, max: 9, wert: 3, text: (w) => w }, (w) => {
              n = w; t0 = zt; const b = n * 33, L = Math.max(96, b + 28);
              setze($(s, "#k"), { x: 170 - L / 2, width: L }); setze($(s, "#b"), { d: `M${170 - L / 4} 62V46a${L / 4} ${Math.min(36, L / 4)} 0 0 1 ${L / 2} 0V62` });
              $(s, "#r").innerHTML = Array.from({ length: n }, (_, i) => `<rect x="${170 - b / 2 + i * 33 + 1.5}" y="76" width="30" height="56" rx="4" class="fp rand"/><text x="${170 - b / 2 + i * 33 + 16.5}" y="112" class="gross mitte"></text>`).join("");
              F = $$(s, "#r text"); dreh(zt); z.innerHTML = `${zahl(10 ** n)} Möglichkeiten. Alle zu probieren dauert <b>${dauer(10 ** n)}</b>.`;
            });
            zeile(el, "Eigene Rechnung: ein Versuch pro Sekunde, ohne Pause.");
          },
        },
        {
          h: "256 Stellen schafft kein Computer",
          t: ["Ein Computer probiert natürlich viel schneller als du. Also braucht der Schlüssel mehr Stellen. Beim Computer ist jede Stelle ein Bit, also eine Null oder eine Eins. Jedes Bit mehr verdoppelt die Zahl der möglichen Schlüssel.",
            "Starke Schlüssel haben heute oft 256 Bit. Das klingt harmlos. Aber 256-mal verdoppeln ergibt so viele Möglichkeiten, dass selbst alle Computer der Welt zusammen nie fertig würden."],
          g(el) {
            const B = [8, 16, 32, 40, 48, 64, 80, 128, 256], r = wuerfel(64), V = Array.from({ length: 256 }, () => (r() > 0.5 ? 1 : 0));
            const TX = ["weniger als eine Sekunde", "weniger als eine Sekunde", "weniger als eine Sekunde", "ungefähr eine Sekunde", "knapp fünf Minuten", "rund sieben Monate", "rund 38.000 Jahre", "viel länger, als es das Weltall gibt", "unvorstellbar lang"];
            const s = bild(el, 340, 168, "Schlüssel aus vielen Bits", `<g class="duenn">${V.map((v, i) => `<g><rect x="${2 + (i % 32) * 10.5}" y="${2 + Math.floor(i / 32) * 20.5}" width="9.5" height="18.5" rx="2" class="fd rand"/><path class="lp dick" d="${v ? "M0 -4V4" : "M0 -4a2.4 4 0 0 1 0 8a2.4 4 0 0 1 0 -8"}" transform="translate(${6.8 + (i % 32) * 10.5} ${11.3 + Math.floor(i / 32) * 20.5})"/></g>`).join("")}</g>`);
            const z = zeile(el), alle = $$(s, "g > g");
            regler(el, { name: "Schlüssel", min: 0, max: 8, wert: 2, text: (i) => `${B[i]} Bit` }, (i) => {
              alle.forEach((g, j) => { const an = j < B[i]; setze(g.children[0], { class: `${an ? "fa" : "fd"} rand` }); setze(g.children[1], { class: "lp dick", opacity: an ? 1 : 0 }); });
              z.innerHTML = `Alle Schlüssel durchprobieren: <b>${TX[i]}</b>.`;
            });
            zeile(el, "Eigene Rechnung. Angenommen: ein Computer, der eine Billion Schlüssel pro Sekunde probiert.");
          },
        },
        {
          h: "Viele Schlüssel allein reichen nicht",
          t: ["Man könnte Cäsar verbessern: Statt zu verschieben, würfelt man das Alphabet ganz durcheinander. Dafür gibt es so viele Möglichkeiten, dass die Zahl 27 Stellen hat. Raten ist aussichtslos.",
            "Trotzdem ist es leicht zu knacken, und zwar mit Zählen. Im Deutschen ist ungefähr jeder sechste Buchstabe ein E. Wird jedes E durch dasselbe Zeichen ersetzt, kommt eben dieses Zeichen am häufigsten vor. Der Text verrät sich durch sein <b>Muster</b>."],
          g(el) {
            const alle = SATZ.join("").replace(/ /g, ""), n = (b) => [...alle].filter((c) => c === b).length, ort = [];
            SATZ.forEach((z, r) => [...z].forEach((b, c) => { if (b !== " ") ort.push([170 + (c - (z.length - 1) / 2) * 19.5, 30 + r * 48, b]); }));
            const s = bild(el, 340, 150, "Geheimtext in drei Zeilen", ort.map(([x, y]) => `<g class="q"><rect x="${x - 9.3}" y="${y - 20}" width="18.6" height="36" rx="4" class="fp rand"/><text x="${x}" y="${y + 5}" class="mitte fett"></text></g>`).join(""));
            const z = zeile(el), klar = new Set(); let an = null;
            const mal = () => {
              $$(s, ".q").forEach((g, i) => { const b = ort[i][2], m = b === an; setze(g.children[0], { class: `${m ? "fa" : klar.has(b) ? "fc" : "fp"} rand` }); g.children[1].textContent = klar.has(b) ? b : TAUSCH[ABC.indexOf(b)].toLowerCase(); setze(g.children[1], { class: `mitte fett ${m ? "aufa" : klar.has(b) ? "aufc" : ""}` }); });
              const g = an && TAUSCH[ABC.indexOf(an)].toLowerCase();
              z.innerHTML = !an ? "Tipp auf ein Zeichen. Welches kommt am <b>öftesten</b> vor?" : an === "E" ? `Das <b>${g}</b> kommt ${n("E")}-mal vor, öfter als alle anderen. Das muss das <b>E</b> sein.` : `Das <b>${g}</b> kommt ${n(an) === 1 ? "nur einmal" : `${n(an)}-mal`} vor. ${klar.has("E") ? "Das E war öfter da." : "Such ein häufigeres."}`;
            };
            tippbar(s, ".q", (i) => { an = ort[i][2]; if (an === "E") klar.add("E"); mal(); }); mal();
            zeile(el, "Je länger der Text, desto sicherer klappt das Zählen.");
          },
        },
        {
          h: "Gute Verfahren verwischen jedes Muster",
          t: ["Ein gutes Verfahren braucht also zweierlei: so viele Schlüssel, dass Durchprobieren nichts bringt, und einen Salat ganz ohne Muster. Dafür mischen moderne Verfahren viele Runden lang. Derselbe Buchstabe wird dann jedes Mal anders ersetzt.",
            "Bei einem Bild sieht man den Unterschied sofort. Tauscht man nur jede Farbe gegen eine andere, erkennt man die Form noch. Gut verschlüsselt bleibt nur ein Rauschen wie im alten Fernseher."],
          g(el) {
            const r = wuerfel(77), R = Array.from({ length: 143 }, () => r() > 0.5);
            const s = bild(el, 340, 184, "Bild aus Kästchen", HERZ.map((z, y) => [...z].map((_, x) => `<rect class="k" x="${66 + x * 16}" y="${4 + y * 16}" width="16" height="16"/>`).join("")).join(""));
            const z = zeile(el), h = HERZ.join("");
            wahl(el, ["Original", "Getauscht", "Gut"], (i) => {
              $$(s, ".k").forEach((k, j) => { const v = h[j] === "1"; setze(k, { class: `k duenn ${i === 0 ? (v ? "fa" : "fp") : i === 1 ? (v ? "fb" : "fl") : R[j] ? "fb" : "fl"}` }); });
              z.innerHTML = ["Das Original: ein <b>Herz</b>.", "Jede Farbe wurde nur getauscht. Man sieht <b>trotzdem ein Herz</b>.", "Gut verschlüsselt: <b>kein Muster</b>, keine Spur vom Herz."][i];
            });
            zeile(el, "Nachgestellt mit Zufallszahlen.");
          },
        },
      ],
      merk: "Ein Schlüssel ist sicher, wenn es zu viele zum Durchprobieren gibt. Jede Stelle mehr vervielfacht die Arbeit. Dazu darf der Geheimtext kein Muster verraten.",
      frage: { f: "Ein Geheimtext hat Milliarden mögliche Schlüssel. Ein Zeichen kommt darin aber auffallend oft vor. Ist er sicher?", a: ["Ja, so viele Schlüssel probiert niemand durch", "Nein, das häufige Zeichen verrät ein Muster", "Nein, denn jeder Schlüssel lässt sich erraten"], r: 1, w: "Man muss den Schlüssel gar nicht durchprobieren. Das häufigste Zeichen steht wahrscheinlich für das E, und von dort löst man den Rest wie ein Rätsel." },
    },
    {
      titel: "Wie einigen sich zwei, wenn alle mithören?",
      schritte: [
        {
          h: "Der Schlüssel muss ja auch zu Mia",
          t: ["Bisher hatten du und Mia denselben Schlüssel, ausgemacht in der Pause. Aber was, wenn ihr euch noch nie getroffen habt? Stell dir eine versperrte Kiste vor, die durch viele Hände zu Mia geht.",
            "Schickst du den Schlüssel mit, kann jeder unterwegs aufsperren. Schickst du ihn nicht mit, steht Mia vor einer Kiste, die sie nicht aufbekommt. So, wie wir es bisher gemacht haben, geht es also nicht."],
          g(el) {
            const X = [38, 126, 214, 302], s = bild(el, 340, 196, "Kiste wandert von dir zu Mia", `${X.map((x, i) => person(x, 146, [DU, FREMD, FREMD, MIA][i], 1.1) + T(x, 190, ["Du", "Fremde", "Fremde", "Mia"][i], `mitte ${i % 3 ? "" : "fett"}`)).join("")}<g id="k"></g>`);
            const z = zeile(el); let i = 1, mit = 1;
            const mal = () => {
              const auf = mit && i > 0;
              $(s, "#k").innerHTML = `<g transform="translate(${grenze(X[i], 42, mit ? 262 : 300)} 74)">${kiste(auf)}<g transform="translate(0 2)">${schloss(!auf, 0.85)}</g>${mit ? `<g transform="translate(54 0)">${schluessel(0.8)}</g>` : ""}</g>`;
              z.innerHTML = i === 0 ? (mit ? "Kiste zu, der Schlüssel <b>reist mit</b>." : "Kiste zu, der Schlüssel <b>bleibt bei dir</b>.") : i < 3 ? (mit ? "Der Schlüssel ist dabei: Der Fremde <b>sperrt auf</b> und liest." : "Ohne Schlüssel kann der Fremde <b>nichts lesen</b>.") : mit ? "Mia kann aufsperren. <b>Alle vor ihr</b> konnten es auch." : "Auch <b>Mia bekommt sie nicht auf</b>.";
            };
            wahl(el, ["Schlüssel mit", "Ohne Schlüssel"], (k) => { mit = !k; mal(); });
            regler(el, { name: "Weg", min: 0, max: 3, wert: 1, text: (w) => ["bei dir", "unterwegs", "unterwegs", "bei Mia"][w] }, (w) => { i = w; mal(); });
          },
        },
        {
          h: "Mia schickt ein offenes Schloss",
          t: ["Der Trick dreht alles um. Nicht du schickst etwas zuerst, sondern Mia: ein offenes Vorhängeschloss. Den Schlüssel dazu behält sie daheim.",
            "Du legst deinen Zettel in die Kiste und lässt Mias Schloss zuschnappen. Zum Zumachen brauchst du keinen Schlüssel. Dann geht die Kiste zu Mia, und sie sperrt auf. Die Fremden haben das Schloss gesehen und die Kiste in der Hand gehabt. Aufbekommen haben sie nichts, denn der Schlüssel war nie unterwegs."],
          g(el) {
            const s = bild(el, 340, 196, "Du links, Mia rechts, dazwischen Fremde", `${person(38, 146, DU, 1.1)}${person(170, 146, FREMD, 1.1)}${person(302, 146, MIA, 1.1)}${T(38, 190, "Du", "mitte fett")}${T(170, 190, "Fremde", "mitte")}${T(302, 190, "Mia", "mitte fett")}<g id="k"></g><path id="p" class="lt dick"/>`);
            const z = zeile(el), g = (x, y, i) => `<g transform="translate(${x} ${y})">${i}</g>`, bei = g(302, 30, schluessel(0.9));
            const txt = ["<b>1.</b> Mia hat ein offenes Schloss und den Schlüssel dazu.", "<b>2.</b> Nur das offene Schloss geht auf die Reise.", "<b>3.</b> Du legst den Zettel hinein und lässt das Schloss zuschnappen.", "<b>4.</b> Die Kiste ist zu. Die Fremden kommen <b>nicht hinein</b>.", "<b>5.</b> Mia sperrt mit ihrem Schlüssel auf und <b>liest</b>."];
            regler(el, { name: "Ablauf", min: 0, max: 4, wert: 0, text: (i) => `Schritt ${i + 1} von 5` }, (i) => {
              $(s, "#k").innerHTML = [bei + g(302, 78, schloss(0, 1.1)), bei + g(170, 78, schloss(0, 1.1)), bei + g(42, 76, kiste(0) + g(0, 2, schloss(1, 0.85))), bei + g(170, 76, kiste(0) + g(0, 2, schloss(1, 0.85))), g(222, 76, schluessel(0.9)) + g(298, 76, kiste(1) + g(0, 4, schloss(0, 0.8)))][i];
              setze($(s, "#p"), { d: i === 1 ? "M132 78H96M104 70L95 78L104 86" : i === 3 ? "M216 78H252M244 70L253 78L244 86" : "" });
              z.innerHTML = txt[i];
            });
            zeile(el, "Wichtig ist, dass das Schloss wirklich von Mia kommt. Darum wird das bei guten Verfahren überprüft.");
          },
        },
        {
          h: "Zusperren dürfen alle, aufsperren nur Mia",
          t: ["Mia hat also zwei Dinge, die zusammengehören. Das offene Schloss darf jeder haben, sogar ein Dieb. Er kann damit nur zusperren. In der Computersprache heißt es, etwas verwirrend, <b>öffentlicher Schlüssel</b>.",
            "Aufsperren kann nur das Gegenstück, und das gibt Mia niemals her. Das ist ihr <b>privater Schlüssel</b>. Hast du die Kiste einmal zugemacht, bekommst nicht einmal du selbst sie wieder auf."],
          g(el) {
            const X = [58, 170, 282], s = bild(el, 340, 226, "Versperrte Kiste, drei Personen versuchen sie zu öffnen", `<g id="k"></g><path id="w" class="lt punktiert"/>${X.map((x, i) => `<g class="q"><rect x="${x - 52}" y="116" width="104" height="106" rx="8" class="fp rand"/>${person(x - 22, 166, [DU, FREMD, MIA][i])}<g transform="translate(${x + 25} 164)">${i === 2 ? schluessel(0.95) : schloss(0, 0.95)}</g>${T(x, 212, ["Du", "Fremde", "Mia"][i], "mitte fett")}</g>`).join("")}`);
            const z = zeile(el), txt = ["Du hast nur Mias <b>öffentlichen</b> Schlüssel. Auch du kommst nicht mehr hinein.", "Fremde haben ihn auch. Zum Aufsperren <b>nützt er nichts</b>.", "Mias <b>privater</b> Schlüssel passt. Nur sie kann lesen."];
            const nimm = (i) => {
              const auf = i === 2;
              $(s, "#k").innerHTML = `<g transform="translate(170 64) scale(1.25)">${kiste(auf)}<g transform="translate(0 3)">${schloss(!auf, 0.85)}</g></g>`;
              setze($(s, "#w"), { d: `M${X[i]} 114L${[140, 170, 200][i]} 96` }); $$(s, ".q").forEach((g, j) => setze(g.firstChild, { class: `fp rand ${i === j ? "dick" : ""}` })); z.innerHTML = txt[i];
            };
            tippbar(s, ".q", nimm); nimm(0);
            zeile(el, "Tipp auf eine Person. In echt sperrt man so oft nur einen gemeinsamen Schlüssel ein und verschlüsselt damit den Rest, das geht schneller.");
          },
        },
        {
          h: "Das Schloss ist in Wahrheit eine Rechnung",
          t: ["Im Handy gibt es kein Metall. Man braucht etwas, das hin leicht geht und zurück sehr schwer. Das gibt es beim Rechnen.",
            "53 mal 59 ist schnell getippt: 3.127. Aber welche zwei Zahlen stecken in 3.127, wenn dir das niemand sagt? Da heißt es mühsam probieren. Die große Zahl ist das offene Schloss. Die zwei kleinen hat Mia ausgesucht, und nur wer sie kennt, kann aufsperren. Echte Zahlen haben Hunderte Stellen."],
          g(el) {
            const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
            const s = bild(el, 340, 160, "Schloss mit der Zahl 3127, darunter zwei gesuchte Zahlen", `<path class="lt" style="stroke-width:11" d="M138 54V40a32 30 0 0 1 64 0V54"/><rect x="92" y="50" width="156" height="46" rx="10" class="fa rand"/>${T(170, 81, "3.127", "gross mitte aufa")}<rect x="60" y="112" width="90" height="42" rx="6" class="fp rand"/><rect id="r" x="190" y="112" width="90" height="42" rx="6" class="fp rand"/><text id="a" x="105" y="141" class="gross mitte"></text>${T(170, 140, "×", "gross mitte")}<text id="b" x="235" y="141" class="gross mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Ausprobieren", min: 0, max: 15, wert: 3, text: (i) => `Versuch ${i + 1}` }, (i) => {
              const p = P[i], q = 3127 / p, gut = Number.isInteger(q); $(s, "#a").textContent = p; $(s, "#b").textContent = gut ? q : "?";
              setze($(s, "#r"), { class: `${gut ? "fc" : "fp"} rand` }); setze($(s, "#b"), { class: `gross mitte ${gut ? "aufc" : ""}` });
              z.innerHTML = gut ? "<b>Gefunden: 53 mal 59.</b> Das waren 16 Versuche bei nur vier Stellen." : `3.127 durch ${p} ist ${zahl(q, 2)}. Das <b>geht nicht auf</b>.`;
            });
            zeile(el, "Vereinfachtes Beispiel. Es gibt mehrere solche Rechnungen, diese steckt im Verfahren RSA.");
          },
        },
        {
          h: "Ende zu Ende: Auch der Anbieter liest nicht mit",
          t: ["Deine Nachricht läuft über die Computer des Anbieters, also der Firma hinter der App. Die Frage ist, wo zugesperrt und wo aufgesperrt wird.",
            "Manchmal schützt man nur den Weg bis zum Anbieter. Dann wird dort aufgesperrt, und er könnte mitlesen. <b>Ende zu Ende</b> heißt: Zugesperrt wird auf deinem Handy, aufgesperrt erst auf dem von Mia. Ihr privater Schlüssel liegt nur dort. Alle dazwischen tragen bloß eine versperrte Kiste weiter."],
          g(el) {
            const X = [36, 103, 170, 237, 304], handy = (x, f) => `<rect x="${x - 20}" y="96" width="40" height="70" rx="7" class="${f} rand"/><rect x="${x - 14}" y="104" width="28" height="48" class="fp rand"/>`;
            const s = bild(el, 340, 194, "Nachricht wandert vom Handy über den Anbieter zu Mia", `<path class="ld fett" d="M36 130H304"/>${handy(36, DU)}${handy(304, MIA)}<rect x="140" y="92" width="60" height="76" rx="5" class="fl"/>${[104, 126, 148].map((y) => `<rect x="147" y="${y - 4}" width="46" height="15" rx="2" class="fd rand"/>`).join("")}${person(103, 148, FREMD, 0.75)}${person(237, 148, FREMD, 0.75)}${T(36, 188, "Du", "mitte fett")}${T(170, 188, "Anbieter", "mitte fett")}${T(304, 188, "Mia", "mitte fett")}<g id="k"></g>`);
            const z = zeile(el); let i = 2, ganz = 0;
            const mal = () => {
              const offen = i === 0 || i === 4 || (i === 2 && !ganz);
              $(s, "#k").innerHTML = `<g transform="translate(${grenze(X[i], 50, 290)} 50)">${offen ? zettel("KINO?", 1, 84) : `<g transform="translate(0 4)">${kiste(0)}<g transform="translate(0 2)">${schloss(1, 0.85)}</g></g>`}</g><path class="lt dick" d="M${X[i]} ${offen ? 70 : 80}V${i % 4 ? 88 : 92}"/>`;
              z.innerHTML = i === 0 ? "Du tippst die Nachricht auf deinem Handy." : i === 4 ? "Mias Handy sperrt auf, sie <b>kann lesen</b>." : i !== 2 ? "Unterwegs sehen Fremde nur die <b>versperrte Kiste</b>." : ganz ? "Auch beim Anbieter bleibt die Kiste <b>zu</b>." : "Beim Anbieter wird aufgesperrt. Er <b>könnte mitlesen</b>.";
            };
            wahl(el, ["Bis Anbieter", "Ende zu Ende"], (k) => { ganz = k; mal(); });
            regler(el, { name: "Weg", min: 0, max: 4, wert: 2, text: (w) => ["dein Handy", "unterwegs", "beim Anbieter", "unterwegs", "Mias Handy"][w] }, (w) => { i = w; mal(); });
          },
        },
      ],
      paare: [["Cäsar", "Verschiebt alle Buchstaben gleich weit"], ["Öffentlicher Schlüssel", "Sperrt zu, alle dürfen ihn haben"], ["Privater Schlüssel", "Sperrt auf und bleibt daheim"], ["Ende zu Ende", "Auch der Anbieter kann nicht mitlesen"]],
      merk: "Mia verteilt ein offenes Schloss, den öffentlichen Schlüssel. Jeder kann damit zusperren. Aufsperren kann nur sie, mit ihrem privaten Schlüssel, und der war nie unterwegs.",
      frage: { f: "Ein Fremder hat sich unterwegs Mias offenes Schloss kopiert. Was kann er damit tun?", a: ["Alle Nachrichten an Mia aufsperren", "Mias privaten Schlüssel nachbauen", "Selbst eine Kiste für Mia zusperren"], r: 2, w: "Der öffentliche Schlüssel sperrt nur zu. Der Fremde kann Mia also etwas schicken, aber nichts lesen. Darum darf ihn ruhig jeder haben." },
    },
  ],
  quellen: [
    ["BSI: Arten der Verschlüsselung", "https://www.bsi.bund.de/dok/6597616"],
    ["BSI: Verschlüsselt kommunizieren (englisch)", "https://www.bsi.bund.de/EN/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Onlinekommunikation/Verschluesselt-kommunizieren/verschluesselt-kommunizieren_node.html"],
    ["Uni Wuppertal, Spioncamp: Buchstabenhäufigkeit", "https://ddi.uni-wuppertal.de/fileadmin/informatikdidaktik/OER/Spioncamp/buchstabenhaeufigkeit-station.pdf"],
    ["Zahl der Möglichkeiten und Dauer: eigene Rechnung", ""],
  ],
};
