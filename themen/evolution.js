import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, T } from "../grafik.js";

// Hell und dunkel sind hier der Inhalt, deshalb feste Farben (in manchen Designs wäre „hell“ sonst schwarz).
const HELL = "#F3EFE4", DUNKEL = "#2C2A35", RINDE = [222, 216, 200], RUSS = [58, 55, 68];
const rinde = (r) => `rgb(${RINDE.map((h, i) => Math.round(h + (RUSS[i] - h) * r)).join(",")})`;
// Falter von oben. nr verändert die Sprenkel, tarn lässt die Umrisse fast verschwinden.
export const falter = (x, y, g, dunkel, nr = 0, tarn = false) => {
  const w = wuerfel(nr * 97 + 31), f = dunkel ? "#8d8a99" : "#5d584b", rand = tarn ? (dunkel ? "#23212B" : "#d3ccba") : dunkel ? "#0d0c12" : "#4a463c";
  const tupfen = Array.from({ length: dunkel ? 3 : 8 }, () => { const a = 8 + w() * 26, b = -17 + w() * 20 + (a > 26 ? -2 : 0); return `<path d="M${a.toFixed(1)} ${b.toFixed(1)}l${(2 + w() * 4).toFixed(1)} ${(w() * 4 - 1).toFixed(1)}M${(-a).toFixed(1)} ${b.toFixed(1)}l${(-2 - w() * 4).toFixed(1)} ${(w() * 4 - 1).toFixed(1)}"/>`; }).join("");
  return `<g transform="translate(${x} ${y}) scale(${g})" stroke-linecap="round" stroke-linejoin="round"><path fill="${dunkel ? DUNKEL : HELL}" stroke="${rand}" stroke-width="1.800" d="M0 -8C-10 -24 -34 -26 -40 -12C-40 4 -20 12 -4 10L0 14L4 10C20 12 40 4 40 -12C34 -26 10 -24 0 -8Z"/><g stroke="${f}" stroke-width="2" fill="none"${dunkel ? ' opacity=".5"' : ""}>${tupfen}</g><path stroke="${dunkel ? "#6c6978" : "#6f6959"}" stroke-width="4" d="M0 -10V11"/></g>`;
};
const maserung = (x, y, b, h, n, nr, f, o = 0.45) => { const w = wuerfel(nr); return `<g stroke="${f}" stroke-width="2" stroke-linecap="round" opacity="${o}">${Array.from({ length: n }, () => { const a = x + 5 + w() * (b - 20), c = y + 4 + w() * (h - 10); return `<path d="M${a.toFixed(1)} ${c.toFixed(1)}l${(4 + w() * 9).toFixed(1)} ${(w() * 5 - 1).toFixed(1)}"/>`; }).join("")}</g>`; };

export const karte = { id: "evolution", kat: "natur", titel: "Was ist Evolution?", kurz: "Evolution", deckel: `<rect x="14" y="14" width="86" height="172" fill="${rinde(1)}"/><rect x="100" y="14" width="86" height="172" fill="${rinde(0)}"/>${maserung(16, 14, 80, 172, 12, 5, "#9b98a6")}${maserung(104, 14, 80, 172, 12, 8, "#6f6959")}<g stroke-linejoin="round" stroke-linecap="round"><path fill="${HELL}" stroke="${HELL}" stroke-width="2" d="M100 78C80 40 34 36 24 66C24 104 60 124 92 120L100 130Z"/><path fill="${DUNKEL}" stroke="${DUNKEL}" stroke-width="2" d="M100 78C120 40 166 36 176 66C176 104 140 124 108 120L100 130Z"/><path fill="none" stroke="#5d584b" stroke-width="5" d="M44 62l10 6M66 58l6 9M46 88l11 1M70 86l9 6M60 106l9 -2"/><path fill="none" stroke="#8d8a99" stroke-width="5" d="M156 62l-10 6M134 58l-6 9M154 88l-11 1M130 86l-9 6M140 106l-9 -2"/><path stroke="${HELL}" stroke-width="16" d="M100 76V126"/><path stroke="${DUNKEL}" stroke-width="9" d="M100 74V128M96 64L84 44M104 64L116 44"/></g><rect x="14" y="14" width="172" height="172" fill="none" class="rand"/>` };

export default {
  einstieg: "Niemand hat die Giraffe geplant. Dass Lebewesen so gut in ihre Umgebung passen, liegt an einem erstaunlich einfachen Prinzip.",
  schaetz: { f: "1848 fing man in Manchester einen ganz seltenen dunklen Birkenspanner, das ist ein Nachtfalter. Wie viel Prozent der Birkenspanner dort waren 1895 dunkel?", min: 0, max: 100, schritt: 1, r: 98, e: "%", w: "98 Prozent, ein Spitzenwert mitten im Industriegebiet. In nicht einmal 50 Jahren wurde dort aus der Ausnahme fast die Regel. Wie das ging, siehst du gleich." },
  schritte: [
    {
      h: "Keiner ist genau gleich",
      t: ["Schau dir den Birkenspanner an, einen Nachtfalter. Die meisten sind hell mit dunklen Sprenkeln, ein paar wenige sind fast schwarz. So ein Unterschied entsteht zufällig, durch kleine Änderungen im Erbgut.",
        "Und er wird vererbt: Dunkle Falter haben eher dunkle Nachkommen. Mehr braucht es am Anfang nicht. Unterschiede und Vererbung."],
      g(el) {
        const E = [0, 0, 1, 0, 0], kinder = [[0, 0, 0, 0, 0, 0], [1, 0, 1, 1, 0, 1]], X = (i) => 36 + i * 67, K = (i) => 30 + i * 56;
        const s = bild(el, 340, 226, "Fünf Falter zum Antippen, darunter ihre Nachkommen", `<rect x="0" y="4" width="340" height="72" rx="8" fill="${rinde(0.1)}"/>${maserung(0, 4, 340, 72, 26, 21, "#6f6959", 0.3)}<path id="v" class="la dick"/>
          ${E.map((d, i) => `<g class="m"><rect x="${X(i) - 33}" y="6" width="66" height="68" rx="6" fill="transparent"/>${falter(X(i), 46, 0.76, d, i + 1)}</g>`).join("")}<rect x="0" y="132" width="340" height="90" rx="8" fill="${rinde(0.1)}"/>${maserung(0, 132, 340, 90, 30, 33, "#6f6959", 0.3)}<g id="k"></g>`);
        const z = zeile(el, "Welcher Falter ist anders? Tipp einen an und schau auf seine Nachkommen."); let runde = 0;
        const eier = `${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${K(i)}" cy="177" rx="9" ry="12" fill="#EFE9D8" stroke="#8a8371" stroke-width="1.500"/>`).join("")}`;
        $(s, "#k").innerHTML = eier;
        tippbar(s, ".m", (i) => {
          runde++;
          $$(s, ".m").forEach((g, j) => setze(g.firstElementChild, j === i ? { class: "la dick", fill: "transparent" } : { class: "", fill: "transparent" }));
          setze($(s, "#v"), { d: `M${X(i)} 76V104M${K(0)} 128V104H${K(5)}V128${[1, 2, 3, 4].map((k) => `M${K(k)} 104V128`).join("")}` });
          $(s, "#k").innerHTML = kinder[E[i]].map((d, k) => falter(K(k), 178 + (k % 2 ? 16 : -12), 0.62, d, runde * 7 + k + 9)).join("");
          z.innerHTML = E[i] ? "Eine zufällige Änderung im Erbgut macht ihn dunkel, und <b>viele Nachkommen</b> auch." : "Hell wie die meisten, und <b>die Nachkommen auch</b>. Nur die Sprenkel sind bei jedem anders.";
        });
      },
    },
    {
      h: "Wer auffällt, wird gefressen",
      t: ["Tagsüber sitzen die Falter still auf Bäumen. Auf heller, mit Flechten bewachsener Rinde sieht man die hellen kaum, die dunklen sofort.",
        "Im 19. Jahrhundert hat der Ruß der Fabriken in England viele Bäume schwarz gefärbt. Plötzlich war es umgekehrt. Probier beide Bäume aus."],
      g(el) {
        let b = 0, weg = new Set(), ziel = [314, 26], x = 314, y = 26, dann = null, links = true;
        const w = wuerfel(17), dunkel = (i) => [0, 1, 1, 0, 1, 0, 0, 1, 0, 1][i], p = Array.from({ length: 10 }, (_, i) => [62 + (i % 3) * 84 + (w() - 0.5) * 20 + (i > 8 ? 84 : 0), 32 + Math.floor(i / 3) * 50 + (w() - 0.5) * 10]);
        p[9] = [58 + 168, 184]; p[2] = [222, 38];
        const s = bild(el, 340, 212, "Falter auf einem Baumstamm, du bist der Vogel", `<g class="zu"></g><rect x="14" y="-4" width="262" height="220" id="r"/><g id="f"></g><path id="rr" class="lt dick" d="M14 -4V216M276 -4V216"/><g id="m">${p.map(() => `<g class="n"></g>`).join("")}</g><g id="v"></g>`);
        const z = zeile(el);
        const zaehl = (d) => [...weg].filter((i) => dunkel(i) === d).length, wort = (n, d) => `${n} ${d ? "dunkle" : "helle"}${n === 1 ? "r" : ""}`;
        const male = () => { setze($(s, "#r"), { fill: rinde(b ? 1 : 0) }); $(s, "#f").innerHTML = maserung(14, 0, 262, 212, 90, 3, b ? "#8d8a99" : "#5d584b", 0.55); $$(s, ".n").forEach((g, i) => { g.innerHTML = `<rect x="${p[i][0] - 34}" y="${p[i][1] - 24}" width="68" height="40" fill="transparent"/>${falter(p[i][0], p[i][1], 0.78, dunkel(i), i + 3, dunkel(i) === b)}`; setze(g, { opacity: weg.has(i) ? 0 : 1, "pointer-events": weg.has(i) ? "none" : "auto" }); }); };
        const text = () => { z.innerHTML = weg.size > 3 ? `Satt. Übrig sind <b>${wort(5 - zaehl(0), 0)} und ${wort(5 - zaehl(1), 1)}</b>. Nur sie bekommen Nachkommen.` : weg.size ? `Erwischt: ${wort(zaehl(0), 0)}, ${wort(zaehl(1), 1)}. Noch ${4 - weg.size}.` : "Du bist der Vogel. Schnapp dir schnell <b>vier Falter</b>."; };
        const mal = (t) => {
          const dx = ziel[0] - x, dy = ziel[1] - y, k = ruhig() ? 1 : 0.16; x += dx * k; y += dy * k; links = !dann && Math.abs(dx) < 4 ? true : Math.abs(dx) > 4 ? dx < 0 : links;
          if (dann && Math.hypot(ziel[0] - x, ziel[1] - y) < 6) { const d = dann; dann = null; d(); }
          const fl = ruhig() ? 0.6 : Math.sin(t * (dann ? 26 : 5)) * (dann ? 1 : 0.35) + 0.3;
          $(s, "#v").innerHTML = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${links ? 1 : -1} 1)"><path class="fa rand" d="M22 -4L40 -12L38 4L20 6Z"/><ellipse cx="8" cy="0" rx="18" ry="11" class="fa rand"/><circle cx="-10" cy="-6" r="9" class="fa rand"/><path class="fc rand" d="M-18 -9L-30 -3L-17 -2Z"/><circle cx="-12" cy="-8" r="2" class="fl"/><path class="fb rand" d="M2 -3C8 ${(-26 * fl).toFixed(1)} 22 ${(-28 * fl).toFixed(1)} 28 ${(-20 * fl).toFixed(1)}C24 -4 14 4 2 -3Z"/></g>`;
        };
        const neu = () => { weg = new Set(); dann = null; ziel = [314, 26]; male(); text(); };
        tippbar(s, ".n", (i) => { if (dann || weg.has(i) || weg.size > 3) return; ziel = [p[i][0] + 16, p[i][1] - 6]; dann = () => { weg.add(i); male(); text(); if (weg.size > 3) ziel = [314, 26]; }; if (ruhig()) { mal(0); mal(0); } });
        lauf(el, mal);
        wahl(el, ["Saubere Luft", "Voller Ruß"], (i) => { b = i; neu(); });
        knopf(el, "Noch einmal", neu);
      },
    },
    {
      h: "Kleiner Vorteil, viel Zeit",
      t: ["Ein Vorteil muss gar nicht groß sein. Überleben von den dunklen Faltern in jeder Generation nur ein paar mehr, wächst ihr Anteil langsam, dann immer schneller.",
        "Das nennt man natürliche Auslese. Charles Darwin hat sie als Erster ausführlich beschrieben. Stell ein, wie groß der Vorteil ist, und schau, was passiert."],
      g(el) {
        let v = 20, g0 = 30; const x = (n) => 34 + n * 5.7, y = (p) => 142 - p * 122, folge = () => { let p = 0.02; const o = [p]; for (let i = 0; i < 50; i++) { p = (p * (1 + v / 100)) / (p * (1 + v / 100) + 1 - p); o.push(p); } return o; };
        const s = bild(el, 340, 232, "Anteil der dunklen Falter über 50 Generationen, darunter zehn Falter", `<path class="ld" d="M34 20V142H326M34 81H326"/>${T(30, 25, "100", "klein ende")}${T(30, 146, "0", "klein ende")}${T(326, 162, "50 Generationen", "klein ende")}${T(42, 30, "% dunkle", "klein")}<path id="l" class="la fett"/><circle id="p" r="8" class="fb rand voll"/><rect y="176" width="340" height="52" rx="8" fill="${rinde(0.45)}"/><g id="t"></g>`);
        const z = zeile(el);
        const mal = () => { const f = folge(), d = Math.round(f[g0] * 10); setze($(s, "#l"), { d: `M${f.map((p, i) => `${x(i)} ${y(p).toFixed(1)}`).join("L")}` }); setze($(s, "#p"), { cx: x(g0), cy: y(f[g0]) }); $(s, "#t").innerHTML = Array.from({ length: 10 }, (_, i) => falter(20 + i * 33.4, 205, 0.38, i < d, i + 2)).join(""); z.innerHTML = `Nach ${g0} Generationen sind <b>${Math.round(f[g0] * 100)} %</b> der Falter dunkel.`; };
        regler(el, { name: "Vorteil beim Überleben", min: 0, max: 50, schritt: 5, wert: 20, text: (w) => `${w} %` }, (w) => { v = w; mal(); });
        regler(el, { name: "Generation", min: 0, max: 50, wert: 30, text: (w) => w }, (w) => { g0 = w; mal(); });
        zeile(el, "Vereinfachtes Rechenmodell, Start bei 2 % dunklen Faltern.");
      },
    },
    {
      h: "Kein Plan und kein Ziel",
      t: ["Evolution will nichts und plant nichts. Sie sortiert nur aus, was gerade schlechter passt. Ändert sich die Umgebung, dreht sich auch die Richtung.",
        "Genau das ist beim Birkenspanner passiert: Mit saubererer Luft wurden die Rinden wieder heller, und die hellen Falter kamen zurück."],
      g(el) {
        const zeit = [["1811", "In Großbritannien wird erstmals eine dunkle Form beschrieben. Fast alle Falter sind hell.", 0, 1, 0], ["1848", "Bei Manchester wird ein fast schwarzer Falter gefangen, mitten im Industriegebiet.", 0.45, 1, 1], ["um 1900", "In verschmutzten Gegenden sind dunkle Falter häufiger als helle.", 1, 9, 3], ["1950er", "Bernard Kettlewell prüft es im Wald nach: Im rußigen Wald überleben mehr dunkle.", 0.9, 7, 2], ["heute", "Die Luft ist sauberer, die hellen Falter sind wieder in der Überzahl.", 0.12, 1, 0]];
        const folge = [3, 6, 1, 8, 4, 0, 9, 5, 2, 7];
        const s = bild(el, 340, 214, "Fabriken, ein Baumstamm und zehn Falter im Lauf der Zeit", `<g class="zu"></g><rect width="340" height="214" rx="8" class="fd"/><g id="q"></g><path class="fb rand" d="M-4 184Q90 168 200 186V218H-4Z"/><g id="h"></g><rect id="r" x="204" y="-4" width="140" height="222" class="rand"/><g id="f"></g><g id="m"></g><text id="j" x="14" y="30" class="gross"></text>`);
        const z = zeile(el), schlot = [[36, 74], [84, 92], [130, 80]];
        const haus = `<path class="fp rand" d="M60 176V150H112V176Z"/><path class="fa rand" d="M52 152L86 128L120 152Z"/><rect x="80" y="158" width="12" height="18" class="fl"/>`;
        regler(el, { name: "Jahr", min: 0, max: 4, wert: 0, text: (i) => zeit[i][0] }, (i) => {
          const [j, text, russ, d, rauch] = zeit[i], stehen = i === 0 ? 0 : i === 1 ? 1 : 3;
          setze($(s, "#r"), { fill: rinde(russ) }); $(s, "#j").textContent = j;
          $(s, "#f").innerHTML = maserung(204, 0, 136, 212, 48, 13, russ > 0.5 ? "#8d8a99" : "#6f6959", 0.4);
          $(s, "#h").innerHTML = stehen ? schlot.slice(0, stehen).map(([x, y]) => `<path class="fp rand" d="M${x - 7} ${y}H${x + 7}L${x + 10} 150H${x - 10}Z"/><path class="lt dick" d="M${x - 7} ${y + 8}H${x + 7}"/>`).join("") + `<path class="fa rand" d="M16 180V146L${stehen > 1 ? "44 128V146L72 128V146L100 128V146L128 128V146H156V182" : "44 128V146L72 128V146H76V178"}Z"/>${[30, 58, 86, 114, 138].slice(0, stehen > 1 ? 5 : 2).map((x) => `<rect x="${x - 5}" y="156" width="10" height="12" class="fp rand"/>`).join("")}` : haus;
          $(s, "#q").innerHTML = schlot.slice(0, rauch).map(([x, y]) => `<g fill="#77737f"><circle cx="${x + 2}" cy="${y - 10}" r="9"/><circle cx="${x + 13}" cy="${y - 20}" r="12"/><circle cx="${x + 30}" cy="${y - 27}" r="14"/><circle cx="${x + 50}" cy="${y - 28}" r="12"/></g>`).join("");
          $(s, "#m").innerHTML = folge.map((k, n) => falter(241 + (k % 2) * 62, 28 + Math.floor(k / 2) * 40, 0.52, n < d, k + 4)).join("");
          z.innerHTML = `<b>${j}:</b> ${text}`;
        });
        zeile(el, "Schematisch, die Zahl der Falter ist nur ungefähr.");
      },
    },
  ],
  paare: [["Änderung im Erbgut", "entsteht zufällig und macht Falter dunkel"], ["Vererbung", "gibt die Farbe an die Nachkommen weiter"], ["Natürliche Auslese", "wer besser passt, bekommt mehr Nachkommen"], ["Ruß auf der Rinde", "macht plötzlich die hellen Falter auffällig"]],
  merk: "Lebewesen unterscheiden sich zufällig. Wer besser zur Umgebung passt, bekommt mehr Nachkommen und gibt seine Eigenschaften weiter. Über viele Generationen verändert das eine ganze Art.",
  frage: { f: "Warum wurden die Falter in den Industriegebieten dunkler?", a: ["Der Ruß hat sich auf ihren Flügeln abgesetzt", "Sie haben ihre Farbe bewusst angepasst", "Dunkle wurden dort seltener gefressen"], r: 2, w: "Kein einzelner Falter hat seine Farbe geändert. Es hat sich nur verschoben, wer überlebt und Nachkommen hat." },
  quellen: [["Oxford University Museum: Peppered Moth", "https://learningzone.oumnh.ox.ac.uk/node/2955601"], ["Arizona State University: Natural Selection", "https://askabiologist.asu.edu/games-sims/peppered-moths-game/natural-selection.html"], ["Butterfly Conservation: Peppered Moth", "https://www.butterfly-conservation.org/16462/Peppered-Mothandnaturalselection.html"]],
};
