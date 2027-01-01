import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, T } from "../grafik.js";

// Reihenfolge wie im Bild von links nach rechts
const FUENF = ["USA", "Russland", "Großbritannien", "Frankreich", "China"], KURZ = ["US", "RU", "GB", "FR", "CN"];
const fest = [5, 6, 7, 8, 9], f1 = (v) => Number(v).toFixed(1);
// 15 Plätze in gleichem Abstand auf einem Hufeisen.
const platz = (() => {
  const p = (w) => [170 + 146 * Math.cos(w), 158 - 126 * Math.sin(w)], n = 600, bahn = Array.from({ length: n + 1 }, (_, i) => p(Math.PI * (1.09 - (1.18 * i) / n))), lang = [0];
  for (let i = 1; i <= n; i++) lang.push(lang[i - 1] + Math.hypot(bahn[i][0] - bahn[i - 1][0], bahn[i][1] - bahn[i - 1][1]));
  return Array.from({ length: 15 }, (_, k) => bahn[lang.findIndex((l) => l >= (lang[n] * k) / 14 - 1e-6)]);
})();
const tisch = `<path class="ld sehrfett" d="M${platz.map(([x, y]) => `${f1(170 + (x - 170) * 0.78)} ${f1(158 + (y - 158) * 0.78)}`).join("L")}"/>`;

/* ---- Bausteine, die überall gleich aussehen: ständige Mitglieder a, gewählte b, Österreich c ---- */
const mensch = (x, y, k, g = 1, mehr = "") => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${g})"><path class="f${k} rand" d="M-15 14V6C-15 -9 15 -9 15 6V14Z"/><circle cy="-11" r="7" class="fp rand voll"/>${mehr}</g>`;
// Steht hinter dem Bus und schiebt nach rechts
const schieber = (x, y, k) => `<g transform="translate(${f1(x)} ${f1(y)})"><path class="lt fett" d="M-4 14L-13 30M0 14L3 30M2 -2L18 -5"/><path class="f${k} rand" d="M-9 16L-2 -8Q5 -12 9 -5L5 16Z"/><circle cx="6" cy="-15" r="6.5" class="fp rand voll"/></g>`;
// Steht einfach da
const steher = (x, y, k) => `<g transform="translate(${f1(x)} ${f1(y)})"><path class="lt fett" d="M-4 14V30M4 14V30"/><path class="f${k} rand" d="M-9 16V-2Q-9 -9 0 -9T9 -2V16Z"/><circle cy="-15" r="6.5" class="fp rand voll"/></g>`;
// Bus 190 breit, fünf Fenster. innen(i) liefert den Inhalt im Fenster i, Mitte 0/0
const rad = (x, k) => `<g transform="translate(${x} 104)"><circle r="17" class="fl"/><g class="rad"><circle r="8" class="fp"/><path class="lt fett" d="M-7 0H7"/></g>${k}</g>`;
const bus = (x, y, innen, bremse = 0) => `<g transform="translate(${x} ${y})"><path class="fd rand" d="M0 14Q0 4 10 4H172Q184 4 188 18L194 60V104H0Z"/>${[0, 1, 2, 3, 4].map((i) => `<clipPath id="rat-f${x}-${i}"><rect x="${8 + i * 35}" y="14" width="31" height="40"/></clipPath><rect x="${8 + i * 35}" y="14" width="31" height="40" rx="3" class="fp rand"/><g clip-path="url(#rat-f${x}-${i})"><g transform="translate(${23.5 + i * 35} 44)">${innen(i)}</g></g>`).join("")}<circle cx="190" cy="82" r="5" class="fc rand voll"/>${rad(44, "")}${rad(150, "")}${bremse ? `<path class="fa rand" d="M170 122L188 122L188 104Z"/>` : ""}</g>`;
const strasse = (y) => `<path class="ld" d="M0 ${y}H340"/><path class="str ld sehrfett" stroke-dasharray="26 22" d="M-60 ${y + 14}H400"/>`;
// Straße und Räder laufen nur, wenn der Bus rollt
const fahrt = (el, s, rollt) => { let w = 0, vorher = 0; lauf(el, (t) => { if (rollt()) w += (t - vorher) * 46; vorher = t; setze($(s, ".str"), { "stroke-dashoffset": f1(w % 48) }); $$(s, ".rad").forEach((r) => setze(r, { transform: `rotate(${f1((w * 3.4) % 360)})` })); }); };
const wind = (x, y) => `<path class="lt dick" d="M${x} ${y}h-30M${x - 8} ${y + 14}h-40M${x} ${y + 28}h-26"/>`;
// Zwei Seiten im Streit: je zwei Häuser
const haus = (x, y, k, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="f${k} rand" d="M-20 0V-26H20V0Z"/><path class="fl" d="M-26 -25L0 -46L26 -25Z"/><path class="fl" d="M-6 0V-14H6V0Z"/></g>`;
const seiten = (y = 176) => `<path class="fd" d="M0 ${y}Q60 ${y - 10} 112 ${y}V${y + 26}H0ZM228 ${y}Q280 ${y - 10} 340 ${y}V${y + 26}H228Z"/>${haus(30, y - 2, "d", 0.95)}${haus(78, y - 3, "d", 1.15)}${haus(310, y - 2, "p", 0.95)}${haus(262, y - 3, "p", 1.15)}`;
const blitz = (x, y, g = 1) => `<path class="fa rand" transform="translate(${x} ${y}) scale(${g})" d="M6 -30L-16 4H-2L-8 30L16 -6H2Z"/>`;
const blauhelm = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="fd rand" d="M-14 26V10C-14 -2 14 -2 14 10V26Z"/><circle cy="-10" r="9" class="fp rand voll"/><path class="rand" style="fill:#5b92e5" d="M-12 -10C-12 -26 12 -26 12 -10Z"/><path class="lt dick" d="M-15 -10H15"/></g>`;
// Schiedsrichter mit Pfeife
const schiri = (x, y, g = 1) => `<g transform="translate(${x} ${y}) scale(${g})"><path class="lt fett" d="M14 2L24 -14L10 -20"/><path class="fl" d="M-16 32V6C-16 -10 16 -10 16 6V32Z"/><path class="lp fett" d="M-6 2V32M6 2V32"/><circle cy="-18" r="12" class="fp rand"/><path class="fa rand" d="M5 -18H20V-9H9Z"/></g>`;

export const karte = {
  id: "sicherheitsrat", kat: "politik", titel: "Was ist der UN-Sicherheitsrat?", kurz: "UN-Rat",
  deckel: `<path class="fd rand" d="M36 182V102A64 64 0 0 1 164 102V182H140V104A40 40 0 0 0 60 104V182Z"/>${[[18, 176], [18, 147], [18, 118], [19, 89], [28, 62], [47, 40], [72, 25], [100, 20], [128, 25], [153, 40], [172, 62], [181, 89], [182, 118], [182, 147], [182, 176]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="12" class="${i > 4 && i < 10 ? "fa" : "fb"} rand"/>`).join("")}<g transform="translate(100 150)"><path class="fc rand" d="M-16 30V4C-24 -4 -26 -12 -20 -14C-16 -15 -13 -10 -11 -6V-34C-11 -40 -3 -40 -3 -34V-38C-3 -44 5 -44 5 -38V-34C5 -40 13 -40 13 -34V-26C13 -32 20 -32 20 -26V6L15 30Z"/></g>`,
};

export default {
  stand: "1. Jänner 2027",
  einstieg: "In den Nachrichten heißt es einmal: Der UN-Sicherheitsrat hat etwas beschlossen. Ein andermal: Er war blockiert. Wer sitzt da eigentlich? Seit 1. Jänner 2027 auch Österreich.",
  schaetz: { f: "193 Länder sind in der UNO. Wie viele Stimmen bekam Österreich 2026 bei der Wahl in den Sicherheitsrat?", min: 0, max: 193, schritt: 1, r: 131, e: "Stimmen", w: "Das reichte für einen Platz. Wer da wen wählt und wofür, erfährst du in Teil 1." },
  teile: [
    {
      titel: "Wer sitzt dort und wozu?",
      schritte: [
        {
          h: "Über den Ländern steht keine Polizei",
          t: ["Stell dir ein Haus mit vielen Wohnungen vor. Streiten zwei Nachbarn heftig, kann jemand die Polizei rufen. Geraten zwei Länder aneinander, gibt es niemanden, den man so anrufen könnte. Keine Regierung steht über allen anderen.",
            "Nach dem Zweiten Weltkrieg taten sich deshalb viele Länder zusammen, ähnlich wie eine Hausgemeinschaft. Sie gründeten 1945 die Vereinten Nationen, kurz <b>UNO</b>. Eine der wichtigsten Regeln: Kein Land darf ein anderes angreifen. Heute sind 193 Länder dabei."],
          g(el) {
            const fahne = (x, k) => `<path class="lt fett" d="M${x} 158V74"/><path class="f${k} rand" d="M${x} 74H${x + 42}V102H${x}Z"/>`;
            const s = bild(el, 340, 196, "Zwei Streitende, in der Mitte eine Polizistin oder niemand", `<g id="a">${haus(62, 160, "d", 1.6)}${haus(278, 160, "p", 1.6)}<path class="ld dick" d="M8 160H332"/>${mensch(170, 128, "l", 2)}<path class="fl" d="M153 99Q170 84 187 99L192 104H148Z"/><circle cx="170" cy="97" r="3.5" class="fc voll"/></g>
              <g id="b"><path class="fd rand" d="M8 166Q20 146 64 150Q112 146 122 166Q112 186 64 184Q16 186 8 166ZM218 166Q230 146 276 150Q322 146 332 166Q322 186 276 184Q226 186 218 166Z"/>${fahne(46, "d")}${fahne(256, "p")}<path class="lt dick" stroke-dasharray="5 7" d="M140 156V140C140 110 200 110 200 140V156Z"/><circle cx="170" cy="106" r="14" class="lt dick" stroke-dasharray="5 7"/>${T(170, 150, "?", "gross mitte")}</g>${blitz(122, 44, 1)}${blitz(218, 44, 1)}`);
            const z = zeile(el);
            wahl(el, ["Zwei Nachbarn", "Zwei Länder"], (i) => { setze($(s, "#a"), { opacity: i ? 0 : 1 }); setze($(s, "#b"), { opacity: i ? 1 : 0 }); z.innerHTML = i ? "Streit zwischen Ländern: Der Platz in der Mitte ist <b>leer</b>." : "Streit im Haus: <b>Die Polizei</b> kann dazwischengehen."; });
          },
        },
        {
          h: "Für den Ernstfall braucht es eine kleine Runde",
          t: ["In einer Hausversammlung mit 193 Leuten redet jeder mit, und es dauert ewig. Bei Kriegsgefahr muss es aber schnell gehen. Deshalb bekam die UNO eine kleine Runde, die jederzeit zusammenkommen kann: den <b>Sicherheitsrat</b>. Heute sitzen dort 15 Länder.",
            "Seine Aufgabe ist der Frieden zwischen den Ländern. Droht irgendwo Krieg oder ist er schon da, soll der Rat reagieren, und zwar im Namen aller. Wie gut das klappt, sehen wir in Teil 3."],
          g(el) {
            const P = []; for (let r = 0; r < 9; r++) { const R = 30 + r * 9, n = [10, 13, 16, 18, 21, 24, 28, 30, 33][r]; for (let i = 0; i < n; i++) { const w = Math.PI * (1 - (i + 0.5) / n); P.push([118 + R * Math.cos(w), 138 - R * Math.sin(w)]); } }
            const s = bild(el, 340, 168, "Ein Saal mit Ländern und eine Uhr", `<g id="p" class="voll">${P.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.6" class="rand"/>`).join("")}</g><path class="fl" d="M104 138H132V154H104Z"/><circle cx="284" cy="62" r="40" class="fp rand"/><g id="u"></g><path class="lt dick" d="M284 27V33M319 62H313M284 97V91M249 62H255"/><text id="t" x="284" y="130" class="mittel mitte fett"></text>${T(284, 150, "dauert es", "klein mitte")}`);
            const z = zeile(el), alle = $$(s, "#p circle");
            regler(el, { name: "Länder, die mitreden", min: 15, max: 193, wert: 193 }, (w) => {
              alle.forEach((c, i) => setze(c, { class: `${i < w ? "fb" : "fp"} rand`, opacity: i < w ? 1 : 0.35 }));
              const m = w * 5, a = (m / 60) * 30, b = (m % 60) * 6, p = (g, l) => `L${f1(284 + l * Math.sin((g * Math.PI) / 180))} ${f1(62 - l * Math.cos((g * Math.PI) / 180))}`;
              $(s, "#u").innerHTML = `<path class="lt fett" d="M284 62${p(a, 19)}M284 62${p(b, 29)}"/>`; $(s, "#t").textContent = `${Math.floor(m / 60)} h ${m % 60} min`;
              z.innerHTML = w === 15 ? "<b>15 Länder</b> sind in gut einer Stunde einmal durch." : w === 193 ? "<b>Alle 193:</b> Der Tag ist vorbei, bevor etwas entschieden ist." : `<b>${w} Länder.</b> Zieh weiter nach links, bis 15 übrig sind.`;
            });
            zeile(el, "Rechenbeispiel: Jedes Land redet einmal fünf Minuten.");
          },
        },
        {
          h: "Fünf sitzen immer dort",
          t: ["Fünf der 15 Plätze sind fix vergeben, und zwar seit 1945: an die USA, Russland, China, Frankreich und Großbritannien. Sie heißen <b>ständige Mitglieder</b>. Gewählt werden sie nie.",
            "Warum gerade diese fünf? Sie gehörten zu den Siegern des Zweiten Weltkriegs und haben die Regeln der UNO mitgeprägt. Ohne die mächtigsten Länder, so die Überlegung damals, könne niemand den Frieden sichern. Wie bei Gründern, die im Haus ein Wohnrecht auf Dauer haben."],
          g(el) {
            const X = [36, 103, 170, 237, 304], s = bild(el, 340, 176, "Fünf ständige Mitglieder am Tisch", `<text id="j" x="170" y="28" class="gross mitte"></text>${X.map((x) => mensch(x, 104, "a", 1.7)).join("")}<path class="fd rand" d="M4 128H336V146H4Z"/>${X.map((x, i) => `<path class="lt" d="M${x} 70V${i % 2 ? 62 : 48}"/><text id="n${i}" x="${[40, 103, 170, 237, 300][i]}" y="${i % 2 ? 58 : 44}" class="klein mitte fett"></text>`).join("")}<path class="lt fett" d="M24 146V172M316 146V172"/>`);
            setze($(s, "#j"), { y: 24 });
            const z = zeile(el);
            regler(el, { name: "Jahr", min: 1945, max: 2027, wert: 1945 }, (j) => {
              FUENF.forEach((n, i) => { $(s, `#n${i}`).textContent = i === 1 && j < 1992 ? "Sowjetunion" : n; }); $(s, "#j").textContent = j;
              z.innerHTML = j === 1945 ? "Die UNO ist neu. Diese <b>fünf</b> bekommen einen Platz auf Dauer." : j < 1992 ? "Die Jahre vergehen, es bleiben <b>dieselben fünf</b>." : j < 1996 ? "Die Sowjetunion gibt es nicht mehr. <b>Russland</b> übernimmt ihren Platz." : j < 2027 ? "Noch immer <b>dieselben fünf Plätze</b>." : "Auch 2027 sitzen sie dort. <b>Kein anderes Land</b> hat so einen Platz.";
            });
            zeile(el, "Für China sprach bis 1971 die Regierung, die 1949 nach Taiwan ging, seither die in Peking.");
          },
        },
        {
          h: "Zehn kommen und gehen",
          t: ["Die anderen zehn Plätze werden vergeben wie ein Amt in der Hausgemeinschaft: durch Wahl und auf Zeit. Alle Länder der UNO stimmen ab. Wer gewinnt, bleibt zwei Jahre. Diese Länder heißen <b>gewählte Mitglieder</b>.",
            "Getauscht wird jedes Jahr nur die Hälfte: Fünf gehen, fünf kommen. So sitzt immer jemand am Tisch, der sich schon auskennt. Die Plätze sind auf Weltgegenden aufgeteilt, damit etwa Afrika, Asien und Europa vertreten sind."],
          g(el) {
            let jahr = 2027; const gast = [0, 1, 2, 3, 4, 10, 11, 12, 13, 14];
            const s = bild(el, 340, 208, "Fünfzehn Menschen an einem Tisch in Hufeisenform", `${tisch}${platz.map(([x, y]) => `<g class="p" transform="translate(${f1(x)} ${f1(y)})"></g>`).join("")}<text id="j" x="170" y="118" class="riesig mitte"></text>${[["fa", "ständig"], ["fb", "gewählt, 1. Jahr"], ["fb", "gewählt, 2. Jahr"]].map(([f, t], i) => `<circle cx="112" cy="${144 + i * 20}" r="7" class="${f} rand voll" ${i === 1 ? `` : ""}/>${i === 2 ? `<path class="lt dick" d="M108 184L111 187L117 180"/>` : ""}${T(126, 148 + i * 20, t, "klein")}`).join("")}`);
            const z = zeile(el); zeile(el, "Der Haken zeigt: schon das zweite Jahr dabei. Sitzordnung schematisch.");
            const mal = (neu) => {
              $(s, "#j").textContent = jahr;
              $$(s, ".p").forEach((g, i) => { const alt = !fest.includes(i) && (gast.indexOf(i) + jahr) % 2; g.innerHTML = mensch(0, 0, fest.includes(i) ? "a" : "b", 1, alt ? `<path class="lt fett" d="M-6 5L-1 10L8 0"/>` : ""); });
              z.innerHTML = neu ? "Die mit dem Haken sind gegangen, <b>fünf neue</b> sitzen auf ihren Plätzen. Die anderen haben jetzt selbst einen." : "Fünf gewählte Länder sind neu, fünf kennen sich <b>schon aus</b>. Lass ein Jahr vergehen.";
            };
            mal();
            knopf(el, "Ein Jahr weiter", () => { jahr++; mal(true); });
          },
        },
        {
          h: "2027 und 2028 ist Österreich dabei",
          t: ["Im Juni 2026 wurde wieder gewählt. Auf zwei freie Plätze der westlichen Ländergruppe kamen drei Bewerber: Portugal, Österreich und Deutschland. Portugal und Österreich bekamen genug Stimmen.",
            "Deshalb sitzt Österreich seit 1. Jänner 2027 im Rat, zum vierten Mal in seiner Geschichte. Es redet mit und stimmt mit wie jedes andere gewählte Mitglied. Ende 2028 ist Schluss. Dann übernimmt ein anderes Land, und Österreich müsste sich später neu bewerben."],
          g(el) {
            const s = bild(el, 340, 190, "Drei Plätze am Ratstisch und eine Türe", `<path class="fd rand" d="M12 22H84V164H12Z"/><path class="fp rand" d="M20 30H76V164H20Z"/><path class="ld" d="M4 164H336"/><g id="w"></g><path class="fd rand" d="M194 74H248V150H194Z"/>${mensch(146, 108, "a", 1.7)}${mensch(296, 108, "b", 1.7)}<g id="m"></g><path class="fd rand" d="M112 132H332V150H112Z"/><path class="lt fett" d="M128 150V182M316 150V182"/><g id="s"><path class="fp rand" d="M168 124H274V148H168Z"/><text id="n" x="221" y="141" class="mitte fett"></text></g><text id="j" x="221" y="36" class="gross mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Jahr", min: 2026, max: 2029, wert: 2026 }, (j) => {
              const da = j === 2027 || j === 2028;
              $(s, "#j").textContent = j; $(s, "#n").textContent = da ? "Österreich" : "anderes Land";
              $(s, "#m").innerHTML = mensch(221, 108, da ? "c" : "b", 1.7); $(s, "#w").innerHTML = da ? "" : mensch(48, 140, "c", 1.7);
              z.innerHTML = { 2026: "Im Juni gewählt, aber noch <b>vor der Tür</b>.", 2027: "Das erste Jahr: Österreich hat <b>eine von 15 Stimmen</b>.", 2028: "Das <b>zweite und letzte</b> Jahr.", 2029: "Die zwei Jahre sind um. <b>Ein anderes Land</b> sitzt jetzt dort." }[j];
            });
            zeile(el, "Der Tisch zeigt nur drei der 15 Plätze.");
          },
        },
      ],
      merk: "Der Sicherheitsrat ist die kleine Runde der UNO, die sich um den Frieden kümmern soll. Fünf Länder sitzen immer dort, zehn werden für zwei Jahre gewählt. 2027 und 2028 ist Österreich dabei.",
      frage: { f: "Ein Land ist kein ständiges Mitglied, will aber in den Sicherheitsrat. Was muss passieren?", a: ["Andere Länder müssen es wählen", "Eines der fünf ständigen muss gehen", "Es muss eine große Armee vorweisen"], r: 0, w: "Zehn der 15 Plätze werden durch Wahl vergeben. Die fünf ständigen Mitglieder behalten ihren Platz." },
    },
    {
      titel: "Wie wird abgestimmt?",
      schritte: [
        {
          h: "Neun müssen anschieben",
          t: ["Stell dir einen alten Bus vor, der nicht anspringt. 15 Leute stehen daneben. Schieben nur ein paar an, rührt er sich nicht. Erst wenn neun mitmachen, rollt er los.",
            "So stimmt der Sicherheitsrat ab. In Teil 1 haben wir gesehen, dass 15 Länder dort sitzen. Jedes hat eine Stimme, und jedes Ja schiebt an. Ab neun Ja-Stimmen kann ein <b>Beschluss</b> zustande kommen. In den Nachrichten heißt so ein Beschluss Resolution."],
          g(el) {
            const s = bild(el, 340, 216, "Bus, der von Ländern angeschoben wird", `<g class="zu"></g>${strasse(146)}${bus(140, 24, () => "")}<text id="t" x="234" y="112" class="mittel mitte fett"></text><g id="l"></g><g id="p"></g><g id="r"></g>`);
            const z = zeile(el); let n = 0; fahrt(el, s, () => n > 8);
            regler(el, { name: "Ja-Stimmen", min: 0, max: 15, wert: 5 }, (w) => {
              n = w; $(s, "#t").textContent = `${w} Ja`;
              $(s, "#p").innerHTML = Array.from({ length: w }, (_, i) => i).sort((a, b) => b % 3 - a % 3 ? a % 3 - b % 3 : b - a).map((i) => schieber(118 - Math.floor(i / 3) * 24 - (i % 3) * 5, 84 + (i % 3) * 14, "b")).join("");
              $(s, "#r").innerHTML = Array.from({ length: 15 - w }, (_, i) => `<g transform="translate(${326 - i * 22} 196) scale(.62)">${steher(0, 0, "b")}</g>`).join("");
              $(s, "#l").innerHTML = w > 8 ? wind(132, 8) : "";
              z.innerHTML = w < 9 ? `Der Bus steht. Es ${9 - w === 1 ? "fehlt" : "fehlen"} noch <b>${9 - w}</b>.` : w === 9 ? "<b>Neun reichen.</b> Der Bus rollt." : "Der Bus rollt. <b>Mehr als neun</b> wären nicht nötig gewesen.";
            });
          },
        },
        {
          h: "Fünf haben eine Bremse",
          t: ["Im Bus gibt es fünf Bremsen, und sie gehören den fünf ständigen Mitgliedern. Zieht nur eines davon, steht der Bus. Da können hinten alle anderen schieben, so fest sie wollen.",
            "Sagt also ein ständiges Mitglied Nein, ist der Beschluss gescheitert, selbst bei 14 Ja-Stimmen. Dieses Recht heißt <b>Veto</b>. Ein Nein von einem gewählten Mitglied ist keine Bremse. Es heißt nur: Dieser eine schiebt nicht mit."],
          g(el) {
            const zu = new Set();
            const s = bild(el, 340, 196, "Bus mit fünf ständigen Mitgliedern an den Bremsen, hinten schieben zehn gewählte", `<g class="zu"></g>${strasse(146)}<g id="b"></g><g id="l"></g><g id="p">${Array.from({ length: 10 }, (_, i) => schieber(112 - (i % 5) * 23 - Math.floor(i / 5) * 8, 86 + Math.floor(i / 5) * 24, "b")).join("")}</g>${KURZ.map((k, i) => `<g class="k" aria-label="Bremse ${FUENF[i]}"><rect x="${137 + i * 35}" y="24" width="35" height="76" fill="none" pointer-events="all"/>${T(154.5 + i * 35, 96, k, "klein mitte fett")}</g>`).join("")}<text id="t" x="234" y="190" class="mitte fett"></text>`);
            const z = zeile(el); fahrt(el, s, () => zu.size === 0);
            const mal = () => {
              $(s, "#b").innerHTML = bus(131, 24, (i) => `${mensch(-3, -2, "a", 0.86)}<path class="lt fett" d="M11 ${zu.has(i) ? "-12V4" : "-26V-20"}"/><circle cx="11" cy="${zu.has(i) ? 6 : -18}" r="4" class="fl"/>`, zu.size);
              $(s, "#l").innerHTML = zu.size ? "" : wind(122, 8);
              $(s, "#t").textContent = zu.size ? `${15 - zu.size} Ja, ${zu.size} Nein: gestoppt` : "15 Ja: angenommen";
              const n = [...zu].sort().map((i) => (i ? FUENF[i] : "den USA"));
              z.innerHTML = zu.size ? `<b>Veto</b> von ${n.length > 1 ? `${n.slice(0, -1).join(", ")} und ${n.at(-1)}` : n[0]}. Der Bus steht.` : "Alle sagen Ja, der Bus rollt. <b>Tipp auf ein Fenster</b>, um dort die Bremse zu ziehen.";
            };
            tippbar(s, ".k", (i) => { if (zu.has(i)) zu.delete(i); else zu.add(i); mal(); }); mal();
            zeile(el, "Die zehn gewählten Länder schieben, die fünf ständigen sitzen bei den Bremsen. Geht es nur um den Ablauf der Sitzung, gibt es kein Veto.");
          },
        },
        {
          h: "Nicht mitschieben ist keine Bremse",
          t: ["Was macht ein ständiges Mitglied, dem ein Beschluss nicht gefällt, das ihn aber auch nicht verhindern will? Es kann sich heraushalten. Das nennt man <b>Enthaltung</b>: weder Ja noch Nein.",
            "Im Bild bleibt das Land am Straßenrand stehen. Es hilft nicht, es zieht aber auch nicht die Bremse. Schieben neun andere und bremst niemand, rollt der Bus trotzdem. In den Nachrichten hörst du dann: Der Beschluss wurde bei einer Enthaltung angenommen."],
          g(el) {
            const s = bild(el, 340, 206, "Ein ständiges Mitglied schiebt, schaut zu oder bremst", `<g class="zu"></g>${strasse(146)}<g id="b"></g><g id="l"></g>${Array.from({ length: 9 }, (_, i) => schieber(112 - (i % 5) * 23 - Math.floor(i / 5) * 8, 86 + Math.floor(i / 5) * 24, i > 4 ? "a" : "b")).join("")}<g id="p"></g><text id="t" x="226" y="190" class="mitte fett"></text>`);
            const z = zeile(el); let art = 0; fahrt(el, s, () => art < 2);
            const ruf = ["10 Ja: angenommen", "9 Ja: angenommen", "9 Ja, aber Veto: gestoppt"];
            wahl(el, ["Ja", "Weder noch", "Nein"], (i) => {
              art = i;
              $(s, "#b").innerHTML = bus(131, 24, (f) => (i === 2 && f === 2 ? `${mensch(-3, -2, "a", 0.86)}<path class="lt fett" d="M11 -12V4"/><circle cx="11" cy="6" r="4" class="fl"/>` : `<path class="lt fett" d="M11 -26V-20"/><circle cx="11" cy="-18" r="4" class="fl"/>`), i === 2);
              $(s, "#p").innerHTML = i === 0 ? schieber(12, 110, "a") : i === 1 ? steher(66, 171, "a") : "";
              $(s, "#t").textContent = ruf[i]; $(s, "#l").innerHTML = i < 2 ? wind(122, 8) : "";
              z.innerHTML = ["Auch das zehnte Land <b>schiebt mit</b>.", "Enthaltung: Das ständige Mitglied steht nur daneben. <b>Der Bus rollt trotzdem.</b>", "Jetzt zieht es die Bremse. <b>Alles steht.</b>"][i];
            }, 1);
            zeile(el, "Neun andere schieben, fünf sind nicht gezeichnet. Wörtlich verlangt die UNO-Charta ein Ja aller fünf ständigen. In der Praxis zählt eine Enthaltung aber seit Langem nicht als Veto.");
          },
        },
        {
          h: "Warum gibt es die Bremsen?",
          t: ["Warum haben fünf Länder eine Bremse und zehn nicht? 1945 war die Überlegung so: Die Mächtigsten sollten unbedingt mitfahren. Sie stiegen aber nur ein, wenn niemand gegen ihren Willen losfahren konnte. Ohne Bremsen hätte es diesen Bus wohl nicht gegeben.",
            "Bis heute wird darüber gestritten. Die einen sagen: Ein einzelnes Land kann alle anderen aufhalten. Die anderen sagen: Das verhindert, dass der Rat gegen eine Großmacht vorgeht und ein noch größerer Krieg entsteht."],
          g(el) {
            const s = bild(el, 340, 196, "Bus mit oder ohne die fünf ständigen Mitglieder", `<g class="zu"></g>${strasse(146)}<g id="b"></g><g id="r"></g>`);
            const z = zeile(el);
            wahl(el, ["Mit Veto", "Ohne Veto"], (i) => {
              $(s, "#b").innerHTML = bus(131, 24, () => (i ? "" : `${mensch(-3, -2, "a", 0.86)}<path class="lt fett" d="M11 -26V-20"/><circle cx="11" cy="-18" r="4" class="fl"/>`));
              $(s, "#r").innerHTML = i ? [0, 1, 2, 3, 4].map((k) => steher(18 + k * 23, 110 + (k % 2) * 8, "a")).join("") : "";
              z.innerHTML = i ? "Die Sorge von 1945: Ohne Bremse <b>steigen die Mächtigen nicht ein</b>." : "Alle fünf <b>fahren mit</b>. Der Preis: Jeder kann den Bus anhalten.";
            });
            zeile(el, "Sinnbild. Ob 1945 wirklich alle fünf weggeblieben wären, weiß niemand.");
          },
        },
        {
          h: "Die Fünf können sich selbst schützen",
          t: ["Jetzt verstehst du, warum der Rat oft als <b>blockiert</b> gilt. Richtet sich ein Beschluss gegen ein ständiges Mitglied oder gegen einen engen Verbündeten, kann dieses Land die Bremse ziehen.",
            "Gewählte Mitglieder können das nicht. Sie brauchen Verbündete: Nur wenn so viele fehlen, dass keine neun Ja zusammenkommen, fällt ein Beschluss durch. Am häufigsten haben bisher die Sowjetunion samt Nachfolger Russland und die USA ein Veto eingelegt."],
          g(el) {
            let wer = -1;
            const s = bild(el, 340, 208, "Fünfzehn Länder am Tisch zum Antippen", `${tisch}${platz.map(([x, y], i) => `<g class="p" transform="translate(${f1(x)} ${f1(y)})"><circle r="19" fill="transparent"/><g class="i"></g></g>`).join("")}<text id="t" x="170" y="126" class="gross mitte"></text><text id="u" x="170" y="150" class="mitte"></text>${[["fa", "ständig", 92], ["fb", "gewählt", 184]].map(([f, t, x]) => `<circle cx="${x}" cy="182" r="7" class="${f} rand voll"/>${T(x + 12, 186, t, "klein")}`).join("")}`);
            const z = zeile(el);
            const mal = () => {
              $$(s, ".i").forEach((g, i) => { const k = fest.includes(i) ? "a" : "b"; g.innerHTML = `${wer >= 0 && i !== wer ? `<path class="lt fett" d="M12 4V-17"/>` : ""}${mensch(0, 0, k, i === wer ? 1.25 : 1, i === wer ? `<path class="lt fett" d="M-6 -1L6 11M6 -1L-6 11"/>` : fest.includes(i) ? `<text y="11" class="klein mitte aufa">${KURZ[fest.indexOf(i)]}</text>` : "")}`; });
              const v = fest.includes(wer); $(s, "#t").textContent = wer < 0 ? "Wer?" : v ? "Gestoppt" : "Gilt"; $(s, "#u").textContent = wer < 0 ? "" : "14 Ja, 1 Nein";
              z.innerHTML = wer < 0 ? "Gegen wen richtet sich der Beschluss? <b>Tipp ein Land an.</b>" : v ? `${wer === 5 ? "Die USA sagen" : `${FUENF[fest.indexOf(wer)]} sagt`} Nein. Das ist ein <b>Veto</b>, der Beschluss scheitert.` : "Ein gewähltes Land sagt Nein. Die <b>14 anderen reichen</b>, der Beschluss gilt auch für dieses Land.";
            };
            tippbar(s, ".p", (i) => { wer = i; mal(); }); mal();
            zeile(el, "Gedankenspiel: Das betroffene Land sagt Nein, alle anderen Ja. Bei bloßen Empfehlungen zur Streitbeilegung müsste es sich enthalten.");
          },
        },
      ],
      merk: "Für einen Beschluss braucht es neun Ja-Stimmen, und keines der fünf ständigen Mitglieder darf Nein sagen. Ein Nein von ihnen ist ein Veto. Eine Enthaltung hält nichts auf.",
      frage: { f: "Zehn Länder sagen Ja. Drei gewählte sagen Nein, China und Frankreich enthalten sich. Was passiert?", a: ["Gescheitert, denn es gab drei Nein", "Der Beschluss ist angenommen", "Gescheitert, denn zwei ständige fehlen"], r: 1, w: "Neun Ja sind erreicht, und niemand mit Bremse hat Nein gesagt. Die drei Nein kommen von gewählten Ländern, und eine Enthaltung ist kein Veto." },
    },
    {
      titel: "Was kann er wirklich tun?",
      schritte: [
        {
          h: "Er kann etwas verlangen, das für alle gilt",
          t: ["Denk an einen Schiedsrichter beim Fußball. Geraten zwei Spieler aneinander, pfeift er und sagt, was jetzt zu tun ist. So beginnt es auch im Sicherheitsrat: Er verlangt etwa eine Waffenruhe oder Gespräche.",
            "Sein Pfiff hat Gewicht. Die Versammlung aller UNO-Länder kann meist nur etwas empfehlen. Der Rat dagegen kann Beschlüsse fassen, an die sich alle 193 halten müssen. Vorausgesetzt, sie kommen zustande. Wie das geht, war das Thema von Teil 2."],
          g(el) {
            const tx = [["Hört auf zu schießen!", "Er verlangt eine <b>Waffenruhe</b>."], ["Redet miteinander!", "Er verlangt <b>Verhandlungen</b> an einem Tisch."], ["Lasst Hilfe durch!", "Er verlangt freie Fahrt für <b>Essen und Medizin</b>."]];
            const s = bild(el, 340, 208, "Schiedsrichter zwischen zwei verfeindeten Seiten mit Sprechblase", `${seiten()}<path class="fp rand" d="M52 8H288V48H196L176 64L174 48H52Z"/><text id="t" x="170" y="34" class="mitte fett"></text>${schiri(170, 104, 1.1)}<g id="i"></g>`);
            const z = zeile(el), bilder = [`${blitz(170, 178, 0.75)}<path class="lt sehrfett" d="M148 160L192 196"/>`, `<path class="fc rand" d="M138 172H202V180H138Z"/><path class="lt fett" d="M146 180V196M194 180V196M126 170V196M126 184H134M214 170V196M214 184H206"/>`, `<path class="fp rand" d="M134 162H178V190H134Z"/><path class="fb rand" d="M178 170H194L204 180V190H178Z"/><path class="la sehrfett" d="M156 169V183M149 176H163"/><circle cx="148" cy="192" r="6" class="fl"/><circle cx="190" cy="192" r="6" class="fl"/>`];
            wahl(el, ["Ruhe", "Reden", "Hilfe"], (i) => { $(s, "#t").textContent = tx[i][0]; $(s, "#i").innerHTML = bilder[i]; z.innerHTML = tx[i][1]; });
            zeile(el, "Nicht jeder Text des Rates ist verbindlich. Manchmal bittet er nur.");
          },
        },
        {
          h: "Er kann ein Land vom Handel abschneiden",
          t: ["Und wenn niemand auf den Pfiff hört? Dann gibt es Druckmittel ohne Gewalt, die <b>Sanktionen</b>. Der Rat kann zum Beispiel anordnen, dass kein Land einer Streitpartei noch Waffen verkauft. Oder dass Konten gesperrt werden.",
            "Das soll so teuer werden, dass sich Weitermachen nicht lohnt. Es wirkt aber nur, wenn die anderen Länder mitmachen. Liefert eines heimlich weiter, bleibt ein Schlupfloch. Alle müssten sich daran halten, doch das gelingt nicht immer."],
          g(el) {
            const P = [[44, 52], [170, 30], [296, 52], [44, 172], [296, 172]], zu = new Set([1]);
            const weg = (x, y) => { const d = Math.hypot(170 - x, 132 - y), a = 29 / d, b = 1 - 39 / d; return [x + (170 - x) * a, y + (132 - y) * a, x + (170 - x) * b, y + (132 - y) * b]; };
            const s = bild(el, 340, 212, "Ein Land in der Mitte, rundherum fünf Lieferanten", `<circle cx="170" cy="132" r="36" class="fp rand"/>${haus(170, 150, "d", 1.05)}${P.map(([x, y]) => `<g class="k" aria-label="Lieferant"><circle cx="${x}" cy="${y}" r="32" fill="transparent"/><circle cx="${x}" cy="${y}" r="26" class="fp rand"/>${haus(x, y + 15, "b", 0.68)}</g>`).join("")}<g id="w"></g><g id="l"></g>`);
            const z = zeile(el), kiste = (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})"><rect x="-9" y="-7" width="18" height="14" rx="2" class="fa rand"/><path class="lt" d="M-9 0H9"/></g>`;
            lauf(el, (t) => { $(s, "#l").innerHTML = P.map(([x, y], i) => { if (zu.has(i)) return ""; const [a, b, c, d] = weg(x, y), q = (t * 0.35 + i * 0.23 + 0.3) % 1; return kiste(a + (c - a) * q, b + (d - b) * q); }).join(""); });
            const mal = () => {
              $(s, "#w").innerHTML = P.map(([x, y], i) => { const [a, b, c, d] = weg(x, y), mx = (a + c) / 2, my = (b + d) / 2; return zu.has(i) ? `<path class="ld dick" stroke-dasharray="3 8" d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}"/><path class="lt fett" d="M${f1(mx - 8)} ${f1(my - 8)}l16 16m0 -16l-16 16"/>` : `<path class="lt" d="M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}"/>`; }).join("");
              const o = 5 - zu.size;
              z.innerHTML = o === 0 ? "Alle machen mit: <b>Es kommt nichts mehr an.</b>" : zu.size === 0 ? "Alle liefern Waffen. <b>Tipp die Länder außen an</b>, damit sie aufhören." : o === 1 ? "Ein Land liefert noch. <b>Ein Schlupfloch bleibt.</b>" : `<b>${o} Länder</b> liefern noch. Tipp sie an, damit sie aufhören.`;
            };
            tippbar(s, ".k", (i) => { if (zu.has(i)) zu.delete(i); else zu.add(i); mal(); }); mal();
            zeile(el, "Erfundenes Beispiel. Die Kisten sind Waffen.");
          },
        },
        {
          h: "Er kann Leute dazwischenstellen",
          t: ["Haben beide Seiten zu schießen aufgehört, ist das Misstrauen noch da. Dann kann der Rat <b>Friedenstruppen</b> schicken: Soldaten aus vielen Ländern mit blauen Helmen, darum auch Blauhelme genannt.",
            "Sie stellen sich dazwischen, wie ein Schiedsrichter zwischen zwei Streithähne, und passen auf. Erobern sollen sie nichts, und schießen dürfen sie nur in engen Grenzen. Deshalb gilt als Grundsatz: Die Streitenden müssen zustimmen, dass sie kommen."],
          g(el) {
            const ja = [false, false];
            const s = bild(el, 340, 214, "Zwei Seiten und ein Streifen für die Friedenstruppen", `${seiten(150)}<path id="st" class="fb" d="M118 110H222V176H118Z"/><g id="m"></g>${[[59, 0], [281, 1]].map(([x, i]) => `<g class="k" aria-label="Zustimmung Seite ${i + 1}"><rect x="${x - 56}" y="36" width="112" height="140" fill="none" pointer-events="all"/><path class="kl fp rand" d="M${x - 46} 40H${x + 46}V74H${x + 8}L${x} 84L${x - 8} 74H${x - 46}Z"/><text x="${x}" y="62" class="tx mitte fett"></text></g>`).join("")}<path class="ld" d="M0 180H340"/><g id="w"></g>`);
            const z = zeile(el);
            const mal = () => {
              $$(s, ".k").forEach((g, i) => { $(g, ".tx").textContent = ja[i] ? "Ja" : "Nein"; setze($(g, ".kl"), { class: `kl ${ja[i] ? "fb" : "fp"} rand` }); setze($(g, ".tx"), { class: `tx mitte fett ${ja[i] ? "aufb" : ""}` }); });
              const n = ja[0] && ja[1]; setze($(s, "#st"), { opacity: n ? 0.35 : 0.1 });
              $(s, "#m").innerHTML = n ? [140, 170, 200].map((x) => blauhelm(x, 142, 1.05)).join("") + `<path class="lt fett" d="M170 112V66"/><path class="rand" style="fill:#5b92e5" d="M170 66H202V88H170Z"/>` : "";
              $(s, "#w").innerHTML = n ? "" : [150, 170, 190].map((x) => blauhelm(x, 196, 0.6)).join("");
              z.innerHTML = n ? "Beide sind einverstanden. <b>Die Blauhelme stehen dazwischen.</b>" : ja[0] || ja[1] ? "Eine Seite sagt noch Nein. <b>Die Blauhelme warten.</b>" : "Beide sagen Nein. <b>Tipp auf die Sprechblasen.</b>";
            };
            tippbar(s, ".k", (i) => { ja[i] = !ja[i]; mal(); }); mal();
            zeile(el, "Vereinfacht. Manche Einsätze haben heute weiter reichende Rechte, etwa zum Schutz der Bevölkerung.");
          },
        },
        {
          h: "Eine eigene Armee hat er nicht",
          t: ["Ein Schiedsrichter kann zwei Raufende nicht allein trennen, er braucht Helfer. Dem Rat geht es genauso. Die blauen Helme gehören der UNO, die Soldaten darunter nicht. Sie kommen aus Ländern, die freiwillig welche schicken. Auch Geld und Fahrzeuge müssen von den Mitgliedern kommen.",
            "In seltenen Fällen erlaubt der Rat Ländern sogar, militärisch einzugreifen. Auch dann kämpfen Soldaten dieser Länder. Will keiner welche hergeben, bleibt der Beschluss ein Stück Papier."],
          g(el) {
            const s = bild(el, 340, 196, "Ein Beschluss auf Papier und zwölf Helme, die auf Soldaten warten", `<path class="fp rand" d="M12 30H92V148H12Z"/>${T(52, 54, "Beschluss", "klein mitte fett")}<path class="ld dick" d="M24 70H80M24 84H80M24 98H62"/><circle cx="68" cy="124" r="13" class="fa rand"/><path class="lt fett" d="M62 124L67 129L75 118"/><g id="m"></g>`);
            const z = zeile(el);
            regler(el, { name: "Länder, die Soldaten schicken", min: 0, max: 6, wert: 0 }, (w) => {
              $(s, "#m").innerHTML = Array.from({ length: 12 }, (_, i) => { const x = 126 + (i % 6) * 37, y = 48 + Math.floor(i / 6) * 90; return i < w * 2 ? blauhelm(x, y, 1.1) : `<g transform="translate(${x} ${y}) scale(1.1)"><path class="rand" style="fill:#5b92e5" d="M-12 -10C-12 -26 12 -26 12 -10Z"/><path class="lt dick" d="M-15 -10H15"/><path class="ld" stroke-dasharray="3 4" d="M-14 26V10C-14 -2 14 -2 14 10V26Z"/></g>`; }).join("");
              z.innerHTML = w === 0 ? "Der Beschluss ist fertig, aber <b>unter den Helmen ist niemand</b>." : w < 6 ? `${w === 1 ? "Ein Land schickt" : `${w} Länder schicken`} Soldaten. <b>Es sind noch zu wenige.</b>` : "Genug Länder helfen. <b>Jetzt kann es losgehen.</b>";
            });
            zeile(el, "Erfundenes Beispiel, jedes Land schickt hier gleich viele.");
          },
        },
        {
          h: "Stark ist er nur, wenn zwei Dinge passen",
          t: ["Jetzt kannst du selbst beurteilen, was eine Nachricht über den Rat bedeutet. Stell zwei Fragen. Erstens: Gab es ein Veto? Dann wurde gar nicht gepfiffen, und der Rat kann nichts anordnen.",
            "Zweitens: Machen die Länder mit? Ohne sie hört jeder den Pfiff, aber es ändert sich wenig. Nur wenn beides passt, kann der Rat einen Streit bremsen. Eine Garantie ist auch das nicht, denn am Ende entscheiden die Streitenden selbst."],
          g(el) {
            const an = [false, true];
            const s = bild(el, 340, 236, "Zwei Seiten, ein Schiedsrichter und zwei Schalter", `${seiten(138)}<g id="b"></g><g id="h"></g>${schiri(170, 66, 1)}<path id="pf" class="lt fett" d="M200 46L214 38M202 56H218M200 66L214 74"/>${[["Kein Veto", 0], ["Länder helfen", 1]].map(([t, i]) => `<g class="k" aria-label="${t}"><rect x="${8 + i * 166}" y="178" width="158" height="52" rx="10" class="fp rand"/><rect class="bahn rand" x="${18 + i * 166}" y="194" width="38" height="20" rx="10"/><circle class="kn fp rand" cy="204" r="8"/>${T(64 + i * 166, 209, t, "klein fett")}</g>`).join("")}`);
            const z = zeile(el);
            const mal = () => {
              $$(s, ".k").forEach((g, i) => { setze($(g, ".bahn"), { class: `bahn ${an[i] ? "fb" : "fd"} rand` }); setze($(g, ".kn"), { cx: 18 + i * 166 + (an[i] ? 27 : 11) }); });
              const [p, h] = an, ruhe = p && h;
              setze($(s, "#pf"), { opacity: p ? 1 : 0 });
              $(s, "#b").innerHTML = ruhe ? "" : blitz(104, 50, 0.85) + blitz(236, 50, 0.85);
              $(s, "#h").innerHTML = ruhe ? [140, 170, 200].map((x) => blauhelm(x, 132, 0.85)).join("") : h ? [140, 170, 200].map((x) => `<g opacity=".3">${blauhelm(x, 132, 0.85)}</g>`).join("") : "";
              z.innerHTML = ruhe ? "Beschluss da, Helfer da: <b>Der Rat kann etwas bewirken.</b>" : p ? "Gepfiffen wurde, aber <b>niemand hilft</b>. Der Streit geht weiter." : h ? "Helfer gäbe es, aber ein <b>Veto</b> hat den Beschluss gestoppt." : "Kein Beschluss und keine Helfer. <b>Es ändert sich nichts.</b>";
            };
            tippbar(s, ".k", (i) => { an[i] = !an[i]; mal(); }); mal();
            zeile(el, "Tipp auf die zwei Schalter. Stark vereinfacht.");
          },
        },
      ],
      paare: [["Ständiges Mitglied", "kann mit einem Nein alles stoppen"], ["Enthaltung", "hilft nicht mit, hält aber nichts auf"], ["Sanktionen", "Druck ohne Gewalt, etwa ein Waffenstopp"], ["Friedenstruppen", "stehen zwischen zwei Seiten und passen auf"]],
      merk: "Der Rat kann Forderungen stellen, Sanktionen verhängen und Friedenstruppen schicken. Eine eigene Armee hat er nicht. Er wirkt nur, wenn niemand ein Veto einlegt und die Länder mitmachen.",
      frage: { f: "Der Rat beschließt eine Friedenstruppe, ganz ohne Veto. Aber kein Land will Soldaten schicken. Was passiert?", a: ["Die UNO schickt ihre eigene Armee hin", "Die fünf ständigen müssen einspringen", "Der Beschluss bleibt ein Stück Papier"], r: 2, w: "Die UNO hat keine eigene Armee, und zu Friedenstruppen wird kein Land gezwungen. Ohne Helfer ändert der beste Beschluss nichts." },
    },
  ],
  quellen: [["Vereinte Nationen: Wahl in den Sicherheitsrat, 3. Juni 2026", "https://press.un.org/en/2026/ga12762.doc.htm"], ["ORF: Österreich in UNO-Sicherheitsrat gewählt", "https://orf.at/stories/3432293/"], ["Parlament Österreich: Dossier zur Kandidatur für den Sicherheitsrat", "https://www.parlament.gv.at/dokument/dossiers-eu-internationales/Sicherheitsrat-der-Vereinten-Nationen-Kandidatur-Oesterreichs-fuer-2027-2028_BF.pdf"], ["Wikipedia: Veto im UN-Sicherheitsrat", "https://en.wikipedia.org/wiki/Security_Council_veto"], ["Internationaler Gerichtshof 1971, Namibia-Gutachten: Enthaltung ist kein Veto", "https://api.icj-cij.org/sites/default/files/case-related/53/5597.pdf"], ["Wiener Zeitung: Was macht der UN-Sicherheitsrat?", "http://www.wienerzeitung.at/a/was-macht-eigentlich-der-un-sicherheitsrat"], ["bpb: UN-Friedenssicherung", "https://www.bpb.de/kurz-knapp/hintergrund-aktuell/310550/tag-der-friedenssicherungskraefte-der-vereinten-nationen"], ["Redezeit im Saal: eigene Rechnung", ""]],
};
