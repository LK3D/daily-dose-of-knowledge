import { $, $$, bild, zeile, regler, wahl, knopf, lauf, setze, tippbar, zahl, grenze, ruhig, T } from "../grafik.js";

const sat = (f) => `<rect x="-24" y="-6" width="14" height="12" class="fc rand"/><rect x="10" y="-6" width="14" height="12" class="fc rand"/><path class="ld" d="M-17 -6V6M17 -6V6"/><rect x="-10" y="-9" width="20" height="17" rx="3" class="${f} rand"/><path class="fp rand" d="M-6 14Q0 6 6 14Z"/>`;
// Etwas im Bild mit dem Finger ziehen. bei(x, y) bekommt die Stelle in Bildkoordinaten.
const ziehen = (s, g, bei) => {
  g.classList.add("tipp"); g.style.touchAction = "none";
  const da = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()); bei(p.x, p.y); };
  g.addEventListener("pointerdown", (e) => { g.setPointerCapture(e.pointerId); da(e); });
  g.addEventListener("pointermove", (e) => { if (g.hasPointerCapture(e.pointerId)) da(e); });
};

export const karte = {
  id: "gps", kat: "technik", titel: "Wie weiß GPS, wo ich bin?", kurz: "GPS",
  deckel: `<circle cx="76" cy="128" r="58" class="fb rand"/><path class="fd" d="M34 106q16 -28 42 -26t28 18q-12 22 -38 20t-32 -12ZM82 136q22 -6 32 8t-14 28 -22 -10 4 -26Z"/><path class="fa rand" d="M70 138C48 108 44 98 44 86a26 26 0 0 1 52 0C96 98 92 108 70 138Z"/><circle cx="70" cy="86" r="10" class="fp rand"/><path class="lc fett" d="M140 80A35 35 0 0 1 118 60M136 93A49 49 0 0 1 105 66"/><g transform="translate(150 46) rotate(35)"><rect x="-46" y="-13" width="28" height="26" class="fc rand"/><rect x="18" y="-13" width="28" height="26" class="fc rand"/><rect x="-18" y="-18" width="36" height="36" rx="5" class="fa rand"/></g>`,
};

export default {
  einstieg: "Dein Handy findet sich überall auf der Welt, auf ein paar Meter genau. Dabei schickt es selbst gar nichts ins All. Es hört nur sehr genau zu.",
  schaetz: { f: "Eine Uhr geht nur eine Millionstelsekunde falsch. Um wie viele Meter liegt die gemessene Entfernung daneben?", min: 0, max: 1000, schritt: 10, r: 300, e: "Meter", w: "Rund 300 Meter. So weit kommt ein Funksignal in einer Millionstelsekunde." },
  schritte: [
    {
      h: "Satelliten rufen die Uhrzeit",
      t: ["Rund 30 GPS-Satelliten kreisen in 20.200 Kilometer Höhe um die Erde, jeder etwa zweimal am Tag. Von fast überall sieht man mindestens vier davon.",
        "Jeder Satellit funkt ständig dasselbe: wo er gerade ist und wie spät es auf seiner Atomuhr ist. Dein Handy fängt das nur auf. Deshalb funktioniert GPS auch ohne Internet, nur die Landkarte muss schon am Gerät sein."],
      g(el) {
        const versatz = [0, 0.12, -0.1, 0.06, 0.14, -0.05, -0.12, 0.1, 0, -0.14, 0.08, -0.06]; let ort = -0.5, zeit = 0, anzahl = -1;
        const st = [[16, 96], [38, 142], [20, 206], [70, 226], [318, 20], [300, 60], [326, 120], [302, 176], [318, 222], [262, 230], [84, 14], [250, 12]];
        const s = bild(el, 340, 236, "Zwölf Satelliten kreisen um die Erde, manche sind vom Handy aus zu sehen", `<clipPath id="gps-himmel"><rect width="340" height="236" rx="10"/></clipPath><g clip-path="url(#gps-himmel)"><rect width="340" height="236" class="fnacht"/><g class="voll">${st.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600" class="fc"/>`).join("")}</g><path id="h" class="fb zart"/>
          <circle cx="176" cy="118" r="104" class="ld punktiert"/><path id="l" class="ld dick"/><path id="f" class="lc dick punktiert"/><g id="s"></g>
          <g id="e"><circle cx="176" cy="118" r="54" fill="transparent"/><circle cx="176" cy="118" r="26" class="fb rand"/><path class="fd" d="M160 106q8 -10 18 -6t8 9q-7 7 -16 4t-10 -7ZM176 126q8 -3 12 3t-4 9 -8 -12Z"/><g id="p"><rect x="-7" y="-23" width="14" height="24" rx="3" class="fp rand"/><rect x="-4" y="-19" width="8" height="13" class="fa"/></g></g></g><text id="n" x="34" y="48" class="riesig mitte aufnacht"></text>${T(34, 70, "im Blick", "klein mitte aufnacht")}`);
        const z = zeile(el);
        const mal = () => {
          const ux = Math.sin(ort), uy = -Math.cos(ort), px = 176 + 26 * ux, py = 118 + 26 * uy, da = versatz.map((v, i) => { const w = zeit * 0.07 + (i * Math.PI) / 6 + v, x = 176 + 104 * Math.cos(w), y = 118 + 104 * Math.sin(w); return [x, y, (x - 176) * ux + (y - 118) * uy > 26]; });
          setze($(s, "#p"), { transform: `translate(${px} ${py}) rotate(${(ort * 180) / Math.PI})` });
          setze($(s, "#l"), { d: `M${px - uy * 96} ${py + ux * 96}L${px + uy * 96} ${py - ux * 96}` });
          setze($(s, "#h"), { d: `M${px - uy * 400} ${py + ux * 400}L${px + uy * 400} ${py - ux * 400}l${ux * 400} ${uy * 400}L${px - uy * 400 + ux * 400} ${py + ux * 400 + uy * 400}Z` });
          setze($(s, "#f"), { d: da.filter((d) => d[2]).map(([x, y]) => `M${x.toFixed(1)} ${y.toFixed(1)}L${(px + ux * 14).toFixed(1)} ${(py + uy * 14).toFixed(1)}`).join(""), "stroke-dashoffset": -(zeit * 22) % 70 });
          $(s, "#s").innerHTML = da.map(([x, y, sicht]) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.8)" opacity="${sicht ? 1 : 0.45}">${sat(sicht ? "fa" : "fd")}</g>`).join("");
          const n = da.filter((d) => d[2]).length;
          if (n !== anzahl) { anzahl = n; $(s, "#n").textContent = n; z.innerHTML = `Von hier aus sind gerade <b>${n} Satelliten</b> über dem Horizont. Vier genügen für den Standort.`; }
        };
        const g = $(s, "#e"), dreh = (w) => { ort = w; setze(g, { "aria-valuenow": Math.round((((w * 180) / Math.PI) % 360 + 360) % 360) }); mal(); };
        ziehen(s, g, (x, y) => dreh(Math.atan2(x - 176, 118 - y)));
        setze(g, { tabindex: 0, role: "slider", "aria-label": "Standort auf der Erde", "aria-valuemin": 0, "aria-valuemax": 360 });
        g.addEventListener("keydown", (e) => { const r = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (r) { e.preventDefault(); e.stopPropagation(); dreh(ort + r * 0.15); } });
        dreh(ort); lauf(el, (t) => { zeit = t; mal(); });
        zeile(el, "Zieh das Handy um die Erde. Vereinfacht: Alle Bahnen liegen hier in einer Ebene, der Abstand stimmt ungefähr.");
      },
    },
    {
      h: "Aus Zeit wird Entfernung",
      t: ["Funkwellen sind so schnell wie Licht: rund 300.000 Kilometer pro Sekunde. Weiß dein Handy, wie lange das Signal unterwegs war, kennt es auch die Entfernung zum Satelliten.",
        "Es geht dabei um winzige Zeiten. Ein Satellit direkt über dir ist nur 67 Tausendstelsekunden entfernt. Eine Millionstelsekunde daneben, und das Ergebnis liegt schon um 300 Meter falsch."],
      g(el) {
        // Echte Verhältnisse: Erdradius 6.371 km, Bahnradius 26.571 km
        const R = 6371, O = 26571, k = 40 / R, X = 74, Y = 226; let sx = 0, sy = 0, zeit = 0;
        const s = bild(el, 340, 226, "Ein Satellit wandert vom Himmel über dir bis zum Horizont, die Stoppuhr zeigt die Laufzeit", `<g class="zu"></g>
          <path class="ld punktiert" d="M${X} ${Y - O * k}A${O * k} ${O * k} 0 0 1 ${X + O * k} ${Y}"/><path class="ld" d="M${X} 186H336"/>${T(332, 202, "Horizont", "klein ende")}
          <circle cx="${X}" cy="${Y}" r="40" class="fb rand"/><path class="fd" d="M52 206q10 -12 24 -8t12 12q-8 8 -20 5t-16 -9Z"/>
          <path id="w" class="lb dick punktiert"/><g id="q" class="voll"></g><g transform="translate(${X} 186)"><rect x="-10" y="-34" width="20" height="35" rx="4" class="fl"/><rect x="-7" y="-30" width="14" height="25" class="fgp"/><circle cy="-18" r="4" class="fa"/></g>
          <g id="s">${sat("fa")}</g>
          <rect x="281" y="4" width="12" height="12" class="fd rand"/><path class="lt fett" d="M314 24L320 18"/><circle cx="287" cy="52" r="38" class="fp rand"/><circle cx="287" cy="52" r="31" class="ld dick"/><path id="b" class="la fett"/><text id="t" x="287" y="57" class="mitte fett"></text><text id="m" x="287" y="110" class="mitte fett"></text>`);
        const z = zeile(el);
        const punkte = () => { $(s, "#q").innerHTML = [0, 1, 2].map((i) => { const q = (zeit * 0.6 + i / 3) % 1; return `<circle cx="${(sx + (X - sx) * q).toFixed(1)}" cy="${(sy + (168 - sy) * q).toFixed(1)}" r="5" class="fc rand"/>`; }).join(""); };
        regler(el, { name: "Signal unterwegs", min: 67, max: 86, wert: 72, text: (w) => `${w} ms` }, (w) => {
          const d = w * 299.792, c = grenze((R * R + O * O - d * d) / (2 * R * O), -1, 1), a = Math.acos(c), km = Math.max(20200, Math.round(d / 100) * 100), e = (w / 100) * 2 * Math.PI;
          sx = X + O * k * Math.sin(a); sy = Y - O * k * Math.cos(a);
          setze($(s, "#s"), { transform: `translate(${sx} ${sy})` }); setze($(s, "#w"), { d: `M${sx} ${sy}L${X} 168` });
          setze($(s, "#b"), { d: `M287 21A31 31 0 1 1 ${287 + 31 * Math.sin(e)} ${52 - 31 * Math.cos(e)}` });
          $(s, "#t").textContent = `${w} ms`; $(s, "#m").textContent = `${zahl(km)} km`;
          z.innerHTML = w === 67 ? "Der Satellit steht <b>genau über dir</b>." : w === 86 ? "Der Satellit steht <b>knapp über dem Horizont</b>." : "Je länger das Signal unterwegs ist, desto <b>weiter weg</b> ist der Satellit."; punkte();
        });
        lauf(el, (t) => { zeit = t; punkte(); });
        zeile(el, "Erde und Umlaufbahn sind im richtigen Verhältnis gezeichnet. 1 ms ist eine Tausendstelsekunde.");
      },
    },
    {
      h: "Mehrere Kreise, ein Punkt",
      t: ["Von einem Satelliten weißt du nur, wie weit er weg ist. Du könntest überall auf einem Kreis rundherum sein. Mit dem zweiten bleiben zwei Punkte übrig, mit dem dritten einer.",
        "Im echten Raum sind es Kugeln statt Kreise, und es braucht noch einen vierten Satelliten. Dein Handy hat nämlich keine Atomuhr. Mit dem vierten Signal rechnet es den Fehler der eigenen Uhr heraus."],
      g(el) {
        const p = [190, 104], S = [[66, 50], [288, 66], [146, 212]], an = [true, false, false]; let fehler = 0, ziel = 0, zeit = 0;
        const r = (i) => Math.hypot(p[0] - S[i][0], p[1] - S[i][1]) + fehler;
        const treffen = (i, j) => { const [a, b] = [S[i], S[j]], D = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (r(i) ** 2 - r(j) ** 2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, r(i) ** 2 - u * u)), dx = (b[0] - a[0]) / D, dy = (b[1] - a[1]) / D; return [1, -1].map((v) => [a[0] + u * dx - v * h * dy, a[1] + u * dy + v * h * dx]).sort((m, n) => Math.hypot(m[0] - p[0], m[1] - p[1]) - Math.hypot(n[0] - p[0], n[1] - p[1])); };
        const s = bild(el, 340, 236, "Landkarte mit drei Satelliten zum Antippen und ihren Entfernungskreisen", `<clipPath id="gps-karte"><rect width="340" height="236" rx="10"/></clipPath><g clip-path="url(#gps-karte)"><rect width="340" height="236" class="fd"/>
          <path class="lp sehrfett" d="M-6 150Q80 168 128 128T236 128T350 96M214 -6Q236 60 214 122T196 242"/><path class="fp" d="M22 176q18 -14 44 -4t26 20 -22 24 -50 2 2 -42ZM262 176h22v16h-22ZM290 168h16v24h-16ZM264 200h34v12h-34ZM118 40h20v14h-20ZM142 34h14v20h-14ZM232 24h16v16h-16Z"/>
          ${S.map(([x, y], i) => `<circle id="k${i}" cx="${x}" cy="${y}" class="l${"abc"[i]} fett"/>`).join("")}<path id="v" class="fl"/>
          <g id="o"></g><g id="d"><path class="fa rand voll" d="M0 0C-13 -18 -15 -25 -15 -31a15 15 0 0 1 30 0C15 -25 13 -18 0 0Z"/><circle cy="-31" r="6" class="fp"/></g></g>
          ${S.map(([x, y], i) => `<g class="sat" aria-label="Satellit ${i + 1}" transform="translate(${x} ${y})"><circle r="28" fill="transparent"/><g class="sg">${sat("f" + "abc"[i])}</g></g>`).join("")}`);
        const z = zeile(el);
        const mal = () => {
          const da = [0, 1, 2].filter((i) => an[i]), n = da.length, krumm = Math.abs(fehler) > 1;
          S.forEach((_, i) => { setze($(s, `#k${i}`), { r: r(i), opacity: an[i] ? 1 : 0 }); setze($$(s, ".sg")[i], { opacity: an[i] ? 1 : 0.5 }); });
          let o = "", v = "";
          if (n === 1) { const w = zeit * 0.5 + 0.7, i = da[0]; o = [0, 2.1, 4.2].map((q) => ort2(S[i][0] + r(i) * Math.cos(w + q), S[i][1] + r(i) * Math.sin(w + q))).join(""); }
          if (n === 2) o = treffen(...da).map(([x, y]) => ort2(x, y)).join("");
          if (n === 3 && krumm) v = `M${[[0, 1], [1, 2], [0, 2]].map(([i, j]) => treffen(i, j)[0].map((q) => q.toFixed(1)).join(" ")).join("L")}Z`;
          $(s, "#o").innerHTML = o; setze($(s, "#v"), { d: v || "M0 0" }); setze($(s, "#d"), { transform: `translate(${p[0]} ${p[1]})`, opacity: n === 3 && !krumm ? 1 : 0 });
        };
        const ort2 = (x, y) => x < 10 || x > 330 || y < 10 || y > 226 ? "" : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" class="fp rand"/>${T(x.toFixed(1), (y + 5).toFixed(1), "?", "mitte fett")}`;
        const sag = () => { const n = an.filter(Boolean).length; z.innerHTML = n === 3 && ziel ? "Die Handyuhr geht jetzt vor, alle Entfernungen sind zu lang. Die Kreise treffen sich <b>nicht mehr in einem Punkt</b>." : ["Ohne Signal weiß das Handy <b>gar nichts</b>. Tipp auf einen Satelliten.", "Du bist <b>irgendwo auf dem Kreis</b>. Tipp auf den nächsten Satelliten.", "Es bleiben <b>zwei Punkte</b>. Einer fehlt noch.", "Nur <b>ein Punkt</b> passt zu allen dreien."][n]; };
        tippbar(s, ".sat", (i) => { an[i] = !an[i]; mal(); sag(); });
        knopf(el, "Handyuhr falsch stellen", (kn) => { ziel = ziel ? 0 : 16; if (ruhig()) fehler = ziel; if (ziel) an.fill(true); kn.textContent = ziel ? "Uhrfehler herausrechnen" : "Handyuhr falsch stellen"; mal(); sag(); });
        sag(); lauf(el, (t) => { zeit = t; fehler = Math.abs(ziel - fehler) < 0.05 ? ziel : fehler + (ziel - fehler) * 0.12; mal(); });
        zeile(el, "Flach gezeichnet. Im echten Raum braucht es für die Uhr einen vierten Satelliten.");
      },
    },
    {
      h: "Ohne Einstein geht es daneben",
      t: ["Die Uhren in den Satelliten gehen ein bisschen schneller als unsere, rund 38 Millionstelsekunden pro Tag. Das liegt an der Relativitätstheorie: Die schwächere Schwerkraft oben macht sie schneller, das hohe Tempo der Satelliten bremst sie nur ein wenig.",
        "Klingt nach nichts, wären in Entfernung aber gut elf Kilometer Fehler am Tag. Deshalb sind die Uhren von vornherein so eingestellt, dass sie das ausgleichen."],
      g(el) {
        let tage = 1, art = 0;
        const s = bild(el, 340, 208, "Du stehst links, der Fehler in der gemessenen Entfernung wird jeden Tag größer", `<g class="zu"></g>
          <path class="fd" d="M-4 150Q40 104 92 126T190 116T282 108T344 120V160H-4Z"/><path class="ld punktiert" id="f"/><g transform="translate(58 30)"><g transform="scale(1.250)">${sat("fa")}</g></g>
          <circle cx="126" cy="32" r="24" class="fp rand"/>${[0, 3, 6, 9].map((h) => `<path class="lt" transform="translate(126 32) rotate(${h * 30})" d="M0 -20V-16"/>`).join("")}<path class="lt dick" d="M126 32V21M126 32L134 37"/>${T(158, 28, "Uhr im Satelliten", "klein")}<text id="u" x="158" y="46" class="fett"></text>
          <g><path class="fp rand" d="M104 152V136H128V152Z"/><path class="fc rand" d="M99 138L116 124L133 138Z"/><path class="fp rand" d="M226 152V130H248V152Z"/><path class="fc rand" d="M221 132L237 118L253 132Z"/><path class="fb rand" d="M160 152L170 122L180 152ZM178 152L186 130L194 152ZM300 152L309 126L318 152ZM66 152L74 130L82 152Z"/></g>
          <path class="lt sehrfett" d="M-4 158H344"/><path class="lp punktiert" d="M-4 158H344"/>${[0, 20, 40, 60, 80].map((k) => `<path class="lt" d="M${34 + k * 3.4} 164V174"/>${T(34 + k * 3.4, 190, k ? `${k} km` : "Du", `klein mitte ${k ? "" : "fett"}`)}`).join("")}
          <g transform="translate(34 154)"><circle cy="-37" r="7" class="fp rand"/><path class="fb rand" d="M-8 -12V-22Q-8 -29 0 -29T8 -22V-12ZM-7 -12H7V0H2V-9H-2V0H-7Z"/></g><path id="l" class="la fett"/><g id="p"><path class="fa rand voll" d="M0 0C-16 -22 -18 -30 -18 -38a18 18 0 0 1 36 0C18 -30 16 -22 0 0Z"/><circle cy="-38" r="7" class="fp"/></g>`);
        const z = zeile(el);
        const mal = () => {
          const km = art ? 0 : tage * 38e-6 * 299792, x = 34 + km * 3.4;
          setze($(s, "#p"), { transform: `translate(${x} ${km ? 154 : 116})` }); setze($(s, "#l"), { d: `M34 158H${x}` }); setze($(s, "#f"), { d: `M66 44L${x} ${km ? 96 : 60}` });
          $(s, "#u").textContent = art ? "geht gleich schnell" : tage ? `geht ${tage * 38} µs vor` : "geht noch richtig";
          z.innerHTML = art ? "Die Satellitenuhren sind von vornherein so eingestellt, dass sie das ausgleichen. Der Punkt bleibt <b>bei dir</b>." : tage ? `Die Entfernung wäre um rund <b>${zahl(km, 0)} Kilometer</b> falsch.` : "Am Anfang stimmt noch alles.";
        };
        wahl(el, ["Ohne Ausgleich", "Mit Ausgleich"], (i) => { art = i; mal(); });
        regler(el, { name: "Vergangene Zeit", min: 0, max: 7, wert: 1, text: (w) => `${w} ${w === 1 ? "Tag" : "Tage"}` }, (w) => { tage = w; mal(); });
        zeile(el, "Vereinfacht: Gezeigt ist der Fehler in der Entfernung zum Satelliten, nicht am Standort selbst. 1 µs ist eine Millionstelsekunde.");
      },
    },
  ],
  paare: [["Atomuhr", "Sitzt im Satelliten und gibt die Zeit vor"], ["Laufzeit", "Daraus wird die Entfernung berechnet"], ["Vierter Satellit", "Mit ihm fällt der Fehler der Handyuhr weg"], ["Relativitätstheorie", "Der Grund, warum Uhren oben schneller gehen"]],
  merk: "Satelliten funken Ort und Uhrzeit. Aus der Laufzeit der Signale berechnet dein Handy die Entfernungen, und aus vier Entfernungen den eigenen Standort.",
  frage: { f: "Wozu braucht es den vierten Satelliten?", a: ["Als Ersatz, falls einer ausfällt", "Um den Fehler der Handyuhr herauszurechnen", "Damit das Signal stärker wird"], r: 1, w: "Drei würden für Länge, Breite und Höhe reichen. Weil die Handyuhr zu ungenau ist, kommt als vierte Unbekannte die Zeit dazu." },
  quellen: [["NIST: Measure Your Location Using GPS", "https://www.nist.gov/node/1875741"], ["GPS.gov: How GPS Works", "https://www.gps.gov/multimedia/poster/poster.txt"], ["Scientific American: How do GPS devices work?", "https://www.scientificamerican.com/article/how-do-gps-devices-work/"], ["Plus Maths: Einstein und die GPS-Uhren", "https://plus.maths.org/content/recognising-place-gps-has-our-lives"], ["Laufzeiten und Kilometerfehler: eigene Rechnung mit Lichtgeschwindigkeit", ""]],
};
