// Die fünf Designs. Jedes baut seine eigene Startseite, das Aussehen steht in designs.css.
// art: "rolle" = alles untereinander, "blatt" = eine Seite nach der anderen.
import { KATEGORIEN } from "./themen/liste.js";
import { glas } from "./spiele.js";

export const DESIGNS = {
  blister: { name: "Blister", art: "rolle", leiste: "#D9E1EA" },
  bauplan: { name: "Bauplan", art: "blatt", leiste: "#0E3F78" },
  teletext: { name: "Teletext", art: "blatt", leiste: "#000000" },
  plakat: { name: "Plakat", art: "blatt", leiste: "#101024" },
  schulheft: { name: "Schulheft", art: "rolle", leiste: "#F8FAFD" },
};

const lang = (d) => d.toLocaleDateString("de-AT", { weekday: "long", day: "numeric", month: "long" });
const kurz = (d) => d.toLocaleDateString("de-AT", { day: "numeric", month: "numeric" });
const wtag = (d) => d.toLocaleDateString("de-AT", { weekday: "short" }).replace(".", "");
const bild = (t, k = "") => `<svg class="bild ${k}" viewBox="0 0 200 200" aria-hidden="true">${t.deckel}</svg>`;
const ziel = (t) => `href="#/thema/${t.id}"`;
const PFEIL = (d) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const lage = (x) => (x.heute ? "heute" : x.gelesen ? "gelesen" : x.spaeter ? "kommt" : "verpasst");

// Die drei Dosen: ohne "jetzt" als große Startknöpfe, mit "jetzt" als kleine Umschalter im Thema.
const DOSEN = [[5, "ein Teil", 30], [10, "zwei Teile", 46], [15, "alle drei Teile", 62]];
export const zeitwahl = (t, jetzt) => `<div class="zeiten${jetzt ? " eng" : ""}">${DOSEN.map(([m, n, b]) => `<a href="#/thema/${t.id}/${m}"${jetzt === m ? ' aria-current="true"' : ""}><svg viewBox="0 0 64 24" aria-hidden="true"><path class="h" d="M32 3H${43 - b / 2}a9 9 0 0 0 0 18H32Z"/><rect x="${32 - b / 2 + 1}" y="3" width="${b - 2}" height="18" rx="9"/></svg><b>${m} Minuten</b><small>${n}</small></a>`).join("")}</div>`;
const start = (t, text) => (t.zeiten.length === 3 ? `<p class="zeitfrage">Wie viel Zeit hast du heute?</p>${zeitwahl(t)}` : `<a class="knopf" href="#/thema/${t.id}">${text}</a>`);
// Listen zeigen nur die Tage rund um heute, alles andere steht unter „Themen“.
const fenster = (plan, n = 10) => { const h = plan.findIndex((x) => x.heute), ab = Math.max(0, Math.min(h - 2, plan.length - n)); return plan.slice(ab, ab + n); };

/* Startseite der Packung: oben das Thema von heute, darunter die Kapseln zum Hineinschauen, unten das Glas. */
const WANN = (x, datum) => (x.heute ? "Heute" : x.gelesen ? "Schon gelesen" : x.spaeter ? `Kommt am ${datum(x.tag).toLocaleDateString("de-AT", { weekday: "long", day: "numeric", month: "long" })}` : `Vom ${lang(datum(x.tag))}, noch offen`);
export function napf(x, datum, dran) {
  return `<button type="button" class="napf ${lage(x)} ${x.gelesen ? "leer" : ""}" data-id="${x.t.id}" data-kat="${x.t.kat}" aria-pressed="${!!dran}" aria-label="${WANN(x, datum)}: ${x.t.titel}"><i></i><span>${x.heute ? "heute" : wtag(datum(x.tag))}</span></button>`;
}
export function blick(x, datum) {
  if (!x) return `<p class="leerblick">Drück auf eine Kapsel, dann siehst du, was drin ist.</p>`;
  return `<a class="inhalt" ${ziel(x.t)} data-kat="${x.t.kat}">${bild(x.t)}<span><small>${WANN(x, datum)}</small><b>${x.t.titel}</b><em>${x.gelesen ? "Noch einmal öffnen" : "Öffnen"}</em></span></a>`;
}
function blister({ plan, jetzt, datum, gelesen, morgen }) {
  return `<main>
    <header class="kopf"><h1>Daily Dose of Knowledge</h1><p>${datum(jetzt.tag).toLocaleDateString("de-AT", { weekday: "short", day: "numeric", month: "long" })}</p></header>
    <div class="heutige" data-kat="${jetzt.t.kat}"><a ${ziel(jetzt.t)}><p class="was">${jetzt.gelesen ? "Heute schon gelesen" : "Dein Thema für heute"}</p>${bild(jetzt.t)}<h2>${jetzt.t.titel}</h2><p class="teaser">${jetzt.t.teaser}</p></a>${start(jetzt.t, "Jetzt lesen")}</div>
    ${jetzt.gelesen && morgen ? `<a class="morgen" ${ziel(morgen.t)}>${bild(morgen.t)}<span><small>Morgen kommt</small><b>${morgen.t.titel}</b><em>Schon jetzt lesen</em></span></a>` : ""}
    <section class="packung"><h2>Deine Packung</h2><p>Jede Kapsel ist ein Tag mit einem Thema.</p><div class="folie"></div><div class="blick" aria-live="polite"></div>
      <div class="packungen"><button type="button" class="pfeil" data-w="-1" aria-label="Vorige Packung">${PFEIL("M15 4l-8 8 8 8")}</button><span></span><button type="button" class="pfeil" data-w="1" aria-label="Nächste Packung">${PFEIL("M9 4l8 8-8 8")}</button></div></section>
    <section class="sammlung">${glas(gelesen)}<div><h2>Dein Glas</h2><p>${gelesen.length ? `${gelesen.length} ${gelesen.length === 1 ? "Kapsel liegt" : "Kapseln liegen"} schon drin. Jedes gelesene Thema kommt dazu.` : "Noch leer. Jedes Thema, das du fertig liest, landet hier als Kapsel."}</p></div></section></main>`;
}

function bauplan({ plan, jetzt, datum }) {
  const nr = plan.indexOf(jetzt) + 1;
  return `<main class="rahmen">
    <h1>Daily Dose of Knowledge</h1>
    <a class="ansicht" ${ziel(jetzt.t)}>${bild(jetzt.t)}
      <svg class="masse" viewBox="0 0 300 250" aria-hidden="true"><path d="M50 232H250M50 224V240M250 224V240M276 20V215M268 20H284M268 215H284"/><path class="m" d="M50 232l9 -4v8ZM250 232l-9 -4v8ZM276 20l-4 9h8ZM276 215l-4 -9h8Z"/><text x="150" y="226">${jetzt.t.zeiten.length === 3 ? "5 bis 15" : "5"} Min.</text><text transform="translate(270 118) rotate(-90)">1 pro Tag</text></svg></a>
    <div class="schriftfeld"><span class="breit"><small>Benennung</small><b>${jetzt.t.titel}</b></span><span><small>Gebiet</small>${KATEGORIEN[jetzt.t.kat]}</span><span><small>Datum</small>${kurz(datum(jetzt.tag))}${datum(jetzt.tag).getFullYear()}</span><span><small>Blatt</small>${nr} von ${plan.length}</span><span class="breit">${start(jetzt.t, "Zeichnung öffnen")}</span></div>
    <table><caption>Stückliste der nächsten Tage</caption><thead><tr><th>Pos.</th><th>Benennung</th><th>Tag</th></tr></thead><tbody>${fenster(plan).map((x) => `<tr class="${lage(x)} ${x.gelesen ? "fertig" : ""}"><td>${plan.indexOf(x) + 1}</td><td><a ${ziel(x.t)}>${x.t.kurz}</a></td><td>${x.gelesen ? "erledigt" : x.heute ? "heute" : kurz(datum(x.tag))}</td></tr>`).join("")}</tbody></table></main>`;
}

const PIXEL = { D: "11110 10001 10001 10001 10001 10001 11110", A: "01110 10001 10001 11111 10001 10001 10001", I: "111 010 010 010 010 010 111", L: "10000 10000 10000 10000 10000 10000 11111", Y: "10001 10001 01010 00100 00100 00100 00100", O: "01110 10001 10001 10001 10001 10001 01110", S: "01111 10000 10000 01110 00001 00001 11110", E: "11111 10000 10000 11110 10000 10000 11111" };
function pixelwort(w, farbe, y) {
  let x = 0, aus = "";
  for (const b of w) { const z = PIXEL[b].split(" "); z.forEach((r, j) => [...r].forEach((p, i) => { if (p === "1") aus += `<rect x="${x + i}" y="${y + j * 1.25}" width=".93" height="1.17" fill="${farbe}"/>`; })); x += z[0].length + 1; }
  return aus;
}
function teletext({ plan, jetzt, datum }) {
  return `<main>
    <header class="ttkopf"><span>100</span><span>DAILYDOSE</span><span>${wtag(datum(jetzt.tag))} ${kurz(datum(jetzt.tag))}</span><span class="uhr">${new Date().toLocaleTimeString("de-AT", { hour: "2-digit", minute: "2-digit" })}</span></header>
    <h1 aria-label="Daily Dose of Knowledge"><svg viewBox="-1 -1 48 20" shape-rendering="crispEdges" aria-hidden="true">${pixelwort("DAILY", "#ff0", 0)}<g transform="translate(23 0)">${pixelwort("DOSE", "#0ff", 9.6)}</g></svg><span>of Knowledge</span></h1>
    <a class="tthaupt" ${ziel(jetzt.t)}>${bild(jetzt.t)}<span><small>Heute auf Seite ${101 + plan.indexOf(jetzt)}</small><b>${jetzt.t.titel}</b></span></a>${start(jetzt.t, "Aufrufen")}
    <ul>${fenster(plan).map((x) => `<li><a class="${lage(x)} ${x.gelesen ? "fertig" : ""}" ${ziel(x.t)}><span>${101 + plan.indexOf(x)}</span><span class="p">${x.t.kurz}</span><span>${x.gelesen ? "gelesen" : x.heute ? "heute" : `${wtag(datum(x.tag))} ${kurz(datum(x.tag))}`}</span></a></li>`).join("")}</ul></main>`;
}

// Titel in Zeilen teilen, die danach auf die volle Breite gezogen werden.
export function zeilen(titel, max = 11) {
  const aus = [];
  for (const w of titel.split(" ")) { const l = aus[aus.length - 1]; if (l && `${l} ${w}`.length <= max) aus[aus.length - 1] = `${l} ${w}`; else aus.push(w); }
  return aus;
}
export function einpassen(app) {
  for (const h of app.querySelectorAll("[data-passt], .titelblatt h1")) {
    const breite = h.clientWidth;
    if (!breite) continue;
    if (!h.querySelector(".z")) { const t = h.textContent; h.setAttribute("aria-label", t); h.innerHTML = zeilen(t).map((z) => `<span class="z" aria-hidden="true">${z}</span>`).join(""); }
    for (const z of h.querySelectorAll(".z")) {
      const mass = (px, w) => { z.style.fontSize = `${px}px`; z.style.fontVariationSettings = `"wdth" ${w}`; return z.scrollWidth && z.getBoundingClientRect().width; };
      const grund = Math.min(72, breite / 5), bei = mass(grund, 100), weit = Math.max(52, Math.min(148, 100 * (breite / bei)));
      const jetzt = mass(grund, weit);
      mass(Math.min(grund * 1.35, grund * (breite / jetzt) * 0.985), weit);
    }
  }
}
function plakat({ plan, datum }) {
  return `<main><h1 class="oben">Daily Dose of Knowledge</h1><div class="reihe">${fenster(plan).map((x) => `<a class="plakat ${lage(x)}" data-kat="${x.t.kat}" ${ziel(x.t)}><span class="tag">${x.heute ? "Heute" : lang(datum(x.tag))}</span>${bild(x.t)}<h2 data-passt>${x.t.titel}</h2><span class="fuss"><span>${KATEGORIEN[x.t.kat]}<br>${x.t.zeiten.length === 3 ? "5, 10 oder 15 Minuten" : "5 Minuten"}</span><b>${x.gelesen ? "Noch einmal" : "Ansehen"}</b></span></a>`).join("")}</div></main>`;
}

function schulheft({ plan, jetzt, datum }) {
  return `<main><div class="etikett"><h1>Daily Dose of Knowledge</h1><p>Jeden Tag eine Seite</p></div>
    <article><p class="tagesdatum">${lang(datum(jetzt.tag))}</p>
      <div class="eintrag"><a ${ziel(jetzt.t)}><h2>${jetzt.t.titel}</h2>${bild(jetzt.t)}<p>${KATEGORIEN[jetzt.t.kat]}</p></a>${start(jetzt.t, "Seite aufschlagen")}</div>
      <h3>Inhalt</h3><ol>${fenster(plan).map((x) => `<li class="${lage(x)}"><a ${ziel(x.t)}><span>${x.t.kurz}</span><em>${x.gelesen ? '<svg viewBox="0 0 30 24" width="30" height="24" aria-label="gelesen"><path d="M3 13Q8 15 11 21Q16 8 28 2"/></svg>' : x.heute ? "heute" : kurz(datum(x.tag))}</em></a></li>`).join("")}</ol></article></main>`;
}

export const startseite = (name, daten) => ({ blister, bauplan, teletext, plakat, schulheft })[name](daten);
