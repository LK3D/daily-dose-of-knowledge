import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, wuerfel, ruhig, grenze, T } from "../grafik.js";

export const karte = {
  id: "lawine", kat: "weltall", titel: "Wie entsteht eine Lawine?", kurz: "Lawinen",
  deckel: `<rect x="16" y="16" width="168" height="168" rx="16" class="fb rand"/><path class="fnacht rand" d="M16 52L184 164V168Q184 184 168 184H32Q16 184 16 168Z"/><path class="fp rand" d="M16 26L70 62L62 82L16 52Z"/><path class="fp rand" d="M88 70L112 86L104 109L80 93ZM124 90L146 101L139 126L117 116Z"/><path class="la sehrfett" d="M72 57L60 88"/><path class="fp rand" d="M116 176a17 17 0 0 1 4 -33a20 20 0 0 1 34 -14a18 18 0 0 1 24 21a14 14 0 0 1 -4 26Z"/>`,
};

export default {
  einstieg: "Ein einziger Skifahrer kann einen ganzen Hang ins Rutschen bringen. Das Entscheidende liegt aber nicht an der Oberfläche, sondern versteckt darunter, in einer dünnen Schicht aus lockeren Kristallen.",
  schaetz: { f: "Wie viele Tonnen Schnee bewegt eine typische Lawine, die ein Skifahrer auslöst?", min: 0, max: 3000, schritt: 50, r: 1000, e: "Tonnen", w: "Rund 1.000 Tonnen. So viel wiegt ein Schneebrett, das 50 Meter breit, 200 Meter lang und einen halben Meter dick ist." },
  schritte: [
    {
      h: "Die Schneedecke ist eine Torte",
      t: ["Jeder Schneefall legt eine neue Schicht auf die alte, und der Wind trägt noch mehr Schnee in Mulden zusammen. Mit der Zeit verändern sich die Schichten: Manche werden fest, andere bestehen aus großen, lockeren Kristallen.",
        "Heikel ist die Mischung: oben eine Schicht, die gut zusammenhält, darunter eine, die fast keinen Halt gibt. So eine Schwachschicht kann aus Reif bestehen, der zugeschneit wurde. Von außen siehst du sie nicht."],
      g(el) {
        const d = [["Neuschnee", 14, 38, "fp", "Frische, lockere Sterne vom letzten Schneefall."], ["Triebschnee", 52, 46, "fd", "Vom Wind verfrachtet. Kleine Körner, gut verbunden: Das wird <b>das Brett</b>."], ["Reif", 98, 22, "fp", "Große Kristalle, kaum verbunden: Das ist <b>die Schwachschicht</b>."], ["Altschnee", 120, 50, "fd", "Älterer Schnee, der sich gesetzt hat."]];
        const lx = 256, ly = 98, r = wuerfel(17);
        const stern = (x, y, g) => `<path class="lt dick" d="${[0, 1, 2].map((k) => { const w = (k * Math.PI) / 3 + x, c = Math.cos(w) * g, n = Math.sin(w) * g; return `M${(x - c).toFixed(1)} ${(y - n).toFixed(1)}L${(x + c).toFixed(1)} ${(y + n).toFixed(1)}`; }).join("")}"/><circle cx="${x}" cy="${y}" r="3" class="fb voll"/>`;
        const korn = (g, a) => { const p = []; for (let y = -84; y < 90; y += g * 1.65) for (let x = -84 + ((y / (g * 1.65)) & 1 ? g : 0); x < 90; x += g * 1.95) p.push([lx + x + (r() - 0.5) * a, ly + y + (r() - 0.5) * a]); return p.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${g}" class="fb rand"/>`).join(""); };
        const inhalt = [[[-44, -34], [2, -50], [44, -26], [-20, 0], [26, 8], [-50, 30], [-6, 42], [44, 46]].map(([x, y], i) => stern(lx + x, ly + y, 15 + (i % 3) * 3)).join(""), `<g class="duenn">${korn(8.5, 1)}</g>`,
          [[-52, 24, -14], [-20, -4, 8], [12, 30, -6], [44, 0, 16], [-34, 70, 10], [30, 76, -12], [-54, -34, 12], [22, -46, -10]].map(([x, y, w]) => `<g transform="translate(${lx + x} ${ly + y}) rotate(${w})"><path class="fb rand" d="M0 0L-13 -22L-8 -44H8L13 -22Z"/><path class="lt" d="M0 -3V-40M-10 -24H10M-8 -34H8"/></g>`).join(""), korn(15, 5)];
        const s = bild(el, 340, 200, "Schnitt durch die Schneedecke mit vier Schichten", `<defs><clipPath id="lawine-lupe"><circle cx="${lx}" cy="${ly}" r="70"/></clipPath></defs>
          ${d.map(([n, y, h, f]) => `<g class="s"><rect x="10" y="${y}" width="146" height="${h}" class="${f} rand"/>${n === "Reif" ? `<path class="lb dick" d="${Array.from({ length: 10 }, (_, i) => `M${54 + i * 10.6} 117L${52 + i * 10.6 + (i % 3) * 2} 102`).join("")}"/>` : ""}${T(22, y + h / 2 + 5, n, "")}</g>`).join("")}<rect x="10" y="170" width="146" height="22" class="fl"/>${T(22, 186, "Boden", "klein aufl")}
          <path id="v" class="lt"/><circle cx="${lx}" cy="${ly}" r="70" class="fgp"/><g id="i" clip-path="url(#lawine-lupe)"></g><circle cx="${lx}" cy="${ly}" r="70" class="lt fett"/><rect id="w" x="10" width="146" class="la fett"/>`);
        const z = zeile(el), nimm = (i) => { const [n, y, h, , was] = d[i]; $(s, "#i").innerHTML = inhalt[i]; setze($(s, "#w"), { y, height: h }); setze($(s, "#v"), { d: `M156 ${y}L${lx - 26} ${ly - 65}M156 ${y + h}L${lx - 26} ${ly + 65}` }); z.innerHTML = `<b>${n}:</b> ${was}`; };
        tippbar(s, ".s", nimm); nimm(1);
        zeile(el, "Tipp auf die Schichten. Vereinfachtes Beispiel.");
      },
    },
    {
      h: "Ein kleiner Bruch, und ab 30 Grad rutscht es",
      t: ["Ein Skifahrer drückt die Schwachschicht an einer Stelle ein. Oft genügt dafür weniger als ein Quadratmeter, dann läuft der Bruch mit mehreren zehn Metern pro Sekunde weiter. Manchmal hört man dabei ein dumpfes Wumm.",
        "Ist der Hang steiler als etwa 30 Grad, rutscht das Brett darüber ab. Typisch sind 50 Meter Breite und 200 Meter Länge. Stell den Hang ein und belaste die Schneedecke."],
      g(el) {
        let a = 38, los = -1, jetzt = 0, k;
        const n = 7, x0 = -92, b = 28;
        const s = bild(el, 340, 214, "Skifahrer auf einem Hang mit Schwachschicht", `<g class="zu"></g><g id="h"><rect x="-320" y="0" width="640" height="420" class="fl"/><rect x="-320" y="-18" width="640" height="18" class="fd rand"/><rect x="-320" y="-24" width="640" height="6" class="fb"/><path id="r" class="la sehrfett"/><g id="v"><rect x="-320" y="-50" width="${320 + x0}" height="26" class="fp rand"/><rect x="${x0 + n * b}" y="-50" width="240" height="26" class="fp rand"/></g><rect id="g" x="-320" y="-50" width="640" height="26" class="fp rand"/><g id="t">${Array.from({ length: n }, () => `<rect x="${-b / 2}" y="-13" width="${b - 1}" height="26" class="fp rand"/>`).join("")}</g>
          <g id="s"><path class="la fett" d="M-17 -2H17Q21 -2 22 -5"/><g id="m"><path class="lt fett" d="M0 -3L5 -14L-1 -26M-1 -24L10 -18"/><path class="lt" d="M10 -18L16 2"/><circle cx="1" cy="-33" r="6" class="fc rand voll"/></g></g></g>${T(262, 34, "Wumm!", "mittel fett mitte")}`);
        const wumm = s.lastElementChild, z = zeile(el);
        const mal = (t) => {
          const riss = grenze(t / 0.8, 0, 1), rutscht = a >= 30, q = rutscht ? Math.max(0, t - 0.9) : 0, weg = Math.min(150, 90 * q * q * Math.sin((a * Math.PI) / 180) * 1.6);
          setze($(s, "#h"), { transform: `translate(170 124) rotate(${a})` });
          setze($(s, "#r"), { d: `M${-98 * riss} -21H${98 * riss + 0.01}`, opacity: riss ? 1 : 0 });
          setze($(s, "#g"), { opacity: weg ? 0 : 1 }); setze($(s, "#t"), { opacity: weg ? 1 : 0 }); setze($(s, "#v"), { opacity: weg ? 1 : 0 });
          $$(s, "#t rect").forEach((r, i) => setze(r, { transform: `translate(${x0 + (i + 0.5) * b + weg * (0.75 + i * 0.13)} ${-37 - (weg / 150) * (i % 2) * 7}) rotate(${(weg / 150) * ((i % 3) - 1) * 16})` }));
          setze($(s, "#s"), { transform: `translate(${weg * 1.1} ${-50 - (weg / 150) * 5}) rotate(${(-weg / 150) * 24})` }); setze($(s, "#m"), { transform: `rotate(${-a * 0.75})` });
          setze(wumm, { opacity: riss >= 1 ? 1 : 0 });
          z.innerHTML = riss < 1 ? (los < 0 ? "Der Skifahrer steht auf dem Brett, darunter liegt die <b>Schwachschicht</b>." : "Der Bruch läuft durch die <b>Schwachschicht</b>.") : rutscht ? "Steil genug: Das <b>ganze Brett</b> rutscht ab." : "Die Schicht ist gebrochen, aber der Hang ist <b>zu flach</b> zum Rutschen.";
        };
        lauf(el, (t) => { jetzt = t; if (los >= 0 && t - los < 4) mal(t - los); });
        regler(el, { name: "Hangneigung", min: 15, max: 45, wert: a, text: (w) => `${w}°` }, (w) => { a = w; los = -1; mal(0); if (k) k.textContent = "Belasten"; });
        k = knopf(el, "Belasten", () => { los = jetzt; k.textContent = "Noch einmal"; mal(ruhig() ? 4 : 0); });
        zeile(el, "Vereinfachtes Modell für trockenen Schnee. In echt kann ein Bruch im Flachen auch den Steilhang darüber auslösen.");
      },
    },
    {
      h: "Schneebretter sind die gefährlichsten",
      t: ["Beim Schneebrett löst sich eine ganze Tafel auf einmal, oben bleibt eine lange Abrisskante zurück. Gut 95 Prozent der Lawinen mit Verletzten oder Toten sind Schneebretter. Meist haben die Opfer sie selbst ausgelöst.",
        "Eine Lockerschneelawine beginnt an einem Punkt. Ein bisschen Schnee rollt los, reißt den Schnee daneben mit und wird nach unten immer breiter. Trocken passiert das meist erst ab etwa 40 Grad."],
      g(el) {
        let art = 0, w = 0; const r = wuerfel(23), ball = Array.from({ length: 70 }, () => [r(), (r() - 0.5) * 1.7, 2.5 + r() * 4]), block = Array.from({ length: 18 }, () => [(r() - 0.5) * 8, (r() - 0.5) * 24, r()]);
        const baum = (x, y) => `<path class="fb rand" d="M${x} ${y - 26}L${x + 10} ${y}H${x - 10}Z"/><path class="lt dick" d="M${x} ${y}V${y + 6}"/>`;
        const s = bild(el, 340, 212, "Lawine auf einem Berghang von vorne gesehen", `<g class="zu"></g><path class="fd rand" d="M-10 220L52 74L92 40L150 14L196 8L244 34L288 86L350 220Z"/><path class="fl" d="M66 78L92 44L100 66L84 84ZM250 44L284 92L268 90L254 66Z"/><g id="g"></g>${baum(34, 190)}${baum(62, 200)}${baum(304, 196)}${baum(280, 202)}`);
        const z = zeile(el), mal = () => {
          const p = w / 100;
          if (!art) { const v = p * 104; $(s, "#g").innerHTML = `${p ? `<path class="fl zart" d="M108 52L236 52L${240 + p * 4} ${64 + v}H${104 - p * 4}Z"/>` : ""}${p < 0.02 ? `<rect x="108" y="52" width="129" height="55" class="fp rand"/>` : block.map(([x, d, o], i) => { const sp = i % 6, ze = Math.floor(i / 6); return `<rect x="${-10.6}" y="-9" width="21.2" height="18" class="fp rand" transform="translate(${118.5 + sp * 21.4 + x * p * 1.6} ${62 + ze * 18 + v * (0.86 + ze * 0.1 + o * 0.08)}) rotate(${d * p})"/>`; }).join("")}<path class="la fett" d="M107 52L124 49L142 53L160 50L181 53L199 49L219 52L237 50"/>`; }
          else { const l = 4 + p * 138, br = (y) => 3 + 46 * (y / 138) ** 0.85; $(s, "#g").innerHTML = `<path class="fl zart" d="M172 48L${172 - br(l)} ${48 + l}Q172 ${54 + l * 1.12} ${172 + br(l)} ${48 + l}Z"/><g class="duenn">${ball.slice(0, 5 + Math.round(p * 65)).map(([y, x, g]) => { const yy = 52 + l * Math.sqrt(y) * 0.95; return `<circle cx="${(172 + x * 1.05 * br(yy - 48)).toFixed(1)}" cy="${yy.toFixed(1)}" r="${g}" class="fp rand"/>`; }).join("")}</g><circle cx="172" cy="48" r="6" class="fa rand voll"/>`; }
          z.innerHTML = art ? (w < 10 ? "Alles beginnt an <b>einem Punkt</b>." : "Der Schnee reißt immer mehr mit, die Bahn wird <b>nach unten breiter</b>.") : w < 10 ? "Der Riss geht <b>quer über den Hang</b>." : "Die <b>ganze Tafel</b> rutscht auf einmal und zerbricht in Schollen.";
        };
        wahl(el, ["Schneebrett", "Lockerschnee"], (i) => { art = i; mal(); });
        regler(el, { name: "Ablauf", min: 0, max: 100, wert: 45, text: (x) => (x < 10 ? "Anriss" : x < 90 ? "unterwegs" : "im Tal") }, (x) => { w = x; mal(); });
        zeile(el, "Schematisch.");
      },
    },
    {
      h: "Fünf Stufen, und drei ist schon ernst",
      t: ["Die Warndienste in Europa verwenden dieselbe Skala, von 1 für gering bis 5 für sehr groß. Die Gefahr steigt nicht gleichmäßig, sondern von Stufe zu Stufe immer stärker. Stufe 3 klingt nach Mitte, heißt aber „erheblich“.",
        "Nach Schweizer Angaben stirbt rund die Hälfte der Lawinenopfer bei Stufe 3, weitere 30 Prozent bei Stufe 2. Jede Stufe gilt für eine ganze Region, nicht für den einzelnen Hang. Dieser Text ersetzt keinen Lagebericht: Lies vor jeder Tour den aktuellen."],
      g(el) {
        const d = [["gering", "Nur vereinzelt, vor allem an <b>extrem steilen</b> Stellen."], ["mäßig", "An manchen Steilhängen, meist erst bei <b>großer Belastung</b>, etwa durch eine Gruppe ohne Abstände."], ["erheblich", "An vielen Steilhängen kann schon ein <b>einzelner Skifahrer</b> genügen."], ["groß", "An sehr vielen Steilhängen löst wahrscheinlich schon <b>ein Einzelner</b> eine Lawine aus. Große gehen auch von selbst ab."], ["sehr groß", "Viele sehr große Lawinen von selbst, auch in <b>weniger steilem</b> Gelände und bis ins Tal."]];
        const o = [[158, 50], [66, 88], [236, 92], [108, 96], [186, 74], [284, 112], [38, 114], [132, 82], [210, 112], [262, 116], [84, 122], [160, 104], [312, 134], [20, 138]], zahlen = [1, 3, 6, 10, 14], g = [0.55, 0.75, 1, 1.35, 1.9];
        const haus = (x) => `<rect x="${x}" y="182" width="18" height="14" class="fc rand"/><path class="fl" d="M${x - 4} 183L${x + 9} 171L${x + 22} 183Z"/>`;
        const s = bild(el, 340, 204, "Bergpanorama, mit jeder Stufe gibt es mehr Lawinen", `<g class="zu"></g><path class="fd rand" d="M-10 210V146L64 70L104 104L156 32L204 88L236 74L350 158V210Z"/><path class="ld" d="M64 70L56 110L74 146M156 32L148 84L172 128M236 74L244 112L228 146"/><path class="fp rand" d="M-10 210V192Q80 182 170 194T350 190V210Z"/><g id="l" class="duenn"></g>${haus(116)}${haus(150)}${haus(214)}${T(300, 48, "1", "riesig mitte")}`);
        const z = zeile(el), ziffer = s.lastElementChild;
        regler(el, { name: "Stufe", min: 1, max: 5, wert: 1, text: (w) => `${w}, ${d[w - 1][0]}` }, (w) => {
          ziffer.textContent = w;
          $(s, "#l").innerHTML = o.slice(0, zahlen[w - 1]).map(([x, y], i) => `<path class="fa rand voll" transform="translate(${x} ${y}) rotate(${(170 - x) * 0.05}) scale(${g[w - 1] * (1 + (i % 3) * 0.12)})" d="M-5 0L-2 2L1 0L5 1L7 17A4.5 4.5 0 0 1 4.5 24.5A4.5 4.5 0 0 1 -3.5 25A4.5 4.5 0 0 1 -7 17Z"/>`).join("");
          z.innerHTML = `<b>Stufe ${w}:</b> ${d[w - 1][1]}`;
        });
        zeile(el, "Jede Zunge im Hang steht für eine Lawine. Anzahl nur als Beispiel.");
      },
    },
  ],
  paare: [["Schwachschicht", "große, lockere Kristalle ohne viel Halt"], ["Schneebrett", "rutscht als ganze Tafel ab"], ["Lockerschneelawine", "beginnt an einem einzigen Punkt"], ["Stufe 3", "heißt schon „erheblich“"]],
  merk: "Ein Schneebrett braucht vor allem drei Dinge: gut gebundenen Schnee, darunter eine Schwachschicht, die bricht, und einen Hang mit mehr als etwa 30 Grad.",
  frage: { f: "Du stehst auf einem flachen Boden, und der Schnee unter dir macht Wumm. Was ist passiert?", a: ["Der Schnee hat sich gesetzt und ist jetzt sicher", "Eine Schwachschicht unter dir ist gebrochen", "Weit weg ist eine Lawine abgegangen"], r: 1, w: "Der Bruch läuft durch die Schwachschicht. Im Flachen rutscht das Brett nicht ab. Am Steilhang darüber kann sich aber eine Lawine lösen und dich unten treffen. Wumm ist ein Alarmzeichen." },
  quellen: [["SLF: Merkblatt zur Lawinenkunde (PDF)", "https://wsl.ch/fileadmin/user_upload/SLF/Lawinen/Lawinenkunde_und_Praevention/KAT/20221006_Lawinenfolder_d_web.pdf"], ["Deutscher Alpenverein: Hintergrundwissen Schneebrettlawinen", "https://www.alpenverein.de/artikel/hintergrundwissen-schneebrettlawinen_d2261df8-7580-4441-a25f-2f7fe702daeb"], ["Deutscher Alpenverein: Lawinenarten und Lawinengefahren", "https://www.alpenverein.de/artikel/lawinenarten-und-lawinengefahren_e9754429-9353-4c1d-ba39-fc0a266a42f8"], ["Europäische Lawinenwarndienste: Gefahrenskala (PDF)", "https://www.avalanches.org/wp-content/uploads/2022/09/Europaische_Lawinengefahrenskala-EAWS.pdf"], ["Deutscher Alpenverein: Lawinenlagebericht, Möglichkeiten und Grenzen", "https://www.alpenverein.de/artikel/lawinenlagebericht-aufbau-moeglichkeiten-grenzen_9eef6773-f5b8-40c6-b24a-ecfa7ecaa3d2"]],
};
