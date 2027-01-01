import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, grenze, T } from "../grafik.js";

const HIRN = "M120 118C106 94 118 64 142 52C160 34 192 24 220 27C256 24 292 42 310 70C328 96 326 124 310 140C298 150 282 150 268 150C258 172 234 176 214 167C194 172 174 164 166 150C146 152 128 138 120 118Z";
const FURCHEN = "M136 112C132 92 144 76 160 76M164 128C184 118 176 100 158 98M178 40C170 54 184 64 194 58M214 30C206 48 222 60 232 50M236 70C222 76 204 72 196 82M262 36C254 52 268 64 280 56M300 74C284 74 276 86 286 98M316 112C300 106 288 114 292 128M250 100C262 92 270 100 268 112";
const symbole = [
  `<path class="fc rand" d="M0 -13L4 -4L13 -4L6 2L9 11L0 6L-9 11L-6 2L-13 -4L-4 -4Z"/>`,
  `<path class="fa rand" d="M0 12C-10 4 -13 -1 -13 -5A6.500 6.500 0 0 1 0 -7A6.500 6.500 0 0 1 13 -5C13 -1 10 4 0 12Z"/>`,
  `<path class="fb rand" d="M-10 11V-1H10V11Z"/><path class="fa rand" d="M-14 -1L0 -13L14 -1Z"/>`,
  `<path class="fb rand" d="M0 -14C8 -3 10 1 10 4A10 10 0 0 1 -10 4C-10 1 -8 -3 0 -14Z"/>`,
  `<path class="lt fett" d="M-2 0H13M8 0V6M12 0V6"/><circle cx="-6" r="6" class="fc rand"/>`,
  `<path class="fc rand" d="M5 -13A13 13 0 1 0 12 7A11 11 0 0 1 5 -13Z"/>`,
  `<path class="lt dick" d="M0 0V13"/>${[0, 72, 144, 216, 288].map((w) => `<circle cy="-7" r="5" class="fa rand" transform="translate(0 -3) rotate(${w})"/>`).join("")}<circle cy="-3" r="4" class="fc rand"/>`,
  `<path class="fb rand" d="M-12 11C-14 -6 -2 -14 13 -13C14 2 6 13 -12 11Z"/><path class="lt" d="M-12 11L5 -5"/>`,
  `<circle r="11" class="fp rand"/><path class="lt dick" d="M0 -6V0L5 3"/>`,
  `<path class="fa rand" d="M-12 -4H10V4A8 8 0 0 1 2 12H-4A8 8 0 0 1 -12 4Z"/><path class="lt dick" d="M10 -1C17 -1 17 7 9 7"/><path class="lt" d="M-5 -13V-8M2 -13V-8"/>`,
];
export const karte = {
  id: "erinnerung", kat: "koerper", titel: "Wie merkt sich das Gehirn etwas?", kurz: "Erinnerung",
  deckel: `<g transform="translate(-89 11) scale(.87)"><path class="lt" style="stroke-width:24px" d="M250 158C252 176 256 184 260 192"/><path class="fa rand" d="${HIRN}"/></g><path class="lt sehrfett" style="stroke-width:7px" d="M38 98L76 60L114 92L158 72M76 60L90 134L114 92M90 134L148 122L158 72M38 98L90 134"/>${[[38, 98], [76, 60], [114, 92], [158, 72], [90, 134], [148, 122]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 13 : 11}" class="${i % 2 ? "fc" : "fp"} rand"/>`).join("")}`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen. Was aktiv ist, leuchtet überall gleich (fc). ---- */
const stern = (r) => `M${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, q = i % 2 ? r * 0.58 : r; return `${(q * Math.sin(a)).toFixed(1)} ${(-q * Math.cos(a)).toFixed(1)}`; }).join("L")}Z`;
// Die vier Teile der Keks-Erinnerung
const TEIL = {
  Zimtduft: `<rect x="-14" y="5" width="28" height="8" rx="3" fill="#A8652F" class="rand" transform="rotate(-8)"/><path class="lt dick" d="M-8 0q-5 -5 0 -9t0 -8M1 -1q-5 -5 0 -9t0 -8M10 -2q-5 -5 0 -9t0 -8"/>`,
  Radio: `<path class="lt dick" d="M6 -9L13 -17"/><rect x="-16" y="-9" width="32" height="21" rx="4" class="fb rand"/><circle cx="-6" cy="1.500" r="6" class="fp rand"/><path class="lt dick" d="M5 -2H11M5 4H11"/>`,
  Handschuh: `<path class="fa rand" d="M-10 15V-4C-10 -18 6 -18 6 -4V1C8 -6 17 -5 14 3L7 10V15Z"/><path class="lt dick" d="M-10 9H7"/>`,
  Keks: `<path d="${stern(17)}" fill="#D99A55" class="rand"/><circle cx="-4" cy="-3" r="2" class="fl"/><circle cx="5" cy="0" r="2" class="fl"/><circle cx="-2" cy="6" r="2" class="fl"/>`,
};
const marke = (n, x, y, an, r = 25) => `<g transform="translate(${x} ${y})"><circle class="k ${an ? "fc" : "fp"} rand" r="${r}"/><g style="pointer-events:none">${TEIL[n]}</g></g>`;
const GRUEN = "#A5D184", HALM = "#4C8A3A", ERDE = "#C49A63";
const halm = (x, y) => `M${(x - 4).toFixed(1)} ${y.toFixed(1)}l-3 -9M${x.toFixed(1)} ${y.toFixed(1)}v-12M${(x + 4).toFixed(1)} ${y.toFixed(1)}l3 -9`;
const bogen = (u, h = 78) => { const q = 1 - u, P = [[62, h], [130, h - 46], [210, h + 46], [278, h]], g = [q ** 3, 3 * q * q * u, 3 * q * u * u, u ** 3]; return [0, 1].map((i) => P.reduce((s, p, j) => s + p[i] * g[j], 0)); };
// Wiese mit Trampelpfad, k = 0 (zugewachsen) bis 1 (breit ausgetreten)
const wiese = (k) => {
  const r = wuerfel(31), frei = [[24, 32], [70, 30], [118, 24], [176, 30], [232, 32], [300, 34], [30, 128], [88, 128], [140, 116], [200, 134], [252, 128], [312, 126], [170, 138], [56, 138]];
  const auf = Array.from({ length: 15 }, (_, i) => { const [x, y] = bogen(0.12 + i * 0.054); return [x + (r() - 0.5) * 6, y + 6 + (r() - 0.5) * 12, ((i * 7) % 15) / 15]; }).filter(([, , q]) => q >= k);
  return `<rect x="4" y="8" width="332" height="138" rx="12" fill="${GRUEN}" class="rand"/><path d="M62 78C130 32 210 124 278 78" fill="none" stroke="${ERDE}" stroke-linecap="round" style="stroke-width:${(3 + 27 * k).toFixed(1)}px" opacity="${(0.25 + 0.75 * Math.min(1, k * 1.6)).toFixed(2)}"/><path fill="none" stroke="${HALM}" stroke-width="2" stroke-linecap="round" d="${[...frei, ...auf].map(([x, y]) => halm(x, y)).join("")}"/>`;
};
// Nervenzelle mit Fäden
const zelle = (x, y, an) => `<g transform="translate(${x} ${y})"><path class="${an ? "lc" : "lt"} fett" style="stroke-width:3.6px" d="M0 0C-3 -14 -4 -20 -10 -30M-3 -17Q2 -25 9 -31M0 0C12 8 15 13 18 27M12 11Q20 13 27 24M0 0C-3 12 -6 17 -5 31M0 0C-13 7 -16 12 -22 22M0 0C-10 -8 -15 -14 -25 -19"/><circle r="17" class="${an ? "fc" : "fd"} rand"/><circle r="6" class="fp rand voll"/></g>`;

// Küche aus sechs Puzzleteilen. o sagt, was an den vier veränderlichen Stellen liegt.
const WAND = { Bild: `<rect x="126" y="24" width="48" height="40" class="fp rand"/><path class="fb rand" d="M126 64L142 42L152 54L160 46L174 64Z"/>`, Uhr: `<circle cx="150" cy="44" r="23" class="fp rand"/><path class="lt dick" d="M150 44V28M150 44L161 50"/>` };
const LICHT = { Lampe: `<path class="lt dick" d="M250 0V24"/><path class="fa rand" d="M226 52L238 24H262L274 52Z"/>`, Kugel: `<path class="lt dick" d="M250 0V22"/><circle cx="250" cy="40" r="19" class="fc rand"/>` };
const TISCH = { Kekse: [[132, 122], [168, 122]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.82)" d="${stern(17)}" fill="#D99A55" class="rand"/>`).join(""), Kuchen: `<path d="M124 134V114Q150 100 176 114V134Z" fill="#D99A55" class="rand"/><path class="fp rand" d="M124 116Q150 100 176 116Q168 124 160 117Q150 126 142 117Q132 124 124 116Z"/>` };
const HOCKER = { Radio: `<path class="lt dick" d="M262 110L270 98"/><rect x="226" y="110" width="48" height="28" rx="4" class="fb rand"/><circle cx="240" cy="124" r="8" class="fp rand"/><path class="lt dick" d="M256 119H267M256 128H267"/>`, Katze: `<path class="fl" d="M232 138Q230 116 244 114L241 101L248 106H254L261 101L259 114Q270 120 268 138Z"/><path class="lt fett" d="M266 136Q282 132 276 116"/><circle cx="247" cy="111" r="1.800" class="fp"/><circle cx="254" cy="111" r="1.800" class="fp"/>` };
const naht = `<path class="lt" d="M100 0V34a9 9 0 1 1 0 18V90M200 0V34a9 9 0 1 0 0 18V90M100 90V126a9 9 0 1 0 0 18V180M200 90V126a9 9 0 1 1 0 18V180M0 90H42a9 9 0 1 1 18 0H142a9 9 0 1 0 18 0H242a9 9 0 1 1 18 0H300"/><rect width="300" height="180" fill="none" class="lt dick"/>`;
const kueche = (o) => `<rect width="300" height="180" class="fd"/><rect y="160" width="300" height="20" class="fp"/><path class="lt" d="M0 160H300"/><rect x="20" y="18" width="60" height="52" fill="#A9D8F0" class="rand"/><path class="lt dick" d="M50 18V70M20 44H80"/><rect x="18" y="102" width="64" height="62" rx="4" class="fp rand"/><rect x="28" y="120" width="44" height="32" rx="3" fill="#F2A03D" class="rand"/><path class="lt dick" d="M28 111H34M42 111H48M56 111H62"/><path class="lt dick" d="M112 138V166M188 138V166"/><rect x="108" y="134" width="84" height="8" class="fp rand"/><path class="lt dick" d="M230 142V166M270 142V166"/><rect x="222" y="138" width="56" height="7" class="fp rand"/>${WAND[o.wand]}${LICHT[o.licht]}${TISCH[o.tisch]}${HOCKER[o.hocker]}`;
const DAMALS = { wand: "Bild", licht: "Lampe", tisch: "Kekse", hocker: "Radio" };

export default {
  einstieg: "Was hast du vor drei Wochen zu Mittag gegessen? Keine Ahnung. Aber wie es als Kind in einer bestimmten Küche gerochen hat, weißt du vielleicht heute noch. Was passiert da im Kopf?",
  schaetz: { f: "Jemand lernt sinnlose Silben auswendig und am nächsten Tag noch einmal. Wie viel Prozent der Arbeit erspart er sich beim zweiten Mal?", min: 0, max: 100, schritt: 1, r: 34, e: "Prozent", w: "Nur rund ein Drittel. Das hat Hermann Ebbinghaus vor rund 140 Jahren an sich selbst gemessen. Warum so viel verloren geht, steht in Teil 2." },
  teile: [
    {
      titel: "Was ist eine Erinnerung?",
      schritte: [
        {
          h: "Eine Erinnerung besteht aus Teilen",
          t: ["Denk an Kekse, die gerade aus dem Ofen kommen. Vielleicht siehst du sie vor dir. Du riechst den Zimt, spürst die Wärme, hörst das Radio in der Küche. Alles ist auf einmal da.",
            "Trotzdem liegt in deinem Kopf kein Film davon. Fürs Sehen, Hören, Riechen und Fühlen sind verschiedene Stellen im Gehirn zuständig. Jede behält ihren Teil. Die Erinnerung ist also über viele Stellen verteilt."],
          g(el) {
            const D = [["Zimtduft", "riechen", 46, 96, 112], ["Radio", "hören", 128, 158, 126], ["Handschuh", "fühlen", 212, 184, 42], ["Keks", "sehen", 294, 250, 96]], an = [true, false, false, false];
            const s = bild(el, 340, 246, "Gehirn mit vier Stellen, darunter vier Teile einer Erinnerung zum Antippen", `<g transform="translate(-52 -18)"><path class="fd rand" d="M246 150C248 168 250 172 250 178H280C276 172 275 166 276 150Z"/><path class="fd rand" d="${HIRN}"/><path class="ld dick" d="${FURCHEN}"/></g><g id="l"></g>${D.map(([, , , x, y]) => `<circle class="o rand" cx="${x}" cy="${y}" r="17"/>`).join("")}${D.map(([n, t, x]) => `<g class="m" aria-label="${t}"><rect x="${x - 38}" y="176" width="76" height="68" fill="none" pointer-events="all"/>${marke(n, x, 202, false)}${T(x, 242, t, "klein mitte")}</g>`).join("")}`);
            const z = zeile(el);
            const mal = () => {
              $$(s, ".k").forEach((c, i) => setze(c, { class: `k ${an[i] ? "fc" : "fp"} rand` })); $$(s, ".o").forEach((c, i) => setze(c, { class: `o ${an[i] ? "fc" : "fp"} rand` }));
              $(s, "#l").innerHTML = D.map(([, , x, X, Y], i) => (an[i] ? `<path class="lt dick" d="M${x} 177L${X} ${Y}"/>` : "")).join("");
              const n = an.filter(Boolean).length; z.innerHTML = n === 4 ? "Alle vier Stellen sind aktiv. <b>Zusammen</b> ist das die Erinnerung." : n === 0 ? "Nichts ist aktiv. Du denkst gerade nicht an Kekse." : `${n} von 4 Teilen ${n === 1 ? "ist" : "sind"} da. <b>Tipp die anderen an.</b>`;
            };
            tippbar(s, ".m", (i) => { an[i] = !an[i]; mal(); }); mal();
            zeile(el, "Die Stellen sind nur ungefähr eingezeichnet.");
          },
        },
        {
          h: "Nervenzellen geben Signale weiter",
          t: ["Wer merkt sich da eigentlich etwas? Dein Gehirn enthält Milliarden winziger <b>Nervenzellen</b>. Jede hat feine Fäden, die zu anderen Nervenzellen führen.",
            "Eine einzelne kann nicht viel. Sie bekommt ein Signal, und wenn es stark genug ist, wird sie aktiv und gibt es weiter. Von Keksen weiß sie nichts. Es kommt also darauf an, wer mit wem verbunden ist."],
          g(el) {
            const X = [70, 180, 290], s = bild(el, 340, 130, "Drei Nervenzellen hintereinander, ein Signal kommt von links", `<g class="zu"></g><path class="lt" style="stroke-width:3.6px" d="M0 64H70C105 50 145 78 180 64S255 50 290 64H344"/><g id="z"></g><g id="p" class="voll"></g>`);
            const z = zeile(el); let w = 3, t = 0;
            const mal = () => {
              const stark = w > 5, p = ruhig() ? 3 : t % 4.2, an = (i) => stark && p > 0.8 + i * 1.1 && p < 4;
              $(s, "#z").innerHTML = X.map((x, i) => zelle(x, 64, an(i))).join("");
              const x = p < 0.8 ? (p / 0.8) * 70 : 70 + (p - 0.8) * 100, y = x < 70 ? 64 : 64 - 8 * Math.sin(((x - 70) / 110) * 2 * Math.PI);
              $(s, "#p").innerHTML = p < 0.8 || (stark && x < 350) ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${3 + w * 0.7}" class="fa rand"/>` : "";
            };
            lauf(el, (q) => { t = q; mal(); });
            regler(el, { name: "Signal", min: 1, max: 10, wert: 3, text: (v) => (v > 5 ? "stark" : "schwach") }, (v) => { w = v; mal(); z.innerHTML = v > 5 ? "Stark genug: Jede Zelle <b>leuchtet auf</b> und gibt das Signal weiter." : "Zu schwach: Die erste Zelle <b>rührt sich nicht</b>. Hier ist Schluss."; });
            zeile(el, "Vereinfacht. Echte Nervenzellen bekommen Signale von sehr vielen anderen gleichzeitig.");
          },
        },
        {
          h: "Gemeinsam benutzt, besser verbunden",
          t: ["Stell dir eine Wiese vor. Geht einmal jemand drüber, sieht man danach fast nichts. Gehen viele denselben Weg, entsteht ein Trampelpfad. Und auf dem geht es sich leichter.",
            "So ähnlich ist es zwischen Nervenzellen. Sind zwei immer wieder gemeinsam aktiv, etwa beim Zimtduft und beim Anblick der Kekse, wird ihre Verbindung stärker. Das nächste Signal kommt dann leichter durch. Darauf beruht nach heutigem Wissen das <b>Lernen</b>."],
          g(el) {
            const s = bild(el, 340, 154, "Wiese mit einem Trampelpfad zwischen Zimtduft und Keks", `<g id="w"></g>${marke("Zimtduft", 44, 78, true, 27)}${marke("Keks", 296, 78, true, 27)}`);
            const z = zeile(el);
            regler(el, { name: "Gemeinsam erlebt", min: 0, max: 10, wert: 1, text: (w) => `${w}-mal` }, (w) => { $(s, "#w").innerHTML = wiese(w / 10); z.innerHTML = w === 0 ? "Zimt und Kekse haben noch <b>nichts miteinander zu tun</b>." : w < 4 ? "Eine schwache Spur, <b>kaum zu sehen</b>." : w < 8 ? "Langsam entsteht ein <b>Pfad</b>." : "Ein breiter Pfad: Zimt führt jetzt <b>fast von selbst</b> zu den Keksen."; });
            zeile(el, "Bild für die Verbindung zwischen zwei Gruppen von Nervenzellen. Wie oft es braucht, ist sehr verschieden.");
          },
        },
        {
          h: "Ein Teil holt die anderen",
          t: ["Jahre später stehst du in einem fremden Haus, und es riecht nach Zimt. Die Nervenzellen für den Duft werden aktiv. Von dort führen gute Pfade weiter: zu den Keksen, zur Wärme, zum Radio.",
            "So wird vieles wieder aktiv, was damals gemeinsam aktiv war. Das ist <b>Erinnern</b>. Die Erinnerung sitzt also nicht in einer einzelnen Zelle. Sie steckt in den Verbindungen zwischen vielen."],
          g(el) {
            const N = [["Zimtduft", 50, 52], ["Keks", 290, 52], ["Radio", 50, 160], ["Handschuh", 290, 160]], V = [[0, 1], [0, 2], [1, 3], [2, 3], [0, 3]], tiefe = (a, b) => (a === b ? 0 : V.some(([x, y]) => (x === a && y === b) || (x === b && y === a)) ? 1 : 2);
            const s = bild(el, 340, 212, "Vier Teile der Erinnerung, durch Pfade verbunden, zum Antippen", `<rect x="4" y="6" width="332" height="200" rx="12" fill="${GRUEN}" class="rand"/><path fill="none" stroke="${HALM}" stroke-width="2" stroke-linecap="round" d="${[[110, 34], [170, 30], [236, 34], [18, 110], [100, 124], [140, 140], [210, 96], [240, 84], [322, 110], [120, 194], [180, 198], [230, 192]].map(([x, y]) => halm(x, y)).join("")}"/>${V.map(([a, b]) => `<path class="v" fill="none" stroke="${ERDE}" stroke-linecap="round" d="M${N[a][1]} ${N[a][2]}L${N[b][1]} ${N[b][2]}"/>`).join("")}${N.map(([n, x, y]) => `<g class="n" aria-label="${n}"><circle cx="${x}" cy="${y}" r="36" fill="none" pointer-events="all"/>${marke(n, x, y, false, 28)}</g>`).join("")}`);
            const z = zeile(el); let stark = 0, von = null, t0 = 0, jetzt = 0;
            const mal = () => $$(s, ".k").forEach((c, i) => setze(c, { class: `k ${von !== null && (i === von || (stark && (ruhig() || jetzt - t0 > tiefe(von, i) * 0.55))) ? "fc" : "fp"} rand` }));
            lauf(el, (t) => { jetzt = t; mal(); });
            const nimm = (i) => { von = i; t0 = jetzt; mal(); z.innerHTML = stark ? `<b>${N[i][0]}</b> genügt. Über die Pfade wird der Rest auch aktiv.` : `Nur <b>${N[i][0]}</b> leuchtet. Die Pfade sind zu schmal, das Signal kommt nicht durch.`; };
            wahl(el, ["Schmale Pfade", "Breite Pfade"], (i) => { stark = i; $$(s, ".v").forEach((v) => { v.style.strokeWidth = stark ? "20px" : "4px"; setze(v, { opacity: stark ? 1 : 0.5 }); }); nimm(0); });
            tippbar(s, ".n", nimm);
            zeile(el, "Tipp auch die anderen Teile an. Stark vereinfacht.");
          },
        },
      ],
      merk: "Eine Erinnerung ist ein Netz aus Nervenzellen, die gemeinsam aktiv waren. Was oft gemeinsam aktiv ist, wird besser verbunden. Darum reicht später ein Duft, und vieles andere kommt mit.",
      frage: { f: "Du hörst ein altes Lied und denkst sofort an einen Sommer am See. Was passiert da?", a: ["Eine einzelne Zelle hat den ganzen Sommer gespeichert", "Das Lied startet im Kopf einen fertigen Film", "Vom Lied führt ein guter Pfad zu den Bildern vom See"], r: 2, w: "Lied und See waren damals gemeinsam aktiv, darum sind ihre Nervenzellen gut verbunden. Das Lied weckt den Rest des Netzes." },
    },
    {
      titel: "Warum vergessen wir?",
      schritte: [
        {
          h: "Das meiste wird nie gespeichert",
          t: ["Mach zuerst den Versuch unten. Vier Bilder merkst du dir wahrscheinlich leicht, acht kaum. Was du gerade im Kopf hast, steht nämlich nur auf einem kleinen Notizzettel, dem <b>Kurzzeitgedächtnis</b>.",
            "Darauf haben etwa vier Dinge Platz, und sie verschwinden bald wieder. Vor allem, womit du dich länger beschäftigst oder was dich berührt, hinterlässt eine Spur: Verbindungen zwischen Nervenzellen werden stärker, wie ein Trampelpfad in der Wiese. Das meiste andere ist weg, bevor es gespeichert war."],
          g(el) {
            let n = 4, ab = 0, lage = 0, uhr = 0, k; const nr = (i) => (ab + i * 3) % 10;
            const s = bild(el, 340, 172, "Verdeckte Karten mit Bildern zum Merken", `<g id="k"></g>`), z = zeile(el);
            const mal = () => { $(s, "#k").innerHTML = Array.from({ length: n }, (_, i) => { const x = 8 + (i % 4) * 83, y = (n === 4 ? 46 : 6) + Math.floor(i / 4) * 84, auf = lage === 1 || lage === 3; return `<rect x="${x}" y="${y}" width="75" height="76" rx="8" class="${auf ? "fp" : "fd"} rand"/>${auf ? `<g transform="translate(${x + 37.5} ${y + 38}) scale(1.7)">${symbole[nr(i)]}</g>` : T(x + 37.5, y + 46, "?", "gross mitte")}`; }).join(""); if (k) k.textContent = ["Vier Sekunden zeigen", "Gut hinschauen …", "Aufdecken", "Neue Bilder"][lage]; };
            const neu = (i) => { clearTimeout(uhr); n = i ? 8 : 4; lage = 0; ab = (ab + 1) % 10; mal(); z.innerHTML = `${i ? "Acht" : "Vier"} Karten. Zeig sie kurz und <b>merk dir die Bilder</b>.`; };
            wahl(el, ["4 Bilder", "8 Bilder"], neu);
            k = knopf(el, "", () => {
              if (lage === 1) return;
              if (lage === 0) { lage = 1; mal(); z.innerHTML = "Gut hinschauen."; uhr = setTimeout(() => { if (!el.isConnected) return; lage = 2; mal(); z.innerHTML = "Was war drauf? <b>Sag es laut</b>, dann deck auf."; }, 4000); return; }
              if (lage === 2) { lage = 3; mal(); z.innerHTML = n === 4 ? "Alle gewusst? Vier passen meist <b>gut auf den Zettel</b>. Probier acht." : "Da fehlen meist welche. <b>Der Zettel war voll.</b>"; return; }
              neu(n === 8 ? 1 : 0);
            });
            mal();
          },
        },
        {
          h: "Frische Spuren verblassen zuerst schnell",
          t: ["Und was doch gespeichert wurde? Vor rund 140 Jahren lernte Hermann Ebbinghaus sinnlose Silben auswendig. Später lernte er dieselben noch einmal. Das ging schneller, weil ein Rest noch da war. Diese Ersparnis maß er.",
            "Nach einem Tag ersparte er sich nur noch ein Drittel der Arbeit, nach einem Monat ein Fünftel. Am Anfang geht es also steil bergab, dann immer langsamer. Was den ersten Tag übersteht, hält oft länger."],
          g(el) {
            const Z = [["sofort", 10], ["20 Minuten", 6], ["1 Stunde", 4], ["9 Stunden", 4], ["1 Tag", 3], ["2 Tage", 3], ["6 Tage", 3], ["1 Monat", 2]], W = ["WUX", "KEB", "ZOF", "LAJ", "PIM", "DUR", "HIB", "NAZ", "GEK", "TOS"];
            const s = bild(el, 340, 132, "Zehn Karten mit Silben, die mit der Zeit verblassen", W.map((w, i) => `<g class="c" transform="translate(${5 + (i % 5) * 67} ${4 + Math.floor(i / 5) * 66})"><rect width="62" height="58" rx="6" class="fc rand"/>${T(31, 34, w, "mitte fett aufc")}</g>`).join(""));
            const z = zeile(el);
            regler(el, { name: "Zeit danach", min: 0, max: 7, wert: 1, text: (i) => Z[i][0] }, (i) => { const n = Z[i][1]; $$(s, ".c").forEach((g, j) => setze(g, { opacity: (j * 7) % 10 < n ? 1 : 0.18 })); z.innerHTML = i === 0 ? "Frisch gelernt: <b>Alles sitzt.</b>" : `Beim zweiten Lernen spart er sich noch <b>${n} von 10</b> Teilen der Arbeit.`; });
            zeile(el, "Jede Karte steht für ein Zehntel der Arbeit. Gerundete Messwerte von Ebbinghaus.");
          },
        },
        {
          h: "Ähnliches kommt einander in die Quere",
          t: ["Wo steht heute dein Auto? Wer jeden Tag am selben Parkplatz parkt, hat viele fast gleiche Spuren im Kopf und erwischt leicht die von gestern. Warst du nur einmal dort, passiert das kaum.",
            "Vergessen heißt also nicht immer, dass etwas gelöscht ist. Manchmal findest du nur nicht hin. Vermutlich räumt das Gehirn auch selbst auf und schwächt Verbindungen. Das wäre nützlich: Den Parkplatz vom vorigen Dienstag brauchst du nicht mehr."],
          g(el) {
            const P = [5, 2, 7, 0, 3, 6, 1, 4]; let n = 5, auf = false, k;
            const s = bild(el, 340, 190, "Parkplatz von oben mit den Autos aus deiner Erinnerung", `<rect x="4" y="4" width="332" height="182" rx="8" class="fd rand"/><path class="lp fett" d="${[0, 1, 2, 3, 4].map((i) => `M${18 + i * 76} 12V82M${18 + i * 76} 108V178`).join("")}"/><g id="a"></g>`);
            const z = zeile(el);
            const mal = () => {
              $(s, "#a").innerHTML = P.slice(0, n).map((p, i) => { const heute = i === n - 1, x = 56 + (p % 4) * 76, y = p < 4 ? 46 : 144; return `<g transform="translate(${x} ${y})" opacity="${n === 1 || (auf && heute) ? 1 : auf ? 0.16 : 0.5}"><rect x="-18" y="-32" width="36" height="64" rx="9" class="${auf && heute ? "fc" : "fb"} rand"/><rect x="-13" y="-14" width="26" height="10" rx="3" class="fp rand"/><rect x="-13" y="14" width="26" height="8" rx="3" class="fp rand"/></g>`; }).join("");
              z.innerHTML = n === 1 ? "Nur ein Bild im Kopf. <b>Da steht es.</b>" : auf ? "Das war <b>heute</b>. Die anderen waren von den Tagen davor." : `${n} Tage, ${n} fast gleiche Bilder. <b>Welches ist von heute?</b>`;
              if (k) k.textContent = auf ? "Noch einmal raten" : "Auflösen";
            };
            regler(el, { name: "Hier geparkt", min: 1, max: 8, wert: 5, text: (w) => (w === 1 ? "1 Tag" : `${w} Tage`) }, (w) => { n = w; auf = false; mal(); });
            k = knopf(el, "Auflösen", () => { auf = !auf; mal(); });
          },
        },
        {
          h: "Mit Abstand wiederholen",
          t: ["Zurück zur Wiese. Gehst du einen Pfad wieder, bevor er ganz zugewachsen ist, wird er fester und verwächst danach langsamer. Darum hilft Wiederholen.",
            "Es kommt aber auf den Abstand an. Viermal am selben Abend bringt auf Dauer weniger als viermal mit ein paar Tagen dazwischen. Das zeigen hunderte Versuche. Willst du etwas lange behalten, üb also lieber öfter kurz als einmal lang."],
          g(el) {
            const M = [[0, 0, 0, 0], [0, 2, 6, 13]], S = [3, 6, 14, 38]; let art = 0, tag = 1;
            const s = bild(el, 340, 224, "Trampelpfad und darunter eine Leiste mit 30 Tagen", `<g id="w"></g><path class="lt" d="M30 190H316"/><g id="p" class="voll"></g><path id="j" class="fl" d="M-7 12H7L0 2Z"/>${T(30, 221, "Tag 0", "klein mitte")}${T(312, 221, "Tag 30", "klein mitte")}`);
            const z = zeile(el), x = (d) => 30 + d * 9.4;
            const mal = () => {
              const da = M[art].filter((d) => d <= tag), k = art ? Math.exp(-(tag - da[da.length - 1]) / S[da.length - 1]) : Math.exp(-tag / 7);
              $(s, "#w").innerHTML = wiese(grenze(k, 0.03, 1)); $(s, "#p").innerHTML = M[art].map((d, i) => `<circle cx="${x(d)}" cy="${190 - (art ? 0 : i * 9)}" r="6" class="${d <= tag ? "fa" : "fp"} rand"/>`).join("");
              setze($(s, "#j"), { transform: `translate(${x(tag)} 196)` });
              z.innerHTML = art && da.length < 4 ? `${da.length}-mal geübt. Der Pfad wächst ein Stück zu, dann <b>übst du wieder</b>.` : k > 0.6 ? "Der Pfad ist <b>gut ausgetreten</b>." : k > 0.25 ? (art ? "Nach dem vierten Mal hält er <b>viel länger</b>." : "Er wächst <b>schon wieder zu</b>.") : "Fast <b>zugewachsen</b>. Alles an einem Abend hat nicht lange gehalten.";
            };
            wahl(el, ["An einem Tag", "Mit Abstand"], (i) => { art = i; mal(); });
            regler(el, { name: "Tage vergehen", min: 0, max: 30, wert: 5, text: (w) => `Tag ${w}` }, (w) => { tag = w; mal(); });
            zeile(el, "Jeder Punkt ist einmal üben. Vereinfachtes Modell, die Tage sind ein Beispiel.");
          },
        },
        {
          h: "Im Schlaf geht es weiter",
          t: ["Einen Teil der Arbeit macht dein Gehirn ohne dich. Im Schlaf werden Zellen, die beim Lernen gemeinsam aktiv waren, zum Teil noch einmal aktiv. Es ist, als ginge in der Nacht jemand deine neuen Pfade ab.",
            "Gut belegt ist: Meist bleibt mehr hängen, wenn du nach dem Lernen schläfst, als wenn du wach bleibst. Das Abgehen dürfte ein Grund dafür sein. Das Rezept ist also einfach: lernen, schlafen und ein paar Tage später wiederholen."],
          g(el) {
            let wach = 0, h = 2, t = 0;
            const s = bild(el, 340, 154, "Trampelpfad in der Nacht", `<g id="w"></g><rect id="n" x="4" y="8" width="332" height="138" rx="12" fill="#16244A"/><g id="f" class="voll"></g><g id="h"></g>`);
            const z = zeile(el);
            const fuss = () => { $(s, "#f").innerHTML = !wach && h > 0 && h < 8 ? [0, 1, 2, 3, 4, 5].map((i) => { const u = (((ruhig() ? 4 : t) * 0.12 + i * 0.045) % 1.1); if (u > 1) return ""; const [x, y] = bogen(u), [X, Y] = bogen(Math.min(1, u + 0.02)), w = (Math.atan2(Y - y, X - x) * 180) / Math.PI; return `<ellipse transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})" cy="${i % 2 ? 6 : -6}" rx="7" ry="4" class="fc rand"/>`; }).join("") : ""; };
            const mal = () => {
              const q = h / 8; $(s, "#w").innerHTML = wiese(wach ? 0.45 - 0.22 * q : 0.45 + 0.35 * q); setze($(s, "#n"), { opacity: h === 8 ? 0 : h === 0 ? 0.3 : 0.55 });
              $(s, "#h").innerHTML = h === 8 ? `<circle cx="304" cy="36" r="15" fill="#FFD23F" class="rand"/>` : `<path transform="translate(304 36) scale(1.2)" fill="#FFE9A8" class="rand" d="M5 -13A13 13 0 1 0 12 7A11 11 0 0 1 5 -13Z"/>`;
              z.innerHTML = h === 0 ? "Am Abend: Der Pfad ist <b>frisch und schmal</b>." : h === 8 ? (wach ? "Am Morgen: Der Pfad ist <b>schmäler geworden</b>." : "Am Morgen: Der Pfad ist <b>breiter als am Abend</b>.") : wach ? "Wach geblieben: <b>Niemand geht den Pfad ab.</b>" : "Du schläfst, und <b>der Pfad wird weiter benutzt</b>."; fuss();
            };
            lauf(el, (q) => { t = q; fuss(); });
            wahl(el, ["Schlafen", "Wach bleiben"], (i) => { wach = i; mal(); });
            regler(el, { name: "Uhrzeit", min: 0, max: 8, wert: 2, text: (w) => `${(22 + w) % 24} Uhr` }, (w) => { h = w; mal(); });
            zeile(el, "Ein Bild dafür, keine Messung. Wie stark der Schlaf hilft, ist verschieden.");
          },
        },
      ],
      merk: "Das meiste steht nur kurz auf dem Notizzettel. Neue Spuren verblassen anfangs schnell, und ähnliche kommen einander in die Quere. Dagegen helfen Schlaf und Wiederholen mit Abstand.",
      frage: { f: "In zwei Monaten fährst du nach Italien und willst 20 Wörter können. Was bringt am meisten?", a: ["Alle paar Tage fünf Minuten üben", "Heute zwei Stunden am Stück üben", "Einmal üben, dafür ganz langsam"], r: 0, w: "Jedes Wiederholen frischt den Pfad auf, bevor er zuwächst. An einem einzigen Abend bekommst du ihn zwar breit, aber er wächst bald wieder zu." },
    },
    {
      titel: "Warum stimmen Erinnerungen nicht immer?",
      schritte: [
        {
          h: "Mach zuerst den Versuch",
          t: ["In Teil 2 ging es ums Vergessen. Eine Erinnerung kann aber auch da sein und trotzdem nicht stimmen. Unten siehst du nacheinander zehn Wörter. Lies sie einfach mit.",
            "Danach tippst du die an, die dabei waren. Nimm nur die, bei denen du dir sicher bist, und lös dann auf. Erst danach lies weiter, sonst verdirbst du dir die Überraschung."],
          g(el) {
            const liste = ["müde", "Polster", "Traum", "Bett", "gähnen", "Nacht", "Wecker", "schnarchen", "Ruhe", "Pyjama"], test = ["Traum", "Schlaf", "Gabel", "Bett", "Fahrrad", "Wecker"];
            let lage = 0, an = test.map(() => false);
            const s = bild(el, 340, 176, "Merkspiel mit Wörtern auf Karten", `<g id="a"><rect x="40" y="14" width="260" height="146" rx="10" class="fp rand"/><text id="w" x="170" y="96" class="gross mitte"></text><text id="n" x="170" y="142" class="klein mitte"></text></g>
              <g id="b">${test.map((w, i) => { const x = 6 + (i % 3) * 111, y = 6 + Math.floor(i / 3) * 84; return `<g class="c"><rect x="${x}" y="${y}" width="106" height="76" rx="8" class="rand"/>${T(x + 53, y + 34, w, "mitte fett")}<text x="${x + 53}" y="${y + 58}" class="klein mitte"></text></g>`; }).join("")}</g>`);
            const z = zeile(el), C = $$(s, ".c");
            const zeig = () => {
              [["#a", lage < 2], ["#b", lage > 1]].forEach(([q, da]) => { setze($(s, q), { opacity: da ? 1 : 0 }); $(s, q).style.visibility = da ? "visible" : "hidden"; });
              C.forEach((g, i) => { const [r, w, u] = g.children; setze(r, { class: `rand ${an[i] ? "fc" : "fd"}` }); setze(w, { class: `mitte fett ${an[i] ? "aufc" : ""}` }); setze(u, { class: `klein mitte ${an[i] ? "aufc" : ""}` }); u.textContent = lage === 3 ? (liste.includes(test[i]) ? "war dabei" : "nie gezeigt") : an[i] ? "gewählt" : ""; });
            };
            tippbar(s, ".c", (i) => { if (lage !== 2) return; an[i] = !an[i]; zeig(); });
            $(s, "#w").textContent = "10 Wörter"; $(s, "#n").textContent = "jedes gut eine Sekunde"; zeig();
            z.innerHTML = "Bereit? Dann <b>starte</b>.";
            const k = knopf(el, "Wörter zeigen", () => {
              if (lage === 1) return;
              if (lage === 2) { lage = 3; zeig(); z.innerHTML = an[1] ? "„Schlaf“ war <b>nie dabei</b>. Da bist du in guter Gesellschaft, das passiert vielen." : "Gut aufgepasst. Viele tippen hier auch <b>„Schlaf“</b> an, obwohl es nie zu sehen war."; k.textContent = "Noch einmal"; return; }
              lage = 1; an = test.map(() => false); zeig(); k.textContent = "Mitlesen …"; z.innerHTML = "Einfach mitlesen."; let i = 0;
              const weiter = () => {
                if (!el.isConnected) return;
                if (i === liste.length) { lage = 2; zeig(); k.textContent = "Auflösen"; z.innerHTML = "Welche waren dabei? <b>Tipp sie an</b>, dann lös auf."; return; }
                $(s, "#w").textContent = liste[i]; $(s, "#n").textContent = `${++i} von ${liste.length}`; setTimeout(weiter, 1200);
              };
              weiter();
            });
          },
        },
        {
          h: "Dein Gehirn füllt Lücken",
          t: ["Das Wort „Schlaf“ kam nie vor. Aber Bett, Traum und Wecker sind im Kopf eng damit verbunden, also wurde es wohl mitgeweckt. Dein Gehirn hält es dann leicht für gesehen.",
            "Erinnern ist nämlich wie ein Puzzle, bei dem Teile fehlen. Du baust es jedes Mal neu zusammen. In die Lücken legt dein Gehirn, was gut dazupasst. Oft stimmt das sogar. Nur merkst du nicht, welches Teil echt ist und welches ergänzt."],
          g(el) {
            const s = bild(el, 340, 196, "Küche als Puzzle aus sechs Teilen", `<g id="k" transform="translate(20 8)"></g>`), z = zeile(el);
            wahl(el, ["Lücken", "Ergänzt", "Wirklich"], (i) => {
              $(s, "#k").innerHTML = kueche(i === 1 ? { ...DAMALS, wand: "Uhr", hocker: "Katze" } : DAMALS) + (i ? "" : `<rect x="100" width="100" height="90" class="fp"/><rect x="200" y="90" width="100" height="90" class="fp"/>`) + naht + (i ? "" : T(150, 58, "?", "riesig mitte") + T(250, 156, "?", "riesig mitte"));
              z.innerHTML = ["Zwei Teile fehlen. Was hing an der Wand, was stand <b>rechts auf dem Hocker</b>?", "Uhr und Katze <b>passen gut</b> in eine Küche. Also legt dein Gehirn sie hin.", "In Wirklichkeit waren es ein <b>Bild</b> und ein <b>Radio</b>."][i];
            });
            zeile(el, "Erfundenes Beispiel.");
          },
        },
        {
          h: "Ein einziges Wort kann genügen",
          t: ["Ein falsches Teil kann auch von außen kommen. Für einen Versuch, veröffentlicht 1974, sahen Studierende einen Film von einem Autounfall. Danach fragte man sie nach dem Tempo. Einmal hieß es, die Autos seien „zusammengekracht“, einmal nur „zusammengestoßen“.",
            "Eine Woche später sollten sie sagen, ob Glas zerbrochen war. Zu sehen war keines. Trotzdem sagten nach dem harten Wort 16 von 50 Ja, nach dem milden nur 7. Ein Wort hatte das Puzzle verändert."],
          g(el) {
            const auto = (x, sp, f, k) => `<g transform="translate(${x} 96) scale(${sp} 1)"><path class="${f} rand" d="M-50 0V-20L-34 -24L-22 -42H14L26 -24L${k ? "38 -26L32 -16L44 -12L40 0" : "48 -20V0"}Z"/><path class="fp rand" d="M-18 -38H-4V-25H-27ZM0 -38H12L20 -25H0Z"/><circle cx="-28" r="10" class="fl"/><circle cx="26" r="10" class="fl"/><circle cx="-28" r="4" class="fp"/><circle cx="26" r="4" class="fp"/></g>`;
            const s = bild(el, 340, 200, "Erinnerung an den Unfall, darunter fünfzig Personen", `<g id="a"></g><path class="lt" d="M14 107H326"/><g id="p" class="duenn"></g>`), z = zeile(el);
            wahl(el, ["Gestoßen", "Gekracht"], (i) => {
              const n = i ? 16 : 7;
              $(s, "#a").innerHTML = `${auto(110, 1, "fb", i)}${auto(218, -1, "fd", i)}${i ? `<g>${[[142, 18, 0], [160, 8, 40], [180, 16, 80], [150, 40, 120], [176, 38, 20], [164, 26, 70], [194, 34, 150]].map(([x, y, w]) => `<path class="fa rand" transform="translate(${x} ${y}) rotate(${w})" d="M-7 5L0 -8L7 4Z"/>`).join("")}</g>${T(238, 22, "Glas?", "fett")}` : ""}`;
              $(s, "#p").innerHTML = Array.from({ length: 50 }, (_, j) => `<g transform="translate(${14 + (j % 25) * 13} ${132 + Math.floor(j / 25) * 36})" class="${j < n ? "fa" : "fd"}"><circle cy="-6" r="4.500" class="rand"/><path class="rand" d="M-5 14V4Q-5 0 0 0T5 4V14Z"/></g>`).join("");
              z.innerHTML = `Nach diesem Wort „erinnern“ sich <b>${n} von 50</b> an zerbrochenes Glas.`;
            });
            zeile(el, "Im Film war kein Glas. Die Wörter sind aus dem Englischen übersetzt.");
          },
        },
        {
          h: "Beim Erinnern kann sich etwas ändern",
          t: ["Holst du eine Erinnerung hervor, kann sie für kurze Zeit wieder veränderbar sein. Danach wird sie neu gespeichert, samt allem, was dazugekommen ist. Belegt ist das vor allem bei Tieren. Wie stark es beim Menschen wirkt, ist noch offen.",
            "Beim Puzzle hieße das: Das falsche Teil kommt mit in die Schachtel. Beim nächsten Mal liegt es schon dabei, und nichts verrät es. So könnte sich eine Geschichte mit jedem Erzählen ein wenig ändern."],
          g(el) {
            const S = [["wand", "Uhr", 100, 0, "Aus dem Bild an der Wand wurde eine Uhr."], ["hocker", "Katze", 200, 90, "Statt dem Radio sitzt da jetzt eine Katze."], ["tisch", "Kuchen", 100, 90, "Aus den Keksen wurde ein Kuchen."], ["licht", "Kugel", 200, 0, "Auch die Lampe schaut anders aus."]];
            const s = bild(el, 340, 196, "Küche als Puzzle, einzelne Teile ändern sich mit jedem Erzählen", `<g id="k" transform="translate(20 8)"></g>`), z = zeile(el); let n = 1, alt = false, k;
            const mal = () => {
              const o = { ...DAMALS }; if (!alt) S.slice(0, n).forEach(([w, d]) => { o[w] = d; });
              $(s, "#k").innerHTML = kueche(o) + naht + (alt ? "" : S.slice(0, n).map(([, , x, y]) => `<rect x="${x + 4}" y="${y + 4}" width="92" height="82" rx="6" fill="none" class="la fett"/>`).join(""));
              z.innerHTML = alt ? "So war es <b>damals wirklich</b>. Im Kopf kannst du das nicht mehr nachschauen." : n === 0 ? "Noch nie erzählt: Alle sechs Teile <b>stimmen</b>." : `${S[n - 1][4]} <b>${n} von 6</b> Teilen ${n === 1 ? "ist" : "sind"} falsch.`; if (k) k.textContent = alt ? "Zurück zur Erinnerung" : "Wie war es wirklich?";
            };
            regler(el, { name: "Erzählt", min: 0, max: 4, wert: 1, text: (w) => `${w}-mal` }, (w) => { n = w; alt = false; mal(); });
            k = knopf(el, "Wie war es wirklich?", () => { alt = !alt; mal(); });
            zeile(el, "Erfundenes Beispiel, übertrieben gezeichnet.");
          },
        },
        {
          h: "Sicher heißt nicht richtig",
          t: ["Am Tag nach den Anschlägen vom 11. September 2001 schrieben Studierende auf, wie sie davon erfahren hatten. Dazu notierten sie ein gewöhnliches Erlebnis. Wochen oder Monate später fragte man sie wieder.",
            "Beide Erinnerungen hatten sich gleich stark verändert. Nur bei den Anschlägen waren sie sich weiter sehr sicher. Erinnern sich also zwei Menschen verschieden, muss keiner lügen. Was wichtig ist, schreibst du am besten gleich auf."],
          g(el) {
            const S = [["ganz sicher", "ziemlich sicher", "eher sicher", "nicht so sicher"], ["ganz sicher", "ganz sicher", "ganz sicher", "ganz sicher"]], F = [4, 2, 6], X = [82, 258];
            const s = bild(el, 340, 196, "Zwei Erinnerungen als Puzzle, darunter wie sicher man sich ist", `${T(X[0], 16, "Alltag", "mitte fett")}${T(X[1], 16, "11. September", "mitte fett")}<g id="p"></g>${X.map((x) => `<path class="fp rand" d="M${x - 66} 150H${x - 8}L${x} 138L${x + 8} 150H${x + 66}V186H${x - 66}Z"/>`).join("")}<text id="t0" x="${X[0]}" y="173" class="mitte"></text><text id="t1" x="${X[1]}" y="173" class="mitte"></text>`), z = zeile(el);
            regler(el, { name: "Zeit danach", min: 0, max: 3, wert: 1, text: (i) => ["1 Tag", "1 Woche", "6 Wochen", "32 Wochen"][i] }, (i) => {
              $(s, "#p").innerHTML = X.map((x) => Array.from({ length: 9 }, (_, j) => { const f = F.slice(0, i).includes(j), a = x - 36 + (j % 3) * 36, b = 44 + Math.floor(j / 3) * 36; return `<g transform="translate(${a} ${b})${f ? " rotate(18)" : ""}"><rect x="-17" y="-17" width="34" height="34" rx="3" class="${f ? "fa" : "fd"} rand"/></g>`; }).join("")).join("");
              [0, 1].forEach((j) => { $(s, `#t${j}`).textContent = S[j][i]; });
              z.innerHTML = i === 0 ? "Frisch aufgeschrieben: <b>Alles stimmt.</b>" : "Die schiefen Teile sind <b>links und rechts gleich viele</b>. Nur das Gefühl ist verschieden.";
            });
            zeile(el, "Wie viele Teile schief liegen, ist erfunden. Dass es beidseits gleich viele sind, war das Ergebnis der Studie.");
          },
        },
      ],
      paare: [["Nervenzelle", "Bekommt Signale und gibt sie weiter"], ["Lernen", "Eine Verbindung wird durch Gebrauch stärker"], ["Erinnern", "Ein ganzes Netz wird wieder aktiv"], ["Kurzzeitgedächtnis", "Notizzettel mit Platz für etwa vier Dinge"]],
      merk: "Eine Erinnerung wird jedes Mal neu zusammengebaut, wie ein Puzzle mit Lücken. Hinein kommt, was gut passt oder was andere sagen. Ein sicheres Gefühl beweist deshalb nicht, dass es stimmt.",
      frage: { f: "Ein Nachbar hat gesehen, wie dein Rad gestohlen wurde. Wie fragst du am besten?", a: ["„War das nicht der Große mit der Kappe?“", "„Erzähl einmal, was hast du gesehen?“", "„Wie schnell ist der Kerl davongerast?“"], r: 1, w: "Die anderen zwei Fragen liefern schon ein Puzzleteil mit: eine Kappe oder ein hohes Tempo. Das kann sich in die Erinnerung mischen. Eine offene Frage verrät nichts." },
    },
  ],
  quellen: [
    ["Planet Wissen: Wie Erinnerung funktioniert", "https://www.planet-wissen.de/natur/anatomie_des_menschen/nerven/pwiedienervenzellen100.html"],
    ["Murre und Dros 2015: Ebbinghaus’ Vergessenskurve wiederholt", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4492928"],
    ["Cowan 2010: Wie viel ins Arbeitsgedächtnis passt", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/"],
    ["Spektrum: Warum wir vergessen", "https://www.spektrum.de/news/gedaechtnis-warum-wir-vergessen/1580324"],
    ["Wikipedia (englisch): Spacing effect", "https://en.wikipedia.org/wiki/Spacing_effect"],
    ["Wikipedia (englisch): Sleep (Merken im Schlaf)", "https://en.wikipedia.org/wiki/Sleep"],
    ["Wikipedia (englisch): Merkversuch mit Wortlisten", "https://en.wikipedia.org/wiki/Deese%E2%80%93Roediger%E2%80%93McDermott_paradigm"],
    ["Simply Psychology: Loftus und Palmer 1974", "https://simplypsychology.org/loftus-palmer.html"],
    ["Talarico und Rubin 2003: Erinnerungen an den 11. September", "https://scholars.duke.edu/publication/651206"],
  ],
};
