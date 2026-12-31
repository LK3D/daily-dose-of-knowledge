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
  muss(m.schritte?.length === 4 && m.schritte.every((s) => s.h && s.t.length && typeof s.g === "function"), "braucht vier Schritte mit h, t und g");
  muss(m.frage?.a.length === 3 && m.frage.r in m.frage.a, "Frage braucht drei Antworten");
  muss(m.quellen?.length, "Quellen fehlen");
  muss(m.schaetz && m.schaetz.r >= m.schaetz.min && m.schaetz.r <= m.schaetz.max, "schaetz fehlt oder liegt außerhalb");
  muss(m.paare?.length === 4 && m.paare.every(([a, b]) => a.length <= 22 && b.length <= 48), "paare: vier Stück, links max. 22, rechts max. 48 Zeichen");
  const worte = [m.einstieg, ...m.schritte.flatMap((s) => [s.h, ...s.t]), m.merk, m.frage.f, ...m.frage.a].join(" ").split(/\s+/).length;
  const min = worte / 200 + 0.3 * m.schritte.length + 1.2; // Lesen, Grafiken, Schätzen, Zuordnen und Quizfrage
  muss(min <= 4.95, `zu lang (${min.toFixed(1)} Minuten)`);
  karten.push({ ...k, teaser: m.einstieg, min: Math.max(3, Math.min(5, Math.round(min))), ...(m.stand ? { stand: m.stand } : {}) });
}
if (!nur) writeFileSync(new URL("liste.js", ort), `// Automatisch gebaut von tools/liste.mjs, bitte nicht von Hand ändern.\nexport const KATEGORIEN = ${JSON.stringify(KATEGORIEN)};\nexport const THEMEN = [\n${karten.map((k) => `  ${JSON.stringify(k)},`).join("\n")}\n];\n`);
if (nur) console.log(karten.map((k) => `${k.id}: ${k.min} Minuten`).join(", "));
else console.log(`${karten.length} Themen:`, Object.keys(KATEGORIEN).map((k) => `${k} ${karten.filter((x) => x.kat === k).length}`).join(", "));
if (fehler.length) { console.log(fehler.join("\n")); process.exitCode = 1; }
else if (nur) console.log("Aufbau in Ordnung");
