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

/* ---- Bausteine, die in mehreren Bildern gleich aussehen: USA immer fb, Kuba immer fa ---- */
const welle = (x, y, n = 2) => `<path class="lb" d="M${x} ${y}q8 -7 16 0t16 0${" 16 0 16 0".repeat(n - 1)}"/>`;
const pult = (x, name) => `<g class="pult" transform="translate(${x} 0)" aria-label="${name}"><rect x="-40" y="140" width="80" height="94" fill="none" pointer-events="all"/><circle cy="156" r="11" class="fd rand"/><path class="fd rand" d="M-22 194C-22 176 -13 170 0 170S22 176 22 194Z"/><path class="lt dick" d="M12 192L6 178"/><circle cx="5" cy="176" r="3.5" class="fl"/><path class="vorne fd rand" d="M-36 192H36L31 202V232H-31V202Z"/>${T(0, 221, name, "mitte fett")}</g>`;
const blase = (m) => `M16 8H324V122H${(m + 12).toFixed(1)}L${m.toFixed(1)} 138L${(m - 12).toFixed(1)} 122H16Z`;
// Rednerpulte mit Sprechblase: wer = [[Name, Farbe, [vier Zeilen], "Satz darunter"], ...]
const pulte = (el, titel, wer, hinweis) => {
  const n = wer.length, x = (i) => (n === 2 ? [100, 240] : [60, 170, 280])[i];
  const s = bild(el, 340, 236, titel, `<path id="b" class="fp rand"/>${[0, 1, 2, 3].map((i) => `<text id="t${i}" x="32" y="${35 + i * 24}" class="mittel"></text>`).join("")}${wer.map(([w], i) => pult(x(i), w)).join("")}`);
  const z = zeile(el), w = { nimm() {} };
  tippbar(s, ".pult", (i) => w.nimm(i));
  w.nimm = wahl(el, wer.map((q) => q[0]), (i) => {
    setze($(s, "#b"), { d: blase(x(i)) }); wer[i][2].forEach((t, j) => { $(s, `#t${j}`).textContent = t; });
    $$(s, ".pult").forEach((g, j) => { setze($(g, ".vorne"), { class: `vorne f${i === j ? wer[j][1] : "d"} rand` }); setze(g.lastElementChild, { class: `mitte fett ${i === j ? `auf${wer[j][1]}` : ""}` }); });
    z.innerHTML = wer[i][3];
  }).nimm;
  zeile(el, hinweis);
};
const TAU = ["Firmen", "Handel", "Botschaften"];
const ufer = () => `<path class="fb rand" d="M0 36H70V200H0Z"/><path class="fa rand" d="M340 36H270V200H340Z"/>${T(35, 122, "USA", "mitte fett aufb")}${T(305, 122, "Kuba", "mitte fett aufa")}${welle(90, 206, 5)}`;
const mensch = (x, k, arm = "") => `<g transform="translate(${x} 0)"><path class="f${k} rand" d="M-26 176C-28 122 -18 104 0 104S28 122 26 176Z"/><circle cy="78" r="21" class="fp rand"/>${arm}</g>`;

export default {
  stand: "31. Dezember 2026, abends",
  einstieg: "Die USA haben den Hafen von Havanna bombardiert. Was steht fest, was behauptet nur eine Seite, und was sagen die Regeln der UNO dazu?",
  schaetz: { f: "Wie viele Kilometer trennen Havanna und Key West in Florida?", min: 0, max: 1000, schritt: 5, r: 170, e: "Kilometer", w: "Es sind rund 170 Kilometer Luftlinie, dazwischen liegt nur Meer. Diese Nähe spielt in allen drei Teilen eine Rolle." },
  teile: [
    {
      titel: "Was ist passiert?",
      schritte: [
        {
          h: "In der Nacht fielen Bomben auf einen Hafen",
          t: ["Kuba ist eine Insel südlich der USA, regiert von einer kommunistischen Partei. In der Nacht auf den 28. Dezember 2026 haben US-Kampfjets den Hafen der Hauptstadt Havanna bombardiert.",
            "Stell dir einen Streit zwischen zwei Nachbarn vor, bei dem du nicht dabei warst. Was beide gleich erzählen, wird wohl stimmen. Dass es den Angriff gab, sagen beide. Kubas Präsident Díaz-Canel spricht von einem Verletzten."],
          g(el) {
            const s = bild(el, 340, 272, "Karte: Havanna auf Kuba liegt rund 170 Kilometer von Key West in Florida entfernt", `
              ${[[20, 60], [30, 78], [214, 100], [20, 226], [150, 246], [282, 142]].map(([x, y]) => welle(x, y)).join("")}
              <g class="o" aria-label="Florida"><path d="${flaeche(FLORIDA)}"/><circle cx="109" cy="111" r="4" class="fl"/>${T(172, 40, "Florida (USA)", "fett")}${T(118, 109, "Key West", "klein")}</g>
              <g class="o" aria-label="Kuba"><path d="${flaeche(KUBA)}"/><circle cx="80" cy="203" r="7" class="fa rand"/>${T(238, 190, "Kuba", "fett")}</g>
              <path id="l" d="M108 116L94 150"/>${T(110, 131, "rund 170 km", "klein")}
              <g class="o" aria-label="Havanna"><circle cx="93" cy="155" r="24" fill="none" pointer-events="all"/><circle cx="93" cy="155" r="13" class="lc dick"/><circle cx="93" cy="155" r="5" class="fc rand voll"/>${T(114, 150, "Havanna", "fett")}</g>`);
            const z = zeile(el), o = $$(s, ".o"), text = ["<b>Florida</b> gehört zu den USA. Die Insel Key West ist der nächste Punkt.", "<b>Kuba</b> ist ein eigener Staat, über 1.100 Kilometer lang.", "<b>Havanna:</b> Hier wurde vor Tagesanbruch der Hafen bombardiert."];
            const nimm = (i) => {
              setze(o[0].children[0], { class: `${i === 0 ? "fb" : "fd"} rand` }); setze(o[1].children[0], { class: `fa rand ${i === 1 ? "dick" : ""}` });
              setze(o[2].children[1], { r: i === 2 ? 17 : 11 }); setze($(s, "#l"), { class: i === 0 ? "lt dick" : "lt punktiert" }); z.innerHTML = text[i];
            };
            tippbar(s, ".o", nimm); nimm(2);
            zeile(el, "Vereinfachte Karte. Tipp auf Havanna, Kuba oder Florida.");
          },
        },
        {
          h: "Beim Warum widersprechen sich die beiden",
          t: ["Warum haben die USA angegriffen? Ab hier erzählen die Nachbarn zwei verschiedene Geschichten. Präsident Trump sagt, Kuba habe dort an Drohnen und Raketen gearbeitet, die sein Land direkt bedrohen.",
            "Kubas Regierung sagt, sie habe solche Angriffswaffen weder gekauft noch entwickelt. Beides zugleich kann nicht stimmen. Wer nur eine Seite hört, hält deren Geschichte leicht für eine Tatsache."],
          g(el) {
            pulte(el, "Zwei Rednerpulte mit Sprechblase, eines für die USA und eines für Kuba", [
              ["USA", "b", ["Kuba hat im Hafen an", "Drohnen und Raketen", "gearbeitet. Das hat", "uns direkt bedroht."], "So begründet die <b>US-Regierung</b> den Angriff."],
              ["Kuba", "a", ["Wir haben keine", "Waffen, um die USA", "anzugreifen. Der Schlag", "ist ungerechtfertigt."], "So antwortet <b>Kubas Regierung</b>."],
            ], "Sinngemäß zusammengefasst, keine wörtlichen Zitate.");
          },
        },
        {
          h: "Gesucht: ein Beleg",
          t: ["Wenn Aussage gegen Aussage steht, braucht es Belege. Die USA haben bei der UNO Karten und Fotos gezeigt, auf denen Drohnenboote zu sehen sein sollen. Kuba bestreitet, Angriffswaffen zu haben.",
            "Dann berichteten die Sender CNN und CBS: Laut einer Einschätzung des US-Geheimdienstes CIA könnten Kubas Drohnen das Festland der USA gar nicht erreichen. Ein US-Vertreter verteidigte den Angriff trotzdem. Geklärt ist die Sache nicht."],
          g(el) {
            const km = 0.282;
            const s = bild(el, 340, 236, "Karte mit einem Kreis um Havanna, der die Reichweite einer Drohne zeigt", `<g class="zu"></g><g id="u"><path d="${flaeche(FLORIDA)}"/><circle id="k" cx="109" cy="111" r="6"/></g><path class="fa rand" d="${flaeche(KUBA)}"/><circle id="r" cx="93" cy="155" class="lc fett"/><circle cx="93" cy="155" r="5" class="fc rand voll"/>${T(176, 40, "Florida (USA)", "fett")}${T(122, 116, "Key West", "klein hof")}${T(238, 190, "Kuba", "fett")}`);
            const z = zeile(el);
            regler(el, { name: "Reichweite", min: 20, max: 400, schritt: 10, wert: 50, text: (w) => `${w} km` }, (w) => {
              setze($(s, "#r"), { r: (w * km).toFixed(1) }); const a = w >= 170, b = w >= 260;
              setze($(s, "#k"), { class: `f${a ? "b" : "d"} rand voll` }); setze($(s, "#u path"), { class: `f${b ? "b" : "d"} rand` });
              z.innerHTML = b ? "So weit müsste eine Drohne fliegen, um das <b>Festland</b> zu erreichen." : a ? "Das reicht bis zur <b>Insel Key West</b>, aber nicht bis zum Festland." : "Mit dieser Reichweite käme eine Drohne <b>nicht bis in die USA</b>.";
            });
            zeile(el, "Ein Gedankenspiel. Wie weit Kubas Drohnen wirklich fliegen, ist öffentlich nicht belegt.");
          },
        },
        {
          h: "Seither reden beide, aber worüber?",
          t: ["Kuba hat erklärt, die offiziellen Beziehungen zu den USA abzubrechen. Auch darüber, ob gerade verhandelt wird, gibt es wieder zwei Geschichten.",
            "Trump sagt, sein Außenminister spreche täglich mit Havanna. Kubas Regierung sagt, es gebe zwar Kontakt, aber keine Verhandlungen. Ein zweiter Angriff wurde bis zum Abend des 31. Dezember nicht gemeldet. Trump sagt aber: Ohne die richtige Antwort aus Kuba sei man noch nicht fertig. Kuba sagt, es werde sich verteidigen."],
          g(el) {
            const tage = [["28.", "<b>Angriff</b> auf den Hafen. Kuba erklärt die Beziehungen für abgebrochen."], ["29.", "<b>Sondersitzung bei der UNO.</b> Der Sicherheitsrat trifft sich und geht ohne Beschluss auseinander."], ["30.", "<b>Streit um Gespräche.</b> Trump nennt sie gut. Kuba sagt, es werde nicht verhandelt."], ["31.", "<b>Bericht über die CIA.</b> US-Sender melden deren Einschätzung zu den Drohnen. Die US-Regierung verteidigt den Angriff."]];
            const bildchen = [
              `<path class="lb dick" d="M-24 18q6 -5 12 0t12 0 12 0 12 0"/><path class="fp rand" d="M-24 11V-2H-4V11Z"/><path class="lt dick" d="M10 11V-16H-8M10 -16H22M10 -6L18 -16M-4 -16V-9"/>`,
              `<path class="lt sehrfett" d="M-18 14V2a18 16 0 0 1 36 0V14"/>${[[-26, 8], [-22, -8], [-10, -18], [10, -18], [22, -8], [26, 8]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" class="fc rand voll"/>`).join("")}`,
              `<path class="fb rand" d="M-26 -18H6V2H-12L-19 9V2H-26Z"/><path class="fa rand" d="M-6 -6H26V14H19V21L12 14H-6Z"/>`,
              `<path class="fp rand" d="M-20 -20H14V20H-20Z"/><path class="lt dick" d="M-13 -11H7M-13 -3H7M-13 5H-2"/><circle cx="14" cy="8" r="9" class="fc rand"/><path class="lt dick" d="M20 15L27 22"/>`];
            const s = bild(el, 340, 128, "Kalenderblätter vom 28. bis 31. Dezember", tage.map(([d], i) => `<g class="blattl" aria-label="${d} Dezember"><rect x="${10 + i * 82}" y="8" width="74" height="112" rx="5" class="fd rand"/><rect x="${10 + i * 82}" y="8" width="74" height="18" rx="5" class="fl"/>${T(47 + i * 82, 21, "Dez.", "klein mitte aufl")}<rect x="${15 + i * 82}" y="66" width="64" height="48" rx="4" class="fgp"/><g transform="translate(${47 + i * 82} 90)">${bildchen[i]}</g>${T(47 + i * 82, 56, d, "gross mitte")}</g>`).join(""));
            const z = zeile(el);
            const r = regler(el, { name: "Tag", min: 28, max: 31, wert: 28, text: (w) => `${w}. Dezember` }, (w) => {
              $$(s, ".blattl").forEach((b, i) => { const an = i === w - 28; setze(b.firstElementChild, { class: `${an ? "fc" : "fd"} rand` }); setze(b.lastElementChild, { class: `gross mitte ${an ? "aufc" : ""}` }); });
              z.innerHTML = tage[w - 28][1];
            });
            tippbar(s, ".blattl", (i) => r.setzen(28 + i));
            zeile(el, "Manches wurde in der Nacht gemeldet. Je nach Zeitzone verschiebt es sich um einen Tag.");
          },
        },
      ],
      merk: "Fest steht: Die USA haben am 28. Dezember 2026 den Hafen von Havanna bombardiert. Umstritten ist, ob dort Waffen waren, die die USA bedroht haben.",
      frage: { f: "Stell dir diese Schlagzeile vor: „Angriff schaltet gefährliches Waffenprogramm aus.“ Was ist daran heikel?", a: ["Ob es einen Angriff gab, weiß niemand", "Sie macht die Sicht einer Seite zur Tatsache", "Sie verschweigt, dass Kuba alles zugegeben hat"], r: 1, w: "Den Angriff bestreitet niemand. Ob es das Waffenprogramm gab, schon. Sauber wäre: „Die USA sagen, sie hätten …“ Genauso wäre „Grundloser Angriff“ nur die Sicht Kubas." },
    },
    {
      titel: "Warum sind die USA und Kuba verfeindet?",
      schritte: [
        {
          h: "Früher hingen die beiden eng zusammen",
          t: ["Denk wieder an zwei Nachbarn, einen großen und einen kleinen. Bis 1959 waren sie eng verbunden. Man handelte miteinander, und viele Betriebe auf Kuba gehörten Firmen aus den USA.",
            "Kuba wurde damals von Fulgencio Batista regiert, der sich an die Macht geputscht hatte. Laut der Nachrichtenagentur AP hatte er dabei die US-Regierung hinter sich. 1959 vertrieben ihn Fidel Castro und seine Kämpfer. Das war die kubanische Revolution."],
          g(el) {
            const txt = ["<b>Firmen:</b> US-Firmen besaßen auf Kuba eigene Betriebe.", "<b>Handel:</b> Waren gingen zwischen den beiden Ländern hin und her.", "<b>Botschaften:</b> Jedes Land hatte eine offizielle Vertretung im anderen."];
            const s = bild(el, 340, 216, "Drei Taue verbinden die USA und Kuba", `${ufer()}${[0, 1, 2].map((i) => `<g class="tau" aria-label="${TAU[i]}"><rect x="66" y="${40 + i * 50}" width="208" height="46" fill="none" pointer-events="all"/><path d="M70 ${66 + i * 50}Q170 ${84 + i * 50} 270 ${66 + i * 50}"/>${T(170, 58 + i * 50, TAU[i], "mitte fett")}</g>`).join("")}`);
            const z = zeile(el), nimm = (k) => { $$(s, ".tau").forEach((g, i) => setze(g.children[1], { class: i === k ? "lc sehrfett" : "lt fett" })); z.innerHTML = txt[k]; };
            tippbar(s, ".tau", nimm); nimm(0);
            zeile(el, "Tipp auf die Taue. Sie sind ein Sinnbild.");
          },
        },
        {
          h: "Kuba verstaatlicht die US-Betriebe",
          t: ["1960 machte Castros Regierung die Betriebe der US-Firmen zu Staatsbesitz. Das nennt man <b>verstaatlichen</b>. Auf einmal gehörten sie dem kubanischen Staat. Eine Entschädigung bekamen die Firmen laut AP nicht.",
            "Im selben Jahr stoppten die USA einen Teil des Handels. Aus Nachbarn wurden Gegner. Von da an zog jeder Schritt den nächsten nach sich."],
          g(el) {
            const fabrik = (x) => `<g transform="translate(${x} 0)"><path class="fd rand" d="M-44 170V104L-16 84V104L12 84V104L44 82V170Z"/><path class="fp rand" d="M22 92V48H36V85Z"/><path class="lt" d="M29 40q-8 -8 0 -14t0 -14"/><rect x="-10" y="140" width="20" height="30" class="fl"/><path class="sch rand" d="M-38 110H38V134H-38Z"/><text y="128" class="mitte fett na"></text></g>`;
            const s = bild(el, 340, 196, "Drei Fabriken auf Kuba mit Schildern, die den Besitzer zeigen", `<path class="fa rand" d="M0 170H340V190H0Z"/>${[60, 170, 280].map(fabrik).join("")}${T(170, 185, "Kuba", "klein mitte fett aufa")}`);
            const z = zeile(el);
            wahl(el, ["Vor 1960", "Danach"], (i) => { $$(s, ".sch").forEach((e) => setze(e, { class: `sch f${i ? "a" : "b"} rand` })); $$(s, ".na").forEach((e) => { e.textContent = i ? "Staat" : "US-Firma"; setze(e, { class: `mitte fett na auf${i ? "a" : "b"}` }); }); z.innerHTML = i ? "Dieselben Betriebe, aber jetzt gehören sie dem <b>kubanischen Staat</b>." : "Die Betriebe stehen auf Kuba, gehören aber <b>Firmen aus den USA</b>."; });
            zeile(el, "Sinnbild. Nicht jeder Betrieb auf Kuba gehörte einer US-Firma.");
          },
        },
        {
          h: "Jeder antwortet auf den anderen",
          t: ["Wie bei einem Nachbarschaftsstreit folgte nun Schlag auf Gegenschlag. 1961 brachen die USA die Beziehungen ab. Dann halfen sie geflohenen Kubanern bei einer Landung in der Schweinebucht, um Castro zu stürzen. Sie scheiterte.",
            "Kuba suchte Schutz beim größten Gegner der USA, der Sowjetunion. 1962 verboten die USA ihren Firmen jeden Handel mit Kuba. So ein Verbot heißt <b>Embargo</b>, und es gilt mit Ausnahmen bis heute."],
          g(el) {
            const st = [[0, 0, 0], [2, 1, 0], [2, 1, 2], [2, 2, 2]], txt = ["<b>1959:</b> Castro siegt. Noch halten alle drei Verbindungen.", "<b>1960:</b> Kuba übernimmt die Betriebe. Die USA stoppen einen Teil des Handels.", "<b>1961:</b> Die USA brechen die Beziehungen ab. Die Landung in der Schweinebucht scheitert.", "<b>1962:</b> Das Embargo gilt für den ganzen Handel. Alle drei Taue sind gerissen."];
            const tau = (y, q) => q === 0 ? `<path class="lt fett" d="M70 ${y}Q170 ${y + 18} 270 ${y}"/>` : q === 1 ? `<path class="lt fett" d="M70 ${y}Q112 ${y + 12} 146 ${y + 9}M194 ${y + 9}Q228 ${y + 12} 270 ${y}"/><path class="lt" d="M144 ${y + 9}Q170 ${y + 18} 196 ${y + 9}"/>` : `<path class="lt fett" d="M70 ${y}Q94 ${y + 3} 102 ${y + 22}M270 ${y}Q246 ${y + 3} 238 ${y + 22}"/>`;
            const s = bild(el, 340, 216, "Die drei Taue zwischen den USA und Kuba reißen nacheinander", `${ufer()}<g id="t"></g>${TAU.map((n, i) => T(170, 58 + i * 50, n, "mitte fett")).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Jahr", min: 1959, max: 1962, wert: 1959, text: (w) => w }, (w) => { $(s, "#t").innerHTML = st[w - 1959].map((q, i) => tau(66 + i * 50, q)).join(""); z.innerHTML = txt[w - 1959]; });
          },
        },
        {
          h: "Raketen vor der Haustür",
          t: ["Noch 1962 stellte die Sowjetunion Atomraketen auf Kuba auf, direkt vor Florida. Tagelang fürchtete die Welt einen Atomkrieg. Das war die <b>Kubakrise</b>.",
            "Gelöst wurde sie mit einem Tausch. Die Sowjetunion baute ihre Raketen auf Kuba ab, die USA im Gegenzug ihre in der Türkei, gleich neben der Sowjetunion. Auch 2026 streiten die USA und Kuba wieder über Waffen auf dieser Insel."],
          g(el) {
            const rakete = (x, k) => `<g transform="translate(${x} 122)"><path class="f${k} rand" d="M-9 0V-54Q-9 -72 0 -84Q9 -72 9 -54V0Z"/><path class="fl" d="M-9 -16L-18 2H-9ZM9 -16L18 2H9Z"/></g>`;
            const s = bild(el, 340, 200, "Sowjetische Raketen auf Kuba und amerikanische Raketen in der Türkei", `<g class="r">${[44, 84, 124].map((x) => rakete(x, "c")).join("")}</g><g class="r">${[216, 256, 296].map((x) => rakete(x, "b")).join("")}</g><path class="fa rand" d="M14 124H154L142 148H26Z"/><path class="fd rand" d="M186 124H326L314 148H198Z"/>${T(84, 142, "Kuba", "mitte fett aufa")}${T(256, 142, "Türkei", "mitte fett")}${T(84, 170, "Raketen der", "klein mitte")}${T(84, 186, "Sowjetunion", "klein mitte fett")}${T(256, 170, "Raketen der", "klein mitte")}${T(256, 186, "USA", "klein mitte fett")}`);
            const z = zeile(el);
            wahl(el, ["Kubakrise", "Der Tausch"], (i) => { $$(s, ".r").forEach((g) => setze(g, { opacity: i ? 0.12 : 1 })); z.innerHTML = i ? "<b>Beide bauen ab.</b> Der Atomkrieg bleibt aus." : "Beide Großmächte haben Atomraketen <b>nahe beim anderen</b> stehen."; });
            zeile(el, "Anzahl und Größe der Raketen sind nur ein Sinnbild.");
          },
        },
        {
          h: "Die Tür ging auf und wieder zu",
          t: ["Ganz eingefroren blieb der Streit nicht. 2015 öffneten unter Präsident Obama die Botschaften wieder. Sein Nachfolger Trump machte ab 2017 vieles davon rückgängig.",
            "2026 erhöhte Trump den Druck. Er drohte Ländern mit Zöllen, wenn sie Kuba Öl liefern. Auf der Insel fehlt es an Treibstoff, oft fällt der Strom aus. Gespräche gab es trotzdem, sie brachten aber keine Lösung. Dann kam der Angriff."],
          g(el) {
            const d = [[2014, 0.12, "Seit Jahrzehnten ist die Tür <b>fast zu</b>."], [2015, 0.9, "Die Botschaften <b>öffnen wieder</b>."], [2017, 0.5, "Trump <b>verschärft</b> die Regeln für Reisen und Geschäfte."], [2026, 0, "Druck beim Öl, erfolglose Gespräche, <b>Angriff am 28. Dezember</b>."]];
            const s = bild(el, 340, 210, "Eine Tür zwischen den USA und Kuba, die auf und zu geht", `<path class="fd" d="M0 196H340V206H0Z"/><path class="lt" d="M0 196H340"/><rect x="104" y="20" width="132" height="176" class="fgp"/><path class="fb" d="M104 126H236V196H104Z"/><path class="fa rand" d="M132 150Q150 132 172 140Q196 134 214 152Z"/>${T(172, 172, "Kuba", "klein mitte fett aufb")}<path id="tuer" class="fc rand"/><circle id="kl" r="5" class="fl"/><path class="lt sehrfett" d="M104 196V20H236V196"/><text id="j" x="50" y="112" class="gross mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Zeitpunkt", min: 0, max: 3, wert: 0, text: (i) => d[i][0] }, (i) => { const [j, auf, t] = d[i], b = 132 - 104 * auf, h = 16 * auf; setze($(s, "#tuer"), { d: `M104 20L${104 + b} ${20 + h}V${196 - h * 0.2}L104 196Z` }); setze($(s, "#kl"), { cx: 104 + b * 0.86, cy: 112 }); $(s, "#j").textContent = j; z.innerHTML = `<b>${j}:</b> ${t}`; });
            zeile(el, "Wie weit die Tür offen steht, ist nur ein Sinnbild und kein Messwert.");
          },
        },
      ],
      merk: "Bis 1959 waren die USA und Kuba eng verbunden. Nach der Revolution verstaatlichte Kuba die US-Betriebe, und die USA stoppten den Handel. Daraus wurde ein Streit, der bis heute dauert.",
      frage: { f: "Eine Firma aus Texas will 1963 Autos nach Kuba verkaufen. Was passiert?", a: ["Sie darf nicht, der Handel ist verboten", "Sie darf, verboten sind ja nur Waffen", "Sie darf, aber erst nach der Revolution"], r: 0, w: "Das Embargo ist ein Verbot der USA an die eigenen Firmen. Seit 1962 galt es für den ganzen Handel, nicht nur für Waffen. Die Revolution war schon 1959." },
    },
    {
      titel: "Darf ein Land ein anderes angreifen?",
      schritte: [
        {
          h: "Die Grundregel heißt: Nein",
          t: ["Ob die USA Kuba angreifen durften, ist umstritten. Um den Streit zu verstehen, brauchst du nur eine Regel, und die kennst du aus dem Alltag: Du darfst niemanden schlagen.",
            "Zwischen Ländern gilt dasselbe. Es steht in der <b>Charta</b>, den Grundregeln der UNO. Kein Staat darf gegen einen anderen Gewalt anwenden, und er darf auch nicht damit drohen. Streiten und verhandeln darf er, so viel er will."],
          g(el) {
            const f = [["<b>Verboten.</b> Gewalt gegen einen anderen Staat.", 0], ["<b>Auch verboten.</b> Mit Gewalt zu drohen zählt schon.", 0], ["<b>Erlaubt.</b> So sollen Staaten Streit lösen.", 1]];
            const arm = [`<path class="lt sehrfett" d="M104 128H190"/><circle cx="200" cy="128" r="13" class="fp rand"/>`, `<path class="lt sehrfett" d="M104 132L134 92"/><circle cx="140" cy="82" r="13" class="fp rand"/>`, `<path class="lt sehrfett" d="M104 136L164 126M236 136L176 126"/><circle cx="170" cy="125" r="13" class="fp rand"/>`];
            const s = bild(el, 340, 186, "Zwei Figuren: schlagen, drohen oder die Hand geben", `${mensch(84, "c")}${mensch(256, "d")}<g id="a"></g><path class="lt" d="M10 176H330"/><g id="n"><circle cx="170" cy="34" r="25" class="fl"/><path class="lp sehrfett" d="M160 24L180 44M180 24L160 44"/></g><g id="j"><circle cx="170" cy="34" r="25" class="fc rand"/><path class="lt fett" d="M158 35L167 44L183 24"/></g>`);
            const z = zeile(el);
            wahl(el, ["Schlagen", "Drohen", "Reden"], (i) => { $(s, "#a").innerHTML = arm[i]; setze($(s, "#n"), { opacity: 1 - f[i][1] }); setze($(s, "#j"), { opacity: f[i][1] }); z.innerHTML = f[i][0]; });
            zeile(el, "Die Figuren stehen für zwei beliebige Staaten.");
          },
        },
        {
          h: "Es gibt zwei Ausnahmen",
          t: ["Auch im Alltag gibt es Ausnahmen. Wirst du angegriffen, darfst du dich wehren. Und die Polizei darf Gewalt anwenden, wenn es nötig ist.",
            "Bei Staaten heißt die erste Ausnahme <b>Selbstverteidigung</b>. Für die zweite ist der <b>Sicherheitsrat</b> der UNO zuständig, ein Gremium aus 15 Ländern. Er kann einen Einsatz erlauben. Alles andere bleibt verboten, auch wenn man die Regierung nebenan nicht ausstehen kann."],
          g(el) {
            const X = [92, 248], f = [[0, "Ein Land wird gerade bombardiert und schießt zurück. Das ist <b>Selbstverteidigung</b>."], [1, "Der <b>Sicherheitsrat</b> beschließt: Ihr dürft eingreifen."], [-1, "Ein Land mag die Regierung nebenan nicht. <b>Beide Türen bleiben zu.</b>"]];
            const s = bild(el, 340, 200, "Mauer mit zwei Türen, die nur in bestimmten Fällen aufgehen", `<path class="fd rand" d="M4 22H336V166H4Z"/><path class="ld" d="M4 58H40M144 58H196M300 58H336M4 94H40M144 94H196M300 94H336M4 130H40M144 130H196M300 130H336M170 22V58M158 58V94M182 94V130M170 130V166"/>${X.map((x, i) => `<path class="fgp rand" d="M${x - 44} 166V44H${x + 44}V166Z"/><path class="lc sehrfett" d="M${x - 16} 106L${x - 4} 120L${x + 18} 90"/><path class="tu rand fl"/><circle class="fp kl" cy="108" r="5"/>${T(x, 188, ["Selbstverteidigung", "Sicherheitsrat"][i], "mitte fett")}`).join("")}`);
            const z = zeile(el);
            wahl(el, ["Fall 1", "Fall 2", "Fall 3"], (i) => { X.forEach((x, k) => { const auf = f[i][0] === k; setze($$(s, ".tu")[k], { d: auf ? `M${x - 44} 44L${x - 26} 56V160L${x - 44} 166Z` : `M${x - 44} 44H${x + 44}V166H${x - 44}Z` }); setze($$(s, ".kl")[k], { cx: auf ? x - 31 : x + 32 }); }); z.innerHTML = f[i][1]; });
            zeile(el, "Erfundene Fälle. Bittet eine Regierung selbst um fremde Truppen, ist das kein Angriff.");
          },
        },
        {
          h: "Darf man zuerst zuschlagen?",
          t: ["Jetzt wird es schwierig. Wenn jemand mit der Faust ausholt, musst du nicht warten, bis er trifft. Wenn er nur einen Stock im Keller hat, darfst du ihn deshalb aber nicht schlagen.",
            "So sehen es viele Fachleute auch bei Staaten: Wehren darf man sich vor dem ersten Schlag nur, wenn er <b>unmittelbar bevorsteht</b>. Wann genau das der Fall ist, steht nicht in der Charta. Genau darüber wird gestritten."],
          g(el) {
            const st = [["Stock im Keller", "Er hat einen Stock, tut aber nichts. <b>Kein Grund</b> zuzuschlagen."], ["Stock in der Hand", "Gefährlich, aber was hat er vor? Hier <b>gehen die Meinungen auseinander</b>."], ["Er holt aus", "Der Schlag steht unmittelbar bevor. Viele sagen: <b>Jetzt darf man sich wehren.</b>"], ["Er schlägt zu", "Der Angriff läuft. Sich zu wehren ist <b>unbestritten erlaubt</b>."]];
            const W = [null, 20, -38, 74];
            const s = bild(el, 340, 222, "Eine Figur mit einem Stock und eine zweite, die sich fragt, ob sie sich wehren darf", `<path class="fd rand" d="M4 176H336V218H4Z"/><g id="k"><rect x="52" y="182" width="96" height="30" class="fgp rand"/><path class="lc sehrfett" d="M66 197H134"/></g>${mensch(100, "c")}${mensch(262, "d")}<g id="h"><path class="lt sehrfett" d="M0 0V-34"/><path class="lc sehrfett" d="M0 -38V-92"/><circle cy="-38" r="9" class="fp rand"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Lage", min: 0, max: 3, wert: 0, text: (i) => st[i][0] }, (i) => { setze($(s, "#k"), { opacity: i ? 0 : 1 }); setze($(s, "#h"), { opacity: i ? 1 : 0, transform: `translate(120 130) rotate(${W[i] ?? 0})` }); z.innerHTML = st[i][1]; });
            zeile(el, "Vereinfacht. Das Bild sagt nicht, welche Stufe auf Kuba zutrifft.");
          },
        },
        {
          h: "Was die Seiten daraus machen",
          t: ["Zurück zu Havanna. Trump schrieb dem US-Parlament, er habe das eigene Land schützen müssen. Er beruft sich dabei auf seine Rechte als Oberbefehlshaber, also auf US-Recht. Kuba sagt, es habe die USA nie bedroht, der Angriff breche die Regeln der UNO.",
            "Auch andere sind uneins. António Guterres (bis Ende 2026 UNO-Generalsekretär), Frankreich und Dänemark sehen einen Verstoß, Argentinien und Kolumbien stellen sich hinter die USA. Der Kern des Streits bleibt: Stand ein Angriff bevor?"],
          g(el) {
            pulte(el, "Drei Rednerpulte mit der jeweiligen Sicht auf den Angriff", [
              ["USA", "b", ["Von dort ging eine", "direkte Bedrohung aus.", "Der Schlag war begrenzt", "und hat uns geschützt."], "Sicht der <b>US-Regierung</b>."],
              ["Kuba", "a", ["Wir haben niemanden", "bedroht. Das ist ein", "Bruch des Völkerrechts.", "Wir dürfen uns wehren."], "Sicht von <b>Kubas Regierung</b>. Völkerrecht heißen die Regeln zwischen Staaten."],
              ["Juristen", "c", ["Ein Angriff auf die", "USA stand nicht bevor.", "Deshalb war der Schlag", "nicht erlaubt."], "Sicht von <b>drei Fachleuten</b> auf der Plattform Just Security. Es ist kein Urteil eines Gerichts."],
            ], "Sinngemäß zusammengefasst, keine wörtlichen Zitate.");
          },
        },
        {
          h: "Warum am Ende niemand entscheidet",
          t: ["Im Alltag entscheidet am Ende ein Gericht, und die Polizei setzt es durch. Hier hinkt der Vergleich: Eine Weltpolizei gibt es nicht. Zuständig wäre der Sicherheitsrat.",
            "Dort haben aber fünf Länder ein besonderes Recht, das <b>Veto</b>. Sagt nur eines davon Nein, ist ein Beschluss gescheitert. Die USA sind eines dieser fünf. Sie können also jeden Beschluss gegen sich selbst verhindern. Die Sitzung zu Kuba endete ohne Ergebnis."],
          g(el) {
            const V = ["USA", "China", "Russland", "Frankreich", "Großbritannien"], K = ["USA", "CHN", "RUS", "FRA", "GBR"], nein = [0, 0, 0, 0, 0], x = (i) => 38 + i * 66;
            const s = bild(el, 340, 206, "Fünf Länder mit Veto und zehn weitere Länder stimmen ab", `${K.map((k, i) => `<g class="v" aria-label="${V[i]}"><rect x="${x(i) - 31}" y="2" width="62" height="92" fill="none" pointer-events="all"/><circle cx="${x(i)}" cy="36" r="27" class="c"/><path class="h"/>${T(x(i), 84, k, "mitte fett")}</g>`).join("")}${Array.from({ length: 10 }, (_, i) => `<circle cx="${26 + i * 32}" cy="122" r="11" class="fc rand"/><path class="lt dick" d="M${21 + i * 32} 122L${25 + i * 32} 126L${32 + i * 32} 117"/>`).join("")}${T(170, 152, "zehn weitere Länder, hier alle dafür", "klein mitte")}<rect id="r" x="60" y="164" width="220" height="38" rx="7"/><text id="t" x="170" y="189" class="mittel mitte fett"></text>`);
            const z = zeile(el);
            const mal = () => {
              $$(s, ".v").forEach((g, i) => { setze($(g, ".c"), { class: `c f${nein[i] ? "l" : "c"} rand` }); setze($(g, ".h"), { class: `h ${nein[i] ? "lp sehrfett" : "lt fett"}`, d: nein[i] ? `M${x(i) - 10} 26L${x(i) + 10} 46M${x(i) + 10} 26L${x(i) - 10} 46` : `M${x(i) - 12} 37L${x(i) - 3} 46L${x(i) + 13} 26` }); });
              const n = nein.filter(Boolean).length; setze($(s, "#r"), { class: `f${n ? "l" : "c"} rand` }); setze($(s, "#t"), { class: `mittel mitte fett auf${n ? "l" : "c"}` }); $(s, "#t").textContent = n ? "gescheitert" : "angenommen";
              const wer = V.filter((_, i) => nein[i]), eins = n === 1 && !nein[0]; z.innerHTML = n ? `<b>${nein[0] ? "Die " : ""}${n > 1 ? `${wer.slice(0, -1).join(", ")} und ${wer.at(-1)}` : wer[0]}</b> ${eins ? "sagt" : "sagen"} Nein. Das reicht, obwohl die anderen ${15 - n} dafür sind.` : "Alle 15 sind dafür: Der Beschluss gilt.";
            };
            tippbar(s, ".v", (i) => { nein[i] = 1 - nein[i]; mal(); }); mal();
            zeile(el, "Erfundene Abstimmung. Tipp auf eines der fünf Länder und lass es Nein sagen.");
          },
        },
      ],
      paare: [["Charta", "Die Grundregeln der UNO für alle Staaten"], ["Selbstverteidigung", "Sich gegen einen Angriff wehren"], ["Sicherheitsrat", "Kann einen Militäreinsatz erlauben"], ["Veto", "Ein Nein, das jeden Beschluss verhindert"]],
      merk: "Kein Land darf ein anderes angreifen, außer zur Selbstverteidigung oder mit Erlaubnis des Sicherheitsrats. Bei Havanna streitet man darüber, ob ein Angriff auf die USA bevorstand.",
      frage: { f: "Panzer aus dem Nachbarland rollen gerade über die Grenze. Darf das angegriffene Land sofort zurückschießen?", a: ["Nein, Gewalt ist immer verboten", "Nein, zuerst muss der Sicherheitsrat zustimmen", "Ja, das ist Selbstverteidigung"], r: 2, w: "Der Angriff läuft bereits, das ist der klarste Fall der ersten Ausnahme. Auf eine Erlaubnis muss man dafür nicht warten." },
    },
  ],
  quellen: [
    ["Yahoo News: Liveticker bis 31. Dezember 2026", "https://www.yahoo.com/news/politics/live/us-launches-precision-strike-in-attack-on-cuba-trump-says-133811401.html"],
    ["Berliner Zeitung: Kuba-Liveticker", "https://www.berliner-zeitung.de/article/kuba-liveticker-usa-angriff-trump-cia-drohnen-10739102"],
    ["Al Jazeera: What we know", "https://www.aljazeera.com/news/2026/12/28/us-launches-strike-on-cuba-what-we-know"],
    ["CBS News über AOL: CIA-Einschätzung zu Kubas Drohnen", "https://www.aol.com/articles/cia-assessed-cuban-made-drones-033530000.html"],
    ["Philadelphia Inquirer: Sondersitzung des UN-Sicherheitsrats", "https://inquirer.com/news/nation-world/us-cuba-attack-un-security-council-emergency-meeting-waltz-guzman-russia-20261229.html"],
    ["AP über ABC News: Geschichte der Spannungen zwischen den USA und Kuba", "https://abcnews.com/International/wireStory/history-us-cuba-tensions-revolution-trumps-energy-blockade-139205216"],
    ["Just Security: Fachleute zum Völkerrecht, 28. Dezember 2026", "https://www.justsecurity.org/180639/cuba-us-military-international-law/"],
    ["Wiener Zeitung: Was macht der UN-Sicherheitsrat?", "http://www.wienerzeitung.at/a/was-macht-eigentlich-der-un-sicherheitsrat"],
    ["Entfernungen auf der Karte: eigene Rechnung aus den Koordinaten", ""],
  ],
};
