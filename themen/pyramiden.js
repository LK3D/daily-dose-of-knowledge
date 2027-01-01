import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, ruhig, zahl, grenze, T } from "../grafik.js";

export const karte = {
  id: "pyramiden", kat: "geschichte", titel: "Wie wurden die Pyramiden gebaut?", kurz: "Pyramiden",
  deckel: `<circle cx="154" cy="46" r="24" class="fa rand"/><path class="fc rand" d="M96 34L14 168L122 184Z"/><path class="fd rand" d="M96 34L122 184L186 160Z"/><path class="lt dick" d="M74 70L104 78L122 73M54 102L109 113L143 105M34 135L116 148L165 132M66 104L62 138M88 75L84 108M92 111L90 143M76 143L72 176M44 137L40 171"/>`,
};

/* ---- Bausteine: Stein ist immer c, Holz immer a, Wasser immer b, Sand immer d ---- */
const mix = (a, b, q) => a + (b - a) * q;
const P = (a, b, q) => [mix(a[0], b[0], q), mix(a[1], b[1], q)];
// Weg entlang einer Linie aus Punkten: q von 0 bis 1
const auf = (p, q) => {
  const l = p.slice(1).map(([x, y], i) => Math.hypot(x - p[i][0], y - p[i][1])); let w = q * l.reduce((a, b) => a + b, 0), i = 0;
  while (i < l.length - 1 && w > l[i]) w -= l[i++];
  return P(p[i], p[i + 1], Math.min(1, w / l[i]));
};
const linie = (p) => `M${p.map((k) => k.map((v) => v.toFixed(1)).join(" ")).join("L")}`;
// Mensch im Schurz, etwa 36 hoch, Füße bei 0/0. arm: Pfad der Arme, w: Neigung, k: Farbe des Oberkörpers
const mann = (x, y, { k = "l", w = 0, s = 1, arm = "M-5 -22L-8 -12M5 -22L8 -12", beine = "M-2 -8L-4 0M2 -8L4 0" } = {}) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="lt dick" d="${beine}"/><g transform="rotate(${w} 0 -9)"><circle cy="-31" r="4.600" class="fl"/><path class="f${k} rand" d="M-5 -24Q0 -27 5 -24L4 -13H-4Z"/><path class="fp rand" d="M-4 -14H4L6 -6H-6Z"/><path class="lt dick" d="${arm}"/></g></g>`;
// Zieht nach rechts, das Seil läuft auf Höhe -17 durch die Hände
const zieher = (x, y, s = 1, k) => mann(x, y, { k, s, w: 20, arm: "M1 -22L-5 -17M1 -22L9 -16", beine: "M-2 -8L-9 0M2 -8L4 -3L2 0" });
const block = (x, y, b, h) => `<rect x="${x}" y="${y - h}" width="${b}" height="${h}" class="fc rand"/><path class="lt" d="M${x + b * 0.18} ${y - h * 0.68}h${b * 0.16}M${x + b * 0.58} ${y - h * 0.3}h${b * 0.2}"/>`;
const kufe = (x, y, b) => `<path class="fa rand" d="M${x} ${y - 8}H${x + b - 6}Q${x + b + 4} ${y - 8} ${x + b + 8} ${y - 20}L${x + b + 14} ${y - 17}Q${x + b + 10} ${y} ${x + b - 6} ${y}H${x}Z"/>`;
const pyramide = (x, y, b, h) => `<path class="fc rand" d="M${x} ${y - h}L${x - b} ${y}L${x + b * 0.35} ${y + b * 0.16}Z"/><path class="fd rand" d="M${x} ${y - h}L${x + b * 0.35} ${y + b * 0.16}L${x + b} ${y - b * 0.05}Z"/>`;
// Landkarte mit Nil, Norden ist oben
const land = `<path class="lb" style="stroke-width:34;stroke-linecap:butt" d="M206 -14C196 60 236 90 232 130C228 170 244 200 240 232"/><path class="lb" style="stroke-width:15" d="M214 86H138"/>${T(230, 26, "Nil", "klein fett")}`;
const felsen = (x, y) => `<path class="fd rand" d="M${x - 30} ${y + 20}L${x - 22} ${y - 8}L${x - 6} ${y - 18}L${x + 12} ${y - 12}L${x + 26} ${y + 20}Z"/>`;
const schiff = (ladung) => `<path class="lt dick" d="M0 -6V-30"/><path class="fp rand" d="M2 -30Q16 -22 2 -10Z"/><path class="fa rand" d="M-25 -7Q-20 -2 -14 -2H14Q20 -2 25 -7L17 8H-17Z"/>${ladung ? `<rect x="-15" y="-11" width="10" height="9" class="fc rand"/><rect x="5" y="-11" width="10" height="9" class="fc rand"/>` : ""}`;

export default {
  einstieg: "Kein Kran, kein Lkw, und trotzdem ein Berg aus Stein, höher als der Stephansdom. Das meiste davon kann man heute gut erklären. Eine große Frage ist aber noch offen.",
  schaetz: { f: "In der Cheops-Pyramide stecken rund 2,3 Millionen Steinblöcke. Nimm an, der Bau hat 25 Jahre gedauert. Wie viele Blöcke waren das pro Tag?", min: 0, max: 1000, schritt: 10, r: 250, e: "Blöcke", w: "Rund 250 am Tag, ohne einen einzigen freien Tag. Bei zehn Stunden Arbeit ist das alle zwei bis drei Minuten einer. Die 25 Jahre sind eine Annahme, genau weiß man es nicht." },
  teile: [
    {
      titel: "Wie bewegt man so einen Stein?",
      schritte: [
        {
          h: "Ziehen geht, wo Tragen nicht geht",
          t: ["Stell dir beim Übersiedeln einen vollen Kleiderkasten vor. Heben kannst du ihn nicht, verschieben schon. Denn beim Verschieben trägt der Boden das Gewicht. Du kämpfst nur dagegen, dass der Kasten am Boden bremst.",
            "Ein gewöhnlicher Block der Cheops-Pyramide in Ägypten wiegt rund zweieinhalb Tonnen. Zum Tragen bräuchte es etwa 50 Leute, und so viele passen gar nicht rundherum. An einem langen Seil haben aber alle Platz."],
          g(el) {
            const s = bild(el, 340, 168, "Leute versuchen einen Steinblock zu tragen oder ziehen ihn an einem Seil", `<g class="zu"></g><rect x="-4" y="136" width="348" height="36" class="fd"/><path class="lt dick" d="M-4 136H344"/><g id="g"></g>`);
            const z = zeile(el), heb = { arm: "M0 -22L-8 -18M0 -22L8 -18" };
            const mini = (i) => `<g transform="translate(${196 + (i % 10) * 14} ${44 + Math.floor(i / 10) * 20})"><circle cy="-11" r="3.400" class="f${i < 10 ? "l" : "d"} rand"/><path class="f${i < 10 ? "l" : "d"} rand" d="M-4 4V-3Q0 -8 4 -3V4Z"/></g>`;
            const A = `${[52, 76, 100, 124].map((x) => mann(x, 131, { s: 1.35, ...heb })).join("")}${block(54, 136, 68, 42)}${[40, 136].map((x) => mann(x, 141, { s: 1.35, arm: x < 60 ? "M0 -22L13 -15M0 -22L12 -11" : "M0 -22L-13 -15M0 -22L-12 -11" })).join("")}<g class="duenn">${Array.from({ length: 50 }, (_, i) => mini(i)).join("")}</g>${T(259, 22, "So viele wären nötig", "klein mitte")}`;
            const B = `${block(14, 136, 68, 42)}<path class="lt dick" d="M82 112H350"/>${[118, 152, 186, 220, 254, 288, 322].map((x) => zieher(x, 136, 1.35)).join("")}`;
            wahl(el, ["Tragen", "Ziehen"], (i) => { $(s, "#g").innerHTML = i ? B : A; z.innerHTML = i ? "Den Stein trägt der Boden. Und das <b>Seil kann so lang sein</b>, wie man es braucht." : "Nur etwa zehn Leute finden Platz. <b>Der Stein bleibt liegen.</b>"; });
            zeile(el, "Eigene Rechnung: 2.500 Kilo, und jeder hebt 50. Der Block ist etwas zu groß gezeichnet.");
          },
        },
        {
          h: "Der Stein kommt auf einen Schlitten",
          t: ["Ziehst du den nackten Stein über Sand, graben sich seine Kanten ein. So bleibt auch ein Kasten mit den Füßen am Teppich hängen. Also stellte man den Stein auf einen Schlitten aus Holz. Der hat glatte Kufen und gleitet.",
            "Und warum keine Räder? Ein Rad berührt den Boden nur an einer kleinen Stelle. Mit so viel Gewicht darauf sinkt es im Sand ein. Lange Kufen verteilen das Gewicht."],
          g(el) {
            const s = bild(el, 340, 168, "Steinblock im Sand, ohne Hilfe, auf Rädern oder auf einem Schlitten", `<g class="zu"></g><g id="l"></g><rect x="-4" y="126" width="348" height="46" class="fd"/><path id="o" class="lt dick"/><g id="k" class="voll"></g><g id="r"></g><path class="lt dick" d="M150 104H350"/>${[186, 216, 246, 276, 306].map((x) => zieher(x, 126, 1.25)).join("")}`);
            const z = zeile(el), y = 126; let art = 0, weg = 0, alt = 0;
            const G = [
              `<g transform="rotate(5 100 126)">${block(62, 134, 78, 50)}</g><path class="lt dick" d="M138 104H152"/>`,
              `${block(52, 108, 78, 48)}<path class="fa rand" d="M34 106H146V114H34Z"/><path class="lt dick" d="M144 110L152 104"/>${[62, 118].map((x) => `<circle cx="${x}" cy="124" r="17" class="fa rand"/><circle cx="${x}" cy="124" r="4" class="fl"/>`).join("")}<path class="fd" d="M30 127H150V146H30Z"/>`,
              `${kufe(34, 126, 104)}${block(46, 118, 76, 48)}<path class="lt dick" d="M144 110L152 104"/>`];
            const boden = ["M-4 126H62M138 142Q146 112 158 122Q162 126 170 126H344", "M-4 126H34Q44 126 46 134Q50 142 62 142T80 134Q82 126 90 126T102 134Q106 142 118 142T136 134Q138 126 146 126H344", "M-4 126H344"];
            const kies = () => { $(s, "#k").innerHTML = Array.from({ length: 16 }, (_, i) => `<circle cx="${((((i * 23 - weg) % 352) + 352) % 352 - 6).toFixed(1)}" cy="${146 + ((i * 7) % 17)}" r="2.200" class="fl"/>`).join(""); };
            lauf(el, (t) => { const d = t - alt; alt = t; if (art === 2) { weg += d * 30; kies(); } else setze($(s, "#r"), { transform: `translate(${(Math.max(0, Math.sin(t * 3)) * 1.6).toFixed(1)} 0)` }); });
            wahl(el, ["Nur Stein", "Räder", "Schlitten"], (i) => {
              art = i; $(s, "#r").innerHTML = G[i]; setze($(s, "#r"), { transform: "translate(0 0)" }); setze($(s, "#o"), { d: boden[i] }); kies();
              z.innerHTML = ["Die Kante gräbt sich ein. <b>Er steckt fest.</b>", "Die Räder sinken ein. <b>Er steckt fest.</b>", "Die Kufen bleiben oben. <b>Der Stein gleitet.</b>"][i];
            });
            zeile(el, "Schematisch, das Einsinken ist übertrieben gezeichnet.");
          },
        },
        {
          h: "Nasser Sand halbiert die Mühe",
          t: ["Auf trockenem Sand schiebt auch ein Schlitten einen kleinen Haufen vor sich her, so wie ein Kasten den Teppich aufwirft. Dieser Haufen bremst.",
            "Mit etwas Wasser wird Sand fest, das kennst du vom Sandburgenbauen. Dann entsteht kein Haufen, und das Ziehen kostet nur halb so viel Kraft. Forscher in Amsterdam haben das nachgemessen. Ein altes ägyptisches Grabbild zeigt sogar, wie jemand vor einem Schlitten Wasser ausgießt."],
          g(el) {
            const s = bild(el, 340, 172, "Leute ziehen einen Schlitten, vorne gießt jemand Wasser auf den Sand", `<g class="zu"></g><rect x="-4" y="130" width="348" height="46" class="fd"/><path id="n" class="fb"/><path class="lt dick" d="M-4 130H344"/><path id="h" class="fd rand"/><path class="lt dick" d="M104 109H336"/><g id="s">${kufe(8, 130, 84)}${block(12, 122, 56, 46)}${mann(80, 122, { s: 1.05, arm: "M0 -22L12 -19M0 -22L11 -16" })}<path class="fb rand" d="M90 92h12l-2 11h-8Z"/></g><path id="w" class="lb dick"/><g id="m"></g><text id="t" x="334" y="26" class="mittel ende fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Wasser im Sand", min: 0, max: 10, schritt: 1, wert: 0, text: (w) => ["trocken", "kaum", "wenig", "feucht", "feucht", "feucht", "nass", "nass", "sehr nass", "sehr nass", "Gatsch"][w] }, (w) => {
              const k = w < 4 ? 1 - w / 8 : w < 6 ? 0.5 : 0.5 + (w - 5) * 0.1, n = Math.round(10 * k), hf = Math.max(0, 1 - w / 4), tief = Math.max(0, w - 5) * 1.4;
              $(s, "#m").innerHTML = Array.from({ length: n }, (_, i) => zieher(328 - i * 21, 130, 1.1)).join("");
              setze($(s, "#s"), { transform: `translate(0 ${tief})` });
              setze($(s, "#h"), { d: hf > 0.05 ? `M${94 + 4 * hf} 130Q${104 + 8 * hf} ${130 - 56 * hf} ${110 + 22 * hf} 130Z` : "M0 0" });
              setze($(s, "#n"), { d: w ? `M108 131H344V${136 + w * 4}H${104 - w}Z` : "M0 0", opacity: (0.15 + w * 0.06).toFixed(2) }); setze($(s, "#w"), { d: w ? "M103 98Q113 104 115 128" : "M0 0" });
              $(s, "#t").textContent = `${n} Leute`;
              z.innerHTML = w < 2 ? "Vor dem Schlitten türmt sich <b>Sand</b> auf." : w < 4 ? "Der Haufen wird kleiner." : w < 6 ? "Genau richtig: Der Sand ist fest, <b>halb so viele</b> Leute reichen." : "Zu viel Wasser: Der Sand wird weich, es geht <b>wieder schwerer</b>.";
            });
            zeile(el, "Die zehn Leute sind frei gewählt. Das Grabbild ist mehrere hundert Jahre jünger als die Cheops-Pyramide. Ob man es bei ihr genauso machte, ist nicht belegt.");
          },
        },
        {
          h: "Die meisten Steine lagen gleich daneben",
          t: ["Am leichtesten ist ein Weg, den man sich spart. Deshalb stammen die meisten Steine direkt aus der Umgebung der Baustelle in Giseh. Aus ihnen besteht das Innere der Pyramide.",
            "Nur für besondere Stellen holte man besseren Stein von weiter weg. Für die glatte, helle Außenseite kam er aus Tura, vom anderen Ufer des Nils. Für die Kammer des Königs kam harter Granit aus Assuan, weit im Süden."],
          g(el) {
            const O = [["Gleich daneben", "Stein für das <b>Innere</b>. Das ist bei Weitem das meiste.", "M112 148Q100 132 92 122"], ["Tura", "Heller Stein für die <b>Außenseite</b>. Er muss über den Nil.", "M272 112H230Q226 100 222 90Q218 86 210 86H124"], ["Assuan", "Granit für die <b>Königskammer</b>. Auch dieser Weg geht über den Nil.", "M270 208H242Q236 180 235 150Q228 110 222 90Q218 86 210 86H124"]];
            const s = bild(el, 340, 232, "Karte mit Pyramide, Nil und drei Steinbrüchen", `<g class="zu"></g>${land}<path class="fc rand" d="M66 22L8 118H124Z"/><path id="a" class="fc rand" d="M66 22L8 118H124Z"/><path id="i" class="fc rand" d="M66 40L24 110H108Z"/><path id="c" class="fp rand" d="M55 88V78L66 72L77 78V88Z"/><path class="fgp" d="M190 158q9 -6 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0V168q-9 6 -18 0t-18 0 -18 0 -18 0 -18 0 -18 0 -18 0 -18 0 -18 0Z"/><path class="lt" d="M190 158q9 -6 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0M190 168q9 -6 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0 18 0"/><path id="w" class="lt dick punktiert"/>
              ${[[116, 160], [298, 112], [298, 208]].map(([x, y], j) => `<g class="o"><rect x="${x - 40}" y="${y - (j ? 40 : 26)}" width="80" height="62" fill="none" pointer-events="all"/>${felsen(x, y - 2)}<rect x="${x - 11}" y="${y - 3}" width="20" height="17" class="fp rand st"/></g>`).join("")}${T(116, 197, "Steinbruch", "klein mitte")}${T(298, 86, "Tura", "klein mitte fett")}${T(298, 184, "Assuan", "klein mitte fett")}`);
            const z = zeile(el);
            const nimm = (i) => {
              setze($(s, "#i"), { class: `${i === 0 ? "fa" : "fp"} rand` }); setze($(s, "#a"), { class: `${i === 1 ? "fa" : "fc"} rand` }); setze($(s, "#c"), { class: `${i === 2 ? "fa" : "fp"} rand` });
              $$(s, ".st").forEach((r, j) => setze(r, { class: `${i === j ? "fa" : "fp"} rand st` })); setze($(s, "#w"), { d: O[i][2] });
              z.innerHTML = `<b>${O[i][0]}:</b> ${O[i][1]}`;
            };
            tippbar(s, ".o", nimm); nimm(0);
            zeile(el, "Tipp die drei Steinbrüche an. An der Wellenlinie ist ein langes Stück Nil ausgelassen.");
          },
        },
        {
          h: "Weite Wege fährt das Schiff",
          t: ["Über weite Strecken will niemand einen Schlitten ziehen. Zum Glück fließt der Nil an den Steinbrüchen vorbei. Ein Schiff voll Steine ist schwer, aber sein Gewicht trägt der Fluss.",
            "Das ist derselbe Gedanke wie am Anfang: Die Menschen ziehen, das Tragen übernimmt etwas anderes. Über künstliche Wasserwege kamen die Schiffe bis nahe an die Baustelle. Erst dort wurden die Steine wieder auf Schlitten gelegt."],
          g(el) {
            const s = bild(el, 340, 190, "Holzschiff am Nil wird mit Steinblöcken beladen", `<g class="zu"></g><g id="b"></g><path class="fb" d="M-4 130H344V196H-4Z"/><g id="u" class="blass"></g><path class="lt dick" d="M-4 130q11 -7 22 0t22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0 22 0"/>`);
            const z = zeile(el), rumpf = "M34 104Q48 122 72 122H268Q292 122 306 104L320 108Q306 158 262 158H78Q34 158 20 108Z";
            regler(el, { name: "Blöcke an Bord", min: 0, max: 12, wert: 3 }, (n) => {
              const tief = -14 + n * 1.9;
              const steine = Array.from({ length: n }, (_, i) => { const u = i < 7; return block(u ? 84 + i * 26 : 98 + (i - 7) * 26, u ? 122 : 101, 25, 20); }).join("");
              $(s, "#b").innerHTML = `<g transform="translate(0 ${tief.toFixed(1)})"><path class="lt fett" d="M170 122V24"/><path class="fp rand" d="M126 26H214Q222 48 214 70H126Q134 48 126 26Z"/>${mann(54, 120, { arm: "M0 -22L9 -16M0 -22L8 -12" })}${mann(286, 120, { arm: "M0 -22L-9 -16M0 -22L-8 -12" })}${steine}<path class="fa rand" d="${rumpf}"/></g>`;
              $(s, "#u").innerHTML = `<path class="fa" transform="translate(0 ${tief.toFixed(1)})" d="${rumpf}"/>`;
              z.innerHTML = n === 0 ? "Leer schwimmt das Schiff <b>hoch oben</b>." : `${n} ${n === 1 ? "Block" : "Blöcke"}, rund <b>${zahl(n * 2.5, n % 2)} Tonnen</b>. Das Schiff sinkt tiefer ein, aber es schwimmt.`;
            });
            zeile(el, "Schematisch. Gerechnet mit 2,5 Tonnen pro Block.");
          },
        },
      ],
      merk: "Niemand hat die Blöcke getragen. Man zog sie auf Schlitten über den Sand, am besten über feuchten. Steine von weiter weg kamen mit dem Schiff.",
      frage: { f: "Du willst am Strand eine schwere Kiste über trockenen Sand ziehen. Was hilft am meisten?", a: ["Den Sand davor ein wenig anfeuchten", "Die Kiste auf schmale Räder stellen", "Den Sand ganz unter Wasser setzen"], r: 0, w: "Feuchter Sand ist fest, es türmt sich kein Haufen auf. Schmale Räder sinken ein, und zu viel Wasser macht den Sand wieder weich." },
    },
    {
      titel: "Wie kamen die Steine hinauf?",
      schritte: [
        {
          h: "Der meiste Stein liegt weit unten",
          t: ["In Teil 1 sind die Steine auf Schlitten bis zur Baustelle gekommen. Jetzt müssen sie hinauf. Die Cheops-Pyramide war einmal rund 147 Meter hoch. Das klingt schlimmer, als es ist.",
            "Denn eine Pyramide ist unten breit und oben schmal. Nach dem ersten Fünftel der Höhe ist schon fast die Hälfte vom Stein verbaut. Bis ganz nach oben musste nur noch wenig."],
          g(el) {
            const m = 1.18, b = 192, mx = 136, H = 10.5, breit = (h) => 115 * m * (1 - h / 147);
            const s = bild(el, 340, 214, "Pyramide wächst Schicht für Schicht, daneben ein Balken für den verbauten Stein", `<path class="ld punktiert" d="M${mx - 115 * m} ${b}L${mx} ${b - 147 * m}L${mx + 115 * m} ${b}"/><g id="p" class="duenn"></g><path class="lt dick" d="M0 ${b}H336"/><rect x="292" y="30" width="30" height="${b - 30}" class="fp rand"/><rect id="v" x="292" width="30" class="fc rand"/>${T(307, 20, "Stein", "klein mitte")}${T(mx, 209, "Cheops-Pyramide", "klein mitte")}`);
            const z = zeile(el);
            regler(el, { name: "Schon gebaut", min: 0, max: 147, schritt: 1, wert: 29, text: (h) => `${h} Meter` }, (h) => {
              let o = ""; for (let y = 0, r = 0; y < h; y += H, r++) { const e = Math.min(h, y + H), w = breit(y), n = Math.max(1, Math.round(w / 9)), q = (2 * w) / n; o += `<path class="fc rand" d="M${mx - w} ${b - y * m}L${mx - breit(e)} ${b - e * m}H${mx + breit(e)}L${mx + w} ${b - y * m}Z"/>`; for (let i = 1; i < n; i++) { const x = mx - w + (i + (r % 2 ? 0 : 0.5)) * q; if (Math.abs(x - mx) < breit(e) - 1) o += `<path class="lt" style="stroke-width:.8" d="M${x.toFixed(1)} ${(b - y * m).toFixed(1)}V${(b - e * m).toFixed(1)}"/>`; } }
              const a = 1 - (1 - h / 147) ** 3, v = (b - 30) * a;
              $(s, "#p").innerHTML = o; setze($(s, "#v"), { y: b - v, height: Math.max(0.1, v) });
              z.innerHTML = h === 147 ? "Fertig. Für die oberste Hälfte der Höhe hat ein <b>Achtel</b> vom Stein gereicht." : `${Math.round((h / 147) * 100)} Prozent der Höhe, aber schon <b>${Math.min(99, Math.round(a * 100))} Prozent vom Stein</b>.`;
            });
            zeile(el, "Eigene Rechnung. Die Blöcke sind viel zu groß gezeichnet.");
          },
        },
        {
          h: "Schräg hinauf braucht weniger Kraft",
          t: ["Denk an eine Bergstraße. Gerade hinauf wäre der kürzeste Weg, aber mit dem Rad käme da kaum jemand hoch. Also führt die Straße schräg am Hang entlang. Sie ist länger, dafür ist jeder Meter leichter.",
            "Mit einem Steinblock ist es genauso. So eine schräge Bahn heißt <b>Rampe</b>. Je länger sie ist, desto flacher wird sie, und desto weniger Leute müssen ziehen. Der Preis dafür ist der weitere Weg."],
          g(el) {
            const H = 52, y0 = 92, s = bild(el, 340, 190, "Rampe mit Schlitten, darunter die nötigen Leute", `<g class="zu"></g><path id="r" class="fd rand"/><path id="o" class="fc rand"/><g id="b"></g><path class="lt dick" d="M-4 ${y0}H344"/>${T(8, 118, "So viele müssen ziehen:", "klein")}<g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Länge der Rampe", min: 70, max: 280, schritt: 5, wert: 90, text: (w) => `${zahl(Math.hypot(w, H) / H, 1)}-mal die Höhe` }, (w) => {
              const a = Math.atan(H / w), x0 = 300 - w, n = Math.round((1000 / 45) * (Math.sin(a) + 0.2 * Math.cos(a))), q = 0.5, bx = x0 + w * q, by = y0 - H * q;
              setze($(s, "#r"), { d: `M${x0} ${y0}L300 ${y0 - H}V${y0}Z` }); setze($(s, "#o"), { d: `M300 ${y0 - H}H350V${y0}H300Z` });
              $(s, "#b").innerHTML = `<g transform="translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${((-a * 180) / Math.PI).toFixed(1)})"><g transform="translate(-22 0) scale(.75)">${kufe(0, 0, 48)}${block(4, -8, 38, 28)}</g></g>`;
              $(s, "#m").innerHTML = Array.from({ length: n }, (_, i) => zieher(18 + i * 18.5, 176, 1.15)).join("");
              z.innerHTML = w < 130 ? `Kurz und steil: <b>${n} Leute</b> müssen ziehen.` : w < 210 ? `Länger und flacher: <b>${n} Leute</b> reichen.` : `Lang und flach: nur noch <b>${n} Leute</b>, dafür ist der Weg weit.`;
            });
            zeile(el, "Rechenbeispiel: ein Block mit 1 Tonne, jeder zieht so fest, als würde er 45 Kilo hochheben. Ein Teil geht für das Bremsen am Boden drauf.");
          },
        },
        {
          h: "Dass es Rampen gab, ist belegt",
          t: ["In Giseh hat man Reste von Rampen gefunden. Besonders spannend ist eine andere, weit weg im Steinbruch Hatnub. Sie ist ungefähr so alt wie die Cheops-Pyramide, ziemlich steil und hat an beiden Seiten Stufen mit Löchern für Holzpfosten.",
            "Wozu die Pfosten? Vermutlich hielten sie Seile. Lief ein Seil um einen Pfosten herum, konnten die Leute bergab gehen und trotzdem einen Schlitten bergauf ziehen. Dann hilft ihr eigenes Gewicht mit."],
          g(el) {
            const A = [24, 128], B = [300, 62], dx = 14, dy = 40, pf = [292, 84], ort = (q) => P(A, B, q);
            const stufen = Array.from({ length: 13 }, (_, i) => { const [x, y] = ort(i / 12); return `L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}${i < 12 ? `H${(ort((i + 1) / 12)[0] + dx).toFixed(1)}` : ""}`; }).join("").slice(1);
            const s = bild(el, 340, 206, "Steile Rampe mit Stufen und Pfosten, ein Schlitten wird hinaufgezogen", `<g class="zu"></g><path class="fd rand" d="M${A}L${B}H350V200H-6V${A[1]}Z"/><path class="fc rand" d="M${stufen}H350V210H-6V${A[1] + dy}Z"/>${[0.1, 0.37, 0.64].map((q) => { const [x, y] = ort(q); return `<ellipse cx="${x + 8}" cy="${y + 27}" rx="9" ry="4" class="fl"/>`; }).join("")}<path id="s1" class="lt dick"/><g id="b"></g><path class="fa rand" d="M${pf[0] - 7} ${pf[1] + 10}V${pf[1] - 42}H${pf[0] + 7}V${pf[1] + 10}Z"/><path class="lt dick" d="M${pf[0] - 7} ${pf[1] - 22}H${pf[0] + 7}M${pf[0] - 7} ${pf[1] - 17}H${pf[0] + 7}"/><path id="s2" class="lt dick"/><g id="m"></g>`);
            const z = zeile(el), w = (-Math.atan2(A[1] - B[1], B[0] - A[0]) * 180) / Math.PI;
            regler(el, { name: "Die Leute gehen", min: 0, max: 100, wert: 15, text: (v) => (v < 5 ? "noch oben" : v > 95 ? "ganz unten" : "bergab") }, (v) => {
              const q = 0.06 + v * 0.0062, [x, y] = ort(q), u = 0.84 - v * 0.0062;
              $(s, "#b").innerHTML = `<g transform="translate(${x.toFixed(1)} ${(y + 8).toFixed(1)}) rotate(${w.toFixed(1)})"><g transform="translate(-20 0) scale(.9)">${kufe(0, 0, 52)}${block(4, -8, 42, 32)}</g></g>`;
              setze($(s, "#s1"), { d: `M${(x + 38).toFixed(1)} ${(y - 12).toFixed(1)}L${pf[0]} ${pf[1] - 22}` });
              const leute = [0, 1, 2].map((i) => { const k = Math.floor(grenze(u - i * 0.085, 0, 0.99) * 12) / 12, [a, b] = ort(k + 0.04); return [a + dx, ort(k)[1] + dy]; });
              setze($(s, "#s2"), { d: `M${pf[0] - 7} ${pf[1] - 17}L${leute.map(([a, b]) => `${a.toFixed(1)} ${(b - 19).toFixed(1)}`).join("L")}` });
              $(s, "#m").innerHTML = leute.map(([a, b]) => `<g transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) scale(-1 1)">${zieher(0, 0, 1.1)}</g>`).join("");
              z.innerHTML = v < 5 ? "Das Seil läuft vom Schlitten um den Pfosten zu den Leuten." : v > 95 ? "Die Leute sind unten, der Stein ist <b>oben</b>." : "Die Leute gehen <b>bergab</b>, der Stein fährt <b>bergauf</b>.";
            });
            zeile(el, "Gefunden wurden Rampe, Stufen und Löcher (im Bild oval). Wie die Seile liefen und ob man es an der Pyramide auch so machte, ist Vermutung.");
          },
        },
        {
          h: "Wie die Rampen lagen, weiß niemand",
          t: ["Eine Straße auf einen Berg kann gerade hinaufführen, in Kehren oder als Spirale rundherum. Genau diese drei Ideen gibt es auch für die Rampen an der Pyramide. Tipp sie durch. Jede hat einen Haken.",
            "Warum man es nicht weiß? Rampen waren nur Hilfsbauten. Nach dem Bau kamen sie wieder weg, geblieben sind nur kleine Reste. Vielleicht hat man auch mehrere Arten gemischt. Das ist die große offene Frage beim Pyramidenbau."],
          g(el) {
            const A = [176, 20], L = [34, 166], V = [200, 202], R = [314, 150], kl = (q) => P(L, A, q), kv = (q) => P(V, A, q), kr = (q) => P(R, A, q), im = (u, h) => P(kl(h), kv(h), u);
            const pyr = `<path class="fc rand" d="M${A}L${L}L${V}Z"/><path class="fd rand" d="M${A}L${V}L${R}Z"/>`;
            const zick = [im(0.2, 0), im(0.85, 0.13), im(0.18, 0.27), im(0.84, 0.41), im(0.18, 0.55), im(0.82, 0.69), im(0.3, 0.82)];
            const spir = [[kl(0.02), kv(0.12), kr(0.23)], [kl(0.42), kv(0.52), kr(0.61)], [kl(0.74), kv(0.82), kr(0.88)]], wege = [[[[334, 134], [40, 105]]], [zick], spir];
            const G = [`<path class="fa rand" d="M40 105L334 134H44Z"/><path class="fc rand" d="M17 134L40 105L63 134Z"/><path class="lt dick" d="M4 134H337"/><path class="lt" d="M40 146V156M334 146V156M40 151H334"/>${T(187, 176, "fast 1,5 Kilometer", "klein mitte")}${T(187, 72, "Im richtigen Größenverhältnis", "klein mitte")}`,
              `${pyr}<path class="la sehrfett" d="${linie(zick)}"/>`, `${pyr}${spir.map((p) => `<path class="la sehrfett" d="${linie(p)}"/>`).join("")}`];
            const TX = ["Einfach zu bauen. Der Haken: Soll sie flach sein, wird sie <b>riesig</b>, und so viele Reste hat man bisher nicht gefunden.", "Spart Platz. Der Haken: Auch dafür gibt es <b>kaum Funde</b>.", "Die Pyramide trägt sie selbst. Der Haken: Sie <b>verdeckt die Kanten</b>, und die musste man beim Bauen ständig vermessen."];
            const s = bild(el, 340, 222, "Drei Ideen für den Verlauf der Rampen", `<g id="g"></g><g id="k" class="voll"><rect x="-8" y="-13" width="16" height="11" class="fp rand"/><path class="lt dick" d="M-11 0H11"/></g>`);
            const z = zeile(el); let art = 0, seit = 0, jetzt = 0;
            const mal = () => { const w = wege[art], q = ruhig() ? 0.4 : ((jetzt - seit) * (art ? 0.13 : 0.1) + 0.05) % 1, i = Math.min(w.length - 1, Math.floor(q * w.length)), [x, y] = auf(w[i], q * w.length - i); setze($(s, "#k"), { transform: `translate(${x.toFixed(1)} ${(y - 1).toFixed(1)})` }); };
            lauf(el, (t) => { jetzt = t; mal(); });
            wahl(el, ["Gerade", "Kehren", "Spirale"], (i) => { art = i; seit = jetzt; $(s, "#g").innerHTML = G[i]; mal(); z.innerHTML = TX[i]; });
            zeile(el, "Alle drei sind Vermutungen. Länge bei zehn Prozent Steigung: eigene Rechnung.");
          },
        },
        {
          h: "Ganz oben wird der Platz eng",
          t: ["Nahe der Spitze passt kaum noch eine Rampe hin. Dort könnte ein <b>Hebel</b> geholfen haben, also eine lange Stange. Drückst du das lange Ende hinunter, hebt das kurze Ende den Stein ein kleines Stück.",
            "Dann schiebt man Holz darunter und macht auf der anderen Seite weiter. So steigt der Stein Stück für Stück, ganz ohne Straße. Der Grieche Herodot hat Hebegeräte aus Holz beschrieben, allerdings erst rund 2.000 Jahre nach dem Bau."],
          g(el) {
            const y0 = 168, U = 12, s = bild(el, 340, 188, "Ein Steinblock wird mit Stangen und Holz eine Stufe höher gehoben", `<g class="zu"></g><path class="fp rand" d="M-6 ${y0 - 36}L14 ${y0 - 62}H326L346 ${y0 - 36}Z"/><path class="fp rand" d="M-6 ${y0 - 36}H346V${y0}H-6Z"/><path class="lt" d="M62 ${y0 - 36}V${y0}M134 ${y0 - 36}V${y0}M206 ${y0 - 36}V${y0}M278 ${y0 - 36}V${y0}"/><path class="fd rand" d="M-6 ${y0}H346V196H-6Z"/><g id="b"></g>`);
            const z = zeile(el);
            regler(el, { name: "Fortschritt", min: 0, max: 70, wert: 5, text: (w) => (w === 70 ? "oben" : w >= 60 ? "hinüberschieben" : Math.floor(w / 10) % 2 ? "rechts heben" : "links heben") }, (w) => {
              const f = Math.min(6, Math.floor(w / 10)), q = w / 10 - f, sl = Math.ceil(Math.min(f, 6) / 2), sr = Math.floor(Math.min(f, 6) / 2), li = f < 6 && f % 2 === 0, re = f < 6 && f % 2 === 1;
              const hl = sl * U + (li ? q * U : 0), hr = sr * U + (re ? q * U : 0), x1 = 126, x2 = 214, schub = f === 6 ? q : 0;
              const holz = (x, n) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y0 - (i + 1) * U}" width="24" height="${U}" class="fa rand"/>`).join("");
              const hebel = (an, dir, n, h) => { const tx = dir < 0 ? x1 + 6 : x2 - 6, fx = tx + dir * 22, fy = y0 - n * U - U, ty = y0 - h, k = (fy - ty) / 22, ex = fx + dir * 62, ey = fy + k * 62; if (!an) return mann(fx + dir * 56, y0, { s: 1.25 }); const my = Math.min(y0, ey + 32); return `<path class="fd rand" d="M${fx - 9} ${y0}L${fx} ${fy + 3}L${fx + 9} ${y0}Z"/><path class="lt fett" d="M${tx} ${ty}L${ex} ${ey}"/>${mann(ex - dir * 4, y0, { s: 1.25, arm: `M0 -21L-4 ${((ey - y0) / 1.25).toFixed(1)}M0 -21L4 ${((ey - y0) / 1.25).toFixed(1)}` })}`; };
              const stein = `<path class="fc rand" d="M${x1} ${y0 - hl}L${x2} ${y0 - hr}L${x2 - (hl - hr) * 0.5} ${y0 - hr - 48}L${x1 - (hl - hr) * 0.5} ${y0 - hl - 48}Z"/>`;
              $(s, "#b").innerHTML = `<g transform="translate(0 ${(-schub * 16).toFixed(1)})">${stein}</g>${holz(x1 + 4, sl)}${holz(x2 - 28, sr)}${hebel(li, -1, sl, hl)}${hebel(re, 1, sr, hr)}`;
              z.innerHTML = w === 70 ? "Geschafft: Der Stein liegt <b>eine Stufe höher</b>." : f === 6 ? "Hoch genug. Jetzt wird er auf die Stufe <b>geschoben</b>." : q === 0 && f ? "Holz ist darunter. Jetzt kommt die <b>andere Seite</b> dran." : `Die Stange hebt den Stein <b>${li ? "links" : "rechts"}</b> ein Stück an.`;
            });
            zeile(el, "So könnte es gewesen sein. Sicher belegt ist es nicht.");
          },
        },
      ],
      merk: "Hinauf ging es über Rampen, denn schräg braucht weniger Kraft. Wie die Rampen genau lagen, ist bis heute offen. Ganz oben halfen vielleicht Hebel.",
      frage: { f: "Du baust eine Rampe zu einer Bühne. Die Höhe bleibt gleich, aber du machst die Rampe doppelt so lang. Was ändert sich?", a: ["Es braucht mehr Kraft, weil der Weg länger ist", "Es braucht weniger Kraft, aber mehr Weg", "Es bleibt gleich, weil die Höhe gleich ist"], r: 1, w: "Die längere Rampe ist flacher, darum ist jeder Meter leichter. Dafür sind es mehr Meter. Genau wie bei der Bergstraße." },
    },
    {
      titel: "Wer hat das gebaut?",
      schritte: [
        {
          h: "Neben der Baustelle lag eine Stadt",
          t: ["Viele denken bei den Pyramiden an ein Heer von Sklaven. Schauen wir, ob das stimmt, und denken wir an eine große Baustelle von heute. Wer dort lange arbeitet, braucht ein Bett und etwas zu essen. So etwas hinterlässt Spuren.",
            "Genau die hat man in Giseh ausgegraben, gleich bei den drei großen Pyramiden: eine ganze Stadt. Sie hatte lange Häuser, vermutlich Schlafsäle für die Arbeiter, und Bäckereien. Bauleute wohnten also gleich neben der Arbeit."],
          g(el) {
            const haus = (y) => `<path class="fc rand" d="M20 ${y}H190V${y + 30}H20Z"/><path class="fp rand" d="M26 ${y + 6}H184V${y + 24}H26Z"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${33 + i * 25}" y="${y + 9}" width="17" height="11" rx="3" class="fa rand"/>`).join("")}`;
            const s = bild(el, 340, 204, "Ausgrabung von oben, unter dem Sand kommen Häuser und eine Bäckerei hervor", `<g class="zu"></g>${pyramide(70, 40, 40, 34)}${pyramide(150, 40, 34, 28)}<rect x="-4" y="56" width="348" height="156" class="fd"/><path class="lt dick" d="M-4 56H344"/>${[68, 110, 152].map(haus).join("")}<path class="fc rand" d="M214 76H326V176H214Z"/><path class="fp rand" d="M221 83H319V169H221Z"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${242 + (i % 3) * 28}" cy="${108 + Math.floor(i / 3) * 36}" r="11" class="fb rand"/><circle cx="${242 + (i % 3) * 28}" cy="${108 + Math.floor(i / 3) * 36}" r="5" class="fc rand"/>`).join("")}<g id="d"></g>`);
            const z = zeile(el);
            regler(el, { name: "Ausgraben", min: 0, max: 100, wert: 35, text: (w) => (w === 0 ? "noch nichts" : w === 100 ? "fertig" : `${w} %`) }, (w) => {
              const x = -12 + w * 3.66;
              $(s, "#d").innerHTML = w === 100 ? "" : `<path class="fd rand" d="M${x} 57Q${x + 12} 76 ${x + 2} 96T${x + 4} 136T${x} 176T${x + 4} 212H352V57Z"/>${Array.from({ length: 9 }, (_, i) => { const a = 20 + i * 37; return a > x + 20 ? `<path class="ld" d="M${a - 9} ${82 + ((i * 47) % 110)}q5 -4 9 0t9 0"/>` : ""; }).join("")}${x < 322 ? mann(x + 14, 128, { s: 1.2, k: "a", arm: "M0 -21L-9 -14M0 -21L-6 -9" }) + `<path class="lt dick" d="M${x + 11} 104L${x - 7} 132"/>` : ""}`;
              z.innerHTML = w < 8 ? "Nur <b>Sand</b>. Schieb den Regler." : w < 55 ? "Lange, schmale Häuser mit <b>Platz zum Schlafen</b>." : w < 92 ? "Daneben taucht noch ein Gebäude auf." : "In der <b>Bäckerei</b> stehen noch die Brotformen.";
            });
            zeile(el, "Schematischer Plan. Sicher gehört die Stadt zu den zwei Pyramiden, die nach der von Cheops gebaut wurden. Ob sie bei seiner schon stand, ist nicht sicher.");
          },
        },
        {
          h: "Der Abfall verrät den Speiseplan",
          t: ["Auf jeder Baustelle gibt es eine Jause. Was hier auf den Tisch kam, sieht man am Abfall: viele Knochen, Reste von Fischen und Formen zum Brotbacken. Das Fleisch hätte für mehrere tausend Menschen gereicht, sogar jeden Tag.",
            "Viele Rinder waren jung, also bestes Fleisch. Für den Ausgräber Mark Lehner spricht das gegen Sklaven. Dazu passt noch ein Fund: Die Arbeiter bekamen einen eigenen Friedhof, ganz in der Nähe der Pyramiden."],
          g(el) {
            const TX = ["<b>Rinderknochen:</b> Viele stammen von jungen Tieren. Das ist das beste Fleisch.", "<b>Brotform aus Ton:</b> Darin wurde Brot gebacken, und zwar in großen Mengen.", "<b>Fischgräten:</b> Auch Fisch stand am Speiseplan. Der Nil ist ja gleich daneben."];
            const s = bild(el, 340, 190, "Drei Funde im Sand: Knochen, Brotform und Fischgräten", `<g class="zu"></g><path class="fd" d="M-4 30Q60 18 130 30T344 26V196H-4Z"/><path class="lt dick" d="M-4 30Q60 18 130 30T344 26"/>
              <g class="o"><rect x="8" y="48" width="104" height="128" fill="none" pointer-events="all"/><ellipse cx="60" cy="112" rx="50" ry="56" class="fp h"/><path class="fp rand f" d="M36 148C24 156 14 142 24 134C14 124 30 114 38 126L74 82C66 70 80 58 88 70C100 64 108 80 96 86C100 98 84 102 80 94L46 134C52 144 44 154 36 148Z"/></g>
              <g class="o"><rect x="118" y="48" width="104" height="128" fill="none" pointer-events="all"/><ellipse cx="170" cy="112" rx="50" ry="56" class="fp h"/><path class="fp rand f" d="M136 82Q134 74 142 74H198Q206 74 204 82L186 146Q170 158 154 146Z"/><ellipse cx="170" cy="79" rx="30" ry="8" class="fl"/><path class="lt" d="M148 104H192M152 120H188"/></g>
              <g class="o"><rect x="228" y="48" width="104" height="128" fill="none" pointer-events="all"/><ellipse cx="280" cy="112" rx="50" ry="56" class="fp h"/><path class="lt fett" d="M262 112H314M272 98V126M284 94V130M296 99V125"/><path class="fp rand f" d="M262 94Q236 96 236 112Q236 128 262 130Q268 112 262 94Z"/><circle cx="250" cy="108" r="4" class="fl"/><path class="fp rand f" d="M312 112L326 96V128Z"/></g>`);
            const z = zeile(el);
            const nimm = (i) => { $$(s, ".o").forEach((g, j) => { setze($(g, ".h"), { opacity: i === j ? 1 : 0 }); $$(g, ".f").forEach((f) => setze(f, { class: `${i === j ? "fc" : "fp"} rand f` })); }); z.innerHTML = TX[i]; };
            tippbar(s, ".o", nimm); nimm(0);
            zeile(el, "Tipp die Funde an. Schematisch gezeichnet.");
          },
        },
        {
          h: "Ein fixes Team und viele Aushilfen",
          t: ["Auf einer großen Baustelle bleiben die Fachleute, die Aushilfen wechseln. So stellt man es sich auch hier vor. Ein Teil war vermutlich das ganze Jahr da. Die vielen Helfer kamen nur für eine Weile und gingen dann wieder heim.",
            "Ganz freiwillig war das wohl nicht. Fast alle schuldeten damals jemandem, der über ihnen stand, einen Teil ihrer Arbeit. Das war eine Pflicht. Sklaven waren sie nach heutigem Stand trotzdem nicht."],
          g(el) {
            const X = [62, 170, 278], K = ["b", "c", "d"];
            const s = bild(el, 340, 222, "Baustelle mit fixem Team, darunter drei Dörfer, aus denen Helfer kommen und gehen", `<g class="zu"></g>${pyramide(46, 78, 40, 62)}<path class="lt dick" d="M-4 96H344"/>${T(334, 18, "Baustelle", "klein ende")}${X.map((x) => `<path class="fp rand" d="M${x - 50} 212V180H${x - 20}V212Z"/><path class="fl" d="M${x - 40} 212v-16h10v16Z"/>`).join("")}<path class="lt dick" d="M-4 212H344"/>${T(334, 136, "Dörfer", "klein ende")}<g id="m"></g>${[112, 136].map((x) => mann(x, 96, { k: "a", s: 1.3, arm: "M0 -22L8 -15M0 -22L7 -11" })).join("")}`);
            const z = zeile(el);
            regler(el, { name: "Ein Jahr", min: 0, max: 12, schritt: 0.5, wert: 1, text: (w) => `Monat ${Math.min(12, Math.floor(w) + 1)}` }, (w) => {
              const da = (g) => { const ab = g * 4, bis = ab + 4; const rein = g ? grenze(w - ab + 0.5, 0, 1) : 1, raus = g < 2 ? grenze(w - bis + 0.5, 0, 1) : 0; return rein - raus; };
              $(s, "#m").innerHTML = X.flatMap((x, g) => [0, 1, 2, 3].map((i) => { const d = da(g), a = [x - 6 + i * 16, 212], b = [180 + i * 24, 96], [mx, py] = P(a, b, d), px = mx + (w < g * 4 + 2 ? 14 : -44) * Math.sin(d * Math.PI); return mann(px.toFixed(1), py.toFixed(1), { k: K[g], s: mix(1, 1.3, d) }); })).join("");
              const g = Math.min(2, Math.floor(w / 4)), wechsel = w === 4 || w === 8;
              z.innerHTML = wechsel ? "<b>Ablöse:</b> Die einen gehen heim, die nächsten kommen." : `Die Helfer aus dem <b>${["ersten", "zweiten", "dritten"][g]} Dorf</b> sind dran. Die zwei Fachleute bleiben.`;
            });
            zeile(el, "Vereinfachtes Beispiel. Wie oft wirklich gewechselt wurde, weiß man nicht genau.");
          },
        },
        {
          h: "Einer hat Tagebuch geführt",
          t: ["Auf Baustellen schreibt man mit, was jeden Tag passiert. Das tat auch Merer. Er führte eine Schiffsmannschaft von rund vierzig Leuten und schrieb auf <b>Papyrus</b>, eine Art Papier aus einer Wasserpflanze.",
            "2013 wurden seine rund 4.500 Jahre alten Notizen am Roten Meer gefunden. Darin steht, wie sie hellen Kalkstein über den Nil nach Giseh brachten, zwei- bis dreimal in zehn Tagen. Fahr eine Tour mit."],
          g(el) {
            const W = [[238, 158], [231, 116], [222, 88], [140, 86]], tag = [[0, 1, "Steine laden in Tura."], [0.55, 1, "Mit voller Ladung los. Übernachten auf halbem Weg."], [1, 1, "Ankunft in Giseh, die Steine kommen an Land."], [0, 0, "Leer zurück nach Tura."]];
            const s = bild(el, 340, 214, "Karte mit Nil, Merers Schiff fährt zwischen Tura und Giseh", `<g class="zu"></g>${land}${pyramide(70, 96, 54, 74)}${T(70, 128, "Giseh", "klein mitte fett")}${felsen(302, 158)}${T(302, 196, "Tura", "klein mitte fett")}<g id="l"></g><g id="b"></g>`);
            const z = zeile(el); let ziel = 0, ist = 0, alt = 0, voll = 1, r = 0;
            const boot = () => { const [x, y] = auf(W, ist), da = ziel === 1 && ist > 0.97; $(s, "#b").innerHTML = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${schiff(voll && !da)}</g>`; $(s, "#l").innerHTML = Array.from({ length: (r + (da ? 1 : 0)) * 2 }, (_, k) => block(122 + k * 17, 114, 16, 13)).join(""); };
            lauf(el, (t) => { const d = Math.min(0.05, t - alt); alt = t; if (Math.abs(ziel - ist) > 0.002) { ist += Math.sign(ziel - ist) * Math.min(Math.abs(ziel - ist), d * 0.8); boot(); } });
            regler(el, { name: "Tag", min: 1, max: 8, wert: 1, text: (w) => `${w}` }, (w) => {
              const i = (w - 1) % 4; r = Math.floor((w - 1) / 4) + (i > 2 ? 1 : 0); ziel = tag[i][0]; voll = tag[i][1]; if (ruhig()) ist = ziel; boot();
              z.innerHTML = `<b>Tag ${w}:</b> ${tag[i][2]}`;
            });
            zeile(el, "Nach Merers Notizen vereinfacht. Grobe Karte, nicht maßstäblich.");
          },
        },
        {
          h: "Es dauerte wohl ein halbes Arbeitsleben",
          t: ["Merers Notizen stammen ungefähr aus dem 26. und 27. Jahr von König Cheops. Da lieferte er noch immer Steine. Der Bau dauerte also wahrscheinlich länger als zwanzig Jahre. Genau weiß man es nicht.",
            "Bei 25 Jahren wären das rund 250 Blöcke an jedem einzelnen Tag. Das geht nur, wenn Nachschub, Essen und Ablöse verlässlich klappen. Wie auf jeder großen Baustelle war das eigentliche Kunststück die Organisation."],
          g(el) {
            const mx = 200, b = 190, H = 168, B = 130, s = bild(el, 340, 204, "Pyramide wächst über die Jahre, daneben wird ein Kind erwachsen", `<g class="zu"></g><path class="ld punktiert" d="M${mx - B} ${b}L${mx} ${b - H}L${mx + B} ${b}"/><path id="p" class="fc rand"/><path id="f" class="lt"/><path class="lt dick" d="M-4 ${b}H344"/><g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Baujahr", min: 0, max: 25, wert: 4, text: (j) => `${j}` }, (j) => {
              const h = 1 - Math.cbrt(1 - j / 25), w = (q) => B * (1 - q), n = Math.floor(h * 12 + 0.001); let d = "";
              for (let i = 1; i <= n; i++) if (i / 12 < h - 0.01) d += `M${mx - w(i / 12)} ${b - (H * i) / 12}H${mx + w(i / 12)}`;
              setze($(s, "#p"), { d: h ? `M${mx - B} ${b}L${mx - w(h)} ${b - H * h}H${mx + w(h)}L${mx + B} ${b}Z` : "M0 0" }); setze($(s, "#f"), { d: d || "M0 0" });
              const alter = 6 + j, gr = alter < 18 ? mix(1.15, 2.1, (alter - 6) / 12) : 2.1;
              $(s, "#m").innerHTML = mann(34, b, { s: gr, k: "a", arm: j === 25 ? "M0 -22L-9 -32M0 -22L9 -32" : undefined });
              z.innerHTML = j === 0 ? "Der Bau beginnt. Das Kind ist <b>6 Jahre</b> alt." : j === 25 ? "Fertig. Das Kind von damals ist jetzt <b>31</b>." : `Nach ${j} ${j === 1 ? "Jahr" : "Jahren"}: ${j * 4} Prozent vom Stein sind verbaut. Das Kind ist jetzt <b>${alter}</b>.`;
            });
            zeile(el, "Rechenbeispiel mit 25 Jahren und jedes Jahr gleich viel Stein.");
          },
        },
      ],
      paare: [["Schlitten", "Gleitet im Sand, wo ein Rad einsinkt"], ["Rampe", "Spart Kraft, macht aber den Weg länger"], ["Merer", "Schrieb ein Tagebuch über Steintransporte"], ["Hatnub", "Hier fand man eine steile Rampe mit Stufen"]],
      merk: "Gebaut haben nach heutigem Stand Fachleute und wechselnde Helfer, die Arbeit schuldeten, und kein Sklavenheer. Dafür sprechen ihre Stadt, ihr Essen und ihre Gräber.",
      frage: { f: "Was spricht am ehesten gegen ein Heer von Sklaven?", a: ["Der Bau hat sehr viele Jahre gedauert", "Ein Teil der Steine kam mit dem Schiff", "Die Arbeiter bekamen gutes Fleisch"], r: 2, w: "Wer bestes Fleisch und einen eigenen Friedhof bekommt, wird geschätzt. Dauer und Schiffe sagen dagegen nichts darüber, ob jemand zur Arbeit gezwungen wurde." },
    },
  ],
  quellen: [
    ["National Geographic: Giza Pyramids", "https://www.nationalgeographic.com/history/article/giza-pyramids"],
    ["Universität Amsterdam: Nasser Sand", "https://iop.uva.nl/content/news/2014/00/prl-egyptian-pyramids.html"],
    ["Wikipedia: Egyptian pyramid construction techniques", "https://en.wikipedia.org/wiki/Egyptian_pyramid_construction_techniques"],
    ["Scientific American: Rampe von Hatnub", "https://www.scientificamerican.com/article/a-ramp-contraption-may-have-been-used-to-build-egypts-great-pyramid/"],
    ["Harvard Magazine: Who Built the Pyramids?", "https://www.harvardmagazine.com/2003/07/who-built-the-pyramids-html"],
    ["AERA: The Lost City of the Pyramids", "https://www.aeraweb.org/lost-city/"],
    ["Wikipedia: Diary of Merer", "https://en.wikipedia.org/wiki/Diary_of_Merer"],
    ["Wikipedia: Stephansdom, Höhe 136 Meter", "https://en.wikipedia.org/wiki/St._Stephen%27s_Cathedral,_Vienna"],
    ["Blöcke pro Tag, Stein je Höhe, Leute an der Rampe und Rampenlänge: eigene Rechnung", ""],
  ],
};
