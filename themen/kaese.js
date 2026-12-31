import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, wuerfel, grenze, T } from "../grafik.js";

const flasche = (x, y) => `<g transform="translate(${x} ${y})"><path class="fp rand" d="M-5 0H5V9Q9 13 9 19V38H-9V19Q-9 13 -5 9Z"/><rect x="-6" y="-4" width="12" height="6" class="fb rand"/><path class="lt" d="M-9 23H9"/></g>`;

export const karte = {
  id: "kaese", kat: "gemacht", titel: "Wie wird aus Milch Käse?", kurz: "Käse",
  deckel: `<path class="fc rand" d="M14 108L126 40C162 48 186 76 186 108V162H14Z"/><path class="fa rand" d="M126 40C162 48 186 76 186 108V162H172V108C172 82 150 58 114 47Z"/><path class="lt" d="M14 108H172"/><circle cx="56" cy="136" r="15" class="fp rand"/><circle cx="106" cy="126" r="10" class="fp rand"/><circle cx="142" cy="143" r="12" class="fp rand"/><ellipse cx="112" cy="80" rx="20" ry="11" class="fp rand"/><ellipse cx="66" cy="94" rx="11" ry="6" class="fp rand"/>`,
};

export default {
  einstieg: "Käse ist im Grunde Milch, der man den Großteil vom Wasser wegnimmt. Dafür braucht es Bakterien, ein Enzym aus dem Kälbermagen und vor allem Geduld.",
  schaetz: { f: "Wie viele Liter Milch braucht man für ein Kilo Hartkäse?", min: 1, max: 30, schritt: 1, r: 13, e: "Liter", w: "Rund 13 Liter. Der größte Teil davon rinnt als Molke wieder heraus. Für ein Kilo Frischkäse reichen etwa vier." },
  schritte: [
    {
      h: "Aus Milch wird eine Art Pudding",
      t: ["Zuerst kommen Milchsäurebakterien in die warme Milch. Sie fressen den Milchzucker und machen daraus Säure. Dann folgt das Lab, ein Enzym, das man früher nur aus Kälbermägen gewann. Heute wird es oft gentechnisch hergestellt.",
        "Lab verändert das Milcheiweiß so, dass die winzigen Kügelchen aneinander hängen bleiben. Nach rund einer halben Stunde bilden sie ein Netz, das Fett und Wasser festhält. Jetzt kann man die Milch schneiden."],
      g(el) {
        const r = wuerfel(17), K = []; let v = 0;
        for (let i = 0; i < 1500 && K.length < 44; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 78, x = 240 + q * Math.cos(a), y = 98 + q * Math.sin(a); if (K.every((k) => Math.hypot(k[0] - x, k[1] - y) > 18)) K.push([x, y, r() * 6.28, 0.7 + r()]); }
        const L = K.flatMap((a, i) => K.flatMap((b, j) => (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 29 ? [[i, j, r()]] : []))).sort((a, b) => a[2] - b[2]);
        const s = bild(el, 340, 196, "Kessel mit Milch, unter der Lupe verbinden sich Eiweißkügelchen", `<path class="fa rand" d="M10 84H132V126C132 164 108 180 71 180S10 164 10 126Z"/><ellipse cx="71" cy="84" rx="61" ry="15" class="fp rand"/><path id="w" class="ld" d="M30 82q8 -5 16 0t16 0M66 90q8 -5 16 0t16 0"/><g id="m"><path class="lt" d="M52 86L96 82"/><path class="fd rand" d="M66 84V30H78V84Q72 90 66 84Z"/><rect x="64" y="4" width="16" height="30" rx="4" class="fl"/></g><path class="lt" d="M112 78L178 32M112 92L190 172"/><circle cx="112" cy="85" r="8" class="lt"/><circle cx="240" cy="98" r="94" class="fgp"/><circle cx="240" cy="98" r="94" class="lt dick"/><g id="k"></g>`);
        const z = zeile(el);
        lauf(el, (t) => {
          const a = 7 * (1 - v) + 0.6, p = K.map(([x, y, w, f]) => [x + a * Math.sin(t * 2.2 * f + w), y + a * Math.cos(t * 1.9 * f + w * 2)]);
          $(s, "#k").innerHTML = `<path class="la dick" d="${L.slice(0, Math.round(L.length * v)).map(([i, j]) => `M${p[i].map((q) => q.toFixed(1)).join(" ")}L${p[j].map((q) => q.toFixed(1)).join(" ")}`).join("") || "M0 0"}"/><g class="voll">${p.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" class="fc rand"/>`).join("")}</g>`;
        });
        regler(el, { name: "Seit dem Lab", min: 0, max: 40, wert: 0, text: (w) => `${w} Minuten` }, (w) => {
          v = grenze((w - 8) / 24, 0, 1);
          setze($(s, "#w"), { opacity: v < 0.6 ? 1 : 0 }); setze($(s, "#m"), { opacity: v >= 1 ? 1 : 0 });
          z.innerHTML = v <= 0 ? "<b>Flüssig.</b> Die Eiweißkügelchen schwimmen frei herum." : v < 1 ? "Immer mehr Kügelchen <b>haften aneinander</b>." : "<b>Schnittfest.</b> Das Netz aus Eiweiß hält alles fest.";
        });
        zeile(el, "Schematisch, stark vergrößert.");
      },
    },
    {
      h: "Je feiner geschnitten, desto härter",
      t: ["Die feste Masse zerteilt man mit einer Käseharfe, einem Rahmen voller Drähte. Die Stücke heißen Bruch. An jeder Schnittfläche rinnt Molke heraus, das ist vor allem Wasser. Kleine Stücke haben mehr Schnittfläche und verlieren deshalb mehr davon.",
        "Für weichen Käse bleiben die Stücke bis zu eineinhalb Zentimeter groß, für harten schneidet man sie auf wenige Millimeter. Darum steckt in einem Kilo Hartkäse auch viel mehr Milch."],
      g(el) {
        const st = [["Kaum geschnitten: <b>Frischkäse</b>, weich und nass.", 4, "Rund <b>4 Liter</b> Milch."], ["Würfel wie ein Spielwürfel: <b>Weichkäse</b>.", 13, "Er braucht <b>mehr Milch</b> als Frischkäse."], ["Körner wie Erbsen: <b>Schnittkäse</b>.", 13, "Noch mehr Milch, aber <b>weniger als für Hartkäse</b>."], ["Körner wie Reis: <b>Hartkäse</b>, kaum noch Molke drin.", 13, "Rund <b>13 Liter</b> Milch."]], raster = [[1, 1, 108], [4, 2, 46], [8, 3, 25], [16, 4, 13]];
        const bilder = [`<path class="fd rand" d="M-40 -8H40Q36 26 0 28Q-36 26 -40 -8Z"/><path class="fc rand" d="M-34 -8Q-26 -28 -8 -20Q4 -34 16 -20Q32 -24 34 -8Z"/>`, `<path class="fp rand" d="M-40 -6V14C-40 32 40 32 40 14V-6Z"/><ellipse cy="-6" rx="40" ry="15" class="fp rand"/><path class="fc rand" d="M0 -6L14 8V28L-22 24V7Z"/>`, `<path class="fc rand" d="M-42 0L22 -28Q42 -16 42 0V24H-42Z"/><path class="lt" d="M-42 0H42"/><circle cx="-14" cy="12" r="4" class="fp rand voll"/><circle cx="14" cy="14" r="5" class="fp rand voll"/>`, `<path class="fa rand" d="M-46 -14V16C-46 38 46 38 46 16V-14Z"/><ellipse cy="-14" rx="46" ry="17" class="fc rand"/><path class="lt" d="M0 -14L30 -2M0 -14L-34 -3"/>`];
        let i = 0;
        const s = bild(el, 340, 214, "Bruch im Becken, fertiger Käse und die nötige Milch", `<rect x="8" y="14" width="212" height="116" class="fb"/><g id="b"></g><path class="lt fett" d="M6 8V132H222V8"/><g id="k" transform="translate(282 78)"></g>${T(8, 154, "Milch für ein Kilo:")}<g id="f"></g>`);
        const z = zeile(el);
        const mal = () => {
          const [n, m, h] = raster[i], b = 208 / n, l = i ? 1.6 : 0;
          $(s, "#b").innerHTML = `<g class="${i > 2 ? "duenn" : ""}">${Array.from({ length: n * m }, (_, q) => `<rect x="${(10 + (q % n) * b + l).toFixed(1)}" y="${(129 - (Math.floor(q / n) + 1) * h + l).toFixed(1)}" width="${b - 2 * l}" height="${h - 2 * l}" rx="${i ? 3 : 0}" class="fc rand"/>`).join("")}</g>`;
          $(s, "#k").innerHTML = bilder[i]; $(s, "#f").innerHTML = Array.from({ length: st[i][1] }, (_, q) => `<g opacity="${q > 3 && i < 3 ? 0.25 : 1}">${flasche(17 + q * 25.4, 170)}</g>`).join("");
          z.innerHTML = `${st[i][0]} ${st[i][2]}`;
        };
        mal();
        knopf(el, "Schneiden", (k) => { i = (i + 1) % 4; k.textContent = ["Schneiden", "Feiner schneiden", "Noch feiner", "Neue Milch"][i]; mal(); });
        zeile(el, "Vereinfacht. Blasse Flaschen: Wie viele davon dazukommen, hängt von der Sorte ab.");
      },
    },
    {
      h: "Pressen, dann ab ins Salzbad",
      t: ["Der Bruch kommt in eine Form mit Löchern. Hartkäse wird zusätzlich gepresst, am Anfang sanft und dann immer stärker. So rinnt noch mehr Molke ab, und die Körner wachsen zu einem Laib zusammen.",
        "Danach schwimmt der Laib in Wasser mit rund 20 Prozent Salz. Das zieht außen Flüssigkeit heraus, und eine Rinde entsteht. Außerdem würzt das Salz und macht den Käse haltbar."],
      g(el) {
        const r = wuerfel(29), korn = Array.from({ length: 56 }, (_, i) => [123 + (i % 8) * 13.4 + (r() - 0.5) * 5, 139 - Math.floor(i / 8) * 14 + (r() - 0.5) * 5, r() * 90]), salz = Array.from({ length: 26 }, () => [r() * 6.28, r(), 4 + r() * 3]); let art = 0;
        const form = `<path class="fd rand" d="M102 46H116V148H224V46H238V162H102Z"/><g class="voll">${[62, 84, 106, 128].map((y) => `<circle cx="109" cy="${y}" r="3.500" class="fl"/><circle cx="231" cy="${y}" r="3.500" class="fl"/>`).join("")}${[130, 157, 183, 210].map((x) => `<circle cx="${x}" cy="155" r="3.500" class="fl"/>`).join("")}</g><rect x="84" y="184" width="172" height="12" class="fb rand"/>`;
        const s = bild(el, 340, 204, "Käse in der Form, unter der Presse und im Salzbad", `<g class="s">${korn.map(([x, y, w]) => `<rect x="-6" y="-6" width="12" height="12" rx="3" class="fc rand" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})"/>`).join("")}${form}</g>
          <g class="s"><rect x="116" y="86" width="108" height="62" class="fc rand"/><path class="ld" d="M130 98l10 6M160 96l8 8M192 100l12 -4M126 124l12 -4M154 130l12 -6M186 126l10 8M206 116l8 6M172 112l8 -4"/>${form}<rect x="118" y="74" width="104" height="13" class="fl"/><path class="fa rand" d="M60 14H280V30H60ZM60 30H76V196H60ZM264 30H280V196H264Z"/><rect x="162" y="4" width="16" height="70" class="fl"/><path class="lt fett" d="M136 6H204"/></g>
          <g class="s"><path class="fb" d="M34 86H306V186H34Z"/><g id="z"></g><path class="fa rand" d="M100 74V116C100 146 240 146 240 116V74Z"/><ellipse cx="170" cy="74" rx="70" ry="20" class="fc rand"/><path class="lt fett" d="M32 58V188H308V58"/>${T(170, 176, "Salzwasser", "mitte aufb")}</g><g id="t"></g>`);
        const z = zeile(el);
        lauf(el, (t) => {
          $(s, "#t").innerHTML = art > 1 ? "" : [109, 130, 157, 183, 210, 231].map((x, i) => { const q = (t * (art ? 1.1 : 0.5) + i * 0.37) % 1, g = art ? 4.5 : 3; return `<circle cx="${x + (i ? (i === 5 ? 12 : 0) : -12)}" cy="${(166 + q * 18).toFixed(1)}" r="${g}" class="fb rand voll"/>`; }).join("");
          if (art > 1) $(s, "#z").innerHTML = salz.map(([a, p, g]) => { const q = 1 - ((t * 0.12 + p) % 1) * 0.75, x = 170 + Math.cos(a) * 170 * q, y = 112 + Math.abs(Math.sin(a)) * 80 * q; return x > 42 && x < 298 && y > 92 && y < 180 && !(y > 158 && x > 118 && x < 222) ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${g}" height="${g}" class="fp rand voll"/>` : ""; }).join("");
        });
        wahl(el, ["Form", "Presse", "Salzbad"], (i) => { art = i; $$(s, ".s").forEach((g, j) => setze(g, { opacity: i === j ? 1 : 0 })); z.innerHTML = ["Lockere Körner, die Molke <b>tropft von selbst</b> ab.", "Der Druck macht aus den Körnern <b>einen festen Laib</b>.", "Salz wandert hinein, <b>außen wird es fest</b>."][i]; });
      },
    },
    {
      h: "Im Keller wachsen die Löcher",
      t: ["Jetzt muss der Käse reifen und wird dabei immer wieder gewendet und gebürstet. Weichkäse kann schon nach etwa einer Woche fertig sein, Hartkäse braucht Monate, manchmal Jahre.",
        "Beim Emmentaler kommt der Laib einige Wochen in einen warmen Keller. Dort machen Propionsäurebakterien ein Gas, Kohlendioxid. Durch die Rinde kommt es kaum hinaus, also bläst es im weichen Teig Blasen auf. Das sind die Löcher."],
      g(el) {
        const l = [[74, 96, 13, 0], [112, 118, 17, 0.1], [104, 78, 9, 0.35], [150, 88, 15, 0.05], [186, 116, 14, 0.2], [214, 84, 17, 0], [252, 112, 15, 0.12], [150, 128, 8, 0.45], [246, 78, 8, 0.4], [60, 124, 8, 0.4], [180, 74, 6, 0.55], [220, 128, 8, 0.5]];
        const s = bild(el, 340, 186, "Aufgeschnittener Emmentaler, in dem Löcher wachsen", `<path id="r" class="fa rand"/><path id="i" class="fc"/><g id="l"></g><rect x="8" y="150" width="278" height="13" class="fd rand"/><path class="fd rand" d="M28 163H44V182H28ZM250 163H266V182H250Z"/><rect x="306" y="14" width="18" height="122" rx="9" class="fp rand"/><rect id="q" x="310" width="10" class="fa"/><circle cx="315" cy="144" r="14" class="fa rand"/>`);
        const z = zeile(el);
        regler(el, { name: "Reifezeit", min: 0, max: 18, wert: 2, text: (w) => `${w} Wochen` }, (w) => {
          const g = grenze((w - 4) / 6, 0, 1), o = 60 - g * 16, warm = w >= 4 && w <= 10, h = warm ? 92 : 44;
          setze($(s, "#r"), { d: `M22 ${62 - g * 4}Q22 60 34 60Q155 ${o - 10 * g} 272 60Q284 60 284 ${62 - g * 4}V138Q284 149 272 149H34Q22 149 22 138Z` });
          setze($(s, "#i"), { d: `M31 72Q155 ${o + 9 - 10 * g} 275 72V140H31Z` });
          $(s, "#l").innerHTML = l.map(([x, y, R, a]) => { const k = grenze((g - a) / (1 - a), 0, 1), c = R * Math.sqrt(k); return c > 1 ? `<circle cx="${x}" cy="${y - g * 2}" r="${c.toFixed(1)}" class="fp rand ${R < 12 ? "voll" : ""}"/>` : ""; }).join("");
          setze($(s, "#q"), { y: 136 - h, height: h });
          z.innerHTML = w < 4 ? "Kühler Keller, rund 10 Grad: Der Teig ist noch <b>ganz dicht</b>." : warm ? "Warmer Keller, rund 23 Grad: Die Bakterien <b>machen Gas</b>." : "Wieder kühl: Die Löcher bleiben, der <b>Geschmack</b> wird kräftiger.";
        });
      },
    },
  ],
  paare: [["Lab", "lässt die Milch fest werden"], ["Bruch", "die zerschnittene feste Milch"], ["Molke", "Flüssigkeit, die beim Schneiden abrinnt"], ["Propionsäurebakterien", "machen das Gas für die Löcher"]],
  merk: "Lab macht Milch fest, Schneiden und Pressen holen das Wasser heraus, und beim Reifen kommen Geschmack und Löcher dazu. Je kleiner der Bruch, desto härter der Käse.",
  frage: { f: "Warum wird Hartkäse härter als Weichkäse?", a: ["Der Bruch ist feiner, und es rinnt mehr Molke ab", "Er bekommt mehr Lab, und das Netz wird dichter", "Er enthält mehr Bakterien, und die festigen ihn"], r: 0, w: "Kleine Körner haben viel Oberfläche und verlieren mehr Wasser. Pressen und lange Reifung machen den Rest." },
  quellen: [["Tetra Pak: Handbuch der Milch- und Molkereitechnik, Käse", "https://dairyprocessinghandbook.tetrapak.com/de/node/2164"], ["Planet Wissen: Käse", "https://www.planet-wissen.de/gesellschaft/lebensmittel/kaese/index.html"], ["WEB.DE: Wie viel Milch in Käse steckt", "https://web.de/magazine/ratgeber/essen-trinken/kalorientabelle-kaese-kalorien-stecken-gouda-co-34407548"], ["KErn Bayern: Kompendium Milch, Käse und Co.", "https://kern.bayern.de/mam/cms03/shop/kompendien/dateien/kompendium_milch__kaese_co_2_auflage.pdf"]],
};
