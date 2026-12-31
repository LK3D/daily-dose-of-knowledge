import { $, $$, bild, zeile, regler, knopf, lauf, setze, tippbar, wuerfel, grenze, ruhig, zahl, T } from "../grafik.js";

// Wolke aus Kreisen mit gemeinsamem Umriss
const wolke = (k, f = "fd") => k.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="${f} rand"/>`).join("") + k.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 0.6}" class="${f}"/>`).join("");
const blitz = (x1, y1, x2, y2, s = 5) => { const r = wuerfel(s), n = 6; return `M${x1} ${y1}` + Array.from({ length: n }, (_, i) => { const p = (i + 1) / n; return `L${(x1 + (x2 - x1) * p + (i < n - 1 ? (r() - 0.5) * 26 : 0)).toFixed(1)} ${(y1 + (y2 - y1) * p).toFixed(1)}`; }).join(""); };
const haus = (x, y, b = 1) => `<g transform="translate(${x} ${y}) scale(${b})"><rect x="-17" y="-24" width="34" height="24" class="fp rand"/><path class="fa rand" d="M-23 -24L0 -44L23 -24Z"/><rect x="-5" y="-15" width="10" height="15" class="fl"/></g>`;

export const karte = {
  id: "gewitter", kat: "weltall", titel: "Wie entsteht ein Gewitter?", kurz: "Gewitter",
  deckel: `${wolke([[56, 86, 32], [92, 60, 38], [134, 72, 34], [156, 94, 26], [104, 92, 30], [40, 98, 22]], "fnacht")}<path class="fc rand" d="M108 100L74 146H98L84 188L134 132H108L126 100Z"/>`,
};

export default {
  einstieg: "An einem schwülen Sommertag wachsen Wolken höher als der höchste Berg der Welt. In ihrem Inneren stoßen Eiskörner zusammen, und genau daraus wird der Blitz.",
  schaetz: { f: "Wie heiß wird die Luft in einem Blitz?", min: 0, max: 60000, schritt: 1000, r: 30000, e: "Grad", w: "Rund 30.000 Grad. Das ist etwa fünfmal so heiß wie die Oberfläche der Sonne." },
  schritte: [
    {
      h: "Schwüle Luft schießt nach oben",
      t: ["Die Sonne heizt den Boden, und der wärmt die Luft darüber. Warme Luft ist leichter, also steigt sie auf. Weiter oben kühlt sie ab, und aus dem Wasserdampf werden Tröpfchen. Eine Wolke entsteht.",
        "Dabei wird Wärme frei, die im Dampf gesteckt ist. Das gibt der Wolke neuen Auftrieb, und sie wächst noch schneller. Gewitterwolken werden bei uns zwölf Kilometer hoch und mehr."],
      g(el) {
        const km = 15, b = 212;
        const s = bild(el, 340, 226, "Eine Wolke wächst vom Haufen zum Turm", `<path class="ld" d="M44 ${b - 13 * km}V${b}"/>${[0, 3, 6, 9, 12].map((k) => `<path class="ld" d="M40 ${b - k * km}H48"/>${T(36, b - k * km + 4, k ? `${k} km` : "0", "klein ende")}`).join("")}
          <path class="fb rand" d="M238 ${b}L272 ${b - 40}L286 ${b - 28}L306 ${b - 46}L336 ${b}Z"/><g id="w"></g><path class="lt dick" d="M48 ${b}H338"/><g id="l"></g><g id="r"></g><path id="b" class="lc fett" d="${blitz(156, 120, 142, b, 9)}"/>`);
        const z = zeile(el);
        let h = 4;
        regler(el, { name: "Wolke reicht bis", min: 3, max: 13, wert: 4, text: (w) => `${w} km` }, (w) => {
          h = w; const o = b - w * km, k = [], r = wuerfel(7);
          for (let y = b - 2.5 * km, i = 0; y >= o + 14; y -= 13, i++) { const n = i < 2 ? 4 : 3; for (let j = 0; j < n; j++) k.push([160 + (j - (n - 1) / 2) * 27 + (r() - 0.5) * 12, y, (i ? 17 : 14) + r() * (i ? 6 : 3)]); }
          k.push([146, o + 16, 16], [172, o + 15, 15], [196, o + 18, 13], [126, o + 18, 13]);
          if (w > 10) for (let j = 1; j <= (w - 10) * 2; j++) k.push([172 + j * 15, o + 16, 14 - j * 0.9], [146 - j * 9, o + 17, 13 - j * 0.8]);
          $(s, "#w").innerHTML = wolke(k, w > 8 ? "fd" : "fp");
          $(s, "#r").innerHTML = w > 8 ? Array.from({ length: 12 }, (_, i) => `<path class="lb dick" d="M${114 + i * 8} ${193 + (i % 3) * 4}l-3 9"/>`).join("") : "";
          setze($(s, "#b"), { opacity: w > 10 ? 1 : 0 });
          z.innerHTML = w < 6 ? "Eine harmlose <b>Haufenwolke</b>." : w < 9 ? "Der Turm wächst. Oben wird es immer kälter." : w < 11 ? "Jetzt beginnt es zu <b>schütten</b>." : "<b>Gewitterwolke:</b> Oben kommt sie nicht weiter und wird breit wie ein Amboss.";
        });
        lauf(el, (t) => { $(s, "#l").innerHTML = [0, 1, 2, 3].map((i) => { const q = (t * 0.45 + i * 0.27) % 1, x = 126 + i * 24, y = b - 4 - q * 24; return `<path class="la dick" opacity="${(h > 8 ? 0 : 1 - q * 0.6).toFixed(2)}" d="M${x} ${y.toFixed(1)}v-10m-4 4l4 -4 4 4"/>`; }).join(""); });
        zeile(el, "Schematisch gezeichnet.");
      },
    },
    {
      h: "Eis macht aus der Wolke eine Batterie",
      t: ["Hoch oben in der Wolke ist es eisig. Dort treffen leichte Eiskristalle auf schwerere Graupelkörner. Im Aufwind stoßen sie ständig zusammen, und bei jedem Stoß wandert ein wenig elektrische Ladung.",
        "Die leichten Kristalle fliegen nach oben und nehmen Plus mit. Der Graupel bleibt weiter unten und trägt Minus. So lädt sich die Wolke auf. Restlos geklärt ist der Vorgang bis heute nicht."],
      g(el) {
        const r = wuerfel(23), P = Array.from({ length: 20 }, (_, i) => ({ m: [104 + (i % 5) * 32 + (r() - 0.5) * 12, 82 + (r() - 0.5) * 18], o: [62 + (i % 10) * 24, 30 + Math.floor(i / 10) * 17 + (r() - 0.5) * 6], u: [62 + (i % 10) * 24, 116 + Math.floor(i / 10) * 17 + (r() - 0.5) * 6] }));
        const s = bild(el, 340, 226, "In der Wolke trennen sich Eiskristalle und Graupel", `${wolke([[48, 100, 38], [64, 58, 36], [112, 40, 34], [170, 36, 34], [226, 40, 34], [276, 58, 36], [292, 100, 38], [246, 118, 34], [190, 122, 34], [140, 122, 34], [94, 118, 34], [170, 80, 60], [110, 80, 50], [230, 80, 50]])}
          <path class="lt dick" d="M4 218H336"/>${haus(74, 218, 0.8)}<path id="b" class="lc sehrfett" d="${blitz(200, 146, 214, 218, 4)}"/><path id="c" class="lt" d="${blitz(200, 146, 214, 218, 4)}"/><g id="p" class="voll"></g>`);
        const z = zeile(el);
        let n = 1, seit = -9, jetzt = 0;
        const mal = () => {
          $(s, "#p").innerHTML = P.slice(0, n * 4).map((k, i) => {
            const q = i < (n - 1) * 4 || ruhig() ? 1 : grenze((jetzt - seit - 0.35) / 1.1, 0, 1), e = q * q * (3 - 2 * q), at = (zu, dx) => [k.m[0] + dx + (zu[0] - k.m[0] - dx) * e, k.m[1] + (zu[1] - k.m[1]) * e].map((v) => v.toFixed(1)).join(" ");
            return `<g transform="translate(${at(k.u, 6)})"><circle r="7.5" class="fa rand"/><path class="lp" d="M-3.5 0H3.5"/></g><g transform="translate(${at(k.o, -6)})"><path class="fp rand" d="M0 -8L7 -4V4L0 8L-7 4V-4Z"/><path class="lt" d="M-3.5 0H3.5M0 -3.5V3.5"/></g>`;
          }).join("");
          const an = n === 5 && (ruhig() || (jetzt - seit > 1.5 && (jetzt * 3) % 4 < 3.4)); setze($(s, "#b"), { opacity: an ? 1 : 0 }); setze($(s, "#c"), { opacity: an ? 1 : 0 });
        };
        lauf(el, (t) => { jetzt = t; mal(); });
        const sag = () => { z.innerHTML = n === 5 ? "Zu viel Spannung, sie entlädt sich: <b>Es blitzt.</b>" : `Oben sammelt sich <b>Plus</b>, unten <b>Minus</b>. Die Spannung ist ${["", "noch klein", "schon größer", "groß", "riesig"][n]}.`; };
        zeile(el, "Sechsecke sind Eiskristalle, Kreise sind Graupel. Vereinfacht.");
        knopf(el, "Zusammenstoßen lassen", (k) => { n = n === 5 ? 1 : n + 1; seit = jetzt; mal(); sag(); k.textContent = n === 5 ? "Noch einmal von vorne" : "Zusammenstoßen lassen"; }); sag();
      },
    },
    {
      h: "Zähl die Sekunden bis zum Donner",
      t: ["Der Blitz heizt die Luft in seinem Kanal schlagartig auf rund 30.000 Grad auf. Sie dehnt sich aus wie bei einer Explosion. Diese Druckwelle hörst du als Donner.",
        "Den Blitz siehst du sofort. Der Schall braucht für einen Kilometer rund drei Sekunden. Zähl also vom Blitz bis zum Donner und teile durch drei. Dann weißt du, wie viele Kilometer das Gewitter weg ist."],
      g(el) {
        const X = (k) => 38 + k * 26;
        const s = bild(el, 340, 196, "Schallwelle läuft vom Blitz zum Haus", `<g class="zu"></g><path id="d" class="lb dick"/><path id="e" class="lb"/><rect x="0" y="156" width="340" height="40" class="fgp"/><path class="lt dick" d="M0 156H340"/><g id="w">${wolke([[-26, 44, 18], [-6, 30, 22], [20, 34, 20], [32, 48, 14], [4, 48, 18]], "fnacht")}<path id="b" class="fc rand" d="M4 58L-12 104H0L-8 156L16 92H4L12 58Z"/></g><g id="h">${haus(X(0) - 12, 156, 0.9)}</g>
          ${[0, 2, 4, 6, 8, 10].map((k) => `<path class="lt" d="M${X(k)} 156v7"/>${T(X(k), 180, k === 10 ? "10 km" : k, "klein mitte")}`).join("")}<text id="t" x="24" y="24" class="gross"></text>`);
        const z = zeile(el);
        let sek = 9, start = 0, jetzt = 0;
        const mal = () => {
          const x = X(sek / 3), t = ruhig() ? sek * 0.6 : (jetzt - start) % (sek + 3), R = Math.min(t, sek) * 8.67, da = t >= sek, bogen = (q) => (q > 2 ? `M${x} ${130 - q}A${q} ${q} 0 0 0 ${x} ${130 + q}` : "");
          setze($(s, "#b"), { opacity: t < 0.5 || ruhig() ? 1 : 0.22 }); setze($(s, "#d"), { d: da ? "" : bogen(R) }); setze($(s, "#e"), { d: da ? "" : bogen(R - 9) });
          setze($(s, "#h"), { transform: da && t < sek + 1 ? `translate(${(Math.sin(t * 60) * 1.6).toFixed(1)} 0)` : "" });
          setze($(s, "#t"), { x: x < 180 ? 326 : 16, class: `gross ${x < 180 ? "ende" : ""}` }); $(s, "#t").textContent = da ? "Donner" : `${Math.floor(t)} s`;
        };
        lauf(el, (t) => { jetzt = t; mal(); });
        regler(el, { name: "Sekunden bis zum Donner", min: 3, max: 30, schritt: 3, wert: 9, text: (w) => w }, (w) => { sek = w; start = jetzt; setze($(s, "#w"), { transform: `translate(${X(w / 3)} 0)` }); mal(); z.innerHTML = `${w} geteilt durch 3: Das Gewitter ist rund <b>${zahl(w / 3)} Kilometer</b> weg.`; });
        zeile(el, "Die Schallwelle läuft hier in echter Geschwindigkeit. Zähl mit.");
      },
    },
    {
      h: "Unter 30 Sekunden heißt: hinein",
      t: ["Liegen zwischen Blitz und Donner nur noch 30 Sekunden, ist das Gewitter etwa zehn Kilometer entfernt. Ab da rät der österreichische Blitzortungsdienst ALDIS, sofort Schutz zu suchen. Hinaus erst wieder 30 Minuten nach dem letzten Blitz.",
        "Am sichersten ist ein Gebäude mit Blitzableiter, auch ein geschlossenes Auto aus Metall schützt. Im Freien gilt: weg von Gipfeln, einzelnen Bäumen, Masten und Wasser."],
      g(el) {
        const O = [["Gipfel", 0, 52, 62, "Der höchste Punkt in der Gegend. So schnell wie möglich hinunter."], ["Badesee", 0, 100, 178, "Sofort heraus aus dem Wasser und weg vom Boot."], ["Haus", 1, 172, 92, "Der Blitzableiter führt den Strom in den Boden."], ["Auto", 1, 236, 146, "Der Strom fließt außen über das Blech ab. Drinnen bleiben."], ["Einzelner Baum", 0, 304, 74, "Hier schlägt es leicht ein. Zehn Meter Abstand halten."]];
        const s = bild(el, 340, 214, "Landschaft mit Gipfel, See, Haus, Auto und Baum", `
          <g class="o"><path class="fd rand" d="M0 150L52 72L74 100L88 90L128 150Z"/><path class="lt dick" d="M52 72V54M46 60H58"/></g>
          <path class="lt dick" d="M0 150H340"/>
          <g class="o"><ellipse cx="100" cy="186" rx="72" ry="20" class="fb rand"/><circle cx="100" cy="178" r="6" class="fp rand voll"/><path class="lp dick" d="M84 186q8 -5 16 0t16 0"/></g>
          <g class="o"><rect x="146" y="118" width="52" height="32" class="fp rand"/><path class="fa rand" d="M138 118L172 94L206 118Z"/><rect x="164" y="130" width="14" height="20" class="fl"/><path class="lt dick" d="M172 94V84M203 118V150"/></g>
          <g class="o"><rect x="196" y="140" width="80" height="46" class="fgp" opacity="0"/><path class="fc rand" d="M200 178V166L210 162L220 148H250L262 162L274 166V178Z"/><path class="fp rand" d="M217 162L224 152H234V162ZM239 162V152H248L255 162Z"/><circle cx="216" cy="178" r="7" class="fl"/><circle cx="258" cy="178" r="7" class="fl"/></g>
          <g class="o"><rect x="299" y="118" width="10" height="34" class="fd rand"/>${wolke([[292, 106, 15], [316, 106, 15], [304, 90, 17]], "fb")}</g>
          <g id="m">${wolke([[-30, 14, 16], [-8, 8, 18], [18, 10, 18], [36, 16, 13]], "fnacht")}</g><path id="b" class="lc fett"/><g id="u"></g>`);
        const z = zeile(el);
        const nimm = (i) => { const [n, gut, x, y, w] = O[i], wx = grenze(x, 50, 290); setze($(s, "#m"), { transform: `translate(${wx} 8)` }); setze($(s, "#b"), { d: blitz(wx, 32, x, y - 2, 3 + i) });
          $(s, "#u").innerHTML = `<g transform="translate(${x + (i === 4 ? -40 : 34)} ${Math.max(y, 60)})"><circle r="13" class="${gut ? "fb" : "fa"} rand"/><path class="lp dick" d="${gut ? "M-6 0L-2 5L6 -5" : "M-5 -5L5 5M5 -5L-5 5"}"/></g>`;
          z.innerHTML = `<b>${n}, ${gut ? "geschützt" : "gefährlich"}:</b> ${w}`; };
        tippbar(s, ".o", nimm); nimm(4);
        zeile(el, "Tipp auf Gipfel, See, Haus, Auto und Baum.");
      },
    },
  ],
  paare: [["Graupel", "bleibt unten in der Wolke und trägt Minus"], ["Eiskristall", "fliegt nach oben und trägt Plus"], ["Donner", "Druckwelle der schlagartig heißen Luft"], ["30 Minuten", "warten, bevor man wieder hinausgeht"]],
  merk: "Zusammenstoßendes Eis lädt die Wolke auf, bis es blitzt. Die Sekunden bis zum Donner geteilt durch drei ergeben die Entfernung in Kilometern.",
  frage: { f: "Du siehst einen Blitz und zählst neun Sekunden, bis es donnert. Wie weit ist das Gewitter weg?", a: ["Rund 3 Kilometer", "Rund 9 Kilometer", "Rund 27 Kilometer"], r: 0, w: "Der Schall schafft in drei Sekunden etwa einen Kilometer. Neun durch drei ist drei." },
  quellen: [["ALDIS: Blitzentstehung", "https://www.aldis.at/fileadmin/userdaten/aldis/presse/Presse_Meldungen/2020_06_04_ALDIS_Blitzentstehung.pdf"], ["ALDIS: Schutz und Informationen", "https://www.aldis.at/fileadmin/userdaten/aldis/presse/Presse_Meldungen/2020_06_04_ALDIS_blitze_schutz-und-infos.pdf"], ["WetterOnline: Gewitter", "https://www.wetteronline.de/wetterlexikon/gewitter"], ["WetterOnline: Blitze", "https://www.wetteronline.de/wetterlexikon/blitze"], ["Land Steiermark: Gewitter und Hagel", "https://www.umwelt.steiermark.at/cms/dokumente/10727839_16178332/9584a26d/5_GEWITTER%20UND%20HAGEL%20-%20Vers_2.0.pdf"]],
};
