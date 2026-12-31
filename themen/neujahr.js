import { $, $$, bild, zeile, regler, wahl, setze, zahl, T } from "../grafik.js";

const MONATE = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const heuer = new Date().getFullYear();

export default {
  einstieg: "Mitten im Winter, kein besonderer Sonnenstand, keine Ernte. Dass das Jahr gerade am 1. Jänner anfängt, haben wir römischen Beamten zu verdanken.",
  schritte: [
    {
      h: "Früher begann das Jahr im März",
      t: ["Im alten Rom startete das Jahr im Frühling, mit dem März. Vier Monatsnamen verraten das bis heute: Septem, octo, novem und decem heißen auf Latein sieben, acht, neun und zehn.",
        "Der September war also wirklich der siebte Monat und der Dezember der zehnte. Seit das Jahr im Jänner beginnt, stimmen die Namen nicht mehr."],
      g(el) {
        const s = bild(el, 340, 196, "Zwölf Monate mit ihrer Nummer", MONATE.map((m, i) => {
          const x = 8 + (i % 4) * 82, y = 6 + Math.floor(i / 4) * 63, alt = i >= 8;
          return `<rect x="${x}" y="${y}" width="78" height="58" rx="5" class="${alt ? "fa" : "fd"} rand"/><text id="n${i}" x="${x + 39}" y="${y + 30}" class="gross mitte ${alt ? "aufa" : ""}"></text>${T(x + 39, y + 48, m, `klein mitte ${alt ? "aufa" : ""}`)}`;
        }).join(""));
        const z = zeile(el);
        wahl(el, ["Zählen ab Jänner", "Zählen ab März"], (w) => {
          MONATE.forEach((_, i) => { $(s, `#n${i}`).textContent = w ? ((i + 10) % 12) + 1 : i + 1; });
          z.innerHTML = w ? "September = <b>7</b>, Oktober = <b>8</b>, November = <b>9</b>, Dezember = <b>10</b>. Passt!" : "Der „siebte“ Monat ist heute die Nummer <b>9</b>.";
        });
      },
    },
    {
      h: "Ein Krieg verschiebt den Anfang",
      t: ["In Rom begann das Jahr mit dem Amtsantritt der beiden Konsuln. 153 vor Christus gab es einen Aufstand in Spanien, und der neue Konsul sollte rechtzeitig zum Feldzug bereit sein. Also trat er schon am 1. Jänner an statt im März.",
        "Dabei blieb es, aber nicht überall. Im Mittelalter feierten manche Länder Neujahr zu Ostern oder zu Weihnachten. Endgültig setzte sich der 1. Jänner erst ab dem 16. Jahrhundert durch."],
      g(el) {
        const p = [["153 v. Chr.", "Die Konsuln treten erstmals am 1. Jänner an."], ["45 v. Chr.", "Caesars neuer Kalender startet, mit dem 1. Jänner als Jahresbeginn."], ["Mittelalter", "Je nach Land beginnt das Jahr zu Ostern, zu Weihnachten oder im März."], ["1564", "Bis dahin beginnt das Jahr in Frankreich noch zu Ostern."], ["1582", "Papst Gregor XIII. reformiert den Kalender."]];
        const x = (i) => 30 + i * 70;
        const s = bild(el, 340, 92, "Zeitleiste von 153 vor Christus bis 1582", `<path class="lt" d="M10 38H330"/>${p.map((_, i) => `<circle cx="${x(i)}" cy="38" r="9" class="fd rand punkt"/>`).join("")}<path id="z" class="fa" d="M-9 -26H9L0 -12Z"/>${T(30, 72, "153 v. Chr.", "klein")}${T(310, 72, "1582", "klein mitte")}`);
        const z = zeile(el);
        regler(el, { name: "Zeitleiste", min: 0, max: 4, wert: 0, text: (i) => p[i][0] }, (i) => {
          $$(s, ".punkt").forEach((c, j) => c.setAttribute("class", `${j <= i ? "fa" : "fd"} rand punkt`));
          setze($(s, "#z"), { transform: `translate(${x(i)} 38)` });
          z.innerHTML = `<b>${p[i][0]}:</b> ${p[i][1]}`;
        });
      },
    },
    {
      h: "Elf Minuten zu viel",
      t: ["Caesars Kalender hatte 365 Tage und alle vier Jahre einen Schalttag, im Schnitt also 365,25 Tage. Die Erde braucht aber nur rund 365,2422 Tage um die Sonne. Das sind elf Minuten weniger.",
        "Klingt harmlos, summiert sich aber. Um 1580 kam der Frühling schon zehn Tage zu früh. Papst Gregor XIII. ließ deshalb zehn Tage streichen: Auf den 4. Oktober 1582 folgte gleich der 15."],
      g(el) {
        const s = bild(el, 340, 128, "Kalenderblatt mit dem tatsächlichen Frühlingsbeginn", `
          ${Array.from({ length: 14 }, (_, i) => `<rect x="${10 + i * 23}" y="46" width="21" height="34" rx="3" class="fd rand tag"/>${T(20.5 + i * 23, 68, 9 + i, "klein mitte")}`).join("")}
          ${T(10, 104, "März laut Kalender", "klein")}<g id="f"><path class="fb" d="M-8 0H8L0 14Z"/>${T(0, -7, "Frühling", "klein mitte")}</g>`);
        const z = zeile(el);
        regler(el, { name: "Jahr", min: 325, max: 1582, wert: 325, text: (w) => w }, (w) => {
          const d = (w - 325) * 0.0078, x = 10 + 23 * (21 - d - 9) + 10.5;
          setze($(s, "#f"), { transform: `translate(${Math.min(306, x)} 28)` });
          z.innerHTML = w === 1582 ? "Kalender und Sonne liegen <b>10 Tage</b> auseinander. Zeit für eine Reform." : `Der Kalender hinkt <b>${zahl(d, 1)} Tage</b> nach.`;
        });
      },
    },
    {
      h: "Wann ist ein Schaltjahr?",
      t: ["Damit es nicht wieder auseinanderläuft, gilt seither eine genauere Regel. Durch 4 teilbar heißt Schaltjahr. Volle Hunderter zählen aber nicht, außer sie sind auch durch 400 teilbar.",
        "So hat das Jahr im Schnitt 365,2425 Tage. Der Rest ist so klein, dass er erst nach rund 3000 Jahren einen ganzen Tag ausmacht."],
      g(el) {
        const r = [["durch 4 teilbar?", 4], ["durch 100 teilbar?", 100], ["durch 400 teilbar?", 400]];
        const s = bild(el, 340, 168, "Entscheidungsweg für Schaltjahre", r.map(([t], i) => `<rect x="10" y="${6 + i * 54}" width="320" height="46" rx="6" class="fd rand" id="k${i}"/>${T(26, 34 + i * 54, t)}<text id="j${i}" x="314" y="${34 + i * 54}" class="ende gross"></text>`).join(""));
        const z = zeile(el);
        const rg = regler(el, { name: "Jahr", min: 1896, max: 2104, wert: 2027, text: (w) => w }, (w) => {
          const geht = r.map(([, n]) => w % n === 0);
          r.forEach((_, i) => {
            const dran = i === 0 || geht[i - 1];
            setze($(s, `#k${i}`), { class: `${dran ? "fd" : "fp"} rand${dran ? "" : " blass"}` });
            $(s, `#j${i}`).textContent = dran ? (geht[i] ? "ja" : "nein") : "";
          });
          const ja = geht[0] && (!geht[1] || geht[2]);
          z.innerHTML = `${w} ${w > heuer ? "wird" : w === heuer ? "ist" : "war"} <b>${ja ? "ein Schaltjahr" : "kein Schaltjahr"}</b>.`;
        });
        wahl(el, ["1900", "2000", "2028"], (i) => { if (el.dataset.los) rg.setzen([1900, 2000, 2028][i]); }, -1);
        el.dataset.los = 1;
      },
    },
  ],
  merk: "Der 1. Jänner war der Amtsantritt der römischen Konsuln. Die Schaltregel von 1582 hält den Kalender seither im Takt mit der Sonne.",
  frage: {
    f: "Ist 2100 ein Schaltjahr?",
    a: ["Ja, weil es durch 4 teilbar ist", "Nein, weil volle Hunderter nur zählen, wenn sie durch 400 teilbar sind", "Ja, weil jedes volle Jahrhundert ein Schaltjahr ist"],
    r: 1, w: "2100 geht durch 4 und durch 100, aber nicht durch 400. Der 29. Februar 2100 fällt also aus.",
  },
  quellen: [
    ["Planet Wissen: Eckdaten zur Kalendergeschichte", "https://www.planet-wissen.de/gesellschaft/ordnungssysteme/kalender/pwieeckdatenzurkalendergeschichte100.html"],
    ["Universität Rostock: Merkblatt Historische Chronologie", "https://www.geschichte.uni-rostock.de/storages/uni-rostock/Alle_PHF/HI/Studium/Starthilfe/Downloadbereich/2025/Merkblatt-Historische-Chronologie_2025.pdf"],
    ["History.com: New Year in Ancient Rome", "https://www.history.com/articles/new-year-march-ancient-rome"],
    ["Spektrum: Die Kalenderreform von 1582", "https://www.spektrum.de/news/die-reform-des-kalenders-im-jahr-1572/2333796"],
  ],
};
