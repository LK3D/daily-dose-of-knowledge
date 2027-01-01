// Was sich die App merkt (nur auf diesem Gerät) und welches Thema an welchem Tag dran ist.
import { THEMEN, KATEGORIEN } from "./themen/liste.js";

const LEER = { kat: Object.keys(KATEGORIEN), aktuell: true, design: "blister", gelesen: {}, tage: {}, teile: {}, intro: 0 };
const EINFUEHRUNG = 2; // höher zählen, wenn alle die Einführung noch einmal sehen sollen
export const stand = { ...LEER };
try { Object.assign(stand, JSON.parse(localStorage.getItem("daily-dose") || "{}")); } catch { /* privates Fenster: geht auch ohne */ }
export const sichern = () => { try { localStorage.setItem("daily-dose", JSON.stringify(stand)); } catch { /* dann eben nur für diese Sitzung */ } };
export const neu = () => stand.intro !== EINFUEHRUNG;
export const eingefuehrt = () => { stand.intro = EINFUEHRUNG; sichern(); };
export const zuruecksetzen = () => { stand.gelesen = {}; stand.tage = {}; stand.teile = {}; sichern(); };

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const probe = new URLSearchParams(location.search).get("tag"); // zum Testen: ?tag=2027-01-05
export const heute = () => (/^\d{4}-\d\d-\d\d$/.test(probe || "") ? probe : iso(new Date()));
export const datum = (t) => new Date(`${t}T12:00:00`);
const plus = (t, n) => { const d = datum(t); d.setDate(d.getDate() + n); return iso(d); };
export const thema = (id) => THEMEN.find((t) => t.id === id);
export const erlaubt = (t) => stand.kat.includes(t.kat) && (!t.aktuell || stand.aktuell);
export const gelesene = () => Object.entries(stand.gelesen).filter(([id]) => thema(id)).sort((a, b) => a[1].localeCompare(b[1])).map(([id]) => thema(id));

// Jeder Tag bekommt ein Thema, das noch nicht dran war. Die Zuteilung bleibt den ganzen Tag gleich.
function vonHeute() {
  const h = heute(), fix = thema(stand.tage[h]);
  if (fix && (erlaubt(fix) || stand.gelesen[fix.id])) return fix;
  const topf = THEMEN.filter(erlaubt);
  if (!topf.length) return null;
  // Wann war was zuletzt dran? Sind alle durch, kommt das wieder, was am längsten her ist.
  const zuletzt = { ...stand.gelesen };
  for (const [t, id] of Object.entries(stand.tage)) if (t < h && !(zuletzt[id] > t)) zuletzt[id] = t;
  const t = topf.find((x) => !zuletzt[x.id]) || [...topf].sort((a, b) => zuletzt[a.id].localeCompare(zuletzt[b.id]))[0];
  stand.tage[h] = t.id;
  sichern();
  return t;
}
// Alle Themen der gewählten Bereiche mit Tag: zuerst die vergangenen, dann heute, dann die nächsten.
export function plan() {
  const h = heute(), jetzt = vonHeute();
  if (!jetzt) return [];
  const da = new Set([jetzt.id]), liste = [];
  Object.entries(stand.tage).filter(([t, id]) => t < h && thema(id)).sort().reverse().forEach(([t, id]) => { if (!da.has(id)) { da.add(id); liste.unshift({ t: thema(id), tag: t }); } });
  liste.push({ t: jetzt, tag: h, heute: true });
  // Schon Gelesenes nicht noch einmal als kommenden Tag einplanen.
  THEMEN.filter((t) => erlaubt(t) && !da.has(t.id) && !stand.gelesen[t.id]).forEach((t, i) => liste.push({ t, tag: plus(h, i + 1), spaeter: true }));
  return liste.map((x) => ({ ...x, gelesen: !!stand.gelesen[x.t.id] }));
}
