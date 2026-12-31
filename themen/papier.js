import { $, $$, bild, zeile, regler, wahl, knopf, lauf, ruhig, setze, tippbar, wuerfel, zahl, grenze, T } from "../grafik.js";

// Eine Faser: leicht gebogener Strich um den Nullpunkt, mit Rand.
const faser = (l, b, k, h = 0) => { const d = `M${-l / 2} 0Q0 ${h} ${l / 2} 0`; return `<path class="lt" style="stroke-width:${b + 2}px" d="${d}"/><path class="${k}" style="stroke-width:${b}px" d="${d}"/>`; };
const VERLUST = 0.175;

export const karte = {
  id: "papier", kat: "gemacht", titel: "Wie entsteht Papier?", kurz: "Papier",
  deckel: `<path class="fd rand" d="M58 34L170 20L186 168L74 184Z"/><path class="fp rand" d="M22 26H112L146 60V180H22Z"/><path class="fc rand" d="M112 26V60H146Z"/><path class="fl" d="M78 128H90V162H78Z"/><path class="fb rand" d="M84 58L112 98H100L120 134H48L68 98H56Z"/>`,
};

export default {
  einstieg: "Reiß ein Blatt Papier ein und schau dir die Kante genau an: lauter feine Fasern, kreuz und quer. Kurz vor dem Ende schwammen sie noch in einer Brühe, die fast nur aus Wasser bestand.",
  schaetz: { f: "Im Brei für die Papiermaschine: Wie viele Kilo Wasser kommen auf ein Kilo Fasern?", min: 0, max: 200, schritt: 1, r: 99, e: "Kilo", w: "Rund 99. Der Brei besteht zu etwa 99 Prozent aus Wasser, und fast alles davon muss wieder hinaus." },
  schritte: [
    {
      h: "Aus Holz werden einzelne Fasern",
      t: ["Holz besteht aus winzigen, länglichen Fasern. Bei Nadelbäumen sind sie etwa zwei bis vier Millimeter lang. Zusammengeklebt sind sie mit Lignin, dem Kitt im Baum. Fürs Papier müssen sie einzeln heraus.",
        "Dafür gibt es zwei Wege. Mühlen können das Holz einfach aufschleifen, dann bleibt das Lignin dabei. Oder man kocht es mit Chemikalien fast ganz heraus und bekommt Zellstoff. Lignin lässt Papier vergilben. Eine alte Zeitung wird deshalb gelb, Papier aus Zellstoff kaum."],
      g(el) {
        const r = wuerfel(19), F = Array.from({ length: 18 }, (_, i) => { const re = Math.floor(i / 2); return { hx: 220 + (i % 2 ? 63 : -63) + ((re * 23) % 56) - 28, hy: 18 + re * 21.5, x: 152 + r() * 136, y: 38 + r() * 128, w: r() * 180, bx: 156 + r() * 128, by: 42 + r() * 120, bw: r() * 180, h: r() * 30 - 15 }; });
        const s = bild(el, 340, 208, "Baumstamm und Lupe mit Fasern und Lignin", `<g class="zu"></g><defs><clipPath id="papier-lupe"><circle cx="220" cy="104" r="96"/></clipPath></defs>
          <path class="fc rand" d="M6 50L70 30V104L6 124Z"/><ellipse cx="70" cy="67" rx="22" ry="37" class="fp rand"/><ellipse cx="70" cy="67" rx="14" ry="24" class="lt"/><ellipse cx="70" cy="67" rx="6" ry="11" class="lt"/><path class="lt" d="M14 66L44 57M12 88L46 78M18 106L40 99"/>
          <path class="lc" style="stroke-width:9px" d="M12 158H34"/>${T(44, 162, "Faser", "klein")}<path class="la" style="stroke-width:9px" d="M12 184H34"/>${T(44, 188, "Lignin", "klein")}
          <circle cx="220" cy="104" r="96" class="fp"/><g clip-path="url(#papier-lupe)"><rect id="b" x="120" y="4" width="200" height="200" class="fa"/><g id="w"></g>${F.map(() => `<g class="f"><g class="l">${faser(60, 7.5, "lc")}<path class="k la" style="stroke-width:5px" d="M-24 -5H-12M8 5H20"/></g><g class="l">${faser(60, 7.5, "lc")}<path class="k la" style="stroke-width:5px" d="M-18 5H-4M14 -5H22"/></g></g>`).join("")}</g><circle cx="220" cy="104" r="96" class="lt dick"/>`);
        const f = $$(s, ".f"), z = zeile(el); let art = 0;
        f.forEach((g) => [g, ...g.children].forEach((e) => { e.style.transition = "transform .7s"; }));
        const tr = Array.from({ length: 16 }, () => [130 + r() * 180, r() * 200, 8 + r() * 14]);
        lauf(el, (t) => { $(s, "#w").innerHTML = art !== 2 ? "" : tr.map(([x, y, v]) => `<circle cx="${x.toFixed(0)}" cy="${(204 - ((y + t * v) % 210)).toFixed(1)}" r="3" class="fa"/>`).join(""); });
        wahl(el, ["Holz", "Schleifen", "Kochen"], (i) => {
          art = i; setze($(s, "#b"), { opacity: i ? 0 : 1 });
          f.forEach((g, n) => {
            const q = F[n], [a, b] = g.children;
            g.style.transform = i === 0 ? `translate(${q.hx}px,${q.hy}px) rotate(-4deg) scale(1,2)` : i === 1 ? `translate(${q.bx}px,${q.by}px) rotate(${q.bw}deg)` : `translate(${q.x}px,${q.y}px) rotate(${q.w}deg)`;
            a.style.transform = i === 1 ? "translate(-26px,-9px) rotate(-24deg) scale(.62,1)" : "translate(-29px,0)"; b.style.transform = i === 1 ? "translate(26px,8px) rotate(30deg) scale(.62,1)" : "translate(29px,0)";
          });
          $$(s, ".k").forEach((k) => setze(k, { opacity: i === 1 ? 1 : 0 }));
          z.innerHTML = ["Dicht an dicht, mit <b>Lignin</b> verklebt.", "Die Fasern sind getrennt, aber viele sind zerbrochen und das <b>Lignin</b> klebt noch dran.", "Die Fasern bleiben lang und werden sauber. Das <b>Lignin</b> löst sich."][i];
        });
        zeile(el, "Schematisch und stark vergrößert.");
      },
    },
    {
      h: "99 Kilo Wasser für ein Kilo Papier",
      t: ["Jetzt kommen die Fasern in Wasser, und zwar in sehr viel. So verteilen sie sich gleichmäßig. Der dünne Brei läuft auf ein schnelles Sieb, und dort rinnt in Sekunden das meiste Wasser ab.",
        "Zurück bleibt eine nasse Bahn aus Fasern. Walzen pressen sie aus, heiße Zylinder trocknen den Rest. Moderne Maschinen schaffen bis zu 2.000 Meter pro Minute. Das sind 120 km/h, so schnell wie auf der Autobahn. Fahr mit und schau, wie das Wasser verschwindet."],
      g(el) {
        const st = [["Brei", 99, "Der Brei besteht zu rund <b>99 Prozent</b> aus Wasser."], ["nach dem Sieb", 4, "Das meiste ist schon abgeronnen. Jetzt sind es noch rund <b>80 Prozent</b> Wasser."], ["nach der Presse", 1.2, "Fest ausgepresst: Nur noch etwa <b>die Hälfte</b> ist Wasser."], ["fertig", 0.06, "Rund <b>6 Prozent</b> Wasser bleiben im fertigen Papier."]];
        const rolle = (x, y, r, k) => `<g transform="translate(${x} ${y})"><circle r="${r}" class="${k} rand"/><g class="d" data-r="${r}"><path class="lt" d="M0 ${-r + 3}V${r - 3}M${-r + 3} 0H${r - 3}"/></g></g>`;
        const s = bild(el, 340, 232, "Papiermaschine mit Sieb, Presse, Trockenzylindern und Rolle, darunter die Wassermenge", `<g class="zu"></g>
          <path class="q fd rand" d="M6 30H40V62H54V72H6Z"/><path class="fb" d="M10 38H36V68H10Z"/>
          <path class="q fd rand" d="M58 74H138A12 12 0 0 1 138 98H58A12 12 0 0 1 58 74Z"/>${rolle(58, 86, 9, "fp")}${rolle(138, 86, 9, "fp")}<g id="t"></g>
          <g><circle cx="176" cy="52" r="18" class="q fd rand"/><circle cx="176" cy="92" r="18" class="q fd rand"/><g transform="translate(176 52)"><g class="d" data-r="-18"><path class="lt" d="M0 -14V14M-14 0H14"/></g></g><g transform="translate(176 92)"><g class="d" data-r="18"><path class="lt" d="M0 -14V14M-14 0H14"/></g></g></g>
          <g>${[[216, 88], [238, 52], [260, 88], [282, 52]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="16" class="q fd rand"/><g transform="translate(${x} ${y})"><g class="d" data-r="${i % 2 ? 16 : -16}"><path class="lt" d="M0 -12V12M-12 0H12"/></g></g>`).join("")}</g>
          <path class="lt" style="stroke-width:6px" d="M50 71H142L176 72C196 72 196 104 216 105C240 106 216 36 238 35C262 34 238 104 260 105C284 106 260 36 282 35C298 34 304 48 318 58"/><path class="lc" style="stroke-width:3.4px" d="M50 71H142L176 72C196 72 196 104 216 105C240 106 216 36 238 35C262 34 238 104 260 105C284 106 260 36 282 35C298 34 304 48 318 58"/>
          ${rolle(318, 78, 20, "fc")}<path id="m" class="fa rand" d="M-8 0H8L0 13Z"/>
          <g class="duenn">${Array.from({ length: 100 }, (_, i) => `<rect x="${8 + (i % 25) * 13}" y="${150 + Math.floor(i / 25) * 13}" width="12" height="12" class="kiste rand"/>`).join("")}</g>${T(8, 142, "Ein Kästchen ist 1 Kilo", "klein")}<rect x="8" y="211" width="12" height="12" class="fa rand voll"/>${T(26, 222, "Fasern", "klein")}<text id="w" x="332" y="223" class="ende mittel fett"></text>`);
        const z = zeile(el), Z = $$(s, ".kiste"), D = $$(s, ".d");
        const tr = Array.from({ length: 14 }, (_, i) => [56 + i * 6, (i * 0.37) % 1]);
        lauf(el, (t) => { D.forEach((d) => setze(d, { transform: `rotate(${((t * 2600) / d.dataset.r) % 360})` })); $(s, "#t").innerHTML = tr.map(([x, p]) => { const q = (t * 1.1 + p) % 1; return `<circle cx="${x}" cy="${(100 + q * 26).toFixed(1)}" r="2.200" class="fb" opacity="${(1 - q).toFixed(2)}"/>`; }).join(""); });
        const q = [[0], [1], [2, 3], [4, 5, 6, 7]], X = [23, 98, 176, 250], Y = [12, 54, 18, 18];
        regler(el, { name: "Station", min: 0, max: 3, wert: 0, text: (i) => st[i][0] }, (i) => {
          setze($(s, "#m"), { transform: `translate(${X[i]} ${Y[i]})` });
          $$(s, ".q").forEach((e, j) => setze(e, { class: `q ${q[i].includes(j) ? "fa" : "fd"} rand` }));
          Z.forEach((k, n) => { const v = grenze(st[i][1] - (n - 1), 0, 1); setze(k, { class: `kiste ${n ? "fb" : "fa"} rand`, width: n ? Math.max(0.01, 12 * v).toFixed(2) : 12, opacity: n && !v ? 0 : 1 }); });
          $(s, "#w").textContent = `${i === 3 ? "60 Gramm" : `${i ? "rund " : ""}${zahl(st[i][1], i === 2 ? 1 : 0)} kg`} Wasser`; z.innerHTML = st[i][2];
        });
        zeile(el, "Maschine schematisch, die Kästchen stimmen im Verhältnis.");
      },
    },
    {
      h: "Beim Trocknen halten sie sich fest",
      t: ["Warum zerfällt das Blatt nicht? Solange es nass ist, sitzt Wasser zwischen den Fasern. Beim Trocknen rücken sie immer enger zusammen, bis sie sich über winzige Anziehungskräfte festhalten. Die heißen Wasserstoffbrücken.",
        "Eine einzelne ist schwach, aber alle zusammen wirken wie ein Klettverschluss. Kommt wieder Wasser dazu, lösen sie sich, und das Blatt reißt ganz leicht. Papier, das nass halten muss, bekommt deshalb eigene Zusätze. Stell die Nässe ein und zieh an."],
      g(el) {
        const r = wuerfel(53), F = Array.from({ length: 78 }, () => [44 + r() * 252, 34 + r() * 92, 34 + r() * 30, r() * 180, r() * 14 - 7]), B = Array.from({ length: 64 }, () => [50 + r() * 240, 34 + r() * 92]).sort((a, b) => (a[0] * 7) % 11 - (b[0] * 7) % 11);
        const zack = Array.from({ length: 11 }, (_, i) => [170 + (i % 2 ? 7 : -7) + r() * 6 - 3, 22 + i * 11.6 - 0.001]), kante = zack.map((p) => p.map((v) => v.toFixed(1)).join(" "));
        const halb = (links) => `<g class="h"><path class="fp" d="M${links ? 34 : 306} 22L${kante.join("L")}V138H${links ? 34 : 306}Z"/><path class="lt" d="M${links ? 34 : 306} 22L${kante[0]}M${links ? 34 : 306} 138H${kante[10].split(" ")[0]}"/><path class="lt riss" d="M${kante.join("L")}"/><g class="voll">${F.filter(([x]) => (x < 170) === links).map(([x, y, l, w, h]) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${w.toFixed(0)})">${faser(l, 3, "lc", h)}</g>`).join("")}${B.filter(([x]) => (x < 170) === links).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="b fa rand"/>`).join("")}${B.filter(([x]) => (x < 170) === links).map(([x, y]) => `<path class="n fb rand" transform="translate(${x.toFixed(1)} ${(168 - y).toFixed(1)})" d="M0 -9C7 -1 6 7 0 7S-7 -1 0 -9Z"/>`).join("")}</g><rect x="${links ? 18 : 302}" y="14" width="20" height="132" rx="4" class="fl"/>${links ? `<path class="lt fett" d="M18 80H-60"/>` : `<path class="lt fett" d="M322 80H400"/>`}</g>`;
        const s = bild(el, 340, 180, "Papier zwischen zwei Klemmen, mit Fasern, Haftpunkten und Wassertropfen", `<g class="zu"></g>${halb(true)}${halb(false)}<circle cx="16" cy="170" r="4.500" class="fa rand voll"/>${T(26, 174, "hier haften Fasern aneinander", "klein")}<path class="fb rand voll" transform="translate(236 171)" d="M0 -8C6 -1 5 6 0 6S-6 -1 0 -8Z"/>${T(248, 174, "Wasser", "klein")}`);
        const H = $$(s, ".h"), z = zeile(el); let nass = 0, uhr = 0;
        H.forEach((h) => { h.style.transition = "transform .35s"; });
        const auf = (x) => H.forEach((h, i) => { h.style.transform = `translate(${i ? x : -x}px,0)`; setze($(h, ".riss"), { opacity: x > 5 ? 1 : 0 }); });
        knopf(el, "Anziehen", () => {
          clearTimeout(uhr);
          if (nass > 5) { auf(15); z.innerHTML = "<b>Gerissen.</b> Zwischen den Fasern ist zu viel Wasser, fast nichts hält."; return; }
          auf(2.5); uhr = setTimeout(() => auf(0), ruhig() ? 0 : 320);
          z.innerHTML = nass < 3 ? "<b>Hält.</b> Überall haften Fasern aneinander." : "<b>Hält gerade noch.</b> Viele Haftpunkte sind schon weg.";
        });
        regler(el, { name: "Nässe", min: 0, max: 10, wert: 0, text: (w) => (w < 3 ? "trocken" : w < 6 ? "feucht" : "tropfnass") }, (w) => {
          nass = w; clearTimeout(uhr); auf(0);
          [["b", 1 - w / 10], ["n", w / 10]].forEach(([k, teil]) => H.forEach((h) => { const a = $$(h, `.${k}`); a.forEach((e, i) => setze(e, { opacity: i < a.length * teil * (k === "b" ? 1 : 0.7) ? 1 : 0 })); }));
          z.innerHTML = w < 3 ? "Trocken: Die Fasern liegen eng und <b>haften</b>." : w < 6 ? "Feucht: Wasser schiebt sich dazwischen." : "Nass: Kaum eine Faser hat noch Halt.";
        });
        zeile(el, "Schematisch. Zieh das Papier einmal trocken und einmal nass an.");
      },
    },
    {
      h: "Altpapier dreht viele Runden",
      t: ["Weil Wasser die Fasern wieder trennt, lässt sich Papier gut recyceln: einweichen, Druckfarbe entfernen, neues Blatt machen. Österreichs Papierindustrie hat 2025 rund 2,1 Millionen Tonnen Altpapier eingesetzt. Hergestellt hat sie etwa 4,1 Millionen Tonnen Papier und Karton.",
        "Lange hieß es, nach sieben Runden sei eine Faser am Ende. Bei Versuchen an der TU Darmstadt hielt das Papier nach 25 Runden aber noch praktisch genauso gut. Trotzdem braucht es immer wieder frische Fasern, denn beim Aufbereiten geht jedes Mal ein Teil verloren."],
      g(el) {
        const r = wuerfel(88), lage = () => Array.from({ length: 100 }, () => [28 + r() * 160, 30 + r() * 152, r() * 180]); let runde = 0, alt = lage(), neu = alt, t0 = -9, jetzt = 0;
        const rang = Array.from({ length: 100 }, (_, i) => (i * 37) % 100), art = Array.from({ length: 100 }, () => r() * 8 - 4), rest = (n) => Math.round(100 * (1 - VERLUST) ** n);
        const s = bild(el, 340, 214, "Blatt aus hundert Fasern und eine Altpapiertonne zum Antippen", `<path class="fp rand" d="M10 10H184L206 32V204H10Z"/><path class="fd rand" d="M184 10V32H206Z"/><g id="f" class="voll">${rang.map((_, i) => `<g>${faser(28, 3.4, "la", art[i])}</g>`).join("")}</g>
          <g class="t"><rect x="222" y="40" width="114" height="136" fill="transparent"/><path class="fd rand" d="M236 74H322L314 170H244Z"/><g id="d"><path class="fa rand" d="M230 62H328V76H230Z"/><path class="lt dick" d="M266 62V54H292V62"/></g><circle cx="256" cy="172" r="7" class="fl"/><circle cx="302" cy="172" r="7" class="fl"/><path class="lt fett" d="M279 98V130M266 118L279 132L292 118"/></g><text id="n" x="279" y="30" class="mittel fett mitte"></text>${T(279, 204, "Antippen", "klein mitte")}`);
        const F = [...$(s, "#f").children], z = zeile(el);
        const mal = (t) => {
          jetzt = t; const p = ruhig() ? 1 : grenze((t - t0) / 1.6, 0, 1), sog = Math.sin(Math.PI * p), da = rest(runde);
          if (p >= 1 && mal.still) return;
          F.forEach((g, i) => {
            const a = alt[i], b = neu[i], e = p * p * (3 - 2 * p), x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e, w = p * 6.28 + i * 2.4, d = 12 + Math.sqrt(i) * 6.8;
            setze(g, { transform: `translate(${(x + (108 + d * Math.cos(w) - x) * sog).toFixed(1)} ${(y + (107 + d * Math.sin(w) - y) * sog).toFixed(1)}) rotate(${(a[2] + (b[2] - a[2]) * e + sog * 90).toFixed(0)})` });
            if (p > 0.45) setze(g.lastElementChild, { class: rang[i] < da ? "la" : "lb" });
          });
          setze($(s, "#d"), { transform: p < 1 ? `rotate(${(-26 * Math.max(0, 1 - p * 2.2)).toFixed(1)} 230 76)` : "" }); mal.still = p >= 1;
        };
        const sag = () => { const n = rest(runde); $(s, "#n").textContent = runde ? `${runde}. Runde` : "Neu"; z.innerHTML = !runde ? "Ein frisches Blatt aus <b>100 neuen Fasern</b>. Ab damit ins Altpapier." : `Noch <b>${n} von 100</b> Fasern sind von Anfang an dabei. Der Rest ist nachgefüllt.`; };
        lauf(el, mal);
        tippbar(s, ".t", () => { if (!ruhig() && jetzt - t0 < 1.6) return; if (runde > 11) { runde = 0; } else runde++; alt = neu; neu = lage(); t0 = jetzt; mal.still = false; sag(); mal(jetzt); }); sag();
        zeile(el, "Vereinfachtes Beispiel mit angenommenen 17,5 Prozent Verlust pro Runde. Neue Fasern füllen die Lücken.");
      },
    },
  ],
  paare: [["Lignin", "Kitt, der die Fasern im Holz verklebt"], ["Sieb", "hier rinnt das meiste Wasser ab"], ["Wasserstoffbrücken", "halten trockene Fasern aneinander fest"], ["Altpapier", "wird eingeweicht und zu einem neuen Blatt"]],
  merk: "Papier ist ein dünner Filz aus Pflanzenfasern. Aus einem Brei mit 99 Prozent Wasser wird durch Sieben, Pressen und Trocknen ein Blatt, das sich fast von selbst zusammenhält.",
  frage: { f: "Warum reißt nasses Papier so leicht?", a: ["Weil das Wasser die Fasern in kurze Stücke bricht", "Weil sich die Fasern nicht mehr aneinander festhalten", "Weil das Lignin im Wasser weich wird"], r: 1, w: "Wasser löst die Wasserstoffbrücken zwischen den Fasern. Genau das macht man sich beim Recycling zunutze." },
  quellen: [["Austropapier: Branchenbericht 2025", "https://www.advantageaustria.org/rw/zentral/branchen/papier_verpackung/zahlen-und-fakten/Austropapier_Branchenbericht_2025.pdf"], ["Media University: Papiergrundlagen 2020 (PDF)", "https://design.media-university.de/Cologne/M2_Layout_2024/Papiergrundlagen_2020.pdf"], ["Austria-Forum: Papier", "https://austria-forum.org/af/AustriaWiki/Papier"], ["Papiernetz: Fasern im Recycling, Studie der TU Darmstadt", "https://www.papiernetz.de/wp-content/uploads/202509_25Fakten_Papierfasern.pdf"], ["Regenwald schützen: Papierherstellung (PDF)", "https://www.regenwald-schuetzen.org/fileadmin/user_upload/pdf/Projekt/Save/LI/save-our-planet-li2-b-papierherstellung.pdf"], ["Wassermengen je Kilo Fasern: eigene Rechnung, Faserverlust je Runde: angenommener Beispielwert", ""]],
};
