// Die fünf Designs. Jedes baut seine eigene Startseite, das Aussehen steht in designs.css.
// art: "rolle" = alles untereinander, "blatt" = eine Seite nach der anderen.
import { KATEGORIEN } from "./themen/liste.js";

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
const wege = `<nav class="wege"><a href="#/themen">Alle Themen</a><a href="#/auswahl">Bereiche und Design</a></nav>`;
const ziel = (t) => `href="#/thema/${t.id}"`;
const lage = (x) => (x.heute ? "heute" : x.gelesen ? "gelesen" : x.spaeter ? "kommt" : "verpasst");

function blister({ plan, jetzt, datum }) {
  const ab = Math.max(0, Math.floor(plan.findIndex((x) => x.heute) / 10) * 10), teil = plan.slice(ab, ab + 10);
  return `<main>
    <div class="packung"><div class="karton"><h1>Daily Dose<br>of Knowledge</h1><p>1-mal täglich, höchstens 5 Minuten</p></div>
      <div class="folie">${teil.map((x) => `<a class="napf ${lage(x)} ${x.gelesen ? "leer" : ""}" ${ziel(x.t)} data-kat="${x.t.kat}" aria-label="${lang(datum(x.tag))}: ${x.t.titel}${x.gelesen ? ", gelesen" : ""}"><i></i><span>${wtag(datum(x.tag))}</span></a>`).join("")}</div></div>
    <a class="heutige" ${ziel(jetzt.t)}><div><p>${lang(datum(jetzt.tag))}</p><h2>${jetzt.t.titel}</h2><p>${KATEGORIEN[jetzt.t.kat]}, ${jetzt.t.min} Minuten</p></div>${bild(jetzt.t)}<span class="knopf">${jetzt.gelesen ? "Noch einmal ansehen" : "Heutige Dosis nehmen"}</span></a>
    ${wege}</main>`;
}

function bauplan({ plan, jetzt, datum }) {
  const nr = plan.indexOf(jetzt) + 1;
  return `<main class="rahmen">
    <h1>Daily Dose of Knowledge</h1>
    <a class="ansicht" ${ziel(jetzt.t)}>${bild(jetzt.t)}
      <svg class="masse" viewBox="0 0 300 250" aria-hidden="true"><path d="M50 232H250M50 224V240M250 224V240M276 20V215M268 20H284M268 215H284"/><path class="m" d="M50 232l9 -4v8ZM250 232l-9 -4v8ZM276 20l-4 9h8ZM276 215l-4 -9h8Z"/><text x="150" y="226">${jetzt.t.min} Min.</text><text transform="translate(270 118) rotate(-90)">1 pro Tag</text></svg></a>
    <a class="schriftfeld" ${ziel(jetzt.t)}><span class="breit"><small>Benennung</small><b>${jetzt.t.titel}</b></span><span><small>Gebiet</small>${KATEGORIEN[jetzt.t.kat]}</span><span><small>Datum</small>${kurz(datum(jetzt.tag))}${datum(jetzt.tag).getFullYear()}</span><span><small>Blatt</small>${nr} von ${plan.length}</span><span class="breit auf">${jetzt.gelesen ? "Zeichnung noch einmal öffnen" : "Zeichnung öffnen"}</span></a>
    <table><caption>Stückliste</caption><thead><tr><th>Pos.</th><th>Benennung</th><th>Tag</th></tr></thead><tbody>${plan.map((x, i) => `<tr class="${lage(x)} ${x.gelesen ? "fertig" : ""}"><td>${i + 1}</td><td><a ${ziel(x.t)}>${x.t.kurz}</a></td><td>${x.gelesen ? "erledigt" : x.heute ? "heute" : kurz(datum(x.tag))}</td></tr>`).join("")}</tbody></table>
    ${wege}</main>`;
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
    <a class="tthaupt" ${ziel(jetzt.t)}>${bild(jetzt.t)}<span><small>Heute auf Seite ${101 + plan.indexOf(jetzt)}</small><b>${jetzt.t.titel}</b><em>${jetzt.gelesen ? "Noch einmal lesen" : "Aufrufen"}</em></span></a>
    <ul>${plan.map((x, i) => `<li><a class="${lage(x)} ${x.gelesen ? "fertig" : ""}" ${ziel(x.t)}><span>${101 + i}</span><span class="p">${x.t.kurz}</span><span>${x.gelesen ? "gelesen" : x.heute ? "heute" : `${wtag(datum(x.tag))} ${kurz(datum(x.tag))}`}</span></a></li>`).join("")}</ul>
    <nav class="tasten"><a href="#/thema/${jetzt.t.id}">Heute</a><a href="#/themen">Themen</a><a href="#/auswahl">Bereiche</a><a href="#/auswahl">Design</a></nav></main>`;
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
  return `<main><div class="reihe">${plan.map((x) => `<a class="plakat ${lage(x)}" data-kat="${x.t.kat}" ${ziel(x.t)}><span class="tag">${x.heute ? "Heute" : lang(datum(x.tag))}</span>${bild(x.t)}<h2 data-passt>${x.t.titel}</h2><span class="fuss"><span>${KATEGORIEN[x.t.kat]}<br>${x.t.min} Minuten</span><b>${x.gelesen ? "Noch einmal" : "Ansehen"}</b></span></a>`).join("")}</div>
    <footer><h1>Daily Dose of Knowledge</h1>${wege}</footer></main>`;
}

function schulheft({ plan, jetzt, datum }) {
  return `<main><div class="etikett"><h1>Daily Dose of Knowledge</h1><p>Jeden Tag eine Seite</p></div>
    <article><p class="tagesdatum">${lang(datum(jetzt.tag))}</p>
      <a class="eintrag" ${ziel(jetzt.t)}><h2>${jetzt.t.titel}</h2>${bild(jetzt.t)}<p>${KATEGORIEN[jetzt.t.kat]}, ${jetzt.t.min} Minuten</p><span class="knopf">${jetzt.gelesen ? "Noch einmal lesen" : "Seite aufschlagen"}</span></a>
      <h3>Inhalt</h3><ol>${plan.map((x) => `<li class="${lage(x)}"><a ${ziel(x.t)}><span>${x.t.kurz}</span><em>${x.gelesen ? '<svg viewBox="0 0 30 24" width="30" height="24" aria-label="gelesen"><path d="M3 13Q8 15 11 21Q16 8 28 2"/></svg>' : x.heute ? "heute" : kurz(datum(x.tag))}</em></a></li>`).join("")}</ol></article>
    ${wege}</main>`;
}

export const startseite = (name, daten) => ({ blister, bauplan, teletext, plakat, schulheft })[name](daten);
