// Baut themen/liste.js aus allen Themen-Dateien. Aufruf: node tools/liste.mjs
// Nur prüfen, nichts schreiben: node tools/liste.mjs --nur id1,id2
// Die Reihenfolge der Tage steht in themen/reihenfolge.txt. Neue Themen, die dort fehlen, kommen hinten dran.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const ort = new URL("../themen/", import.meta.url);
const KATEGORIEN = { technik: "Technik", natur: "Natur & Biologie", koerper: "Körper", gemacht: "Wie’s gemacht wird", politik: "Politik", geld: "Geld & Wirtschaft", geschichte: "Geschichte", weltall: "Weltall & Erde" };
const folge = readFileSync(new URL("reihenfolge.txt", ort), "utf8").split("\n").map((z) => z.trim()).filter(Boolean);
const da = readdirSync(ort).filter((f) => f.endsWith(".js") && !["liste.js", "ideen.js"].includes(f)).map((f) => f.slice(0, -3));
const nur = process.argv[2] === "--nur" ? process.argv[3].split(",") : null;
const ids = nur ?? [...folge.filter((i) => da.includes(i)), ...da.filter((i) => !folge.includes(i)).sort()];
const karten = [], fehler = [];
for (const id of ids) {
  const { karte: k, default: m } = await import(new URL(`${id}.js`, ort));
  const muss = (ok, text) => { if (!ok) fehler.push(`${id}: ${text}`); };
  muss(!k || k.kurz.length <= 14, "kurz ist länger als 14 Zeichen");
  muss(k && k.id === id, "karte fehlt oder id passt nicht"); if (!k) continue;
  muss(KATEGORIEN[k.kat], `unbekannter Bereich ${k.kat}`);
  muss(m.quellen?.length, "Quellen fehlen");
  muss(m.schaetz && m.schaetz.r >= m.schaetz.min && m.schaetz.r <= m.schaetz.max, "schaetz fehlt oder liegt außerhalb");
  // Entweder ein Teil oder drei Teile zu je höchstens fünf Minuten.
  const teile = m.teile || [m], zeiten = [];
  muss(teile.length === 1 || teile.length === 3, "braucht einen oder drei Teile");
  muss(teile.some((x) => x.paare), "paare fehlen");
  teile.forEach((x, i) => {
    const wo = m.teile ? `Teil ${i + 1}` : "Thema", worte = [i ? "" : m.einstieg, ...x.schritte.flatMap((q) => [q.h, ...q.t]), x.merk, x.frage.f, ...x.frage.a].join(" ").replace(/<[^>]+>/g, "").split(/\s+/).filter(Boolean).length;
    const min = worte / 200 + 0.3 * x.schritte.length + 0.4 + (i ? 0 : 0.3) + (x.paare ? 0.5 : 0); // Lesen, Grafiken, Frage, Schätzen, Zuordnen
    muss(x.schritte.length >= 4 && x.schritte.length <= 6 && x.schritte.every((q) => q.h && q.t.length && typeof q.g === "function"), `${wo}: vier bis sechs Schritte mit h, t und g`);
    muss(!m.teile || x.titel, `${wo}: titel fehlt`);
    muss(x.merk && x.frage?.a.length === 3 && x.frage.r in x.frage.a, `${wo}: merk und Frage mit drei Antworten`);
    muss(!x.paare || (x.paare.length === 4 && x.paare.every(([a, b]) => a.length <= 22 && b.length <= 48)), `${wo}: vier Paare, links max. 22, rechts max. 48 Zeichen`);
    muss(min <= 5, `${wo}: zu lang (${min.toFixed(1)} Minuten, ${worte} Wörter)`);
    zeiten.push(Math.round(min * 10) / 10);
  });
  karten.push({ ...k, teaser: m.einstieg, zeiten, ...(m.stand ? { stand: m.stand } : {}) });
}
if (!nur) writeFileSync(new URL("liste.js", ort), `// Automatisch gebaut von tools/liste.mjs, bitte nicht von Hand ändern.\nexport const KATEGORIEN = ${JSON.stringify(KATEGORIEN)};\nexport const THEMEN = [\n${karten.map((k) => `  ${JSON.stringify(k)},`).join("\n")}\n];\n`);
if (nur) console.log(karten.map((k) => `${k.id}: ${k.zeiten.join(", ")} Minuten`).join(", "));
else console.log(`${karten.length} Themen, ${karten.filter((k) => k.zeiten.length === 3).length} davon in drei Teilen:`, Object.keys(KATEGORIEN).map((k) => `${k} ${karten.filter((x) => x.kat === k).length}`).join(", "));
if (fehler.length) { console.log(fehler.join("\n")); process.exitCode = 1; }
else if (nur) console.log("Aufbau in Ordnung");
