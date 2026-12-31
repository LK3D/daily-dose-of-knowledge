import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, wuerfel, zahl, T } from "../grafik.js";

const sechs = (x, y, r) => `M${[0, 1, 2, 3, 4, 5].map((i) => `${(x + r * Math.cos((i * Math.PI) / 3)).toFixed(1)} ${(y + r * Math.sin((i * Math.PI) / 3)).toFixed(1)}`).join("L")}Z`;

export const karte = {
  id: "bleistift", kat: "gemacht", titel: "Wie kommt die Mine in den Bleistift?", kurz: "Bleistift",
  deckel: `<g transform="rotate(45 100 100)"><rect x="-6" y="80" width="22" height="40" rx="8" class="fa rand"/><rect x="14" y="78" width="16" height="44" class="fd rand"/><rect x="30" y="78" width="110" height="44" class="fc rand"/><path class="lt" d="M30 93H140M30 107H140"/><path class="fp rand" d="M140 78L198 97V103L140 122Q134 114 140 107Q134 100 140 93Q134 86 140 78Z"/><path class="fl" d="M176 89.500L208 100L176 110.500Z"/></g>`,
};

export default {
  einstieg: "In deinem Bleistift ist kein Blei, auch früher war keines drin. Und die Mine wird gar nicht hineingeschoben, obwohl es ganz so aussieht.",
  schaetz: { f: "Bei wie viel Grad wird eine Bleistiftmine gebrannt?", min: 50, max: 2000, schritt: 50, r: 1000, e: "Grad", w: "Bei rund 1000 Grad, je nach Hersteller zwischen 800 und 1300. Das ist so heiß wie in einem Ofen für Keramik." },
  schritte: [
    {
      h: "Der Name ist ein alter Irrtum",
      t: ["Im 16. Jahrhundert stieß man in England auf ein dunkles, weiches Mineral, das beim Reiben kräftige Striche hinterließ. Die Bauern markierten damit ihre Schafe. Man hielt es für eine Art Blei, und der Name blieb hängen.",
        "Erst im 18. Jahrhundert erkannte ein Chemiker, dass es etwas ganz anderes ist: Grafit, eine Form von Kohlenstoff. Der heutige Name kommt vom griechischen Wort für Schreiben. Tipp die Schafe an."],
      g(el) {
        const p = [[62, 74, 0.86], [170, 60, 0.8], [276, 78, 0.88], [112, 146, 1.1], [232, 148, 1.12]], an = new Set();
        const zeichen = ["M-12 -8L10 10M10 -8L-12 10", "M-13 0H11M-1 -11V11", "M-12 8L-1 -10L10 8Z", "M-13 -7H11M-13 1H11M-13 9H11", "M-12 9V-9L10 9V-9"];
        const s = bild(el, 340, 200, "Fünf Schafe auf der Weide, die man mit Grafit markieren kann", `<g class="zu"></g><path class="fb" d="M-4 74Q80 30 176 66T344 58V204H-4Z"/><path class="ld dick" d="M20 178l4 -10l4 10M150 108l4 -10l4 10M316 122l4 -10l4 10M182 190l4 -10l4 10M36 112l4 -10l4 10"/>${p.map(([x, y, g], i) => `<g class="sch" transform="translate(${x} ${y}) scale(${i % 2 ? -g : g} ${g})"><path class="lt fett" d="M-16 18V36M-6 20V38M10 20V38M20 18V36"/><path class="fp rand" d="M-28 10C-42 6 -38 -12 -26 -12C-26 -26 -8 -28 -3 -20C6 -30 22 -24 22 -14C36 -14 38 6 26 10C24 22 8 24 2 18C-6 26 -26 22 -28 10Z"/><path class="fl" d="M28 -16C40 -22 52 -12 50 0C48 8 38 8 34 2C30 -2 26 -10 28 -16Z"/><path class="fl" d="M30 -14L20 -8L28 -6Z"/><circle cx="41" cy="-7" r="2.200" class="fp"/><path class="lt fett z" d="${zeichen[i]}" transform="translate(-2 -2)" opacity="0"/></g>`).join("")}`);
        const z = zeile(el), mal = () => { $$(s, ".z").forEach((q, i) => setze(q, { opacity: an.has(i) ? 1 : 0 })); z.innerHTML = !an.size ? "Noch kein Schaf ist <b>markiert</b>." : an.size < 5 ? `<b>${an.size} von 5</b> markiert. Der Grafit reibt sich an der Wolle ab.` : "<b>Alle markiert.</b> So nutzten die Bauern den Grafit zuerst."; };
        tippbar(s, ".sch", (i) => { if (an.has(i)) an.delete(i); else an.add(i); mal(); }); mal();
      },
    },
    {
      h: "Mehr Ton, härterer Strich",
      t: ["Die Mine ist ein Gemisch. Grafitpulver wird mit Ton und Wasser zu einem Teig verrührt, zu dünnen Strängen gepresst und gebrannt. Danach saugt sie sich noch mit Wachs voll. Der Franzose Conté meldete das Rezept 1795 zum Patent an.",
        "Viel Ton macht die Mine hart und den Strich hell, viel Grafit macht sie weich und dunkel. H steht für hart, B für weich, und HB liegt dazwischen."],
      g(el) {
        const r = wuerfel(19), k = []; for (let i = 0; i < 4000 && k.length < 190; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 63, x = 78 + q * Math.cos(a), y = 82 + q * Math.sin(a); if (k.every((c) => Math.hypot(c[0] - x, c[1] - y) > 7.4)) k.push([x, y]); }
        const s = bild(el, 340, 180, "Schnitt durch die Mine und eine Schriftprobe", `<circle cx="78" cy="82" r="72" class="fp"/><g id="k" class="voll"></g><circle cx="78" cy="82" r="72" class="lt dick"/><circle cx="16" cy="170" r="5" class="fl voll"/>${T(26, 174, "Grafit", "klein")}<circle cx="78" cy="170" r="5" class="fc rand voll"/>${T(88, 174, "Ton", "klein")}<circle cx="124" cy="170" r="5" class="fd rand voll"/>${T(134, 174, "Wachs", "klein")}<rect x="182" y="10" width="152" height="144" class="fgp rand"/><path class="ld" d="M182 70H334M182 104H334M182 138H334"/><text id="t" x="258" y="44" class="gross mitte"></text><path id="s" class="lt" d="M196 100C206 60 218 66 212 88S206 108 220 92S236 78 234 92S242 104 250 88S262 80 260 94S270 104 278 84S294 60 292 82S290 106 322 86M198 132C230 122 280 142 322 126"/>`);
        const z = zeile(el);
        regler(el, { name: "Anteil Ton", min: 25, max: 41, wert: 29, text: (w) => `${w} %` }, (w) => {
          const n = k.length, ton = Math.round((n * w) / 100), wachs = Math.round(n * 0.11);
          $(s, "#k").innerHTML = k.map(([x, y], i) => { const j = (i * 71) % n; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="${j < ton ? "fc rand" : j < ton + wachs ? "fd rand" : "fl"}"/>`; }).join("");
          const f = (41 - w) / 16; $(s, "#s").setAttribute("style", `stroke-width:${(1.4 + f * 5).toFixed(1)}`); setze($(s, "#s"), { opacity: (0.4 + f * 0.6).toFixed(2) });
          $(s, "#t").textContent = w <= 26 ? "2B" : w <= 31 ? "HB" : w < 39 ? "HB bis 2H" : "2H";
          z.innerHTML = w <= 26 ? "<b>Weich:</b> dunkler, breiter Strich, gut zum Zeichnen." : w <= 31 ? "<b>Mittel:</b> der übliche Stift zum Schreiben." : w < 39 ? "Wird härter und heller." : "<b>Hart:</b> feiner, heller Strich.";
        });
        zeile(el, "Anteile aus einem Labortest, je nach Marke anders.");
      },
    },
    {
      h: "Ein Sandwich aus zwei Brettchen",
      t: ["Der Trick beim Holz: Niemand bohrt ein Loch. Man nimmt ein dünnes Brettchen und fräst Rillen hinein, für jeden Stift eine. In die Rillen kommen Leim und die fertigen Minen.",
        "Dann klebt man ein zweites Brettchen mit den gleichen Rillen darauf und presst alles zusammen. Erst danach werden die einzelnen Stifte herausgefräst und lackiert. Sechs Kanten haben viele, damit sie nicht vom Tisch rollen."],
      g(el) {
        const x = [0, 1, 2, 3, 4, 5].map((i) => 50 + i * 48), y = 96; let i = 0;
        const brett = (oben, rillen) => `<path class="fc rand" d="M22 ${oben ? y - 27 : y + 27}H318V${y}${rillen ? [...x].reverse().map((a) => `H${a + 9}A9 9 0 0 ${oben ? 0 : 1} ${a - 9} ${y}`).join("") : ""}H22Z"/><path class="ld" d="M40 ${oben ? y - 19 : y + 19}H120M150 ${oben ? y - 21 : y + 21}H210M236 ${oben ? y - 18 : y + 18}H300"/>`;
        const minen = `<g>${x.map((a) => `<circle cx="${a}" cy="${y}" r="8" class="fl"/>`).join("")}</g>`;
        const st = ["Ein dünnes, glattes <b>Brettchen</b>.", "<b>Halbrunde Rillen</b>, nebeneinander gefräst.", "<b>Leim und Minen</b> liegen in den Rillen.", "Der <b>Deckel</b> kommt drauf, dann wird gepresst.", "Aus dem Sandwich werden <b>sechs Stifte</b> gefräst.", "Lackieren, spitzen, <b>fertig</b>. Die Mine war nie eingeschoben."];
        const s = bild(el, 340, 176, "Schnitt durch Holzbrettchen, Minen und fertige Stifte", `<g id="b"></g>`);
        const z = zeile(el);
        const mal = () => {
          $(s, "#b").innerHTML = i === 0 ? brett(0, 0) : i === 1 ? brett(0, 1) + x.map((a) => `<path class="la dick" d="M${a} 28V${y - 8}M${a - 6} ${y - 16}L${a} ${y - 8}L${a + 6} ${y - 16}"/>`).join("") : i === 2 ? brett(0, 1) + `<path class="lb fett" d="${[22, ...x.map((a) => a + 10)].map((a, j) => `M${a + 3} ${y - 1}H${j < 6 ? x[j] - 13 : 315}`).join("")}"/>` + minen : i === 3 ? `<path class="lt dick" d="M80 14V52M72 43L80 52L88 43M260 14V52M252 43L260 52L268 43"/>` + brett(0, 1) + brett(1, 1) + minen
            : i === 4 ? `<g opacity="0.35">${brett(0, 0)}${brett(1, 0)}</g>${x.map((a) => `<path class="fc rand" d="${sechs(a, y, 22)}"/><path class="lt" d="M${a - 22} ${y}H${a + 22}"/>`).join("")}${minen}`
            : [0, 1, 2, 3].map((j) => `<g transform="translate(0 ${14 + j * 40})"><rect x="16" y="0" width="236" height="26" class="f${"abca"[j]} rand"/><path class="lt" d="M16 9H252M16 17H252"/><path class="fp rand" d="M252 0L300 11V15L252 26Q247 21 252 17Q247 13 252 9Q247 5 252 0Z"/><path class="fl" d="M282 7L310 13L282 19Z"/></g>`).join("");
          z.innerHTML = st[i];
        };
        mal();
        knopf(el, "Rillen fräsen", (k) => { i = (i + 1) % 6; k.textContent = ["Rillen fräsen", "Minen einlegen", "Zweites Brettchen", "Stifte fräsen", "Lackieren", "Von vorne"][i]; mal(); });
        zeile(el, "Blick von vorne auf den Schnitt, vereinfacht.");
      },
    },
    {
      h: "Schreiben heißt abreiben",
      t: ["Grafit besteht aus hauchdünnen Schichten, die nur schwach aneinander haften. Papier ist unter der Lupe rau und voller Fasern. Ziehst du die Mine darüber, bleiben winzige Blättchen hängen. Dein Strich ist also Abrieb.",
        "Oft liest man, ein Bleistift reiche für 56 Kilometer. Geprüft hat das laut dem Magazin, das die Zahl druckte, niemand. Eine andere Schätzung kommt für 100.000 Wörter auf gut drei Kilometer."],
      g(el) {
        const r = wuerfel(13), h = (x) => 140 + 7 * Math.sin(x * 0.11) + 4 * Math.sin(x * 0.27 + 1), fl = Array.from({ length: 150 }, () => [22 + r() * 296, r(), r() * 40 - 20, 7 + r() * 7]); let hart = 0, weg = 0;
        const s = bild(el, 340, 196, "Mine reibt sich an Papierfasern ab", `<g class="zu"></g><path class="fd" d="M0 200V${h(0)}${Array.from({ length: 69 }, (_, i) => `L${i * 5} ${h(i * 5).toFixed(1)}`).join("")}V200Z"/>${Array.from({ length: 26 }, (_, i) => { const x = i * 14 - 10, y = 150 + (i * 17) % 42; return `<path class="ld dick" d="M${x} ${y}q14 ${i % 2 ? -14 : 12} 30 ${i % 3 ? 2 : -5}"/>`; }).join("")}<path class="lt" d="M0 ${h(0)}${Array.from({ length: 69 }, (_, i) => `L${i * 5} ${h(i * 5).toFixed(1)}`).join("")}"/><g id="f" class="voll"></g><g id="m"><g transform="rotate(28)"><path class="fc rand" d="M-34 -190H34V-74L22 -56H-22L-34 -74Z"/><path class="lt" d="M-12 -190V-66M12 -190V-66"/><path class="fp rand" d="M-34 -74Q-24 -66 -12 -74Q0 -66 12 -74Q24 -66 34 -74L15 -32H-15Z"/><path class="fl" d="M-15 -32H15L6 -3Q0 2 -6 -3Z"/></g></g>`);
        const z = zeile(el);
        const mal = () => {
          const x = 20 + weg * 2.6; setze($(s, "#m"), { transform: `translate(${x} ${(h(x) - 2).toFixed(1)})` });
          const da = fl.slice(0, hart ? 44 : 150).filter((f) => f[0] < x);
          $(s, "#f").innerHTML = da.map(([a, q, w, b]) => `<path class="fl" transform="translate(${a.toFixed(1)} ${(h(a) - 1 - (hart ? 0 : q * 7)).toFixed(1)}) rotate(${w.toFixed(0)})" d="M${-b / 2} 1.500L${-b / 2 + 2} -1.500H${b / 2}L${b / 2 - 2} 1.500Z"/>`).join("");
          z.innerHTML = weg < 5 ? "Zieh den Stift nach rechts." : hart ? "Harte Mine: <b>wenige Blättchen</b> bleiben hängen, der Strich ist hell." : "Weiche Mine: <b>viele Blättchen</b> bleiben hängen, der Strich ist dunkel.";
        };
        regler(el, { name: "Stift ziehen", min: 0, max: 100, wert: 35, text: (w) => (w < 5 ? "Start" : w > 95 ? "Ende" : `${zahl(w)} %`) }, (w) => { weg = w; mal(); });
        wahl(el, ["Weiche Mine", "Harte Mine"], (i) => { hart = i; mal(); });
        zeile(el, "Schematisch, stark vergrößert.");
      },
    },
  ],
  paare: [["Grafit", "bleibt als dunkler Strich am Papier"], ["Ton", "macht die Mine härter"], ["2B", "Bezeichnung für eine weiche Mine"], ["Rille", "Platz für die Mine im Brettchen"]],
  merk: "Die Mine aus Grafit und Ton wird zwischen zwei Brettchen mit Rillen geklebt, erst dann fräst man die Stifte heraus. Blei war nie drin, der Name ist ein Irrtum.",
  frage: { f: "Dein Strich ist dir zu hell. Welcher Stift hilft?", a: ["Einer mit 2H, da steckt mehr Ton drin", "Einer mit 2B, da steckt mehr Grafit drin", "Ein alter, da steckt noch Blei drin"], r: 1, w: "B-Minen sind weicher und geben mehr Grafit ab. Ton macht die Mine härter und den Strich heller." },
  quellen: [["Dr. Web: Bleistift, Geschichte und Herstellung", "https://www.drweb.de/bleistift/"], ["Lexikaliker: Bleistiftherstellung Schritt für Schritt", "https://www.lexikaliker.de/?p=1172"], ["Futura: Woraus besteht ein Bleistift?", "https://www.futura-sciences.com/de/?p=1149"], ["Chemie.de: Graphit", "https://www.chemie.de/lexikon/Graphit.html"], ["Wochenblatt: Warum im Bleistift kein Blei steckt", "https://www.wochenblatt-reporter.de/c-ratgeber/warum-im-bleistift-gar-kein-blei-steckt-und-andere-erstaunliche-fakten-rund-um-das-schreibwerkzeug_a846696"]],
};
