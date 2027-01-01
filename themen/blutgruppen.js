import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, T } from "../grafik.js";

const G = ["A", "B", "AB", "0"], hat = { A: ["A"], B: ["B"], AB: ["A", "B"], 0: [] }, gegen = { A: ["B"], B: ["A"], AB: [], 0: ["A", "B"] };
const passt = (sp, em) => hat[sp].every((m) => hat[em].includes(m));

/* ---- Bausteine, die im ganzen Thema gleich aussehen ---- */
const ROT = "#cf2a3c"; // Blut ist in jedem Design rot
// Merkmal: A spitz, B rund, Rhesusfaktor eckig. Fußpunkt bei 0/0, zeigt nach oben, k = Größe
const merkmal = (m, k) => (m === "A" ? `<path class="fc rand" d="M${-k * 1.15} 0H${k * 1.15}L0 ${-k * 2}Z"/>` : m === "B" ? `<circle cy="${-k * 0.8}" r="${k}" class="fb rand"/>` : `<rect x="${-k * 0.9}" y="${-k * 1.7}" width="${k * 1.8}" height="${k * 1.8}" class="fp rand"/>`);
// Rotes Blutkörperchen mit acht Plätzen. Bei zwei Sorten sitzt auf den ungeraden Plätzen die Sorte „ziel“
const zelle = (x, y, r, m = [], ziel = "B") => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" class="${r < 30 ? "duenn" : ""}">${m.length ? [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g transform="rotate(${5 + i * 45}) translate(0 ${-r})">${merkmal(m.length === 1 ? m[0] : i % 2 ? ziel : ziel === "B" ? "A" : "B", r * 0.2)}</g>`).join("") : ""}<circle r="${r}" fill="${ROT}" class="rand${r < 30 ? " voll" : ""}"/><circle r="${r * 0.48}" class="lt" opacity=".55"/></g>`;
// Antikörper mit zwei Armen: gegen A mit spitzer Kerbe, gegen B mit runder Mulde, gegen Rhesus eckig
const anti = (x, y, w, geg, g = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(1)}) scale(${g})"><path class="lt fett" d="M0 24V4L-13 -11M0 4L13 -11"/>${[-1, 1].map((s) => `<path class="${geg === "A" ? "lc" : geg === "B" ? "lb" : "lt"} fett" transform="translate(${s * 15} -14) rotate(${s * 40})" d="${geg === "A" ? "M-8 -8L0 3L8 -8" : geg === "B" ? "M-8 -8A8 8 0 0 0 8 -8" : "M-7 -9V-1H7V-9"}"/>`).join("")}</g>`;
// Sechs Blutkörperchen und sechs Antikörper: q = 0 frei, q = 1 verklumpt. Mitte bei 0/0
const KZ = [[-65, -32], [0, -32], [65, -32], [-65, 32], [0, 32], [65, 32]], KF = [[-112, -50], [-20, -62], [84, -44], [-64, 30], [30, 54], [124, 36]];
const KA = [[-32, 3, 0], [32, 3, 0], [-32, 67, 0], [32, 67, 0], [-100, 0, 90], [100, 0, -90]], KB = [[-20, 88, -15], [34, -8, 20], [-118, 82, 30], [80, 90, 10], [-132, 14, -10], [142, -14, 10]];
const klump = (q, m, geg, mitAnti = true) => { const e = q * q * (3 - 2 * q), z = (a, b) => a + (b - a) * e; return (mitAnti ? KB.map((a, i) => anti(...a.map((v, j) => z(v, KA[i][j])), geg)).join("") : "") + KZ.map((p, i) => zelle(z(KF[i][0], p[0]), z(KF[i][1], p[1]), 20, m, geg)).join(""); };
// Spielkarte aus dem Erbgut, Mitte bei x/y
const karteSvg = (x, y, t, k = 1, zu = false) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-25" y="-35" width="50" height="70" rx="7" class="${zu ? "fl" : "fp"} rand"/>${zu ? `<path class="lp dick" d="M-14 -22L14 22M14 -22L-14 22"/>` : `${t === "0" ? `<path class="lt" stroke-dasharray="3 4" d="M-10 -14a10 10 0 1 0 20 0a10 10 0 1 0 -20 0"/>` : `<g transform="translate(0 ${t === "A" ? -4 : -6})">${merkmal(t, 10)}</g>`}<text y="25" class="gross mitte">${t}</text>`}</g>`;
const gruppe = ([a, b]) => (a === b ? a : a === "0" ? b : b === "0" ? a : "AB");
// Mensch mit Blutgruppe auf der Brust, Kopfmitte bei x/y
const mensch = (x, y, g, k = 1, f = "fd") => `<g transform="translate(${x} ${y}) scale(${k})"><path class="${f} rand" d="M-30 58V34Q-30 18 -12 18H12Q30 18 30 34V58Z"/><circle r="16" class="fp rand"/><text y="47" class="mittel mitte fett">${g}</text></g>`;

export const karte = {
  id: "blutgruppen", kat: "koerper", titel: "Was sind Blutgruppen?", kurz: "Blutgruppen",
  deckel: `<path class="fa rand" d="M100 14C126 58 164 88 164 126a64 62 0 0 1 -128 0C36 88 74 58 100 14Z"/><g transform="translate(100 128)">${[0, 60, 120, 180, 240, 300].map((w, i) => `<g transform="rotate(${w})">${i % 2 ? `<circle cy="-39" r="9" class="fb rand"/>` : `<path class="fc rand" d="M-11 -30H11L0 -50Z"/>`}</g>`).join("")}<circle r="32" class="fp rand"/><circle r="15" class="fa rand"/></g>`,
};

export default {
  einstieg: "Um 1900 mischt ein Arzt in Wien das Blut verschiedener Menschen. Manchmal passiert nichts, manchmal wird es klumpig. Für die Entdeckung der Blutgruppen bekommt er später den Nobelpreis.",
  schaetz: { f: "Die seltenste der vier Blutgruppen heißt AB. Wie viele von 100 Menschen in Österreich haben sie?", min: 0, max: 50, schritt: 1, r: 7, e: "von 100", w: "Nur 7 von 100. Am häufigsten ist die Gruppe A mit 41. Was die Buchstaben bedeuten, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Was unterscheidet Blut?",
      schritte: [
        {
          h: "Blut ist kein roter Saft",
          t: ["Ein Tropfen Blut sieht aus wie Himbeersaft. Unter dem Mikroskop merkst du, dass das nicht stimmt. Die Flüssigkeit selbst ist nämlich gar nicht rot, sondern gelblich und durchsichtig.",
            "Rot sind nur die winzigen Scheiben, die darin schwimmen: die <b>roten Blutkörperchen</b>. Ein kleiner Tropfen enthält Millionen davon. Merk sie dir gut, denn auf ihnen sitzt der Unterschied, den wir suchen."],
          g(el) {
            const P = Array.from({ length: 143 }, (_, i) => [(i % 13 - 6) * 56 + (Math.floor(i / 13) % 2) * 28 + 9 * Math.sin(i * 2.3), (Math.floor(i / 13) - 5) * 50 + 9 * Math.cos(i * 3.1)]);
            const s = bild(el, 340, 196, "Ein Tropfen Blut, daneben stark vergrößert", `<clipPath id="blut-lupe"><circle cx="222" cy="98" r="88"/></clipPath><path fill="${ROT}" class="rand" d="M52 62C64 82 80 96 80 114a28 27 0 0 1 -56 0C24 96 40 82 52 62Z"/><path class="ld" d="M62 96L180 20M62 128L180 176"/><circle cx="62" cy="112" r="10" fill="none" class="lt dick"/><g clip-path="url(#blut-lupe)"><circle cx="222" cy="98" r="88" class="fd"/><g id="z">${P.map(([x, y]) => zelle(x, y, 22)).join("")}</g><circle id="d" cx="222" cy="98" r="88" fill="${ROT}"/></g><circle cx="222" cy="98" r="88" fill="none" class="lt dick"/>`);
            const z = zeile(el);
            regler(el, { name: "Vergrößerung", min: 0, max: 100, wert: 0, text: (w) => (w < 20 ? "keine" : w < 70 ? "etwas" : "stark") }, (w) => {
              const q = w / 100; setze($(s, "#z"), { transform: `translate(222 98) scale(${(0.25 + 1.05 * q * q).toFixed(3)})` }); setze($(s, "#d"), { opacity: Math.max(0, 1 - Math.max(0, w - 18) / 30).toFixed(2) });
              z.innerHTML = w < 20 ? "Mit freiem Auge: einfach <b>rot</b>. Schieb weiter." : w < 70 ? "Aus dem Rot werden <b>einzelne Punkte</b>." : "Die Scheiben sind rot, die <b>Flüssigkeit dazwischen nicht</b>.";
            });
          },
        },
        {
          h: "Manches Blut verträgt sich nicht",
          t: ["Um 1900 macht Karl Landsteiner in Wien einen Versuch. Er trennt das Blut verschiedener Menschen in Blutkörperchen und Flüssigkeit. Dann mischt er die Blutkörperchen der einen Person mit der Flüssigkeit einer anderen.",
            "Manchmal schwimmen sie ruhig weiter. Manchmal kleben sie zu Klumpen zusammen. Es kommt darauf an, wessen Blut er nimmt. Am Blut muss also etwas verschieden sein, das man nicht sieht."],
          g(el) {
            const s = bild(el, 340, 236, "Blutkörperchen von Person 1 und Flüssigkeit von Person 2 oder 3 kommen in eine Schale", `<path class="fp rand" d="M28 22H92V84Q92 92 84 92H36Q28 92 28 84Z"/><path class="fp rand" d="M248 22H312V84Q312 92 304 92H256Q248 92 248 84Z"/><path id="f" class="fd"/><path class="lt dick" d="M28 22V84Q28 92 36 92H84Q92 92 92 84V22M248 22V84Q248 92 256 92H304Q312 92 312 84V22"/>${T(60, 12, "Person 1", "klein mitte fett")}<text id="n" x="280" y="12" class="klein mitte fett"></text><rect x="62" y="118" width="216" height="112" rx="52" class="fp rand"/><rect id="g" x="65" y="121" width="210" height="106" rx="49" class="fd"/><g id="z"></g>`);
            const z = zeile(el), A = [[42, 82], [60, 82], [78, 82], [44, 66], [62, 66], [78, 66], [60, 50]], F = [[100, 156], [142, 140], [186, 150], [236, 148], [118, 200], [166, 196], [222, 200]], K = [[148, 156], [170, 148], [192, 156], [158, 176], [181, 175], [148, 195], [171, 197]];
            let p = 0, w = 0;
            const mal = () => {
              const q = w / 100, a = Math.min(1, q / 0.6), b = p ? Math.max(0, (q - 0.6) / 0.4) : 0, h = 52 * (1 - a);
              setze($(s, "#f"), { d: `M250 ${90 - h}H310V${84}Q310 90 304 90H256Q250 90 250 84Z`, opacity: a > 0.97 ? 0 : 1 }); setze($(s, "#g"), { opacity: a.toFixed(2) }); $(s, "#n").textContent = `Person ${p + 2}`;
              $(s, "#z").innerHTML = A.map(([x, y], i) => { const u = x + (F[i][0] - x) * a, v = y + (F[i][1] - y) * a - (a < 1 ? 26 * Math.sin(a * Math.PI) : 0); return zelle(u + (K[i][0] - u) * b, v + (K[i][1] - v) * b, 8 + 3.5 * a); }).join("");
              z.innerHTML = q === 0 ? "Links nur <b>Blutkörperchen</b>, rechts nur <b>Flüssigkeit</b>." : q < 0.65 ? "Beides kommt in eine Schale." : !p ? "Die Blutkörperchen schwimmen <b>frei</b>. Die zwei vertragen sich." : q < 0.95 ? "Sie rücken zusammen." : "Die Blutkörperchen <b>verklumpen</b>.";
            };
            wahl(el, ["Person 1 und 2", "Person 1 und 3"], (i) => { p = i; mal(); });
            regler(el, { name: "Mischen", min: 0, max: 100, wert: 0, text: () => "" }, (v) => { w = v; mal(); });
          },
        },
        {
          h: "Der Unterschied steckt außen drauf",
          t: ["Stell dir eine Jacke mit Ansteckern vor. Ein rotes Blutkörperchen sieht aus der Nähe ähnlich aus: Außen ragen winzige Merkmale heraus. Sie sind viel zu klein, um sie mit einem Mikroskop wie dem in der Schule zu sehen.",
            "Zwei davon sind hier wichtig. Sie heißen einfach <b>Merkmal A</b> und <b>Merkmal B</b>. Du spürst nichts von ihnen. Aber nicht jeder Mensch trägt dieselben, und genau darin unterscheidet sich das Blut."],
          g(el) {
            const s = bild(el, 340, 190, "Jacke mit Ansteckern, daneben ein Blutkörperchen mit Merkmalen", `<path class="fd rand" d="M52 30L28 42L8 106L30 114L38 92V170H122V92L130 114L152 106L132 42L108 30Q80 48 52 30Z"/><path class="lt dick" d="M80 42V170"/><g id="j"></g><g id="z"></g>${T(80, 186, "Anstecker", "klein mitte")}${T(250, 186, "Merkmale", "klein mitte")}`);
            const z = zeile(el);
            wahl(el, ["Merkmal A", "Merkmal B"], (i) => {
              const m = "AB"[i]; $(s, "#j").innerHTML = [[60, 78], [100, 78], [60, 112], [100, 112]].map(([x, y]) => `<g transform="translate(${x} ${y})">${merkmal(m, 10)}</g>`).join("");
              $(s, "#z").innerHTML = zelle(250, 92, 52, [m]); z.innerHTML = i ? "Merkmal B zeichnen wir <b>rund</b>." : "Merkmal A zeichnen wir <b>spitz</b>.";
            });
            zeile(el, "Die Formen sind erfunden. In Wirklichkeit sind es kurze Ketten aus Zucker, und es sind viel mehr als acht.");
          },
        },
        {
          h: "Zwei Merkmale ergeben vier Gruppen",
          t: ["Ein Mensch kann nur A haben, nur B, beides oder keines von beiden. Mehr Möglichkeiten gibt es mit zwei Merkmalen nicht.",
            "Genau das ist die <b>Blutgruppe</b>: Sie sagt, welche Merkmale auf deinen Blutkörperchen sitzen. Nur A heißt Gruppe A, nur B heißt Gruppe B, beide zusammen heißen AB. Ist keines da, schreibt man eine Null. Das ist Gruppe 0."],
          g(el) {
            const an = [1, 0], s = bild(el, 340, 200, "Zwei Merkmale zum Ein- und Ausschalten, daneben das Blutkörperchen", `${["A", "B"].map((m, i) => `<g class="m" aria-label="Merkmal ${m}"><rect x="6" y="${6 + i * 98}" width="92" height="88" rx="12"/><g transform="translate(52 ${62 + i * 98})"><g class="f">${merkmal(m, 16)}</g></g><text x="52" y="${84 + i * 98}" class="klein mitte"></text></g>`).join("")}<g id="z"></g><text id="t" x="232" y="190" class="gross mitte"></text>`);
            const z = zeile(el);
            const mal = () => {
              const m = ["A", "B"].filter((_, i) => an[i]), g = m.join("") || "0";
              $$(s, ".m").forEach((q, i) => { setze($(q, "rect"), { class: `${an[i] ? "fd" : "fp"} rand` }); setze($(q, ".f"), { opacity: an[i] ? 1 : 0.3 }); $(q, "text").textContent = an[i] ? "ist da" : "fehlt"; setze(q, { "aria-pressed": !!an[i] }); });
              $(s, "#z").innerHTML = zelle(232, 86, 56, m); $(s, "#t").textContent = `Gruppe ${g}`;
              z.innerHTML = { A: "Nur Merkmal A sitzt darauf: <b>Gruppe A</b>.", B: "Nur Merkmal B sitzt darauf: <b>Gruppe B</b>.", AB: "Beide Merkmale sitzen darauf: <b>Gruppe AB</b>.", 0: "Weder A noch B: <b>Gruppe 0</b>, also null Merkmale." }[g];
            };
            tippbar(s, ".m", (i) => { an[i] = 1 - an[i]; mal(); }); mal();
            zeile(el, "Tipp links auf A und B, um sie an- und auszuschalten.");
          },
        },
      ],
      merk: "Auf roten Blutkörperchen sitzen winzige Merkmale. Die Blutgruppe sagt, welche du hast: nur A, nur B, beide oder keines. Keines heißt 0.",
      frage: { f: "Das Labor findet auf deinen Blutkörperchen weder Merkmal A noch Merkmal B. Was heißt das?", a: ["Du hast die Blutgruppe 0", "Du hast gar keine Blutgruppe", "Dein Blut ist nicht gesund"], r: 0, w: "Auch kein Merkmal ist ein Ergebnis. Die Null sagt nur, dass A und B fehlen. Das ist ganz normal, in Österreich haben 37 von 100 Menschen Gruppe 0." },
    },
    {
      titel: "Warum darf man nicht mischen?",
      schritte: [
        {
          h: "In der Flüssigkeit schwimmen Wächter",
          t: ["In Teil 1 ging es um die Merkmale A und B auf den roten Blutkörperchen. In der Flüssigkeit rundherum schwimmt noch etwas: winzige Wächter deiner Abwehr, die <b>Antikörper</b>. Sie packen, was fremd ist.",
            "Fremd ist, was du selbst nicht hast. Trägst du Merkmal A, hast du Antikörper gegen B. Gegen A hast du keine, denn sie würden dein eigenes Blut angreifen."],
          g(el) {
            const s = bild(el, 340, 206, "Blutkörperchen links, passende Antikörper rechts", `<rect width="340" height="206" rx="8" class="fd"/><g id="z"></g><g id="a"></g>`), z = zeile(el), pl = [[226, 54, 20], [294, 76, -25], [222, 132, -10], [290, 158, 15]];
            let g = "A";
            wahl(el, G, (i) => { g = G[i]; $(s, "#z").innerHTML = zelle(98, 103, 56, hat[g]); z.innerHTML = ["Merkmal A ist eigen. Die Antikörper mit runder Mulde packen nur <b>B</b>.", "Merkmal B ist eigen. Die Antikörper mit spitzer Kerbe packen nur <b>A</b>.", "Beide Merkmale sind eigen, also <b>keine</b> Antikörper gegen A oder B.", "Kein Merkmal ist eigen, also Antikörper gegen <b>A und B</b>."][i]; });
            lauf(el, (t) => { const q = gegen[g]; $(s, "#a").innerHTML = q.length ? pl.map(([x, y, w], i) => anti(x + 5 * Math.sin(t * 0.9 + i * 2), y + 5 * Math.cos(t * 0.7 + i), w + 8 * Math.sin(t * 0.8 + i), q[i % q.length], 1.05)).join("") : T(256, 108, "keine Antikörper", "klein mitte"); });
            zeile(el, "Formen erfunden. Woher kennt der Körper das fremde Merkmal? Vermutlich von Bakterien und Essen, die ähnliche Merkmale tragen.");
          },
        },
        {
          h: "Antikörper kleben Blutkörperchen zusammen",
          t: ["Jetzt kommt falsches Blut dazu, zum Beispiel Gruppe B in einen Körper mit Gruppe A. Die Antikörper erkennen das fremde B und greifen zu. Jeder hat mehrere Arme und kann so mehrere Blutkörperchen zugleich festhalten.",
            "Bald hängt eines am anderen, und es entstehen Klumpen. Das hat Landsteiner in seinen Schalen gesehen. Im Körper zerstört die Abwehr die fremden Blutkörperchen, und das kann tödlich enden."],
          g(el) {
            const s = bild(el, 340, 214, "Antikörper verbinden fremde Blutkörperchen zu einem Klumpen", `<g class="zu"></g><rect width="340" height="214" rx="8" class="fd"/><g id="k" transform="translate(170 94)"></g>`), z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 100, wert: 0, text: () => "" }, (w) => {
              $(s, "#k").innerHTML = klump(w / 100, ["B"], "B");
              z.innerHTML = w < 15 ? "Fremde Blutkörperchen mit Merkmal B. Dazwischen <b>Antikörper gegen B</b>." : w < 90 ? "Die Antikörper kommen näher und <b>greifen zu</b>." : "Jeder Antikörper hält zwei Blutkörperchen. Alles <b>hängt zusammen</b>.";
            });
            zeile(el, "Vereinfacht: mit zwei Armen gezeichnet, die eigenen Blutkörperchen sind weggelassen.");
          },
        },
        {
          h: "Nichts Fremdes darf hinein",
          t: ["Daraus folgt eine Regel: Spenderblut darf kein Merkmal mitbringen, das dem Patienten fehlt. Wer Gruppe A hat, verträgt also A. Und auch 0, denn dort sitzt kein Merkmal, das ein Antikörper packen könnte.",
            "Aber hat Blut der Gruppe 0 nicht selbst Antikörper, sogar gegen beide? Ja, in der Flüssigkeit. Patienten bekommen aber meist nur die Blutkörperchen, fast ohne Flüssigkeit."],
          g(el) {
            const folge = ["A", "B", "AB", "0"], X = [46, 129, 211, 294]; let em = 0, sp = -1;
            const s = bild(el, 340, 236, "Vier Blutbeutel und darunter das Blut des Patienten", `${G.map((g, i) => `<g class="b" aria-label="Beutel ${g}"><rect x="${X[i] - 38}" y="0" width="76" height="98" fill="none" pointer-events="all"/><path class="r" d="M${X[i] - 30} 14Q${X[i] - 30} 4 ${X[i] - 20} 4H${X[i] + 20}Q${X[i] + 30} 4 ${X[i] + 30} 14V68Q${X[i] + 30} 84 ${X[i] + 8} 86V94H${X[i] - 8}V86Q${X[i] - 30} 84 ${X[i] - 30} 68Z"/>${T(X[i], 32, g, "gross mitte")}${zelle(X[i], 59, 16, hat[g])}</g>`).join("")}<text id="p" x="170" y="118" class="mitte fett"></text><rect x="4" y="126" width="332" height="106" rx="46" class="fd rand"/><g id="i"></g>`);
            const z = zeile(el);
            const mal = () => {
              const e = folge[em], ak = gegen[e], g = G[sp], gut = sp >= 0 && passt(g, e), feind = sp >= 0 && !gut ? hat[g].find((m) => ak.includes(m)) : null;
              $(s, "#p").textContent = `Patient mit Gruppe ${e}`;
              $$(s, ".b .r").forEach((r, i) => setze(r, { class: `${i === sp ? "fd" : "fp"} rand r` }));
              $(s, "#i").innerHTML = feind ? `<g transform="translate(170 174) scale(.56)">${klump(1, hat[g], feind)}</g>` : `${ak.length ? [[62, 172, 20], [126, 206, -30], [214, 156, 15], [282, 196, -20]].map(([x, y, w], i) => anti(x, y, w, ak[i % ak.length], 0.56)).join("") : ""}${sp < 0 ? "" : [[92, 196], [112, 156], [170, 182], [246, 200], [250, 154]].map(([x, y]) => zelle(x, y, 13, hat[g])).join("")}`;
              z.innerHTML = sp < 0 ? `${ak.length ? "Im Oval schwimmen seine Antikörper." : "Er hat keine Antikörper gegen A oder B."} Tipp auf einen Beutel.` : gut ? `<b>${g} passt.</b> ${hat[g].length ? "Kein Merkmal ist fremd." : "Hier sitzt gar kein Merkmal."}` : `<b>${g} passt nicht.</b> Merkmal ${feind} ist für diesen Patienten fremd.`;
            };
            tippbar(s, ".b", (i) => { sp = i; mal(); }); mal();
            knopf(el, "Nächster Patient", () => { em = (em + 1) % 4; sp = -1; mal(); });
            zeile(el, "Vereinfacht, nur mit A und B. Welches Blut jemand wirklich bekommt, klärt das Labor.");
          },
        },
        {
          h: "Plus oder Minus ist ein drittes Merkmal",
          t: ["Hinter der Blutgruppe steht meist noch ein Plus oder Minus. Es steht für ein weiteres Merkmal, den <b>Rhesusfaktor</b>. Plus heißt, er ist da. Minus heißt, er fehlt.",
            "Anders als bei A und B hat, wer Minus ist, normalerweise noch keine Antikörper dagegen. Sie können erst entstehen, wenn Plusblut in den Körper kommt. Deshalb soll Minus nur Minus bekommen. Plus verträgt beides, denn ein fehlendes Merkmal ist nicht fremd."],
          g(el) {
            const s = bild(el, 340, 186, "Blutkörperchen des Patienten links, Blutkörperchen aus dem Beutel rechts", `<rect x="2" y="24" width="336" height="158" rx="40" class="fd rand"/>${T(84, 14, "Patient", "klein mitte fett")}${T(256, 14, "aus dem Beutel", "klein mitte fett")}<g id="z"></g>`);
            const z = zeile(el); let p = 1, b = 0;
            const mal = () => {
              const lernt = p && !b;
              $(s, "#z").innerHTML = [[52, 72], [116, 76], [62, 140]].map(([x, y]) => zelle(x, y, 21, p ? [] : ["Rh"])).join("") + [[222, 68], [292, 92], [238, 138]].map(([x, y]) => zelle(x, y, 21, b ? [] : ["Rh"])).join("") + (lernt ? anti(122, 132, 60, "Rh", 0.85) + anti(174, 104, 50, "Rh", 0.85) + anti(188, 158, 40, "Rh", 0.85) : "");
              z.innerHTML = lernt ? "Der Rhesusfaktor ist hier <b>fremd</b>. Mit der Zeit können Antikörper dagegen entstehen." : p ? "Minus bekommt Minus: <b>passt</b>." : b ? "Plus bekommt Minus: <b>passt</b>, denn nichts ist fremd." : "Plus bekommt Plus: <b>passt</b>, das Merkmal ist eigen.";
            };
            wahl(el, ["Patient Plus", "Patient Minus"], (i) => { p = i; mal(); }, 1); wahl(el, ["Beutel Plus", "Beutel Minus"], (i) => { b = i; mal(); });
            zeile(el, "Der Rhesusfaktor ist hier eckig gezeichnet, A und B sind weggelassen.");
          },
        },
        {
          h: "Der Klumpen verrät die Blutgruppe",
          t: ["Das Verklumpen ist auch nützlich. Auf einer Testkarte sind zwei Felder vorbereitet, eines mit Antikörpern gegen A und eines mit Antikörpern gegen B. Auf beide kommt ein Tropfen Blut. Klumpt es im ersten Feld, trägt das Blut Merkmal A.",
            "Vor jeder Übertragung wird im Labor getestet. In Österreich prüft eine Ärztin oder ein Arzt danach noch einmal am Krankenbett, beim Patienten und bei jedem Beutel."],
          g(el) {
            const P = ["B", "0", "A", "AB"]; let p = 0, zu = [0, 0];
            const s = bild(el, 340, 190, "Testkarte mit zwei Feldern", `<rect x="2" y="2" width="336" height="186" rx="12" class="fp rand"/>${[88, 252].map((x, i) => `<g class="f" aria-label="Feld gegen ${"AB"[i]}"><circle cx="${x}" cy="82" r="72" class="fd rand"/><g class="i"></g></g>${T(x, 176, `Feld gegen ${"AB"[i]}`, "mitte fett")}`).join("")}`), z = zeile(el);
            const mal = () => {
              const m = hat[P[p]];
              $$(s, ".i").forEach((g, i) => { const geg = "AB"[i], x = [88, 252][i], ja = m.includes(geg); g.innerHTML = zu[i] ? `<g transform="translate(${x} 77) scale(.41)">${klump(ja ? 1 : 0, m, geg)}</g>` : [[-34, 8, 20], [8, -28, -20], [36, 22, 10], [-4, 40, -30]].map(([u, v, w]) => anti(x + u, 78 + v, w, geg, 0.6)).join(""); });
              const ja = ["A", "B"].filter((q, i) => zu[i] && m.includes(q));
              z.innerHTML = zu[0] + zu[1] === 0 ? "Tipp auf ein Feld, um Blut daraufzutropfen." : zu[0] + zu[1] === 1 ? `${ja.length ? `Es klumpt: <b>Merkmal ${ja[0]} ist da</b>.` : `Nichts klumpt: <b>Merkmal ${zu[0] ? "A" : "B"} fehlt</b>.`} Jetzt das andere Feld.` : `${["Nichts klumpt", "Nur ein Feld klumpt", "Beide Felder klumpen"][m.length]}: Das ist <b>Gruppe ${P[p]}</b>.`;
            };
            tippbar(s, ".f", (i) => { zu[i] = 1; mal(); });
            wahl(el, ["Blut 1", "Blut 2", "Blut 3", "Blut 4"], (i) => { p = i; zu = [0, 0]; mal(); });
          },
        },
      ],
      merk: "Antikörper packen Merkmale, die du selbst nicht hast, und kleben fremde Blutkörperchen zusammen. Darum darf Spenderblut kein fremdes Merkmal mitbringen.",
      frage: { f: "Jemand hat Gruppe B und bekommt irrtümlich Blutkörperchen der Gruppe AB. Was passiert?", a: ["Nichts, denn B ist bei beiden dabei", "Sie verklumpen, weil A hier fremd ist", "Sie verklumpen, weil B doppelt da ist"], r: 1, w: "Ein einziges fremdes Merkmal genügt. Wer Gruppe B hat, trägt Antikörper gegen A, und die packen auch Blutkörperchen, auf denen zusätzlich B sitzt." },
    },
    {
      titel: "Woher hast du deine?",
      schritte: [
        {
          h: "Die Blutgruppe steht auf zwei Karten",
          t: ["Ob auf deinen Blutkörperchen Merkmal A, Merkmal B, beide oder keines sitzt, steht von Anfang an in deinem Erbgut, dem Bauplan deines Körpers. Stell dir diesen Eintrag als zwei Spielkarten vor: eine von der Mutter, eine vom Vater.",
            "Es gibt drei Sorten. Auf Karte A steht: Bau Merkmal A. Auf Karte B steht: Bau Merkmal B. Auf Karte 0 steht kein Bauauftrag."],
          g(el) {
            const S = ["A", "B", "0"], s = bild(el, 340, 206, "Drei Karten, daneben das Blutkörperchen, das daraus entsteht", `${S.map((t, i) => `<g class="k" aria-label="Karte ${t}"><rect class="h" x="${6 + i * 62}" y="58" width="58" height="82" rx="10"/>${karteSvg(35 + i * 62, 99, t)}</g>`).join("")}<path class="lt dick" d="M200 99H222M214 91L222 99L214 107"/><g id="z"></g>`), z = zeile(el);
            const nimm = (i) => { $$(s, ".h").forEach((h, j) => setze(h, { class: `h ${i === j ? "fa" : ""}`, opacity: i === j ? 1 : 0 })); $(s, "#z").innerHTML = zelle(282, 99, 38, hat[S[i]]); z.innerHTML = ["Karte A: Der Körper baut <b>Merkmal A</b>.", "Karte B: Der Körper baut <b>Merkmal B</b>.", "Karte 0: Der Körper baut <b>keines</b> von beiden."][i]; };
            tippbar(s, ".k", nimm); nimm(0);
            zeile(el, "Tipp die Karten an. Hier siehst du jede für sich allein.");
          },
        },
        {
          h: "Der Körper führt beide Karten aus",
          t: ["Der Körper liest beide Karten und baut, was draufsteht. Mit A und B baut er beide Merkmale, das ergibt Gruppe AB. Mit A und 0 baut er nur Merkmal A, denn von der 0 kommt kein Auftrag. Das ergibt Gruppe A.",
            "Für Gruppe 0 braucht es deshalb zwei Karten mit 0. Sobald auch nur eine Karte A oder B sagt, ist das Merkmal da."],
          g(el) {
            const R = ["A", "B", "0"], k = ["A", "0"], s = bild(el, 340, 206, "Zwei Karten und das Blutkörperchen, das daraus entsteht", `<g class="k"></g><g class="k"></g>${T(50, 176, "Mutter", "klein mitte")}${T(142, 176, "Vater", "klein mitte")}<path class="lt dick" d="M186 99H210M202 91L210 99L202 107"/><g id="z"></g><text id="t" x="276" y="186" class="mittel mitte fett"></text>`), z = zeile(el);
            const mal = () => { const g = gruppe(k); $$(s, ".k").forEach((q, i) => { q.innerHTML = karteSvg(50 + i * 92, 99, k[i], 1.45); setze(q, { "aria-label": `Karte ${k[i]} ${i ? "vom Vater" : "von der Mutter"}` }); }); $(s, "#z").innerHTML = zelle(276, 99, 44, hat[g]); $(s, "#t").textContent = `Gruppe ${g}`; z.innerHTML = `Karten ${k[0]} und ${k[1]}: ${g === "0" ? "Kein Auftrag, also <b>kein Merkmal</b>." : g === "AB" ? "<b>Beide</b> Merkmale werden gebaut." : k.includes("0") ? `Die 0 gibt keinen Auftrag, gebaut wird <b>Merkmal ${g}</b>.` : `Zweimal derselbe Auftrag, gebaut wird <b>Merkmal ${g}</b>.`}`; };
            tippbar(s, ".k", (i) => { k[i] = R[(R.indexOf(k[i]) + 1) % 3]; mal(); }); mal();
            zeile(el, "Tipp auf eine Karte, um sie zu tauschen.");
          },
        },
        {
          h: "Eine 0 kann sich verstecken",
          t: ["Hat jemand Gruppe A, kennst du nur das Ergebnis, nicht die Karten. Es können zwei Karten mit A sein. Es können aber auch ein A und eine 0 sein. Am Blutkörperchen sieht beides gleich aus.",
            "Wer Gruppe A oder B hat, trägt also vielleicht eine 0 in sich und weiß nichts davon. Bei AB und bei 0 kann sich nichts verstecken. Da gibt es nur eine Möglichkeit."],
          g(el) {
            const s = bild(el, 340, 216, "Zwei Menschen mit derselben Blutgruppe und ihren verdeckten Karten", `<g id="m"></g><g id="k"></g>`), z = zeile(el); let g = "A", auf = false, kn = null;
            const mal = () => {
              const p = { A: [["A", "A"], ["A", "0"]], B: [["B", "B"], ["B", "0"]], AB: [["A", "B"], ["A", "B"]], 0: [["0", "0"], ["0", "0"]] }[g];
              $(s, "#m").innerHTML = mensch(86, 30, g, 1.35) + mensch(254, 30, g, 1.35);
              $(s, "#k").innerHTML = p.flatMap((q, i) => q.map((t, j) => karteSvg(86 + i * 168 + (j ? 32 : -32), 172, t, 1.1, !auf))).join("");
              z.innerHTML = !auf ? `Beide haben <b>Gruppe ${g}</b>. Haben sie auch dieselben Karten?` : p[0][1] === p[1][1] ? `Ja, bei Gruppe ${g} gibt es <b>nur diese</b> zwei Karten.` : `Nein. Die Person rechts trägt eine <b>versteckte 0</b>.`;
              if (kn) kn.textContent = auf ? "Karten verdecken" : "Karten aufdecken";
            };
            wahl(el, G, (i) => { g = G[i]; auf = false; mal(); });
            kn = knopf(el, "Karten aufdecken", () => { auf = !auf; mal(); });
          },
        },
        {
          h: "Für jedes Kind wird neu gezogen",
          t: ["Jeder Elternteil gibt nur eine seiner zwei Karten weiter. Welche, entscheidet der Zufall, und zwar bei jedem Kind neu. Darum können Geschwister verschiedene Blutgruppen haben.",
            "So ist auch etwas möglich, das viele überrascht: Die Mutter hat Gruppe A, der Vater Gruppe B, das Kind hat 0. Beide haben dann ihre versteckte 0 weitergegeben."],
          g(el) {
            const E = [["A", "0"], ["B", "0"]], X = [[44, 104], [236, 296]], n = { A: 0, B: 0, AB: 0, 0: 0 }; let w = [1, 1];
            const s = bild(el, 340, 232, "Eltern mit je zwei Karten und ihr Kind", `${T(74, 14, "Mutter, Gruppe A", "klein mitte fett")}${T(266, 14, "Vater, Gruppe B", "klein mitte fett")}<g id="e"></g><g id="l"></g><g id="k"></g>`), z = zeile(el);
            const mal = () => {
              const c = [E[0][w[0]], E[1][w[1]]], g = gruppe(c); n[g]++;
              $(s, "#e").innerHTML = X.flatMap((x, i) => x.map((u, j) => `${j === w[i] ? `<rect x="${u - 31}" y="24" width="62" height="82" rx="10" class="fa"/>` : ""}<g opacity="${j === w[i] ? 1 : 0.45}">${karteSvg(u, 65, E[i][j])}</g>`)).join("");
              $(s, "#l").innerHTML = [0, 1].map((i) => `<path class="la fett" d="M${X[i][w[i]]} 106V122L${i ? 202 : 138} 142"/>`).join("");
              $(s, "#k").innerHTML = karteSvg(141, 186, c[0]) + karteSvg(199, 186, c[1]) + T(20, 184, "Kind:", "klein") + T(20, 206, `Gruppe ${g}`, "fett");
              const sum = G.reduce((a, q) => a + n[q], 0); z.innerHTML = `${c[0]} und ${c[1]} ergibt <b>Gruppe ${g}</b>.${sum > 1 ? `<br>Bisher ${sum} Kinder, davon ${n[0]} mit Gruppe 0.` : ""}`;
            };
            mal(); knopf(el, "Neu ziehen", () => { w = w.map(() => (Math.random() < 0.5 ? 0 : 1)); mal(); });
            zeile(el, "Bei diesen Eltern sind alle vier Gruppen gleich wahrscheinlich.");
          },
        },
        {
          h: "Die Eltern verraten nur, was möglich ist",
          t: ["Aus den Blutgruppen der Eltern kannst du ablesen, welche beim Kind infrage kommen. Haben beide Gruppe 0, gibt es nur Nullen zum Weitergeben. Bei A und B ist alles drin.",
            "Was das Kind wirklich hat, zeigt erst ein Test. Sehr selten gibt es auch Ausnahmen von den Regeln. Die Rechnung beweist daher nicht, wer mit wem verwandt ist. Und für eine Blutspende zählt das Labor, nicht der Stammbaum."],
          g(el) {
            const K = { A: ["A", "0"], B: ["B", "0"], AB: ["A", "B"], 0: ["0"] }, e = ["0", "0"], X = [47, 129, 211, 293];
            const s = bild(el, 340, 218, "Eltern und die möglichen Blutgruppen des Kindes", `<g class="e"></g><g class="e"></g>${T(38, 50, "Mutter", "klein mitte")}${T(302, 50, "Vater", "klein mitte")}${T(170, 50, "Eltern", "mitte fett")}<path class="ld dick" d="M108 92V112H232V92M170 112V124"/><g id="k"></g>`), z = zeile(el);
            const mal = () => {
              $$(s, ".e").forEach((q, i) => { q.innerHTML = mensch([108, 232][i], 20, e[i], 1.2); setze(q, { "aria-label": `${i ? "Vater" : "Mutter"} Gruppe ${e[i]}` }); });
              const m = new Set(K[e[0]].flatMap((a) => K[e[1]].map((b) => gruppe([a, b])))), l = G.filter((g) => m.has(g));
              $(s, "#k").innerHTML = G.map((g, i) => `<g opacity="${m.has(g) ? 1 : 0.25}">${mensch(X[i], 148, g, 1)}</g>${m.has(g) ? "" : `<path class="lt dick" d="M${X[i] - 24} 134L${X[i] + 24} 204"/>`}`).join("");
              z.innerHTML = l.length === 4 ? "Hier sind <b>alle vier</b> Gruppen möglich." : l.length === 1 ? `Hier ist nur <b>Gruppe ${l[0]}</b> möglich.` : `Möglich: <b>${l.slice(0, -1).join(", ")} und ${l[l.length - 1]}</b>.${m.has("0") ? "" : " Gruppe 0 geht hier nicht."}`;
            };
            tippbar(s, ".e", (i) => { e[i] = G[(G.indexOf(e[i]) + 1) % 4]; mal(); }); mal();
            zeile(el, "Tipp auf die Eltern, um ihre Gruppe zu ändern. Auch Plus und Minus werden vererbt: Zwei Eltern mit Plus können ein Kind mit Minus haben.");
          },
        },
      ],
      paare: [["Antikörper", "Packen Merkmale, die du selbst nicht hast"], ["Blutgruppe AB", "Beide Merkmale sitzen außen drauf"], ["Blutgruppe 0", "Weder Merkmal A noch Merkmal B ist da"], ["Plus", "Der Rhesusfaktor ist da"]],
      merk: "Von Mutter und Vater bekommst du je eine Karte: A, B oder 0. Eine 0 neben A oder B bleibt versteckt. Erst zwei Nullen ergeben Gruppe 0.",
      frage: { f: "Beide Eltern haben Gruppe A, ihr Kind hat Gruppe 0. Wie geht das?", a: ["Das ist nach den Regeln nicht möglich", "Beim Kind hat sich die 0 durchgesetzt", "Beide gaben eine versteckte 0 weiter"], r: 2, w: "Beide Eltern haben die Karten A und 0. Zieht das Kind zweimal die 0, gibt es keinen Bauauftrag mehr. Durchgesetzt hat sich die 0 nicht, es war nur kein A dabei." },
    },
  ],
  quellen: [
    ["Gesundheitsportal Österreich: Blutgruppenuntersuchung (Häufigkeit, Antikörper, Test am Krankenbett)", "https://www.gesundheit.gv.at/labor/laborwerte/blutgruppenserologie-transfusion/blutgruppenuntersuchung.html"],
    ["wissen.de: Wie Karl Landsteiner die Blutgruppen entdeckte", "https://www.wissen.de/wie-karl-landsteiner-die-blutgruppen-entdeckte"],
    ["DocCheck Flexikon: Blutgruppe (Vererbung, Rhesusfaktor)", "https://flexikon.doccheck.com/Blutgruppe"],
    ["Wikipedia: Blood type (Herkunft der Antikörper, Rhesusfaktor, Ausnahmen)", "https://en.wikipedia.org/wiki/Blood_type"],
    ["Mögliche Blutgruppen der Kinder: eigene Rechnung", ""],
  ],
};
