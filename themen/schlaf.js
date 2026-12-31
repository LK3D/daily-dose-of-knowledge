import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, kurve, zahl, T } from "../grafik.js";

const STUFE = ["Wach", "REM", "Leicht", "Tief"];
// Schematischer Verlauf einer Nacht: [Stunde, Stufe]
const NACHT = [[0, 0], [0.2, 2], [0.6, 3], [1.4, 2], [1.6, 1], [1.75, 2], [2.1, 3], [2.8, 2], [3.05, 1], [3.3, 2], [3.8, 3], [4.1, 2], [4.5, 1], [4.9, 2], [5.9, 1], [6.4, 2], [7.3, 1], [7.95, 0], [8, 0]];
const stufe = (h) => NACHT.filter(([a]) => a <= h).pop()[1];
const mond = (x, y, r, k) => `<path class="${k}" d="M${x + r * 0.45} ${y - r * 0.9}A${r} ${r} 0 1 0 ${x + r * 0.9} ${y + r * 0.45}A${r * 0.82} ${r * 0.82} 0 0 1 ${x + r * 0.45} ${y - r * 0.9}Z"/>`;

export const karte = { id: "schlaf", kat: "koerper", titel: "Warum schlafen wir?", kurz: "Schlaf", deckel: `<rect x="12" y="12" width="176" height="176" rx="22" class="fnacht rand"/>${mond(134, 58, 32, "fc")}<g class="aufnacht"><path class="aufnacht" d="M44 34l4 10 10 4-10 4-4 10-4-10-10-4 10-4ZM82 66l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/></g><path class="fd rand" d="M12 148H188V166Q188 188 166 188H34Q12 188 12 166Z"/><ellipse cx="54" cy="142" rx="34" ry="16" class="fp rand"/><circle cx="60" cy="122" r="25" class="fc rand"/><path class="lt fett" d="M44 122Q50 129 56 122M66 122Q72 129 78 122"/><path class="fb rand" d="M76 160C90 112 170 108 188 140V166H76Z"/>` };

export default {
  einstieg: "Rund ein Drittel deines Lebens verschläfst du. Verlorene Zeit ist das nicht: In der Nacht ist im Kopf ziemlich viel los.",
  schaetz: { f: "Forscher haben zwei wilde Elefantinnen in Botsuana 35 Tage lang beobachtet. Wie viele Stunden haben die Tiere pro Tag geschlafen?", min: 0, max: 12, schritt: 0.5, r: 2, e: "Stunden", w: "Im Schnitt nur zwei Stunden, so wenig wie bei keinem anderen bis dahin untersuchten Säugetier. Zwei Tiere sind aber eine kleine Stichprobe. Bei uns sind es meist sieben bis neun." },
  schritte: [
    {
      h: "In Wellen durch die Nacht",
      t: ["Schlaf ist nicht die ganze Nacht gleich. Du wanderst mehrmals durch dieselben Phasen: Einschlafen, Leichtschlaf, Tiefschlaf und REM-Schlaf. Eine Runde dauert etwa 90 bis 120 Minuten.",
        "In der ersten Nachthälfte überwiegt der Tiefschlaf, gegen Morgen werden die Traumphasen länger. Kurz aufzuwachen ist dabei ganz normal. Meistens weißt du es in der Früh nicht mehr."],
      g(el) {
        const X = (h) => 58 + h * 33.6, Y = (s) => 88 + s * 36;
        const s = bild(el, 340, 236, "Schläfer im Bett und darunter die Schlafphasen über acht Stunden", `<rect id="h" width="340" height="66" rx="8"/><g id="o"></g><path class="fp rand" d="M10 26H18V60H10ZM156 40H164V60H156Z"/><rect x="14" y="48" width="146" height="11" class="fp rand"/><ellipse cx="38" cy="45" rx="19" ry="7" class="fp rand"/><circle cx="42" cy="34" r="14" class="fc rand"/><g id="g"></g><path class="fb rand" d="M54 50C62 24 140 26 158 42V50Z"/>
          ${STUFE.map((n, i) => `<path class="ld" d="M58 ${Y(i)}H328"/>${T(50, Y(i) + 5, n, "klein ende")}`).join("")}<path class="la dick" d="${NACHT.map(([h, k], i) => `${i ? `H${X(h)}V${Y(k)}` : `M${X(h)} ${Y(k)}`}`).join("")}"/>${[0, 2, 4, 6, 8].map((h) => T(X(h), 226, `${h} h`, "klein mitte")).join("")}<path id="l" class="lt punktiert"/><circle id="p" r="8" class="fc rand voll"/>`);
        const z = zeile(el), t = ["Du bist wach.", "REM-Schlaf: Jetzt träumst du besonders lebhaft.", "Leichtschlaf: Hier verbringst du die meiste Zeit.", "Tiefschlaf: Jetzt bist du am schwersten zu wecken."];
        const zu = `<path class="lt dick" d="M33 33Q36 37 39 33M45 33Q48 37 51 33"/>`, lage = [`<circle cx="37" cy="33" r="2.500" class="fl"/><circle cx="48" cy="33" r="2.500" class="fl"/>`, `${zu}<circle cx="66" cy="20" r="3" class="fp rand"/><circle cx="75" cy="15" r="4" class="fp rand"/><ellipse cx="106" cy="14" rx="25" ry="11" class="fp rand"/><path class="fa" d="M106 4l3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/>`, `${zu}${T(66, 22, "z", "mittel aufnacht")}`, `${zu}${T(62, 24, "z", "mittel aufnacht")}${T(76, 19, "z", "mittel aufnacht")}${T(92, 22, "Z", "gross aufnacht")}`];
        regler(el, { name: "Stunde", min: 0, max: 8, schritt: 0.1, wert: 0.8, text: (w) => `${zahl(w, 1)} h` }, (w) => {
          const k = stufe(w + 0.001), frueh = w > 7.9, x = 186 + w * 16.5, y = 34 - 14 * Math.sin((w / 8) * Math.PI);
          setze($(s, "#h"), { class: frueh ? "fd" : "fnacht" }); $(s, "#o").innerHTML = frueh ? `<circle cx="${x}" cy="${y}" r="14" class="fc rand"/>` : mond(x, y, 13, "aufnacht") + [[180, 14], [222, 48], [262, 52], [300, 12], [326, 50]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.800" class="aufnacht"/>`).join("");
          $(s, "#g").innerHTML = lage[k]; setze($(s, "#p"), { cx: X(w), cy: Y(k) }); setze($(s, "#l"), { d: `M${X(w)} 78V208` }); z.innerHTML = `<b>${t[k].split(/[:.]/)[0]}</b>${t[k].includes(":") ? `:${t[k].split(":")[1]}` : "."}`;
        });
        zeile(el, "Beispielhafter Verlauf, jede Nacht ist anders.");
      },
    },
    {
      h: "Die Nervenzellen im Gleichtakt",
      t: ["Im Wachzustand feuern die Nervenzellen wild durcheinander, die Hirnströme sind schnell und klein. Im Tiefschlaf schwingen sie gemeinsam in großen, langsamen Wellen.",
        "Der Körper nützt diese Zeit zum Erholen, dabei wird auch viel Wachstumshormon ausgeschüttet. Und das Gehirn räumt auf: Was du am Tag gelernt hast, wird im Schlaf gefestigt."],
      g(el) {
        let a = 1; const f = [(x) => 9 * Math.sin(x * 0.52) + 6 * Math.sin(x * 0.83 + 1) + 4 * Math.sin(x * 1.31), (x) => 44 * Math.sin(x * 0.062) + 5 * Math.sin(x * 0.4), (x) => 8 * Math.sin(x * 0.42) + 7 * Math.sin(x * 0.23 + 2) + 4 * Math.sin(x * 0.97)];
        const N = [[62, 40], [84, 34], [106, 44], [52, 60], [74, 56], [96, 62], [118, 64], [60, 78], [82, 80], [104, 84]], V = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 5], [4, 5], [5, 6], [2, 6], [3, 7], [4, 7], [4, 8], [5, 8], [6, 9], [8, 9], [7, 8]];
        const s = bild(el, 340, 184, "Kopf mit blinkenden Nervenzellen, daneben die Hirnströme auf Papier", `<path class="fd rand" d="M84 10C126 8 146 40 142 76C140 98 126 108 124 124V156H66V138H48C36 138 34 130 36 118L22 106C20 100 30 94 30 84C28 40 48 12 84 10Z"/><path class="fp rand" d="M84 20C118 18 134 40 132 64C132 86 118 98 96 96C78 100 44 96 40 72C36 44 56 20 84 20Z"/><path class="lt" d="${V.map(([i, k]) => `M${N[i]}L${N[k]}`).join("")}"/><g id="n" class="voll"></g>
          <path class="lt dick" d="M118 22C136 6 152 8 160 30"/><circle cx="118" cy="22" r="5" class="fa rand voll"/><rect x="158" y="18" width="178" height="124" rx="4" class="fp rand"/><path class="ld" d="${[49, 80, 111].map((y) => `M158 ${y}H336`).join("")}${[194, 229, 264, 299].map((x) => `M${x} 18V142`).join("")}"/><path id="w" class="la dick"/>${T(84, 176, "Nervenzellen", "klein mitte")}${T(247, 164, "Hirnströme", "klein mitte")}`);
        const z = zeile(el); let zeit = 0;
        const mal = (t) => {
          zeit = t; setze($(s, "#w"), { d: kurve((x) => 80 - f[a](x + t * 40), 162, 332, 150) });
          $(s, "#n").innerHTML = N.map(([x, y], i) => { const an = a === 1 ? Math.sin((332 + t * 40) * 0.062) > 0 : Math.sin(t * (a ? 5 : 7) * (1 + i * 0.13) + i * 2.4) > (a ? 0.3 : 0.1); return `<circle cx="${x}" cy="${y}" r="${an ? 7.5 : 5}" class="${an ? "fc" : "fd"} rand"/>`; }).join("");
        };
        lauf(el, mal);
        wahl(el, ["Wach", "Tief", "REM"], (i) => { a = i; mal(zeit); z.innerHTML = ["Schnell und klein: Jede Zelle macht ihr eigenes Ding.", "Langsam und groß: Viele Zellen schwingen <b>gemeinsam</b>.", "Fast wie im Wachzustand, obwohl du <b>schläfst</b>."][i]; });
      },
    },
    {
      h: "Im Traum bist du gelähmt",
      t: ["REM steht für Rapid Eye Movement, also schnelle Augenbewegungen. In dieser Phase sind die Träume am lebhaftesten, und das Gehirn ist fast so aktiv wie am Tag.",
        "Damit du nicht mitläufst, wenn du im Traum davonrennst, schaltet der Körper die meisten Muskeln ab. Augen, Herz und Atmung arbeiten weiter."],
      g(el) {
        const o = [["Beine", "Im Traum rennst du, die Beine bleiben <b>ruhig liegen</b>.", 0, 298], ["Atmung", "Das Atmen läuft <b>immer weiter</b>.", 1, 126], ["Arme", "Die Muskeln sind abgeschaltet. Nur einzelne zucken manchmal.", 0, 212], ["Augen", "Sie huschen unter den Lidern <b>schnell hin und her</b>.", 1, 42]]; let los = false, wer = -1, zeit = 0; const klar = new Set();
        const s = bild(el, 340, 240, "Schlafender Mensch im Bett, darüber der Traum vom Laufen", `<path class="lt fett" d="M18 172V188M322 172V188"/><rect x="6" y="150" width="328" height="24" rx="7" class="fd rand"/><ellipse cx="52" cy="146" rx="46" ry="13" class="fp rand"/>
          <circle cx="98" cy="84" r="5" class="fp rand"/><circle cx="116" cy="70" r="8" class="fp rand"/><path class="fp rand" d="M150 68C132 64 136 40 154 40C158 14 194 8 206 22C226 4 264 14 262 36C286 38 284 68 262 68C254 82 170 84 150 68Z"/><g id="m"></g>
          ${o.map(([n, , , x], i) => `<g class="t"><g class="k"></g><rect x="${x - 39}" y="194" width="78" height="42" rx="8" class="fd rand"/>${T(x, 211, n, "mitte")}${T(x, 228, "", "klein mitte")}</g>`).join("")}`);
        const z = zeile(el, "Was arbeitet im Traum weiter, was ist abgeschaltet? Tipp und schau nach.");
        const mal = (t) => {
          zeit = t; const b = Math.sin(t * 9), k = $$(s, ".k"), f = (i) => `f${wer === i ? "a" : "b"} rand`, winkel = (v) => (los ? -17 + 15 * v : 0), atem = 1 + 0.07 * Math.sin(t * 2.6);
          $(s, "#m").innerHTML = `<g transform="translate(${206 + 14 * Math.sin(t * 0.9)} 44)"><circle cy="-14" r="6" class="fl"/><path class="lt fett" d="M0 -8V7M0 7L${b * 11} 24M0 7L${-b * 11} 24M0 -4L${-b * 11} 5M0 -4L${b * 11} 5"/></g>`;
          k[0].innerHTML = [-1, 1].map((v) => `<g transform="translate(186 ${137 + v * 3}) rotate(${winkel(v * b).toFixed(1)})"><rect x="0" y="-9" width="112" height="18" rx="9" class="${f(0)}"/><path class="fc rand" d="M108 -8C108 -22 122 -24 122 -14V8H108Z"/></g>`).join("");
          k[1].innerHTML = `<rect x="80" y="${148 - 34 * atem}" width="118" height="${34 * atem}" rx="15" class="${f(1)}"/>`;
          k[2].innerHTML = `<g transform="translate(104 128) rotate(${los ? (-34 + 24 * b).toFixed(1) : 7})"><circle cx="68" r="8" class="fc rand"/><rect x="-8" y="-8" width="72" height="16" rx="8" class="${f(2)}"/></g>`;
          k[3].innerHTML = `<circle cx="54" cy="114" r="29" class="${wer === 3 ? "fa" : "fc"} rand"/><path class="lt dick" d="M36 110Q43 117 50 110M58 110Q65 117 72 110M47 127Q54 131 61 126"/><g transform="translate(${(4 * Math.sin(t * 7)).toFixed(1)} ${Math.sin(t * 11).toFixed(1)})"><circle cx="43" cy="111" r="4" class="fl"/><circle cx="65" cy="111" r="4" class="fl"/></g>`;
        };
        const stand = () => { $$(s, ".t").forEach((g, i) => { const an = o[i][2] || los; setze(g.children[1], { class: `${wer === i ? "fa" : "fd"} rand` }); setze(g.children[2], { class: `mitte fett ${wer === i ? "aufa" : ""}` }); setze(g.children[3], { class: `klein mitte ${wer === i ? "aufa" : ""}` }); g.children[3].textContent = !los && !klar.has(i) ? "?" : an ? "arbeitet" : "aus"; }); mal(zeit); };
        tippbar(s, ".t", (i) => { wer = i; klar.add(i); stand(); z.innerHTML = `<b>${o[i][0]}:</b> ${los && !o[i][2] ? "Ohne Bremse könnten sie wirklich <b>mitlaufen</b>." : o[i][1]}`; });
        lauf(el, mal); stand();
        knopf(el, "Muskelbremse lösen", (k) => { los = !los; stand(); k.textContent = los ? "Muskeln wieder bremsen" : "Muskelbremse lösen"; z.innerHTML = los ? "Ohne Bremse könntest du im Bett <b>wirklich losrennen</b>." : "Gebremst: Der Traum läuft weiter, der Körper <b>liegt still</b>."; });
      },
    },
    {
      h: "Zwei Uhren machen dich müde",
      t: ["Die eine ist der Schlafdruck: Je länger du wach bist, desto stärker wird er. Die andere ist deine innere Uhr. Sie richtet sich nach dem Licht und lässt am Abend Melatonin ausschütten, das Signal für Nacht.",
        "Müde wirst du, wenn beides zusammenkommt. Helles Licht am späten Abend bremst das Melatonin. Erwachsene brauchen meist sieben bis neun Stunden Schlaf, manche weniger, manche mehr."],
      g(el) {
        const X = (h) => 20 + ((h - 7) / 24) * 300, druck = (h) => (h <= 23 ? (1 - Math.exp(-(h - 7) / 9)) * 1.05 : 0.872 * Math.exp(-(h - 23) / 2.6)); let hell = 0, w = 21;
        const mel = (h) => (hell ? 0.42 * Math.exp(-(((h - 28.2) / 3.2) ** 2)) : Math.exp(-(((h - 27) / 3.6) ** 2))), Y = (v) => 198 - 112 * v, linie = (g) => kurve((x) => Y(g(7 + ((x - 20) / 300) * 24)), 20, 320, 100);
        const s = bild(el, 340, 226, "Schlafdruck und Melatonin über einen Tag, oben Sonne und Mond", `<rect x="4" y="4" width="${X(19) - 4}" height="38" class="fd"/><rect x="${X(19)}" y="4" width="${X(30) - X(19)}" height="38" class="fnacht rand"/><rect x="${X(30)}" y="4" width="${336 - X(30)}" height="38" class="fd"/><rect x="${X(23)}" y="42" width="${X(31) - X(23)}" height="156" class="fnacht" opacity=".16"/><path class="ld" d="M20 198H320"/><path class="la fett" d="${linie(druck)}"/><path id="m" class="lb fett"/>${T(24, 112, "Schlafdruck", "klein")}
          <g id="la" transform="translate(158 66)"><path class="lc dick" d="M-16 2H-22M16 2H22M-12 -10L-16 -14M12 -10L16 -14"/><path class="fc rand" d="M-5 10C-6 4 -11 2 -11 -4A11 11 0 0 1 11 -4C11 2 6 4 5 10Z"/><path class="fl" d="M-5 10H5V16H-5Z"/></g>${[7, 13, 19, 25, 31].map((h) => T(X(h), 217, `${h % 24}`, "klein mitte")).join("")}<path id="l" class="lt punktiert"/><text id="mt" class="klein mitte hof">Melatonin</text><g id="g"></g><circle id="a" r="7" class="fa rand voll"/><circle id="b" r="7" class="fb rand voll"/>`);
        const z = zeile(el);
        const mal = () => {
          setze($(s, "#m"), { d: linie(mel) }); setze($(s, "#mt"), hell ? { x: 288, y: Y(0.42) - 9 } : { x: 270, y: Y(1) - 9 }); setze($(s, "#la"), { opacity: hell ? 1 : 0 });
          setze($(s, "#l"), { d: `M${X(w)} 42V198` }); setze($(s, "#a"), { cx: X(w), cy: Y(druck(w)) }); setze($(s, "#b"), { cx: X(w), cy: Y(mel(w)) });
          $(s, "#g").innerHTML = w < 19 || w > 30 ? `<circle cx="${X(w)}" cy="23" r="12" class="fc rand"/>` : mond(X(w), 23, 12, "aufnacht");
          z.innerHTML = hell && w >= 19 && w < 29 ? "Helles Licht bremst das Melatonin. Das <b>Nachtsignal kommt schwächer</b>." : w < 12 ? "Ausgeschlafen: beides niedrig." : w < 19 ? "Der Schlafdruck steigt, aber noch fehlt das Nachtsignal." : w < 23 ? "Das Melatonin kommt dazu. Du wirst <b>müde</b>." : w < 29 ? "Du schläfst, der Schlafdruck <b>baut sich ab</b>." : "Der Morgen kommt, bald wachst du auf.";
        };
        regler(el, { name: "Uhrzeit", min: 7, max: 31, schritt: 0.5, wert: 21, text: (x) => `${Math.floor(x) % 24}:${x % 1 ? "30" : "00"}` }, (x) => { w = x; mal(); });
        wahl(el, ["Licht gedimmt", "Helles Licht"], (i) => { hell = i; mal(); });
        zeile(el, "Schematisch.");
      },
    },
  ],
  paare: [["Tiefschlaf", "große, langsame Wellen und schwer zu wecken"], ["REM-Schlaf", "schnelle Augen und lebhafte Träume"], ["Schlafdruck", "steigt, je länger du wach bist"], ["Melatonin", "das Nachtsignal deiner inneren Uhr"]],
  merk: "Schlaf läuft in Runden von etwa 90 bis 120 Minuten. Der Tiefschlaf erholt den Körper, der REM-Schlaf gehört den Träumen, und beides hilft beim Merken.",
  frage: { f: "Wann in der Nacht schläfst du am meisten tief?", a: ["In der ersten Hälfte", "Kurz vor dem Aufwachen", "Immer genau gleich viel"], r: 0, w: "Der Tiefschlaf kommt vor allem am Anfang. Gegen Morgen werden dafür die Traumphasen länger." },
  quellen: [["AOK: Schlafphasen", "https://www.aok.de/pk/magazin/wohlbefinden/schlaf/schlafphasen-verstehen-so-laeuft-ein-schlafzyklus-ab/"], ["MSD Manual: Überblick über den Schlaf", "https://www.msdmanuals.com/de/heim/st%C3%B6rungen-der-hirn-,-r%C3%BCckenmarks-und-nervenfunktion/schlafst%C3%B6rungen/%C3%BCberblick-%C3%BCber-den-schlaf"], ["Helsana: Schlafphasen im Überblick", "https://www.helsana.ch/de/blog/themen/gesundheitswissen/schlafphasen.html"], ["PLOS ONE: Schlaf wilder Elefanten in Botsuana", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5382951"]],
};
