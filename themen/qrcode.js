import { $, $$, bild, zeile, regler, knopf, setze, tippbar, pfeil, T } from "../grafik.js";

export const karte = {
  id: "qrcode", kat: "technik", titel: "Wie steckt ein Link im QR-Code?", kurz: "QR-Code",
  deckel: `<rect x="18" y="18" width="164" height="164" rx="12" class="fp rand"/>${[[34, 34], [118, 34], [34, 118]].map(([x, y]) => `<rect x="${x}" y="${y}" width="48" height="48" class="fl"/><rect x="${x + 8}" y="${y + 8}" width="32" height="32" class="fp"/><rect x="${x + 15}" y="${y + 15}" width="18" height="18" class="fa"/>`).join("")}<path class="fl" d="M92 34h16v16h-16ZM92 66h16v16h-16ZM34 92h16v16h-16ZM66 92h42v16h-42ZM124 92h16v16h-16ZM150 92h16v32h-16ZM92 108h16v28h-16ZM118 124h16v16h-16ZM134 140h32v12h-16v14h-16ZM92 150h26v16h-26Z"/>`,
};

// Echter QR-Code mit dem Text „Daily Dose“: 25 mal 25 Kästchen, höchste Fehlerkorrektur, in allen acht Masken.
const N = 25, MASKEN = [
  "1fd707f821120dd0c976eaeebb740d5d8221a0ff555fc01b0005ddf892033e7f330bbf349e408eb361300bc3d722d9d566b253487fb00f08f7f1457e0b963775f9f0ba305d5d765d608bcc5fcde37",
  "1fcda7f82c420dd66176ebbabb75a75d82f4a0ff555fc00e4004f75be7566b2d99a11661cb142419cb655e96fd88734033e719e2df100a58a7f7ed560ac2237453faba65085d5cf7e09e991fc749d",
  "1fdb77f828d20dd7d576e89ebb74ca5d82bda0ff555fc03c0007518e7e52f966f417cc20ef86ff747df517b24b531ee421ae34541f700ec8eff25d4e09e631753ffcbaac2cdd479a608cd03fc192b",
  "1fcb77f825620dd0b976e89ebb757c5d825020ff555fc02ac0067c3d0e52f96352cca345595cff747d41ccdfa7e5c5a421ae22cf7fc0081887f65d4e088a2774e5f1baac2cdd6a2ca097bd9fc192b",
  "1fc397f82ca20dd21176e87cbb74445d82faa0ff555fc0322001e966294e88a295d0d2100c081cfa4584d0ae0d4f6f072f96da6cfff00ab8aff79d520b063f75b1f4ba6b30dd1beba082e8dfc9713",
  "1fdda7f824c20dd7d576e910bb75ca5d827ca0ff555fc02c4000c1855ddcc186f417cc61eb962419cbe556b64b531eea194db4541f700ad8aff3ed560ae221743ffcba4fa2dd079a609c913fc749d",
  "1fcda7f824a20dd6f176eb10bb74ee5d824c20ff555fc00dc0036510cddcc187d0858451289a2419cb84d0ae6fc157ea194db0c65f5009d89ff7ed5608fa217577f8bacfa2dd0ebee090a1ffc749d",
  "1fd707f82b5a0dd05976eaeebb75445d82b3a0ff555fc01220024fb3b2033e7d7a2f2fa6d7648eb361792f51c56bfd5566b25a6cfff00e28e7f1457e09063f74ddf2bab05d5d2414608f5e1fcde37",
].map((h) => [...h].map((z, i) => parseInt(z, 16).toString(2).padStart(i ? 4 : 1, "0")).join(""));
const muster = (b) => [...b].map((z, p) => (z === "1" ? `M${p % N} ${Math.floor(p / N)}h1v1h-1z` : "")).join("");
// Immer dunkel auf hell, egal welches Design. m = Kästchengröße, r = heller Rand in Kästchen
const code = (x, y, m, r, b = MASKEN[1]) => `<rect x="${x}" y="${y}" width="${(N + 2 * r) * m}" height="${(N + 2 * r) * m}" class="aufnacht rand"/><path class="fnacht qr" shape-rendering="crispEdges" transform="translate(${x + r * m} ${y + r * m}) scale(${m})" d="${muster(b)}"/>`;
const ecken = (x, y, m) => `${[[0, 0], [18, 0], [0, 18]].map(([a, b]) => `<rect x="${x + a * m - 2}" y="${y + b * m - 2}" width="${7 * m + 4}" height="${7 * m + 4}" rx="3" class="la fett"/>`).join("")}<rect x="${x + 18 * m - 2}" y="${y + 18 * m - 2}" width="${7 * m + 4}" height="${7 * m + 4}" rx="3" class="leer dran" style="stroke-dasharray:4 4;stroke-width:2.5"/>`;

// Zu welchem der 44 Datenblöcke gehört ein Kästchen? Die Daten laufen im Zickzack von rechts unten nach links.
const fest = (r, c) => (r < 9 && (c < 9 || c > 16)) || (r > 16 && c < 9) || r === 6 || c === 6 || (r > 15 && r < 21 && c > 15 && c < 21);
const block = (() => {
  const w = []; let n = 0, auf = true;
  for (let c = 24; c > 0; c -= 2) { if (c === 6) c = 5; for (let i = 0; i < N; i++) { const r = auf ? 24 - i : i; for (const j of [c, c - 1]) if (!fest(r, j)) w[r * N + j] = n++ >> 3; } auf = !auf; }
  return w;
})();
const FORMAT = [[...[0, 1, 2, 3, 4, 5, 7, 8].map((i) => [8, i]), ...[7, 5, 4, 3, 2, 1, 0].map((i) => [i, 8])], [...[24, 23, 22, 21, 20, 19, 18].map((i) => [i, 8]), ...[17, 18, 19, 20, 21, 22, 23, 24].map((i) => [8, i])]].map((f) => f.map(([r, c]) => r * N + c));
const TEILE = [[0, 0, 8, 8], [0, 17, 8, 8], [17, 0, 8, 8], ...[0, 4].flatMap((r) => [[r, 8, 4, 5], [r, 13, 4, 4]]), ...[[8, 5], [13, 4]].flatMap(([r, h]) => [0, 5, 10, 15, 20].map((c) => [r, c, h, 5])), ...[17, 21].flatMap((r) => [[r, 8, 4, 5], ...[13, 17, 21].map((c) => [r, c, 4, 4])])];

export default {
  einstieg: "Kurz die Kamera draufhalten, und schon ist die Speisekarte offen. In dem schwarz-weißen Durcheinander steckt ein Text, der sogar Kaffeeflecken verträgt.",
  schaetz: { f: "Wie viele Ziffern passen in den größten QR-Code?", min: 0, max: 10000, schritt: 100, r: 7089, e: "Ziffern", w: "Er hat 177 mal 177 Kästchen. Mit starker Fehlerkorrektur passt aber deutlich weniger hinein." },
  schritte: [
    {
      h: "Drei Quadrate zeigen, wo oben ist",
      t: ["In drei Ecken sitzt ein großes Quadrat, in der vierten fehlt es. Daran erkennt das Handy, dass da ein QR-Code ist und wie er gedreht liegt.",
        "Das Quadrat ist leicht zu finden: Fährt man quer durch die Mitte, sind die dunklen und hellen Streifen immer 1, 1, 3, 1 und 1 Kästchen breit. Das gilt aus jeder Richtung."],
      g(el) {
        const s = bild(el, 340, 184, "Ein gedrehter QR-Code, das Handy stellt ihn gerade", `<g id="d">${code(-58, -58, 4, 2)}${ecken(-50, -50, 4)}</g><path class="lt dick" d="M6 26V6H26M154 6H174V26M174 158V178H154M26 178H6V158"/>${pfeil(182, 92, 212, 92, "lt dick", 9)}<rect x="222" y="6" width="110" height="172" rx="14" class="fl"/><rect x="229" y="18" width="96" height="146" rx="4" class="fp"/>${code(232, 26, 3, 2.5)}${ecken(239.5, 33.5, 3)}<text id="t" x="277" y="142" class="mitte fett"></text>`);
        const z = zeile(el);
        regler(el, { name: "Code drehen", min: 0, max: 360, schritt: 5, wert: 40, text: (w) => `${w}°` }, (w) => {
          setze($(s, "#d"), { transform: `translate(90 92) rotate(${w})` }); $(s, "#t").textContent = w % 360 ? `↺ ${w}°` : "passt";
          z.innerHTML = w % 360 ? "Das Eck <b>ohne Quadrat</b> gehört nach rechts unten. Also zurückdrehen." : "Das Eck <b>ohne Quadrat</b> ist rechts unten. So gehört es.";
        });
      },
    },
    {
      h: "Jedes Kästchen ist ein Bit",
      t: ["Dunkel bedeutet 1, hell bedeutet 0. Acht Kästchen zusammen ergeben eine Zahl, und jede Zahl steht für ein Zeichen. So entsteht Buchstabe für Buchstabe eine Internetadresse.",
        "Der kleinste übliche Code hat 21 mal 21 Kästchen, der größte 177 mal 177. Je länger der Text, desto feiner wird das Muster. Mach aus dem D ein A."],
      g(el) {
        const wert = [1, 2, 4, 8, 16, 32, 64, 128], an = [0, 0, 1, 0, 0, 0, 1, 0];
        const s = bild(el, 340, 192, "Acht Kästchen ergeben einen Buchstaben", `${wert.map((_, i) => `<g class="b"><rect x="${24 + (i % 2) * 58}" y="${8 + Math.floor(i / 2) * 44}" width="58" height="44" class="rand" style="stroke:var(--nacht)"/><text x="${53 + (i % 2) * 58}" y="${35 + Math.floor(i / 2) * 44}" class="mitte"></text></g>`).join("")}${pfeil(154, 96, 194, 96, "lt fett", 12)}<rect x="212" y="26" width="106" height="140" rx="10" class="fd rand"/><text id="u" x="265" y="112" class="riesig mitte"></text><text id="n" x="265" y="150" class="mitte"></text>`);
        const z = zeile(el);
        const mal = () => {
          const n = wert.reduce((a, w, i) => a + w * an[i], 0), ok = n > 32 && n < 127, c = String.fromCharCode(n);
          $$(s, ".b").forEach((g, i) => { setze(g.children[0], { class: `${an[i] ? "fnacht" : "aufnacht"} rand` }); g.children[1].textContent = wert[i]; setze(g.children[1], { class: `mitte ${an[i] ? "aufnacht" : ""}`, style: an[i] ? "" : "fill:var(--nacht)" }); setze(g, { "aria-label": `Kästchen ${wert[i]}, ${an[i] ? "dunkel" : "hell"}` }); });
          $(s, "#u").textContent = ok ? c.replace("<", "‹") : "–"; $(s, "#n").textContent = `Zahl ${n}`;
          const teile = wert.filter((_, i) => an[i]).reverse();
          z.innerHTML = c === "A" ? "64 + 1 = 65, und das ist ein <b>A</b>. Geschafft." : teile.length > 1 ? `${teile.join(" + ")} = <b>${n}</b>${ok ? "" : ", kein druckbares Zeichen"}.` : ok ? `Nur die <b>${n}</b> ist dunkel.` : "Kein druckbares Zeichen.";
        };
        tippbar(s, ".b", (i) => { an[i] ^= 1; mal(); }); mal();
        zeile(el, "Tipp auf die Kästchen. Vereinfacht, die Maske aus dem letzten Schritt fehlt noch.");
      },
    },
    {
      h: "Ein Teil darf fehlen",
      t: ["Kratzer, Kaffee oder ein Logo in der Mitte: Viele Codes lassen sich trotzdem lesen. In ihnen stecken zusätzliche Daten, mit denen das Handy fehlende Stellen ausrechnet.",
        "Es gibt vier Stufen, von etwa 7 bis etwa 30 Prozent. Mehr Reserve braucht mehr Platz, der Code wird also größer. Hier siehst du die höchste Stufe. Kleb ein paar Stellen zu."],
      g(el) {
        const m = 7.2, o = 2 + 3 * m, b = MASKEN[1], zu = TEILE.map(() => false);
        const s = bild(el, 340, 228, "QR-Code zum Zukleben und eine Anzeige für die Reserve", `${code(2, 2, m, 3)}${TEILE.map(([r, c, h, w]) => { const x = o + c * m, y = o + r * m, B = w * m, H = h * m; return `<g class="t"><rect x="${x}" y="${y}" width="${B}" height="${H}" class="aufnacht" opacity="0"/><g class="f" opacity="0"><rect x="${x + 1.5}" y="${y + 1.5}" width="${B - 3}" height="${H - 3}" rx="5" class="la dick"/><path class="la" d="M${x + B * 0.3} ${y + H * 0.3}L${x + B * 0.7} ${y + H * 0.7}M${x + B * 0.7} ${y + H * 0.3}L${x + B * 0.3} ${y + H * 0.7}"/></g></g>`; }).join("")}${T(286, 18, "Reserve", "mitte fett")}<g class="duenn">${Array.from({ length: 14 }, (_, i) => `<rect x="262" y="${30 + i * 12}" width="48" height="10" class="k rand"/>`).join("")}</g><text id="r" x="286" y="218" class="klein mitte"></text>`);
        const z = zeile(el);
        const mal = () => {
          const kaputt = new Set(), falsch = new Set(); let eck = false;
          zu.forEach((x, i) => { if (!x) return; if (i < 3) eck = true; const [r, c, h, w] = TEILE[i]; for (let y = r; y < r + h; y++) for (let k = c; k < c + w; k++) { const p = y * N + k; if (b[p] === "1") { falsch.add(p); if (block[p] < 44) kaputt.add(block[p]); } } });
          const n = kaputt.size, info = FORMAT.every((f) => f.filter((p) => falsch.has(p)).length > 3), rest = Math.max(0, 14 - n);
          $$(s, ".t").forEach((g, i) => { [...g.children].forEach((x) => setze(x, { opacity: zu[i] ? 1 : 0 })); setze(g, { "aria-label": `Stelle ${i + 1}${zu[i] ? ", zugeklebt" : ""}` }); });
          $$(s, ".k").forEach((k, i) => setze(k, { class: `k rand ${i >= 14 - rest ? "fb" : "fgp"}` })); $(s, "#r").textContent = `${rest} von 14`;
          z.innerHTML = eck ? "<b>Nicht lesbar:</b> Ohne Eckquadrat findet das Handy den Code nicht." : n > 14 ? `<b>Nicht lesbar:</b> ${n} von 44 Datenblöcken sind kaputt, 14 wären erlaubt.` : info ? "<b>Nicht lesbar:</b> Neben den Eckquadraten steht, wie der Code zu lesen ist." : n ? `<b>Nach der Norm noch lesbar:</b> ${n} von 44 Datenblöcken sind kaputt.` : "<b>Lesbar:</b> Alles da. Tipp auf eine Stelle im Code.";
        };
        tippbar(s, ".t", (i) => { zu[i] = !zu[i]; mal(); }); mal();
        zeile(el, "Echter Code, vereinfacht gerechnet: Zugeklebtes gilt als hell. In echt kann es früher scheitern.");
        knopf(el, "Alles wieder abziehen", () => { zu.fill(false); mal(); });
      },
    },
    {
      h: "Das Ziel sieht man ihm nicht an",
      t: ["Große einfarbige Flecken verwirren die Kamera. Deshalb probiert das Programm beim Erstellen acht Muster durch, die Masken. Jede dreht andere Kästchen um, und das ausgewogenste Bild gewinnt.",
        "Derselbe Inhalt kann also ganz verschieden ausschauen, und von außen erkennst du nie, wohin ein Code führt. Betrüger überkleben manchmal echte Codes, etwa auf Parkautomaten. Lies die angezeigte Adresse, bevor du sie öffnest."],
      g(el) {
        const s = bild(el, 340, 206, "Derselbe Text in acht verschiedenen Mustern, daneben ein Handy", `${code(4, 4, 6, 4)}${pfeil(208, 103, 226, 103, "lt dick", 8)}<rect x="234" y="8" width="102" height="190" rx="14" class="fl"/><rect x="240" y="20" width="90" height="162" rx="4" class="fp"/><circle cx="285" cy="66" r="20" class="fb rand"/><path class="lt fett" d="M276 66L283 73L295 59"/>${T(285, 114, "Inhalt:", "klein mitte")}${T(285, 136, "Daily Dose", "mitte fett")}`);
        const z = zeile(el); let i = 1;
        const mal = () => { setze($(s, ".qr"), { d: muster(MASKEN[i]) }); z.innerHTML = `Maske <b>${i + 1} von 8</b>: anderes Muster, gleicher Inhalt.`; };
        mal();
        knopf(el, "Andere Maske", () => { i = (i + 1) % 8; mal(); });
        zeile(el, "Der Code ist echt. Mit einem zweiten Handy kannst du ihn scannen.");
      },
    },
  ],
  paare: [["Eckquadrate", "zeigen dem Handy Lage und Drehung"], ["Kästchen", "steht für eine 0 oder eine 1"], ["Fehlerkorrektur", "rechnet verdeckte Stellen wieder aus"], ["Maske", "verhindert große einfarbige Flecken"]],
  merk: "Drei Quadrate zeigen die Lage, jedes Kästchen ist ein Bit, und Zusatzdaten retten beschädigte Stellen. Wohin ein Code führt, siehst du erst nach dem Scannen.",
  frage: { f: "Woran erkennst du, wohin ein QR-Code führt?", a: ["Am Muster rund um die drei Eckquadrate", "An der Zahl der schwarzen Kästchen", "An der Adresse, die das Handy anzeigt"], r: 2, w: "Das Muster selbst verrät nichts, schon wegen der Masken. Erst die Adresse am Bildschirm zeigt das Ziel, und die solltest du lesen, bevor du sie öffnest." },
  quellen: [["Keyence: What is a QR code?", "https://www.keyence.com/ss/products/auto_id/codereader/basic_2d/qr.jsp"], ["php-qrcode: Fachbegriffe zu Masken und Fehlerkorrektur", "https://php-qrcode.readthedocs.io/en/main/Appendix/Terminology.html"], ["Wikipedia: QR code", "https://www.wikiwand.com/simple/articles/QR_code"], ["WKO: Wenn QR-Codes zur Betrugsfalle werden", "https://www.wko.at/it-sicherheit/wenn-qr-codes-zur-betrugsfalle-werden"], ["Lesbarkeit der zugeklebten Stellen: eigene Rechnung", ""]],
};
