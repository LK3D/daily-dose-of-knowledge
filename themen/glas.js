import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, wuerfel, T } from "../grafik.js";

const zu = (e, x, y, mehr = "") => { e.style.transform = `translate(${x}px,${y}px)${mehr}`; };
const FLASCHE = "M-9 -44H9V-22C9 -14 17 -12 17 0V34Q17 40 11 40H-11Q-17 40 -17 34V0C-17 -12 -9 -14 -9 -22Z", GURKE = "M-20 -22H20V34Q20 40 14 40H-14Q-20 40 -20 34ZM-21 -36H21V-24H-21Z";

export const karte = {
  id: "glas", kat: "gemacht", titel: "Wie wird Glas gemacht?", kurz: "Glas",
  deckel: `<path class="fb rand" d="M50 16H82V58C82 72 104 78 104 104V174Q104 184 94 184H38Q28 184 28 174V104C28 78 50 72 50 58Z"/><path class="fa rand" d="M46 10H86V28H46Z"/><path class="lp fett" d="M42 108V164M42 98V97"/><path class="fd rand" d="M98 92H180L170 176Q169 184 160 184H118Q109 184 108 176Z"/><path class="fc rand" d="M102 122H176L170 174Q169 179 160 179H118Q109 179 108 174Z"/><path class="lp fett" d="M118 132L122 164"/>`,
};

export default {
  einstieg: "Durch Sand kann man nicht durchschauen, durch Glas schon. Dabei ist das eine zum größten Teil das andere, nur einmal sehr heiß gemacht.",
  schaetz: { f: "Ab wie viel Grad schmilzt reiner Quarzsand?", min: 200, max: 3000, schritt: 50, r: 1700, e: "Grad", w: "Erst jenseits von 1700 Grad. Darum mischt man etwas dazu, das früher schmilzt." },
  schritte: [
    {
      h: "Sand allein ist zu stur",
      t: ["Glas besteht hauptsächlich aus Quarzsand. Der schmilzt aber erst bei über 1700 Grad, das wäre sehr teuer.",
        "Deshalb mischt man Soda dazu, das senkt die Temperatur kräftig. Mit Soda allein würde sich das Glas aber in Wasser auflösen. Kalk macht es haltbar. Am leichtesten schmilzt altes Glas, darum kommen auch Scherben hinein."],
      g(el) {
        const drin = [false, false, false], r = wuerfel(77), k = Array.from({ length: 70 }, (_, i) => [46 + (i % 14) * 8.6 + r() * 5, 62 + Math.floor(i / 14) * 11 + r() * 6, r()]);
        const s = bild(el, 340, 232, "Schmelzofen zum Selbermischen mit Thermometer und Wasserprobe", `<path class="fd rand" d="M22 28H186V134H22Z"/><path class="fnacht rand" d="M32 38H176V134H32Z"/><g id="fl"></g><path class="fp rand" d="M40 52H168V108Q168 122 154 122H54Q40 122 40 108Z"/><g id="k" class="duenn"></g><path class="lt dick" d="M40 52V108Q40 122 54 122H154Q168 122 168 108V52"/>
          <rect x="206" y="24" width="16" height="96" rx="8" class="fp rand"/><rect id="q" x="209.500" width="9" class="fa"/><circle cx="214" cy="126" r="13" class="fa rand"/><path class="lt" d="M222 34H228M222 74H228"/>${T(214, 16, "1700°", "klein mitte")}${T(230, 78, "1200°", "klein")}
          <g id="w" transform="translate(28 6) scale(.93)"><path class="fb" d="M266 84H330V134H266Z"/><path class="lt dick" d="M266 66V134H330V66"/>${T(298, 56, "im Wasser", "klein mitte")}<g id="p"></g></g>
          ${["Soda", "Kalk", "Scherben"].map((n, i) => `<g class="s" transform="translate(${62 + i * 108} 184)"><path class="fp rand" d="M-38 40C-46 14 -36 -10 -20 -20L-28 -34H28L20 -20C36 -10 46 14 38 40Z"/><path class="lt dick" d="M-20 -20H20"/>${T(0, 14, n, "mitte")}<text y="32" class="klein mitte"></text></g>`).join("")}`);
        const z = zeile(el);
        const mal = () => {
          const [soda, kalk, alt] = drin, grad = soda ? (alt ? 1150 : 1250) : 1700, h = (grad - 700) * 0.082 + 4;
          setze($(s, "#q"), { y: 116 - h, height: h });
          $(s, "#k").innerHTML = (soda ? `<path class="fc" d="M42 68Q74 60 104 68T166 68V108Q166 120 154 120H54Q42 120 42 108Z"/>` : "") + k.map(([x, y, q], i) => (alt && i % 9 === 4 ? `<path class="fb rand" transform="translate(${x.toFixed(1)} ${(y - 1).toFixed(1)}) rotate(${(q * 360).toFixed(0)}) scale(.8)" d="M-13 6L-4 -10L13 -4L4 10Z"/>` : soda && i % 3 ? "" : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(4 + q * 2.5).toFixed(1)}" class="${kalk && i % 4 === 1 ? "fa" : "fc"} rand"/>`)).join("");
          $(s, "#p").innerHTML = !soda ? T(298, 114, "?", "gross mitte aufb") : kalk ? `<path class="fp rand" d="M280 92H316L312 128H284Z"/><path class="lt" d="M288 98L290 120"/>` : `<path class="fp rand" opacity=".55" d="M282 116Q290 104 298 112T314 118L312 130H284Z"/><g class="voll">${[[276, 102], [288, 96], [300, 100], [310, 94], [320, 106], [294, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.500" class="fp"/>`).join("")}</g>`;
          $$(s, ".s").forEach((g, i) => { setze(g.firstElementChild, { class: `${drin[i] ? ["fd", "fa", "fb"][i] : "fp"} rand` }); setze(g.children[2], { class: `mitte fett ${drin[i] ? ["", "aufa", "aufb"][i] : ""}` }); g.lastElementChild.textContent = drin[i] ? "ist drin" : ""; setze(g.lastElementChild, { class: `klein mitte ${drin[i] ? ["", "aufa", "aufb"][i] : ""}` }); });
          z.innerHTML = !soda ? (kalk || alt ? "Es fehlt noch das <b>Soda</b>, das die Temperatur kräftig senkt." : "Nur Sand: Es braucht <b>über 1700 Grad</b>. Tipp auf die Säcke.") : !kalk ? "Schmilzt viel früher, aber in Wasser <b>löst sich das Glas auf</b>. Es fehlt Kalk." : alt ? "Fertig. Die Scherben schmelzen leichter und <b>sparen Energie</b>." : "Jetzt ist es haltbar und schmilzt schon ab etwa <b>1100 bis 1250 Grad</b>.";
        };
        lauf(el, (t) => { $(s, "#fl").innerHTML = [0, 1, 2, 3, 4, 5].map((i) => { const x = 46 + i * 23.200, h = 12 + 4 * Math.sin(t * 8 + i * 2); return `<path class="${i % 2 ? "fa" : "fc"}" d="M${x - 11} 134Q${x - 10} ${128 - h * 0.4} ${x} ${132 - h}Q${x + 10} ${128 - h * 0.4} ${x + 11} 134Z"/>`; }).join(""); });
        tippbar(s, ".s", (i) => { drin[i] = !drin[i]; mal(); }); mal();
        zeile(el, "Die Temperaturen sind Richtwerte, je nach Glas und Ofen.");
      },
    },
    {
      h: "Fest, aber ohne Ordnung",
      t: ["Kühlt man die Schmelze ab, bleibt den Teilchen keine Zeit, sich ordentlich aufzustellen. Sie erstarren einfach dort, wo sie gerade sind.",
        "In einem Kristall wie Bergkristall sitzt alles in einem regelmäßigen Muster. Im Glas ist es ein Durcheinander, trotzdem hält es fest zusammen. Im Sand streuen die vielen Kornflächen das Licht. Im Glas gibt es keine solchen Flächen, also geht das Licht glatt durch."],
      g(el) {
        const r = wuerfel(12), gx = 5, gy = 5, st = Array.from({ length: gx * gy }, () => [(r() - 0.5) * 26, (r() - 0.5) * 24]);
        const korn = Array.from({ length: 30 }, (_, i) => { const x = 86 + (i % 6) * 34 + (Math.floor(i / 6) % 2 ? 8 : -4) + r() * 4, y = 27 + Math.floor(i / 6) * 37 + r() * 5, n = 7, a0 = r() * 6; return `<path class="fc rand" d="M${Array.from({ length: n }, (_, k) => { const a = a0 + (k * 6.283) / n, R = 16 + r() * 5; return `${(x + R * Math.cos(a)).toFixed(1)} ${(y + R * Math.sin(a)).toFixed(1)}`; }).join("L")}Z"/>`; }).join("");
        const s = bild(el, 340, 204, "Taschenlampe leuchtet durch Sand, Kristall oder Glas", `<clipPath id="glas-sand"><rect x="72" y="8" width="196" height="188" rx="6"/></clipPath><g id="hell"><path class="fc" opacity=".45" d=""/></g><g id="g"></g><path id="st" class="la fett"/><rect x="72" y="8" width="196" height="188" rx="6" fill="none" class="lt dick"/>
          <g class="lampe"><rect x="0" y="66" width="60" height="72" fill="transparent"/><path class="fd rand" d="M2 90H34V114H2Z"/><path class="fa rand" d="M34 90L52 74V130L34 114Z"/><circle id="kn" cx="18" cy="102" r="6" class="fp rand voll"/></g><g transform="translate(306 102)"><path class="fp rand" d="M-28 0Q0 -30 28 0Q0 30 -28 0Z"/><circle id="iris" r="12" class="fb rand"/><circle r="5" class="fl"/></g><text id="u" x="306" y="146" class="klein mitte"></text>`);
        const z = zeile(el); let art = 0, an = true;
        const mal = () => {
          let o = art ? "" : `<g clip-path="url(#glas-sand)">${korn}</g>`; const p = (c, q) => { const [dx, dy] = st[q * gx + c]; return [94 + c * 38 + (art > 1 ? dx : 0), 30 + q * 36 + (art > 1 ? dy : 0)].map((v) => +v.toFixed(1)); };
          if (art) {
            for (let q = 0; q < gy; q++) for (let c = 0; c < gx; c++) { const a = p(c, q).join(" "), g = art > 1; if (c < gx - 1 && !(g && (c * 7 + q * 3) % 5 === 0)) o += `<path class="lt dick" d="M${a}L${p(c + 1, q).join(" ")}"/>`; if (q < gy - 1 && !(g && (c * 5 + q) % 6 === 0)) o += `<path class="lt dick" d="M${a}L${p(c, q + 1).join(" ")}"/>`; }
            for (let q = 0; q < gy; q++) for (let c = 0; c < gx; c++) { const [x, y] = p(c, q); o += `<circle cx="${x}" cy="${y}" r="8" class="${(c + q) % 2 ? "fb" : "fa"} rand voll"/>`; }
          }
          $(s, "#g").innerHTML = o; setze($(s, "#hell path"), { d: !an ? "" : art ? "M52 78L340 60V144L52 126Z" : "M52 78L112 66V138L52 126Z" });
          setze($(s, "#st"), { d: an && !art ? "M52 102L88 92L104 62L82 44M52 88L78 74L92 44L74 22M52 116L92 124L112 152L86 176M88 92L118 98L132 84" : "", opacity: 1 });
          setze($(s, "#iris"), { class: `${an && art ? "fc" : "fd"} rand` }); setze($(s, "#kn"), { class: `${an ? "fc" : "fp"} rand voll` }); $(s, "#u").textContent = an && art ? "hell" : "dunkel";
          z.innerHTML = !an ? "Licht aus. Tipp auf die Lampe." : ["Jede Kornfläche <b>lenkt das Licht ab</b>, hinten kommt nichts Klares an.", "Jedes Teilchen hat seinen <b>festen Platz</b>. Das Licht geht durch.", "Alles <b>durcheinander</b>, mitten in der Bewegung erstarrt. Trotzdem geht das Licht glatt durch."][art];
        };
        zeile(el, "Tipp auch auf die Lampe. Teilchen stark vergrößert.");
        wahl(el, ["Sand", "Kristall", "Glas"], (i) => { art = i; mal(); });
        tippbar(s, ".lampe", () => { an = !an; mal(); });
      },
    },
    {
      h: "Fenster schwimmen auf Zinn",
      t: ["Wie bekommt man eine Scheibe ganz glatt? Man lässt sie schwimmen. Das flüssige Glas rinnt auf ein Bad aus geschmolzenem Zinn. Zinn ist schwerer, also liegt das Glas obenauf und wird von selbst eben.",
        "Am Ende kommt ein endloses Band heraus, das abkühlt und zugeschnitten wird. Zieht man schneller, wird das Glas dünner. Das heißt Floatglas, vom englischen Wort für schwimmen."],
      g(el) {
        let v = 5, h = 10; const stapel = [];
        const s = bild(el, 340, 200, "Glasband schwimmt über ein Zinnbad und wird zugeschnitten", `<g class="zu"></g><path class="fd rand" d="M4 26H64V82H4Z"/><path class="fnacht rand" d="M14 40H50V72H14Z"/><g id="fl"></g><path class="fc rand" d="M54 72H74V96H64V82H54Z"/><rect x="60" y="92" width="184" height="58" class="fd rand"/><rect x="66" y="98" width="172" height="46" class="fb"/>${T(152, 126, "flüssiges Zinn", "mitte aufb")}
          <rect id="g" x="64" width="236" class="fc rand"/><g id="str"></g><g id="r"></g><g id="m" style="transition:transform .16s"><path class="fa rand" d="M288 26H312V50L300 66L288 50Z"/><path class="lt dick" d="M300 6V26"/></g><path class="lt dick" d="M262 190H338"/><g id="p"></g>`);
        const z = zeile(el); let ph = 0, vor = 0;
        lauf(el, (t) => {
          ph += (t - vor) * v * 9; vor = t;
          $(s, "#r").innerHTML = [252, 278].map((x) => `<g transform="translate(${x} 110) rotate(${(ph * 4).toFixed(1)})"><circle r="11" class="fp rand voll"/><path class="lt dick" d="M0 0V-9"/></g>`).join("");
          $(s, "#str").innerHTML = [0, 1, 2, 3, 4].map((i) => `<path class="lt" d="M${(76 + ((ph + i * 44) % 206)).toFixed(1)} ${(98 - h / 2).toFixed(1)}h9"/>`).join("");
          $(s, "#fl").innerHTML = [23, 32, 41].map((x, i) => { const f = 18 + 5 * Math.sin(t * 9 + i * 2); return `<path class="${i % 2 ? "fc" : "fa"}" d="M${x - 8} 72Q${x - 8} ${68 - f * 0.3} ${x} ${72 - f}Q${x + 8} ${68 - f * 0.3} ${x + 8} 72Z"/>`; }).join("");
        });
        const stelle = () => { let y = 189; $(s, "#p").innerHTML = stapel.map((d) => { y -= d + 2; return `<rect x="270" y="${y.toFixed(1)}" width="60" height="${d.toFixed(1)}" class="fc rand"/>`; }).join(""); };
        const dick = (w) => (w < 4 ? "dickes" : w < 8 ? "normales" : "dünnes");
        regler(el, { name: "Zugtempo", min: 1, max: 10, wert: 4, text: (w) => (w < 4 ? "langsam" : w < 8 ? "mittel" : "schnell") }, (w) => { v = w; h = 24 / w ** 0.75; setze($(s, "#g"), { y: 98 - h, height: h }); z.innerHTML = w < 4 ? "Langsam gezogen: <b>dickes</b> Glas." : w < 8 ? "Normales Fensterglas." : "Schnell gezogen: <b>dünnes</b> Glas."; });
        knopf(el, "Scheibe abschneiden", () => { if (stapel.length === 4) stapel.length = 0; stapel.push(h * 0.6); stelle(); const m = $(s, "#m"); zu(m, 0, 28); setTimeout(() => zu(m, 0, 0), 190); z.innerHTML = `Ab auf den Stapel: <b>${dick(v)}</b> Glas, von selbst ganz eben. ${stapel.length === 4 ? "Der Stapel ist voll." : "Ändere das Tempo und schneid noch eine ab."}`; });
      },
    },
    {
      h: "Endlos im Kreis",
      t: ["Glas lässt sich beliebig oft einschmelzen, ohne schlechter zu werden. Jedes Prozent Altglas im Ofen spart etwa 0,2 bis 0,3 Prozent Energie.",
        "In Deutschland stecken in grünen Flaschen bis zu 86 Prozent Altglas. Bei weißen sind es rund 66, weil schon ein bisschen buntes Glas die Farbe verdirbt. Darum gibt es getrennte Container."],
      g(el) {
        const p = [["Farbloses Gurkenglas", 0, "fp", GURKE], ["Grüne Weinflasche", 1, "fb", FLASCHE], ["Leicht grünliche Flasche", 1, "fb", FLASCHE, 0.35], ["Farblose Saftflasche", 0, "fp", FLASCHE], ["Braunes Glas", 1, "fa", GURKE], ["Farbloses Marmeladeglas", 0, "fp", GURKE]]; let n = 0, fehler = 0, wo = [[], []];
        const s = bild(el, 340, 226, "Zwei Altglascontainer und eine Flasche zum Einsortieren", `<path class="ld dick" d="M4 216H336"/>${["Weißglas", "Buntglas"].map((t, i) => `<g class="c" transform="translate(${70 + i * 200} 150)"><path class="${i ? "fb" : "fd"} rand" d="M-60 64V-30C-60 -62 60 -62 60 -30V64Z"/><circle cy="-28" r="17" class="fnacht rand"/><rect x="-46" y="-4" width="92" height="40" rx="4" class="fp rand"/><g class="v"></g>${T(0, 56, t, `mitte fett ${i ? "aufb" : ""}`)}</g>`).join("")}<g id="f" style="transition:transform .35s ease-in"><g id="ff"></g></g><text id="zahl" x="170" y="200" class="mitte fett"></text>`);
        const z = zeile(el), form = ([, , f, d, o], g = 1) => `<g transform="scale(${g})"><path class="fp" d="${d}"/><path class="${f} rand" ${o ? `fill-opacity="${o}"` : ""} d="${d}"/><path class="lt" d="M-9 8V30"/></g>`;
        const frage = () => (n < p.length ? `<b>${p[n][0]}:</b> In welchen Container?` : `<b>Alles sortiert</b>, ${fehler ? `${fehler === 1 ? "einmal" : `${fehler}-mal`} danebengegriffen.` : "ganz ohne Fehler."} Tipp auf einen Container für eine neue Runde.`);
        const mal = (vorn = "") => {
          const f = $(s, "#f"); f.style.transition = "none"; zu(f, 170, 62); f.getBoundingClientRect(); f.style.transition = "";
          $(s, "#ff").innerHTML = n < p.length ? form(p[n], 1.2) : ""; $$(s, ".v").forEach((g, i) => { g.innerHTML = wo[i].map((k, j) => `<g transform="translate(${-28 + j * 28} 16)">${form(p[k], 0.4)}</g>`).join(""); });
          $(s, "#zahl").textContent = `${n}/${p.length}`; z.innerHTML = vorn + frage();
        };
        let ruht = false;
        tippbar(s, ".c", (i) => {
          if (ruht) return;
          if (n === p.length) { n = fehler = 0; wo = [[], []]; mal(); return; }
          if (p[n][1] !== i) { fehler++; z.innerHTML = p[n][1] ? "<b>Halt.</b> Schon ein bisschen Farbe verdirbt das weiße Glas. Auch leicht gefärbtes gehört ins Buntglas." : "<b>Schade drum.</b> Farbloses Glas wird im Weißglas gebraucht."; return; }
          ruht = true; zu($(s, "#f"), 70 + i * 200, 122, " scale(.3)"); setTimeout(() => { wo[i].push(n); n++; ruht = false; mal("Passt. "); }, 360);
        });
        mal();
      },
    },
  ],
  paare: [["Soda", "senkt die Schmelztemperatur"], ["Kalk", "macht das Glas in Wasser haltbar"], ["Zinnbad", "macht die Fensterscheibe eben"], ["Altglas", "spart beim Schmelzen Energie"]],
  merk: "Glas ist geschmolzener Sand mit Soda und Kalk, der ohne Ordnung erstarrt. Fensterglas wird auf flüssigem Zinn glatt, und Altglas spart bei jedem Durchgang Energie.",
  frage: { f: "Warum schwimmt Fensterglas bei der Herstellung auf Zinn?", a: ["Damit es ganz eben wird", "Damit es schneller schmilzt", "Damit es nicht mehr zerbricht"], r: 0, w: "Auf dem flüssigen Metall verteilt sich das Glas von selbst völlig gleichmäßig. Schleifen ist nicht mehr nötig." },
  quellen: [["Umweltbundesamt: Factsheet Flachglas", "https://www.umweltbundesamt.de/sites/default/files/medien/3521/dokumente/factsheet_flachglas_fi_barrierefrei.pdf"], ["Umweltbundesamt: Glas und Altglas", "https://www.umweltbundesamt.de/daten/ressourcen-abfall/verwertung-entsorgung-ausgewaehlter-abfallarten/glas-altglas"], ["Baunetz Wissen: Recycling von Glas", "https://www.baunetzwissen.de/glas/fachwissen/herstellung-eigenschaften/recycling-von-glas-2445257"], ["Umweltbundesamt: Verpackungsglas", "https://www.umweltbundesamt.de/verpackungsglas?parent=71840"], ["oesterreich.gv.at: Weiß- und Buntglas", "https://www.oesterreich.gv.at/de/themen/bauen_und_wohnen/abfall/weiss-und-buntglas"]],
};
