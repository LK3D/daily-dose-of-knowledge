import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, zahl, pfeil, T } from "../grafik.js";

const stern = (x, y, r, k) => `<path class="${k}" d="M${Array.from({ length: 10 }, (_, i) => { const w = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; return `${(x + q * Math.cos(w)).toFixed(1)} ${(y + q * Math.sin(w)).toFixed(1)}`; }).join("L")}Z"/>`;
const blatt = (x, y, k = "fp", g = 1, innen = "") => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${k} rand" d="M-14 -19H7L14 -12V19H-14Z"/><path class="lt" d="M-8 -9H4M-8 -2H8M-8 5H8"/>${innen}</g>`;
const kopf = (x, y, k, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${k} rand h" d="M-13 0V-12Q-13 -23 0 -23T13 -12V0Z"/><circle cy="-32" r="9" class="fp rand"/></g>`;
// Bevölkerungsanteile in Prozent, Anhang III der Geschäftsordnung des Rates für 2027
const LAND = [["DE", "Deutschland", 18.38], ["FR", "Frankreich", 15.23], ["IT", "Italien", 13.17], ["ES", "Spanien", 10.93], ["PL", "Polen", 8.22], ["RO", "Rumänien", 4.2], ["NL", "Niederlande", 4.03], ["BE", "Belgien", 2.63], ["PT", "Portugal", 2.52], ["CZ", "Tschechien", 2.41], ["SE", "Schweden", 2.33], ["GR", "Griechenland", 2.28], ["HU", "Ungarn", 2.09], ["AT", "Österreich", 2.03], ["BG", "Bulgarien", 1.42], ["DK", "Dänemark", 1.33], ["FI", "Finnland", 1.24], ["IE", "Irland", 1.21], ["SK", "Slowakei", 1.2], ["HR", "Kroatien", 0.85], ["LT", "Litauen", 0.64], ["SI", "Slowenien", 0.47], ["LV", "Lettland", 0.41], ["EE", "Estland", 0.3], ["CY", "Zypern", 0.22], ["LU", "Luxemburg", 0.15], ["MT", "Malta", 0.13]];

export const karte = {
  id: "eugesetz", kat: "politik", titel: "Wie entsteht ein EU-Gesetz?", kurz: "EU-Gesetz",
  deckel: `<circle cx="100" cy="100" r="86" class="fnacht rand"/>${Array.from({ length: 12 }, (_, i) => stern(100 + 66 * Math.sin((i * Math.PI) / 6), 100 - 66 * Math.cos((i * Math.PI) / 6), 12, "fc")).join("")}<path class="fp rand" d="M70 62H116L132 78V140H70Z"/><path class="lt dick" d="M82 84H112M82 98H120M82 112H120"/><path class="la fett" d="M84 126L92 132L106 120"/>`,
};

export default {
  einstieg: "Dass Telefonieren im EU-Urlaub nichts extra kostet oder dass Plastikteller verschwinden, geht auf EU-Gesetze zurück. Aber wer beschließt die eigentlich?",
  schaetz: { f: "Wie viele Monate vergehen im Schnitt vom Vorschlag bis zum fertigen EU-Gesetz?", min: 1, max: 60, schritt: 1, r: 18, e: "Monate", w: "Knapp 18 Monate, wenn man sich gleich in der ersten Runde einigt. Mit einer zweiten Runde sind es über drei Jahre (Schnitt 2014 bis 2019)." },
  schritte: [
    {
      h: "Eine schlägt vor, zwei entscheiden",
      t: ["Einen Entwurf vorlegen darf fast immer nur die Europäische Kommission. Parlament, Rat oder Bürgerinnen und Bürger können sie darum bitten. Ob einer kommt, entscheidet sie aber selbst.",
        "Beschließen müssen dann zwei gemeinsam. Im Parlament sitzen 720 direkt gewählte Abgeordnete, 20 davon aus Österreich (seit Juli 2024). Im Rat sitzen die zuständigen Ministerinnen und Minister der 27 Länder. Tipp alle drei an."],
      g(el) {
        const d = [["Kommission", "Sie <b>schreibt den Entwurf</b>. Darüber abstimmen darf sie dann nicht."], ["Parlament", "Vertritt die <b>Menschen</b>. Alle fünf Jahre wird es direkt gewählt."], ["Rat", "Vertritt die <b>Länder</b>. Geht es um Umwelt, kommen die Ministerinnen und Minister für Umwelt."]], x = [58, 170, 284];
        const hand = (a, y) => `<path class="lt fett" d="M${a + 9} ${y - 12}L${a + 14} ${y - 40}"/><circle cx="${a + 14}" cy="${y - 42}" r="4" class="fp rand voll"/>${kopf(a, y, "fd", 0.8)}`;
        const s = bild(el, 340, 214, "Kommission am Schreibtisch, Parlament mit erhobenen Händen, Rat an einem runden Tisch", `<path class="ld dick" d="M8 188H332"/><g id="p"></g>
          <g class="t"><path class="fgp" d="M4 74H114V214H4Z" opacity="0"/>${kopf(58, 156, "fd", 1.35)}<path class="fp rand" d="M40 146H76V156H40Z"/><path class="fc rand" d="M10 156H106V166H10ZM18 166H28V188H18ZM88 166H98V188H88Z"/><g transform="translate(74 150) rotate(-60)"><path class="fc rand" d="M8 -4H44V4H8Z"/><path class="fl" d="M8 -4L0 0L8 4Z"/></g>${T(58, 206, d[0][0], "mitte")}</g>
          <g class="t"><path class="fgp" d="M118 74H222V214H118Z" opacity="0"/>${hand(148, 146)}${hand(182, 146)}${hand(132, 186)}${hand(165, 186)}${hand(198, 186)}${T(170, 206, d[1][0], "mitte")}</g>
          <g class="t"><path class="fgp" d="M228 74H338V214H228Z" opacity="0"/>${[250, 284, 318].map((a) => kopf(a, 150, "fd", 0.9)).join("")}<ellipse cx="284" cy="160" rx="50" ry="17" class="fc rand"/>${[258, 284, 310].map((a, i) => `<path class="lt" d="M${a} 162V146"/><path class="${["fa", "fb", "fp"][i]} rand voll" d="M${a} 146H${a + 13}V154H${a}Z"/>`).join("")}<path class="lt fett" d="M284 178V188M268 188H300"/>${T(284, 206, d[2][0], "mitte")}</g>`);
        const z = zeile(el), f = ["fa", "fb", "fa"];
        const nimm = (i) => {
          $$(s, ".t").forEach((g, j) => { $$(g, ".h").forEach((h) => setze(h, { class: `${i === j ? f[i] : "fd"} rand h` })); setze(g.lastElementChild, { class: `mitte ${i === j ? "fett" : ""}` }); });
          $(s, "#p").innerHTML = `${blatt(x[i], 30, "fp", 1.35, i ? `<path class="la dick" d="M-8 13L-4 16L3 9"/>` : `<path class="ld" d="M-8 12H2"/>`)}${pfeil(x[i], 60, x[i], 80, "lt dick")}`;
          z.innerHTML = `<b>${d[i][0]}:</b> ${d[i][1]}`;
        };
        tippbar(s, ".t", nimm); nimm(0);
      },
    },
    {
      h: "Verhandeln, bis der Text gleich ist",
      t: ["Parlament und Rat wollen am Entwurf meistens etwas ändern, und selten dasselbe. Deshalb treffen sich Leute aus Parlament, Rat und Kommission zum Trilog. Das sind informelle Verhandlungen, bevor offiziell abgestimmt wird.",
        "Gibt es einen Kompromiss, müssen Parlament und Rat denselben Text noch einzeln beschließen. Kommt man sich auch nach drei offiziellen Runden nicht näher, ist das Gesetz gescheitert. Bau die Brücke fertig."],
      g(el) {
        let a = 2, b = 1;
        const s = bild(el, 340, 196, "Zwei Brückenhälften wachsen aufeinander zu", `<g class="zu"></g><path class="fb" d="M0 162Q42 154 85 162T170 162T255 162T340 162V200H0Z"/><path class="fd rand" d="M-4 96H66L58 130L68 200H-4ZM344 96H274L282 130L272 200H344Z"/><g transform="translate(170 0)"><path class="lt dick" d="M-24 158V146"/>${kopf(0, 160, "fc", 0.85)}<path class="fc rand" d="M-52 158H52L40 180H-40Z"/>${T(0, 174, "Kommission", "klein mitte aufc")}</g>${T(30, 118, "Parlament", "klein mitte")}${T(311, 118, "Rat", "klein mitte")}<g id="b"></g>`);
        const z = zeile(el);
        const mal = () => {
          const l = Math.min(10, a), r = Math.min(b, 10 - l), zu = l + r >= 10, X = 66 + l * 20.8, Y = 274 - r * 20.8;
          const bogen = (u, v) => Array.from({ length: Math.round(Math.abs(v - u) / 20.8) }, (_, i) => { const q = u + Math.sign(v - u) * (i + 0.5) * 20.8; return `M${q} 92V72`; }).join("");
          $(s, "#b").innerHTML = `${l ? `<rect x="58" y="92" width="${X - 58}" height="11" class="fa rand"/><path class="lt" d="M62 72H${X}${bogen(66, X)}"/>` : ""}${r ? `<rect x="${Y}" y="92" width="${282 - Y}" height="11" class="fb rand"/><path class="lt" d="M${Y} 72H278${bogen(274, Y)}"/>` : ""}${zu ? blatt(170, 48, "fp", 1.5, `<path class="la dick" d="M-10 12L-7 15L-1 9"/><path class="lb dick" d="M2 12L5 15L11 9"/>`) : `${blatt(26, 66, "fa", 1.1)}${blatt(314, 66, "fb", 1.1)}`}`;
          z.innerHTML = zu ? "<b>Einig.</b> Jetzt stimmen Parlament und Rat noch über denselben Text ab." : `Noch <b>${10 - l - r}</b> strittige ${10 - l - r === 1 ? "Stelle" : "Stellen"}. Zwei verschiedene Texte, kein Gesetz.`;
        };
        regler(el, { name: "Parlament gibt nach", min: 0, max: 10, wert: a, text: (w) => `${w}-mal` }, (w) => { a = w; mal(); });
        regler(el, { name: "Rat gibt nach", min: 0, max: 10, wert: b, text: (w) => `${w}-mal` }, (w) => { b = w; mal(); });
        zeile(el, "Vereinfachtes Beispiel mit zehn strittigen Stellen.");
      },
    },
    {
      h: "Im Rat zählen Länder und Menschen",
      t: ["Für die meisten Gesetze braucht es im Rat eine qualifizierte Mehrheit. Das sind zwei Hürden auf einmal: Mindestens 55 Prozent der Länder müssen Ja sagen, also 15 von 27. Und sie müssen zusammen 65 Prozent der EU-Bevölkerung vertreten.",
        "Eine Enthaltung wirkt dabei wie ein Nein. Zum Blockieren braucht es aber mindestens vier Länder, drei große allein reichen nicht. Tipp die Länder an und such eine Mehrheit."],
      g(el) {
        const ja = LAND.map((_, i) => i > 3);
        const s = bild(el, 340, 234, "27 Länder zum Antippen und zwei Balken für Länder und Bevölkerung", `${LAND.map(([k, , p], i) => { const x = 4 + (i % 7) * 47.6, y = 3 + Math.floor(i / 7) * 37; return `<g class="l"><rect x="${x}" y="${y}" width="45" height="34" rx="4" class="rand"/><circle cx="${x + 31.5}" cy="${y + 18}" r="${(Math.sqrt(p) * 2.8).toFixed(1)}" class="voll"/><text x="${x + 3}" y="${y + 13}" class="klein">${k}</text></g>`; }).join("")}${T(4, 170, "Länder", "klein")}${T(4, 210, "Menschen", "klein")}<text id="n1" x="336" y="170" class="klein ende fett"></text><text id="n2" x="336" y="210" class="klein ende fett"></text><g id="b"></g>`);
        const z = zeile(el);
        const mal = (i) => {
          const n = ja.filter(Boolean).length, p = LAND.reduce((q, l, j) => q + (ja[j] ? l[2] : 0), 0), nein = 27 - n, ok1 = n >= 15, ok2 = p >= 65, gilt = ok1 && (ok2 || nein < 4);
          $$(s, ".l").forEach((g, j) => { setze(g.children[0], { class: `${ja[j] ? "fb" : "fd"} rand` }); setze(g.children[1], { class: `${ja[j] ? "fc" : "fp"} rand voll` }); setze(g.children[2], { class: `klein fett ${ja[j] ? "aufb" : ""}` }); });
          const balken = (y, q, m, ok) => `<rect x="4" y="${y}" width="332" height="13" class="fd rand"/><rect x="4" y="${y}" width="${(332 * Math.min(1, q)).toFixed(1)}" height="13" class="${ok ? "fb" : "fa"} rand"/><path class="lt dick" d="M${(4 + 332 * m).toFixed(1)} ${y - 6}V${y + 19}"/>`;
          $(s, "#b").innerHTML = balken(176, n / 27, 15 / 27, ok1) + balken(216, p / 100, 0.65, ok2);
          $(s, "#n1").textContent = `${n} von 27, nötig 15`; $(s, "#n2").textContent = `${zahl(p, 1)} %, nötig 65`;
          z.innerHTML = `${i === undefined ? "" : `${LAND[i][1]} sagt ${ja[i] ? "Ja" : "Nein"}. `}${gilt ? (ok2 ? "<b>Angenommen.</b>" : "<b>Angenommen</b>, zum Blockieren bräuchte es vier Länder.") : ok1 ? `<b>Abgelehnt:</b> ${n} Länder, aber zu wenige Menschen.` : "<b>Abgelehnt:</b> zu wenige Länder."}`;
        };
        tippbar(s, ".l", (i) => { ja[i] = !ja[i]; mal(i); });
        $$(s, ".l").forEach((g, i) => setze(g, { "aria-label": LAND[i][1] }));
        knopf(el, "Alle auf Nein", (k) => { const w = k.textContent !== "Alle auf Nein"; ja.fill(w); k.textContent = w ? "Alle auf Nein" : "Alle auf Ja"; mal(); });
        zeile(el, "Der Kreis zeigt die Einwohnerzahl. Werte des Rates für 2027, sie werden jedes Jahr neu festgelegt."); mal();
      },
    },
    {
      h: "Verordnung sofort, Richtlinie über Umweg",
      t: ["Eine Verordnung gilt in allen 27 Ländern direkt und gleich. Die nationalen Parlamente müssen dafür nichts mehr beschließen. So sind zum Beispiel die Roaminggebühren geregelt.",
        "Eine Richtlinie gibt nur das Ziel vor. Wie sie es erreichen, legen die Länder in eigenen Gesetzen fest, in Österreich etwa im Nationalrat. So war es beim Einwegplastik: gleiches Ziel, eigene Regeln je Land."],
      g(el) {
        const x = [44, 128, 212, 296], daecher = ["M-32 -40L0 -66L32 -40Z", "M-32 -40V-52H-18V-62H18V-52H32V-40Z", "M-32 -40Q0 -84 32 -40Z", "M-32 -40L-16 -62L0 -40L16 -62L32 -40Z"], farbe = ["fa", "fb", "fc", "fd"]; let art = 0, t0 = 0, jetzt = 0;
        const s = bild(el, 340, 214, "Ein EU-Gesetz kommt in vier Ländern an", `<path class="ld punktiert" d="${x.map((a) => `M170 58Q${a} 60 ${a} 128`).join("")}"/>${x.map((a, i) => `<g transform="translate(${a} 206)"><rect x="-28" y="-40" width="56" height="40" class="fp rand"/><path class="fd rand" d="${daecher[i]}"/><path class="fl" d="M-7 0V-18H7V0ZM-22 -30H-13V-20H-22ZM13 -30H22V-20H13Z"/></g>`).join("")}<g id="d"></g><g id="o"></g>`);
        const z = zeile(el), ziel = (a, b, g) => `<g transform="translate(${a} ${b}) scale(${g})"><circle r="15" class="fp rand"/><circle r="9.500" class="fa rand"/><circle r="3.500" class="fp rand"/></g>`;
        const mal = (q) => {
          const u = Math.min(1, q / 0.6);
          $(s, "#d").innerHTML = x.map((a, i) => { const X = (1 - u) ** 2 * 170 + 2 * u * (1 - u) * a + u * u * a, Y = (1 - u) ** 2 * 58 + 2 * u * (1 - u) * 60 + u * u * 118, da = q > 0.62 + i * 0.09; return art && da ? `${blatt(a, 116, farbe[i], 0.95 + (i % 2) * 0.12, i === 1 ? '<path class="lt" d="M-8 12H8"/>' : i === 2 ? '<path class="lt" d="M-8 12H0"/>' : "")}` : art ? ziel(X, Y, 0.8) : `${blatt(X, Y, "fa", 0.95)}`; }).join("");
        };
        lauf(el, (t) => { jetzt = t; mal((1 + (t - t0) * 0.28) % 2.1); });
        wahl(el, ["Verordnung", "Richtlinie"], (i) => { art = i; t0 = jetzt; $(s, "#o").innerHTML = i ? ziel(170, 32, 1.75) : blatt(170, 32, "fa", 1.45); mal(1); z.innerHTML = i ? "Alle bekommen <b>dasselbe Ziel</b>. Jedes Land schreibt dazu ein eigenes Gesetz." : "Überall gilt <b>genau derselbe Text</b>, ohne weiteres Gesetz."; });
      },
    },
  ],
  paare: [["Kommission", "schreibt den Entwurf"], ["Rat", "Ministerinnen und Minister der 27 Länder"], ["Trilog", "informelle Verhandlung zu dritt"], ["Richtlinie", "gibt nur das Ziel vor"]],
  merk: "Die Kommission schlägt vor, Parlament und Rat müssen denselben Text beschließen. Eine Verordnung gilt danach direkt, eine Richtlinie erst über ein eigenes Gesetz in jedem Land.",
  frage: { f: "Im Rat sagen nur Deutschland, Frankreich und Italien Nein, 24 Länder sagen Ja. Was passiert?", a: ["Abgelehnt, es fehlen Menschen für die 65 Prozent", "Angenommen, für eine Blockade braucht es vier Länder", "Abgelehnt, die größten Länder haben ein Vetorecht"], r: 1, w: "Die 24 Länder vertreten zwar nur rund 53 Prozent der Menschen (Zahlen für 2027). Weil aber weniger als vier dagegen sind, gilt der Beschluss trotzdem." },
  quellen: [["Rat der EU: Qualifizierte Mehrheit", "https://www.consilium.europa.eu/de/council-eu/voting-system/qualified-majority/"], ["Rat der EU: Bevölkerungszahlen für 2027 (Dokument 14916/26)", "https://data.consilium.europa.eu/doc/document/ST-14916-2026-INIT/en/pdf"], ["Europäische Union: Arten von Rechtsvorschriften", "https://european-union.europa.eu/institutions-law-budget/law/types-legislation_de"], ["Parlament Österreich: Das Europäische Parlament", "https://www.parlament.gv.at/eu-internationales/europaeische-union/institutionen/das-europaeische-parlament"], ["Europäisches Parlament: Gesetzgebungsbefugnis und Dauer", "https://www.europarl.europa.eu/about-parliament/de/parliaments-powers/legislative-powers"], ["Summen der Bevölkerungsanteile: eigene Rechnung", ""]],
};
