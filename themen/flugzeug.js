import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, grenze, pfeil, ruhig, T } from "../grafik.js";

export const karte = {
  id: "flugzeug", kat: "technik", titel: "Warum fliegt ein Flugzeug?", kurz: "Flugzeug",
  deckel: `<path class="lb fett" d="M22 150Q70 128 100 146T178 140M40 176Q84 158 112 172T166 168"/><g transform="rotate(-18 100 84)"><path class="fb rand" d="M96 74L64 30H50L66 74Z"/><path class="fc rand" d="M40 76L18 42H34L62 74Z"/><path class="fp rand" d="M22 84Q26 68 50 68H142Q172 68 186 86Q176 102 142 102H52Q30 100 22 84Z"/><path class="fa rand" d="M118 88L70 138H52L74 88Z"/><path class="lt fett" d="M154 76L168 84"/></g>`,
};

// Umströmung eines gewölbten Flügels (Joukowski-Profil mit reibungsfreier Strömung), Sehne etwa 4 Einheiten lang.
const E = 0.1, K = 0.13, R = Math.hypot(1 + E, K), B = Math.asin(K / R);
const dreh = (x, y, w) => [x * Math.cos(w) - y * Math.sin(w), x * Math.sin(w) + y * Math.cos(w)];
const fluegel = (a) => Array.from({ length: 73 }, (_, i) => { const t = (i / 72) * 2 * Math.PI, x = -E + R * Math.cos(t), y = K + R * Math.sin(t), n = x * x + y * y; return dreh(x + x / n, y - y / n, -a); });
function linie(a, y0, xa = -4.3, xe = 4.3) {
  let [zx, zy] = dreh(xa, y0, a);
  // Umkehrung der Abbildung z + 1/z, äußere Lösung
  const p = (zx * zx - zy * zy) / 4 - 1, q = (zx * zy) / 2, m = Math.hypot(p, q); let wx = Math.sqrt((m + p) / 2), wy = Math.sqrt((m - p) / 2) * (q < 0 ? -1 : 1);
  if (wx * zx + wy * zy < 0) { wx = -wx; wy = -wy; }
  let x = zx / 2 + wx, y = zy / 2 + wy, t = 0; const G = 2 * R * Math.sin(a + B), aus = [];
  const v = (x, y) => {
    const dx = x + E, dy = y - K, n = dx * dx + dy * dy, ix = dx / n, iy = -dy / n, i2x = ix * ix - iy * iy, i2y = 2 * ix * iy, c = Math.cos(a), s = Math.sin(a);
    const ux = c - R * R * (c * i2x - s * i2y) - G * iy, uy = -s - R * R * (c * i2y + s * i2x) + G * ix, r = x * x + y * y, jx = 1 - (x * x - y * y) / (r * r), jy = (2 * x * y) / (r * r), j = jx * jx + jy * jy || 1e-6;
    return [ux / j, -uy / j, Math.hypot(ux, uy) / Math.sqrt(j)];
  };
  for (let i = 0; i < 400; i++) {
    const n = x * x + y * y, d = dreh(x + x / n, y - y / n, -a); aus.push([d[0], d[1], t]); if (d[0] > xe) break;
    const k = v(x, y), h = 0.06 / Math.max(k[2], 0.02), l = v(x + (k[0] * h) / 2, y + (k[1] * h) / 2); x += l[0] * h; y += l[1] * h; t += h;
  }
  return aus;
}
const bei = (l, wert, k = 2) => { let i = 1; while (i < l.length - 1 && l[i][k] < wert) i++; const a = l[i - 1], b = l[i], p = grenze((wert - a[k]) / (b[k] - a[k] || 1), 0, 1); return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p]; };
// Höhe, auf der sich die Luft teilt; darüber geht sie oben, darunter unten am Flügel vorbei
const stau = (a) => { let u = -3, o = 2; for (let i = 0; i < 16; i++) { const m = (u + o) / 2; if (bei(linie(a, m), 0, 0)[1] > 0.1) o = m; else u = m; } return (u + o) / 2; };
const S = 39, zuX = (x) => 170 + x * S, pfad = (l, cy) => l.map(([x, y], i) => `${i ? "L" : "M"}${zuX(x).toFixed(1)} ${(cy - y * S).toFixed(1)}`).join("");

export default {
  einstieg: "Bis zu 575 Tonnen wiegt ein Airbus A380 beim Start, und die Luft trägt ihn trotzdem. Eine der beliebtesten Erklärungen dafür ist allerdings falsch.",
  schaetz: { f: "Ein A380 wiegt beim Start bis zu 575 Tonnen. Wie viel davon trägt jeder Quadratmeter Flügel im Schnitt?", min: 0, max: 2000, schritt: 10, r: 680, e: "Kilo", w: "Das sind ungefähr neun Erwachsene pro Quadratmeter. Der normale Luftdruck ist gut 15-mal so stark, es genügt also ein kleiner Druckunterschied." },
  schritte: [
    {
      h: "Vier Kräfte ziehen am Flugzeug",
      t: ["Das Gewicht zieht nach unten, der Auftrieb hebt. Der Schub treibt nach vorne, der Luftwiderstand bremst. Im ruhigen Flug halten sich beide Paare genau die Waage.",
        "Auftrieb entsteht nur, wenn Luft über den Flügel strömt, und er wächst mit dem Tempo stark an. Ein Airbus A320 hebt bei ungefähr 240 bis 290 km/h ab. Gib Gas."],
      g(el) {
        let tempo = 0, x = 0, vor = 0;
        const s = bild(el, 340, 224, "Flugzeug mit vier Kraftpfeilen auf der Startbahn", `<g class="zu"></g><g id="b"><rect x="-10" y="164" width="360" height="70" class="fd"/><path class="lt" d="M-10 164H350"/><g id="m"></g></g><g id="f"><path class="lt dick" d="M-22 14V26M34 12V26"/><circle cx="-22" cy="28" r="6" class="fl"/><circle cx="34" cy="28" r="6" class="fl"/><path class="fb rand" d="M-54 -6L-74 -44H-56L-32 -10Z"/><path class="fp rand" d="M-76 -2Q-70 -14 -46 -14H44Q66 -13 76 2Q66 16 44 16H-30Q-60 14 -76 -2Z"/><path class="fc rand" d="M-52 -2L-78 6H-66L-34 0Z"/><path class="fa rand" d="M20 4L-26 22H-42L-14 4Z"/><path class="lt dick" d="M58 -6L68 -1"/><g class="voll">${[-30, -18, -6, 6, 18, 30, 42].map((k) => `<circle cx="${k}" cy="-5" r="2.500" class="fl"/>`).join("")}</g></g><g id="p"></g>`);
        const z = zeile(el);
        lauf(el, (t) => { x = (x + (t - vor) * tempo * 1.6) % 80; vor = t; $(s, "#m").innerHTML = [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${(i * 80 - x - 40).toFixed(1)}" y="196" width="40" height="7" class="fp"/>`).join(""); });
        regler(el, { name: "Tempo", min: 0, max: 300, schritt: 10, wert: 160, text: (w) => `${w} km/h` }, (w) => {
          tempo = w; const L = (w / 265) ** 2, hoch = grenze((L - 1) * 170, 0, 42), y = 130 - hoch, k = 52;
          setze($(s, "#f"), { transform: `translate(168 ${y}) rotate(${-hoch / 5})` }); setze($(s, "#b"), { transform: `translate(0 ${hoch * 0.5})` });
          const a = Math.max(0, k * L); let o = pfeil(166, y + 8, 166, y + 8 + k, "lt fett", 11) + `<text x="176" y="${y + 62}" class="hof">Gewicht</text>`;
          if (a > 9) o += pfeil(166, y - 4, 166, y - 4 - a, "la fett", Math.min(11, a / 2)) + `<text x="176" y="${y - Math.max(18, a - 6)}" class="hof">Auftrieb</text>`;
          if (w) o += pfeil(252, y, 312, y, "lb fett", 11) + `<text x="282" y="${y - 12}" class="mitte hof">Schub</text>`;
          if (w > 90) o += pfeil(86, y, 86 - 56 * Math.min(1, L), y, "lc fett", 9) + `<text x="52" y="${y - 12}" class="klein mitte hof">Widerstand</text>`;
          $(s, "#p").innerHTML = o;
          z.innerHTML = !w ? "Ohne Fahrtwind gibt es <b>keinen Auftrieb</b>." : L < 1 ? `Der Auftrieb trägt erst <b>${Math.round(L * 100)} Prozent</b> des Gewichts.` : "Der Auftrieb ist größer als das Gewicht: <b>Es hebt ab</b>.";
        });
        zeile(el, "Vereinfachtes Beispiel, abgehoben wird hier bei 270 km/h.");
      },
    },
    {
      h: "Luft nach unten, Flügel nach oben",
      t: ["Halt die flache Hand schräg aus dem Autofenster: Sie lenkt Luft nach unten und wird selbst hinaufgedrückt. Ein Flügel macht dasselbe, denn jede Kraft hat eine Gegenkraft.",
        "Der Winkel zwischen Flügel und Luftstrom heißt Anstellwinkel. Mehr Winkel bringt mehr Auftrieb, meist aber nur bis 15 oder 18 Grad. Dann reißt die Strömung oben ab, und der Auftrieb bricht ein."],
      g(el) {
        const cy = 112; let l = [], ab = false;
        const s = bild(el, 340, 214, "Luft strömt um einen Flügel und wird nach unten gelenkt", `<g class="zu"></g><g id="l"></g><g id="w"></g><path id="f" class="fa rand"/><g id="d" class="voll"></g><g id="p"></g>`);
        const z = zeile(el);
        const mal = (t) => {
          $(s, "#d").innerHTML = l.map((k, n) => { const e = k[k.length - 1][2]; let o = ""; for (let u = (t * 1.5 + n * 0.37) % 1.1; u < e; u += 1.1) { const [x, y] = bei(k, u); o += `<circle cx="${zuX(x).toFixed(1)}" cy="${(cy - y * S).toFixed(1)}" r="3" class="fb"/>`; } return o; }).join("");
          $(s, "#w").innerHTML = ab ? [[178, 84, 15], [222, 96, 19], [272, 108, 21]].map(([x, y, r], i) => `<path class="lc dick" transform="translate(${x} ${y}) rotate(${(t * 150 + i * 90).toFixed(0)})" d="M0 0a${r * 0.25} ${r * 0.25} 0 0 1 ${r * 0.5} 0a${r * 0.45} ${r * 0.45} 0 0 1 ${-r * 0.9} 0a${r * 0.65} ${r * 0.65} 0 0 1 ${r * 1.3} 0"/>`).join("") : "";
        };
        lauf(el, mal);
        regler(el, { name: "Anstellwinkel", min: 0, max: 22, wert: 8, text: (w) => `${w} Grad` }, (w) => {
          const a = (w * Math.PI) / 180; ab = w > 16;
          const m0 = stau(a); l = Array.from({ length: 12 }, (_, i) => linie(a, m0 + (i < 5 ? -0.2 - (4 - i) * 0.44 : 0.2 + (i - 5) * 0.44)));
          if (ab) l = l.map((k) => { const m = k.findIndex(([x]) => x > -1.1); if (k[0][1] < m0) return k; let g = 0; k.forEach(([, y], i) => { if (i < m + 12 && y > k[g][1]) g = i; }); const [gx, gy] = k[g]; return k.map(([x, y, t], i) => (i > g ? [x, Math.max(y, gy - (x - gx) * 0.05), t] : [x, y, t])); });
          $(s, "#l").innerHTML = l.map((k) => `<path class="ld" d="${pfad(k, cy)}"/>`).join(""); setze($(s, "#f"), { d: `${pfad(fluegel(a), cy)}Z` });
          const L = (Math.sin(a + B) / Math.sin(0.28 + B)) * (ab ? 0.5 : 1);
          $(s, "#p").innerHTML = pfeil(156, cy - 14, 156, cy - 14 - 78 * L, "lt fett", 12) + pfeil(312, 98, 312, 98 + 74 * L, "lb fett", 11) + `<text x="146" y="${cy - 8 - 78 * L}" class="ende hof">Auftrieb</text><text x="332" y="${Math.min(208, 120 + 74 * L)}" class="ende hof">Luft hinunter</text>`;
          mal(0); z.innerHTML = ab ? "<b>Strömungsabriss:</b> Oben nur mehr Wirbel, der Auftrieb bricht ein." : w < 4 ? "Kaum gekippt: Die Luft wird nur <b>wenig</b> abgelenkt." : "Je steiler, desto stärker geht die Luft <b>nach unten</b>.";
        });
        zeile(el, "Vereinfachte Strömung, der Abriss ist schematisch.");
      },
    },
    {
      h: "Oben ist die Luft früher hinten",
      t: ["Oft heißt es, die Luft oben habe den längeren Weg, müsse unten wieder eintreffen und sei deshalb schneller. Das ist falsch. Nichts zwingt getrennte Luft, sich wieder zu treffen.",
        "Tatsächlich ist sie oben noch viel schneller und kommt sogar früher hinten an. Oben sinkt dabei der Druck, unten steigt er. Druckunterschied und Ablenkung gehören zusammen. Deshalb fliegen auch Papierflieger mit ganz flachen Flügeln."],
      g(el) {
        const a = 0.07, cy = 108, m0 = stau(a), l = Array.from({ length: 11 }, (_, i) => linie(a, m0 + (i - 4.5) * 0.34, -4, 5.1)), oben = l.map((_, i) => i > 4), hk = zuX(fluegel(a)[0][0]);
        const nah = l[3], ende = nah.find(([x]) => x > 2.05)[2]; let art = 0, zeit = 0.75, z = null;
        const s = bild(el, 340, 208, "Luftteilchen starten gleichzeitig vor dem Flügel", `<g class="zu"></g><g transform="translate(-28 0)">${l.map((k) => `<path class="ld" d="${pfad(k, cy)}"/>`).join("")}<path class="lt" stroke-dasharray="5 4" d="M${hk} 24V192"/><path class="fd rand" d="${pfad(fluegel(a), cy)}Z"/><g id="d"></g></g>${T(142, 16, "weniger Druck", "mitte hof")}${T(142, 204, "mehr Druck", "mitte hof")}`);
        const mal = () => {
          if (!z) return;
          const p = l.map((k) => (art ? bei(k, 0.65 + zeit * (ende - 0.65)) : bei(k, -3.4 + zeit * 5.45, 0))).map(([x, y]) => [zuX(x), cy - y * S]), teil = (o) => p.filter((_, i) => oben[i] === o), strich = (q, k) => `<path class="${k} fett" d="M${q.map((c) => c.map((n) => n.toFixed(1)).join(" ")).join("L")}"/><g class="voll">${q.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" class="f${k[1]} rand"/>`).join("")}</g>`;
          $(s, "#d").innerHTML = strich(teil(true), "la") + strich(teil(false), "lb");
          z.innerHTML = zeit < 0.35 ? "Alle Teilchen starten <b>gleichzeitig</b>." : art ? (zeit < 0.8 ? "Oben zieht die Luft <b>davon</b>." : "Oben ist die Luft <b>längst vorbei</b>, unten kommt sie erst an.") : zeit < 0.95 ? "So wird es oft erzählt: Beide bleiben <b>gleichauf</b>." : "Angeblich treffen sich beide hinten wieder. <b>Falsch.</b>";
        };
        z = zeile(el);
        wahl(el, ["Der Irrtum", "Wirklich"], (i) => { art = i; mal(); });
        regler(el, { name: "Zeit", min: 0, max: 100, wert: 100, text: (w) => (w < 5 ? "Start" : w > 95 ? "hinten" : "unterwegs") }, (w) => { zeit = w / 100; mal(); });
        zeile(el, "Vereinfachte Strömung ohne Reibung, selbst gerechnet.");
      },
    },
    {
      h: "Gelenkt wird mit Klappen",
      t: ["Klappen ändern, wohin die Luft abgelenkt wird. Querruder rollen das Flugzeug zur Seite, das Höhenruder hebt oder senkt die Nase, das Seitenruder dreht sie nach links oder rechts.",
        "Zum Landen fahren große Landeklappen aus. Damit ist der Flügel stärker gewölbt und trägt auch bei wenig Tempo. Ein Jumbo setzt so mit etwa 270 statt fast 400 km/h auf."],
      g(el) {
        // x nach vorne, y nach rechts, z nach oben. Blick von schräg hinten oben.
        const A = 0.5, H = 0.8, ziel = { r: 0, n: 0, g: 0, h: 0 }, ist = { r: 0, n: 0, g: 0, h: 0 }; let art = -1;
        const sicht = ([x, y, z]) => { let c = Math.cos(ist.r), q = Math.sin(ist.r); [y, z] = [y * c + z * q, z * c - y * q]; c = Math.cos(ist.n); q = Math.sin(ist.n); [x, z] = [x * c - z * q, z * c + x * q]; c = Math.cos(ist.g); q = Math.sin(ist.g); [x, y] = [x * c - y * q, y * c + x * q]; const u = y * Math.cos(A) + x * Math.sin(A), t = x * Math.cos(A) - y * Math.sin(A); return [170 + u * 1.32, 112 - (t * Math.sin(H) + z * Math.cos(H) + ist.h) * 1.32]; };
        const fl = (p, k) => `<path class="${k} rand" d="M${p.map((q) => sicht(q).map((n) => n.toFixed(1)).join(" ")).join("L")}Z"/>`;
        const klappe = (v1, v2, h2, h1, w) => { const d = (p, h) => [h[0] + (p[0] - h[0]) * Math.cos(w), p[1], h[2] + Math.sin(w) * Math.abs(p[0] - h[0])]; return [v1, v2, d(h2, v2), d(h1, v1)]; };
        const rumpf = () => { const p = []; for (const [x, r] of [[74, 1], [66, 6], [52, 9], [-40, 9], [-66, 6], [-86, 2]]) for (let i = 0; i < 14; i++) p.push(sicht([x, r * Math.cos(i * 0.4488), r * Math.sin(i * 0.4488) + (x < -40 ? (-x - 40) * 0.1 : 0)])); p.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const h = (q) => { const o = []; for (const c of q) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (c[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (c[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(c); } o.pop(); return o; }; return `<path class="fp rand" d="M${[...h(p), ...h([...p].reverse())].map((c) => c.map((n) => n.toFixed(1)).join(" ")).join("L")}Z"/>`; };
        const s = bild(el, 340, 242, "Flugzeug von schräg hinten mit beweglichen Klappen", `<g id="f"></g>${[["Querruder", 50, 14, [[-20, 74, 0], [-20, -74, 0]]], ["Höhenruder", 56, 228, [[-84, 20, 4], [-84, -20, 4]]], ["Seitenruder", 284, 228, [[-88, 0, 26]]], ["Landeklappen", 284, 14, [[-16, 32, 0], [-16, -32, 0]]]].map(([n, x, y, p]) => `<g class="k"><rect x="${x - 50}" y="${y - 13}" width="100" height="27" rx="6" class="rand"/>${T(x, y + 5, n, "klein mitte")}${p.map((q) => { const [a, b] = sicht(q); return `<circle cx="${a}" cy="${b}" r="17" class="fgp" opacity="0"/>`; }).join("")}</g>`).join("")}`);
        const z = zeile(el);
        const mal = () => {
          const an = (i) => (art === i ? "fa" : "fc"), q = art === 0 ? 0.5 : 0, lk = art === 3 ? 0.65 : 0, hr = art === 1 ? 0.55 : 0, sr = art === 2 ? 9 : 0; let o = "";
          for (const m of [-1, 1]) { const y = (v) => v * m; o += fl([[20, y(6), -3], [-14, y(84), 3], [-20, y(84), 3], [-14, y(56), 0], [-10, y(8), -3]], "fd") + fl(klappe([-14, y(56), 0], [-20, y(84), 3], [-29, y(84), 3], [-25, y(56), 0], q * m), an(0)) + fl(klappe([-10, y(12), -3], [-14, y(53), 0], [-26, y(53), 0], [-24, y(12), -3], -lk), an(3)); }
          o += rumpf();
          for (const m of [-1, 1]) { const y = (v) => v * m; o += fl([[-66, y(4), 4], [-78, y(32), 5], [-84, y(32), 5], [-80, y(4), 4]], "fd") + fl(klappe([-80, y(5), 4], [-84, y(32), 5], [-93, y(32), 5], [-91, y(5), 4], hr), an(1)); }
          o += fl([[-58, 0, 9], [-78, 0, 38], [-86, 0, 38], [-80, 0, 8]], "fb") + fl([[-80, 0, 8], [-86, 0, 38], [-95, sr, 38], [-91, sr, 8]], an(2));
          $(s, "#f").innerHTML = o;
        };
        lauf(el, () => { let neu = false; for (const k in ziel) if (Math.abs(ziel[k] - ist[k]) > 0.002) { ist[k] += (ziel[k] - ist[k]) * 0.07; neu = true; } if (neu) mal(); });
        const nimm = (i) => {
          art = i; Object.assign(ziel, { r: i === 0 ? 0.32 : 0, n: i === 1 ? 0.3 : 0, g: i === 2 ? 0.38 : 0, h: i === 3 ? 12 : 0 }); if (ruhig()) Object.assign(ist, ziel); mal();
          $$(s, ".k").forEach((g, j) => { setze(g.children[0], { class: `${i === j ? "fa" : "fd"} rand` }); setze(g.children[1], { class: `klein mitte ${i === j ? "aufa" : ""}` }); });
          z.innerHTML = ["<b>Querruder:</b> rechts hinauf, links hinunter. Das Flugzeug rollt nach rechts.", "<b>Höhenruder</b> hinauf: Das Heck wird hinuntergedrückt, die Nase steigt.", "<b>Seitenruder</b> nach rechts: Die Nase dreht nach rechts.", "<b>Landeklappen</b> hinunter: mehr Auftrieb bei wenig Tempo."][i];
        };
        tippbar(s, ".k", nimm); nimm(0);
      },
    },
  ],
  paare: [["Auftrieb", "hält dem Gewicht die Waage"], ["Anstellwinkel", "Winkel zwischen Flügel und Luftstrom"], ["Strömungsabriss", "passiert, wenn der Flügel zu steil steht"], ["Querruder", "rollt das Flugzeug zur Seite"]],
  merk: "Flügel lenken Luft nach unten und werden dafür nach oben gedrückt, mit weniger Druck oben und mehr unten. Dass die Luft oben und unten gleichzeitig ankommt, ist ein Irrtum.",
  frage: { f: "Welcher Satz über den Flügel stimmt?", a: ["Die Luft oben muss die Luft unten wieder einholen", "Er lenkt Luft nach unten und wird dabei gehoben", "Nur oben gewölbte Flügel können Auftrieb liefern"], r: 1, w: "Die Luft oben kommt sogar früher an, und auch flache Flügel tragen, wenn sie schräg genug im Luftstrom stehen." },
  quellen: [["Airbus: A380 Facts and Figures (575 Tonnen, 845 Quadratmeter Flügelfläche)", "https://www.airbus.com/sites/g/files/jlcbta136/files/2022-01/EN-Airbus-A380-Facts-and-Figures-January-2022.pdf"], ["NASA: Incorrect Theory of Lift", "https://www.grc.nasa.gov/WWW/K-12/VirtualAero/BottleRocket/airplane/wrong1.html"], ["ingenieur.de: Warum fliegen Flugzeuge?", "https://www.ingenieur.de/technik/fachbereiche/rekorde/alles-physik-warum-fliegen-flugzeuge/"], ["Aero International: Wie schnell fliegt ein Flugzeug?", "https://www.aerointernational.de/aviation/wie-schnell-fliegt-ein-flugzeug-alle-geschwindigkeiten-im-ueberblick.html"], ["DLR: Das Geheimnis des Fliegens", "https://www.dlr.de/de/next/luftfahrt/faszination-fliegen/das-geheimnis-des-fliegens"], ["Planet Wissen: So startet und landet ein Flugzeug", "https://www.planet-wissen.de/technik/luftfahrt/fliegen_nach_dem_vorbild_der_natur/pwiewarumfliegteinflugzeug100.html"], ["Last pro Quadratmeter und gezeichnete Strömung: eigene Rechnung", ""]],
};
