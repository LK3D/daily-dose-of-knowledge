import { $, $$, bild, zeile, regler, knopf, setze, tippbar, pfeil, T } from "../grafik.js";

const FUENF = ["USA", "Russland", "China", "Frankreich", "Großbritannien"], KURZ = ["US", "RU", "CN", "FR", "GB"];
const fest = [5, 6, 7, 8, 9];
// Gewählte Mitglieder nach dem ersten Jahr ihrer Amtszeit. Spätere Jahre sind noch offen und bleiben ohne Namen.
const GAST = { 2025: ["DK", "GR", "PK", "PA", "SO"], 2026: ["BH", "CO", "CD", "LV", "LR"], 2027: ["KG", "TT", "ZW", "AT", "PT"] };
const LANG = { DK: "Dänemark", GR: "Griechenland", PK: "Pakistan", PA: "Panama", SO: "Somalia", BH: "Bahrain", CO: "Kolumbien", CD: "DR Kongo", LV: "Lettland", LR: "Liberia", KG: "Kirgisistan", TT: "Trinidad und Tobago", ZW: "Simbabwe", AT: "Österreich", PT: "Portugal" };
// 15 Plätze in gleichem Abstand auf einem Hufeisen.
const platz = (() => {
  const p = (w) => [170 + 146 * Math.cos(w), 158 - 126 * Math.sin(w)], n = 600, bahn = Array.from({ length: n + 1 }, (_, i) => p(Math.PI * (1.09 - (1.18 * i) / n))), lang = [0];
  for (let i = 1; i <= n; i++) lang.push(lang[i - 1] + Math.hypot(bahn[i][0] - bahn[i - 1][0], bahn[i][1] - bahn[i - 1][1]));
  return Array.from({ length: 15 }, (_, k) => bahn[lang.findIndex((l) => l >= (lang[n] * k) / 14 - 1e-6)]);
})();
const innen = (f) => platz.map(([x, y]) => [170 + (x - 170) * f, 158 + (y - 158) * f]);
const tisch = `<path class="ld sehrfett" d="M${innen(0.78).map((q) => q.map((v) => v.toFixed(0)).join(" ")).join("L")}"/>`;
const person = "<path class='rumpf' d='M-15 14V6C-15 -9 15 -9 15 6V14Z'/><circle cy='-11' r='7' class='fp rand voll'/>";

export const karte = {
  id: "sicherheitsrat", kat: "politik", titel: "Was ist der UN-Sicherheitsrat?", kurz: "UN-Rat",
  deckel: `<path class="fd rand" d="M36 182V102A64 64 0 0 1 164 102V182H140V104A40 40 0 0 0 60 104V182Z"/>${[[18, 176], [18, 147], [18, 118], [19, 89], [28, 62], [47, 40], [72, 25], [100, 20], [128, 25], [153, 40], [172, 62], [181, 89], [182, 118], [182, 147], [182, 176]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="12" class="${i > 4 && i < 10 ? "fa" : "fb"} rand"/>`).join("")}<g transform="translate(100 150)"><path class="fc rand" d="M-16 30V4C-24 -4 -26 -12 -20 -14C-16 -15 -13 -10 -11 -6V-34C-11 -40 -3 -40 -3 -34V-38C-3 -44 5 -44 5 -38V-34C5 -40 13 -40 13 -34V-26C13 -32 20 -32 20 -26V6L15 30Z"/></g>`,
};

export default {
  einstieg: "15 Länder dürfen für die ganze Welt verbindlich entscheiden. Fünf davon können jeden Beschluss allein stoppen. In den Jahren 2027 und 2028 sitzt auch Österreich am Tisch.",
  schaetz: { f: "193 Länder sind in der UNO. Wie viele Stimmen bekam Österreich 2026 bei der Wahl in den Sicherheitsrat?", min: 0, max: 193, schritt: 1, r: 131, e: "Stimmen", w: "Das reichte für einen der beiden westeuropäischen Plätze. Deutschland kam auf 104." },
  schritte: [
    {
      h: "Fünf Fixplätze, zehn Gäste",
      t: ["Der Sicherheitsrat ist das mächtigste Gremium der Vereinten Nationen. Seine Aufgabe ist der Weltfrieden. Fünf Länder sitzen immer drin: USA, Russland, China, Frankreich und Großbritannien. Es sind die Siegermächte des Zweiten Weltkriegs.",
        "Die anderen zehn werden von der Generalversammlung für zwei Jahre gewählt. Jedes Jahr wechselt die Hälfte."],
      g(el) {
        let jahr = 2026, wer = -1; const gast = [0, 1, 2, 3, 4, 10, 11, 12, 13, 14];
        const s = bild(el, 340, 208, "Fünfzehn Menschen an einem Tisch in Hufeisenform", `${tisch}${platz.map(([x, y], i) => `<g class="p" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="19" fill="transparent"/>${person}<text y="11" class="klein mitte"></text></g>`).join("")}<text id="j" x="170" y="142" class="riesig mitte"></text>${[["fa", "fix"], ["fb", "1. Jahr"], ["fc", "2. Jahr"]].map(([f, t], i) => `<circle cx="${[84, 132, 206][i]}" cy="168" r="6" class="${f} rand voll"/>${T([94, 142, 216][i], 172, t, "klein")}`).join("")}`);
        const z = zeile(el); zeile(el, "Sitzordnung schematisch.");
        const start = (i) => { const g = gast.indexOf(i) % 2; return (jahr + g) % 2 ? jahr : jahr - 1; };
        const name = (i) => (fest.includes(i) ? KURZ[fest.indexOf(i)] : GAST[start(i)]?.[Math.floor(gast.indexOf(i) / 2)] ?? "");
        const mal = (neu) => {
          $(s, "#j").textContent = jahr;
          $$(s, ".p").forEach((g, i) => { const f = fest.includes(i) ? "a" : start(i) === jahr ? "b" : "c"; setze(g.children[1], { class: `rumpf f${f} rand` }); setze(g.children[2], { class: `${i === wer ? "fl" : "fp"} rand voll` }); g.lastElementChild.textContent = name(i); setze(g.lastElementChild, { class: `klein mitte auf${f}` }); });
          z.innerHTML = wer < 0 ? (neu ? "Fünf Gäste gehen, fünf neue kommen. Die <b>fünf Fixplätze</b> bleiben gleich." : "Tipp jemanden am Tisch an oder lass ein Jahr vergehen.") : fest.includes(wer) ? `<b>${FUENF[fest.indexOf(wer)]}:</b> ständiges Mitglied, immer dabei und mit <b>Vetorecht</b>.` : `<b>${LANG[name(wer)] ?? "Gewähltes Mitglied"}:</b> dabei von ${start(wer)} bis ${start(wer) + 1}, ohne Vetorecht.`;
        };
        tippbar(s, ".p", (i) => { wer = i; mal(); }); mal();
        knopf(el, "Ein Jahr weiter", (k) => { jahr = jahr === 2029 ? 2026 : jahr + 1; wer = -1; k.textContent = jahr === 2029 ? "Zurück auf 2026" : "Ein Jahr weiter"; mal(true); });
      },
    },
    {
      h: "Neun Ja und kein Veto",
      t: ["Für einen Beschluss braucht es mindestens neun Ja-Stimmen, und keines der fünf ständigen Mitglieder darf mit Nein stimmen. Ein einziges Nein von ihnen ist ein Veto, und alles ist gestoppt.",
        "Enthalten dürfen sie sich, das blockiert nicht. Geht es um einen Konflikt, an dem eine Vetomacht selbst beteiligt ist, kommt deshalb oft kein Beschluss zustande. Stimm selbst ab."],
      g(el) {
        const v = platz.map((_, i) => (i < 11 ? 0 : 2)), k = ["fb", "fa", "fd"], w = ["Ja", "Nein", "–"], nah = innen(0.74);
        const s = bild(el, 340, 208, "Abstimmung im Sicherheitsrat zum Antippen", `${platz.map(([x, y]) => `<g class="p" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="19" fill="transparent"/><path class="lt fett arm" d="M12 4V-17"/>${person}<text y="11" class="klein mitte"></text></g>`).join("")}${fest.map((i, j) => T(nah[i][0].toFixed(0), (nah[i][1] + 6).toFixed(0), KURZ[j], "klein mitte fett")).join("")}<text id="t" x="170" y="134" class="gross mitte"></text>${Array.from({ length: 15 }, (_, i) => `<rect x="${88 + i * 11}" y="146" width="9" height="16" class="b"/>`).join("")}<path class="lt dick" d="M186 140V168"/>${T(186, 184, "9 nötig", "klein mitte")}`);
        const z = zeile(el);
        const mal = () => {
          $$(s, ".p").forEach((g, i) => { setze($(g, ".rumpf"), { class: `rumpf ${k[v[i]]} rand` }); setze($(g, ".arm"), { opacity: v[i] ? 0 : 1 }); g.lastElementChild.textContent = w[v[i]]; setze(g.lastElementChild, { class: `klein mitte ${v[i] === 0 ? "aufb" : v[i] === 1 ? "aufa" : ""}` }); });
          const ja = v.filter((x) => !x).length, veto = fest.filter((i) => v[i] === 1).map((i) => FUENF[fest.indexOf(i)]), an = !veto.length && ja > 8;
          $$(s, ".b").forEach((b, i) => setze(b, { class: `b rand voll ${i < ja ? (veto.length ? "fa" : "fb") : "fd"}` }));
          $(s, "#t").textContent = an ? "Angenommen" : "Abgelehnt";
          z.innerHTML = veto.length ? `<b>Veto</b> von ${veto.join(" und ")}. Die ${ja} Ja-Stimmen helfen nichts.` : ja > 8 ? `<b>${ja} Ja-Stimmen</b> und kein Veto: Der Beschluss gilt.` : `Nur <b>${ja} Ja-Stimmen</b>, es bräuchte neun.`;
        };
        tippbar(s, ".p", (i) => { v[i] = (v[i] + 1) % 3; mal(); }); mal();
        zeile(el, "Antippen wechselt zwischen Ja, Nein und Enthaltung.");
      },
    },
    {
      h: "Was er darf, und was nicht",
      t: ["Der Sicherheitsrat kann Beschlüsse fassen, die für alle 193 UN-Mitglieder bindend sind. Er kann Sanktionen verhängen, Friedenstruppen entsenden und sogar Militäreinsätze erlauben.",
        "Die Generalversammlung, in der alle Länder sitzen, kann dagegen meistens nur empfehlen. Eine eigene Armee hat der Rat nicht. Soldaten und Geld müssen die Mitglieder stellen."],
      g(el) {
        const d = [["Appell", "Oft fordert er nur zu Waffenruhe oder Verhandlungen auf."], ["Sanktionen", "Zum Beispiel ein Waffenembargo oder gesperrte Konten."], ["Friedenstruppen", "Soldaten aus vielen Ländern, die Blauhelme, sichern einen Waffenstillstand."], ["Militäreinsatz", "Er kann Staaten erlauben, militärisch einzugreifen."]];
        const haus = (x, y, f, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="${f} rand" d="M-16 0V-20H16V0Z"/><path class="fl" d="M-21 -19L0 -36L21 -19Z"/><path class="fp rand" d="M-5 0V-11H5V0Z"/></g>`, helm = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="fd rand" d="M-14 26V10C-14 -2 14 -2 14 10V26Z"/><circle cy="-10" r="9" class="fp rand voll"/><path class="fb rand" d="M-12 -10C-12 -26 12 -26 12 -10Z"/><path class="lt dick" d="M-15 -10H15"/></g>`;
        const flieger = (x, y) => `<path class="fl" transform="translate(${x} ${y})" d="M34 0C28 -5 16 -5 8 -5L-10 -20H-16L-8 -5H-20L-27 -12H-32L-28 0L-32 9H-27L-20 5H-8L-16 20H-10L8 5C16 5 28 5 34 0Z"/>`;
        const s = bild(el, 340, 196, "Zwei verfeindete Orte und was der Rat tun kann", `<path class="fd" d="M4 160Q86 146 158 160V192H4ZM182 160Q254 146 336 160V192H182Z"/><path class="fb" d="M158 160H182V192H158Z"/>${haus(34, 160, "fa", 0.95)}${haus(76, 156, "fa", 1.15)}${haus(306, 160, "fc", 0.95)}${haus(264, 156, "fc", 1.15)}
          <g class="m"><path class="fp rand" d="M70 14H270V70H190L170 92L164 70H70Z"/>${T(170, 38, "Haltet Waffenruhe", "mitte")}${T(170, 58, "und verhandelt!", "mitte")}</g>
          <g class="m"><g transform="translate(66 62)"><path class="fd rand" d="M-52 -34H12V14H-52Z"/><path class="fd rand" d="M12 -18H32L44 -2V14H12Z"/><path class="fp rand" d="M18 -12H29L36 -2H18Z"/><circle cx="-34" cy="18" r="9" class="fl"/><circle cx="24" cy="18" r="9" class="fl"/>${T(-20, -5, "Waffen", "klein mitte")}</g><path class="fl" d="M128 90V34H138V90Z"/><path class="fa rand" d="M122 38H206V50H122Z"/><path class="lp fett" d="M142 38L134 50M162 38L154 50M182 38L174 50M202 38L194 50"/>
            <g transform="translate(276 44)"><path class="lt fett" d="M-13 0V-12A13 13 0 0 1 13 -12V0"/><rect x="-22" y="-2" width="44" height="36" rx="5" class="fc rand"/><path class="fl" d="M-4 8H4V24H-4Z"/>${T(0, 52, "Konto", "klein mitte")}</g></g>
          <g class="m">${helm(138, 128)}${helm(202, 128)}${helm(170, 124, 1.25)}<path class="lt fett" d="M170 66V22"/><path class="fb rand" d="M170 22H214L204 34L214 46H170Z"/></g>
          <g class="m">${flieger(58, 34)}${flieger(118, 66)}${pfeil(150, 82, 190, 124, "la fett", 13)}<g transform="translate(268 48) rotate(6)"><path class="fp rand" d="M-32 -34H32V34H-32Z"/><path class="ld dick" d="M-20 -20H20M-20 -8H20M-20 4H8"/><path class="lb fett" d="M0 18L8 26L24 8"/></g></g>`);
        const z = zeile(el); zeile(el, "Erfundenes Beispiel.");
        regler(el, { name: "Mittel", min: 0, max: 3, wert: 0, text: (i) => d[i][0] }, (i) => { $$(s, ".m").forEach((g, j) => setze(g, { opacity: i === j ? 1 : 0 })); z.innerHTML = d[i][1]; });
      },
    },
    {
      h: "Zwei Jahre mit Österreich",
      t: ["Bei der Wahl im Juni 2026 bekam Österreich 131 Stimmen und setzte sich damit gegen Deutschland durch, das auf 104 kam. Der andere westeuropäische Platz ging mit 134 Stimmen an Portugal.",
        "Österreich hat eine Stimme wie alle anderen, aber kein Veto. Neutral bleibt es trotzdem. Der Vorsitz wechselt jeden Monat, im Juli 2027 ist Österreich dran."],
      g(el) {
        const p = [[1973, "Österreich ist <b>zum ersten Mal</b> gewähltes Mitglied."], [1991, "Zum zweiten Mal, rund um das Ende des Kalten Kriegs."], [2009, "Zum dritten Mal."], [2027, "Zum <b>vierten Mal</b>, vom 1. Jänner 2027 bis Ende 2028."]], da = new Set(), X = (j) => 20 + (j - 1970) * 5.1;
        const mensch = (x, f) => `<g transform="translate(${x} 0)"><path class="${f} rand" d="M-26 106V88C-26 64 26 64 26 88V106Z"/><circle cy="50" r="16" class="fp rand"/></g>`;
        const s = bild(el, 340, 200, "Platz am Ratstisch, der nur in manchen Jahren besetzt ist", `<path class="fd rand" d="M146 104V58Q146 46 158 46H182Q194 46 194 58V104Z"/>${mensch(62, "fd")}${mensch(278, "fd")}<g id="at">${mensch(170, "fa")}</g><path class="fb rand" d="M8 104H332V146H8Z"/><path class="fp rand" d="M112 112H228V138H112Z"/><text id="s" x="170" y="130" class="mitte"></text><text id="j" x="170" y="30" class="gross mitte"></text>
          <g id="h" transform="translate(252 96) rotate(-24)"><path class="lt fett" d="M6 0H42"/><path class="fc rand" d="M-8 -14H8V14H-8Z"/></g>
          <path class="ld dick" d="M20 172H320"/>${[1970, 1980, 1990, 2000, 2010, 2020].map((j) => `<path class="ld" d="M${X(j)} 166V178"/>${T(X(j), 194, j, "klein mitte")}`).join("")}${p.map(([j]) => `<rect class="q fa rand voll" x="${X(j) - 3}" y="164" width="${5.1 + 6}" height="16"/>`).join("")}<path id="z" class="fl" d="M-7 -21H7L0 -10Z"/>`);
        const z = zeile(el);
        regler(el, { name: "Jahr", min: 1970, max: 2028, wert: 1970, text: (j) => j }, (j) => {
          const i = p.findIndex(([a]) => j === a || j === a + 1); if (i >= 0) da.add(i);
          setze($(s, "#at"), { opacity: i < 0 ? 0 : 1 }); $(s, "#s").textContent = i < 0 ? "leer" : "Österreich"; $(s, "#j").textContent = j; setze($(s, "#h"), { opacity: j === 2027 ? 1 : 0 });
          setze($(s, "#z"), { transform: `translate(${X(j) + 2.5} 174)` }); $$(s, ".q").forEach((q, k) => setze(q, { opacity: da.has(k) ? 1 : 0 }));
          z.innerHTML = i < 0 ? (da.size === 4 ? "Kein Platz am Tisch. Du hast alle vier Male gefunden: <b>immer 18 Jahre</b> dazwischen." : `Kein Platz am Tisch. Such die Jahre, in denen Österreich dabei ist: <b>${da.size} von 4</b> gefunden.`) : p[i][1] + (j === 2027 ? " Im Juli hat es den Vorsitz." : "");
        });
      },
    },
  ],
  paare: [["Ständiges Mitglied", "kann mit einem Nein alles stoppen"], ["Gewähltes Mitglied", "sitzt zwei Jahre am Tisch"], ["Generalversammlung", "alle Länder, kann meist nur empfehlen"], ["Blauhelme", "sichern einen Waffenstillstand"]],
  merk: "15 Mitglieder, neun Ja-Stimmen nötig, und fünf Länder haben ein Veto. Dafür gelten die Beschlüsse für alle Staaten der Vereinten Nationen.",
  frage: { f: "14 Länder stimmen mit Ja, Frankreich stimmt mit Nein. Was passiert?", a: ["Der Beschluss gilt, die Mehrheit ist klar", "Der Beschluss ist gescheitert", "Es wird so lange abgestimmt, bis alle dafür sind"], r: 1, w: "Frankreich ist ständiges Mitglied. Sein Nein ist ein Veto, egal wie viele dafür sind." },
  quellen: [["Vereinte Nationen: Wahl in den Sicherheitsrat, 3. Juni 2026", "https://press.un.org/en/2026/ga12762.doc.htm"], ["ORF: Österreich in UNO-Sicherheitsrat gewählt", "https://orf.at/stories/3432293/"], ["Kosmo: Österreich ab 2027 im UN-Sicherheitsrat", "https://www.kosmo.at/oesterreich-ab-freitag-wieder-im-un-sicherheitsrat/"], ["Wiener Zeitung: Was macht der UN-Sicherheitsrat?", "http://www.wienerzeitung.at/a/was-macht-eigentlich-der-un-sicherheitsrat"], ["Tiroler Tageszeitung: Österreichs Kandidatur", "https://www.tt.com/artikel/30917581/oesterreich-2027-28-als-mitglied-im-uno-sicherheitsrat"], ["Salzburger Nachrichten: Wahl in den Sicherheitsrat", "https://www.sn.at/politik/weltpolitik/oesterreich-hofft-auf-sitz-im-sicherheitsrat-wahl-steht-an-art-654420"]],
};
