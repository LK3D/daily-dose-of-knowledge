import { $, $$, bild, zeile, regler, wahl, setze, tippbar, wuerfel, grenze, T } from "../grafik.js";

// Vereinfachte Umrisse aus Längen- und Breitengraden.
const BRD = [[10.9, 53.95], [10.95, 53.65], [10.6, 53.37], [11.1, 53.1], [11.6, 53.03], [10.95, 52.85], [10.75, 52.6], [11.05, 52.2], [10.6, 51.98], [10.6, 51.6], [10, 51.4], [10.2, 51], [10.05, 50.6], [10.5, 50.35], [11.25, 50.27], [11.95, 50.4], [12.1, 50.32], [12.5, 49.9], [12.4, 49.75], [12.65, 49.45], [13.4, 49.05], [13.83, 48.77], [13.45, 48.56], [13, 48.27], [12.75, 48.1], [13, 47.8], [13.05, 47.5], [12.2, 47.65], [11.4, 47.45], [10.9, 47.5], [10.2, 47.35], [9.75, 47.55], [9.2, 47.68], [8.6, 47.75], [7.6, 47.57], [7.55, 48], [7.8, 48.6], [8.2, 48.98], [7.4, 49.15], [6.9, 49.2], [6.4, 49.47], [6.5, 49.8], [6.13, 50.13], [6.3, 50.45], [6, 50.78], [6.2, 51.4], [5.97, 51.83], [6.8, 51.95], [7.05, 52.25], [6.7, 52.6], [7.07, 52.8], [7.2, 53.25], [7.1, 53.6], [8, 53.7], [8.25, 53.45], [8.5, 53.55], [8.65, 53.9], [9.1, 53.86], [8.85, 54.1], [8.65, 54.3], [9, 54.5], [8.65, 54.9], [9.4, 54.83], [10, 54.65], [10.15, 54.4], [11.1, 54.4], [10.8, 54]];
const DDR = [...BRD.slice(0, 17), [12.35, 50.2], [12.95, 50.4], [13.5, 50.7], [14.3, 50.9], [14.3, 51.03], [14.83, 50.87], [15.03, 51.28], [14.73, 51.55], [14.6, 51.8], [14.75, 52.07], [14.55, 52.33], [14.6, 52.55], [14.15, 52.85], [14.4, 53.25], [14.3, 53.55], [14.2, 53.92], [13.7, 54.2], [13.75, 54.35], [13.4, 54.65], [13.1, 54.35], [12.5, 54.45], [12.1, 54.18], [11.4, 53.95]];
const SEKTOR = [[13.36, 52.63], [13.39, 52.6], [13.37, 52.585], [13.397, 52.555], [13.395, 52.537], [13.374, 52.527], [13.377, 52.509], [13.39, 52.5075], [13.411, 52.505], [13.425, 52.51], [13.446, 52.502], [13.45, 52.49], [13.465, 52.466], [13.48, 52.455], [13.5, 52.43], [13.525, 52.41], [13.505, 52.395]];
const WEST = [...SEKTOR, [13.46, 52.42], [13.42, 52.4], [13.4, 52.376], [13.37, 52.388], [13.34, 52.405], [13.3, 52.4], [13.24, 52.41], [13.2, 52.415], [13.15, 52.395], [13.11, 52.388], [13.09, 52.413], [13.12, 52.45], [13.11, 52.52], [13.13, 52.55], [13.13, 52.585], [13.2, 52.6], [13.22, 52.64], [13.26, 52.63], [13.28, 52.66], [13.31, 52.655]];
const OST = [[13.39, 52.64], [13.46, 52.66], [13.48, 52.675], [13.5, 52.64], [13.53, 52.6], [13.58, 52.57], [13.64, 52.53], [13.65, 52.49], [13.72, 52.46], [13.76, 52.43], [13.72, 52.38], [13.65, 52.35], [13.64, 52.38], [13.6, 52.39], [13.55, 52.39], ...[...SEKTOR].reverse()];

const fertigteil = (x, y, h, f) => `<path class="${f} rand" d="M${x} ${y}h36v${h}h-36Z"/>`;
export const karte = {
  id: "mauer", kat: "geschichte", titel: "Wie fiel die Berliner Mauer?", kurz: "Mauerfall",
  deckel: `<path class="lt fett" d="M14 172H186"/>${fertigteil(12, 58, 112, "fb")}<path class="fd rand" d="M11 46h40a7 7 0 0 1 0 14h-40a7 7 0 0 1 0 -14Z"/>${fertigteil(150, 58, 112, "fb")}<path class="fd rand" d="M146 46h42a7 7 0 0 1 0 14h-42a7 7 0 0 1 0 -14Z"/><g transform="rotate(17 94 170)">${fertigteil(58, 72, 98, "fa")}<path class="fd rand" d="M56 60h40a7 7 0 0 1 0 14h-40a7 7 0 0 1 0 -14Z"/></g><path class="lc sehrfett" d="M84 38L78 16M110 36L112 12M136 40L148 20"/>`,
};

const mensch = (x, y, f = "fb") => `<g transform="translate(${x} ${y})"><path class="${f} rand" d="M-8 0V-20Q-8 -29 0 -29T8 -20V0Z"/><circle cy="-36" r="7" class="${f} rand"/></g>`;

export default {
  einstieg: "28 Jahre lang trennte eine Mauer Berlin in zwei Hälften. Gefallen ist sie in einer einzigen Nacht. Das hatte niemand so geplant, auch nicht die Leute, die an diesem Abend die Grenze bewachten.",
  schaetz: { f: "Wie lang war die Mauer, die West-Berlin umschloss?", min: 5, max: 400, schritt: 5, r: 155, e: "Kilometer", w: "Rund 155 Kilometer. Nur 43 davon verliefen zwischen Ost- und West-Berlin, der Rest trennte die Stadt vom Umland." },
  schritte: [
    {
      h: "Eine Insel mitten in der DDR",
      t: ["Nach dem Zweiten Weltkrieg teilten die vier Siegermächte Deutschland auf. 1949 entstanden daraus zwei Staaten: im Westen die Bundesrepublik, im Osten die DDR, eine kommunistische Diktatur.",
        "Auch Berlin wurde geteilt, obwohl die Stadt mitten in der DDR lag. Der Westteil war eine Insel. Zieh dich näher heran, dann siehst du es."],
      g(el) {
        const s = bild(el, 340, 236, "Karte vom geteilten Deutschland, die sich bis Berlin vergrößern lässt", `<g class="zu"></g><path id="ddr" class="fd rand"/><path id="brd" class="fb rand"/><path id="ost" class="fc rand"/><path id="west" class="fb rand"/>
          <g id="g1">${T(128, 118, "Bundes-", "mitte aufb fett")}${T(128, 134, "republik", "mitte aufb fett")}${T(196, 122, "DDR", "mitte fett")}<circle cx="221" cy="84" r="8" class="lt dick"/><path class="lt" d="M230 84H258"/>${T(262, 89, "Berlin", "fett")}</g><g id="g2">${T(114, 128, "West-Berlin", "mitte fett aufb")}${T(228, 134, "Ost-", "mitte fett aufc")}${T(228, 150, "Berlin", "mitte fett aufc")}${T(14, 26, "DDR", "fett")}${T(326, 222, "DDR", "ende fett")}</g>`);
        const z = zeile(el);
        const B = [13.41, 52.515], p0 = [220.9, 84];
        zeile(el, "Vereinfachte Karte.");
        regler(el, { name: "Näher heran", min: 0, max: 100, wert: 0, text: (w) => (w < 12 ? "Deutschland" : w < 88 ? "…" : "Berlin") }, (w) => {
          const t = w / 100, k = 21 ** t, cx = p0[0] + (172 - p0[0]) * t, cy = p0[1] + (120 - p0[1]) * t;
          const d = (p) => `M${p.map(([l, b]) => `${(cx + (l - B[0]) * 17.2 * k).toFixed(1)} ${(cy - (b - B[1]) * 27.4 * k).toFixed(1)}`).join("L")}Z`;
          [["#brd", BRD], ["#ddr", DDR], ["#west", WEST], ["#ost", OST]].forEach(([id, p]) => setze($(s, id), { d: d(p) }));
          setze($(s, "#g1"), { opacity: w < 6 ? 1 : 0 }); setze($(s, "#g2"), { opacity: w > 94 ? 1 : 0 });
          setze($(s, "#west"), { class: `fb rand ${w > 60 ? "dick" : ""}` });
          z.innerHTML = w < 12 ? "Zwei deutsche Staaten. Berlin liegt weit <b>im Osten</b>." : w < 88 ? "Rund um Berlin ist überall DDR." : "West-Berlin gehört zum Westen und ist <b>rundherum von der DDR umgeben</b>.";
        });
      },
    },
    {
      h: "1961 wird die Grenze zugemauert",
      t: ["Zwischen 1949 und 1961 verließen knapp drei Millionen Menschen die DDR, viele davon über das noch offene Berlin. Dem Staat liefen die Arbeitskräfte davon.",
        "In der Nacht auf den 13. August 1961 riegelte er West-Berlin ab, zuerst mit Stacheldraht. Daraus wurde über die Jahre eine immer dichtere Sperranlage. Mindestens 140 Menschen kamen an der Berliner Mauer ums Leben."],
      g(el) {
        const boden = `<path class="fd rand" d="M4 172H336V186H4Z"/>`;
        const bock = (x) => `<path class="lt dick" d="M${x} 172L${x + 26} 128M${x + 26} 172L${x} 128"/><path class="lt" d="M${x - 9} 134h44M${x - 9} 150h44M${x - 9} 166h44"/>${[-5, 9, 23].map((d) => `<path class="lt" d="M${x + d} 130l6 8m0 -8l-6 8M${x + d} 146l6 8m0 -8l-6 8"/>`).join("")}`;
        const turm = `<path class="fd rand" d="M196 172V76H212V172Z"/><path class="fb rand" d="M184 76V48H224V76Z"/><path class="fp rand" d="M190 54H202V66H190ZM206 54H218V66H206Z"/><path class="fl" d="M180 48L186 40H222L228 48Z"/>`;
        const licht = `<path class="fc" opacity=".45" d="M138 76L104 171H172Z"/><path class="lt dick" d="M138 172V72H128"/><path class="fc rand" d="M122 70H140V77H122Z"/>`;
        const s = bild(el, 340, 214, "Querschnitt durch die Grenze in drei Zeiten", `<g class="zeitstufe"><path class="fd rand" d="M118 172V96H160V172ZM160 172V78L183 62L206 78V172ZM206 172V104H252V172ZM252 172V90H290V172Z"/><path class="fp" d="M126 106h9v12h-9ZM143 106h9v12h-9ZM126 130h9v12h-9ZM143 130h9v12h-9ZM170 90h9v12h-9ZM187 90h9v12h-9ZM170 114h9v12h-9ZM187 114h9v12h-9ZM178 146h11v26h-11ZM216 114h9v12h-9ZM234 114h9v12h-9ZM216 138h9v12h-9ZM234 138h9v12h-9ZM260 102h8v12h-8ZM274 102h8v12h-8ZM260 126h8v12h-8ZM274 126h8v12h-8Z"/>${boden}${bock(66)}</g>
          <g class="zeitstufe">${boden}<path class="fp rand" d="M72 108H82V172H72ZM72 124H82M72 140H82M72 156H82"/><path class="lt dick" d="M77 108V98M77 98L66 86M77 98L88 86"/><path class="lt" d="M66 86H88M70 91H84"/><path class="ld dick punktiert" d="M100 166H270"/>${bock(190)}</g>
          <g class="zeitstufe">${boden}<path class="fp rand" d="M72 90H80V164H104V172H72Z"/><circle cx="76" cy="84" r="8" class="fp rand"/>${licht}<path class="ld dick punktiert" d="M112 166H180"/>${turm}<path class="lt dick" d="M248 172V122M248 128H242M248 138H242M248 148H242M248 158H242"/><path class="fp rand" d="M282 112H290V172H282Z"/></g>
          ${mensch(36, 172)}${mensch(316, 172, "fc")}${T(8, 208, "West-Berlin", "fett")}${T(332, 208, "Osten", "ende fett")}<text id="h" x="68" y="68" class="klein mitte"></text><text id="h2" x="286" y="102" class="klein mitte"></text>`);
        const z = zeile(el);
        zeile(el, "Schematischer Querschnitt, Abstände nicht maßstabsgetreu.");
        wahl(el, ["1961", "ab 1965", "ab 1975"], (i) => {
          $$(s, ".zeitstufe").forEach((g, j) => setze(g, { opacity: i === j ? 1 : 0 }));
          $(s, "#h").textContent = i === 2 ? "3,6 m hoch" : ""; $(s, "#h2").textContent = i === 2 ? "2. Mauer" : "";
          z.innerHTML = ["<b>August 1961:</b> Stacheldraht und Pfosten, über Nacht aufgestellt.", "<b>Mitte der 1960er:</b> Hinter der Mauer entsteht ein breiter Grenzstreifen. Häuser werden dafür abgerissen.", "<b>Mitte der 1970er:</b> Fertigteile aus Beton, dahinter Licht, Wachtürme und noch eine Mauer."][i];
        });
      },
    },
    {
      h: "1989 wird der Protest immer größer",
      t: ["Im Mai 1989 begann Ungarn, den Grenzzaun zu Österreich abzubauen. Ab 11. September durften DDR-Bürger dort ganz legal ausreisen. Bis Ende September taten das über 30.000.",
        "Gleichzeitig gingen in Leipzig jeden Montag Menschen auf die Straße und forderten Reformen. Tipp auf die Montage und schau, was in fünf Wochen passiert."],
      g(el) {
        const m = [["4.", "Sept.", 1200, "Rund <b>1.200</b> Menschen trauen sich."], ["25.", "Sept.", 5000, "Es sind schon rund <b>5.000</b>."], ["2.", "Okt.", 20000, "Etwa <b>20.000</b>, viel mehr als in der Woche davor."], ["9.", "Okt.", 70000, "Mehr als <b>70.000</b>. Viele fürchten einen Großeinsatz der Polizei, aber alles bleibt friedlich."]];
        const r = wuerfel(5), punkte = Array.from({ length: 700 }, (_, i) => { const q = i % 50, y = Math.floor(i / 50); return [8 + q * 6.6 + (y % 2) * 3.3 + r() * 1.6 - 0.8, 60 + y * 6.6 + r() * 1.6 - 0.8]; }).sort((a, b) => Math.hypot((a[0] - 170) * 0.55, a[1] - 104) - Math.hypot((b[0] - 170) * 0.55, b[1] - 104));
        const s = bild(el, 340, 234, "Menschenmenge bei Nacht und vier Kalenderblätter", `<rect x="0" y="0" width="340" height="156" rx="6" class="fnacht"/><path class="fd rand" d="M150 52V30H176V22H186V30H198V14L206 2L214 14V52ZM222 52V26L240 16L258 26V52ZM264 52V20H296V52ZM302 52V30L318 20L334 30V52Z"/><path class="fc" d="M158 36h5v8h-5ZM170 36h5v8h-5ZM203 20h6v8h-6ZM230 32h6v7h-6ZM244 32h6v7h-6ZM270 26h6v7h-6ZM283 26h6v7h-6ZM270 39h6v7h-6ZM310 36h5v7h-5Z"/><text id="t" x="12" y="36" class="gross aufnacht"></text><g id="p" class="voll"></g>
          ${m.map(([t, mo], i) => `<g class="montag"><rect x="${4 + i * 84}" y="166" width="80" height="64" rx="5" class="fd rand"/>${T(44 + i * 84, 200, t, "gross mitte")}${T(44 + i * 84, 220, mo, "klein mitte")}</g>`).join("")}`);
        const z = zeile(el);
        zeile(el, "Ein Punkt steht für 100 Menschen. Die Zahlen sind Schätzungen.");
        const nimm = (i) => {
          $(s, "#p").innerHTML = punkte.slice(0, m[i][2] / 100).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.700" class="fc"/>`).join("");
          $(s, "#t").textContent = ["1.200", "5.000", "20.000", "70.000"][i];
          $$(s, ".montag").forEach((g, j) => { setze(g.children[0], { class: `${i === j ? "fa" : "fd"} rand` }); setze(g.children[1], { class: `gross mitte ${i === j ? "aufa" : ""}` }); setze(g.children[2], { class: `klein mitte ${i === j ? "aufa" : ""}` }); });
          z.innerHTML = m[i][3];
        };
        tippbar(s, ".montag", nimm); nimm(0);
      },
    },
    {
      h: "Ein Satz zu früh",
      t: ["Am 9. November stellte Günter Schabowski, ein führender Politiker der DDR, vor Journalisten neue Reiseregeln vor. Gelten sollten sie erst ab dem nächsten Tag. Als jemand fragte, ab wann, sagte er: „sofort, unverzüglich“.",
        "Die Nachricht verbreitete sich noch am selben Abend. Tausende gingen zu den Grenzübergängen, wo man sie zuerst auf den nächsten Morgen vertrösten wollte. Knapp ein Jahr später, am 3. Oktober 1990, war Deutschland wieder ein Land."],
      g(el) {
        const wann = [[1080, "<b>18 Uhr:</b> Die Pressekonferenz beginnt. An der Grenze ist es ruhig."], [1137, "<b>Kurz vor 19 Uhr:</b> Schabowski spricht über die neuen Reiseregeln."], [1145, "<b>19.05 Uhr:</b> Die erste Eilmeldung sagt, dass die DDR die Grenze öffnet."], [1200, "<b>20 Uhr:</b> Auch die Tagesschau im Westfernsehen berichtet."], [1280, "<b>Ab 21.20 Uhr:</b> An der Bornholmer Straße dürfen die Ersten hinüber. Es kommen immer mehr."], [1410, "<b>Gegen 23.30 Uhr:</b> Die Grenzer geben auf. Der Schranken geht hoch."], [1440, "<b>Mitternacht:</b> Alle Übergänge in Berlin sind offen."]];
        const r = wuerfel(9), leute = Array.from({ length: 90 }, (_, i) => [82 - (i / 90) * 96 - r() * 16, 142 + ((i * 7) % 10) * 6.6 + r() * 4, ["fa", "fb", "fc", "fd"][Math.floor(r() * 4)], r()]);
        const s = bild(el, 340, 218, "Uhr und Grenzübergang mit wartenden Menschen", `<g class="zu"></g><rect width="340" height="218" rx="6" class="fnacht"/>
          <path class="fd rand" d="M-4 128H344V222H-4Z"/><path class="lp dick" d="M196 128Q268 40 340 128M214 128V109M232 128V94M250 128V86M268 128V84M286 128V86M304 128V94M322 128V109"/>
          <circle cx="54" cy="58" r="40" class="fp rand"/>${Array.from({ length: 12 }, (_, i) => `<path class="lt" d="M54 24V29" transform="rotate(${i * 30} 54 58)"/>`).join("")}<path id="std" class="lt fett" d="M54 58V38"/><path id="min" class="la dick" d="M54 58V28"/><circle cx="54" cy="58" r="4" class="fl"/>
          <g id="leute"></g><g><rect x="196" y="98" width="34" height="62" class="fp rand"/><path class="fb rand" d="M202 106H224V126H202Z"/><path class="fl" d="M190 98L196 90H230L236 98Z"/></g>
          <g id="arm" transform="rotate(0 190 158)"><path class="fp rand" d="M190 154H86V162H190Z"/><path class="fa" d="M96 155H112V161H96ZM128 155H144V161H128ZM160 155H176V161H160Z"/></g><path class="fl" d="M184 150H196V206H184Z"/>
          ${T(12, 118, "Osten", "fett aufnacht")}${T(328, 50, "Westen", "ende fett aufnacht")}`);
        const z = zeile(el);
        zeile(el, "Schematisch.");
        regler(el, { name: "9. November", min: 1080, max: 1440, schritt: 5, wert: 1080, text: (t) => `${t === 1440 ? "0" : Math.floor(t / 60)}.${String(t % 60).padStart(2, "0")} Uhr` }, (t) => {
          setze($(s, "#std"), { transform: `rotate(${t / 2} 54 58)` }); setze($(s, "#min"), { transform: `rotate(${(t % 60) * 6} 54 58)` });
          setze($(s, "#arm"), { transform: `rotate(${grenze((t - 1400) * 7, 0, 74)} 190 158)` });
          const da = t < 1145 ? 0 : Math.round(4 + ((t - 1145) / 265) ** 1.5 * 84), geht = grenze((t - 1408) / 32, 0, 1), einzeln = t < 1280 ? 0 : t < 1410 ? Math.floor((t - 1280) / 26) : 0;
          $(s, "#leute").innerHTML = leute.slice(0, da).map(([x, y, f, q], i) => [x + (geht && i % 7 ? geht * (40 + q * 270) : i < einzeln ? 170 + i * 17 : 0), y, f]).sort((a, b) => a[1] - b[1]).map(([x, y, f]) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.62)"><path class="${f} rand" d="M-8 14V-6Q-8 -15 0 -15T8 -6V14Z"/><circle cy="-22" r="7" class="${f} rand"/></g>`).join("");
          z.innerHTML = [...wann].reverse().find(([a]) => t >= a)[1];
        });
      },
    },
  ],
  paare: [["13. August 1961", "Stacheldraht riegelt West-Berlin ab"], ["11. September 1989", "Ungarn lässt DDR-Bürger nach Österreich"], ["9. Oktober 1989", "Über 70.000 demonstrieren in Leipzig"], ["9. November 1989", "Die Übergänge in Berlin gehen auf"]],
  merk: "Die Mauer fiel nicht wegen eines einzigen Satzes. Der offene Weg über Ungarn und die friedlichen Proteste hatten die DDR unter Druck gesetzt, die Pressekonferenz brachte dann alles ins Rollen.",
  frage: { f: "Warum standen schon am Abend des 9. November so viele Menschen an der Grenze?", a: ["Der Abriss der Mauer war für diesen Tag angekündigt", "Es hieß, die neuen Reiseregeln gelten ab sofort", "Ungarn hatte an diesem Tag seine Grenze geöffnet"], r: 1, w: "Geplant war der nächste Tag. Schabowski sagte aber „sofort“, und die Medien meldeten offene Grenzen. Ungarn hatte schon im September geöffnet." },
  quellen: [
    ["bpb: Der 9. November 1989", "https://www.bpb.de/themen/deutsche-einheit/deutsche-teilung-deutsche-einheit/43731/der-9-november-1989/"],
    ["bpb: Zusammenbruch des SED-Regimes", "https://www.bpb.de/themen/deutsche-einheit/deutsche-teilung-deutsche-einheit/43716/zusammenbruch-des-sed-regimes/?p=all"],
    ["bpb: Bau der Berliner Mauer", "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/337560/vor-60-jahren-bau-der-berliner-mauer/"],
    ["LpB Baden-Württemberg: Fall der Berliner Mauer", "https://www.lpb-bw.de/mauerfall-1989"],
    ["bpb: Berliner Mauer, junges Politik-Lexikon", "https://www.bpb.de/kurz-knapp/lexika/das-junge-politik-lexikon/319931/berliner-mauer/"],
  ],
};
