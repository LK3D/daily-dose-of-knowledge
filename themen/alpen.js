import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, kurve, pfeil, ruhig, zahl, grenze, T } from "../grafik.js";

export const karte = {
  id: "alpen", kat: "weltall", titel: "Wie sind die Alpen entstanden?", kurz: "Alpen",
  deckel: `<path class="fd rand" d="M112 176L152 72L196 176Z"/><path class="fb rand" d="M8 176L92 22L176 176Z"/><path class="fc rand" d="M34 176Q66 116 80 86Q92 62 104 86Q118 116 150 176Z"/><path class="fa rand" d="M60 176Q76 144 84 126Q92 110 100 126Q108 144 124 176Z"/><path class="fp rand" d="M92 22L116 66L103 60L93 72L82 60L68 66Z"/>`,
};

// weiche Bewegung auf einen Zielwert zu, malt sofort, wenn das Gerät keine Bewegung will
const sanft = (el, start, tempo, mal) => {
  let ist = start, ziel = start, vor = 0;
  mal(ist);
  lauf(el, (t) => { const d = Math.min(0.1, t - vor); vor = t; if (Math.abs(ziel - ist) > 0.001) { ist += Math.sign(ziel - ist) * Math.min(Math.abs(ziel - ist), tempo * d); mal(ist); } });
  return (z) => { ziel = z; if (ruhig()) mal((ist = z)); };
};

export default {
  einstieg: "Die Zugspitze war einmal ein Riff in einem warmen Meer. Damit aus Meeresboden ein Gebirge wird, musste ein Stück Afrika gegen Europa fahren. Ganz fertig ist dieser Zusammenstoß bis heute nicht.",
  schaetz: { f: "Wie viele Kilometer weit wurden Gesteinspakete dabei auf den Rand Europas geschoben?", min: 0, max: 400, schritt: 10, r: 150, e: "Kilometer", w: "Rund 150 Kilometer. Die Alpen sind also nicht einfach aufgewölbt, sondern ein Stapel aus verschobenem Gestein." },
  schritte: [
    {
      h: "Wo heute Gipfel sind, war Meer",
      t: ["Vor rund 240 Millionen Jahren breitete sich hier die Tethys aus, ein warmes, seichtes Meer. Korallen, Schwämme und Muscheln bauten Riffe aus Kalk, eine Schicht über der anderen.",
        "Der Untergrund sank dabei langsam ab, und die Riffe wuchsen nach oben weiter. So stapelte sich der Kalk an manchen Stellen über drei Kilometer hoch. Dachstein und Wettersteingebirge bestehen daraus."],
      g(el) {
        const muschel = (x, y, k = 1) => `<path class="fc rand" d="M${x} ${y}L${x - 9 * k} ${y - 7 * k}A9 8 0 0 1 ${x + 9 * k} ${y - 7 * k}Z"/>`, koralle = (x, y, f, k = 1) => `<path class="l${f} fett" d="M${x} ${y}V${y - 22 * k}M${x} ${y - 8 * k}L${x - 9 * k} ${y - 20 * k}M${x} ${y - 6 * k}L${x + 9 * k} ${y - 17 * k}"/>`;
        const fisch = (f, r) => `<g class="fi"><path class="${f} rand" d="M${11 * r} 0Q0 -9 ${-9 * r} 0L${-16 * r} -6V6L${-9 * r} 0Q0 9 ${11 * r} 0Z"/><circle cx="${5 * r}" cy="-1.5" r="1.5" class="fl"/></g>`;
        const s = bild(el, 340, 218, "Ein Korallenriff wächst, der Meeresboden sinkt", `<g class="zu"></g><rect y="26" width="340" height="192" class="fb zart"/><path class="lb dick" d="${kurve((x) => 26 + 2.5 * Math.sin(x / 11), 0, 340)}"/><rect id="u" x="-4" width="348" height="230" class="fnacht rand"/><g id="k"></g><g id="r">${koralle(72, 66, "a", 1)}${koralle(184, 66, "a", 0.8)}${koralle(130, 66, "c", 0.9)}<path class="fa rand" d="M148 66Q144 46 155 44Q166 46 162 66Z"/>${muschel(100, 66)}${muschel(210, 66, 0.8)}</g>${fisch("fc", 1)}${fisch("fa", -1)}<path id="m" class="lt"/><text id="t" x="273" class="fett"></text>`);
        const z = zeile(el);
        lauf(el, (t) => $$(s, ".fi").forEach((f, i) => setze(f, { transform: i ? `translate(${360 - ((t * 15 + 250) % 390)} ${42 + 3 * Math.sin(t)})` : `translate(${-20 + ((t * 20 + 60) % 390)} ${50 + 4 * Math.sin(t * 1.3)})` })));
        regler(el, { name: "Zeit", min: 0, max: 40, wert: 12, text: (w) => `vor ${240 - w} Mio. Jahren` }, (w) => {
          const oben = 66, dick = 4 + w * 3, boden = oben + dick, n = Math.ceil(dick / 16); let o = "";
          for (let i = 0; i < n; i++) { const y = Math.max(oben, boden - (i + 1) * 16), h = boden - i * 16 - y, x = 38 + (i % 3) * 5; o += `<rect x="${x}" y="${y}" width="${202 - (i % 3) * 8}" height="${h}" rx="4" class="${i % 2 ? "fp" : "fd"} rand"/>`; if (h > 15 && i % 2) o += muschel(x + 34 + ((i * 41) % 60), y + 13, 0.7) + `<path class="la dick" d="M${x + 140} ${y + 13}V${y + 4}M${x + 140} ${y + 9}l5 -5M${x + 140} ${y + 10}l-5 -5"/>`; }
          $(s, "#k").innerHTML = o; setze($(s, "#u"), { y: boden });
          setze($(s, "#m"), { d: `M256 ${oben}H266M261 ${oben}V${boden}M256 ${boden}H266`, opacity: w > 5 ? 1 : 0 }); setze($(s, "#t"), { y: oben + dick / 2 + 6, opacity: w > 5 ? 1 : 0 });
          $(s, "#t").textContent = `${zahl((w * 3) / 40, 1)} km`;
          z.innerHTML = w < 6 ? "Ein seichtes Meer, die ersten Riffe." : w < 32 ? "Der Boden sinkt, das Riff <b>wächst nach</b>." : "Aus den Riffen ist ein <b>dickes Kalkpaket</b> geworden.";
        });
        zeile(el, "Vereinfachtes Beispiel mit gleichmäßigem Wachstum.");
      },
    },
    {
      h: "Dann kam ein Stück Afrika",
      t: ["In der Kreidezeit drehte sich die Bewegung um, Afrika steuerte auf Europa zu. Voraus fuhr die Adriatische Platte, ein abgelöstes Stück von Afrika. Vor rund 80 Millionen Jahren begann der Meeresboden dazwischen, unter sie abzutauchen.",
        "Vor etwa 50 Millionen Jahren war das Meer verschwunden, und die Kontinente stießen zusammen. In den nächsten 20 Millionen Jahren wurde daraus ein Hochgebirge. Für die Erde ist das noch ziemlich jung."],
      g(el) {
        const s = bild(el, 340, 196, "Zwei Platten stoßen zusammen, das Meer verschwindet", `<g class="zu"></g><rect y="110" width="340" height="86" class="fa zart"/><g id="g"></g>${T(8, 18, "Norden", "klein")}${T(332, 18, "Süden", "klein ende")}`);
        const z = zeile(el);
        const zu = sanft(el, 0, 0.5, (p) => {
          const W = 138 * Math.max(0, 1 - p / 0.66), m = Math.max(0, (p - 0.66) / 0.34), x = 98 + W - m * 18;
          const berg = [[78, 26], [106, 46], [138, 58], [170, 34]].map(([a, h], i) => `<path class="${i % 2 ? "fc" : "fd"} rand" d="M${a - 30} 80L${a - 4} ${79 - h * m}L${a + 34} 80Z"/>${m > 0.7 ? `<path class="fp rand" d="M${a - 4} ${79 - h * m}l-7.5 10l6 -2l5 4l8 -3Z"/>` : ""}`).join("");
          $(s, "#g").innerHTML = `${W > 6 ? `<rect x="80" y="82" width="${x - 40}" height="42" class="fb"/>` : ""}<path class="lt sehrfett" d="M100 128H${x + 6}Q${x + 44} 128 ${x + 70} 164L${x + 100} 214"/>
            <path class="fd rand" d="M-10 76H96Q114 82 126 118L116 150H-10Z"/>${m ? `<path class="fd rand" d="M50 148Q110 ${148 + 44 * m} 176 148Z"/>` : ""}<path class="fc rand" d="M${x + 26} 76Q${x + 8} 84 ${x} 112L${x + 34} 150H350V76Z"/>${m ? berg : ""}
            ${T(m > 0.05 ? 34 : 46, 118, "Europa", "mitte")}${T(188 + x * 0.42, 118, "Adria", "mitte aufc")}${W > 60 ? T(114 + (x - 112) / 2 + 2, 106, "Meer", "mitte aufb") : ""}${pfeil(322, 54, 262, 54, "la fett", 12)}`;
        });
        wahl(el, ["80 Mio.", "50 Mio.", "30 Mio."], (i) => { zu([0, 0.66, 1][i]); z.innerHTML = `<b>Vor ${[80, 50, 30][i]} Millionen Jahren:</b> ${["Noch liegt ein Meer dazwischen, sein Boden taucht ab.", "Das Meer ist weg, die Ränder stoßen zusammen.", "Gestein stapelt sich, ein Hochgebirge wächst."][i]}`; });
        zeile(el, "Stark vereinfachter Schnitt durch die Erdkruste.");
      },
    },
    {
      h: "Gestein wirft Falten wie ein Tischtuch",
      t: ["Schieb ein Tischtuch zusammen, und es wirft Falten. Das passierte auch mit den Gesteinsschichten, nur unvorstellbar langsam und tief in der Erde, wo es heiß ist und großer Druck herrscht.",
        "Wurde es zu eng, schoben sich ganze Pakete übereinander, wie Karten in einem Stapel. Geologen nennen sie Decken. Einige davon reisten rund 150 Kilometer weit, bevor sie liegen blieben."],
      g(el) {
        const F = ["fd", "fc", "fb", "fa"], y0 = 172, teil = (a, b) => Array.from({ length: 61 }, (_, i) => a + ((b - a) * i) / 60);
        const s = bild(el, 340, 196, "Flache Schichten werden gefaltet und übereinandergeschoben", `<g class="zu"></g><rect y="${y0}" width="340" height="24" class="fnacht"/><g id="a"></g><g id="b"><g id="c"></g><path id="d" class="lt fett"/></g><g id="p"><rect x="0" y="40" width="340" height="132" class="fl"/>${pfeil(56, 106, 16, 106, "lp fett", 13)}</g>`);
        const z = zeile(el);
        regler(el, { name: "Schieben", min: 0, max: 100, wert: 0, text: (w) => `${w} %` }, (w) => {
          const q = Math.min(1, w / 55), r = Math.max(0, (w - 55) / 45), L = 272 - 80 * q, dick = 11 + 2.5 * q, A = 27 * Math.sin((q * Math.PI) / 2), hoch = 78 * grenze(r * 1.7, 0, 1) ** 0.8;
          const punkt = (u, j) => { const b = j ? A * Math.min(1, 6 * u, 6 * (1 - u)) * (0.5 - 0.5 * Math.cos(2 * Math.PI * 4 * u)) * (0.6 + 0.1 * j) : 0; return `${(6 + L * u - b * 0.35 * q).toFixed(1)} ${(y0 - j * dick - b).toFixed(1)}`; };
          const paket = (a, b) => { const U = teil(a, b), R = [...U].reverse(); return F.map((f, j) => `<path class="${f} rand" d="M${U.map((u) => punkt(u, j)).join("L")}L${R.map((u) => punkt(u, j + 1)).join("L")}Z"/>`).join(""); };
          $(s, "#a").innerHTML = w > 55 ? paket(0, 0.5) : paket(0, 1); $(s, "#c").innerHTML = w > 55 ? paket(0.5, 1) : "";
          setze($(s, "#b"), { transform: `translate(${-L * 0.47 * r} ${-hoch}) rotate(${5 * Math.sin(r * Math.PI)} ${6 + L * 0.75} ${y0})` });
          setze($(s, "#d"), { d: `M${6 + L * 0.5} ${y0}H${6 + L}`, opacity: r ? 1 : 0 });
          setze($(s, "#p"), { transform: `translate(${8 + L - L * 0.47 * r} 0)` });
          z.innerHTML = w < 8 ? "Flache Schichten, so wie sie sich <b>abgelagert</b> haben." : r ? "Ein ganzes Paket schiebt sich über das andere: <b>eine Decke</b>." : "Es wird eng, die Schichten <b>werfen Falten</b>.";
        });
        zeile(el, "Vereinfachtes Modell.");
      },
    },
    {
      h: "Sie heben sich noch immer",
      t: ["In der Eiszeit lag dickes Eis auf den Alpen und drückte sie in die Tiefe. Das meiste davon ist geschmolzen, und der Untergrund federt bis heute nach, wie eine Matratze nach dem Aufstehen.",
        "Das trägt dazu bei, dass sich die Alpen heben, je nach Ort und Messung um wenige Zehntel bis rund zwei Millimeter im Jahr. Wie viel davon vom Eis kommt, ist umstritten. Auch die Adriatische Platte schiebt noch. Wind und Wasser tragen gleichzeitig Gestein ab."],
      g(el) {
        const g = [[62, 60], [116, 38], [172, 26], [232, 44], [284, 62]], tal = [[88, 88], [145, 80], [203, 78], [259, 86]], da = [1, 1, 1, 1];
        const s = bild(el, 340, 214, "Berge mit Eis auf Federn, das Eis lässt sich antippen", `<g id="f"></g><path class="lt fett" d="M20 206H320"/><g id="b"><path class="fd rand" d="M30 132V104L${g.map((p, i) => p.join(" ") + (tal[i] ? `L${tal[i].join(" ")}` : "")).join("L")}L312 104V132Z"/>
          ${tal.map(([x, y], i) => { const [a, b] = g[i], [c, d] = g[i + 1]; return `<g class="eis"><rect x="${a + 3}" y="${Math.min(b, d) - 12}" width="${c - a - 6}" height="${y - Math.min(b, d) + 18}" fill="transparent"/><path class="fb rand" d="M${a} ${b}Q${(a + c) / 2} ${Math.min(b, d) - 16} ${c} ${d}L${x} ${y}Z"/></g>`; }).join("")}</g><g id="h"></g>`);
        const z = zeile(el);
        const zu = sanft(el, 32, 22, (v) => {
          setze($(s, "#b"), { transform: `translate(0 ${v})` });
          $(s, "#f").innerHTML = [0, 1, 2, 3, 4, 5].map((i) => { const x = 52 + i * 48, o = 132 + v, h = (204 - o) / 8; return `<path class="la fett" d="M${x} ${o}${Array.from({ length: 7 }, (_, k) => `L${x + (k % 2 ? -11 : 11)} ${o + h * (k + 1)}`).join("")}L${x} 204"/>`; }).join("");
          $(s, "#h").innerHTML = v < 24 ? pfeil(16, 134, 16, 104 + v, "lt fett", 9) : "";
        });
        const mal = () => { const n = da.reduce((a, b) => a + b); zu(n * 8); $$(s, ".eis path").forEach((p, i) => setze(p, { class: da[i] ? "fb rand" : "leer" })); z.innerHTML = n === 4 ? "Viel Eis, das Gebirge ist <b>tief eingedrückt</b>. Tipp das Eis weg." : n ? "Weniger Gewicht, der Untergrund <b>hebt sich</b>." : "Ohne Eis geht es weiter hinauf, um höchstens rund <b>2 Meter</b> in 1.000 Jahren."; };
        tippbar(s, ".eis", (i) => { da[i] = 1 - da[i]; mal(); }); mal();
        zeile(el, "Schematisch. Die Federn stehen für das zähe Gestein tief unter den Bergen.");
      },
    },
  ],
  paare: [["Tethys", "warmes Meer, in dem der Kalk entstand"], ["Adriatische Platte", "Stück von Afrika, das gegen Europa schob"], ["Decken", "übereinandergeschobene Gesteinspakete"], ["Eiszeit", "Das Gewicht ihres Eises wirkt bis heute nach"]],
  merk: "Die Alpen sind zusammengeschobener Meeresboden und die Ränder zweier Kontinente. Gestein wurde gefaltet und gestapelt, und bis heute hebt sich das Gebirge ein wenig.",
  frage: { f: "Warum stecken in Alpengipfeln versteinerte Muscheln?", a: ["Der Meeresspiegel reichte früher bis zu den Gipfeln", "Das Gestein war früher selbst Meeresboden", "Gletscher haben sie vom Meer heraufgetragen"], r: 1, w: "Der Kalk entstand in einem seichten Meer. Erst der Zusammenstoß der Platten hat ihn so weit hinaufgehoben." },
  quellen: [["Deutscher Alpenverein: Geologie und Böden", "https://www.alpenverein.de/artikel/geologie-und-boeden_330bfc3a-17a1-42a6-9643-85a4c16ee9b4"], ["wissenschaft.de: Die alpine Zeitreise", "https://wissenschaft.de/artikel/die-alpine-zeitreise"], ["wissenschaft.de: Alpen bewegen sich anders als gedacht", "https://wissenschaft.de/artikel/alpen-bewegen-sich-anders-als-gedacht"], ["Schuster und Stüwe: Die Geologie der Alpen im Zeitraffer (PDF)", "https://opac.geologie.ac.at/ais312/dokumente/MittNatVerSt_140_0005-0022.pdf"], ["Hebung in 1.000 Jahren: eigene Rechnung", ""]],
};
