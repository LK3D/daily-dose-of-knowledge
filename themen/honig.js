import { $, $$, bild, zeile, regler, knopf, lauf, ruhig, setze, tippbar, T } from "../grafik.js";

// Biene mit Blick nach rechts. g: Größe, w: Drehung, f: Flügelschlag (1 = ganz oben)
export const biene = (x, y, g = 1, w = 0, f = 1) => `<g transform="translate(${x} ${y}) scale(${g}) rotate(${w})"><g transform="translate(0 -4) scale(1 ${f})"><ellipse cx="-4" cy="-9" rx="7" ry="12" class="fp rand" transform="rotate(-24 -4 -9)"/><ellipse cx="6" cy="-9" rx="7" ry="12" class="fp rand" transform="rotate(20 6 -9)"/></g><ellipse rx="18" ry="11" class="fc rand"/><path class="lt fett" d="M-4 -10V10M5 -9V9"/><circle cx="18" cy="-1" r="7" class="fl"/></g>`;
const tropfen = "M0 -14C10 -2 10 10 0 10S-10 -2 0 -14Z";
const sechs = (x, y, r) => `M${Array.from({ length: 6 }, (_, i) => `${(x + r * Math.cos((i * Math.PI) / 3 + Math.PI / 6)).toFixed(1)} ${(y + r * Math.sin((i * Math.PI) / 3 + Math.PI / 6)).toFixed(1)}`).join("L")}Z`;

export const karte = { id: "honig", kat: "natur", titel: "Wie machen Bienen Honig?", kurz: "Honig", deckel: `<g transform="translate(14 10) scale(.86)">${[[62, 48], [138, 48], [24, 114], [100, 114], [176, 114], [62, 180], [138, 180]].map(([x, y], i) => `<path class="${i === 1 || i === 5 ? "fa" : i === 2 ? "fd" : "fc"} rand" d="${sechs(x, y, 40)}"/>`).join("")}</g><g transform="translate(98 116) rotate(-10)"><g transform="translate(0 -14)"><ellipse cx="-14" cy="-30" rx="22" ry="38" class="fp rand" transform="rotate(-26 -14 -30)"/><ellipse cx="20" cy="-30" rx="22" ry="38" class="fp rand" transform="rotate(20 20 -30)"/></g><ellipse rx="58" ry="36" class="fc rand"/><path class="lt sehrfett" d="M-28 -28V28M-8 -33V33M12 -33V33"/><circle cx="56" cy="-4" r="23" class="fl"/><circle cx="63" cy="-9" r="5" class="fp"/><path class="lt dick" d="M62 -26Q68 -44 80 -44M72 -20Q84 -34 94 -30"/></g>` };

export default {
  einstieg: "Honig ist kein fertiges Geschenk der Blumen. Bis er im Glas landet, geht er durch viele Bienenmägen und wird in der Wabe trocken gefächelt.",
  schaetz: { f: "Wie viele Millionen Blüten müssen Bienen für ein Kilo Honig anfliegen?", min: 0, max: 10, schritt: 0.5, r: 3.5, e: "Millionen", w: "Im Schnitt sind es drei bis vier Millionen Blüten. Ist die Ausbeute schlecht, können es bis zu zehn Millionen werden." },
  schritte: [
    {
      h: "Tanken bei der Blüte",
      t: ["Blüten locken Bienen mit Nektar, einem dünnen Zuckersaft. Die Sammlerin saugt ihn mit dem Rüssel auf und trägt ihn in einem eigenen Honigmagen heim, der vom Verdauungsmagen getrennt ist.",
        "Solange es genug gibt, bleibt sie bei derselben Blütenart. So kommt Pollen von Apfel zu Apfel, und so entstehen Sorten wie Akazienhonig. Manchmal sammelt sie auch Honigtau, einen süßen Saft, den Blattläuse ausscheiden. Daraus wird Waldhonig."],
      g(el) {
        const X = [24, 64, 104, 144, 184, 224], H = [112, 132, 106, 136, 114, 130], art = (i) => i % 2, korb = [292, 92];
        let sorte = -1, voll = 0, ziel = [246, 52], x = 246, y = 52, dann = null, links = true, leer = X.map(() => 0), zuletzt = 0;
        const rot = (cx, cy) => `${[0, 1, 2, 3, 4].map((k) => `<ellipse cx="${cx}" cy="${cy - 11}" rx="7" ry="11" class="fa rand" transform="rotate(${k * 72} ${cx} ${cy})"/>`).join("")}<circle cx="${cx}" cy="${cy}" r="6" class="fc rand voll"/>`;
        const glocke = (cx, cy) => `<path class="fb rand" d="M${cx - 15} ${cy - 16}C${cx - 18} ${cy + 6} ${cx - 8} ${cy + 14} ${cx} ${cy + 14}S${cx + 18} ${cy + 6} ${cx + 15} ${cy - 16}L${cx + 7} ${cy - 6}L${cx} ${cy - 18}L${cx - 7} ${cy - 6}Z"/>`;
        const s = bild(el, 340, 214, "Wiese mit zwei Blütenarten, Biene und Bienenstock", `<path class="fd" d="M0 196Q170 182 340 196V214H0Z"/>${T(10, 22, "Honigmagen", "klein")}<g id="m"></g>
          ${X.map((cx, i) => `<g class="b"><rect x="${cx - 20}" y="${H[i] - 26}" width="40" height="${200 - H[i] + 26}" fill="transparent"/><path class="lb fett" d="M${cx} 198V${H[i] + 8}"/><path class="fb rand" d="M${cx} ${H[i] + 48}q14 -14 18 -2q-8 8 -18 2Z"/>${art(i) ? glocke(cx, H[i]) : rot(cx, H[i])}</g>`).join("")}
          <g class="b"><path class="lt fett" d="M268 168V196M316 168V196"/><rect x="258" y="82" width="68" height="44" class="fb rand"/><rect x="258" y="126" width="68" height="44" class="fb rand"/><path class="fl" d="M250 70H334V83H250Z"/><rect x="276" y="152" width="32" height="8" rx="4" class="fl"/><path class="lt dick" d="M284 100H300M284 140H300"/></g><g id="n"></g>`);
        const z = zeile(el, "Schick die Biene los: Tipp auf eine Blüte.");
        const mal = (t) => {
          zuletzt = t;
          const dx = ziel[0] - x, dy = ziel[1] - y, f = ruhig() ? 1 : 0.07; x += dx * f; y += dy * f;
          if (Math.abs(dx) > 3) links = dx < 0;
          if (dann && Math.hypot(ziel[0] - x, ziel[1] - y) < 5) { const d = dann; dann = null; d(); }
          const wo = y + 3 * Math.sin(t * 6);
          $(s, "#n").innerHTML = `<g transform="translate(${x.toFixed(1)} ${wo.toFixed(1)}) scale(${links ? -1 : 1} 1)">${biene(0, 0, 0.92, 0, ruhig() ? 1 : 0.72 + 0.28 * Math.sin(t * 45))}${voll ? `<g class="voll"><circle cx="-6" cy="12" r="3.500" class="fa rand"/><circle cx="4" cy="13" r="3.500" class="fa rand"/></g>` : ""}</g>`;
          $(s, "#m").innerHTML = [0, 1, 2].map((k) => `<path d="${tropfen}" transform="translate(${106 + k * 24} 20) scale(.85)" class="${k < voll ? "fc" : "fd"} rand"/>`).join("");
          $$(s, ".b").forEach((g, i) => { if (i < 6) setze(g, { opacity: leer[i] ? 0.45 : 1 }); });
        };
        tippbar(s, ".b", (i) => {
          if (dann) return;
          if (i === 6) {
            if (voll < 3) { z.innerHTML = voll ? "Der Honigmagen ist <b>noch nicht voll</b>. Eine Blüte geht noch." : "Zuerst Nektar holen: Tipp auf eine Blüte."; return; }
            ziel = [korb[0], korb[1] - 44]; dann = () => { voll = 0; sorte = -1; leer = leer.map(() => 0); z.innerHTML = "<b>Abgeliefert.</b> Alles von einer Blütenart, so entsteht Sortenhonig."; };
          } else if (sorte >= 0 && art(i) !== sorte) { z.innerHTML = "Diese Blüte lässt sie aus. Sie bleibt <b>bei derselben Art</b>."; return; }
          else if (leer[i]) { z.innerHTML = "Hier war sie schon. Nimm die <b>nächste gleiche</b> Blüte."; return; }
          else { sorte = art(i); ziel = [X[i] + 4, H[i] - 24]; dann = () => { leer[i] = 1; voll++; z.innerHTML = voll === 1 ? "Der erste Nektar ist drin, und am Körper klebt <b>Pollen</b>." : voll === 2 ? "Der Pollen landet auf der <b>nächsten Blüte</b>." : "<b>Vollgetankt.</b> Tipp jetzt auf den Bienenstock."; }; }
          mal(zuletzt);
          if (ruhig()) mal(zuletzt);
        });
        zeile(el, "Vereinfacht, für eine Ladung braucht sie viel mehr Blüten."); lauf(el, mal);
      },
    },
    {
      h: "Von Biene zu Biene",
      t: ["Schon im Honigmagen beginnt die Arbeit. Enzyme spalten den Zucker im Nektar in Traubenzucker und Fruchtzucker auf.",
        "Im Stock würgt die Sammlerin den Saft wieder heraus und gibt ihn an eine jüngere Kollegin weiter. Die gibt ihn der nächsten. Jedes Mal kommen Enzyme dazu, und jedes Mal verdunstet etwas Wasser. Der Saft wird dicker und haltbarer."],
      g(el) {
        let n = 0;
        const paare = [[218, 128], [268, 122], [226, 176], [276, 170]], w = [[240, 98], [292, 142], [250, 206], [198, 150], [250, 150], [296, 120], [218, 194], [286, 194], [266, 98], [226, 149], [274, 148], [304, 157]], six = (x, y, k) => `<path d="${sechs(x, y, 9)}" class="${k} rand"/>`;
        const s = bild(el, 340, 224, "Vier Bienen geben einen Tropfen weiter, die Lupe zeigt den Zucker darin", `${[0, 1, 2, 3].map((i) => biene(40 + i * 82, 34, 1.1)).join("")}<path id="v" class="lt punktiert"/><path id="t" d="${tropfen}" class="fc rand"/><circle cx="250" cy="150" r="64" class="fp rand"/><g id="l" class="voll"></g>
          <g class="voll">${six(20, 136, "fa")}${six(20, 166, "fb")}<circle cx="20" cy="196" r="4" class="fd rand"/></g>${T(38, 140, "Traubenzucker", "klein")}${T(38, 170, "Fruchtzucker", "klein")}${T(38, 200, "Wasser", "klein")}`);
        const z = zeile(el);
        const mal = () => {
          const x = 40 + n * 82, g = 1.3 - n * 0.16, da = [12, 9, 6, 4][n], auf = [0, 2, 3, 4][n];
          setze($(s, "#t"), { transform: `translate(${x} 70) scale(${g})` }); setze($(s, "#v"), { d: `M${x} 78L${206 + n * 6} 102M${x} 78L${270 + n * 6} 90` });
          $(s, "#l").innerHTML = w.slice(0, da).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4" class="fd rand"/>`).join("") + paare.map(([a, b], i) => { const d = i < auf ? 14 : 8; return `${i < auf ? "" : `<path class="lt fett" d="M${a - 8} ${b}H${a + 8}"/>`}${six(a - d, b - (i < auf ? 3 : 0), "fa")}${six(a + d, b + (i < auf ? 4 : 0), "fb")}`; }).join("");
          z.innerHTML = ["Frischer Nektar: viel Wasser, der Zucker hängt <b>paarweise</b> zusammen.", "Die Enzyme spalten die ersten Paare, etwas Wasser ist weg.", "Schon deutlich dicker und süßer.", "<b>Fast Honig.</b> Jetzt kommt er in die Wabe."][n];
        };
        zeile(el, "Schematisch, die Lupe zeigt nur ein paar Teilchen."); mal();
        knopf(el, "Weitergeben", (k) => { n = (n + 1) % 4; mal(); k.textContent = n === 3 ? "Noch einmal" : "Weitergeben"; });
      },
    },
    {
      h: "Trocken fächeln",
      t: ["In der Wabe ist der Saft noch zu nass und würde gären. Nektar besteht zu 40 bis 70 Prozent aus Wasser. In reifem Honig sind es nur noch rund 18 bis 20 Prozent.",
        "Also schlagen die Bienen mit den Flügeln und machen Durchzug, bis das Wasser verdunstet ist. Ein ganzes Volk schafft das nur gemeinsam, in einem starken Stock leben im Sommer etwa 60.000 Bienen."],
      g(el) {
        const s = bild(el, 340, 190, "Bienen fächeln über einer Wabenzelle, bis das Wasser verdunstet ist", `<path class="fd rand" d="M-6 40V148L46 172L98 148V40ZM242 40V148L294 172L346 148V40Z" opacity=".55"/><path class="fd" d="M108 40V148L170 174L232 148V40Z"/><path id="h" class="fc rand"/><path class="lt fett" d="M108 40V148L170 174L232 148V40"/><g id="d"></g><g id="b"></g><text id="t" x="170" y="146" class="gross mitte aufc"></text>`);
        s.insertAdjacentHTML("afterbegin", `<g class="zu"></g>`);
        const z = zeile(el); let w = 0, y = 40, zeit = 0;
        const mal = (t) => {
          zeit = t; const f = w < 10 && !ruhig() ? 0.55 + 0.45 * Math.sin(t * 40) : 1;
          $(s, "#b").innerHTML = biene(50, 34, 1.25, 8, f) + `<g transform="translate(290 34) scale(-1 1)">${biene(0, 0, 1.25, 8, f)}</g>`;
          $(s, "#d").innerHTML = w < 10 ? [0, 1, 2, 3, 4, 5].slice(0, 6 - Math.floor(w / 2)).map((k) => { const q = (t * 0.45 + k * 0.37) % 1; return `<circle cx="${122 + ((k * 41) % 97) + 6 * Math.sin(t * 3 + k)}" cy="${y - 4 - q * (y - 6)}" r="4.500" class="fb rand voll" opacity="${q > 0.8 ? 0.35 : 1}"/>`; }).join("") + `<path class="lt dick" opacity=".5" d="M84 24q10 -6 20 0t20 0M84 38q10 -6 20 0t20 0M256 24q-10 -6 -20 0t-20 0M256 38q-10 -6 -20 0t-20 0"/>` : "";
        };
        lauf(el, mal);
        regler(el, { name: "Fächeln", min: 0, max: 10, wert: 0, text: (v) => (v === 10 ? "fertig" : `${v} von 10`) }, (v) => {
          w = v; const wasser = Math.round(65 - v * 4.7); y = 161 - (35 / (1 - wasser / 100)) * 1.08;
          setze($(s, "#h"), { d: `M110 ${y}H230V147L170 172L110 147Z` }); $(s, "#t").textContent = `${wasser} %`; mal(zeit);
          z.innerHTML = v === 10 ? "<b>Reif.</b> So wenig Wasser, dass nichts mehr gärt." : `Noch <b>${wasser} %</b> Wasser, zu viel zum Lagern.`;
        });
      },
    },
    {
      h: "Deckel drauf",
      t: ["Ist der Honig trocken genug, verschließen die Bienen die Zelle mit einem Deckel aus Wachs. Das ist ihr Wintervorrat, denn im Winter blüht nichts.",
        "Der verdeckelte Honig ist auch das Zeichen für die Imkerin. Sie nimmt die Waben heraus, hebt die Deckel ab und schleudert den Honig aus den Zellen. Verdeckle die Wabe selbst."],
      g(el) {
        const p = []; for (let r = 0; r < 5; r++) for (let c = 0; c < (r % 2 ? 4 : 5); c++) p.push([28 + c * 44 + (r % 2 ? 22 : 0), 28 + r * 38]);
        const wasser = [18, 34, 0, 18, 17, 18, 0, 41, 17, 26, 18, 0, 18, 38, 18, 17, 0, 29, 18, 17, 0, 18, 33], reif = (i) => wasser[i] < 20; let zu, leer = false;
        const s = bild(el, 340, 208, "Wabe mit offenen und verdeckelten Zellen, daneben ein Honigglas", `${p.map(([x, y], i) => `<g class="c"><path d="${sechs(x, y, 25)}" class="rand"/><path class="lt" d="M${x - 10} ${y - 5}q10 -6 20 0M${x - 10} ${y + 5}q10 -6 20 0"/>${T(x, y + 5, wasser[i] || "", "mitte aufc")}</g>`).join("")}
          <path class="fp" d="M250 84H326V178Q326 188 316 188H260Q250 188 250 178Z"/><path id="f" class="fc"/><path class="lt fett" d="M250 84H326V178Q326 188 316 188H260Q250 188 250 178Z"/><rect x="244" y="64" width="88" height="20" rx="4" class="fa rand"/>`);
        const z = zeile(el, "Die Zahl zeigt das Wasser in Prozent. Verdeckle nur <b>reife Zellen</b> mit höchstens 20.");
        const offen = () => p.filter((_, i) => reif(i) && !zu.has(i)).length;
        const mal = () => { $$(s, ".c").forEach((g, i) => { const d = zu.has(i); setze(g.children[0], { class: `${d ? (leer ? "fd" : "fp") : "fc"} rand` }); setze(g.children[1], { opacity: d && !leer ? 1 : 0 }); setze(g.children[2], { opacity: d ? 0 : 1 }); }); setze($(s, "#f"), { d: leer ? "M252 100H324V178Q324 186 316 186H260Q252 186 252 178Z" : "" }); };
        const neu = () => { leer = false; zu = new Set(p.map((_, i) => i).filter((i) => reif(i) && ![0, 4, 5, 12, 14, 18].includes(i))); mal(); };
        tippbar(s, ".c", (i) => { if (leer || zu.has(i)) return; if (!reif(i)) { z.innerHTML = `<b>${wasser[i]} %</b> ist noch zu nass. Das würde unter dem Deckel gären.`; return; } zu.add(i); mal(); z.innerHTML = offen() ? `Deckel drauf. Noch <b>${offen()}</b> reife ${offen() === 1 ? "Zelle" : "Zellen"}.` : "<b>Alles Reife ist verdeckelt.</b> Jetzt darf geschleudert werden."; });
        neu();
        knopf(el, "Honig schleudern", (k) => {
          if (leer) { neu(); k.textContent = "Honig schleudern"; z.innerHTML = "Neue Wabe: Verdeckle die Zellen mit höchstens 20 Prozent."; return; }
          if (offen()) { z.innerHTML = `Die Imkerin wartet noch: <b>${offen()}</b> reife ${offen() === 1 ? "Zelle ist" : "Zellen sind"} offen.`; return; }
          leer = true; mal(); k.textContent = "Neue Wabe"; z.innerHTML = "<b>Geerntet.</b> Die nassen Zellen bleiben für die Bienen.";
        });
      },
    },
  ],
  paare: [["Honigmagen", "Tank für den Nektar auf dem Heimflug"], ["Enzyme", "spalten den Zucker im Nektar auf"], ["Fächeln", "lässt das Wasser verdunsten"], ["Wachsdeckel", "verschließt den reifen Honig"]],
  merk: "Bienen sammeln Nektar, geben Enzyme dazu und fächeln das Wasser heraus. Erst wenn nur noch rund 18 bis 20 Prozent Wasser drin sind, kommt der Wachsdeckel drauf.",
  frage: { f: "Warum verdirbt Honig praktisch nicht?", a: ["Weil die Bienen Salz dazugeben", "Weil er kaum Wasser enthält", "Weil er immer kühl gelagert wird"], r: 1, w: "Hefen und Bakterien brauchen Wasser. Bei so viel Zucker und so wenig Wasser können sie nicht wachsen." },
  quellen: [["Planet Wissen: So entsteht Bienenhonig", "https://www.planet-wissen.de/natur/insekten_und_spinnentiere/bienen/pwiehonig100.html"], ["Bayerisches Institut für Bienenkunde: Honigkurs", "https://lwg.bayern.de/mam/cms06/bienen/dateien/honigkurs_teil_1_produktinformation_2021.pdf"], ["LAVES Celle: Wassergehalt im Honig", "https://www.laves.niedersachsen.de/download/42476/Wassergehalt_im_Honig.pdf"], ["Stuttgarter Zeitung: Bienen und Honig", "https://www.stuttgarter-zeitung.de/wissen/ratgeber-bienen-und-honig-warum-ist-honig-so-gesund-79236766.html"]],
};
