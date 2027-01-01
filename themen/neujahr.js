import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, grenze, zahl, T } from "../grafik.js";

const MONATE = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
export const karte = {
  id: "neujahr", kat: "geschichte", titel: "Warum beginnt das Jahr am 1. Jänner?", kurz: "Neujahr",
  deckel: `<rect x="34" y="34" width="132" height="146" rx="8" class="fp rand"/><path class="fa rand" d="M34 76V42a8 8 0 0 1 8-8H158a8 8 0 0 1 8 8V76Z"/><path class="lt sehrfett" d="M66 22V46M134 22V46"/><path class="fl" d="M88 100L112 90V160H98V108L88 112Z"/><path class="fc rand" d="M166 148V180H132Z"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Punkt auf der Bahn: g in Grad im Uhrzeigersinn, 0 ist oben
const ort = (cx, cy, r, g) => [cx + r * Math.sin((g * Math.PI) / 180), cy - r * Math.cos((g * Math.PI) / 180)];
const xy = (cx, cy, r, g) => ort(cx, cy, r, g).map((v) => v.toFixed(1)).join(" ");
const strecke = (cx, cy, r1, r2, g) => `M${xy(cx, cy, r1, g)}L${xy(cx, cy, r2, g)}`;
const erde = (r = 14) => `<circle r="${r}" class="fb rand"/><path class="fp" d="M${-r * 0.55} ${-r * 0.5}Q${-r * 0.1} ${-r * 0.8} ${r * 0.25} ${-r * 0.45}Q${r * 0.1} ${-r * 0.1} ${-r * 0.2} 0Q${-r * 0.5} 0 ${-r * 0.55} ${-r * 0.5}ZM${r * 0.1} ${r * 0.2}Q${r * 0.6} ${r * 0.05} ${r * 0.55} ${r * 0.4}Q${r * 0.3} ${r * 0.8} ${r * 0.1} ${r * 0.2}Z"/>`;
const sonne = (x, y, r = 20) => `<path class="lc dick" d="${Array.from({ length: 12 }, (_, i) => strecke(x, y, r + 4, r + 10, i * 30)).join("")}"/><circle cx="${x}" cy="${y}" r="${r}" class="fc rand"/>`;
const bahn = (x, y, r, b = 13) => `<circle cx="${x}" cy="${y}" r="${r + b}" class="fd rand"/><circle cx="${x}" cy="${y}" r="${r - b}" class="fgp rand"/>`;
const jahreszeiten = (x, y, r) => `${T(x, y - r + 38, "Winter", "klein mitte")}${T(x, y + r - 29, "Sommer", "klein mitte")}${T(x + r + 20, y + 4, "Frühling", "klein")}${T(x - r - 20, y + 4, "Herbst", "klein ende")}`;
const blatt = (x, y, b, h, id) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="7" class="fp rand"/><path class="fa rand" d="M${x} ${y + h * 0.28}V${y + 7}a7 7 0 0 1 7 -7H${x + b - 7}a7 7 0 0 1 7 7V${y + h * 0.28}Z"/><text id="${id}t" x="${x + b / 2}" y="${y + h * 0.66}" class="gross mitte"></text><text id="${id}m" x="${x + b / 2}" y="${y + h * 0.89}" class="klein mitte"></text>`;
// Neujahr im islamischen Kalender, gerechnet mit dem üblichen Rechenkalender (30 Jahre mit 11 Schalttagen)
const mondjahr = (h) => new Date((1948439.5 + (h - 1) * 354 + Math.floor((3 + 11 * h) / 30) - 2440587.5) * 864e5);
const imJahr = (d) => ((d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5 / 365.25) * 360;

export default {
  einstieg: "Die Erde dreht Runde um Runde um die Sonne, ganz ohne Anfang und Ende. Trotzdem knallt es genau am 1. Jänner. Wer hat das so festgelegt?",
  schaetz: { f: "1582 ließ der Papst Kalendertage ersatzlos streichen. Wie viele waren es?", min: 0, max: 60, schritt: 1, r: 10, e: "Tage", w: "Auf den 4. Oktober folgte gleich der 15. Warum das nötig war, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Warum beginnt das Jahr gerade im Jänner?",
      schritte: [
        {
          h: "Eine Runde hat keinen Anfang",
          t: ["Ein Jahr ist eine Runde der Erde um die Sonne. Stell dir eine Laufbahn im Kreis vor, auf der niemand eine Startlinie gemalt hat. Der Läufer rennt einfach immer weiter.",
            "Am Himmel gibt es also keinen Punkt, an dem ein neues Jahr beginnt. Irgendjemand muss die Linie hinmalen. Wohin, ist der Erde egal. Die Runde bleibt gleich lang, und die Jahreszeiten bleiben, wo sie sind."],
          g(el) {
            const s = bild(el, 340, 222, "Die Erde läuft auf einer runden Bahn um die Sonne, die Startlinie lässt sich verschieben", `${bahn(170, 111, 84)}${sonne(170, 111, 17)}${jahreszeiten(170, 111, 84)}<path id="l" class="la sehrfett"/><g id="e">${erde(12)}</g>`);
            const z = zeile(el);
            lauf(el, (t) => setze($(s, "#e"), { transform: `translate(${xy(170, 111, 84, 40 + t * 22)})` }));
            regler(el, { name: "Startlinie", min: 0, max: 11, wert: 0, text: (w) => `1. ${MONATE[w]}` }, (w) => { setze($(s, "#l"), { d: strecke(170, 111, 68, 100, w * 30) }); z.innerHTML = `Neujahr am <b>1. ${MONATE[w]}</b>: Die Runde dauert trotzdem gleich lang.`; });
            zeile(el, "Nicht im richtigen Größenverhältnis. Jahreszeiten wie bei uns auf der Nordhalbkugel.");
          },
        },
        {
          h: "Die erste Linie lag im März",
          t: ["Unser Kalender kommt von den alten Römern. Ihre Startlinie lag zuerst im März, im Frühling. Den Beweis sprichst du jedes Jahr aus, ohne es zu merken.",
            "Septem heißt auf Latein sieben, octo acht, novem neun und decem zehn. Der September war also der siebte Monat und der Dezember der zehnte. Heute passt das nicht mehr, weil später jemand die Linie verschoben hat. Die Namen sind geblieben."],
          g(el) {
            const cx = 170, cy = 120, alt = [["septem", 7], ["octo", 8], ["novem", 9], ["decem", 10]];
            const s = bild(el, 340, 240, "Bahn mit zwölf Monaten, die Startlinie lässt sich verschieben", `${MONATE.map((m, i) => { const a = i * 30, b = a + 30, [x, y] = ort(cx, cy, 92, a + 15), [u, v] = ort(cx, cy, 69, a + 15); return `<g class="m" aria-label="Jahr beginnt im ${m}"><path d="M${xy(cx, cy, 52, a)}L${xy(cx, cy, 110, a)}A110 110 0 0 1 ${xy(cx, cy, 110, b)}L${xy(cx, cy, 52, b)}A52 52 0 0 0 ${xy(cx, cy, 52, a)}Z" class="${i > 7 ? "fc" : "fd"} rand"/><text x="${x}" y="${y + 6}" class="mittel mitte fett ${i > 7 ? "aufc" : ""}"></text>${T(u, v + 4, m.slice(0, 3), `klein mitte ${i > 7 ? "aufc" : ""}`)}</g>`; }).join("")}<path id="l" class="la sehrfett"/>${alt.map(([w, n], i) => T(cx, 99 + i * 17, `${w} ${n}`, "klein mitte")).join("")}`);
            const z = zeile(el), nimm = (a) => {
              $$(s, ".m").forEach((g, i) => { g.children[1].textContent = ((i - a + 12) % 12) + 1; });
              setze($(s, "#l"), { d: strecke(cx, cy, 48, 116, a * 30) });
              z.innerHTML = a === 2 ? "<b>Passt!</b> Mit dem Start im März ist der September Nummer 7 und der Dezember Nummer 10." : `Start im ${MONATE[a]}: Der September ist Nummer <b>${((8 - a + 12) % 12) + 1}</b>, sein Name sagt aber sieben.`;
            };
            tippbar(s, ".m", nimm); nimm(0);
            zeile(el, "Tipp auf den Monat, mit dem das Jahr beginnen soll. Wann passen die Zahlen zu den Namen in der Mitte?");
          },
        },
        {
          h: "Neue Chefs, neues Jahr",
          t: ["Rom wurde von zwei gewählten Chefs regiert, den <b>Konsuln</b>. Nach einem Jahr war für sie Schluss, dann kamen zwei neue.",
            "Unsere Jahreszahlen gab es damals noch nicht. Man sagte einfach: das Jahr, in dem Marcus und Titus Konsuln waren. Ein neues Jahr begann also an dem Tag, an dem die Neuen anfingen. Ihr erster Arbeitstag war die Startlinie."],
          g(el) {
            const P = [["Marcus", "Titus"], ["Gaius", "Lucius"], ["Quintus", "Publius"], ["Aulus", "Sextus"]];
            const mann = (x) => `<g transform="translate(${x} 0)"><path class="fp rand" d="M-34 150C-36 100 -24 82 0 82S36 100 34 150Z"/><path class="toga" d="M-22 90C-6 96 20 118 30 150H8C0 124 -14 108 -30 104Z"/><circle cy="58" r="21" class="fp rand"/><path class="lt dick" d="M-7 57V59M7 57V59M-7 68Q0 73 7 68"/><path class="haar fl"/></g>`;
            const haar = ["M-21 56C-24 28 24 28 21 56C12 42 -12 42 -21 56Z", "M-22 58C-28 34 -8 28 0 34C10 26 28 36 22 58C18 46 6 46 0 42C-6 48 -18 46 -22 58Z", "M-21 52C-20 38 -12 34 -8 36C-10 42 -16 46 -21 52ZM21 52C20 38 12 34 8 36C10 42 16 46 21 52Z", "M-21 50C-18 30 18 30 21 50L14 44L8 48L0 43L-8 48L-14 44Z"];
            const s = bild(el, 340, 216, "Zwei Konsuln, darunter eine Tafel mit dem Namen des Jahres", `${mann(108)}${mann(232)}<rect x="30" y="150" width="280" height="62" rx="5" class="fd rand"/>${T(170, 172, "das Jahr von", "klein mitte")}<text id="n" x="170" y="198" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Amtsjahr", min: 1, max: 4, wert: 1, text: (w) => w }, (w) => {
              $$(s, ".haar").forEach((h, i) => setze(h, { d: haar[(w * 2 + i * 3 + 1) % 4] })); $$(s, ".toga").forEach((t) => setze(t, { class: `f${"abca"[w - 1]} rand toga` }));
              $(s, "#n").textContent = `${P[w - 1][0]} und ${P[w - 1][1]}`; z.innerHTML = w === 1 ? "Die beiden regieren ein Jahr lang. <b>Nach ihnen heißt es auch.</b>" : "Neue Konsuln treten an, also <b>beginnt ein neues Jahr</b>.";
            });
            zeile(el, "Die Namen sind nur Beispiele.");
          },
        },
        {
          h: "Ein Krieg verschiebt die Linie",
          t: ["153 vor Christus gab es einen Aufstand in Spanien. Ein neuer Konsul sollte mit dem Heer hin. Der Weg war weit, und sein Amt begann erst im März. Das wäre zu spät gewesen.",
            "Also ließ man die Konsuln einfach früher anfangen, schon am 1. Jänner. Und weil mit ihnen das Jahr begann, rutschte der Jahresanfang mit. Ursache war der Krieg, Neujahr im Jänner nur die Folge."],
          g(el) {
            const weg = Array.from({ length: 31 }, (_, i) => [180 + 120 * Math.cos((i * Math.PI) / 30), 148 - 92 * Math.sin((i * Math.PI) / 30)]);
            const L = weg.slice(1).map((p, i) => Math.hypot(p[0] - weg[i][0], p[1] - weg[i][1])), ges = L.reduce((a, b) => a + b);
            const auf = (q) => { let d = Math.min(1, Math.max(0, q)) * ges; for (let i = 0; i < L.length; i++) { if (d <= L[i] + 1e-6) return weg[i].map((v, k) => v + ((weg[i + 1][k] - v) * d) / L[i]); d -= L[i]; } return weg.at(-1); };
            const helm = (k) => `<path class="f${k} rand" d="M-15 -14C-12 -32 12 -32 15 -14L9 -14C6 -22 -6 -22 -9 -14Z"/><path class="fp rand" d="M-12 11V-3C-12 -18 12 -18 12 -3V11L5 13V1H-5V13Z"/>`;
            const s = bild(el, 340, 196, "Weg von Rom nach Spanien mit zwei Heeren", `<path class="ld sehrfett" d="M${weg.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}"/><circle cx="300" cy="148" r="9" class="fl"/><circle cx="60" cy="148" r="9" class="fl"/>${T(300, 180, "Rom", "mitte fett")}${T(60, 180, "Spanien", "mitte fett")}<g id="b">${helm("b")}</g><g id="a">${helm("a")}</g>`);
            const z = zeile(el);
            regler(el, { name: "Monat", min: 0, max: 5, schritt: 0.5, wert: 1, text: (w) => `${w % 1 ? "Mitte" : "Anfang"} ${MONATE[Math.floor(w)]}` }, (w) => {
              const a = auf(w / 2.5), b = auf((w - 2.5) / 2.5), neben = (q) => 13 * Math.abs(1 - 2 * grenze(q, 0, 1)); setze($(s, "#a"), { transform: `translate(${(a[0] - neben(w / 2.5)).toFixed(1)} ${a[1].toFixed(1)})` }); setze($(s, "#b"), { transform: `translate(${(b[0] + neben((w - 2.5) / 2.5)).toFixed(1)} ${b[1].toFixed(1)})` });
              z.innerHTML = w === 0 ? "Beide stehen noch in Rom. Einer darf <b>gleich los</b>, der andere erst im März." : w < 2.5 ? "Wer im <b>Jänner</b> starten darf, ist schon unterwegs. Der andere wartet noch in Rom." : w < 5 ? "Der frühe Starter ist <b>da</b>. Wer erst im März beginnt, ist noch nicht dort." : "Erst jetzt sind <b>beide</b> da.";
            });
            zeile(el, "Nur ein Sinnbild. Wie lange der Marsch wirklich dauerte, zeigt es nicht.");
          },
        },
        {
          h: "Warum es beim Jänner blieb",
          t: ["Als Julius Caesar später den Kalender neu ordnete, behielt er den 1. Jänner als Start bei. Trotzdem malten viele Länder im Mittelalter ihre eigene Linie, zum Beispiel zu Weihnachten oder im März.",
            "Das war mühsam: Derselbe Tag gehörte hier schon zum neuen Jahr und dort noch zum alten. Ab dem 16. Jahrhundert setzte sich der 1. Jänner durch. Nicht, weil er richtiger ist, sondern weil eine gemeinsame Linie praktisch ist."],
          g(el) {
            const x = [60, 170, 280], beginn = [[5, "Weihnachten"], [12, "1. Jänner"], [95, "25. März"]];
            const turm = (i) => `<path class="f${"cba"[i]} rand" d="M${x[i] - 30} 58L${x[i]} 16L${x[i] + 30} 58Z"/><path class="fp rand" d="M${x[i] - 42} 58H${x[i] + 42}V146H${x[i] - 42}Z"/><path class="fd rand" d="M${x[i] - 11} 146V122a11 11 0 0 1 22 0V146Z"/><text id="j${i}" x="${x[i]}" y="92" class="gross mitte"></text>${T(x[i], 166, "Neujahr:", "klein mitte")}${T(x[i], 182, beginn[i][1], "klein mitte fett")}`;
            const s = bild(el, 340, 190, "Drei Städte mit verschiedenem Jahresbeginn zeigen verschiedene Jahreszahlen", `<path class="lt" d="M4 146H336"/>${[0, 1, 2].map(turm).join("")}`);
            const z = zeile(el), tag = (w) => new Date(Date.UTC(1499, 11, 20 + w));
            regler(el, { name: "Datum", min: 0, max: 100, schritt: 5, wert: 40, text: (w) => `${tag(w).getUTCDate()}. ${MONATE[tag(w).getUTCMonth()]}` }, (w) => {
              const n = beginn.filter(([b], i) => { const neu = w >= b; $(s, `#j${i}`).textContent = neu ? 1500 : 1499; return neu; }).length;
              z.innerHTML = n === 0 ? "Noch sind sich alle einig." : n === 3 ? "Jetzt schreiben wieder alle <b>dieselbe Jahreszahl</b>." : "Derselbe Tag, aber <b>zwei verschiedene Jahreszahlen</b>.";
            });
            zeile(el, "Drei erfundene Städte. Solche Jahresanfänge gab es aber wirklich.");
          },
        },
      ],
      merk: "Ein Jahr ist eine Runde ohne Anfang, die Startlinie ziehen Menschen. Die Römer zogen sie am 1. Jänner, weil ihre neuen Chefs wegen eines Krieges früher anfangen mussten.",
      frage: { f: "Angenommen, alle Länder feiern Neujahr ab sofort am 1. Juni. Was ändert sich an den Jahreszeiten?", a: ["Der Sommer kommt später", "Der Winter wird kürzer", "Gar nichts"], r: 2, w: "Die Erde läuft ihre Runde wie bisher. Nur die Startlinie ist woanders, also zählen wir die Jahre ab einem anderen Tag." },
    },
    {
      titel: "Wozu gibt es Schaltjahre?",
      schritte: [
        {
          h: "Tag und Jahr sind zwei verschiedene Dinge",
          t: ["In Teil 1 war das Jahr eine Runde um die Sonne. Die Erde macht aber zwei Bewegungen gleichzeitig. Sie dreht sich um sich selbst wie ein Kreisel, das ist ein Tag. Und sie läuft ihre Runde, das ist ein Jahr.",
            "Die beiden haben nichts miteinander zu tun. Warum sollte die Runde also genau dann fertig sein, wenn gerade ein Tag zu Ende geht? Ist sie auch nicht. Und das ist das Problem mit dem Kalender."],
          g(el) {
            const s = bild(el, 340, 214, "Die Erde dreht sich um sich selbst oder läuft um die Sonne", `<circle cx="170" cy="107" r="84" class="ld"/>${sonne(170, 107, 24)}<path id="l" class="la sehrfett" d="${strecke(170, 107, 70, 98, 0)}"/><g id="e"><g id="d">${erde(18)}<path class="fa rand voll" d="M-5 -18V-26L0 -32L5 -26V-18Z"/></g></g>`);
            const z = zeile(el);
            let was = 0, start = null;
            const mal = (t) => { start ??= t; const q = t - start; setze($(s, "#e"), { transform: `translate(${xy(170, 107, 84, was ? 90 + q * 45 : 90)})` }); setze($(s, "#d"), { transform: `rotate(${was ? 0 : (q * 60 - 90) % 360})` }); };
            lauf(el, mal);
            wahl(el, ["Ein Tag", "Ein Jahr"], (i) => { was = i; start = null; z.innerHTML = i ? "Die Erde <b>läuft</b> einmal um die Sonne herum: ein Jahr." : "Die Erde <b>dreht sich</b> einmal. Das kleine Haus schaut einmal zur Sonne und einmal weg: ein Tag."; });
            zeile(el, "Hier einzeln gezeigt. In Wirklichkeit passiert beides zugleich.");
          },
        },
        {
          h: "Zu Silvester fehlt noch ein Stück",
          t: ["Nach 365 Tagen sagt der Kalender: Prosit Neujahr. Die Erde ist da aber noch nicht über der Startlinie. Sie braucht noch knapp sechs Stunden, also ungefähr einen Vierteltag.",
            "Ein Vierteltag klingt harmlos. Aber der Kalender wartet nicht, er beginnt sofort mit dem nächsten Jahr. Darum kommt jedes Mal wieder ein Viertel dazu. Nach vier Jahren liegt die Erde schon einen ganzen Tag zurück."],
          g(el) {
            const s = bild(el, 340, 150, "Zielgerade: Die Erde liegt hinter der Startlinie zurück", `<g class="zu"></g><rect x="-10" y="52" width="360" height="56" class="fd rand"/><g id="v"></g><path class="la sehrfett" d="M296 44V116"/>${T(296, 34, "Startlinie", "klein mitte fett")}<g id="e">${erde(20)}</g><text id="t" x="196" y="138" class="mitte fett"></text>`);
            const z = zeile(el), w4 = ["", "¼", "½", "¾", "1"];
            regler(el, { name: "Vergangene Jahre", min: 0, max: 4, wert: 1, text: (w) => w }, (w) => {
              $(s, "#v").innerHTML = Array.from({ length: w }, (_, i) => `<rect x="${246 - i * 50}" y="58" width="50" height="44" class="fc rand"/>${T(271 - i * 50, 86, "¼", "mittel mitte aufc")}`).join("");
              setze($(s, "#e"), { transform: `translate(${296 - w * 50 - (w ? 22 : 0)} 80)` }); $(s, "#t").textContent = w ? `es fehlt ${w4[w]} Tag` : "";
              z.innerHTML = w === 0 ? "Kalender und Erde starten <b>gemeinsam</b>." : w === 4 ? "Nach vier Jahren fehlt <b>ein ganzer Tag</b>." : `Der Kalender feiert schon, die Erde braucht noch <b>${["", "einen Vierteltag", "einen halben Tag", "drei Vierteltage"][w]}</b>.`;
            });
          },
        },
        {
          h: "Sonst wäre Neujahr irgendwann im Sommer",
          t: ["Na und, könnte man sagen. In einem Menschenleben merkt man davon auch wenig. Aber der Fehler hört nie auf.",
            "Ohne Gegenmittel käme der 1. Jänner jedes Jahr ein bisschen zu früh. Erst läge er im Herbst und nach rund 750 Jahren mitten im Sommer. Kein Bauer könnte sich mehr darauf verlassen, dass im April Frühling ist."],
          g(el) {
            const s = bild(el, 340, 214, "Ein Baum in der jeweiligen Jahreszeit, daneben das Kalenderblatt 1. Jänner", `<g id="b"></g><path id="g" class="rand" d="M6 186H334V208H6Z"/><path class="fl" d="M106 188L112 128L82 96L88 92L114 116L116 78H123L124 112L150 88L156 93L128 128L134 188Z"/><g id="v"></g>${blatt(226, 50, 88, 104, "k")}`);
            const z = zeile(el), krone = [[120, 62, 34], [84, 86, 30], [156, 86, 30], [102, 44, 24], [140, 44, 24]], P = [[96, 50], [124, 36], [150, 58], [76, 84], [110, 76], [142, 84], [168, 90], [122, 62]];
            $(s, "#kt").textContent = "1."; $(s, "#km").textContent = "Jänner";
            regler(el, { name: "Jahre ohne Schalttag", min: 0, max: 1500, schritt: 50, wert: 0, text: (w) => zahl(w) }, (w) => {
              const d = new Date(Date.UTC(2001, 0, 1) - Math.round(w * 0.2422) * 864e5), m = d.getUTCMonth(), q = m === 11 || m < 2 ? 0 : m < 5 ? 1 : m < 8 ? 2 : 3;
              $(s, "#b").innerHTML = q ? krone.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="f${["", "p", "b", "c"][q]} ${q === 1 ? "rand" : ""}"/>`).join("") : "";
              $(s, "#v").innerHTML = q === 0 ? [[30, 40], [70, 20], [60, 130], [170, 30], [196, 110], [150, 150], [24, 160]].map(([x, y]) => `<path class="lb dick" d="M${x - 6} ${y}H${x + 6}M${x - 3} ${y - 5}L${x + 3} ${y + 5}M${x + 3} ${y - 5}L${x - 3} ${y + 5}"/>`).join("") : q === 3 ? [[40, 150], [66, 178], [170, 160], [196, 180], [90, 166]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="5" class="fc rand voll" transform="rotate(${x % 60} ${x} ${y})"/>`).join("") : P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${q === 1 ? 5 : 7}" class="f${q === 1 ? "c" : "a"} rand voll"/>`).join("");
              setze($(s, "#g"), { class: `f${q ? "d" : "p"} rand` });
              z.innerHTML = w === 0 ? "Der 1. Jänner liegt <b>mitten im Winter</b>, wie wir es kennen." : `Der Kalender sagt 1. Jänner, draußen ist es wie am <b>${d.getUTCDate()}. ${MONATE[m]}</b>.`;
            });
            zeile(el, "Eigene Rechnung: Ohne Schalttag verrutscht der Kalender um 0,2422 Tage pro Jahr.");
          },
        },
        {
          h: "Ein Tag Pause, und alles passt wieder",
          t: ["Die Lösung ist verblüffend einfach. Sobald vier Vierteltage beisammen sind, legt der Kalender einen Tag Pause ein und lässt die Erde aufholen.",
            "Dieser zusätzliche Tag ist der 29. Februar, der <b>Schalttag</b>. Das Jahr hat dann 366 Tage und heißt <b>Schaltjahr</b>. Caesar hat diese Regel eingeführt. Der Schalttag ist also kein Geschenk, sondern die Summe der vier kleinen Stücke, die vorher gefehlt haben."],
          g(el) {
            const s = bild(el, 340, 196, "Zielgerade mit und ohne Schalttag", `<g class="zu"></g><rect x="-10" y="112" width="360" height="52" class="fd rand"/><g id="v"></g><path class="la sehrfett" d="M312 104V172"/><g id="e">${erde(18)}</g><g id="p">${blatt(20, 8, 72, 84, "k")}</g><text id="t" x="308" y="190" class="klein ende"></text>`);
            const z = zeile(el); let mit = 1, j = 3;
            $(s, "#kt").textContent = "29."; $(s, "#km").textContent = "Februar";
            const mal = () => {
              const n = mit ? j % 4 : j, B = 21, pause = mit && j > 0 && j % 4 === 0;
              $(s, "#v").innerHTML = Array.from({ length: n }, (_, i) => `<rect x="${312 - (i + 1) * B}" y="118" width="${B}" height="40" class="fc rand"/>`).join("");
              setze($(s, "#e"), { transform: `translate(${312 - n * B - (n ? 20 : 0)} 138)` }); setze($(s, "#p"), { opacity: pause ? 1 : 0 });
              $(s, "#t").textContent = n ? `${n} ${n === 1 ? "Vierteltag fehlt" : "Vierteltage fehlen"}` : "";
              z.innerHTML = pause ? "<b>Schalttag.</b> Der Kalender wartet einen Tag, die Erde holt auf." : mit ? (n ? "Die Stücke sammeln sich an. <b>Höchstens bis vier</b>, dann kommt die Pause." : "Kalender und Erde starten <b>gemeinsam</b>.") : n > 3 ? "Ohne Schalttag wird der Rückstand <b>immer größer</b>." : "Am Anfang fällt es <b>kaum auf</b>.";
            };
            wahl(el, ["Mit Schalttag", "Ohne"], (i) => { mit = !i; mal(); });
            regler(el, { name: "Vergangene Jahre", min: 0, max: 12, wert: 3, text: (w) => w }, (w) => { j = w; mal(); });
            zeile(el, "Jedes Kästchen ist ein Vierteltag.");
          },
        },
        {
          h: "Ganz genau ist es kein Viertel",
          t: ["Eigentlich fehlen pro Jahr nicht sechs Stunden, sondern elf Minuten weniger. Die Pause ist also eine Spur zu lang. Nach vielen Jahrhunderten hinkte der Kalender dadurch zehn Tage nach. Papst Gregor ließ sie 1582 einfach überspringen.",
            "Seither lässt man ab und zu einen Schalttag aus, und zwar in den vollen Hunderterjahren. Nur jedes vierte davon behält ihn. 2000 war ein Schaltjahr, 2100 wird keines sein."],
          g(el) {
            const J = [1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500];
            const s = bild(el, 340, 196, "Acht Kalenderblätter für volle Hunderterjahre, nur zwei haben einen 29. Februar", J.map((j, i) => { const x = 8 + (i % 4) * 83, y = 6 + Math.floor(i / 4) * 96, ja = j % 400 === 0; return `<g class="b" aria-label="${j}"><rect x="${x}" y="${y}" width="74" height="86" rx="7"/><path class="fa rand" d="M${x} ${y + 24}V${y + 7}a7 7 0 0 1 7 -7H${x + 67}a7 7 0 0 1 7 7V${y + 24}Z"/>${T(x + 37, y + 17, j, "mitte fett aufa")}<g opacity="${ja ? 1 : 0.18}">${T(x + 37, y + 56, "29.", "gross mitte")}${T(x + 37, y + 75, "Februar", "klein mitte")}</g>${ja ? "" : `<path class="la fett" d="M${x + 14} ${y + 74}L${x + 60} ${y + 36}"/>`}</g>`; }).join(""));
            const z = zeile(el), nimm = (i) => { $$(s, ".b").forEach((g, k) => setze(g.children[0], { class: `f${k === i ? "d" : "p"} rand ${k === i ? "dick" : ""}` })); z.innerHTML = J[i] % 400 ? `<b>${J[i]}</b> lässt sich nicht durch 400 teilen: Der Schalttag fällt aus.` : `<b>${J[i]}</b> lässt sich durch 400 teilen: Der Schalttag bleibt.`; };
            tippbar(s, ".b", nimm); nimm(3);
            zeile(el, "Tipp die Jahre an. In allen anderen Jahren gilt: durch 4 teilbar heißt Schaltjahr.");
          },
        },
      ],
      merk: "Die Erde braucht für ihre Runde 365 Tage und knapp einen Vierteltag. Alle vier Jahre holt ein Schalttag das Fehlende nach, damit Kalender und Jahreszeiten zusammenbleiben.",
      frage: { f: "Auf einem erfundenen Planeten dauert ein Jahr 100 Tage und genau einen halben. Wie oft braucht man dort einen Schalttag?", a: ["Jedes Jahr", "Alle zwei Jahre", "Alle vier Jahre"], r: 1, w: "Jedes Jahr fehlt ein halber Tag. Nach zwei Jahren ist ein ganzer beisammen, den man einschieben kann. Alle vier Jahre stimmt nur, wenn es Viertel sind." },
    },
    {
      titel: "Warum feiern andere an einem anderen Tag?",
      schritte: [
        {
          h: "Den Mond kann jeder ablesen",
          t: ["In Teil 1 und 2 ging es um die Runde der Erde. Nur sieht man ihr nicht an, wie weit sie schon ist. Dem Mond schon: Er wird voll, nimmt ab, verschwindet und wird wieder voll. Dafür braucht er immer rund neunundzwanzigeinhalb Tage.",
            "So eine Runde des Mondes kann jeder mitzählen, ganz ohne Schule und Uhr. Viele Völker haben ihre Zeit deshalb in Monden gemessen. Im Wort Monat steckt der Mond heute noch drin."],
          g(el) {
            const s = bild(el, 340, 176, "Der Mond wird im Lauf von 29,5 Tagen voll und wieder dunkel", `<rect width="340" height="176" rx="8" class="fnacht"/>${[[30, 30], [70, 120], [300, 40], [270, 140], [40, 80], [312, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" class="fp"/>`).join("")}<circle cx="170" cy="88" r="62" class="lp"/><path id="m" class="fc"/>`);
            const z = zeile(el);
            regler(el, { name: "Tag", min: 0, max: 29.5, schritt: 0.5, wert: 5, text: (w) => zahl(w, w % 1 ? 1 : 0) }, (w) => {
              const p = (w / 29.5) * 2 * Math.PI, k = Math.cos(p), zu = w <= 14.75, r = 62, e = Math.max(0.01, Math.abs(k) * r);
              setze($(s, "#m"), { d: `M170 26A${r} ${r} 0 0 ${zu ? 1 : 0} 170 150A${e} ${r} 0 0 ${(k > 0) === zu ? 0 : 1} 170 26Z` });
              z.innerHTML = w < 1 ? "<b>Neumond:</b> Der Mond ist nicht zu sehen. Das Zählen beginnt." : w < 13.5 ? "Der Mond <b>wird größer</b>." : w < 16 ? "<b>Vollmond.</b> Die Hälfte ist geschafft." : w < 28.5 ? "Der Mond <b>wird kleiner</b>." : "Wieder <b>Neumond</b>. Ein Mond ist vorbei, der nächste beginnt.";
            });
          },
        },
        {
          h: "Zwölf Monde sind kürzer als ein Jahr",
          t: ["Jetzt kommt der Haken. Zwölf Monde dauern zusammen 354 Tage. Die Erde braucht für ihre Runde um die Sonne aber rund 365. Zwölf Monde sind also elf Tage zu kurz, dreizehn wären viel zu lang.",
            "Es geht sich einfach nicht aus. Jeder Kalender muss sich entscheiden, wem er folgt. Unserer folgt der Sonne und pfeift auf den Mond. Darum heißt er <b>Sonnenkalender</b>, und der Vollmond fällt bei uns auf irgendein Datum."],
          g(el) {
            const s = bild(el, 340, 236, "Auf der Jahresbahn werden Monde aneinandergereiht", `${bahn(170, 120, 88, 18)}${sonne(170, 120, 24)}<g id="m" class="voll"></g><path class="la sehrfett" d="${strecke(170, 120, 64, 114, 0)}"/>`);
            const z = zeile(el);
            regler(el, { name: "Gezählte Monde", min: 0, max: 13, wert: 9, text: (w) => w }, (w) => {
              const g = (29.53 / 365.24) * 360;
              $(s, "#m").innerHTML = Array.from({ length: w }, (_, i) => { const von = i * g, bis = (i + 1) * g; return `<path class="f${i === 12 ? "a" : "b"} rand" d="M${xy(170, 120, 78, von)}A78 78 0 0 1 ${xy(170, 120, 78, bis)}L${xy(170, 120, 98, bis)}A98 98 0 0 0 ${xy(170, 120, 98, von)}Z"/><circle cx="${ort(170, 120, 88, (von + bis) / 2)[0].toFixed(1)}" cy="${ort(170, 120, 88, (von + bis) / 2)[1].toFixed(1)}" r="8" class="fc rand"/>`; }).join("");
              const t = Math.round(w * 29.53); z.innerHTML = w < 12 ? `${w} ${w === 1 ? "Mond" : "Monde"}, das sind rund ${t} Tage. Noch ein Stück bis zur Startlinie.` : w === 12 ? "<b>Zwölf Monde:</b> Bis zur Startlinie fehlen <b>11 Tage</b>." : "<b>Dreizehn Monde:</b> Jetzt ist man <b>19 Tage</b> zu weit.";
            });
            zeile(el, "Jedes Feld mit Mond ist einmal Neumond bis Neumond.");
          },
        },
        {
          h: "Wer nur dem Mond folgt, wandert",
          t: ["Im islamischen Kalender zählt nur der Mond. Ein Jahr hat dort immer genau zwölf Monde, fertig. So etwas heißt <b>Mondkalender</b>.",
            "Weil zwölf Monde elf Tage kürzer sind als eine Runde um die Sonne, kommt das neue Jahr bei uns jedes Mal elf Tage früher. So wandern Neujahr und alle Feste durch sämtliche Jahreszeiten. Auch der Fastenmonat Ramadan ist einmal im Winter und Jahre später im Sommer. Das ist kein Fehler, sondern so gewollt."],
          g(el) {
            const s = bild(el, 340, 222, "Das islamische Neujahr wandert auf der Jahresbahn rückwärts", `${bahn(170, 111, 84)}${jahreszeiten(170, 111, 84)}<path class="la sehrfett" d="${strecke(170, 111, 68, 100, 0)}"/><g id="s"></g><g id="m"><circle r="17" class="fnacht rand"/><path class="fc" d="M5 -11A12 12 0 1 0 5 11A14 14 0 0 1 5 -11Z"/></g><text id="j" x="170" y="119" class="gross mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Jahr", min: 0, max: 33, wert: 0, text: (k) => mondjahr(1449 + k).getUTCFullYear() }, (k) => {
              const d = mondjahr(1449 + k);
              setze($(s, "#m"), { transform: `translate(${xy(170, 111, 84, imJahr(d))})` }); $(s, "#j").textContent = d.getUTCFullYear();
              $(s, "#s").innerHTML = Array.from({ length: k }, (_, i) => { const [x, y] = ort(170, 111, 84, imJahr(mondjahr(1449 + i))); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="fc rand voll"/>`; }).join("");
              z.innerHTML = `Das islamische Jahr beginnt ungefähr am <b>${d.getUTCDate()}. ${MONATE[d.getUTCMonth()]} ${d.getUTCFullYear()}</b>.${k > 31 ? " Nach rund 33 Jahren ist die Runde voll." : ""}`;
            });
            zeile(el, "Der Strich oben ist unser Neujahr. Selbst gerechnet, der echte Termin kann um ein bis zwei Tage abweichen.");
          },
        },
        {
          h: "Wer beidem folgt, schiebt einen Mond ein",
          t: ["Der traditionelle chinesische Kalender will beides: Monate nach dem Mond, aber Neujahr soll in derselben Jahreszeit bleiben. Der Trick ist derselbe wie beim Schalttag, nur größer. Sind genug fehlende Tage beisammen, schiebt man einen ganzen dreizehnten Mond ein, den <b>Schaltmonat</b>.",
            "So springt Neujahr hin und her, bleibt aber ungefähr zwischen 21. Jänner und 20. Februar. 2027 fällt es auf den 6. Februar."],
          g(el) {
            const D = [[2026, 48], [2027, 37], [2028, 26], [2029, 44], [2030, 34], [2031, 23], [2032, 42], [2033, 31], [2034, 50], [2035, 39]], X = (d) => 22 + (d - 21) * 9.9;
            const laterne = `<path class="lt dick" d="M0 -40V-26M0 24V38M-5 26V34M5 26V34"/><ellipse rx="24" ry="22" class="fa rand"/><path class="lt" d="M0 -22V22M-11 -19Q-17 0 -11 19M11 -19Q17 0 11 19"/><path class="fc rand" d="M-11 -27H11V-20H-11ZM-11 20H11V27H-11Z"/>`;
            const s = bild(el, 340, 196, "Eine Laterne springt zwischen Ende Jänner und Ende Februar hin und her", `<rect x="12" y="142" width="316" height="22" rx="5" class="fd rand"/><path class="lt" d="${[21, 26, 32, 37, 42, 47, 51].map((d) => `M${X(d)} 142V150`).join("")}"/><path id="b" class="lt dick punktiert"/><g id="v" opacity=".3">${laterne}</g><g id="l">${laterne}</g>${T(X(21) - 8, 184, "21. Jänner", "klein")}${T(X(51) + 8, 184, "20. Februar", "klein ende")}<text id="t" x="170" y="22" class="mitte fett"></text>`);
            const z = zeile(el), tag = (d) => (d > 31 ? `${d - 31}. Februar` : `${d}. Jänner`);
            regler(el, { name: "Jahr", min: 1, max: 9, wert: 1, text: (i) => D[i][0] }, (i) => {
              const [j, d] = D[i], a = D[i - 1][1], dazu = d > a;
              setze($(s, "#l"), { transform: `translate(${X(d)} 100)` }); setze($(s, "#v"), { transform: `translate(${X(a)} 100)` });
              setze($(s, "#b"), { d: `M${X(a)} 56Q${(X(a) + X(d)) / 2} ${30} ${X(d)} 54` });
              $(s, "#t").textContent = dazu ? "13 Monde seit dem letzten Mal" : "12 Monde seit dem letzten Mal";
              z.innerHTML = `Neujahr am <b>${tag(d)} ${j}</b>. ${dazu ? `Ein Schaltmonat war dabei, also <b>${d - a} Tage später</b> als zuletzt.` : `Nur zwölf Monde, also <b>${a - d} Tage früher</b> als zuletzt.`}`;
            });
            zeile(el, "Die blasse Laterne zeigt das Jahr davor.");
          },
        },
      ],
      paare: [["Sonnenkalender", "Folgt der Runde der Erde, der Mond ist egal"], ["Mondkalender", "Immer zwölf Monde, Neujahr wandert"], ["Schalttag", "Sammelt vier Vierteltage ein"], ["Schaltmonat", "Ein dreizehnter Mond hält die Jahreszeit fest"]],
      merk: "Wann das Jahr beginnt, hängt davon ab, was man zählt. Zwölf Monde sind elf Tage kürzer als eine Runde um die Sonne, deshalb wandert Neujahr in anderen Kalendern.",
      frage: { f: "Ein Fest richtet sich nur nach dem Mond und fällt heuer in den Hochsommer. Wann ist es in etwa 16 Jahren?", a: ["Ungefähr im Winter", "Wieder im Hochsommer", "Das lässt sich nicht sagen"], r: 0, w: "Jedes Jahr kommt es elf Tage früher. Nach 16 Jahren sind das rund 175 Tage, also etwa ein halbes Jahr." },
    },
  ],
  quellen: [
    ["Planet Wissen: Eckdaten zur Kalendergeschichte", "https://www.planet-wissen.de/gesellschaft/ordnungssysteme/kalender/pwieeckdatenzurkalendergeschichte100.html"],
    ["Universität Rostock: Merkblatt Historische Chronologie", "https://www.geschichte.uni-rostock.de/storages/uni-rostock/Alle_PHF/HI/Studium/Starthilfe/Downloadbereich/2025/Merkblatt-Historische-Chronologie_2025.pdf"],
    ["History.com: New Year in Ancient Rome", "https://www.history.com/articles/new-year-march-ancient-rome"],
    ["Spektrum: Die Kalenderreform von 1582", "https://www.spektrum.de/news/die-reform-des-kalenders-im-jahr-1572/2333796"],
    ["StudyCLI: Chinesische Feiertage 2027", "https://studycli.org/de/chinese-holidays/2027/"],
    ["Verschiebung der Jahreszeiten, Monde pro Jahr, islamische und chinesische Neujahrstermine: eigene Rechnung", ""],
  ],
};
