import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, wuerfel, grenze, pfeil, T } from "../grafik.js";

export const karte = {
  id: "lawinenarten", kat: "weltall", titel: "Welche Lawinen gibt es?", kurz: "Lawinenarten",
  deckel: `<rect x="16" y="16" width="168" height="168" rx="16" class="fb rand"/><path class="fp rand" d="M16 168V96L62 40L100 84L138 40L184 96V168Q184 184 168 184H32Q16 184 16 168Z"/><path class="fd rand" d="M62 62Q56 100 40 132Q62 152 84 132Q68 100 62 62Z"/><path class="fd rand" d="M112 78H164V142H112Z"/><path class="la sehrfett" d="M108 78L118 74L128 81L138 74L148 81L158 74L168 78"/><circle cx="62" cy="60" r="7" class="fa rand voll"/>`,
};

/* ---- Bausteine: unberührter Schnee ist immer fp, die Spur einer Lawine fd, Anriss und Riss immer a, Wasser b, Wiese c ---- */
const berg = `<path class="fp rand" d="M-10 224L40 84L96 40L150 12L196 8L248 36L296 90L350 224Z"/>`;
const baum = (x, y, w = 0) => `<g transform="translate(${x} ${y}) rotate(${w})"><path class="lt dick" d="M0 0V-8"/><path class="fb rand" d="M0 -38L12 -7H-12Z"/></g>`;
// Spur einer Lockerschneelawine: beginnt an einem Punkt und wird nach unten breiter
const birne = (x, y, l, b) => `M${x} ${y}Q${x - b * 0.25} ${y + l * 0.55} ${x - b} ${y + l * 0.85}Q${x} ${y + l * 1.15} ${x + b} ${y + l * 0.85}Q${x + b * 0.25} ${y + l * 0.55} ${x} ${y}Z`;
const zacken = (x, y, b, n) => `M${x} ${y}${Array.from({ length: n }, (_, i) => `L${(x + (b * (i + 1)) / n).toFixed(1)} ${y + (i === n - 1 ? 0 : i % 2 ? 3 : -3)}`).join("")}`;
const wolke = (x, y, r) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" class="fp rand"/>`;
const maul = (x, y, b, o) => `M${x - b} ${y}Q${x} ${y - o} ${x + b} ${y}Q${x} ${y + o * 1.3} ${x - b} ${y}Z`;

export default {
  einstieg: "Manche Lawinen beginnen an einem einzigen Punkt, manche reißen quer über den ganzen Hang. Eine wird zur Wolke, eine andere zum Brei. Und bei einer geht oft schon vorher ein Fischmaul auf.",
  schaetz: { f: "Wie schnell kann die schnellste Art von Lawine werden?", min: 0, max: 500, schritt: 10, r: 300, e: "km/h", w: "Staublawinen können bis zu 300 km/h schnell werden. Warum gerade sie so schnell sind, erfährst du in Teil 2." },
  teile: [
    {
      titel: "Wie fängt eine Lawine an?",
      schritte: [
        {
          h: "Zucker rieselt, Schokolade rutscht",
          t: ["Mach in Gedanken einen Versuch. Du streust Zucker auf ein Brett und hebst es an. Zuerst rollt ein Körnchen los, dann ein paar Nachbarn, dann immer mehr.",
            "Jetzt dasselbe mit einer Tafel Schokolade. Lange passiert nichts. Dann rutscht sie auf einmal, und zwar als Ganzes. Der Unterschied: Die Zuckerkörner liegen nur lose nebeneinander. Die Schokolade hält zusammen."],
          g(el) {
            let art = 0, a = 0;
            const K = Array.from({ length: 42 }, (_, i) => [112 + (i % 14) * 6.8 + Math.floor(i / 14) * 3, -5 - Math.floor(i / 14) * 7]).sort((p, q) => p[0] - q[0]);
            const s = bild(el, 340, 200, "Ein Brett wird angehoben, darauf liegt Zucker oder eine Tafel Schokolade", `<path class="lt dick" d="M0 184H340"/><g id="w" class="voll"></g><g id="b"><rect x="0" y="0" width="215" height="8" class="fd rand"/><g id="o"></g></g>`);
            const z = zeile(el);
            const mal = () => {
              const n = art ? 0 : Math.round(grenze((a - 20) * 2.6, 0, 42)), weg = art && a >= 32;
              setze($(s, "#b"), { transform: `translate(92 176) rotate(${-a})` });
              $(s, "#o").innerHTML = art ? `<g transform="translate(${weg ? 0 : 92} 0)"><rect x="0" y="-18" width="112" height="18" class="fc rand"/><path class="lt" d="M22.400 -18V0M44.800 -18V0M67.200 -18V0M89.600 -18V0"/></g>` : `<g class="voll">${K.slice(n).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.600" class="fp rand"/>`).join("")}</g>`;
              $(s, "#w").innerHTML = Array.from({ length: n }, (_, i) => `<circle cx="${18 + (i % 9) * 7.4 + Math.floor(i / 9) * 3}" cy="${180 - Math.floor(i / 9) * 6.6}" r="3.600" class="fp rand"/>`).join("");
              z.innerHTML = art ? (weg ? "Die <b>ganze Tafel</b> ist auf einmal abgerutscht." : a < 20 ? "Die Tafel liegt ruhig da." : "Schon recht steil, und die Tafel <b>liegt noch immer</b>.") : n === 0 ? "Der Zucker liegt ruhig da." : n < 8 ? "Die ersten Körnchen <b>rollen los</b>." : n < 42 ? "Sie nehmen ihre <b>Nachbarn</b> mit. Es werden immer mehr." : "Der ganze Zucker ist unten.";
            };
            wahl(el, ["Zucker", "Schokolade"], (i) => { art = i; mal(); });
            regler(el, { name: "Brett anheben", min: 0, max: 40, wert: 24, text: (w) => (w < 8 ? "flach" : w < 22 ? "ein bisschen" : w < 32 ? "steil" : "sehr steil") }, (w) => { a = w; mal(); });
            zeile(el, "Schematisch. Wann es rutscht, hängt vom Brett ab.");
          },
        },
        {
          h: "Lockerer Schnee beginnt an einem Punkt",
          t: ["Frischer Schnee kann so lose sein wie Zucker. An einer Stelle löst sich ein kleines bisschen und stößt den Schnee darunter an. Der reißt den nächsten mit.",
            "So wird die Spur nach unten immer breiter, wie eine Birne. Oben ist sie nur ein Punkt. Das ist eine <b>Lockerschneelawine</b>. Sie braucht sehr steile Hänge, trocken meist ab etwa 40 Grad. Nasser Schnee löst sich auch auf flacheren. Schon eine kleine Lawine kann dich umreißen und in die Tiefe ziehen."],
          g(el) {
            const r = wuerfel(3), P = Array.from({ length: 26 }, () => [(r() - 0.5) * 2, r()]);
            const s = bild(el, 340, 210, "Ein Hang von vorne, eine Spur beginnt an einem Punkt und wird breiter", `<g class="zu"></g>${berg}<path id="p" class="fd rand"/><g id="k" class="voll"></g><circle cx="172" cy="42" r="6" class="fa rand voll"/>${baum(26, 200)}${baum(316, 202)}`);
            const z = zeile(el);
            regler(el, { name: "Ablauf", min: 0, max: 10, wert: 3, text: (w) => (w === 0 ? "vorher" : w < 4 ? "es beginnt" : w < 10 ? "wird mehr" : "unten") }, (w) => {
              const k = w / 10, l = 12 + 128 * k, b = 5 + 52 * k;
              setze($(s, "#p"), { d: birne(172, 42, l, b), opacity: w ? 1 : 0 });
              $(s, "#k").innerHTML = w ? P.slice(0, 2 + w * 2.4).map(([x, y]) => `<circle cx="${(172 + x * b * 0.85).toFixed(1)}" cy="${(42 + l * (0.86 + (1 - x * x) * 0.1) - y * l * 0.1).toFixed(1)}" r="5" class="fp rand"/>`).join("") : "";
              z.innerHTML = w === 0 ? "An diesem <b>Punkt</b> löst sich gleich ein bisschen Schnee." : w < 4 ? "Ein bisschen Schnee stößt seine <b>Nachbarn</b> an." : w < 10 ? "Jeder nimmt andere mit. Die Spur wird <b>breiter</b>." : "Oben ein Punkt, unten breit: eine <b>Lockerschneelawine</b>.";
            });
            zeile(el, "Nicht maßstäblich.");
          },
        },
        {
          h: "Fester Schnee reißt quer über den Hang",
          t: ["Oft hat der Wind den Schnee zu einer festen Tafel gepackt, wie die Schokolade. Steckt darunter eine schwache Schicht und bricht sie, verliert die ganze Tafel den Halt.",
            "Dann reißt der Schnee oben in einer langen Linie ab, und alles fährt gleichzeitig los. Das ist ein <b>Schneebrett</b>. Bei Unfällen hat es meist das Opfer selbst ausgelöst. Werden Wintersportler von einer Lawine verletzt oder getötet, ist es in rund 95 von 100 Fällen so eines."],
          g(el) {
            const r = wuerfel(19), B = Array.from({ length: 24 }, () => [(r() - 0.5) * 8, (r() - 0.5) * 26, r()]);
            const s = bild(el, 340, 210, "Ein Hang von vorne, eine ganze Tafel Schnee reißt an einer langen Linie ab", `<g class="zu"></g>${berg}<rect id="f" x="94" y="56" width="152" height="74" class="fd"/><g id="g"></g><path id="r" class="la sehrfett"/>${baum(26, 200)}${baum(316, 202)}`);
            const z = zeile(el);
            regler(el, { name: "Ablauf", min: 0, max: 20, wert: 3, text: (w) => (w === 0 ? "vorher" : w < 6 ? "Riss" : w < 20 ? "rutscht" : "unten") }, (w) => {
              const q = grenze(w / 5, 0, 1), p = grenze((w - 5) / 15, 0, 1), n = Math.round(q * 8);
              setze($(s, "#f"), { opacity: p ? 1 : 0 });
              $(s, "#g").innerHTML = p ? B.map(([x, d, o], i) => `<rect x="-12" y="-8.800" width="24" height="17.600" class="fp rand" transform="translate(${(106.7 + (i % 6) * 25.3 + x * p).toFixed(1)} ${(65 + Math.floor(i / 6) * 18.5 + p * 78 * (0.92 + Math.floor(i / 6) * 0.06 + o * 0.08)).toFixed(1)}) rotate(${(d * p).toFixed(0)})"/>`).join("") : "";
              setze($(s, "#r"), { d: n ? zacken(170 - n * 9.5, 54, n * 19, n * 2) : "" });
              z.innerHTML = w === 0 ? "Eine feste Tafel. Man sieht ihr <b>nichts an</b>." : p === 0 ? "Oben läuft der Riss <b>quer über den Hang</b>." : w < 20 ? "Die Tafel rutscht <b>als Ganzes</b> und zerbricht dabei." : "Oben bleibt eine lange, scharfe <b>Kante</b> zurück.";
            });
            zeile(el, "Nicht maßstäblich.");
          },
        },
        {
          h: "An der Spur erkennst du, was es war",
          t: ["Ist die Lawine unten, erzählt der Hang noch lange davon. Du musst nur ganz nach oben schauen, dorthin, wo sie begonnen hat.",
            "Siehst du dort einen Punkt, war es lockerer Schnee. Siehst du eine Linie quer zum Hang, war es meist ein Schneebrett. Die Ausnahme kommt in Teil 3. Das ist mehr als ein Ratespiel: Ein frisches Schneebrett heißt, dass auch ähnliche Hänge daneben leicht brechen können."],
          g(el) {
            const K = [0, 1, 0, 1], auf = [0, 0, 0, 0], feld = (i) => [4 + (i % 2) * 170, 4 + Math.floor(i / 2) * 104];
            const s = bild(el, 340, 208, "Vier Hänge mit Lawinenspuren", K.map((k, i) => { const [x, y] = feld(i); return `<g class="h"><rect x="${x}" y="${y}" width="162" height="96" rx="8" class="fp rand"/>${k ? `<path class="fd" d="M${x + (i === 1 ? 30 : 46)} ${y + 24}H${x + (i === 1 ? 136 : 112)}V${y + 80}H${x + (i === 1 ? 30 : 46)}Z"/><path class="lt fett" d="${zacken(x + (i === 1 ? 28 : 44), y + 24, i === 1 ? 110 : 70, i === 1 ? 10 : 6)}"/>` : `<path class="fd rand" d="${birne(x + (i ? 92 : 70), y + 16, i ? 58 : 66, i ? 26 : 34)}"/>`}<g class="m"></g></g>`; }).join(""));
            const z = zeile(el);
            const mal = (i) => {
              $$(s, ".h").forEach((g, j) => { const [x, y] = feld(j); setze(g.children[0], { class: `fp rand${auf[j] ? " dick" : ""}` }); $(g, ".m").innerHTML = auf[j] ? `<circle cx="${x + 145}" cy="${y + 79}" r="11" class="${K[j] ? "fa" : "fd"} rand"/><path class="${K[j] ? "lp" : "lt"} fett" d="${K[j] ? `M${x + 139} ${y + 79}L${x + 144} ${y + 84}L${x + 151} ${y + 74}` : `M${x + 140} ${y + 74}L${x + 150} ${y + 84}M${x + 150} ${y + 74}L${x + 140} ${y + 84}`}"/>` : ""; });
              const fertig = K.every((k, j) => !k || auf[j]);
              z.innerHTML = i === undefined ? "Zwei davon waren <b>Schneebretter</b>. Tipp sie an." : !K[i] ? "Nein: Oben ist nur ein <b>Punkt</b>. Das war lockerer Schnee." : fertig ? "Richtig, das waren beide. Oben läuft eine <b>Linie</b> quer zum Hang." : "Ja: Oben läuft eine <b>Linie</b> quer zum Hang. Eines fehlt noch.";
            };
            tippbar(s, ".h", (i) => { auf[i] = 1; mal(i); }); mal();
          },
        },
      ],
      merk: "Lockerer Schnee beginnt an einem Punkt und wird nach unten breiter. Ein Schneebrett reißt quer über den Hang und rutscht als Ganzes. Es ist die gefährlichste Art für Wintersportler.",
      frage: { f: "Du siehst am Hang gegenüber eine Spur. Ganz oben ist sie spitz, unten breit. Was war das?", a: ["Ein Schneebrett, denn unten ist es breit", "Eine Lockerschneelawine, denn sie beginnt spitz", "Das kann man ohne Messgeräte nicht wissen"], r: 1, w: "Es kommt auf den Anfang an. Spitz wie ein Punkt heißt: lockerer Schnee. Ein Schneebrett hätte oben eine lange Linie hinterlassen." },
    },
    {
      titel: "Warum wird eine zur Wolke und eine zum Brei?",
      schritte: [
        {
          h: "Auf das Wasser im Schnee kommt es an",
          t: ["In Teil 1 ging es darum, wie eine Lawine anfängt. Jetzt schauen wir, was danach aus ihr wird. Dafür musst du nur an einen Schneeball denken.",
            "Mit kaltem Pulverschnee geht er nicht. Die Körner sind trocken und fallen auseinander. Ist der Schnee ein wenig feucht, klebt er gut zusammen. Ist er ganz nass, tropft er dir als Brei aus der Hand. Trockener und nasser Schnee verhalten sich also völlig verschieden."],
          g(el) {
            const r = wuerfel(8), K = Array.from({ length: 19 }, (_, i) => { const q = i === 0 ? [0, 0] : i < 7 ? [30, ((i - 1) * Math.PI) / 3] : [56, ((i - 7) * Math.PI) / 6]; return [Math.cos(q[1]) * q[0], Math.sin(q[1]) * q[0], (r() - 0.5) * 8]; }), S = Array.from({ length: 34 }, () => [r() * 120 - 60, r() * 46]);
            const s = bild(el, 340, 192, "Links Schneekörner unter der Lupe, rechts Schnee in der Hand", `<defs><clipPath id="arten-lupe"><circle cx="88" cy="92" r="76"/></clipPath></defs><circle cx="88" cy="92" r="76" class="fp"/><g clip-path="url(#arten-lupe)"><circle id="w" cx="88" cy="92" r="76" class="fb"/><g id="k" class="voll"></g></g><path class="lt fett" d="M12 92A76 76 0 0 1 164 92A76 76 0 0 1 12 92Z"/><g id="h" class="voll"></g><path class="fc rand" d="M184 128Q196 120 208 130Q256 146 306 130Q318 120 330 128Q322 166 258 168Q194 166 184 128Z"/>${T(88, 188, "unter der Lupe", "klein mitte")}${T(257, 188, "in deiner Hand", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Wasser im Schnee", min: 0, max: 10, wert: 0, text: (w) => (w < 3 ? "trocken" : w < 7 ? "feucht" : "nass") }, (w) => {
              setze($(s, "#w"), { opacity: (w / 14).toFixed(2) });
              $(s, "#k").innerHTML = K.map(([x, y, d]) => `<circle cx="${(88 + x + d * (1 - w / 10)).toFixed(1)}" cy="${(92 + y - d * (1 - w / 10)).toFixed(1)}" r="${(12.5 - w * 0.25).toFixed(1)}" class="fp rand"/>`).join("");
              $(s, "#h").innerHTML = w < 3 ? S.map(([x, y]) => `<circle cx="${(257 + x * 0.95).toFixed(1)}" cy="${(y > 30 ? 126 + y * 0.2 : 62 + y * 1.6).toFixed(1)}" r="3" class="fp rand"/>`).join("") : w < 7 ? `<circle cx="257" cy="104" r="36" class="fp rand"/>` : `<path class="fb rand" d="M204 132Q206 112 232 112Q258 102 282 112Q308 112 310 132Q258 148 204 132Z"/>${[[214, 156], [246, 171], [300, 154]].map(([x, y]) => `<path class="fb rand" d="M${x} ${y - 12}Q${x + 7} ${y} ${x} ${y + 3}Q${x - 7} ${y} ${x} ${y - 12}Z"/>`).join("")}`;
              z.innerHTML = w < 3 ? "Die Körner sind trocken und <b>halten nicht zusammen</b>." : w < 7 ? "Ein wenig Wasser <b>klebt die Körner aneinander</b>. Perfekt für Schneebälle." : "Zu viel Wasser: Die Körner schwimmen, es wird <b>Brei</b>.";
            });
            zeile(el, "Schematisch.");
          },
        },
        {
          h: "Zuerst bleibt jede Lawine am Boden",
          t: ["Schau einer Lawine von der Seite zu. Am Anfang rutscht und rollt der Schnee dicht über dem Boden dahin, wie Kies auf einer steilen Rutsche.",
            "Das nennt man eine <b>Fließlawine</b>. Viele bleiben so bis ins Tal. Dort wird es flacher, der Schnee bremst sich ab und bleibt als Haufen liegen. Je länger und steiler der Hang aber ist, desto schneller wird die Lawine. Und dann kann etwas Neues passieren."],
          g(el) {
            const r = wuerfel(31), P = Array.from({ length: 46 }, () => [r(), r()]), H = (x) => (x < 230 ? 40 + x * 0.52 : 159.6 + 0.52 * (Math.min(x - 230, 110) - Math.min(x - 230, 110) ** 2 / 220));
            const s = bild(el, 340, 200, "Ein Hang von der Seite, unten wird er flach", `<g class="zu"></g><path class="fd rand" d="M-10 34.800${Array.from({ length: 36 }, (_, i) => `L${i * 10} ${H(i * 10).toFixed(1)}`).join("")}V220H-10Z"/><g id="k" class="voll"></g>${baum(322, 187)}`);
            const z = zeile(el);
            regler(el, { name: "Weg ins Tal", min: 0, max: 20, wert: 6, text: (w) => (w < 2 ? "oben" : w < 15 ? "am Hang" : w < 20 ? "wird flacher" : "im Tal") }, (w) => {
              const v = 30 + w * 12.4, lang = 78 - Math.max(0, w - 15) * 5, dick = 15 + Math.max(0, w - 15) * 3.4;
              $(s, "#k").innerHTML = P.map(([a, b]) => { const x = v - lang / 2 + a * lang, h = dick * Math.sin(Math.PI * (0.12 + a * 0.76)); return `<circle cx="${x.toFixed(1)}" cy="${(H(x) - 4 - b * h).toFixed(1)}" r="5" class="fp rand"/>`; }).join("");
              z.innerHTML = w < 2 ? "Oben hat sich der Schnee gelöst." : w < 15 ? "Der Schnee fließt <b>dicht am Boden</b> dahin." : w < 20 ? "Im Flachen wird er <b>langsamer</b> und staut sich." : "Zum Schluss liegt er als <b>Haufen</b> da.";
            });
            zeile(el, "Nicht maßstäblich.");
          },
        },
        {
          h: "Schnell und trocken: Der Schnee hebt ab",
          t: ["Fährt ein Auto auf einer Schotterstraße langsam, bleibt der Staub liegen. Fährt es schnell, zieht es eine Staubwolke hinter sich her. Bei trockenem Schnee ist es genauso.",
            "Wird die Lawine schnell genug, ungefähr ab 80 km/h, wirbelt sie den feinen Schnee auf und mischt ihn mit Luft. Jetzt ist es eine <b>Staublawine</b>. Die Wolke reibt kaum noch am Boden. Darum kann sie bis zu 300 km/h schnell werden."],
          g(el) {
            let art = 0, v = 120; const r = wuerfel(12), W = Array.from({ length: 20 }, () => [r(), r(), 0.6 + r() * 0.6]), P = Array.from({ length: 34 }, () => [r(), r()]), H = (x) => 70 + x * 0.36;
            const s = bild(el, 340, 206, "Eine Lawine fährt einen Hang hinunter, über ihr wächst eine Wolke", `<g class="zu"></g><path class="fd rand" d="M-10 66.400L350 196V220H-10Z"/><g id="w"></g><g id="k" class="voll"></g>${T(334, 24, "", "gross ende")}`);
            const z = zeile(el), t = s.lastElementChild;
            const mal = () => {
              const k = art ? 0 : grenze((v - 70) / 180, 0, 1);
              $(s, "#w").innerHTML = k ? W.map(([a, b, c]) => { const x = 58 + a * 190, h = Math.sin(Math.PI * (0.15 + a * 0.75)); return wolke(x, H(x) - 8 - b * 78 * k * h, (9 + 19 * k) * c); }).join("") : "";
              $(s, "#k").innerHTML = P.map(([a, b]) => { const x = 74 + a * 166; return `<circle cx="${x.toFixed(1)}" cy="${(H(x) - 5 - b * 11).toFixed(1)}" r="5" class="${art ? "fb" : "fp"} rand"/>`; }).join("");
              t.textContent = `${v} km/h`;
              z.innerHTML = art ? "Nasser Schnee <b>klebt</b> und staubt nicht. Davonlaufen kann man ihm trotzdem nicht." : v < 80 ? "Noch zu langsam. Der Schnee <b>bleibt am Boden</b>." : v < 180 ? "Der feine Schnee wird <b>aufgewirbelt</b>." : "Eine riesige <b>Wolke aus Schnee und Luft</b>.";
            };
            const reg = { nun: null };
            wahl(el, ["Trocken", "Nass"], (i) => { art = i; if (reg.nun) { if (i && v > 60) reg.nun.setzen(60); else mal(); } });
            reg.nun = regler(el, { name: "Tempo", min: 20, max: 300, schritt: 10, wert: 120, text: (w) => (w < 80 ? "unter 80 km/h" : w < 180 ? "schnell" : "rasend") }, (w) => { if (art && w > 60) { v = 60; if (reg.nun) { reg.nun.setzen(60); return; } } v = w; mal(); });
            zeile(el, "Vereinfacht. Die 60 km/h bei nassem Schnee sind nur ein Beispiel, es geht auch schneller.");
          },
        },
        {
          h: "Die Wolke schiebt Luft vor sich her",
          t: ["Stell dir vor, du stehst am Straßenrand, und ein Lkw rast vorbei. Dich trifft ein Luftstoß. Bei einer großen Staublawine ist dieser Stoß gewaltig.",
            "Sie schiebt Luft vor sich her, das ist die <b>Druckwelle</b>. Gleich dahinter entsteht ein Sog. Beides zusammen kann Bäume knicken und Dächer abreißen, auch dort, wo kaum Schnee liegen bleibt. Wer in die Wolke gerät, atmet feinen Schnee ein und kann daran ersticken."],
          g(el) {
            const r = wuerfel(44), W = Array.from({ length: 84 }, (_, i) => [i / 84, r(), 0.7 + r() * 0.6]);
            const s = bild(el, 340, 196, "Eine Schneewolke kommt von links, rechts stehen Bäume", `<g class="zu"></g><path class="fd rand" d="M-10 168H350V210H-10Z"/><g id="b"></g><g id="p"></g><g id="w"></g>`);
            const z = zeile(el), B = [196, 236, 276, 316];
            regler(el, { name: "Wolke kommt näher", min: 0, max: 20, wert: 4, text: (w) => (w < 5 ? "weit weg" : w < 11 ? "näher" : w < 15 ? "fast da" : "da") }, (w) => {
              const f = 40 + w * 11;
              $(s, "#w").innerHTML = W.map(([a, b, c]) => wolke(f - 14 - a * (f + 10), 160 - b * 116 * Math.sin(Math.PI * (0.22 + a * 0.5)), 22 * c)).join("");
              $(s, "#b").innerHTML = B.map((x) => { const d = x - f, k = grenze((82 - d) / 60, 0, 1); return k >= 0.98 ? `<path class="lt fett" d="M${x} 168V158"/><g transform="translate(${x + 5} 166) rotate(84)"><path class="fb rand" d="M0 -44L13 -7H-13Z"/></g>` : baum(x, 168, k * 42); }).join("");
              $(s, "#p").innerHTML = f < 250 ? [64, 98, 132].map((y, i) => pfeil(f + 20, y, f + 62 - i * 4, y, "la fett", 10)).join("") : "";
              z.innerHTML = w < 8 ? "Die Bäume stehen noch ruhig. Vor der Wolke schiebt sich <b>Luft</b> her." : w < 11 ? "Die Luft ist schon da, der Schnee noch nicht: Der erste Baum <b>knickt</b>." : w < 15 ? "Die Druckwelle läuft <b>vor dem Schnee</b> her." : "Jetzt ist auch die Wolke da.";
            });
            zeile(el, "Stark vereinfacht. Wie weit die Druckwelle reicht, hängt von der Größe der Lawine ab.");
          },
        },
        {
          h: "Nasser Schnee wird schwer und schwach",
          t: ["Und der Brei? Der entsteht meist im Frühling. In der Nacht friert der Schnee und ist fest. Dann scheint die Sonne, oder es regnet. Wasser sickert hinein und löst den Halt zwischen den Körnern.",
            "Irgendwann hält der Hang nicht mehr. Eine <b>Nassschneelawine</b> ist langsamer als eine Staublawine, aber ihr Schnee ist viel schwerer. Auch sie reißt Bäume mit. Oft geht sie von selbst ab, manchmal löst sie ein Mensch aus."],
          g(el) {
            const r = wuerfel(6), D = Array.from({ length: 26 }, () => [r(), r()]), P = Array.from({ length: 30 }, () => [r(), r()]);
            const s = bild(el, 340, 206, "Ein verschneiter Hang im Lauf eines Frühlingstages", `<g class="zu"></g><circle id="so" r="17" class="fc rand"/><path class="fd rand" d="M-10 96L350 190V220H-10Z"/><path id="o" class="fp rand"/><g id="d" class="voll"></g><path id="ri" class="la sehrfett"/><g id="k" class="voll"></g>`);
            const z = zeile(el), H = (x) => 98.600 + x * 0.2611;
            regler(el, { name: "Uhrzeit", min: 6, max: 15, schritt: 0.5, wert: 7, text: (w) => `${Math.floor(w)}:${w % 1 ? "30" : "00"}` }, (w) => {
              const k = grenze((w - 8) / 5, 0, 1), ab = w >= 13.5, q = (w - 13) / 2, a = (Math.PI * (w - 5)) / 14;
              setze($(s, "#so"), { cx: (170 - Math.cos(a) * 140).toFixed(1), cy: (92 - Math.sin(a) * 66).toFixed(1) });
              const e = ab ? 96 : 350; setze($(s, "#o"), { d: `M-10 ${H(-10) - 40}L${e} ${H(e) - 40}V${H(e)}L-10 ${H(-10)}Z` }); setze($(s, "#ri"), { d: ab ? `M96 ${H(96) - 40}V${H(96)}` : "" });
              $(s, "#d").innerHTML = D.slice(0, Math.round(k * 26)).map(([x, y]) => { const X = ab ? x * 88 : x * 336 + 2; return `<circle cx="${X.toFixed(1)}" cy="${(H(X) - 34 + y * 30 * k).toFixed(1)}" r="3.400" class="fb rand"/>`; }).join("");
              $(s, "#k").innerHTML = ab ? P.map(([x, y]) => { const X = 104 + q * 60 + x * 170; return X > 336 ? "" : `<circle cx="${X.toFixed(1)}" cy="${(H(X) - 8 - y * 26).toFixed(1)}" r="9" class="fb rand"/>`; }).join("") : "";
              z.innerHTML = k === 0 ? "Am Morgen ist der Schnee gefroren und <b>fest</b>." : k < 0.5 ? "Die Sonne taut ihn an. <b>Wasser sickert</b> hinein." : !ab ? "Immer mehr Wasser. Die Körner <b>verlieren den Halt</b>." : "Der nasse Schnee geht ab, <b>ganz von selbst</b>.";
            });
            zeile(el, "Erfundener Tag. Wann es wirklich kritisch wird, ist jeden Tag anders. Nachmittag ist keine feste Regel.");
          },
        },
      ],
      merk: "Trockener Schnee kann bei hohem Tempo zur Staublawine werden, mit einer Druckwelle davor. Nasser Schnee klebt, bleibt am Boden und ist schwer. Gefährlich sind beide.",
      frage: { f: "Im April regnet es auf einen verschneiten Hang. Mit welcher Lawine muss man eher rechnen?", a: ["Mit einer Staublawine, denn Regen macht schnell", "Mit keiner, denn Regen wäscht den Schnee fest", "Mit einer nassen, denn Wasser löst den Halt"], r: 2, w: "Regen bringt Wasser in die Schneedecke. Es löst den Halt zwischen den Körnern. Stauben kann so nasser Schnee nicht, dafür müsste er trocken sein." },
    },
    {
      titel: "Was ist ein Fischmaul?",
      schritte: [
        {
          h: "Diesmal rutscht alles, bis zum Gras",
          t: ["Du kennst jetzt das Schneebrett: Im Schnee bricht eine schwache Schicht, und nur was darüber liegt, rutscht ab. Darunter bleibt alter Schnee liegen.",
            "Es gibt aber noch einen anderen Fall. Da braucht es keine schwache Schicht. Die ganze Schneedecke rutscht auf einmal, von oben bis zum Boden, wie ein Teppich auf einem glatten Parkett. Zurück bleibt nackte Wiese. Das ist eine <b>Gleitschneelawine</b>. Auch sie reißt oben in einer Linie ab, aber bis zum Boden."],
          g(el) {
            let art = 1, p = 4;
            const s = bild(el, 340, 204, "Schnitt durch einen Hang mit drei Schneeschichten", `<g class="zu"></g><g transform="translate(150 118) rotate(21)"><rect x="-220" y="0" width="480" height="200" class="fc rand"/>${T(70, 34, "Wiese", "mitte fett aufc")}<g id="a"></g></g>`);
            const z = zeile(el), L = [[-20, 20, "fd"], [-40, 20, "fd"], [-66, 26, "fp"]];
            const mal = () => {
              const g = (i) => art || i === 2, v = p * 11;
              $(s, "#a").innerHTML = L.map(([y, h, k], i) => (g(i) ? `<rect x="-220" y="${y}" width="150" height="${h}" class="${k} rand"/><rect x="${-70 + v}" y="${y}" width="330" height="${h}" class="${k} rand"/>` : `<rect x="-220" y="${y}" width="480" height="${h}" class="${k} rand"/>`)).join("") + `<path class="la sehrfett" d="M-70 -66V${art ? 0 : -40}"/>`;
              z.innerHTML = p === 0 ? (art ? "Der Riss geht durch <b>alle Schichten</b> bis zum Boden." : "Der Riss geht nur durch die <b>oberste Schicht</b>.") : art ? "Die <b>ganze</b> Schneedecke rutscht. Darunter kommt die Wiese heraus." : "Nur <b>oben</b> rutscht etwas ab. Der alte Schnee bleibt liegen.";
            };
            wahl(el, ["Schneebrett", "Gleitschnee"], (i) => { art = i; mal(); }, 1);
            regler(el, { name: "Rutschen", min: 0, max: 10, wert: p, text: (w) => (w === 0 ? "noch nicht" : w < 6 ? "ein Stück" : "weit") }, (w) => { p = w; mal(); });
            zeile(el, "Vereinfacht. Auch ein Schneebrett kann in einer tiefen Schicht brechen.");
          },
        },
        {
          h: "Nasses, glattes Gras ist die Rutsche",
          t: ["Warum rutscht der ganze Teppich? Zwei Dinge müssen zusammenkommen. Erstens ein glatter Boden: eine Wiese am Hang mit langem Gras, das sich unter dem Schnee flach legt, oder glatter Fels.",
            "Zweitens Wasser dazwischen. Ist der Boden beim ersten Schnee noch warm vom Herbst, schmilzt unten ein wenig Schnee. Dann fehlt die Reibung. Große Steine, Stauden oder Bäume halten den Schnee dagegen eher fest."],
          g(el) {
            let art = 0, n = 3; const G = Array.from({ length: 24 }, (_, i) => -190 + i * 18);
            const s = bild(el, 340, 200, "Schnee auf einem Hang mit Gras oder mit Steinblöcken", `<g class="zu"></g><g transform="translate(160 116) rotate(20)"><g id="sn"><rect x="-96" y="-56" width="190" height="56" class="fp rand"/>${T(0, -24, "Schnee", "mitte fett")}</g><path id="wa" class="lb"/><rect x="-240" y="0" width="520" height="220" class="fc rand"/>${T(0, 42, "Boden", "mitte fett aufc")}<g id="u"></g></g>`);
            const z = zeile(el);
            const mal = () => {
              const los = !art && n >= 6;
              $(s, "#u").innerHTML = art ? [-84, -34, 16, 66].map((x, i) => `<path class="fd rand" d="M${x - 16} 4L${x - 12} -${16 + (i % 2) * 6}L${x + 4} -${24 + (i % 2) * 5}L${x + 16} -10L${x + 18} 4Z"/>`).join("") : G.map((x) => `<path class="lt" d="M${x} 7Q${x + 6} 2 ${x + 15} 1"/>`).join("");
              setze($(s, "#sn"), { transform: `translate(${los ? 24 + (n - 6) * 12 : 0} ${-1 - n * 0.35})` });
              setze($(s, "#wa"), { d: n ? "M-240 -1H280" : "", "stroke-width": (n * 0.7).toFixed(1) });
              z.innerHTML = art ? (n < 6 ? "Die Steine <b>stecken im Schnee</b> und halten ihn." : "Viel Wasser, aber die Steine <b>halten den Schnee</b> trotzdem.") : n < 3 ? "Trockenes Gras. Der Schnee <b>klebt</b> noch am Hang." : n < 6 ? "Unten ist es feucht. <b>Noch hält er.</b>" : "Nasses, flaches Gras: Der Schnee <b>gleitet weg</b>.";
            };
            wahl(el, ["Wiese", "Steinblöcke"], (i) => { art = i; mal(); });
            regler(el, { name: "Wasser am Boden", min: 0, max: 10, wert: n, text: (w) => (w < 3 ? "kaum" : w < 6 ? "etwas" : "viel") }, (w) => { n = w; mal(); });
            zeile(el, "Schematisch. Auch zwischen Steinen oder Bäumen ist man vor Lawinen nicht sicher.");
          },
        },
        {
          h: "Oben geht ein Maul auf",
          t: ["Das Gleiten beginnt ganz langsam. Die Schneedecke kriecht ein paar Millimeter am Tag, manchmal viel schneller. Was weiter oben liegt, bleibt zurück. Also reißt der Schnee dort auf.",
            "Es entsteht ein Riss, durch den man bis zum Boden sieht. Er ist in der Mitte am breitesten und schaut aus wie ein offener Mund. Darum heißt er <b>Fischmaul</b>. Er kann über Tage oder Wochen größer werden."],
          g(el) {
            const s = bild(el, 340, 210, "Ein verschneiter Hang, oben öffnet sich langsam ein Riss", `<g class="zu"></g>${berg}<path id="m" class="fc rand"/><path id="f" class="lt"/>${baum(26, 200)}${baum(316, 202)}`);
            const z = zeile(el);
            regler(el, { name: "Tage", min: 0, max: 14, wert: 5, text: (w) => (w === 1 ? "1 Tag" : `${w} Tage`) }, (w) => {
              const o = w * 3.6, b = 26 + w * 3.2;
              setze($(s, "#m"), { d: w ? maul(172, 72, b, o) : "" });
              setze($(s, "#f"), { d: w > 3 ? [0, 1, 2].slice(0, Math.ceil((w - 3) / 4)).map((i) => `M${118 - i * 8} ${146 + i * 15}Q${145 - i * 4} ${140 + i * 15 - w * 0.5} 172 ${148 + i * 15}T${226 + i * 8} ${146 + i * 15}`).join("") : "" });
              z.innerHTML = w === 0 ? "Alles ist <b>zugeschneit und glatt</b>." : w < 5 ? "Ein schmaler Riss. Unten schaut die <b>Wiese</b> heraus." : w < 10 ? "Der Schnee kriecht weiter, das <b>Fischmaul</b> geht auf." : "Weit offen. Unten schiebt sich der Schnee in <b>Falten</b> zusammen.";
            });
            zeile(el, "Erfundenes Beispiel. Wie schnell so ein Riss wächst, ist sehr verschieden.");
          },
        },
        {
          h: "Ob und wann es abgeht, weiß niemand",
          t: ["Jetzt könnte man meinen, das Fischmaul sei eine praktische Warnung. Leider nur zum Teil. Es zeigt, wo der Schnee gleitet. Aber nicht, wann er abgeht.",
            "Das kann heute sein oder in drei Wochen, am Tag oder mitten in der Nacht, bei Kälte wie bei Wärme. Manche gehen nie ab, sondern schmelzen einfach. Ein Mensch löst sie in der Regel nicht aus. Fachleute raten deshalb, sich nicht unter Fischmäulern aufzuhalten."],
          g(el) {
            const U = ["um 3 Uhr früh", "um 11 Uhr vormittags", "um 22 Uhr", "um 6 Uhr früh", "um 15 Uhr"]; let tag = 0, ende = 4, uhr = 0, nie = false, lauf = 0;
            const s = bild(el, 340, 206, "Ein Hang mit Fischmaul und zehn Kalendertage", `<g class="zu"></g><g transform="translate(0 -6) scale(1 .78)">${berg}</g><path id="m" class="fc rand"/><g id="k"></g>${Array.from({ length: 10 }, (_, i) => `<rect x="${6 + i * 33}" y="176" width="30" height="26" rx="4" class="d rand"/>${T(21 + i * 33, 194, i + 1, "klein mitte")}`).join("")}`);
            const z = zeile(el), r = wuerfel(77), B = Array.from({ length: 14 }, () => [r(), r()]);
            const neu = () => { lauf++; tag = 0; nie = lauf % 3 === 0; ende = nie ? 10 : 2 + Math.floor(Math.random() * 8); uhr = Math.floor(Math.random() * U.length); };
            const mal = (k) => {
              const aus = tag >= ende, weg = aus && !nie;
              $$(s, ".d").forEach((e, i) => setze(e, { class: `d rand ${i < tag ? (i === ende - 1 && weg ? "fa" : "fc") : "fp"}` }));
              $$(s, "text").forEach((e, i) => setze(e, { class: `klein mitte ${i < tag ? (i === ende - 1 && weg ? "aufa" : "aufc") : ""}` }));
              setze($(s, "#m"), { d: weg ? "M112 46Q172 32 232 46L244 128Q172 142 100 128Z" : maul(172, 52, 32 + tag * 3, 10 + tag * 2.2) });
              $(s, "#k").innerHTML = weg ? `<g class="voll">${B.map(([x, y]) => `<circle cx="${(96 + x * 152).toFixed(1)}" cy="${(136 + y * 22).toFixed(1)}" r="9" class="fp rand"/>`).join("")}</g>` : "";
              k.textContent = aus ? "Nächster Hang" : "Einen Tag warten";
              z.innerHTML = weg ? `Am ${tag}. Tag ging es ab, <b>${U[uhr]}</b>. Hättest du es gewusst?` : aus ? "Zehn Tage, und <b>nichts</b> ist passiert. Sicher ist der Hang trotzdem nicht." : tag === 0 ? "Da ist ein Fischmaul. Rate, an welchem Tag es abgeht." : "Noch hält der Hang. <b>Morgen?</b>";
            };
            neu(); const k = knopf(el, "Einen Tag warten", () => { if (tag >= ende) neu(); else tag++; mal(k); }); mal(k);
            zeile(el, "Ein Spiel mit erfundenen Tagen. In echt gibt es keinen Zähler.");
          },
        },
        {
          h: "Fünf Namen auf einen Blick",
          t: ["Fünf Namen solltest du dir merken. Drei sagen, wie die Lawine anfängt: Lockerschnee, Schneebrett und Gleitschnee. Zwei sagen, wie sie ins Tal kommt: als Staubwolke oder als nasser Brei.",
            "Darum passt auf eine Lawine oft mehr als ein Name. Ein großes Schneebrett kann unterwegs zur Staublawine werden. Gefährlich sein kann jede. Ob heute welche drohen, steht im Lagebericht, und das Beurteilen lernt man im Kurs."],
          g(el) {
            const W = ["<b>Lockerschnee:</b> Oben ein Punkt, nach unten immer breiter.", "<b>Schneebrett:</b> Oben eine lange Linie, eine ganze Tafel rutscht.", "<b>Gleitschnee:</b> Alles rutscht bis zum Gras, oft nach einem Fischmaul.", "<b>Staublawine:</b> Trockener Schnee, rasend schnell, mit Druckwelle.", "<b>Nassschnee:</b> Schwerer Brei, oft im Frühling, oft von selbst."], N = ["Lockerschnee", "Schneebrett", "Gleitschnee", "Staublawine", "Nassschnee"];
            const ort = (i) => (i < 3 ? [4 + i * 112, 4] : [60 + (i - 3) * 112, 106]);
            const I = [`<path class="fd rand" d="${birne(54, 12, 56, 26)}"/>`, `<path class="fd" d="M24 20H84V62H24Z"/><path class="la fett" d="${zacken(20, 20, 68, 6)}"/>`, `<path class="fc rand" d="${maul(54, 38, 38, 26)}"/>`, [[30, 52, 13], [50, 40, 17], [72, 46, 15], [40, 26, 11], [62, 24, 12], [86, 58, 9]].map(([x, y, r]) => wolke(x, y, r)).join(""), [[26, 58], [44, 54], [62, 57], [80, 60], [36, 42], [54, 40], [71, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" class="fb rand"/>`).join("")];
            const s = bild(el, 340, 204, "Fünf Felder mit den fünf Lawinenarten", N.map((n, i) => { const [x, y] = ort(i); return `<g class="w" transform="translate(${x} ${y})"><rect width="108" height="94" rx="8" class="fp rand"/>${I[i]}${T(54, 87, n, "klein mitte")}</g>`; }).join(""));
            const z = zeile(el), nimm = (i) => { $$(s, ".w").forEach((g, j) => { setze(g.children[0], { class: `${i === j ? "fd" : "fp"} rand${i === j ? " dick" : ""}` }); setze(g.lastElementChild, { class: `klein mitte${i === j ? " fett" : ""}` }); }); z.innerHTML = W[i]; };
            tippbar(s, ".w", nimm); nimm(0);
            zeile(el, "Tipp die Felder an.");
          },
        },
      ],
      paare: [["Lockerschnee", "Beginnt an einem einzigen Punkt"], ["Schneebrett", "Reißt in einer langen Linie ab"], ["Staublawine", "Wolke aus Schnee und Luft mit Druckwelle"], ["Fischmaul", "Riss bis zum Boden, der langsam aufgeht"]],
      merk: "Bei einer Gleitschneelawine rutscht die ganze Schneedecke auf glattem, nassem Boden. Ein Fischmaul zeigt, wo der Schnee gleitet, aber nicht, wann er abgeht.",
      frage: { f: "Ein Fischmaul ist seit einer Woche offen, und nichts ist passiert. Was heißt das?", a: ["Nichts Sicheres, es kann jederzeit abgehen", "Der Hang hat sich beruhigt und ist sicher", "Es geht erst ab, wenn jemand hineinfährt"], r: 0, w: "Der Abgang lässt sich kaum vorhersagen. Eine ruhige Woche ist kein gutes Zeichen und kein schlechtes. Und einen Menschen braucht es dafür in der Regel nicht." },
    },
  ],
  quellen: [["Deutscher Alpenverein: Lawinenarten und Lawinengefahren", "https://www.alpenverein.de/artikel/lawinenarten-und-lawinengefahren_e9754429-9353-4c1d-ba39-fc0a266a42f8"], ["Schweizer Bundesamt für Umwelt: Lawinen (PDF)", "https://www.Bafu.admin.ch/dam/bafu/de/dokumente/naturgefahren/fachinfo-daten/lawinen.pdf.download.pdf/lawinen.pdf"], ["Deutscher Alpenverein: Nass- und Gleitschneelawinen", "https://www.alpenverein.de/artikel/nass-und-gleitschneelawinen_701b258f-241e-4b1d-bb0c-7ccd3f90d35b"], ["SLF: Lawinenbildung (PDF, 2015)", "https://www.slf.ch/fileadmin/user_upload/WSL/Mitarbeitende/schweizj/Schweizer_Lawinenbildung_Ber_34_2015.pdf"], ["Austria-Forum: Lawine (Druckwelle und Sog)", "https://austria-forum.org/af/AustriaWiki/Lawine"], ["Landwirtschaftsministerium: Lawine (Verweis auf lawinen.at)", "https://www.bmluk.gv.at/themen/wald/wald-und-naturgefahren/leben-mit-naturgefahren/lawine.html"]],
};
