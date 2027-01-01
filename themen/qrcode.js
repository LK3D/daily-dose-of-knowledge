import { $, $$, bild, zeile, regler, wahl, knopf, setze, tippbar, pfeil, T } from "../grafik.js";

export const karte = {
  id: "qrcode", kat: "technik", titel: "Wie steckt ein Link im QR-Code?", kurz: "QR-Code",
  deckel: `<rect x="18" y="18" width="164" height="164" rx="12" class="fp rand"/>${[[34, 34], [118, 34], [34, 118]].map(([x, y]) => `<rect x="${x}" y="${y}" width="48" height="48" class="fl"/><rect x="${x + 8}" y="${y + 8}" width="32" height="32" class="fp"/><rect x="${x + 15}" y="${y + 15}" width="18" height="18" class="fa"/>`).join("")}<path class="fl" d="M92 34h16v16h-16ZM92 66h16v16h-16ZM34 92h16v16h-16ZM66 92h42v16h-42ZM124 92h16v16h-16ZM150 92h16v32h-16ZM92 108h16v28h-16ZM118 124h16v16h-16ZM134 140h32v12h-16v14h-16ZM92 150h26v16h-26Z"/>`,
};

/* ---- Echte QR-Codes, 21 mal 21 Kästchen, mit einem Decoder gegengeprüft ---- */
const N = 21, auf = (h) => [...h].map((z) => parseInt(z, 16).toString(2).padStart(4, "0")).join("").slice(3);
const HALLO = auf("1fc57f82720dd5976ea2bb7455d820a0ff55fc004003600c748fa9fd59e419e8ef6be00c85ff421208c9f7545fbab685d28fe0987ffcbc4");
// Derselbe Code, nachdem das Hilfsmuster (die Maske) weggerechnet ist
const ROH = auf("1fca7f827a0dd6d76ea8bb74e5d82320ff55fc0060036d0cdc25045b828717d11494100c667f74ca0863575f32ba8e65d170209bf1fc672");
// „HALLO“ mit allen vier Stufen der Reserve: Code, Päckchen für den Text, reparierbare Päckchen, Platz für Zeichen
const STUFEN = [["1fd17f822a0dd0d76e8abb74b5d82620ff55fc02001b4641653dac1ac9d543e8e5ffe00ce5ff08120889f754dfbaee85d1efe0b67ffd984", 19, 2, 17], ["1fd27f828a0dd4176e8ebb7535d82220ff55fc018013f297585dadf1c9d803e9067fe00ae5ff58120b09f758dfba8e85d1efe0967ffdd84", 16, 4, 14], ["1fcb7f829a0dd2176ebebb7585d827a0ff55fc02000bd6da45edaf31c9e511e83f4fe00ae5ff04120b29f759dfba8e85d2efe0a67ffcd84", 13, 6, 11], ["1fc57f82720dd5976ea2bb7455d820a0ff55fc004003600c748fa9fd59e419e8ef6be00c85ff421208c9f7545fbab685d28fe0987ffcbc4", 9, 8, 7]].map(([h, ...r]) => [auf(h), ...r]);
const ADRESSEN = [["parken.example", auf("1fd17f82d20dd7d76eaabb74d5d82aa0ff55fc000019c32ff8c2b7dc249a45418fe3b00c4a7f30fa0b543755b0ba769dd22520b121fdaa1")], ["parkan.example", auf("1fcf7f82520dd2176ebcbb7555d822a0ff55fc01e018eb18e80624d8e3832b38fdc0300a2bff6c8a0b39974553ba5085d354e0bf59fd262")]];
const muster = (b, n = N) => [...b].map((z, p) => (z === "1" ? `M${p % n} ${Math.floor(p / n)}h1v1h-1z` : "")).join("");
// Immer dunkel auf hell, egal welches Design. m = Kästchengröße, r = heller Rand in Kästchen
const code = (x, y, m, r, b = HALLO) => `<rect x="${x}" y="${y}" width="${(N + 2 * r) * m}" height="${(N + 2 * r) * m}" class="aufnacht rand"/><path class="fnacht qr" shape-rendering="crispEdges" transform="translate(${x + r * m} ${y + r * m}) scale(${m})" d="${muster(b)}"/>`;
const ecken = (x, y, m) => `${[[0, 0], [14, 0], [0, 14]].map(([a, b]) => `<rect x="${x + a * m - 2}" y="${y + b * m - 2}" width="${7 * m + 4}" height="${7 * m + 4}" rx="3" class="la fett"/>`).join("")}<rect x="${x + 14 * m - 2}" y="${y + 14 * m - 2}" width="${7 * m + 4}" height="${7 * m + 4}" rx="3" class="leer dran" style="stroke-dasharray:4 4;stroke-width:2.5"/>`;
// Weg, auf dem die Kästchen gelesen werden: zwei breit, von rechts unten hinauf, daneben wieder hinunter
const WEG = (() => { const fest = (r, c) => (r < 9 && (c < 9 || c > 12)) || (r > 12 && c < 9) || r === 6 || c === 6, w = []; let hinauf = true; for (let c = 20; c > 0; c -= 2) { if (c === 6) c = 5; for (let i = 0; i < N; i++) { const r = hinauf ? 20 - i : i; for (const j of [c, c - 1]) if (!fest(r, j)) w.push([r, j]); } hinauf = !hinauf; } return w; })();
const WERT = [128, 64, 32, 16, 8, 4, 2, 1];
// Brauner Fleck, der überall gleich ausschaut
const fleck = (x, y, r) => `<path transform="translate(${x} ${y}) scale(${r})" fill="#8A5A33" stroke="#5E3A1E" stroke-width=".06" d="M1 .05C1.02 .5 .7 .82 .3 .95C-.1 1.06 -.62 .9 -.86 .52C-1.08 .16 -1 -.36 -.7 -.7C-.36 -1.02 .2 -1.04 .58 -.8C.88 -.6 .98 -.3 1 .05Z"/>`;
const handy = (x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="14" class="fl"/><rect x="${x + 7}" y="${y + 13}" width="${b - 14}" height="${h - 26}" rx="4" class="fp"/>`;
const bon = (zeilen, h) => `<path class="fp rand" d="M70 8H270V${h}${Array.from({ length: 10 }, (_, i) => `l-10 ${i % 2 ? -8 : 8}l-10 ${i % 2 ? 8 : -8}`).join("")}Z"/>${zeilen}`;

export default {
  einstieg: "Kurz die Kamera draufhalten, und schon ist die Speisekarte offen. Das klappt sogar mit einem Kaffeefleck am Code. Wie liest ein Handy schwarze und weiße Kästchen?",
  schaetz: { f: "Wie viel Prozent der Daten in einem QR-Code dürfen höchstens kaputt sein, und er geht trotzdem?", min: 0, max: 100, schritt: 1, r: 30, e: "Prozent", w: "Bis zu rund 30 Prozent, wenn er mit der größten Reserve gemacht wurde. Wie das geht, erfährst du in Teil 3." },
  teile: [
    {
      titel: "Wie liest das Handy ein Kästchenmuster?",
      schritte: [
        {
          h: "Ein Bild am Telefon durchsagen",
          t: ["Du hast ein Bild auf kariertem Papier, aus schwarzen und weißen Kästchen. Eine Freundin am Telefon soll es nachzeichnen. Was sagst du? Am einfachsten Reihe für Reihe: schwarz, weiß, weiß, schwarz.",
            "Noch kürzer geht es mit Ziffern: 1 für Schwarz, 0 für Weiß. Genau so ein Bild ist ein <b>QR-Code</b>. Das Handy macht aus den Kästchen eine lange Liste aus 1 und 0."],
          g(el) {
            const b = [...("01010" + "11111" + "11111" + "01110" + "00100")].map(Number);
            const s = bild(el, 340, 182, "Kariertes Papier zum Antippen, daneben die Liste aus Einsen und Nullen", `${b.map((_, i) => `<g class="k"><rect x="${13 + (i % 5) * 32}" y="${11 + Math.floor(i / 5) * 32}" width="30" height="30" class="rand" style="stroke:var(--nacht)"/></g>`).join("")}${pfeil(184, 90, 212, 90, "lt fett", 11)}${[0, 1, 2, 3, 4].map((i) => `<text id="z${i}" x="276" y="${32 + i * 32}" class="mittel mitte fett" style="letter-spacing:5px"></text>`).join("")}`);
            const z = zeile(el);
            const mal = (p) => {
              $$(s, ".k").forEach((g, i) => { setze(g.children[0], { class: `${b[i] ? "fnacht" : "aufnacht"} rand` }); setze(g, { "aria-label": `Reihe ${Math.floor(i / 5) + 1}, Kästchen ${(i % 5) + 1}, ${b[i] ? "schwarz" : "weiß"}` }); });
              [0, 1, 2, 3, 4].forEach((r) => { $(s, `#z${r}`).textContent = b.slice(r * 5, r * 5 + 5).join(""); });
              z.innerHTML = p === undefined ? "Links das Bild, rechts das, was du durchsagst. <b>Tipp auf ein Kästchen.</b>" : `Jetzt ist es ${b[p] ? "schwarz" : "weiß"}, also steht in Reihe ${Math.floor(p / 5) + 1} eine <b>${b[p]}</b>.`;
            };
            tippbar(s, ".k", (i) => { b[i] ^= 1; mal(i); }); mal();
          },
        },
        {
          h: "Zuerst sucht es die großen Quadrate",
          t: ["Die Kamera sieht aber mehr als den Code: Tisch, Finger, Speisekarte. Das Handy muss ihn erst finden. Dafür sitzen in drei Ecken große Quadrate.",
            "Fahr mit einer Linie mitten durch so ein Quadrat. Du triffst immer auf dieselbe Folge: schwarz, weiß, <b>dick schwarz</b>, weiß, schwarz. Das gilt aus jeder Richtung, auch wenn der Code schief liegt. In Schrift oder Bildern kommt diese Folge selten vor."],
          g(el) {
            const s = bild(el, 340, 206, "Ein Eckquadrat mit einer drehbaren Linie, darunter die Streifen entlang der Linie", `<rect x="106" y="8" width="128" height="128" class="aufnacht"/><rect x="114" y="16" width="112" height="112" class="fnacht"/><rect x="130" y="32" width="80" height="80" class="aufnacht"/><rect x="146" y="48" width="48" height="48" class="fnacht"/><path id="l" class="la fett"/><g id="b"></g>`);
            const z = zeile(el);
            regler(el, { name: "Linie drehen", min: 0, max: 180, schritt: 5, wert: 20, text: (w) => `${w}°` }, (w) => {
              const a = (w * Math.PI) / 180, k = 16 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); let x = 170 - 3.5 * k;
              setze($(s, "#l"), { d: `M${(-4.1 * k).toFixed(1)} 0H${(4.1 * k).toFixed(1)}`, transform: `translate(170 72) rotate(${w})` });
              $(s, "#b").innerHTML = `<rect x="${(x - 10).toFixed(1)}" y="146" width="${(7 * k + 20).toFixed(1)}" height="36" class="aufnacht rand"/>` + [1, 1, 3, 1, 1].map((n, i) => { const b = n * k, o = `<rect x="${x.toFixed(1)}" y="146" width="${b.toFixed(1)}" height="36" class="${i % 2 ? "aufnacht" : "fnacht"}"/>${T((x + b / 2).toFixed(1), 200, n, "mitte fett")}`; x += b; return o; }).join("");
              z.innerHTML = w === 0 || w === 90 || w === 180 ? "Gerade durch: <b>1, 1, 3, 1, 1</b>. Der mittlere Streifen ist dreimal so dick." : "Schräg durch: Alles wird etwas breiter, aber es bleibt <b>1, 1, 3, 1, 1</b>.";
            });
            zeile(el, "Der Balken unten zeigt, was die Linie im Quadrat der Reihe nach trifft.");
          },
        },
        {
          h: "Das fehlende Quadrat zeigt, wie er liegt",
          t: ["Warum drei Quadrate und nicht vier? Mit vier sähe der Umriss von jeder Seite gleich aus. Das Handy wüsste nicht, wo oben ist, und würde die Reihen in der falschen Reihenfolge lesen.",
            "So ist es eindeutig: Das Eck ohne großes Quadrat gehört nach rechts unten. Das Handy dreht das Bild im Kopf so lange, bis es passt. Du kannst den Code also ruhig verkehrt herum halten."],
          g(el) {
            const s = bild(el, 340, 184, "Ein gedrehter QR-Code, das Handy stellt ihn gerade", `<g id="d">${code(-60, -60, 4.8, 2)}${ecken(-50.4, -50.4, 4.8)}</g><path class="lt dick" d="M6 26V6H26M154 6H174V26M174 158V178H154M26 178H6V158"/>${pfeil(182, 92, 210, 92, "lt dick", 9)}${handy(220, 4, 116, 176)}${code(231, 34, 3.75, 2)}${ecken(238.5, 41.5, 3.75)}<text id="t" x="278" y="152" class="mitte fett"></text>`);
            const z = zeile(el);
            regler(el, { name: "Code drehen", min: 0, max: 360, schritt: 5, wert: 40, text: (w) => `${w}°` }, (w) => {
              const g = w % 360;
              setze($(s, "#d"), { transform: `translate(90 92) rotate(${w})` }); $(s, "#t").textContent = g ? `${g > 180 ? "↻" : "↺"} ${g > 180 ? 360 - g : g}°` : "passt";
              z.innerHTML = g ? "Links liegt er schief. Das Handy dreht ihn <b>zurück</b>, bis das Eck ohne Quadrat rechts unten ist." : "Das Eck ohne Quadrat ist schon <b>rechts unten</b>. Nichts zu drehen.";
            });
            zeile(el, "Der gestrichelte Rahmen ist das Eck ohne großes Quadrat.");
          },
        },
        {
          h: "Dann legt es ein Gitter darüber",
          t: ["Um Reihe für Reihe zu lesen, muss das Handy wissen, wo ein Kästchen aufhört und das nächste beginnt. Auf dem Foto sind ja keine Linien.",
            "Dafür gibt es schmale Streifen zwischen den Quadraten. Dort wechselt die Farbe bei jedem Kästchen: schwarz, weiß, schwarz. Wie ein Maßband zeigen sie, wie groß ein Kästchen ist. Danach passt das Gitter. Probier, bei welcher Zahl es sitzt."],
          g(el) {
            const s = bild(el, 340, 204, "QR-Code, über den ein Gitter gelegt wird", `${code(74, 6, 8, 1.5)}<path id="g" class="lb dick"/><rect x="${86 + 8 * 8 - 1}" y="${18 + 6 * 8 - 1}" width="42" height="10" class="leer dran"/><rect x="${86 + 6 * 8 - 1}" y="${18 + 8 * 8 - 1}" width="10" height="42" class="leer dran"/>`);
            const z = zeile(el);
            regler(el, { name: "Kästchen pro Reihe", min: 12, max: 30, wert: 15, text: (w) => w }, (w) => {
              let d = ""; for (let i = 0; i <= w; i++) { const p = ((168 * i) / w).toFixed(1); d += `M${86 + +p} 18V186M86 ${18 + +p}H254`; }
              setze($(s, "#g"), { d, style: "stroke-width:1.3" });
              z.innerHTML = w === 21 ? "<b>Passt.</b> In jedem Feld liegt genau ein Kästchen: 21 pro Reihe." : w < 21 ? "Die Felder sind <b>zu groß</b>, die Linien schneiden durch die Kästchen." : "Die Felder sind <b>zu klein</b>, die Linien schneiden durch die Kästchen.";
            });
            zeile(el, "Die zwei dick umrahmten Streifen sind das Maßband. 21 ist die kleinste übliche Größe, große Codes haben mehr.");
          },
        },
        {
          h: "Kästchen für Kästchen: 1 oder 0?",
          t: ["Auf einem Foto ist nichts ganz schwarz oder ganz weiß. Ein weißes Kästchen im Schatten ist grau, ein schwarzes im Licht auch. Also zieht das Handy eine Grenze: Was dunkler ist, wird 1. Was heller ist, wird 0.",
            "Jetzt hat es dieselbe Liste wie deine Freundin am Telefon. Mehr sieht das Handy nicht. Was die Liste bedeutet, klärt Teil 2."],
          g(el) {
            const wahr = [...("11001" + "01101" + "10010" + "00111" + "10100")].map(Number), R = [12, 40, 25, 8, 33, 48, 20, 5, 44, 15, 30, 22, 50, 10, 38, 3, 46, 18, 28, 42, 14, 36, 24, 7, 52], grau = wahr.map((v, i) => (v ? 45 + R[i] * 1.2 : 240 - R[i] * 1.5 - (i % 5) * 4));
            const s = bild(el, 340, 182, "Graue Kästchen auf einem Foto, daneben Einsen und Nullen", `${grau.map((g, i) => `<rect x="${12 + (i % 5) * 32}" y="${10 + Math.floor(i / 5) * 32}" width="32.5" height="32.5" fill="rgb(${[g, g, g].map(Math.round)})"/>`).join("")}${pfeil(178, 90, 200, 90, "lt dick", 8)}<g id="o"></g>`);
            const z = zeile(el);
            regler(el, { name: "Grenze", min: 0, max: 100, schritt: 5, wert: 15, text: (w) => (w < 35 ? "sehr dunkel" : w < 65 ? "mittel" : "sehr hell") }, (w) => {
              const g = w * 2.55, ist = grau.map((v) => +(v < g)), f = ist.filter((v, i) => v !== wahr[i]).length;
              $(s, "#o").innerHTML = ist.map((v, i) => { const x = 222 + (i % 5) * 25, y = 26 + Math.floor(i / 5) * 32; return `${v !== wahr[i] ? `<rect x="${x - 11}" y="${y - 14}" width="22" height="28" rx="4" class="la dick"/>` : ""}${T(x, y + 6, v, "mittel mitte fett")}`; }).join("");
              z.innerHTML = f === 0 ? "<b>Alles richtig gelesen.</b> Dunkel ist 1, hell ist 0." : `<b>${f} Kästchen falsch</b>, hier umrahmt. Die Grenze liegt zu weit im ${w < 50 ? "Dunklen" : "Hellen"}.`;
            });
            zeile(el, "Vereinfacht. Echte Programme passen die Grenze für jede Stelle im Bild eigens an.");
          },
        },
      ],
      merk: "Drei große Quadrate zeigen dem Handy, wo der Code ist und wie er liegt. Dann legt es ein Gitter darüber und liest jedes Kästchen: schwarz ist 1, weiß ist 0.",
      frage: { f: "Ein QR-Code klebt verkehrt herum an der Tür. Warum kann ihn das Handy trotzdem lesen?", a: ["Das Eck ohne großes Quadrat verrät, wie er liegt", "Das Muster schaut von allen vier Seiten gleich aus", "Die Kamera merkt, wie schief du das Handy hältst"], r: 0, w: "Das Handy sucht die drei Quadrate. Das Eck ohne Quadrat gehört nach rechts unten, also weiß es, wie weit es das Bild drehen muss." },
    },
    {
      titel: "Wie wird daraus ein Text?",
      schritte: [
        {
          h: "Jeder Buchstabe hat eine Nummer",
          t: ["Nach Teil 1 hat das Handy nur eine Liste aus 1 und 0. Wo sind da Buchstaben? Die Lösung hat zwei Stufen. Zuerst die einfache: Jeder Buchstabe bekommt eine Nummer.",
            "Dafür gibt es eine Liste, an die sich Computer auf der ganzen Welt halten. A ist 65, B ist 66, C ist 67 und so weiter. Aus einem Wort wird so eine Reihe von Zahlen. Dreh die Karten um."],
          g(el) {
            const W = [..."HALLO"], um = W.map(() => false);
            const s = bild(el, 340, 128, "Fünf Karten mit Buchstaben, auf der Rückseite steht die Nummer", W.map((_, i) => `<g class="k"><rect x="${8 + i * 66}" y="16" width="60" height="92" rx="9" class="fp rand"/><text x="${38 + i * 66}" y="72" class="gross mitte"></text></g>`).join(""));
            const z = zeile(el);
            const mal = (i) => {
              $$(s, ".k").forEach((g, j) => { setze(g.children[0], { class: `${um[j] ? "fc" : "fp"} rand` }); g.children[1].textContent = um[j] ? W[j].charCodeAt(0) : W[j]; setze(g.children[1], { class: `gross mitte ${um[j] ? "aufc" : ""}` }); setze(g, { "aria-label": um[j] ? `Nummer ${W[j].charCodeAt(0)}` : `Buchstabe ${W[j]}` }); });
              z.innerHTML = um.every(Boolean) ? "HALLO heißt für den Computer <b>72, 65, 76, 76, 79</b>." : i === undefined ? "Ein Wort aus fünf Buchstaben. Tipp auf eine Karte." : `<b>${W[i]}</b> hat die Nummer <b>${W[i].charCodeAt(0)}</b>.`;
            };
            tippbar(s, ".k", (i) => { um[i] = !um[i]; mal(i); }); mal();
            knopf(el, "Alle umdrehen", () => { um.fill(!um.every(Boolean)); mal(); });
          },
        },
        {
          h: "Jede Zahl geht mit acht Münzen",
          t: ["Jetzt die zweite Stufe: Wie schreibt man eine Zahl nur mit Schwarz und Weiß? Stell dir acht Münzen vor, jede gibt es nur einmal. Sie sind 1, 2, 4, 8, 16, 32, 64 und 128 wert, also immer doppelt so viel wie die vorige.",
            "Damit kannst du jeden Betrag von 0 bis 255 genau zahlen, und zwar jeweils nur auf eine Art. Versuch es mit 72, der Nummer vom H."],
          g(el) {
            const an = WERT.map(() => 0);
            const s = bild(el, 340, 196, "Acht Münzen zum Antippen, darunter der Betrag", `${WERT.map((w, i) => `<g class="m"><circle cx="${46 + (i % 4) * 83}" cy="${38 + Math.floor(i / 4) * 70}" r="30" class="rand"/><text x="${46 + (i % 4) * 83}" y="${44 + Math.floor(i / 4) * 70}" class="mittel mitte fett">${w}</text></g>`).join("")}<text id="b" x="170" y="182" class="gross mitte"></text>`);
            const z = zeile(el);
            const mal = () => {
              const n = WERT.reduce((a, w, i) => a + w * an[i], 0);
              $$(s, ".m").forEach((g, i) => { setze(g.children[0], { class: `${an[i] ? "fc" : "fd"} rand` }); setze(g.children[1], { class: `mittel mitte fett ${an[i] ? "aufc" : ""}` }); setze(g, { "aria-label": `Münze ${WERT[i]}, ${an[i] ? "liegt am Tisch" : "nicht verwendet"}` }); });
              $(s, "#b").textContent = `${n} von 72`;
              z.innerHTML = n === 72 ? "<b>Geschafft:</b> 64 + 8 = 72. Anders geht es nicht." : n > 72 ? "Das ist <b>zu viel</b>. Nimm eine Münze weg." : n ? `Es fehlen noch <b>${72 - n}</b>.` : "Tipp auf die Münzen, bis 72 dasteht.";
            };
            tippbar(s, ".m", (i) => { an[i] ^= 1; mal(); }); mal();
          },
        },
        {
          h: "Die Kästchen sind die Münzen",
          t: ["Im QR-Code gehören immer acht Kästchen zusammen. Jedes steht für eine der acht Münzen. Ist es schwarz, zählt die Münze. Ist es weiß, zählt sie nicht.",
            "Acht Kästchen ergeben also eine Zahl, und die Zahl ergibt einen Buchstaben. Hier siehst du ein H: Nur 64 und 8 sind schwarz. Mach ein A daraus, das hat die Nummer 65."],
          g(el) {
            const wert = [1, 2, 4, 8, 16, 32, 64, 128], an = [0, 0, 0, 1, 0, 0, 1, 0];
            const s = bild(el, 340, 192, "Acht Kästchen ergeben einen Buchstaben", `${wert.map((_, i) => `<g class="b"><rect x="${24 + (i % 2) * 58}" y="${8 + Math.floor(i / 2) * 44}" width="58" height="44" class="rand" style="stroke:var(--nacht)"/><text x="${53 + (i % 2) * 58}" y="${35 + Math.floor(i / 2) * 44}" class="mitte fett"></text></g>`).join("")}${pfeil(154, 96, 194, 96, "lt fett", 12)}<rect x="212" y="26" width="106" height="140" rx="10" class="fd rand"/><text id="u" x="265" y="104" class="riesig mitte"></text><text id="n" x="265" y="148" class="mitte"></text>`);
            const z = zeile(el);
            const mal = () => {
              const n = wert.reduce((a, w, i) => a + w * an[i], 0), c = String.fromCharCode(n), abc = /[A-Za-z0-9]/.test(c) && n < 128, teile = wert.filter((_, i) => an[i]).reverse();
              $$(s, ".b").forEach((g, i) => { setze(g.children[0], { class: `${an[i] ? "fnacht" : "aufnacht"} rand` }); g.children[1].textContent = wert[i]; setze(g.children[1], { class: `mitte fett ${an[i] ? "aufnacht" : ""}`, style: an[i] ? "" : "fill:var(--nacht)" }); setze(g, { "aria-label": `Kästchen ${wert[i]}, ${an[i] ? "schwarz" : "weiß"}` }); });
              $(s, "#u").textContent = abc ? c : "?"; $(s, "#n").textContent = `Nummer ${n}`;
              z.innerHTML = `${n ? `${teile.join(" + ")}${teile.length > 1 ? ` = <b>${n}</b>` : ""}` : "<b>0</b>"}, ${c === "A" ? "das ist ein <b>A</b>. Geschafft." : abc ? `das ist ${/[0-9]/.test(c) ? "die Ziffer" : "ein"} <b>${c}</b>.` : "das ist kein Buchstabe. Tipp weiter."}`;
            };
            tippbar(s, ".b", (i) => { an[i] ^= 1; mal(); }); mal();
          },
        },
        {
          h: "Das Handy liest in Schlangenlinien",
          t: ["Ein Code hat Hunderte Kästchen. Wo fängt man an? Rechts unten. Von dort geht es in einer zwei Kästchen breiten Spur hinauf, daneben wieder hinunter, dann wieder hinauf.",
            "Die ersten Kästchen sind noch kein Text. Sie kündigen nur an: Jetzt kommen fünf Zeichen. Danach zählt das Handy immer acht ab, rechnet die Münzen zusammen und schreibt den nächsten Buchstaben hin."],
          g(el) {
            const m = 8, x0 = 14, y0 = 14, W = "HALLO";
            const s = bild(el, 340, 196, "QR-Code, in dem der Reihe nach acht Kästchen hervorgehoben werden, daneben das Handy mit dem Text", `${code(2, 2, m, 1.5, ROH)}<g id="h"></g>${handy(220, 8, 112, 178)}${[0, 1, 2, 3, 4].map((i) => `<text id="b${i}" x="${244 + i * 16}" y="92" class="mittel mitte fett"></text>`).join("")}<text id="n" x="276" y="130" class="mitte"></text>`);
            const z = zeile(el);
            regler(el, { name: "Lesen", min: 0, max: 5, wert: 0, text: (w) => (w ? `${w}. Buchstabe` : "Ankündigung") }, (w) => {
              const von = w ? 4 + 8 * w : 0, bis = 12 + 8 * w, feld = ([r, c], k, d = 0) => `<rect x="${x0 + c * m + d}" y="${y0 + r * m + d}" width="${m - 2 * d}" height="${m - 2 * d}" class="${k}"`;
              $(s, "#h").innerHTML = WEG.slice(0, von).map((p) => `${feld(p, "fc")} opacity=".45"/>`).join("") + WEG.slice(von, bis).map((p) => `${feld(p, ROH[p[0] * N + p[1]] === "1" ? "fa" : "aufnacht")}/>${feld(p, "la")} style="stroke-width:1.6"/>`).join("");
              [0, 1, 2, 3, 4].forEach((i) => { $(s, `#b${i}`).textContent = i < w ? W[i] : ""; });
              const bits = WEG.slice(von, bis).map(([r, c]) => +ROH[r * N + c]), teile = WERT.filter((_, i) => bits[i]);
              $(s, "#n").textContent = w ? `Nr. ${W.charCodeAt(w - 1)}` : "5 Zeichen";
              z.innerHTML = w ? `${teile.join(" + ")} = ${teile.reduce((a, b) => a + b, 0)}, also ein <b>${W[w - 1]}</b>.${w === 5 ? " Fertig. Was im Rest steht, kommt in Teil 3." : ""}` : "Ganz rechts unten steht die <b>Ankündigung</b>: Text, fünf Zeichen.";
            });
            zeile(el, "Ein echter Code. Über die Kästchen ist normalerweise noch ein Hilfsmuster gelegt, das große einfarbige Flecken verhindert. Das Handy rechnet es vorher weg, hier ist es schon weg.");
          },
        },
        {
          h: "Ein Link ist auch nur Text",
          t: ["Jetzt steht ein Text da, mehr steckt im Code nicht. Er kann nichts öffnen und nichts starten. Was weiter passiert, entscheidet das Handy. Es schaut, wie der Text anfängt.",
            "Beginnt er mit https, ist es eine Internetadresse, und du kannst sie öffnen. Beginnt er mit WIFI, sind es Zugangsdaten für ein WLAN. Passt nichts davon, zeigt das Handy meist einfach den Text."],
          g(el) {
            const A = [["https://", "gasthaus.example", "Seite öffnen", "Er beginnt mit https, also bietet das Handy an, die <b>Seite zu öffnen</b>."], ["WIFI:", "T:WPA;S:Gast;P:kaffee24;;", "Verbinden", "Er beginnt mit WIFI, also bietet das Handy an, das <b>WLAN zu verbinden</b>."], ["Hallo Oma!", "", "", "Kein besonderer Anfang, also <b>zeigt es nur den Text</b>."]];
            const s = bild(el, 340, 186, "Links der Text aus dem Code, rechts bietet das Handy etwas an", `<rect x="4" y="46" width="160" height="86" rx="8" class="fd rand"/>${T(84, 36, "im Code steht", "klein mitte")}<text id="a" x="84" y="84" class="mitte fett"></text><text id="b" x="84" y="108" class="klein mitte"></text>${pfeil(170, 90, 196, 90, "lt fett", 10)}${handy(206, 4, 130, 178)}<g id="i"></g>`);
            const z = zeile(el);
            wahl(el, ["Link", "WLAN", "Text"], (i) => {
              const [a, b, k, t] = A[i]; $(s, "#a").textContent = a; $(s, "#b").textContent = b;
              const B = [`<circle cx="271" cy="66" r="26" class="fb rand"/><path class="lt dick" d="M245 66H297M271 40V92M271 40Q250 66 271 92Q292 66 271 40"/>`, `<path class="lb sehrfett" d="M243 58Q271 32 299 58M254 72Q271 57 288 72"/><circle cx="271" cy="86" r="6" class="fb voll"/>`, `<path class="fb rand" d="M238 44H304V82H266L252 96V82H238Z"/>`][i];
              $(s, "#i").innerHTML = `${B}${k ? `<rect x="219" y="112" width="104" height="34" rx="10" class="fa rand"/>${T(271, 134, k, "klein mitte fett aufa")}` : T(271, 128, "Hallo Oma!", "mitte")}`;
              z.innerHTML = t;
            });
            zeile(el, "Erfundene Beispiele.");
          },
        },
      ],
      merk: "Acht Kästchen sind wie acht Münzen: Schwarz zählt, Weiß nicht. Zusammen ergeben sie eine Zahl, und jede Zahl steht für einen Buchstaben. Ein Link ist auch nur so ein Text.",
      frage: { f: "Von acht Kästchen sind nur die mit den Werten 64 und 2 schwarz. Ein A hat die Nummer 65. Welcher Buchstabe ist das?", a: ["Auch ein A", "Ein B", "Ein F"], r: 1, w: "64 und 2 sind zusammen 66. Das ist eins mehr als beim A, also der nächste Buchstabe: B." },
    },
    {
      titel: "Warum geht er auch mit Fleck?",
      schritte: [
        {
          h: "Ein Fleck auf der Rechnung",
          t: ["Auf deiner Rechnung vom Bäcker ist Kaffee. Ein Preis ist nicht mehr zu lesen. Macht nichts, denn unten steht die Summe. Du ziehst die anderen Preise ab, und der fehlende kommt heraus.",
            "Streng genommen war die Summe überflüssig, du hättest sie selbst ausrechnen können. Aber genau dieses Überflüssige rettet dich jetzt. So eine zusätzliche Angabe nennen wir <b>Reserve</b>."],
          g(el) {
            const P = [["Semmeln", 2], ["Milch", 3], ["Käse", 4]];
            const s = bild(el, 340, 196, "Rechnung mit drei Preisen und einer Summe, ein Preis ist verdeckt", bon(`${P.map(([n, p], i) => `<g class="p"><rect x="74" y="${16 + i * 36}" width="192" height="36" fill="none" pointer-events="all"/>${T(88, 40 + i * 36, n)}${T(250, 40 + i * 36, `${p} €`, "ende fett")}<g class="f"></g></g>`).join("")}<path class="lt dick" d="M84 128H256"/>${T(88, 154, "Summe", "fett")}${T(250, 154, "9 €", "ende fett")}`, 178));
            const z = zeile(el);
            const nimm = (i) => {
              $$(s, ".p").forEach((g, j) => { $(g, ".f").innerHTML = i === j ? fleck(238, 35 + j * 36, 21) : ""; setze(g, { "aria-label": `${P[j][0]}, Preis ${i === j ? "verdeckt" : `${P[j][1]} Euro`}` }); });
              const r = P.filter((_, j) => j !== i).map((p) => p[1]);
              z.innerHTML = `${P[i][0]}: 9 − ${r.join(" − ")} = <b>${P[i][1]} Euro</b>. Tipp auf einen anderen Preis.`;
            };
            tippbar(s, ".p", nimm); nimm(1);
          },
        },
        {
          h: "Zwei Flecken brauchen zwei Summen",
          t: ["Sind zwei Preise verdeckt, reicht eine Summe nicht mehr. Du weißt nur, was beide zusammen kosten: 5 Euro. Das könnten 1 und 4 sein oder 2 und 3.",
            "Steht unten aber noch eine zweite Summe, anders gerechnet, dann passt nur eine Lösung zu beiden. In Summe B zählt hier die Milch doppelt und der Käse dreifach. Mehr Summen heilen also mehr Flecken."],
          g(el) {
            const s = bild(el, 340, 226, "Rechnung mit zwei verdeckten Preisen und zwei Summen", bon(`${["Semmeln", "Milch", "Käse"].map((n, i) => T(88, 34 + i * 34, n)).join("")}${fleck(238, 30, 16)}${fleck(238, 64, 16)}<text id="a" x="238" y="35" class="mitte fett" style="fill:#fff"></text><text id="b" x="238" y="69" class="mitte fett" style="fill:#fff"></text>${T(250, 102, "4 €", "ende fett")}<path class="lt dick" d="M84 118H256"/>${T(88, 146, "Summe A", "fett")}${T(250, 146, "9", "ende fett")}${T(88, 180, "Summe B", "fett")}${T(250, 180, "20", "ende fett")}`, 208) + `<g id="o"></g>`);
            const z = zeile(el), ok = (y, g) => (g ? `<path class="lb fett" d="M284 ${y - 5}L292 ${y + 4}L308 ${y - 14}"/>` : `<path class="la fett" d="M286 ${y - 14}L304 ${y + 4}M304 ${y - 14}L286 ${y + 4}"/>`);
            regler(el, { name: "Semmeln, geraten", min: 0, max: 5, wert: 4, text: (w) => `${w} €` }, (w) => {
              const m = 5 - w, B = w + 2 * m + 12; $(s, "#a").textContent = `${w}?`; $(s, "#b").textContent = `${m}?`;
              $(s, "#o").innerHTML = ok(146, true) + ok(180, B === 20);
              z.innerHTML = B === 20 ? `${w} + 2 × ${m} + 3 × 4 = 20. Beide Summen passen: <b>gefunden</b>.` : `Summe A passt. Aber ${w} + 2 × ${m} + 3 × 4 = <b>${B}</b>, nicht 20.`;
            });
            zeile(el, "Die Milch stellt sich so ein, dass Summe A immer stimmt.");
          },
        },
        {
          h: "Ein großer Teil vom Code ist Reserve",
          t: ["Im QR-Code ist es wie auf der Rechnung. Statt Preisen gibt es Päckchen aus je acht Kästchen, jedes ist eine Zahl. Ein Teil davon ist der Text. Der Rest sind zusätzliche Summen, nur schlauer gerechnet.",
            "Wer den Code erstellt, wählt zwischen vier Stufen. In der kleinsten dürfen rund 7 Prozent kaputt sein, in der größten rund 30. Dafür bleibt weniger Platz für den Text."],
          g(el) {
            const m = 8.4;
            const s = bild(el, 340, 200, "QR-Code, in dem Text und Reserve verschieden eingefärbt sind", `<rect x="2" y="2" width="${24 * m}" height="${24 * m}" class="aufnacht rand"/><g id="f" opacity=".5" shape-rendering="crispEdges"></g><path id="q" class="fnacht" shape-rendering="crispEdges" transform="translate(${2 + 1.5 * m} ${2 + 1.5 * m}) scale(${m})"/><rect x="220" y="22" width="22" height="22" class="aufnacht"/><rect x="220" y="22" width="22" height="22" class="fc rand" fill-opacity=".5"/>${T(250, 38, "Text", "fett")}<text id="t" x="250" y="58" class="klein"></text><rect x="220" y="92" width="22" height="22" class="aufnacht"/><rect x="220" y="92" width="22" height="22" class="fb rand" fill-opacity=".5"/>${T(250, 108, "Reserve", "fett")}<text id="r" x="250" y="128" class="klein"></text>`);
            const z = zeile(el);
            wahl(el, ["7 %", "15 %", "25 %", "30 %"], (i) => {
              const [b, n, k, platz] = STUFEN[i];
              $(s, "#f").innerHTML = WEG.map(([r, c], j) => `<rect x="${(2 + (1.5 + c) * m).toFixed(1)}" y="${(2 + (1.5 + r) * m).toFixed(1)}" width="${m + 0.1}" height="${m + 0.1}" class="${j >> 3 < n ? "fc" : "fb"}"/>`).join("");
              setze($(s, "#q"), { d: muster(b) }); $(s, "#t").textContent = `${n} Päckchen`; $(s, "#r").textContent = `${26 - n} Päckchen`;
              z.innerHTML = `Platz für <b>${platz} Zeichen</b>. Kaputt sein dürfen <b>${k} von 26</b> Päckchen.`;
            }, 3);
            zeile(el, "Immer derselbe Text, die kleinste Codegröße. Das Handy weiß meist nicht, welche Päckchen falsch sind. Darum braucht es je Fehler mindestens zwei Päckchen Reserve.");
          },
        },
        {
          h: "Irgendwann ist der Fleck zu groß",
          t: ["Auf der Rechnung brauchst du für mehr Flecken mehr Summen. Beim Code ist das gleich. Solange genug Reserve da ist, rechnet das Handy alles Falsche zurück. Ist ein Päckchen zu viel kaputt, geht gar nichts mehr.",
            "Es kommt auch darauf an, wo der Fleck sitzt. Verdeckt er ein großes Eckquadrat, findet das Handy den Code meist erst gar nicht. Dann hilft die beste Reserve nichts."],
          g(el) {
            const m = 8, ORT = [[10.5, 10.5], [3.5, 3.5]], nr = new Map(WEG.map(([r, c], i) => [r * N + c, i >> 3]));
            const s = bild(el, 340, 204, "QR-Code mit einem Kaffeefleck, daneben die Zahl der kaputten Päckchen", `${code(2, 2, m, 2)}<g id="f"></g><g class="duenn">${Array.from({ length: 9 }, (_, i) => `<rect x="244" y="${166 - i * 16}" width="56" height="13" class="k rand"/>`).join("")}</g><path class="lt dick" d="M232 51H312"/>${T(272, 198, "kaputte Päckchen", "klein mitte")}${T(272, 20, "Grenze: 8", "klein mitte fett")}`);
            const z = zeile(el);
            let ort = 0, d = 5;
            const mal = () => {
              const [cy, cx] = ORT[ort], weg = new Set();
              for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const p = r * N + c; if (HALLO[p] === "0" && nr.has(p) && (r + 0.5 - cy) ** 2 + (c + 0.5 - cx) ** 2 < (d * 0.47) ** 2) weg.add(nr.get(p)); }
              const n = weg.size; $(s, "#f").innerHTML = d ? fleck(2 + (2 + cx) * m, 2 + (2 + cy) * m, (d / 2) * m) : "";
              $$(s, ".k").forEach((k, i) => setze(k, { class: `k rand ${i < n ? "fa" : "fgp"}` }));
              z.innerHTML = d === 0 ? "<b>Lesbar.</b> Mach einen Fleck drauf." : ort ? (d < 5 ? "<b>Noch lesbar:</b> Das Quadrat ist noch zu erkennen." : "<b>Meist nicht lesbar:</b> Das Eckquadrat ist zu stark verdeckt, das Handy findet den Code kaum.") : n > 8 ? `<b>Nicht lesbar:</b> ${n > 9 ? "Mehr als 8" : "9"} Päckchen sind kaputt, die Reserve reicht nicht.` : `<b>Lesbar:</b> ${n} ${n === 1 ? "Päckchen ist" : "Päckchen sind"} kaputt, die Reserve rechnet sie zurück.`;
            };
            wahl(el, ["In der Mitte", "Im Eck"], (i) => { ort = i; mal(); });
            regler(el, { name: "Fleck", min: 0, max: 13, wert: 5, text: (w) => (w === 0 ? "keiner" : w < 5 ? "klein" : w < 9 ? "mittel" : "groß") }, (w) => { d = w; mal(); });
            zeile(el, "Echter Code mit der größten Reserve. Lesbar oder nicht haben wir mit einem Leseprogramm geprüft. Dein Handy kann früher aufgeben.");
          },
        },
        {
          h: "Vor einem falschen Code schützt das nicht",
          t: ["Die Reserve repariert Schmutz. Sie merkt aber nicht, wenn jemand einen ganz anderen Code darüberklebt. Der ist ja heil. Betrüger machen das manchmal, etwa auf Parkautomaten, und führen dich auf eine nachgemachte Seite.",
            "Am Muster erkennst du das nicht, für uns schauen alle Codes ähnlich aus. Was du lesen kannst, ist die Adresse, die das Handy vor dem Öffnen anzeigt. Schau sie dir genau an."],
          g(el) {
            const s = bild(el, 340, 206, "Parkautomat mit QR-Code, daneben zeigt das Handy die Adresse", `<path class="lt sehrfett" d="M76 176V204"/><rect x="4" y="4" width="144" height="174" rx="12" class="fb rand"/><rect x="44" y="14" width="64" height="18" rx="3" class="fp rand"/>${T(76, 28, "P", "mitte fett")}<g id="c"></g>${pfeil(154, 100, 178, 100, "lt fett", 10)}${handy(186, 10, 150, 186)}<circle cx="261" cy="62" r="20" class="fd rand"/><path class="lt dick" d="M241 62H281M261 42V82M261 42Q245 62 261 82Q277 62 261 42"/><text id="a" x="261" y="112" class="klein mitte fett"></text><rect x="208" y="134" width="106" height="32" rx="10" class="fa rand"/>${T(261, 155, "öffnen?", "mitte fett aufa")}`);
            const z = zeile(el);
            wahl(el, ["Echter Code", "Aufkleber"], (i) => {
              $(s, "#c").innerHTML = i ? `<g transform="rotate(4 76 106)">${code(20, 50, 4.5, 2, ADRESSEN[1][1])}</g>` : code(20, 50, 4.5, 2, ADRESSEN[0][1]); $(s, "#a").textContent = ADRESSEN[i][0];
              z.innerHTML = i ? "Überklebt. In der Adresse steht jetzt <b>parkan</b> statt parken. Also nicht öffnen." : "Das ist die richtige Adresse: <b>parken</b>. Und jetzt der Aufkleber.";
            });
            zeile(el, "Beide Codes sind echt, die Adressen sind erfunden.");
          },
        },
      ],
      paare: [["Großes Quadrat", "zeigt, wo der Code ist und wie er liegt"], ["Ein Kästchen", "schwarz ist 1, weiß ist 0"], ["Acht Kästchen", "ergeben eine Zahl, oft für einen Buchstaben"], ["Reserve", "damit rechnet das Handy Kaputtes zurück"]],
      merk: "Ein Teil vom Code ist Reserve, wie eine Summe auf der Rechnung. Damit rechnet das Handy Verdecktes zurück, aber nur bis zu einer Grenze. Vor falschen Codes schützt das nicht.",
      frage: { f: "Ein Café druckt sein Logo mitten auf den QR-Code. Er geht trotzdem. Warum?", a: ["In der Mitte eines Codes stehen nie Daten", "Das Handy schaut durch das Logo hindurch", "Die Reserve ersetzt, was das Logo verdeckt"], r: 2, w: "Für das Handy ist das Logo ein Fleck. Ist er klein genug, reicht die Reserve. Darum nimmt man für Codes mit Logo eine hohe Stufe." },
    },
  ],
  quellen: [
    ["ISO/IEC 18004: QR Code, Aufbau und Fehlerkorrektur (PDF)", "https://law.resource.org/pub/us/cfr/ibr/inc/iec/iec.18004.2006.pdf"],
    ["Keyence: What is a QR code?", "https://www.keyence.com/ss/products/auto_id/codereader/basic_2d/qr.jsp"],
    ["WKO: Wenn QR-Codes zur Betrugsfalle werden", "https://www.wko.at/it-sicherheit/wenn-qr-codes-zur-betrugsfalle-werden"],
    ["Gezeigte Codes und Flecken: selbst erzeugt und mit einem Leseprogramm geprüft", ""],
  ],
};
