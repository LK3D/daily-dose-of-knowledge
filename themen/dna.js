import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, wuerfel, grenze, zahl, pfeil, T } from "../grafik.js";

const F = { A: "a", T: "b", C: "c", G: "d" }, PAAR = { A: "T", T: "A", C: "G", G: "C" };
const auf = (b) => (F[b] === "d" ? "" : `auf${F[b]}`);
const basen = "ATGCTAACGTCATG";

export const karte = {
  id: "dna", kat: "natur", titel: "Was ist DNA?", kurz: "DNA",
  deckel: `${[20, 38, 56, 92, 110, 128, 146, 180].map((y, i) => { const b = 46 * Math.abs(Math.cos((y - 20) / 34)); return b > 6 ? `<path class="l${"abcd"[i % 4]} sehrfett" d="M${100 - b} ${y}H100"/><path class="l${"badc"[i % 4]} sehrfett" d="M100 ${y}H${100 + b}"/>` : ""; }).join("")}<path class="lt sehrfett" d="${Array.from({ length: 45 }, (_, i) => `${i ? "L" : "M"}${(100 + 46 * Math.cos((i * 4) / 34)).toFixed(1)} ${20 + i * 4 - 8}`).join("")}"/><path class="lt sehrfett" d="${Array.from({ length: 45 }, (_, i) => `${i ? "L" : "M"}${(100 - 46 * Math.cos((i * 4) / 34)).toFixed(1)} ${20 + i * 4 - 8}`).join("")}"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ---- */
// Ein Buchstabe der DNA als Kachel
const kachel = (x, y, b, w = 40, h = 46, k = "gross") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="f${F[b]} rand"/>${T(x + w / 2, y + h / 2 + (k === "gross" ? 8 : 6), b, `${k} mitte fett ${auf(b)}`)}`;
const kern = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" class="fc rand"/>`;
// Ein ganzes Kochbuch, k ist die Farbe des Elternteils
const buch = (x, y, k, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><rect x="-19" y="-25" width="42" height="50" rx="3" class="fp rand"/><rect x="-23" y="-25" width="42" height="50" rx="3" class="f${k} rand"/><path class="lt dick" d="M-15 -25V25"/><rect x="-8" y="-14" width="20" height="12" rx="2" class="fp rand"/></g>`;
// Die Zutaten eines Eiweißes: weiß, aber jede Sorte mit eigener Form
const zutat = (x, y, n, g = 1, k = "fp") => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${g})" class="${k} rand dick" d="${["M-17 0A17 17 0 0 1 17 0A17 17 0 0 1 -17 0Z", "M-15 -15H15V15H-15Z", "M0 -19L19 14H-19Z", "M0 -20L20 0L0 20L-20 0Z"][n]}"/>`;
// Fünf Eiweiße: 0 zäher Strang, 1 zieht, 2 trägt Sauerstoff, 3 leitet Signale, 4 liefert Energie. q verschiebt die Zugstangen.
const strang = (p) => `M${Array.from({ length: 25 }, (_, i) => `${-48 + i * 4} ${(13 * Math.sin(i * 0.52 + p)).toFixed(1)}`).join("L")}`;
const eiweiss = (n, q = 0) => [
  [0, 2.1, 4.2].map((p) => `<path class="lt" style="stroke-width:11" d="${strang(p)}"/><path class="lc" style="stroke-width:7.500" d="${strang(p)}"/>`).join(""),
  `<path class="fa rand" d="M${-50 + q} -32H${-40 + q}V-25H${16 + q}V-15H${-40 + q}V-5H${16 + q}V5H${-40 + q}V15H${16 + q}V25H${-40 + q}V32H${-50 + q}Z"/><path class="fd rand" d="M${50 - q} -24H${40 - q}V-14H${-14 - q}V-6H${40 - q}V6H${-14 - q}V14H${40 - q}V24H${50 - q}Z"/>`,
  `<path class="lt" style="stroke-width:21" d="M22 -24A32 32 0 1 0 22 24"/><path class="lb" style="stroke-width:17" d="M22 -24A32 32 0 1 0 22 24"/><circle r="17" class="fp rand"/>${T(0, 5, "O₂", "klein mitte fett")}`,
  `<path class="fb rand" d="M8 -32L-22 6H-2L-8 32L22 -8H2Z"/>`,
  `<path class="fa rand" d="M0 -32C6 -14 24 -8 22 12C20 28 8 32 0 32S-20 28 -22 12C-23 0 -14 -6 -12 -14C-8 -8 -6 -6 -4 -6C-6 -16 -4 -24 0 -32Z"/>`,
][n];
const HAAR = { braun: "#7A4A2A", rot: "#DB5A1E" };
// Ein Gesicht, haar ist die Haarfarbe
const gesicht = (x, y, haar, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="rand" style="fill:${haar}" d="M-34 30C-44 -6 -36 -40 0 -40S44 -6 34 30Z"/><circle cy="2" r="27" class="fp rand"/><path class="rand" style="fill:${haar}" d="M-27 2C-28 -22 -14 -30 0 -30S28 -22 27 2C20 -8 8 -14 -4 -16C-10 -8 -18 -2 -27 2Z"/><circle cx="-9" cy="4" r="3" class="fl"/><circle cx="10" cy="4" r="3" class="fl"/><path class="lt dick" d="M-9 14Q0 21 10 14"/></g>`;
// Ein Buch als Stapel von sechs Kapiteln
const kapitel = (x, y, liste, farben, b = 44, zu = () => 1) => liste.map((v, i) => `<rect x="${x}" y="${y + i * 20}" width="${b}" height="20" class="f${farben[v]} rand" opacity="${zu(i) ? 1 : 0.22}"/>`).join("");

export default {
  einstieg: "In fast jeder deiner Zellen liegt ein Text. Er ist mit nur vier Buchstaben geschrieben, und ohne ihn gäbe es dich nicht. Was steht da drin?",
  schaetz: { f: "In jeder Zelle steckt ein aufgewickelter Faden. Wie lang ist er, wenn man ihn auszieht?", min: 0, max: 10, schritt: 0.5, r: 2, e: "Meter", w: "Rund zwei Meter, obwohl man die Zelle mit freiem Auge gar nicht sieht. Was auf dem Faden steht, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Was steht in deinen Zellen geschrieben?",
      schritte: [
        {
          h: "Du bestehst aus winzigen Säckchen",
          t: ["Schau dir deine Fingerkuppe an. Die Haut wirkt wie aus einem Stück. Unter dem Mikroskop siehst du aber lauter kleine, weiche Säckchen, eines neben dem anderen. Sie heißen <b>Zellen</b>.",
            "Nicht nur die Haut ist so gebaut, sondern dein ganzer Körper: Muskeln, Knochen, Gehirn. Zellen sind winzig. Auf einem Millimeter haben rund 50 davon nebeneinander Platz."],
          g(el) {
            const sechs = (x, y, r) => `M${[0, 1, 2, 3, 4, 5].map((i) => `${(x + r * Math.sin(i * 1.0472)).toFixed(1)} ${(y - r * Math.cos(i * 1.0472)).toFixed(1)}`).join("L")}Z`;
            const wabe = [0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2, 3, 4].map((c) => [62 + c * 50 + (r % 2) * 25, 12 + r * 43.5]));
            const s = bild(el, 340, 204, "Eine Fingerkuppe wird immer stärker vergrößert, bis man einzelne Zellen sieht", `<defs><clipPath id="dna-lupe"><circle cx="170" cy="102" r="92"/></clipPath></defs>
              <g><path class="fd rand" d="M122 204V68C122 -6 218 -6 218 68V204Z"/><path class="ld dick" d="M150 92C146 46 194 46 190 92M138 104C126 24 214 24 202 104M162 96C160 66 180 66 178 96M132 150H208M136 158H204"/><circle cx="170" cy="74" r="24" class="lt dick punktiert"/></g>
              <g><g clip-path="url(#dna-lupe)"><rect x="70" width="200" height="204" class="fd"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path class="ld sehrfett" d="M${40 + i * 4} ${60 + i * 26}Q170 ${-30 + i * 30} 300 ${50 + i * 26}"/>`).join("")}</g><circle cx="170" cy="102" r="92" class="lt fett"/><circle cx="170" cy="104" r="22" class="lt dick punktiert"/></g>
              <g><g clip-path="url(#dna-lupe)">${wabe.map(([x, y]) => `<path class="fd rand" d="${sechs(x, y, 28)}"/>${kern(x, y, 8)}`).join("")}</g><circle cx="170" cy="102" r="92" class="lt fett"/></g>`);
            const z = zeile(el), st = [["Finger", "Mit freiem Auge siehst du <b>Haut mit feinen Rillen</b>."], ["näher", "Mit der Lupe werden die <b>Rillen groß</b>. Zellen siehst du noch keine."], ["ganz nah", "Unter dem Mikroskop: <b>lauter einzelne Zellen</b>."]];
            regler(el, { name: "Vergrößern", min: 0, max: 2, wert: 0, text: (i) => st[i][0] }, (i) => { [...s.children].slice(1).forEach((g, j) => setze(g, { opacity: j === i ? 1 : 0 })); z.innerHTML = st[i][1]; });
            zeile(el, "Vereinfacht gezeichnet. In echt liegen viele Schichten übereinander.");
          },
        },
        {
          h: "In jeder Zelle liegt ein langer Faden",
          t: ["Mitten in fast jeder Zelle sitzt eine kleine Kugel, der <b>Zellkern</b>. Darin liegt ein Faden, zusammengeknäuelt wie Wolle. Dieser Faden heißt <b>DNA</b>.",
            "Er ist unvorstellbar dünn, sonst hätte er gar keinen Platz. Könntest du ihn aus einer einzigen Zelle herausziehen und glatt streichen, wäre er rund zwei Meter lang. So hoch wie eine Tür. Und auf diesem Faden steht etwas geschrieben."],
          g(el) {
            const r = wuerfel(11), P = Array.from({ length: 34 }, () => { const a = r() * 6.283, d = 36 * Math.sqrt(r()); return [92 + d * Math.cos(a), 104 + d * Math.sin(a)]; });
            const knaeuel = `M92 104${P.slice(1).map(([x, y], i) => `Q${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)} ${((P[i][0] + x) / 2).toFixed(1)} ${((P[i][1] + y) / 2).toFixed(1)}`).join("")}`;
            const s = bild(el, 340, 208, "Aus dem Zellkern wird ein Faden gezogen, bis er so hoch ist wie eine Tür", `<path class="lt dick" d="M196 198H336"/><rect x="250" y="20" width="76" height="178" class="fd rand"/><rect x="260" y="32" width="56" height="66" class="fp rand"/><rect x="260" y="112" width="56" height="74" class="fp rand"/><circle cx="257" cy="106" r="4" class="fl"/>${T(288, 70, "2 m", "mitte fett")}
              <circle cx="92" cy="104" r="84" class="fd rand"/>${kern(92, 104, 46)}<path id="k" class="lt dick" pathLength="100" style="stroke-linecap:butt" d="${knaeuel}"/><path id="f" class="la fett"/>`);
            const z = zeile(el);
            regler(el, { name: "Herausziehen", min: 0, max: 200, schritt: 5, wert: 60, text: (w) => `${zahl(w / 100, 2)} m` }, (w) => {
              setze($(s, "#k"), { "stroke-dasharray": `${100 - w / 2} 200`, opacity: w === 200 ? 0 : 1 }); setze($(s, "#f"), { d: w ? `M92 104C150 104 168 196 234 196V${196 - w * 0.88}` : "" });
              z.innerHTML = w === 0 ? "Der ganze Faden liegt <b>zusammengeknäuelt</b> im Zellkern." : w < 200 ? "Der Faden kommt heraus, das Knäuel wird kleiner." : "<b>Zwei Meter aus einer einzigen Zelle.</b>";
            });
            zeile(el, "Die Zelle ist riesig vergrößert. In echt sind es 46 einzelne Fäden, hier zu einem zusammengehängt.");
          },
        },
        {
          h: "Auf dem Faden stehen vier Buchstaben",
          t: ["Der Faden ist gebaut wie eine Perlenkette. Es gibt nur vier Sorten Perlen, abgekürzt <b>A, T, C und G</b>. Weil sie in einer festen Reihe stehen, kann man sie lesen wie Buchstaben.",
            "Reichen vier? Ja, denn es kommt auf die Reihenfolge an. Aus O, R und T wird ROT, ORT oder TOR. Immer dieselben Buchstaben, jedes Mal etwas anderes. Und auf deiner DNA stehen Milliarden davon hintereinander."],
          g(el) {
            const W = ["ROT", "ORT", "TOR"], D = ["ATG", "TGA", "GAT"], B = [
              `<path class="rand" style="fill:#D8232A" d="M-44 0C-50 -26 -22 -36 -4 -28C14 -42 46 -30 42 -6C56 12 34 32 14 24C-4 38 -42 28 -44 0Z"/>`,
              `<path class="lt dick" d="M-54 30H54"/><path class="fb rand" d="M-48 30V4L-30 -12L-12 4V30Z"/><path class="fc rand" d="M16 30V6L32 -8L48 6V30Z"/><path class="fd rand" d="M-10 30V-10L2 -34L14 -10V30Z"/><path class="lt dick" d="M2 -34V-42M-2 -39H6"/>`,
              `<path class="lt fett" d="M-48 30V-28H48V30"/><path class="ld" d="M-32 -26V30M-16 -26V30M0 -26V30M16 -26V30M32 -26V30M-46 -12H46M-46 4H46M-46 18H46"/><circle cx="12" cy="18" r="12" class="fp rand"/><path class="fl" d="M12 12L17 16L15 22H9L7 16Z"/>`];
            const s = bild(el, 340, 178, "Drei Buchstaben in verschiedener Reihenfolge, darunter dasselbe mit Perlen auf der DNA", `<g id="w"></g><g id="b" transform="translate(268 46)"></g>${T(12, 112, "und so auf der DNA:", "klein")}<path class="lt fett" d="M0 148H340"/><g id="d"></g>`);
            const z = zeile(el);
            wahl(el, W, (i) => {
              $(s, "#w").innerHTML = [...W[i]].map((b, j) => `<rect x="${12 + j * 60}" y="14" width="52" height="60" rx="4" class="fp rand dick"/>${T(38 + j * 60, 52, b, "gross mitte")}`).join("");
              $(s, "#b").innerHTML = B[i];
              $(s, "#d").innerHTML = [...D[i], ..."CCAT"].map((b, j) => `<circle cx="${32 + j * 46}" cy="148" r="19" class="fp"/><g opacity="${j < 3 ? 1 : 0.3}"><circle cx="${32 + j * 46}" cy="148" r="19" class="f${F[b]} rand"/>${T(32 + j * 46, 154, b, `mittel mitte fett ${auf(b)}`)}</g>`).join("");
              z.innerHTML = `Oben <b>${W[i]}</b>, unten <b>${D[i]}</b>. Andere Reihenfolge, andere Bedeutung.`;
            });
          },
        },
        {
          h: "Genau genommen ist es eine Leiter",
          t: ["Schaut man noch genauer hin, sind es zwei Perlenketten nebeneinander. Dazwischen sind Sprossen, wie bei einer Leiter. Jede Sprosse besteht aus zwei Buchstaben, einem von links und einem von rechts.",
            "Dabei passen immer nur dieselben zwei zusammen: <b>A mit T und C mit G</b>. Die ganze Leiter ist noch in sich verdreht. Das ist die Form, die du von Bildern kennst, die <b>Doppelhelix</b>."],
          g(el) {
            const n = basen.length, y = (i) => 14 + i * 16.6;
            const s = bild(el, 340, 244, "Leiter, die sich zur Doppelhelix verdrehen lässt", `<path id="h" class="lt dick"/>${[...basen].map((b, i) => `<path id="l${i}" class="l${F[b]} fett"/><path id="r${i}" class="l${F[PAAR[b]]} fett"/>`).join("")}<path id="v" class="lt fett"/>
              <g id="b">${[...basen].map((b, i) => [b, PAAR[b]].map((c, k) => { const x = k ? 196 : 144; return `<rect x="${x - 26}" y="${y(i) - 7}" width="52" height="14" rx="4" class="f${F[c]} rand"/>${T(x, y(i) + 4.5, c, `klein mitte fett ${auf(c)}`)}`; }).join("")).join("")}</g>`);
            const z = zeile(el);
            let dreh = 0, a = 0, vorher = 0;
            const mal = () => {
              const x = (i, k) => 170 - 78 * Math.cos(a + i * 0.52 * dreh + k * Math.PI);
              const teil = [0, 1].map((k) => Array.from({ length: n * 4 - 3 }, (_, j) => { const i = j / 4; return [x(i, k), y(i), Math.sin(a + i * 0.52 * dreh + k * Math.PI) < 1e-9]; }));
              const pfad = (vorne) => teil.map((p) => p.map(([X, Y, v], j) => (v === vorne ? `${j && p[j - 1][2] === vorne ? "L" : "M"}${X.toFixed(1)} ${Y.toFixed(1)}` : "")).join("")).join("");
              setze($(s, "#h"), { d: pfad(false) }); setze($(s, "#v"), { d: pfad(true) });
              for (let i = 0; i < n; i++) { setze($(s, `#l${i}`), { d: `M${x(i, 0).toFixed(1)} ${y(i)}H170` }); setze($(s, `#r${i}`), { d: `M170 ${y(i)}H${x(i, 1).toFixed(1)}` }); }
              setze($(s, "#b"), { opacity: dreh ? 0 : 1 });
            };
            lauf(el, (t) => { a = dreh ? a + (t - vorher) * 0.7 * dreh : 0; vorher = t; mal(); });
            regler(el, { name: "Verdrehen", min: 0, max: 100, schritt: 5, wert: 0, text: (w) => (w === 0 ? "gerade" : w === 100 ? "ganz" : `${w} %`) }, (w) => {
              dreh = w / 100; if (!dreh) a = 0; mal();
              z.innerHTML = w === 0 ? "Jede Sprosse ist ein Paar: <b>A mit T</b> oder <b>C mit G</b>." : w === 100 ? "Fertig verdreht: die <b>Doppelhelix</b>." : "Die Leiter verdreht sich. Die Paare bleiben, wie sie sind.";
            });
          },
        },
        {
          h: "Doppelt, damit man sie kopieren kann",
          t: ["Warum zwei Ketten? Du wächst, weil sich Zellen teilen: Aus einer werden zwei. Beide brauchen den ganzen Text. Also muss er vorher kopiert werden.",
            "Dafür geht die Leiter in der Mitte auf wie ein Reißverschluss. Jede Hälfte verrät jetzt, was ihr fehlt, denn zu A passt nur T und zu C nur G. So wird jede Hälfte wieder zu einer ganzen Leiter. Probier es mit dieser aus."],
          g(el) {
            const oben = "TACGGA";
            const s = bild(el, 340, 132, "Eine halbe Leiter mit sechs Buchstaben, darunter fehlt die Gegenseite", `<path class="lt fett" d="M14 14H326"/><path class="lt fett" d="M14 118H326"/>${[...oben].map((b, i) => `${kachel(22 + i * 51, 14, b)}<rect x="${22 + i * 51}" y="72" width="40" height="46" class="leer" id="u${i}"/><text x="${42 + i * 51}" y="103" class="gross mitte" id="t${i}"></text>`).join("")}`);
            const z = zeile(el, "Welcher Buchstabe passt zum ersten?");
            let i = 0;
            const box = document.createElement("div");
            box.className = "tasten4";
            el.append(box);
            const zeig = () => setze($(s, `#u${i}`), { class: "leer dran" });
            "ATCG".split("").forEach((b) => knopf(box, b, () => {
              if (i >= oben.length) { i = 0; $$(s, "[id^=t]").forEach((t) => { t.textContent = ""; }); $$(s, "[id^=u]").forEach((u) => setze(u, { class: "leer" })); zeig(); z.textContent = "Noch einmal von vorne."; return; }
              if (PAAR[oben[i]] !== b) { z.innerHTML = `${b} passt nicht zu ${oben[i]}. Die Paare sind A mit T und C mit G.`; return; }
              setze($(s, `#u${i}`), { class: `f${F[b]} rand` });
              const t = $(s, `#t${i}`); t.textContent = b; t.setAttribute("class", `gross mitte ${auf(b)}`);
              i += 1;
              if (i < oben.length) { zeig(); z.innerHTML = `<b>${oben[i - 1]} mit ${b}</b>, stimmt. Weiter.`; } else z.innerHTML = "<b>Die Leiter ist wieder ganz.</b> Mit der anderen Hälfte geht es genauso.";
            }));
            zeig();
          },
        },
      ],
      merk: "In fast jeder Zelle liegt ein zwei Meter langer Faden, die DNA. Darauf steht ein Text aus vier Buchstaben. Weil A nur zu T passt und C nur zu G, lässt er sich leicht kopieren.",
      frage: { f: "Auf einer Seite der Leiter ist ein Buchstabe kaputt und unlesbar. Wie findet die Zelle den richtigen?", a: ["Sie fragt bei einer Nachbarzelle nach", "Sie probiert alle vier Buchstaben durch", "Sie schaut, was gegenüber steht"], r: 2, w: "Steht gegenüber ein A, gehört hier ein T hin. Die zweite Seite ist also auch eine Sicherungskopie." },
    },
    {
      titel: "Wie wird aus Buchstaben ein Körper?",
      schritte: [
        {
          h: "Eiweiße machen die Arbeit",
          t: ["Bei Eiweiß denkst du vielleicht an Frühstück. In deinem Körper sind <b>Eiweiße</b> aber winzige Werkzeuge. Es gibt viele tausend verschiedene, und jedes kann etwas anderes.",
            "Haare bestehen aus einem zähen Eiweiß. Im Muskel ziehen zwei Sorten aneinander, dadurch wird er kürzer. Im Blut trägt eines den Sauerstoff herum. Wer einen Körper bauen will, braucht also vor allem die richtigen Eiweiße. Aber woher weiß die Zelle, wie man sie macht?"],
          g(el) {
            const ort = [[70, 22], [37, 104], [76, 112]];
            const s = bild(el, 340, 204, "Ein Mensch, daneben vergrößert das Eiweiß an der gewählten Stelle", `<g class="zu"></g><path class="fd rand" d="M30 210V104C30 84 46 78 70 78S110 84 110 104V210Z"/><path class="lt" d="M50 210V116M90 210V116"/><path class="fd rand" d="M60 62H80V80H60Z"/><circle cx="70" cy="42" r="24" class="fp rand"/><path class="fc rand" d="M46 44C40 10 100 10 94 44C90 32 80 28 70 28S50 32 46 44Z"/><circle cx="62" cy="46" r="2.500" class="fl"/><circle cx="78" cy="46" r="2.500" class="fl"/><path class="lt dick" d="M63 55Q70 60 77 55"/>
              <path id="l" class="lt"/><circle id="p" r="11" class="lt dick"/><circle cx="244" cy="102" r="86" class="fp rand"/><g id="e"></g>`);
            const z = zeile(el), text = ["<b>Haare:</b> Zähe Stränge, ineinander verdreht. Darum reißt ein Haar nicht so leicht.", "<b>Muskel:</b> Die Stangen schieben sich ineinander. So wird der Muskel kürzer.", "<b>Blut:</b> Wie eine Zange hält dieses Eiweiß den Sauerstoff fest (O₂)."];
            let n = 0;
            lauf(el, (t) => { $(s, "#e").innerHTML = `<g transform="translate(${n === 2 ? (244 + 10 * Math.sin(t)).toFixed(1) : 244} 102) scale(${n === 2 ? 1.3 : 1.35})">${eiweiss(n, n === 1 ? 7 * (1 + Math.sin(t * 2)) - 7 : 0)}</g>`; });
            wahl(el, ["Haare", "Muskel", "Blut"], (i) => { n = i; const [x, y] = ort[i]; setze($(s, "#p"), { cx: x, cy: y }); setze($(s, "#l"), { d: `M${x + 10} ${y - 5}L196 32M${x + 9} ${y + 7}L176 156` }); $(s, "#e").innerHTML = `<g transform="translate(244 102) scale(1.3)">${eiweiss(i)}</g>`; z.innerHTML = text[i]; });
            zeile(el, "Stark vereinfacht gezeichnet.");
          },
        },
        {
          h: "Die DNA ist ein Kochbuch",
          t: ["Hier kommt die DNA ins Spiel, der lange Faden mit den vier Buchstaben, der in jeder Zelle liegt. Stell sie dir als Kochbuch vor. Darin ist nirgends eine Nase aufgezeichnet. Darin steht nur, wie man Eiweiße macht.",
            "Ein Abschnitt mit so einem Rezept heißt <b>Gen</b>. Rund 20.000 davon stehen in deiner DNA. Gekocht wird in jeder Zelle, Tag und Nacht."],
          g(el) {
            const G = [[24, 92, 0, "das zähe Eiweiß im Haar"], [134, 202, 1, "ein Eiweiß, das im Muskel zieht"], [246, 314, 2, "den Sauerstoffträger im Blut"]];
            const s = bild(el, 340, 196, "Ein langer DNA-Faden mit drei Rezepten, darüber das Eiweiß zum gewählten Rezept", `<g class="zu"></g><g id="e"></g><path id="p" class="lt dick"/><rect x="-6" y="150" width="352" height="28" class="fp rand"/>${G.map(([a, b, n]) => `<rect x="${a}" y="150" width="${b - a}" height="28" class="f${"cab"[n]} rand"/>`).join("")}<path class="lt" d="${Array.from({ length: 34 }, (_, i) => `M${5 + i * 10} 150V178`).join("")}"/><circle id="l" cy="164" r="25" class="lt fett"/>`);
            const z = zeile(el);
            regler(el, { name: "Stelle auf der DNA", min: 10, max: 330, schritt: 2, wert: 58, text: () => "" }, (x) => {
              const g = G.find(([a, b]) => x >= a && x <= b); setze($(s, "#l"), { cx: x });
              $(s, "#e").innerHTML = g ? `<g transform="translate(${grenze(x, 70, 270)} 52) scale(1.1)">${eiweiss(g[2])}</g>` : "";
              setze($(s, "#p"), { d: g ? `M${x} 132V102M${x - 8} 110L${x} 102L${x + 8} 110` : "" });
              z.innerHTML = g ? `Ein <b>Gen</b>. Es ist das Rezept für ${g[3]}.` : "Hier steht gerade <b>kein Rezept</b>.";
            });
            zeile(el, "Stark verkürzt. In echt sind Gene viel länger, und die Strecken dazwischen auch.");
          },
        },
        {
          h: "Drei Buchstaben sind eine Zutat",
          t: ["Wie liest die Zelle so ein Rezept? Immer drei Buchstaben auf einmal. Jede Dreiergruppe steht für eine bestimmte Zutat. Insgesamt gibt es zwanzig verschiedene.",
            "Die Zelle geht das Gen von vorne nach hinten durch und hängt eine Zutat an die nächste. So wächst eine Kette. Die Reihenfolge der Buchstaben bestimmt also die Reihenfolge der Zutaten. Diese Kette wird das Eiweiß."],
          g(el) {
            const gen = "GCTAAATGGGCT", Z = [0, 1, 2, 0], X = (i) => 6 + i * 25 + Math.floor(i / 3) * 9, M = (g) => X(g * 3) + 37;
            const s = bild(el, 340, 158, "Zwölf Buchstaben in Dreiergruppen, darunter wächst die Kette aus Zutaten", `${[...gen].map((b, i) => kachel(X(i), 10, b, 24, 38, "mittel")).join("")}<rect id="r" y="4" width="86" height="50" rx="6" class="leer dran"/><g id="k"></g>`);
            const z = zeile(el), wort = ["", "GCT", "AAA", "TGG", "GCT"];
            regler(el, { name: "Gelesen", min: 0, max: 4, wert: 2, text: (w) => `${w * 3} Buchstaben` }, (w) => {
              setze($(s, "#r"), { x: w ? X(w * 3 - 3) - 6 : 0, opacity: w ? 1 : 0 });
              $(s, "#k").innerHTML = `${w > 1 ? `<path class="lt fett" d="M${M(0)} 126H${M(w - 1)}"/>` : ""}${Array.from({ length: w }, (_, g) => `<path class="lt" d="M${M(g)} 62V94M${M(g) - 5} 88L${M(g)} 94L${M(g) + 5} 88"/>${zutat(M(g), 126, Z[g], 1.15)}`).join("")}`;
              z.innerHTML = w === 0 ? "Noch nichts gelesen. Zieh den Regler nach rechts." : w === 4 ? "Wieder <b>GCT</b>, also wieder die <b>runde Zutat</b> wie am Anfang." : `<b>${wort[w]}</b> steht für die ${["runde", "eckige", "dreieckige"][w - 1]} Zutat.`;
            });
            zeile(el, "Die Formen sind erfunden. Ein echtes Eiweiß hat meist Hunderte Zutaten.");
          },
        },
        {
          h: "Die Kette faltet sich zum Werkzeug",
          t: ["Ist die Kette fertig, faltet sie sich von selbst zusammen. Manche Zutaten ziehen einander an, andere weichen sich aus. Deshalb bestimmt ihre Reihenfolge, welche Form entsteht.",
            "Und die Form bestimmt, was das Eiweiß kann. Diese hier wird eine Zange, die Sauerstoff festhält. Ist im Rezept nur ein einziger Buchstabe anders, kann eine falsche Zutat hineingeraten. Dann stimmt vielleicht die Form nicht mehr, und das Werkzeug ist unbrauchbar."],
          g(el) {
            const folge = [0, 1, 0, 2, 1, 0, 2, 1, 0], n = 9, gerade = folge.map((_, i) => [30 + i * 35, 30]);
            // Die Kette krümmt sich von der Geraden (e = 0) zur Zange (e = 1)
            const zange = (e) => { const bieg = (e * 32 * Math.PI) / 180, l = 35 - 3 * e, P = []; P[4] = [170 - 78 * e, 30 + 88 * e]; const geh = (k) => { const w = (e * e * Math.PI) / 2 - (k - 0.5) * bieg; return [l * Math.cos(w), l * Math.sin(w)]; }; for (let k = 1; k < 5; k++) { const v = geh(k), r = geh(1 - k); P[4 + k] = [P[3 + k][0] + v[0], P[3 + k][1] + v[1]]; P[4 - k] = [P[5 - k][0] - r[0], P[5 - k][1] - r[1]]; } const dx = Math.max(0, 18 - Math.min(...P.map((v) => v[0]))), dy = Math.max(0, 18 - Math.min(...P.map((v) => v[1]))); return P.map(([x, y]) => [x + dx, y + dy]); };
            const klump = [[108, 74], [146, 66], [184, 74], [202, 108], [162, 106], [122, 112], [106, 148], [146, 150], [186, 148]];
            const s = bild(el, 340, 200, "Eine Kette aus neun Zutaten faltet sich um ein Sauerstoffteilchen", `<path id="l" class="lt fett"/><g id="o"><circle r="31" class="fp rand"/>${T(0, 7, "O₂", "mittel mitte fett")}</g><g id="k"></g>`);
            const z = zeile(el);
            let fehler = 0, q = 0;
            const mal = () => {
              const e = q * q * (3 - 2 * q), P = fehler ? gerade.map(([x, y], i) => [x + (klump[i][0] - x) * e, y + (klump[i][1] - y) * e]) : zange(e);
              setze($(s, "#l"), { d: `M${P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L")}` });
              $(s, "#k").innerHTML = P.map(([x, y], i) => zutat(x, y, fehler && i === 4 ? 3 : folge[i], 0.82, fehler && i === 4 ? "fa" : "fp")).join("");
              setze($(s, "#o"), { transform: `translate(${fehler ? 290 : 290 - 140 * grenze((q - 0.6) / 0.4, 0, 1)} 118)` });
              z.innerHTML = q < 0.1 ? (fehler ? "Eine <b>falsche Zutat</b> steckt in der Kette, hier farbig." : "Die Kette ist fertig, aber <b>noch ohne Form</b>.") : q < 0.95 ? "Die Kette faltet sich." : fehler ? "Andere Zutat, andere Form: <b>Der Sauerstoff passt nicht hinein.</b>" : "Die Zange ist fertig und <b>hält den Sauerstoff fest</b>.";
            };
            regler(el, { name: "Falten", min: 0, max: 100, schritt: 5, wert: 0, text: (w) => `${w} %` }, (w) => { q = w / 100; mal(); });
            wahl(el, ["Richtig", "Ein Fehler"], (i) => { fehler = i; mal(); });
            zeile(el, "Vereinfacht. Viele Fehler im Rezept bleiben auch ohne Folgen.");
          },
        },
        {
          h: "Jede Zelle kocht andere Rezepte",
          t: ["Am Anfang warst du eine einzige Zelle. Sie hat sich geteilt, immer und immer wieder, und jedes Mal das ganze Kochbuch mitkopiert. Darum liegt in fast jeder Zelle derselbe Text.",
            "Nur kocht keine Zelle alles daraus. Signale von den Nachbarn sagen ihr, was gebraucht wird. Die eine macht Eiweiße zum Ziehen und wird Muskel, die andere macht eine feste Hülle und wird Haut. So entsteht aus gleichem Text ein ganzer Körper."],
          g(el) {
            const S = [[0, "Hülle"], [1, "Ziehen"], [3, "Signale"], [4, "Energie"]], an = [[0, 3], [1, 3], [2, 3]];
            const Z = [
              `<path class="fd rand" d="M88 158L112 134H228L252 158L228 182H112Z"/>${kern(170, 158, 13)}`,
              `<path class="fd rand" d="M20 158Q50 128 110 130H230Q290 128 320 158Q290 188 230 186H110Q50 188 20 158Z"/><path class="ld dick" d="M80 138V178M104 134V182M128 133V183M212 133V183M236 134V182M260 138V178"/>${kern(170, 158, 13)}`,
              `<path class="lt" style="stroke-width:13" d="M84 158H286M84 158L46 128M84 158L42 164M84 158L60 196M84 158L100 126M286 158L312 138M286 158L318 160M286 158L310 184"/><path class="ld" style="stroke:var(--d);stroke-width:9" d="M84 158H286M84 158L46 128M84 158L42 164M84 158L60 196M84 158L100 126M286 158L312 138M286 158L318 160M286 158L310 184"/><circle cx="84" cy="158" r="25" class="fd rand"/>${kern(84, 158, 13)}`];
            const s = bild(el, 340, 208, "Vier Rezepte, darunter die Zelle, die daraus entsteht", `<g id="s"></g><g id="z"></g>`);
            const z = zeile(el), text = ["<b>Hautzelle:</b> Sie macht viel zähes Eiweiß und wird flach und fest.", "<b>Muskelzelle:</b> Sie macht Zugstangen und wird lang.", "<b>Nervenzelle:</b> Sie macht Eiweiße für Signale und bekommt lange Arme."];
            wahl(el, ["Haut", "Muskel", "Nerv"], (i) => {
              $(s, "#s").innerHTML = S.map(([n, name], j) => { const x = 44 + j * 84, ja = an[i].includes(j); return `<g opacity="${ja ? 1 : 0.28}"><rect x="${x - 37}" y="6" width="74" height="92" rx="5" class="fp ${ja ? "rand dick" : "rand"}"/><g transform="translate(${x} 42) scale(.62)">${eiweiss(n)}</g>${T(x, 90, name, "klein mitte fett")}</g>`; }).join("");
              $(s, "#z").innerHTML = Z[i]; z.innerHTML = text[i];
            });
            zeile(el, "Blass heißt: Das Rezept ist da, wird hier aber nicht verwendet. Energie brauchen alle drei.");
          },
        },
      ],
      merk: "Die DNA ist ein Kochbuch für Eiweiße. Je drei Buchstaben sind eine Zutat. Weil jede Zelle andere Rezepte daraus kocht, werden aus gleichen Zellen Haut, Muskeln und Nerven.",
      frage: { f: "Ein Labor hat nur eine Hautzelle von dir. Kann es darin die Rezepte für deine Augenfarbe finden?", a: ["Nein, die stehen nur in den Augenzellen", "Ja, dort liegt dasselbe Kochbuch", "Nein, die Hautzelle hat sie gelöscht"], r: 1, w: "Fast jede Zelle hat den ganzen Text. Die Hautzelle verwendet das Augenrezept nur nicht, darum merkt man ihr nichts davon an." },
    },
    {
      titel: "Warum siehst du deinen Eltern ähnlich, aber nicht gleich?",
      schritte: [
        {
          h: "Du hast nicht ein Kochbuch, sondern zwei",
          t: ["In fast jeder deiner Zellen liegt die DNA, ein langer Text. In Teil 2 war sie ein Kochbuch mit Rezepten für deinen Körper. In Wahrheit sind es sogar zwei Kochbücher.",
            "Denn am Anfang standen zwei besondere Zellen: eine <b>Eizelle</b> deiner Mutter und eine <b>Samenzelle</b> deines Vaters. Jede brachte ein vollständiges Buch mit. Die beiden verschmolzen zu einer Zelle, und seither werden immer beide Bücher zusammen kopiert."],
          g(el) {
            const s = bild(el, 340, 190, "Eine Samenzelle mit einem Buch wandert in die Eizelle, in der schon ein Buch liegt", `<g class="zu"></g><circle cx="120" cy="94" r="84" class="fd rand"/><g id="m">${buch(0, 0, "a", 1.15)}</g><g id="v"><g id="f"><path class="lt fett" d="M34 0Q50 -16 66 0T98 0T130 0"/><path class="fd rand" d="M-32 0C-32 -24 -8 -32 12 -28Q36 -22 38 0Q36 22 12 28C-8 32 -32 24 -32 0Z"/></g>${buch(0, 0, "b", 0.72)}</g><text id="t" x="250" y="24" class="mitte fett">Vater</text>${T(4, 24, "Mutter", "fett")}`);
            const z = zeile(el);
            regler(el, { name: "Zusammenkommen", min: 0, max: 100, schritt: 2, wert: 0, text: () => "" }, (w) => {
              const q = w / 100, drin = grenze((q - 0.6) / 0.4, 0, 1);
              setze($(s, "#m"), { transform: `translate(${120 - 30 * drin} 94)` }); setze($(s, "#v"), { transform: `translate(${258 - 106 * q} 94) scale(${1 + 0.6 * drin})` }); setze($(s, "#f"), { opacity: 1 - drin }); setze($(s, "#t"), { opacity: 1 - drin });
              z.innerHTML = w < 20 ? "Zwei Zellen, in jeder liegt <b>ein Buch</b>." : w < 90 ? "Die Samenzelle dringt in die Eizelle ein." : "Eine Zelle mit <b>zwei Büchern</b>. Daraus bist du geworden.";
            });
            zeile(el, "In echt ist die Samenzelle im Vergleich zur Eizelle winzig.");
          },
        },
        {
          h: "Gleiche Rezepte, kleine Unterschiede",
          t: ["In beiden Büchern stehen dieselben Rezepte. Du hast also fast jedes doppelt, einmal von der Mutter und einmal vom Vater. Die zwei Fassungen sind fast gleich, aber nicht ganz.",
            "Hie und da steht nämlich ein anderer Buchstabe. Meistens merkt man davon nichts. Manchmal wird dadurch aber etwas anders gekocht, und du siehst es: an der Haarfarbe, an der Nase, an der Größe. Findest du hier den Unterschied?"],
          g(el) {
            const r = wuerfel(5); let M = [], V = [], wo = 0;
            const s = bild(el, 340, 168, "Dieselbe Zeile aus beiden Büchern, ein Buchstabe ist anders", `${T(8, 18, "im Buch der Mutter", "klein fett")}${T(8, 102, "im Buch des Vaters", "klein fett")}${Array.from({ length: 8 }, (_, i) => `<g class="p"><rect x="${4 + i * 42}" y="22" width="40" height="142" fill="none" pointer-events="all"/><g></g></g>`).join("")}`);
            const z = zeile(el);
            const mal = (fund) => $$(s, ".p").forEach((g, i) => { g.children[1].innerHTML = `${kachel(6 + i * 42, 28, M[i], 35, 46)}${kachel(6 + i * 42, 112, V[i], 35, 46)}${fund && i === wo ? `<rect x="${2 + i * 42}" y="24" width="43" height="138" rx="6" class="lt fett"/>` : ""}`; setze(g, { "aria-label": `Stelle ${i + 1}: ${M[i]} und ${V[i]}` }); });
            const neu = () => { M = Array.from({ length: 8 }, () => "ATCG"[Math.floor(r() * 4)]); V = [...M]; wo = 1 + Math.floor(r() * 6); V[wo] = "ATCG"["ATCG".indexOf(M[wo]) ^ 2]; mal(); z.innerHTML = "Tipp auf die Stelle, die <b>nicht übereinstimmt</b>."; };
            tippbar(s, ".p", (i) => { if (i === wo) { mal(true); z.innerHTML = `Genau. Bei der Mutter <b>${M[i]}</b>, beim Vater <b>${V[i]}</b>. Sonst ist alles gleich.`; } else z.innerHTML = `Hier steht in beiden Büchern <b>${M[i]}</b>. Such weiter.`; });
            knopf(el, "Andere Zeile", neu); neu();
            zeile(el, "Erfundene Beispiele. In echt sind solche Unterschiede viel seltener.");
          },
        },
        {
          h: "Manche Fassungen bleiben versteckt",
          t: ["Was gilt, wenn sich die zwei Fassungen widersprechen? Oft arbeiten beide mit. Manchmal setzt sich eine durch. So ist es oft bei roten Haaren: Macht schon eine der beiden Fassungen dunklen Farbstoff, werden die Haare meist dunkel.",
            "Rot werden sie meist nur, wenn beide Fassungen rot sind. Eine einzelne rote sieht man oft nicht, weitergeben kann man sie trotzdem. So können zwei braunhaarige Eltern ein rothaariges Kind bekommen, wenn beide die rote Fassung versteckt tragen."],
          g(el) {
            const rot = [1, 0], X = [56, 284];
            const s = bild(el, 340, 190, "Zwei Rezepte zum Umschalten, in der Mitte das Kind", `${X.map((x, i) => `<g class="r" aria-label="Fassung ${["der Mutter", "des Vaters"][i]} wechseln"><rect x="${x - 50}" y="30" width="100" height="118" rx="7" class="f${"ab"[i]} rand"/><rect x="${x - 40}" y="40" width="80" height="98" rx="4" class="fp rand"/><g id="k${i}"></g></g>${T(x, 20, ["von der Mutter", "vom Vater"][i], "klein mitte fett")}`).join("")}<g id="c"></g>${T(170, 182, "Kind", "mitte fett")}${pfeil(110, 90, 126, 90)}${pfeil(230, 90, 214, 90)}`);
            const z = zeile(el);
            const mal = () => {
              X.forEach((x, i) => { const f = rot[i] ? "rot" : "braun"; $(s, `#k${i}`).innerHTML = `<path class="rand" style="fill:${HAAR[f]}" d="M${x - 24} 106C${x - 30} 70 ${x - 16} 52 ${x + 4} 52C${x + 24} 52 ${x + 30} 74 ${x + 20} 106C${x + 14} 96 ${x + 8} 94 ${x + 4} 106C${x - 2} 94 ${x - 8} 94 ${x - 12} 106C${x - 16} 98 ${x - 20} 98 ${x - 24} 106Z"/>${T(x, 129, f, "mitte")}`; });
              const n = rot[0] + rot[1];
              $(s, "#c").innerHTML = gesicht(170, 98, HAAR[n === 2 ? "rot" : "braun"], 1);
              z.innerHTML = n === 2 ? "Zweimal rot: <b>Das Kind hat rote Haare.</b>" : n ? "Einmal dunkel reicht: <b>braune Haare</b>. Die rote Fassung ist da, aber versteckt." : "Zweimal dunkel: <b>braune Haare</b>.";
            };
            tippbar(s, ".r", (i) => { rot[i] = 1 - rot[i]; mal(); }); mal();
            zeile(el, "Tipp auf die zwei Karten. Vereinfacht: Auch eine einzelne rote Fassung kann das Haar rötlich machen, und andere Gene reden mit.");
          },
        },
        {
          h: "Weitergegeben wird eine Mischung",
          t: ["Auch deine Mutter hat zwei Bücher, eines von deiner Oma und eines von deinem Opa. Dir konnte sie aber nur eines mitgeben. Sonst hätte jede Generation doppelt so viele Bücher wie die davor.",
            "Deshalb entsteht für jede Eizelle ein neues Buch: manche Kapitel von der Oma, die übrigen vom Opa. Welche, entscheidet der <b>Zufall</b>. Der Rest kommt bei dir nicht an. Beim Vater und seinen Samenzellen läuft es genauso."],
          g(el) {
            const r = wuerfel(23); let w = [0, 1, 1, 0, 1, 0];
            const s = bild(el, 340, 172, "Zwei Bücher der Mutter, daraus wird ein neues Buch für die Eizelle gemischt", `<g id="g"></g>${T(48, 164, "von Oma", "klein mitte fett")}${T(136, 164, "von Opa", "klein mitte fett")}${T(270, 164, "in der Eizelle", "klein mitte fett")}${pfeil(174, 74, 197, 74, "lt fett", 10)}<circle cx="270" cy="74" r="68" class="fd rand"/><g id="n"></g>`);
            const z = zeile(el);
            const mal = () => { $(s, "#g").innerHTML = kapitel(18, 14, [0, 0, 0, 0, 0, 0], "ac", 60, (i) => !w[i]) + kapitel(106, 14, [1, 1, 1, 1, 1, 1], "ac", 60, (i) => w[i]); $(s, "#n").innerHTML = kapitel(240, 14, w, "ac", 60); const n = w.filter((v) => !v).length; z.innerHTML = `Dieses Mal: <b>${n} Kapitel von Oma, ${6 - n} von Opa</b>. Das Blasse wird nicht weitergegeben.`; };
            knopf(el, "Neue Eizelle mischen", () => { const alt = w.join(""); do { w = w.map(() => (r() < 0.5 ? 0 : 1)); } while (w.join("") === alt || new Set(w).size < 2); mal(); });
            mal();
            zeile(el, "Vereinfacht auf sechs Kapitel. In echt sind es viel mehr Stücke.");
          },
        },
        {
          h: "Jedes Kind wird neu gemischt",
          t: ["Jede Eizelle und jede Samenzelle enthält also eine andere Mischung. Darum sind Geschwister einander ähnlich, aber nicht gleich. Im Schnitt haben sie nur bei der Hälfte der Kapitel dieselbe Fassung bekommen. Nur eineiige Zwillinge stammen aus derselben befruchteten Eizelle und haben dieselben Bücher.",
            "Jetzt hast du die Antwort: Ähnlich bist du deinen Eltern, weil dein Text von ihnen stammt. Gleich bist du ihnen nicht, weil du von beiden nur die Hälfte hast."],
          g(el) {
            const r = wuerfel(4), zieh = () => [0, 1].map(() => Array.from({ length: 6 }, () => (r() < 0.5 ? 0 : 1))); let A = zieh(), B = zieh(), zw = 0;
            const s = bild(el, 340, 208, "Zwei Kinder mit je zwei Büchern, gleiche Kapitel sind markiert", `<g id="g"></g>`);
            const z = zeile(el);
            const mal = () => {
              const b = zw ? A : B, gleich = [0, 1].map((e) => A[e].map((v, i) => v === b[e][i])), n = gleich.flat().filter(Boolean).length;
              $(s, "#g").innerHTML = [[78, A], [262, b]].map(([x, k], j) => `${gesicht(x, 34, j && !zw ? HAAR.rot : HAAR.braun, 0.72)}${kapitel(x - 56, 72, k[0], "ac", 52)}${kapitel(x + 4, 72, k[1], "bd", 52)}${[0, 1].map((e) => gleich[e].map((g, i) => (g ? `<circle cx="${x + (e ? 30 : -30)}" cy="${82 + i * 20}" r="5" class="fl"/>` : "")).join("")).join("")}`).join("");
              z.innerHTML = zw ? "<b>Alle 12 Kapitel gleich.</b> Darum sehen sie einander so ähnlich." : `<b>${n} von 12 Kapiteln</b> sind bei beiden gleich, das zeigen die Punkte.`;
            };
            wahl(el, ["Geschwister", "Zwillinge"], (i) => { zw = i; mal(); });
            knopf(el, "Noch einmal mischen", () => { A = zieh(); B = zieh(); mal(); });
            zeile(el, "Links das Buch von der Mutter, rechts das vom Vater. Je zwei Farben, weil Oma und Opa darin gemischt sind. Gemeint sind eineiige Zwillinge.");
          },
        },
      ],
      paare: [["Zellkern", "Kugel in der Zelle, in der die DNA liegt"], ["Gen", "Abschnitt mit dem Rezept für ein Eiweiß"], ["Eiweiß", "Werkzeug aus einer gefalteten Kette"], ["Eizelle", "Bringt das Buch der Mutter mit"]],
      merk: "Du hast jedes Rezept zweimal, einmal von der Mutter und einmal vom Vater. Beide geben nur eine zufällige Hälfte weiter. Darum bist du ähnlich, aber eine neue Mischung.",
      frage: { f: "Die Oma hat rote Haare, die Mutter braune, das Kind wieder rote. Wie geht das?", a: ["Die Mutter trug die rote Fassung versteckt", "Das Kind hat sie direkt von der Oma bekommen", "Die Haarfarbe hat nichts mit der DNA zu tun"], r: 0, w: "Bei der Mutter hat sich die dunkle Fassung durchgesetzt, weitergegeben hat sie die rote. Meist muss dann auch vom Vater eine rote gekommen sein." },
    },
  ],
  quellen: [
    ["National Human Genome Research Institute: DNA Fact Sheet", "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet"],
    ["National Human Genome Research Institute: Genomes at Work", "https://www.genome.gov/dna-day/15-ways/genomes-at-work"],
    ["NCBI: The Genetic Codes (Tabelle der Dreiergruppen)", "https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi"],
    ["MedlinePlus: Is hair color determined by genetics?", "https://medlineplus.gov/genetics/understanding/traits/haircolor"],
    ["The Tech Interactive: Siblings are around fifty percent related", "https://www.thetech.org/ask-a-geneticist/siblings-are-around-fifty-percent-related"],
    ["Zwei Meter: eigene Rechnung, 6 Milliarden Bausteine mal 0,34 Nanometer", ""],
    ["50 Zellen pro Millimeter: eigene Rechnung mit 0,02 Millimetern pro Zelle", ""],
  ],
};
