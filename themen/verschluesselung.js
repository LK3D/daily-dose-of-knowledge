import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, pfeil, zahl, grenze, T } from "../grafik.js";

const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", WORT = "SERVUS";
const schloss = (f = "fa", zu = 1) => `<path class="lt fett" d="M-8 -4V${zu ? -10 : -17}a8 8 0 0 1 16 0${zu ? "V-4" : "v3"}"/><rect x="-14" y="-5" width="28" height="22" rx="4" class="${f} rand"/><circle cy="4" r="3" class="fl voll"/><path class="lt" d="M0 4V11"/>`;
const schluessel = `<circle cx="-11" r="8" class="lt fett"/><path class="lt fett" d="M-3 0H20M12 0V7M19 0V8"/>`;
const auge = (offen) => (offen ? `<path class="fp rand" d="M-20 0Q0 -20 20 0Q0 20 -20 0Z"/><circle r="7" class="fa rand voll"/><circle r="2.500" class="fl"/>` : `<path class="lt dick" d="M-20 -3Q0 13 20 -3M-13 4l-4 6M0 6v7M13 4l4 6"/>`);
const handy = (f) => `<rect x="-21" y="-38" width="42" height="76" rx="7" class="${f} rand"/><rect x="-15" y="-30" width="30" height="52" class="fp rand"/><circle cy="30" r="3.500" class="fl voll"/>`;

const dauer = (s) => {
  const j = s / 31557600;
  if (s < 1) return "weniger als eine Sekunde";
  if (s < 90) return `${zahl(Math.round(s))} ${Math.round(s) === 1 ? "Sekunde" : "Sekunden"}`;
  if (s < 5400) return `${zahl(Math.round(s / 60))} Minuten`;
  if (s < 129600) return `${zahl(Math.round(s / 3600))} Stunden`;
  if (j < 1) return `${zahl(Math.round(s / 86400))} Tage`;
  if (j < 1e4) return `${zahl(Math.round(j))} Jahre`;
  if (j < 1e6) return `${zahl(Math.round(j / 1000) * 1000)} Jahre`;
  return `so viele Jahre, dass die Zahl ${Math.floor(Math.log10(j)) + 1} Stellen hat`;
};

export const karte = {
  id: "verschluesselung", kat: "technik", titel: "Was ist Verschlüsselung?", kurz: "Verschlüsseln",
  deckel: `<path class="lt" style="stroke-width:20" d="M62 94V66a38 38 0 0 1 76 0v28"/><path class="lb" style="stroke-width:11" d="M62 94V66a38 38 0 0 1 76 0v28"/><rect x="32" y="86" width="136" height="98" rx="16" class="fa rand"/><circle cx="100" cy="124" r="15" class="fl"/><path class="fl" d="M92 130H108L113 162H87Z"/>`,
};

export default {
  einstieg: "Du schickst eine Nachricht, und unterwegs sehen fremde Geräte nur Zeichensalat. Am anderen Ende steht sie wieder lesbar da. Wie geht das, wenn alle mitschauen können?",
  schaetz: { f: "Ein starker Schlüssel hat heute 256 Bit. Wie viele Rädchen bräuchte ein Zahlenschloss, um gleich viele Möglichkeiten zu haben?", min: 1, max: 120, r: 77, e: "Rädchen", w: "Rund 77. Am Koffer sind es meistens drei. Jedes Rädchen mehr verzehnfacht die Zahl der Möglichkeiten." },
  schritte: [
    {
      h: "Jeder Buchstabe rutscht weiter",
      t: ["Verschlüsseln heißt, eine Nachricht nach einer Regel so umzuschreiben, dass nur Eingeweihte sie lesen können. Eine einfache Regel ist nach Julius Cäsar benannt: Jeder Buchstabe rutscht im Alphabet gleich weit weiter.",
        "Wie weit, das ist der Schlüssel. Wer ihn kennt, schiebt alles zurück. Sicher ist das nicht: Bei 26 Buchstaben gibt es nur 25 Verschiebungen. Die sind schnell durchprobiert."],
      g(el) {
        const ort = (i, r) => { const w = (i / 26) * 2 * Math.PI - Math.PI / 2; return [114 + r * Math.cos(w), 114 + r * Math.sin(w)]; }; let k = 3, an = 0;
        const s = bild(el, 340, 228, "Drehscheibe mit zwei Alphabeten verschlüsselt das Wort Servus", `<circle cx="114" cy="114" r="108" class="fd rand"/><circle cx="114" cy="114" r="77" class="fb rand"/><circle cx="114" cy="114" r="47" class="fp rand"/><path id="m" class="fa rand"/><circle id="n" r="8.500" class="fc rand voll"/>
          ${[...ABC].map((b, i) => { const [x, y] = ort(i, 93); return `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" class="mitte o">${b}</text>`; }).join("")}<g id="i"></g><text id="z" x="114" y="122" class="gross mitte"></text>
          ${[...WORT].map((b, i) => `<g class="b"><rect x="238" y="${4 + i * 37}" width="98" height="33" rx="6" class="fd rand"/>${T(257, 26 + i * 37, b, "mittel mitte fett")}${pfeil(274, 20.5 + i * 37, 298, 20.5 + i * 37, "lt dick", 7)}<text x="317" y="${26 + i * 37}" class="mittel mitte fett"></text></g>`).join("")}`);
        const z = zeile(el);
        const mal = () => {
          const p = ABC.indexOf(WORT[an]), [x, y] = ort(p, 93), [u, v] = ort(p, 62);
          setze($(s, "#m"), { d: `M${x - 11} ${y}a11 11 0 1 1 22 0a11 11 0 1 1 -22 0` }); setze($(s, "#n"), { cx: u, cy: v });
          $$(s, ".o").forEach((o, i) => setze(o, { class: `mitte o ${i === p ? "aufa fett" : ""}` }));
          $(s, "#i").innerHTML = [...ABC].map((_, i) => { const [a, b] = ort(i, 62); return T(a.toFixed(1), (b + 4.5).toFixed(1), ABC[(i + k) % 26], `klein mitte ${i === p ? "aufc fett" : "aufb"}`); }).join("");
          $(s, "#z").textContent = `+${k}`;
          $$(s, ".b").forEach((g, i) => { setze(g.children[0], { class: `${i === an ? "fc" : "fd"} rand` }); [1, 3].forEach((j) => setze(g.children[j], { class: `mittel mitte fett ${i === an ? "aufc" : ""}` })); g.children[3].textContent = ABC[(ABC.indexOf(WORT[i]) + k) % 26]; });
          z.innerHTML = k ? `Aus ${WORT} wird <b>${[...WORT].map((b) => ABC[(ABC.indexOf(b) + k) % 26]).join("")}</b>. Tipp auf einen Buchstaben.` : "Ohne Verschiebung bleibt alles <b>lesbar</b>.";
        };
        tippbar(s, ".b", (i) => { an = i; mal(); });
        regler(el, { name: "Schlüssel", min: 0, max: 25, wert: 3, text: (w) => `${w} ${w === 1 ? "Platz" : "Plätze"} weiter` }, (w) => { k = w; mal(); });
      },
    },
    {
      h: "So viele Schlüssel, dass Raten nichts bringt",
      t: ["Mit 25 Schlüsseln kommt man also nicht weit. Moderne Verfahren haben unvorstellbar viele davon. Das ist wie beim Zahlenschloss: Jedes Rädchen mehr verzehnfacht die Zahl der Möglichkeiten, die jemand durchprobieren müsste.",
        "Computer rechnen in Bits. Ein Bit mehr verdoppelt die Zahl der Schlüssel. Verbreitet sind 256 Bit, das entspricht rund 77 Rädchen. Alle durchzuprobieren schafft kein Computer der Welt."],
      g(el) {
        const N = [3, 4, 6, 8, 11, 22, 44, 77], RATE = [1, 1e9]; let n = 3, art = 0, felder = [], t0 = 0, jetzt = 0;
        const s = bild(el, 340, 214, "Zahlenschloss mit immer mehr Rädchen", `<path id="u" class="lt" style="stroke-width:20"/><path id="v" class="ld" style="stroke-width:12"/><rect id="k" rx="14" class="fa rand"/><g id="r"></g>`);
        const z = zeile(el);
        const bau = () => {
          const reihen = Math.ceil(n / 11), sp = Math.min(n, 11), b = n > 11 ? 26 : Math.min(44, 286 / sp), h = n > 11 ? 18.4 : 52, x0 = 170 - (sp * b) / 2, H = Math.max(96, reihen * h + 18), y0 = 208 - H / 2 - (reihen * h) / 2, L = Math.max(152, sp * b + 34), q = Math.min(64, L / 2 - 26), o = 208 - H, bogen = `M${170 - q} ${o + 6}V${o - 6}a${q} ${Math.min(76, o - 18)} 0 0 1 ${2 * q} 0v12`;
          setze($(s, "#k"), { x: 170 - L / 2, y: o, width: L, height: H }); setze($(s, "#u"), { d: bogen }); setze($(s, "#v"), { d: bogen });
          $(s, "#r").innerHTML = Array.from({ length: n }, (_, i) => { const x = x0 + (i % 11) * b, y = y0 + Math.floor(i / 11) * h; return `<rect x="${x + 1}" y="${y + 1}" width="${b - 2}" height="${h - 2}" rx="3" class="fp rand"/><text x="${x + b / 2}" y="${y + h / 2 + (n > 11 ? 4.5 : 8)}" class="${n > 11 ? "klein" : "gross"} mitte">0</text>`; }).join("");
          felder = $$(s, "#r text"); t0 = jetzt; mal();
        };
        const mal = () => { const v = String(Math.floor((jetzt - t0) * (art ? 987654 : 1)) % 10 ** Math.min(n, 15)).padStart(n, "0"); felder.forEach((f, i) => { if (f.textContent !== v[i]) f.textContent = v[i]; }); };
        const sag = () => { z.innerHTML = `${n > 8 ? `Eine 1 mit ${n} Nullen` : zahl(10 ** n)} Möglichkeiten. Alle zu probieren dauert <b>${dauer(10 ** n / RATE[art])}</b>.`; };
        wahl(el, ["Von Hand", "Computer"], (i) => { art = i; t0 = jetzt; sag(); });
        regler(el, { name: "Rädchen", min: 0, max: 7, wert: 0, text: (i) => N[i] }, (i) => { n = N[i]; bau(); sag(); });
        lauf(el, (t) => { jetzt = t; mal(); });
        zeile(el, "Angenommen: von Hand ein Versuch pro Sekunde, der Computer schafft eine Milliarde.");
      },
    },
    {
      h: "Ein Schloss zum Herschenken",
      t: ["Bei Cäsar brauchen beide denselben Schlüssel. Aber wie kommt der sicher zu jemandem, den du noch nie getroffen hast? Dafür gibt es Verfahren mit zwei Schlüsseln, die zusammengehören.",
        "Der öffentliche ist wie ein offenes Vorhängeschloss, das du an alle verschenkst. Zuschnappen kann es jeder. Aufsperren geht nur mit dem privaten Schlüssel, und den gibst du nie her."],
      g(el) {
        const wer = [["Du", "fb", schloss("fa", 0)], ["Fremde", "fl", schloss("fa", 0)], ["Mia", "fc", schluessel]], x = [58, 170, 282]; let an = -1;
        const s = bild(el, 340, 236, "Verschlossene Kiste, drei Personen versuchen sie zu öffnen", `<rect id="i" x="108" y="34" width="124" height="34" class="fl"/><g id="d"><path class="fd rand" d="M104 62V52Q104 36 120 36H220Q236 36 236 52V62Z"/></g><g id="b"><rect x="130" y="24" width="80" height="50" class="fp rand"/><path class="lt dick" d="M142 34H198M142 43H198M142 52H180"/></g><rect x="104" y="62" width="132" height="54" rx="4" class="fd rand"/><path class="lt" d="M122 62V116M218 62V116"/><g id="s"></g>
          <path id="w" class="lt punktiert"/>${wer.map(([n, f, i], j) => `<g class="p"><rect x="${x[j] - 54}" y="136" width="108" height="98" rx="8" class="fd rand"/><circle cx="${x[j] - 24}" cy="164" r="11" class="${f} rand"/><path class="${f} rand" d="M${x[j] - 46} 204Q${x[j] - 46} 180 ${x[j] - 24} 180T${x[j] - 2} 204Z"/><g transform="translate(${x[j] + 27} 184)">${i}</g>${T(x[j], 225, n, "mitte")}</g>`).join("")}`);
        const z = zeile(el), satz = ["Du hast das Schloss zugeschnappt, aber <b>auch du bekommst es nicht mehr auf</b>.", "Fremde kennen das offene Schloss, doch das hilft beim Aufsperren <b>gar nichts</b>.", "Mias privater Schlüssel passt. <b>Nur sie</b> kann den Brief lesen."];
        const mal = () => {
          const auf = an === 2;
          setze($(s, "#d"), { transform: auf ? "translate(0 -28)" : "" }); ["#b", "#i"].forEach((q) => setze($(s, q), { opacity: auf ? 1 : 0 }));
          $(s, "#s").innerHTML = `<g transform="translate(170 ${auf ? 92 : 74}) scale(1.35)${!auf && an >= 0 ? " rotate(12)" : ""}">${schloss("fa", !auf)}</g>`;
          setze($(s, "#w"), { d: an < 0 ? "" : `M${x[an]} 134L${[150, 170, 190][an]} 118` });
          $$(s, ".p").forEach((g, i) => { setze(g.children[0], { class: `${i === an ? "fp" : "fd"} rand` }); setze(g.lastElementChild, { class: `mitte ${i === an ? "fett" : ""}` }); });
          z.innerHTML = an < 0 ? "Dein Brief liegt in der Kiste, zugesperrt mit <b>Mias Schloss</b>. Wer bekommt sie auf?" : satz[an];
        };
        tippbar(s, ".p", (i) => { an = i; mal(); }); mal();
        zeile(el, "Tipp auf eine Person. In echt steckt Mathematik dahinter, kein Metall.");
      },
    },
    {
      h: "Wer unterwegs mitlesen kann",
      t: ["Ende zu Ende verschlüsselt heißt: Zugesperrt wird auf deinem Handy, aufgesperrt erst auf dem anderen. Auch der Anbieter dazwischen sieht vom Inhalt nur Zeichensalat.",
        "Das Schloss im Browser oder https vor der Adresse verspricht weniger. Geschützt ist nur der Weg bis zur Website, sie selbst liest alles mit. Ob sie ehrlich ist, sagt das Schloss nicht. Auch Betrugsseiten können eines haben."],
      g(el) {
        let art = 0;
        const s = bild(el, 340, 222, "Nachricht wandert vom Handy über einen Server zum anderen Handy", `<path class="ld fett" d="M54 146H286"/><g transform="translate(32 146)">${handy("fb")}</g><g transform="translate(308 146)">${handy("fc")}</g><rect x="138" y="106" width="64" height="80" rx="5" class="fd rand"/>${[118, 142, 166].map((y) => `<path class="lt" d="M138 ${y + 13}H202"/><circle cx="190" cy="${y}" r="3" class="fb rand voll"/><path class="lt" d="M148 ${y}H174"/>`).join("")}
          ${T(32, 206, "Du", "mitte")}${T(170, 206, "Anbieter", "mitte")}${T(308, 206, "Mia", "mitte")}${[94, 170, 246].map((x, i) => `<g class="a" transform="translate(${x} 22)"></g>${T(x, 52, i === 1 ? "Anbieter" : "Fremde", "klein mitte")}`).join("")}
          <g id="n"><path class="lt dick" d="M0 92V130"/><rect x="-46" y="64" width="92" height="28" rx="6" class="rand"/><text x="0" y="83" class="mitte"></text><rect x="-15" y="130" width="30" height="21" rx="2" class="fp rand"/><path class="lt" d="M-15 131L0 143L15 131"/></g>`);
        const z = zeile(el), n = $(s, "#n"); zeile(el, "Schematisch.");
        const mal = (t) => {
          const p = (t % 7) / 7, x = 48 + grenze(p * 1.15 - 0.05, 0, 1) * 244, server = x > 138 && x < 202, klar = x < 64 || x > 276 || !art || (art === 1 && server);
          setze(n, { transform: `translate(${x.toFixed(1)} 0)` }); setze(n.children[1], { class: `${klar ? "fc" : "fl"} rand` }); setze(n.children[2], { class: `mitte ${klar ? "aufc" : "aufl"}` });
          const w = klar ? "Bis gleich" : "x7#Kq9!vR"; if (n.children[2].textContent !== w) n.children[2].textContent = w;
        };
        let zeit = 0; lauf(el, (t) => { zeit = t; mal(t); });
        wahl(el, ["Offen", "Bis Server", "Ganz durch"], (i) => {
          art = i; $$(s, ".a").forEach((a, j) => { a.innerHTML = auge(j === 1 ? i < 2 : !i); }); mal(zeit);
          z.innerHTML = ["<b>Alle</b> auf dem Weg können mitlesen, zum Beispiel im offenen WLAN.", "Fremde sehen nichts mehr, der <b>Anbieter schon</b>. So ist es beim Schloss im Browser.", "<b>Niemand</b> dazwischen liest mit. Das ist Ende zu Ende."][i];
        });
      },
    },
  ],
  paare: [["Öffentlicher Schlüssel", "sperrt zu, alle dürfen ihn haben"], ["Privater Schlüssel", "sperrt auf und bleibt bei dir"], ["Cäsar", "verschiebt Buchstaben im Alphabet"], ["Ende zu Ende", "nicht einmal der Anbieter liest mit"]],
  merk: "Sicher kann eine Verschlüsselung nur sein, wenn es zu viele Schlüssel zum Durchprobieren gibt. Mit einem öffentlichen Schlüssel sperren alle zu, mit dem privaten sperrst nur du auf.",
  frage: { f: "Eine Nachricht an dich ist mit deinem öffentlichen Schlüssel zugesperrt. Womit geht sie wieder auf?", a: ["Mit demselben öffentlichen Schlüssel", "Mit dem Schlüssel der Person, die sie geschickt hat", "Mit deinem privaten Schlüssel"], r: 2, w: "Öffentlicher und privater Schlüssel gehören zusammen: Was der öffentliche zusperrt, sperrt nur der private auf." },
  quellen: [["BSI: Arten der Verschlüsselung", "https://www.bsi.bund.de/dok/6597616"], ["BSI: Verschlüsselt kommunizieren", "https://www.bsi.bund.de/EN/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Onlinekommunikation/Verschluesselt-kommunizieren/verschluesselt-kommunizieren_node.html"], ["Proton: Arten der Verschlüsselung", "https://proton.me/de/learn/encryption/types-of-encryption"], ["Utopia: Das Schloss in der Browser-Adressleiste", "https://utopia.de/ratgeber/schloss-in-der-browser-adressleiste-warum-es-oft-falsch-interpretiert-wird_960652/"], ["77 Rädchen und Dauer: eigene Rechnung", ""]],
};
