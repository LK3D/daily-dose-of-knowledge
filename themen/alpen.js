import { $, bild, zeile, regler, wahl, setze, kurve, pfeil, wuerfel, zahl, grenze, T } from "../grafik.js";

export const karte = {
  id: "alpen", kat: "weltall", titel: "Wie sind die Alpen entstanden?", kurz: "Alpen",
  deckel: `<path class="fd rand" d="M112 176L152 72L196 176Z"/><path class="fb rand" d="M8 176L92 22L176 176Z"/><path class="fc rand" d="M34 176Q66 116 80 86Q92 62 104 86Q118 116 150 176Z"/><path class="fa rand" d="M60 176Q76 144 84 126Q92 110 100 126Q108 144 124 176Z"/><path class="fp rand" d="M92 22L116 66L103 60L93 72L82 60L68 66Z"/>`,
};

/* ---- Bausteine, die in mehreren Bildern gleich aussehen ----
   Meer und Meeresboden fb, Kalk fp, Europa fd, Adria fc, zähes Gestein in der Tiefe fnacht, Eis und Wasser fb, die Muschel fa */
const muschel = (x, y, k = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k})"><path class="fa rand voll" d="M0 11L-13 0A13 12 0 0 1 13 0Z"/><path class="lt" d="M0 9V-10M-1 9L-7 -7M1 9L7 -7"/></g>`;
const koralle = (x, y, k = 1) => `<path class="lc fett" d="M${x} ${y}V${y - 22 * k}M${x} ${y - 8 * k}L${x - 9 * k} ${y - 20 * k}M${x} ${y - 6 * k}L${x + 9 * k} ${y - 17 * k}"/>`;
const vieleck = (p) => `M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
const mix = (a, b, q) => a + (b - a) * q;

export default {
  einstieg: "Am Dachstein stecken Muscheln im Fels, fast 3.000 Meter über dem Meer. Hinaufgetragen hat sie niemand. Wie kommen sie dann dorthin?",
  schaetz: { f: "Wenn alle Gletscher und Eisschilde der Erde schmelzen: Um wie viele Meter steigt das Meer?", min: 0, max: 1000, schritt: 10, r: 70, e: "Meter", w: "Rund 70 Meter. Bis zum Gipfel vom Dachstein fehlen dann noch mehr als 2.900. Das Meer allein kann die Muscheln also nicht hinaufgebracht haben." },
  teile: [
    {
      titel: "Wieso liegen Muscheln am Gipfel?",
      schritte: [
        {
          h: "Die Muschel steckt mitten im Stein",
          t: ["Wer am Dachstein genau schaut, findet im hellen Fels die Umrisse von Muscheln. Sie liegen nicht lose herum, sie sind vom Stein ganz umschlossen.",
            "Das ist der wichtigste Hinweis. In einen fertigen Stein kommt keine Muschel mehr hinein. Sie muss also schon da gewesen sein, als der Stein entstanden ist. Die Frage heißt daher: Wie entsteht ein Stein rund um eine Muschel?"],
          g(el) {
            const s = bild(el, 340, 190, "Ein Felsblock, dessen vordere Hälfte sich wegschieben lässt", `<g class="zu"></g><path class="fd" d="M0 190V120L60 60L96 92L160 14L214 84L256 50L340 130V190Z"/><path class="fp rand" d="M104 176L88 128L112 82L170 66L226 84L250 132L234 176Z"/><path class="ld dick" d="M116 104L150 92M196 158L226 148M112 150L134 160"/>${muschel(170, 126, 2.5)}<g id="v"><path class="fp rand" d="M104 176L88 128L112 82L170 66L226 84L250 132L234 176Z"/><path class="ld dick" d="M110 130L142 108L176 118M160 152L204 140L230 150"/></g>`);
            const z = zeile(el);
            regler(el, { name: "Stein spalten", min: 0, max: 100, wert: 0, text: () => "" }, (w) => { setze($(s, "#v"), { transform: `translate(${-w * 1.9} ${w * 0.1}) rotate(${-w * 0.12} 170 176)` }); z.innerHTML = w < 15 ? "Von außen schaut er aus wie jeder andere Stein." : w < 60 ? "Der Stein geht auf, und innen kommt etwas zum Vorschein." : "Die Muschel war <b>rundherum eingeschlossen</b>."; });
          },
        },
        {
          h: "Kalk steckt unsichtbar im Wasser",
          t: ["Schau in einen alten Wasserkocher. Am Boden klebt eine weiße Kruste. Das ist <b>Kalk</b>. Er war vorher schon im Wasser, nur so fein aufgelöst, dass du ihn nicht sehen konntest.",
            "Auch im Meer ist Kalk gelöst. Muscheln und Korallen holen ihn heraus und bauen damit ihre harten Schalen. Eine Muschelschale ist also aus demselben Stoff wie die Kruste im Wasserkocher."],
          g(el) {
            const r = wuerfel(11), P = Array.from({ length: 26 }, () => [r(), r()]);
            const s = bild(el, 340, 190, "Kalk setzt sich im Wasserkocher ab oder wird im Meer zur Muschelschale", `<g class="zu"></g><g id="b"></g>`);
            const z = zeile(el);
            let meer = 0, q = 0.2;
            const mal = () => {
              const punkte = (x, y, zx, zy) => `<g class="voll">${P.map(([a, b], i) => { const p = grenze((q - (i * 0.8) / 26) / 0.2, 0, 1), X = x(a, b), Y = y(b); return p >= 1 ? "" : `<circle cx="${mix(X, zx(X), p).toFixed(1)}" cy="${mix(Y, zy, p).toFixed(1)}" r="4" class="fp rand"/>`; }).join("")}</g>`;
              const R = (y) => (12 * (y - 30)) / 146, k = 2 + 20 * q;
              $(s, "#b").innerHTML = meer
                ? `<rect width="340" height="190" class="fb"/><path class="fd rand" d="M-4 168Q90 158 170 166T344 162V194H-4Z"/>${koralle(50, 166, 1.5)}${koralle(296, 166, 1.2)}${punkte((a) => 20 + a * 300, (b) => 14 + b * 118, () => 170, 140)}${muschel(170, 168 - (0.5 + 2.1 * q) * 11, 0.5 + 2.1 * q)}`
                : `<path class="lt sehrfett" d="M222 48Q276 50 268 100Q264 136 232 138"/><path class="fd rand" d="M112 42L82 30L107 84Z"/><path class="fd rand" d="M112 30H222L234 176H100Z"/><path class="fb" d="${vieleck([[112 - R(58), 58], [222 + R(58), 58], [232, 174], [102, 174]])}"/>${punkte((a, b) => 116 + a * 102, (b) => 68 + b * 80, (X) => X, 174 - k)}<path class="fp rand" d="${vieleck([[112 - R(176 - k), 176 - k], [222 + R(176 - k), 176 - k], [234, 176], [100, 176]])}"/><path class="lt dick" d="M150 24H184"/>`;
              z.innerHTML = meer ? (q < 0.9 ? "Die Muschel holt Kalk aus dem Wasser, ihre <b>Schale wächst</b>." : "Aus unsichtbarem Kalk ist eine <b>feste Schale</b> geworden.") : q < 0.9 ? "Beim Kochen setzt sich Kalk ab, die <b>Kruste wächst</b>." : "Aus unsichtbarem Kalk ist eine <b>feste Kruste</b> geworden.";
            };
            wahl(el, ["Wasserkocher", "Meer"], (i) => { meer = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 3, text: () => "" }, (w) => { q = w / 10; mal(); });
            zeile(el, "Die kleinen Punkte sind der gelöste Kalk. In echt siehst du sie nicht.");
          },
        },
        {
          h: "Aus losen Schalen wird Stein",
          t: ["Stirbt das Tier, bleibt die Schale am Meeresboden liegen. Viele zerbröseln zu Kalkschlamm, manche bleiben ganz. Jahr für Jahr kommt oben etwas dazu und drückt auf das, was unten liegt.",
            "Dabei wird das Wasser zwischen den Körnern herausgepresst. In den Lücken setzt sich Kalk ab, wie im Wasserkocher, und klebt alles zusammen. So wird aus Schlamm fester <b>Kalkstein</b>, und die ganze Muschel steckt mittendrin."],
          g(el) {
            const r = wuerfel(5), K = Array.from({ length: 55 }, () => 11 + r() * 5);
            const s = bild(el, 340, 200, "Körner am Meeresboden werden zusammengedrückt und verklebt", `<g class="zu"></g><rect width="340" height="200" class="fb"/><g id="b"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 0, text: (w) => (w === 0 ? "am Anfang" : w < 10 ? "viel später" : "fertig") }, (w) => {
              const q = w / 10, sp = 31 - 8 * q, oben = 200 - 5 * sp, last = 74 * q;
              const korn = K.map((k, i) => { const a = i % 11, b = Math.floor(i / 11); return (b === 2 && a > 3 && a < 7) || (b === 1 && a === 5) ? "" : `<ellipse cx="${(a * 33 + (b % 2) * 16).toFixed(0)}" cy="${(200 - (b + 0.5) * sp).toFixed(1)}" rx="${(k * (1 + 0.12 * q)).toFixed(1)}" ry="${(k * (1 - 0.18 * q)).toFixed(1)}" class="fp rand"/>`; }).join("");
              $(s, "#b").innerHTML = `<rect y="${oben}" width="340" height="${5 * sp}" class="fp" opacity="${q}"/>${korn}${muschel(173, 200 - 2.35 * sp, 2)}${w ? `<rect x="-4" y="${oben - last}" width="348" height="${last}" class="fd rand"/>${Array.from({ length: Math.floor(last / 18) }, (_, i) => `<path class="ld" d="M0 ${(oben - 16 - i * 18).toFixed(1)}H340"/>`).join("")}${last > 26 ? pfeil(110, oben - last + 6, 110, oben - 5, "lt fett", 11) + pfeil(230, oben - last + 6, 230, oben - 5, "lt fett", 11) : ""}` : ""}`;
              z.innerHTML = w === 0 ? "Lose Körner, dazwischen ist <b>Wasser</b>." : w < 10 ? "Von oben drückt immer mehr Gewicht. Die Lücken werden <b>enger und verkleben</b>." : "Keine Lücken mehr: Das ist jetzt <b>Kalkstein</b>.";
            });
            zeile(el, "Stark vergrößert und vereinfacht. Die Pfeile zeigen das Gewicht von oben.");
          },
        },
        {
          h: "Der Boden sinkt, der Kalk wächst nach",
          t: ["Am Dachstein ist der Kalk stellenweise mehr als einen Kilometer dick. Die Tiere lebten aber in seichtem, warmem Wasser. Wie passt das zusammen?",
            "Der Meeresboden ist langsam abgesunken, weil die Erdhülle dort auseinandergezogen wurde. Oben haben die Tiere den Platz gleich wieder aufgefüllt. So blieb das Meer seicht, und darunter wurde der Kalk immer dicker. Das ist über 200 Millionen Jahre her."],
          g(el) {
            const s = bild(el, 340, 212, "Der Meeresboden sinkt, oben wächst neuer Kalk nach", `<g class="zu"></g><rect y="24" width="340" height="188" class="fb"/><path class="lt" d="${kurve((x) => 24 + 2.5 * Math.sin(x / 11), 0, 340)}"/><g id="k"></g>${koralle(70, 62)}${koralle(196, 62, 0.8)}${muschel(112, 54, 0.7)}${muschel(156, 54, 0.6)}<g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 25, wert: 4, text: (w) => (w === 1 ? "1 Mio. Jahre" : `${w} Mio. Jahre`) }, (w) => {
              const d = 14 + w * 4.6, u = 62 + d; let o = "";
              for (let y = u - 16; y > 64; y -= 16) o += `<path class="ld dick" d="M44 ${y.toFixed(1)}H236"/>`;
              $(s, "#k").innerHTML = `<path class="fp rand" d="M30 ${u}L40 62H240L250 ${u}Z"/>${o}${muschel(140, u - 7, 0.6)}<rect x="-4" y="${u}" width="348" height="200" class="fd rand"/>${pfeil(16, u - 26, 16, u - 3, "lt dick", 8)}`;
              $(s, "#m").innerHTML = w > 3 ? `<path class="lt dick" d="M258 62H270M264 62V${u}M258 ${u}H270"/>${T(276, 62 + d / 2 + 5, w * 60 < 1000 ? `${w * 60} m` : `${zahl((w * 60) / 1000, 1)} km`, "fett")}` : "";
              z.innerHTML = w < 4 ? "Seichtes Meer, der erste Kalk liegt am Boden." : w < 22 ? "Die unterste Muschel <b>sinkt mit dem Boden</b>, oben wachsen neue nach." : "Ein <b>dickes Kalkpaket</b>, und das Meer ist noch immer seicht.";
            });
            zeile(el, "Vereinfacht, mit gleichmäßigen 60 Metern pro Million Jahre gerechnet.");
          },
        },
        {
          h: "Nicht das Meer war oben, der Stein war unten",
          t: ["Vielleicht ist das Meer einfach einmal bis zum Gipfel gestanden? Dafür gibt es nicht genug Wasser. Selbst wenn alles Eis der Erde schmilzt, steigt das Meer nur um rund 70 Meter.",
            "Es war also umgekehrt: Der Gipfel von heute ist ein Stück Meeresboden von damals. Das Wasser ist nicht hinauf, der Stein ist hinauf. Was ihn gehoben hat, kommt in Teil 2."],
          g(el) {
            const s = bild(el, 340, 204, "Eis schmilzt, das Meer steigt nur ein wenig, der Berg ist viel höher", `<g class="zu"></g><g id="w"></g><path class="fp rand" d="M136 210L164 150L182 158L218 84L232 98L262 26L292 104L304 92L344 170V210Z"/>${muschel(262, 44, 0.8)}<path class="fd rand" d="M-4 210V168H96L112 210Z"/><g id="e"></g><g id="p"></g>${T(222, 20, "2.995 m", "ende fett")}`);
            const z = zeile(el);
            regler(el, { name: "Eis schmelzen", min: 0, max: 100, schritt: 10, wert: 0, text: (w) => `${w} %` }, (w) => {
              const q = w / 100, y = 184 - 3.7 * q, h = 74 * (1 - q);
              $(s, "#w").innerHTML = `<rect x="-4" y="${y}" width="348" height="40" class="fb"/><path class="lt" d="M100 ${y}H150"/>`;
              $(s, "#e").innerHTML = h > 3 ? `<path class="fb rand" d="M8 168V${168 - h}Q46 ${158 - h} 84 ${168 - h}V168Z"/>${h > 30 ? T(46, 172 - h / 2, "Eis", "mitte aufb") : ""}` : "";
              $(s, "#p").innerHTML = pfeil(122, y - 4, 122, 34, "ld dick", 9);
              z.innerHTML = w === 0 ? "Schmilz das Eis und schau, wie weit das Meer hinaufkommt." : w < 100 ? `Das Meer steigt um <b>${Math.round(70 * q)} Meter</b>. Man sieht es kaum.` : "Alles Eis ist weg: <b>70 Meter</b>. Zur Muschel fehlen noch mehr als 2.900.";
            });
            zeile(el, "Meer und Berg im selben Maßstab, das Eis nur als Zeichen.");
          },
        },
      ],
      merk: "Viele Alpengipfel bestehen aus Kalkstein. Er ist am Boden eines seichten Meeres aus Schalen und Kalkschlamm entstanden. Die Muscheln waren zuerst da, der Berg kam später.",
      frage: { f: "Mitten in einer Wüste findest du Fels, in dem Korallen stecken. Was folgt daraus?", a: ["Früher hat es dort sehr viel geregnet", "Früher war dort einmal ein Meer", "Ein Fluss hat Korallen hergespült"], r: 1, w: "Korallen leben im Meer. Sind sie vom Stein umschlossen, ist der Stein dort entstanden, wo sie gelebt haben. Regen und Flüsse machen keine Korallen." },
    },
    {
      titel: "Wie wird aus Meeresboden ein Berg?",
      schritte: [
        {
          h: "Der Boden unter dir fährt",
          t: ["In Teil 1 lag der Kalk noch im Meer. Jetzt muss ihn etwas heben. Die harte Hülle der Erde ist nicht aus einem Stück, sie besteht aus riesigen <b>Platten</b>. Auf ihnen liegen Länder und Meere.",
            "Diese Platten bewegen sich, wenige Zentimeter im Jahr, ungefähr so schnell, wie deine Fingernägel wachsen. Du merkst nichts davon. Aber in Millionen Jahren kommt ein weiter Weg zusammen."],
          g(el) {
            const s = bild(el, 340, 214, "Blick von oben: Ein Stück Land fährt auf Europa zu", `<g class="zu"></g><rect width="340" height="214" class="fb"/><path class="fd rand" d="M-4 -4H344V50Q300 62 252 50T160 58T70 48T-4 60Z"/>${T(170, 30, "Europa", "mitte fett")}<path class="ld dick" stroke-dasharray="6 6" d="M-4 168Q50 156 110 166T220 158T344 168"/><g id="a"><path class="fc rand" d="M-4 168Q50 156 110 166T220 158T344 168V330H-4Z"/>${T(170, 200, "Stück von Afrika", "mitte fett aufc")}${pfeil(50, 204, 50, 176, "lt fett", 11)}${pfeil(290, 204, 290, 176, "lt fett", 11)}</g>`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 0, text: (w) => (w === 1 ? "1 Mio. Jahre" : `${w} Mio. Jahre`) }, (w) => {
              setze($(s, "#a"), { transform: `translate(0 ${-w * 8.4})` });
              z.innerHTML = w === 0 ? "Zwischen den beiden liegt ein Meer. Lass die Zeit laufen." : `3 Zentimeter im Jahr ergeben in dieser Zeit <b>${w * 30} Kilometer</b>.`;
            });
            zeile(el, "Blick von oben, Norden ist oben. Die 3 Zentimeter sind ein Rechenbeispiel, die Küsten sind erfunden.");
          },
        },
        {
          h: "Das Meer dazwischen verschwindet",
          t: ["Auf Europa fuhr ein Stück von Afrika zu, die Adriatische Platte, kurz <b>Adria</b>. An ihrem flachen Rand lag der Kalk mit unserer Muschel.",
            "Je näher sie kam, desto enger wurde das Meer. Sein tiefer Boden ist schweres Gestein. Er tauchte unter die Adria und sank in die Tiefe. Der Rand mit dem Kalk war leichter und blieb oben. Vor etwa 50 Millionen Jahren war das Meer weg. Da begann der Zusammenstoß."],
          g(el) {
            const s = bild(el, 340, 204, "Schnitt von der Seite: Der Meeresboden taucht unter die Adria ab, das Meer wird schmäler", `<g class="zu"></g><rect y="112" width="340" height="92" class="fnacht"/><g id="b"></g>${T(6, 16, "Norden", "klein")}${T(334, 16, "Süden", "klein ende")}`);
            const z = zeile(el);
            regler(el, { name: "Zeit", min: 0, max: 30, wert: 4, text: (w) => `vor ${80 - w} Mio. Jahren` }, (w) => {
              const p = w / 30, x = 84 + 148 * (1 - p), D = `M60 106H${x + 4}Q${x + 44} 108 ${x + 62} 144L${x + 92} 214`;
              $(s, "#b").innerHTML = `${w < 30 ? `<rect x="84" y="40" width="${x - 84 + 72}" height="68" class="fb"/>` : ""}<path class="lt" d="${D}" style="stroke-width:17"/><path class="lb" d="${D}" style="stroke-width:13"/>
                <path class="fd rand" d="M-6 34H62Q84 36 92 62L102 98L92 114H-6Z"/><path class="fc rand" d="M${x + 12} 62H${x + 74}L${x + 92} 32H350V122H${x + 26}L${x + 2} 96Z"/><path class="fp rand" d="M${x + 12} 62L${x + 18} 50H${x + 81}L${x + 74} 62Z"/>${muschel(x + 46, 47, 0.7)}
                ${T(42, 82, "Europa", "mitte")}${T(x + 74, 90, "Adria", "mitte aufc")}${x > 166 ? T((94 + x) / 2 + 4, 76, "Meer", "mitte aufb") : ""}${w < 30 ? pfeil(332, 110, 290, 110, "lt fett", 11) : ""}`;
              z.innerHTML = w < 3 ? "Der tiefe Meeresboden beginnt unter die Adria zu rutschen." : w < 30 ? "Der Boden <b>taucht ab</b>, darum wird das Meer schmäler. Der Kalk fährt oben mit." : "Das Meer ist <b>weg</b>. Jetzt stößt Land an Land.";
            });
            zeile(el, "Schnitt durch die Erde, von der Seite gesehen und stark vereinfacht.");
          },
        },
        {
          h: "Wo es eng wird, entstehen Falten",
          t: ["Leg einen Teppich an die Wand und schieb ihn vom anderen Ende her an. Er kann nicht weg, also wirft er Falten. Genau das ist mit den Gesteinsschichten passiert: Europa war die Wand, die Adria hat geschoben.",
            "Aber bricht Stein nicht? Hier oben schon. Tief unten ist es heiß, der Druck ist gewaltig, und es dauert Millionen Jahre. Dort gibt Stein nach und lässt sich biegen."],
          g(el) {
            const s = bild(el, 340, 190, "Ein Teppich oder Gesteinsschichten werden gegen eine Wand geschoben", `<g class="zu"></g><rect y="164" width="340" height="30" class="fl"/><rect x="-4" y="40" width="32" height="124" class="fd rand"/><g id="b"></g>`);
            const z = zeile(el), y0 = 164, N = 72;
            let stein = 0, w = 0;
            const mal = () => {
              const q = w / 100, L = 270 - 96 * q, A = (stein ? 30 : 46) * Math.sin((q * Math.PI) / 2), F = stein ? ["fd", "fp", "fd", "fp"] : ["fa"], dick = stein ? 13 + 3 * q : 9;
              const hoch = (u, j) => (stein && !j ? 0 : A * Math.min(1, 7 * u, 7 * (1 - u)) * (0.5 - 0.5 * Math.cos(6 * Math.PI * u)) * (stein ? 0.55 + 0.12 * j : 1));
              const pkt = (u, j) => [28 + L * u - (stein ? 0.2 : 0.35) * hoch(u, j) * q, y0 - j * dick - hoch(u, j)], U = Array.from({ length: N + 1 }, (_, i) => i / N);
              const lage = (f, j) => `<path class="${f} rand" d="${vieleck([...U.map((u) => pkt(u, j)), ...[...U].reverse().map((u) => (stein ? pkt(u, j + 1) : [pkt(u, 0)[0], pkt(u, 0)[1] - dick]))])}"/>`;
              const m = pkt(0.5, 4), x = 28 + L;
              $(s, "#b").innerHTML = `${F.map(lage).join("")}${stein ? muschel(m[0], m[1] + 6, 0.7) : ""}<rect x="${x}" y="88" width="60" height="76" class="${stein ? "fc" : "fl"} rand"/>${pfeil(x + 48, 126, x + 12, 126, stein ? "lt fett" : "lp fett", 12)}${stein ? T(x + 30, 78, "Adria", "mitte") : ""}${T(6, 30, stein ? "Europa" : "Wand")}`;
              z.innerHTML = w < 8 ? (stein ? "Flache Schichten, oben der Kalk mit der <b>Muschel</b>." : "Der Teppich liegt flach. Schieb ihn an.") : stein ? "Die Schichten <b>werfen Falten</b>, die Muschel kommt mit hinauf." : "Der Teppich kann nicht weg, also <b>geht er in die Höhe</b>.";
            };
            wahl(el, ["Teppich", "Gestein"], (i) => { stein = i; mal(); });
            regler(el, { name: "Schieben", min: 0, max: 100, wert: 0, text: () => "" }, (v) => { w = v; mal(); });
            zeile(el, "Die Gesteinsschichten sind stark vereinfacht.");
          },
        },
        {
          h: "Dann rutschen Pakete übereinander",
          t: ["Schiebst du den Teppich noch weiter, legt sich eine Falte über die nächste. Auch im Gestein reichten Falten bald nicht mehr. Es riss, und ganze Pakete rutschten über ihre Nachbarn. So ein Paket heißt <b>Decke</b>.",
            "Die Alpen sind ein Stapel solcher Decken. Oft liegt ganz oben, was am weitesten gereist ist. In Österreich sind das vielerorts Gesteine der Adria, samt Kalk und Muschel."],
          g(el) {
            const H = 38, B = 92, G = 30, y0 = 154, x0 = [8, 100, 192];
            const s = bild(el, 340, 174, "Drei Gesteinspakete rutschen übereinander", `<g class="zu"></g><rect y="${y0}" width="340" height="24" class="fnacht"/><g id="b"></g><g id="p"></g>`);
            const z = zeile(el);
            const weg = (d) => (d <= G ? [-d, (-d * H) / G] : [-d, -H]);
            regler(el, { name: "Schieben", min: 0, max: 100, wert: 0, text: () => "" }, (w) => {
              const a = Math.min(1, w / 50) * (B - 4), b = Math.max(0, (w - 50) / 50) * (B - 4), v2 = weg(b), v3 = weg(a), d = [[0, 0], v2, [v3[0] + v2[0], v3[1] + v2[1]]];
              const paket = (i) => { const X = x0[i] + d[i][0], Y = y0 + d[i][1], P = (u, h) => [X + u * B + G * (1 - h), Y - h * H]; return `<path class="${["fd", "fb", "fc"][i]} rand" d="${vieleck([P(0, 0), P(0, 1), P(1, 1), P(1, 0)])}"/>${i === 2 ? `<path class="fp rand" d="${vieleck([P(0, 0.72), P(0, 1), P(1, 1), P(1, 0.72)])}"/>${muschel(X + 62, Y - H + 4, 0.7)}` : ""}${T(X + B / 2 + G / 2, Y - (i === 2 ? 9 : 14), i + 1, `mitte fett ${["", "aufb", "aufc"][i]}`)}`; };
              $(s, "#b").innerHTML = [0, 1, 2].map(paket).join("");
              $(s, "#p").innerHTML = w < 100 ? pfeil(330, 70, 282, 70, "lt fett", 12) : "";
              z.innerHTML = w === 0 ? "Drei Pakete liegen <b>nebeneinander</b>. Die Muschel ist ganz im Süden, rechts." : w <= 50 ? "Paket 3 rutscht über Paket 2." : w < 100 ? "Beide zusammen rutschen über Paket 1." : "Ein <b>Stapel</b>. Ganz oben liegt, was am weitesten gereist ist.";
            });
            zeile(el, "1 kommt von Europa, 2 ist ein Rest vom tiefen Meeresboden, 3 kommt von der Adria. Stark vereinfacht.");
          },
        },
        {
          h: "Kürzer heißt höher",
          t: ["Beim Schieben verschwindet der Teppich nicht. Was er an Länge verliert, gewinnt er an Höhe. Auch die Erdhülle wurde unter den Alpen kürzer und dafür etwa doppelt so dick.",
            "Der größere Teil davon steckt unten in der Tiefe, der kleinere ragt oben heraus. Dieses Stück nennen wir Berge. Die Muschel hat dafür nichts getan. Sie saß im obersten Kalk und ist einfach mitgehoben worden."],
          g(el) {
            const s = bild(el, 340, 220, "Ein Block wird zusammengeschoben und wird dicker, oben entstehen Berge", `<g class="zu"></g><rect y="92" width="340" height="128" class="fnacht"/><g id="b"></g><path class="lt punktiert" d="M6 82H334"/>`);
            const z = zeile(el);
            regler(el, { name: "Schieben", min: 0, max: 100, wert: 10, text: () => "" }, (w) => {
              const q = w / 100, L = 288 - 138 * q, d = 10800 / L, auf = (d - 37) * 0.15 + 6, x = 170 - L / 2, o = 82 - auf + 6, u = o + d, n = 7, zack = [0, 0.55, 0.2, 1, 0.35, 0.7, 0.15, 0];
              const spitz = zack.map((h, i) => [x + (L * i) / n, o + 9 * q - 36 * q * h]), k = 11 + 3 * q;
              $(s, "#b").innerHTML = `<path class="fd rand" d="${vieleck([...spitz, [x + L, o + d * 0.55], [x + L * 0.78, u], [x + L * 0.22, u], [x, o + d * 0.55]])}"/><path class="fp rand" d="${vieleck([...spitz, ...[...spitz].reverse().map(([a, b]) => [a, b + k])])}"/>${muschel(spitz[3][0], spitz[3][1] + 3, 0.8)}${w < 100 ? pfeil(x - 40, 106, x - 8, 106, "la fett", 11) + pfeil(x + L + 40, 106, x + L + 8, 106, "la fett", 11) : ""}${q > 0.35 ? pfeil(170, u - 30, 170, u - 5, "lt dick", 8) + pfeil(spitz[3][0] + 7, o + 24, spitz[3][0] + 7, o + 6, "lt dick", 8) : ""}`;
              z.innerHTML = w < 20 ? "Lang und flach, die Muschel liegt auf Meereshöhe. Schieb weiter." : w < 80 ? "Der Block wird kürzer und <b>wächst nach oben und nach unten</b>." : "Kurz und dick. Oben stehen <b>Berge</b>, die Muschel sitzt am Gipfel.";
            });
            zeile(el, "Die punktierte Linie ist der Meeresspiegel. Der Block hat annähernd immer gleich viel Gestein. Nicht maßstäblich.");
          },
        },
      ],
      merk: "Die Adria hat gegen Europa geschoben. Das Meer dazwischen verschwand, das Gestein warf Falten und stapelte sich. So kam der alte Meeresboden in die Höhe.",
      frage: { f: "Normal liegen alte Schichten unten und junge oben. In den Alpen ist es manchmal umgekehrt. Warum?", a: ["Ein Paket ist über ein anderes gerutscht", "Oben altert der Stein durch das Wetter schneller", "Das Meer hat alte Steine oben draufgelegt"], r: 0, w: "Rutscht ein altes Paket über ein junges, liegt das Alte oben. Daran erkennt man, dass hier geschoben wurde." },
    },
    {
      titel: "Werden sie noch höher?",
      schritte: [
        {
          h: "Ein Gebirge schwimmt wie ein Boot",
          t: ["In Teil 2 ist ein dicker Stapel aus Gestein entstanden. Warum versinkt er nicht? Weil er schwimmt. Ganz unten liegt Gestein, das heiß und zäh ist. Es ist zwar fest, gibt aber über Jahrtausende nach.",
            "Denk an ein Boot im See. Lädst du Kisten ein, sinkt es tiefer. Nimmst du sie heraus, kommt es herauf. Genauso ist es beim Gebirge, nur unvorstellbar langsam. Diese Regel brauchst du für alles, was jetzt kommt."],
          g(el) {
            const s = bild(el, 340, 214, "Links ein Boot mit Kisten, rechts ein Gebirge, beide sinken unter Last tiefer", `<g class="zu"></g><g id="b"></g><rect y="110" width="168" height="110" class="fb"/><rect x="172" y="110" width="172" height="110" class="fnacht"/><g id="v"></g>${T(84, 16, "Boot", "mitte fett")}${T(258, 16, "Gebirge", "mitte fett")}`);
            const z = zeile(el);
            regler(el, { name: "Last", min: 0, max: 6, wert: 1, text: (w) => (w === 0 ? "leer" : w < 3 ? "wenig" : w < 6 ? "mehr" : "sehr viel") }, (w) => {
              const t = 8 + w * 6.5, o = 110 + t - 50, h = 12 + w * 9, u = 24 + w * 11;
              const kisten = Array.from({ length: w }, (_, i) => `<rect x="${49 + (i % 3) * 24}" y="${o + 6 - Math.floor(i / 3) * 22 - 22}" width="22" height="22" class="fc rand"/>`).join("");
              $(s, "#v").innerHTML = `<path class="fp rand" d="M14 ${o}H154L134 ${o + 50}H34Z"/><path class="lt dick" d="M14 ${o + 12}H150"/>${kisten.replace(/y="([\d.]+)"/g, (_, y) => `y="${(+y - 6).toFixed(1)}"`)}
                <path class="fd rand" d="M190 110L212 ${110 - h * 0.5}L222 ${110 - h * 0.35}L256 ${110 - h}L276 ${110 - h * 0.45}L290 ${110 - h * 0.7}L326 110L300 ${110 + u * 0.8}Q258 ${110 + u * 1.15} 216 ${110 + u * 0.8}Z"/><path class="lt" d="M0 110H${14 + (20 * (110 - o)) / 50}M${154 - (20 * (110 - o)) / 50} 110H168M172 110H190M326 110H340"/>`;
              z.innerHTML = w === 0 ? "Ohne Last liegt beides weit oben." : w < 6 ? "Mehr Last: Das Boot <b>sinkt tiefer</b>, das Gebirge auch." : "Je höher das Gebirge, desto <b>tiefer steckt es</b> in der Erde.";
            });
            zeile(el, "Vereinfacht. Beim Gebirge ist die Last das eigene Gestein.");
          },
        },
        {
          h: "Das Eis ist weg, das Boot kommt herauf",
          t: ["Vor etwa 20.000 Jahren war Eiszeit. Dicke Gletscher füllten die Täler der Alpen. Das Eis war eine zusätzliche Ladung und drückte das Gebirge tiefer in die Erde.",
            "Dann wurde es wärmer, und das meiste Eis ist geschmolzen. Die Ladung ist also weg, und das Gebirge steigt. Weil das Gestein unten so zäh ist, geht das sehr langsam. Es ist bis heute nicht fertig."],
          g(el) {
            const s = bild(el, 340, 214, "Eis auf dem Gebirge schmilzt, das Gebirge steigt langsam nach", `<g class="zu"></g><rect y="120" width="340" height="100" class="fnacht"/><g id="b"></g><path class="lt punktiert" d="M6 52H334"/>${T(6, 44, "Gipfel damals", "klein")}<g id="t"></g>`);
            const z = zeile(el), E = Array.from({ length: 21 }, (_, t) => grenze(1 - t / 8, 0.04, 1)), S = [0];
            for (let t = 1; t <= 20; t++) S.push(S[t - 1] + (1 - E[t] - S[t - 1]) * 0.15);
            regler(el, { name: "Zeit", min: 0, max: 20, wert: 0, text: (w) => (w === 20 ? "heute" : `vor ${20 - w}.000 Jahren`) }, (w) => {
              const y = -26 * S[w], e = E[w], top = 118 - 52 * e, berg = [[20, 126], [62, 84], [84, 112], [128, 62], [150, 112], [190, 52], [222, 112], [262, 72], [284, 110], [320, 126]];
              $(s, "#b").innerHTML = `<g transform="translate(0 ${y.toFixed(1)})">${e > 0.05 ? `<path class="fb rand" d="M24 124L48 ${top + 6}Q170 ${top - 10} 296 ${top + 6}L318 124Z"/>` : ""}<path class="fd rand" d="${vieleck([...berg, [288, 176], [220, 196], [120, 196], [52, 176]])}"/>${e <= 0.05 ? `<path class="fb rand" d="M190 52L180 69L190 65L199 70Z"/>` : ""}</g>`;
              $(s, "#t").innerHTML = `${e > 0.5 ? T(154, 82, "Eis", "mitte aufb") : ""}${w > 4 ? pfeil(170, 166, 170, 138, "lt fett", 11) : ""}`;
              z.innerHTML = w < 2 ? "Viel Eis, das Gebirge ist <b>tief eingedrückt</b>." : w < 8 ? "Das Eis schmilzt schnell, das Gebirge <b>kommt erst langsam nach</b>." : w < 20 ? "Das Eis ist fast weg, das Gebirge <b>steigt noch immer</b>." : "Heute: Nur kleine Gletscher sind übrig. Ein Rest der Bewegung <b>läuft noch</b>.";
            });
            zeile(el, "Schematisch und stark übertrieben gezeichnet.");
          },
        },
        {
          h: "Wasser und Eis räumen Täler aus",
          t: ["Nicht nur Eis verschwindet, auch Gestein. Frost sprengt Steine ab, Bäche spülen sie fort. Das nennt man <b>Abtragung</b>. Sie arbeitet vor allem in den Tälern.",
            "Ein Bach schneidet wie eine Säge ein schmales Tal, geformt wie ein V. Ein Gletscher hobelt das ganze Tal breit, bis es wie ein U ausschaut. Das Schieben hat die Alpen also gehoben, Wasser und Eis haben sie zurechtgeschnitten. Darum sind sie so zackig."],
          g(el) {
            const s = bild(el, 340, 204, "Querschnitt durch ein Tal, das ein Bach oder ein Gletscher formt", `<g class="zu"></g><path class="lt punktiert" d="M6 40H334"/><g id="b"></g>`);
            const z = zeile(el);
            let eis = 0, q = 0.3;
            const mal = () => {
              const n = eis ? 1 + 3 * q : 1, tief = eis ? 150 + 8 * q : 44 + 106 * q, br = eis ? 112 : 30 + 82 * q;
              const form = (x) => { const a = Math.abs(x - 170) / br; return a >= 1 ? 40 : tief - (tief - 40) * a ** n; }, voll = eis && q > 0 && q < 1;
              $(s, "#b").innerHTML = `${voll ? `<path class="fb rand" d="M${170 - br} 200V72Q170 58 ${170 + br} 72V200Z"/>${T(170, 104, "Gletscher", "mitte aufb")}` : ""}<path class="fd rand" d="${kurve(form, -4, 344, 174)}V210H-4Z"/>${!voll ? `<path class="lb sehrfett" d="M${eis ? 158 : 165} ${tief - 2}H${eis ? 182 : 175}"/>` : ""}`;
              z.innerHTML = eis ? (q === 0 ? "So hat es der Bach hinterlassen, ein <b>V</b>." : q < 1 ? "Der Gletscher füllt das Tal und <b>hobelt es breit</b>." : "Das Eis ist weg. Übrig bleibt ein breites <b>U</b>.") : q < 0.15 ? "Ein kleiner Bach auf einer Hochfläche." : q < 1 ? "Der Bach <b>sägt sich hinunter</b>, die Hänge rutschen nach." : "Ein tiefes, schmales <b>V</b>. Alles über dem Tal ist fortgespült.";
            };
            wahl(el, ["Bach", "Gletscher"], (i) => { eis = i; mal(); });
            regler(el, { name: "Zeit", min: 0, max: 10, wert: 3, text: () => "" }, (w) => { q = w / 10; mal(); });
            zeile(el, "Die punktierte Linie zeigt, wie hoch das Land vorher war. Schematisch.");
          },
        },
        {
          h: "Weniger Gestein, und die Gipfel steigen",
          t: ["Jetzt kommt die Überraschung. Das ausgeräumte Gestein war Ladung. Ist sie weg, wird das Gebirge leichter und steigt, wie das Boot ohne Kisten.",
            "Das ganze Boot kommt herauf, auch dort, wo fast nichts fehlt. Werden nur die Täler tiefer, können die Gipfel dadurch sogar höher werden. Die Abtragung ist hier die Ursache, das Steigen ist die Folge."],
          g(el) {
            const s = bild(el, 340, 214, "Täler werden ausgeräumt, der ganze Block steigt", `<g class="zu"></g><rect y="120" width="340" height="94" class="fnacht"/><g id="b"></g><path class="lt punktiert" d="M6 66H334"/>${T(6, 58, "vorher", "klein")}<g id="p"></g>`);
            const z = zeile(el);
            regler(el, { name: "Täler ausräumen", min: 0, max: 10, wert: 0, text: () => "" }, (w) => {
              const q = w / 10, tief = 64 * q, br = 76, auf = (0.85 * 3 * 0.5 * br * tief) / 252, o = 66 - auf, V = [0, 1, 2].flatMap((i) => { const x = 50 + i * 82; return [[x, o], [x + br / 2, o + tief], [x + br, o]]; });
              $(s, "#b").innerHTML = `<path class="fd rand" d="${vieleck([[44, o], ...V, [296, o], [296, o + 116], [44, o + 116]])}"/>`;
              $(s, "#p").innerHTML = auf > 6 ? pfeil(130, o + 112, 130, o + 90, "lt fett", 11) + pfeil(210, o + 112, 210, o + 90, "lt fett", 11) : "";
              z.innerHTML = w === 0 ? "Ein Block ohne Täler. Er schwimmt ruhig." : w < 10 ? "Gestein ist weg, der Block ist leichter und <b>steigt</b>." : "Die Täler sind tief, die Gipfel stehen <b>höher als vorher</b>.";
            });
            zeile(el, "Eigene Rechnung mit einem frei schwimmenden Block. Dass auch Gipfel bröckeln, ist hier weggelassen.");
          },
        },
        {
          h: "Gehoben ja, viel höher nein",
          t: ["Messungen zeigen: Der Boden der Alpen hebt sich, je nach Ort um wenige Zehntel bis rund zwei Millimeter im Jahr. Als Ursachen gelten das fehlende Eis und die Abtragung, am Südrand auch der Schub der Adria. Wie viel jedes davon beiträgt, ist umstritten.",
            "Aber oben geht auch etwas verloren. In den Schweizer Alpen haben Forschende 2009 berechnet, dass ungefähr gleich viel abgetragen wird, wie nachkommt. Die Höhe bleibt dann etwa gleich."],
          g(el) {
            const s = bild(el, 340, 214, "Ein Berg, den ein Pfeil hebt und ein anderer abträgt", `<g class="zu"></g><g id="b"></g><path class="lt punktiert" d="M6 86H334"/>${T(6, 78, "Höhe heute", "klein")}<g id="p"></g>${T(52, 204, "Hebung", "mitte klein")}${T(286, 204, "Abtragung", "mitte klein")}`);
            const z = zeile(el);
            let h = 1, a = 0;
            const mal = () => {
              const d = h - a, y = 86 - d * 26, dick = (v) => `stroke-width:${3 + v * 5}`;
              $(s, "#b").innerHTML = `<path class="fd rand" d="M70 184L106 ${mix(y, 184, 0.5)}L122 ${mix(y, 184, 0.42)}L170 ${y}L204 ${mix(y, 184, 0.46)}L220 ${mix(y, 184, 0.36)}L270 184Z"/><path class="fb rand" d="M170 ${y}L156 ${y + 24}L169 ${y + 18}L181 ${y + 25}Z"/>`;
              $(s, "#p").innerHTML = `${h ? pfeil(52, 180, 52, 116, "la", 14 + h * 4).replace("<path", `<path style="${dick(h)}"`) : ""}${a ? pfeil(286, 112, 286, 174, "lb", 14 + a * 4).replace("<path", `<path style="${dick(a)}"`) : ""}`;
              z.innerHTML = d === 0 ? (h ? "Es kommt so viel nach, wie verschwindet: Die Höhe <b>bleibt gleich</b>." : "Nichts hebt, nichts trägt ab: Die Höhe <b>bleibt gleich</b>.") : `Nach einer Million Jahren wäre der Berg <b>${zahl(Math.abs(d) * 1000).replace(/\s/g, ".")} Meter ${d > 0 ? "höher" : "niedriger"}</b>.`;
            };
            const mm = (v) => `${zahl(v, 1)} mm im Jahr`;
            regler(el, { name: "Hebung", min: 0, max: 2, schritt: 0.5, wert: 1, text: mm }, (v) => { h = v; mal(); });
            regler(el, { name: "Abtragung", min: 0, max: 2, schritt: 0.5, wert: 0, text: mm }, (v) => { a = v; mal(); });
            zeile(el, "Zahlen zum Ausprobieren. Stell die Abtragung so ein, dass der Berg gleich hoch bleibt.");
          },
        },
      ],
      paare: [["Kalkstein", "aus Schalen und Kalkschlamm am Meeresboden"], ["Adria", "Platte, die gegen Europa geschoben hat"], ["Decke", "Paket, das über ein anderes gerutscht ist"], ["Abtragung", "Frost, Wasser und Eis bringen Gestein weg"]],
      merk: "Die Alpen schwimmen wie ein Boot. Weil Eis und Gestein als Ladung verschwinden, steigen sie nach. Zugleich wird oben ständig abgetragen. Darum werden sie wohl kaum höher.",
      frage: { f: "Ein großer, tiefer Stausee im Gebirge wird für immer geleert. Was macht der Boden darunter?", a: ["Er sinkt ein klein wenig ab", "Er bleibt ganz genau gleich", "Er hebt sich ein klein wenig"], r: 2, w: "Das Wasser war Ladung. Ist sie weg, kommt der Boden ein wenig herauf, wie ein Boot, aus dem man Kisten nimmt." },
    },
  ],
  quellen: [
    ["Schuster und Stüwe: Die Geologie der Alpen im Zeitraffer (PDF)", "https://opac.geologie.ac.at/ais312/dokumente/MittNatVerSt_140_0005-0022.pdf"],
    ["Deutscher Alpenverein: Geologie und Böden", "https://www.alpenverein.de/artikel/geologie-und-boeden_330bfc3a-17a1-42a6-9643-85a4c16ee9b4"],
    ["Wikipedia: Dachstein Formation", "https://en.wikipedia.org/wiki/Dachstein_limestone"],
    ["USGS: How would sea level change if glaciers melted?", "https://www.usgs.gov/faqs/how-would-sea-level-change-if-glaciers-melted"],
    ["GFZ Potsdam: Hebung und Abtragung in den Schweizer Alpen", "https://www.eurekalert.org/news-releases/526883"],
    ["wissenschaft.de: Alpen bewegen sich anders als gedacht", "https://wissenschaft.de/artikel/alpen-bewegen-sich-anders-als-gedacht"],
    ["Plattenweg, steigender Block und Höhe nach einer Million Jahren: eigene Rechnung", ""],
  ],
};
