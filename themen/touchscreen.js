import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, grenze, zahl, T } from "../grafik.js";

export const karte = {
  id: "touchscreen", kat: "technik", titel: "Wie spürt ein Touchscreen den Finger?", kurz: "Touchscreen",
  deckel: `<rect x="34" y="14" width="96" height="172" rx="16" class="fl"/><rect x="43" y="30" width="78" height="136" rx="4" class="fp"/><path class="ld dick" d="M62 30V166M82 30V166M102 30V166M43 56H121M43 82H121M43 108H121M43 134H121"/><circle cx="82" cy="82" r="32" class="la fett"/><circle cx="82" cy="82" r="18" class="fa"/><path class="fc rand" d="M76 92Q70 72 86 70Q96 70 102 84L118 116L152 118Q176 122 178 144L182 186H118L88 130Q80 112 76 92Z"/>`,
};

const P = 38, X0 = 18, Y0 = 16; // Gitter im dritten Schritt: Abstand der Leitungen und Ursprung

export default {
  einstieg: "Eine glatte Glasscheibe ohne einen einzigen Knopf, und trotzdem weiß das Handy ziemlich genau, wo dein Finger ist. Drücken musst du dafür gar nicht.",
  schaetz: { f: "Ein Full-HD-Bild hat über zwei Millionen Bildpunkte. Wie viele Messpunkte für den Finger hat das Google Nexus 5, ein älteres Handy?", min: 0, max: 2000, schritt: 5, r: 405, e: "Messpunkte", w: "27 mal 15 sind 405. Mehr braucht es nicht, denn die Stellen dazwischen rechnet das Handy aus." },
  schritte: [
    {
      h: "Unter dem Glas liegt ein Gitter",
      t: ["Zwischen Glas und Bild stecken zwei hauchdünne Schichten mit elektrischen Leitungen, eine längs, eine quer. Sie sind oft aus durchsichtigem, leitendem Material, und du siehst sie nicht.",
        "Wo sich zwei Leitungen kreuzen, ist ein Messpunkt. Beim Google Nexus 5, einem älteren Handy, sind es 27 mal 15, also 405, im Abstand von rund vier Millimetern. Zieh die Schichten auseinander."],
      g(el) {
        const q = (u, v) => `${(10 + 164 * u + 52 * (1 - v)).toFixed(1)} ${(54 * v).toFixed(1)}`, platte = (k, m = "") => `<path class="${k}" d="M${q(0, 0)}L${q(1, 0)}L${q(1, 1)}L${q(0, 1)}Z"${m}/>`;
        const kachel = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const u = 0.07 + (i % 4) * 0.23, v = 0.14 + Math.floor(i / 4) * 0.42; return `<path class="f${"abcp"[(i * 3) % 4]}" d="M${q(u, v)}L${q(u + 0.17, v)}L${q(u + 0.17, v + 0.3)}L${q(u, v + 0.3)}Z"/>`; }).join("");
        const reihe = (n, f) => Array.from({ length: n }, (_, i) => f((i + 0.5) / n)).join("");
        const s = bild(el, 340, 214, "Schichten eines Touchscreens, auseinandergezogen", `
          <g class="e">${platte("fnacht rand")}<g class="voll">${kachel}</g>${T(236, 34, "Bildschirm")}</g>
          <g class="e">${platte("fgp rand", ' fill-opacity=".45"')}<path class="lb dick" d="${reihe(5, (v) => `M${q(0, v)}L${q(1, v)}`)}"/>${T(236, 34, "Leitungen quer", "klein")}</g>
          <g class="e">${platte("fgp rand", ' fill-opacity=".45"')}<path class="la dick" d="${reihe(9, (u) => `M${q(u, 0)}L${q(u, 1)}`)}"/>${T(236, 34, "Leitungen längs", "klein")}</g>
          <g class="e">${platte("fd rand", ' fill-opacity=".5"')}<path class="lp dick" d="M${q(0.12, 0.62)}L${q(0.3, 0.2)}M${q(0.2, 0.7)}L${q(0.36, 0.3)}"/>${T(236, 34, "Glas")}</g>`);
        const z = zeile(el);
        regler(el, { name: "Auseinanderziehen", min: 0, max: 100, wert: 70, text: (w) => (w < 15 ? "zusammen" : w < 70 ? "ein Stück" : "ganz") }, (w) => {
          const d = 2 + w * 0.46, u = 107 + 1.5 * d;
          $$(s, ".e").forEach((g, i) => { setze(g, { transform: `translate(0 ${(u - i * d - 27).toFixed(1)})`, opacity: i === 1 || i === 2 ? grenze((w - 4) / 22, 0, 1) : 1 }); setze($(g, "text"), { opacity: d > 20 || i === 3 ? 1 : 0 }); if (d <= 20) setze($(g, "text"), { y: 34 }); });
          z.innerHTML = w < 15 ? "Zusammengebaut siehst du nur das Bild." : "Zwei Schichten Leitungen, eine <b>längs</b> und eine <b>quer</b>.";
        });
        zeile(el, "Schematisch. In echt ist alles hauchdünn und durchsichtig.");
      },
    },
    {
      h: "Der Finger zapft das Feld an",
      t: ["An jeder Kreuzung baut eine Leitung ein schwaches elektrisches Feld auf, die andere empfängt es. Ein Teil dieses Feldes reicht durch das Glas nach oben.",
        "Dein Körper leitet Strom. Kommt der Finger nahe, landet ein Teil des Feldes bei ihm statt bei der zweiten Leitung. Es kommt weniger an, und genau das misst der Chip. Druck spielt keine Rolle."],
      g(el) {
        const s = bild(el, 340, 214, "Feldlinien zwischen zwei Leitungen, von oben kommt ein Finger", `<g class="zu"></g><rect x="8" y="128" width="246" height="30" class="fd rand"/>${T(16, 148, "Glas", "klein")}<g id="l"></g><rect x="62" y="160" width="44" height="12" rx="3" class="fa rand"/><rect x="158" y="160" width="44" height="12" rx="3" class="fb rand"/>${T(84, 192, "sendet", "klein mitte")}${T(180, 192, "empfängt", "klein mitte")}<g id="f"><path class="fc rand" d="M-25 -170V-26A25 25 0 0 0 25 -26V-170Z"/><path class="fp rand" d="M-13 -60V-44Q0 -34 13 -44V-60Z" opacity=".9"/></g><rect x="284" y="20" width="32" height="150" rx="5" class="fp rand"/><rect id="m" x="284" width="32" rx="5" class="fb rand"/>${T(300, 192, "Messwert", "klein mitte")}`);
        const z = zeile(el), n = 8;
        regler(el, { name: "Abstand zum Glas", min: 0, max: 20, wert: 9, text: (w) => (w ? `${zahl(w / 2, w % 2 ? 1 : 0)} mm` : "berührt") }, (w) => {
          const y = 127 - w * 4.4; let da = 0; setze($(s, "#f"), { transform: `translate(132 ${y})` });
          $(s, "#l").innerHTML = Array.from({ length: n }, (_, i) => {
            const h = 14 + i * 13.5, a = 100 - i * 5, b = 164 + i * 5, gipfel = 160 - h * 0.98;
            if (gipfel > y + 1) { da++; return `<path class="la" d="M${a} 160C${a - i} ${160 - h * 1.3} ${b + i} ${160 - h * 1.3} ${b} 160"/>`; }
            const e = 114 + (i - 1) * 2.6, k = Math.max(y - 4 - (n - i) * 1.5, y - 16); return `<path class="lc dick" d="M${a} 160C${a - i} ${160 - h * 0.7} ${e - 4} ${y + 26} ${Math.min(e, 128)} ${k}"/>`;
          }).join("");
          const H = (150 * (da + 2)) / (n + 2); setze($(s, "#m"), { y: 170 - H, height: H });
          z.innerHTML = da === n ? "Das Feld kommt <b>ungestört</b> an." : w ? `Der Finger fängt schon <b>${n - da} von ${n}</b> Linien ab.` : `Berührt: Der Finger fängt <b>${n - da} von ${n}</b> Linien ab.`;
        });
        zeile(el, "Schematisch und stark vergrößert.");
      },
    },
    {
      h: "Zwischen den Linien wird gerechnet",
      t: ["Eine Fingerkuppe ist breiter als der Abstand der Leitungen. Also spüren sie mehrere Kreuzungen zugleich, die nächste am stärksten. Aus dem Verhältnis rechnet das Handy die genaue Stelle aus.",
        "Weil jede Kreuzung einzeln gemessen wird, gehen auch mehrere Finger auf einmal. Nur zu nahe dürfen sie einander nicht kommen. Tipp ins Gitter oder zieh seitlich darüber."],
      g(el) {
        const F = [[3.35, 2.4], [6.7, 3.55]]; let zwei = 0, w = null;
        const s = bild(el, 340, 222, "Gitter aus Leitungen, auf dem du tippen und ziehen kannst", `<rect width="340" height="222" rx="8" class="fgp"/>${Array.from({ length: 9 }, (_, i) => `<path class="lb" d="M${X0 + i * P} 4V218"/>`).join("")}${Array.from({ length: 6 }, (_, j) => `<path class="lc" d="M4 ${Y0 + j * P}H336"/>`).join("")}<g id="g"></g>`);
        const z = zeile(el);
        const mal = () => {
          const da = zwei ? F : F.slice(0, 1), wert = [];
          for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) { const v = Math.max(...da.map(([x, y]) => Math.max(0, 1 - ((x - i) ** 2 + (y - j) ** 2) / 1.9) ** 1.5)); wert.push([i, j, Math.round(v * 40) / 40]); }
          const eins = !zwei || Math.hypot(F[0][0] - F[1][0], F[0][1] - F[1][1]) < 2;
          const mitte = (f) => { let a = 0, b = 0, c = 0; wert.forEach(([i, j, v]) => { if (f(i, j)) { a += v * i; b += v * j; c += v; } }); return [a / c, b / c]; };
          const nah = (i, j) => Math.hypot(i - F[0][0], j - F[0][1]) <= Math.hypot(i - F[1][0], j - F[1][1]);
          const m = eins ? [mitte(() => true)] : [mitte(nah), mitte((i, j) => !nah(i, j))], px = ([x, y]) => [X0 + x * P, Y0 + y * P];
          $(s, "#g").innerHTML = `${da.map((f) => { const [x, y] = px(f); return `<circle cx="${x}" cy="${y}" r="31" class="fd rand" fill-opacity=".6"/>`; }).join("")}<g class="voll">${wert.map(([i, j, v]) => `<circle cx="${X0 + i * P}" cy="${Y0 + j * P}" r="${(2.5 + 11 * v).toFixed(1)}" class="${v ? "fa" : "fl"}"/>`).join("")}</g>${m.map((f) => { const [x, y] = px(f).map((k) => +k.toFixed(1)); return `<path class="lp" style="stroke-width:7" d="M${x - 14} ${y}h28M${x} ${y - 14}v28"/><path class="lt" style="stroke-width:3" d="M${x - 14} ${y}h28M${x} ${y - 14}v28"/>`; }).join("")}`;
          const t = ([x, y]) => `Spalte <b>${zahl(x + 1, 1)}</b>, Reihe <b>${zahl(y + 1, 1)}</b>`;
          z.innerHTML = zwei && eins ? "Zu eng beisammen: Das Gitter hält sie für <b>einen Finger</b>." : `Berechnet: ${m.map(t).join(" und ")}`;
        };
        // Tippen und seitlich ziehen gehört der Grafik, senkrecht wischen scrollt weiter die Seite.
        s.style.touchAction = "pan-y"; s.style.cursor = "crosshair"; s.style.outline = "none"; setze(s, { tabindex: 0 });
        const halt = new Map(), hin = (i, e) => { const r = s.getBoundingClientRect(), k = 340 / r.width; F[i] = [grenze(((e.clientX - r.left) * k - X0) / P, 0, 8), grenze(((e.clientY - r.top) * k - Y0) / P, 0, 5)]; mal(); };
        s.addEventListener("pointerdown", (e) => {
          if (halt.size && !zwei) w.nimm(1);
          const r = s.getBoundingClientRect(), k = 340 / r.width, x = ((e.clientX - r.left) * k - X0) / P, y = ((e.clientY - r.top) * k - Y0) / P;
          const i = (zwei ? [0, 1] : [0]).filter((n) => ![...halt.values()].includes(n)).sort((a, b) => Math.hypot(F[a][0] - x, F[a][1] - y) - Math.hypot(F[b][0] - x, F[b][1] - y))[0];
          if (i === undefined) return;
          halt.set(e.pointerId, i); try { s.setPointerCapture(e.pointerId); } catch { /* egal */ } hin(i, e);
        });
        s.addEventListener("pointermove", (e) => { if (halt.has(e.pointerId)) hin(halt.get(e.pointerId), e); });
        for (const n of ["pointerup", "pointercancel"]) s.addEventListener(n, (e) => halt.delete(e.pointerId));
        s.addEventListener("keyup", () => { s.style.outline = ""; }); s.addEventListener("blur", () => { s.style.outline = "none"; });
        s.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); F[0] = [grenze(F[0][0] + d[0], 0, 8), grenze(F[0][1] + d[1], 0, 5)]; mal(); });
        w = wahl(el, ["1 Finger", "2 Finger"], (i) => { zwei = i; mal(); });
        zeile(el, "Das Kreuz ist die berechnete Stelle. Vereinfachtes Beispiel.");
      },
    },
    {
      h: "Für Wolle ist das Display blind",
      t: ["Erkannt wird nur, was Strom leitet und nahe genug ist. Ein dicker Wollhandschuh leitet nicht und hält den Finger auf Abstand. Am Messpunkt ändert sich fast nichts.",
        "Ein einfacher Eingabestift braucht deshalb eine leitende Spitze. Auch dicke Handschuhe funktionieren nur, wenn ihre Fingerspitzen Strom leiten. Wie fest du drückst, ist dabei egal."],
      g(el) {
        const X = [46, 128, 212, 294], tief = [0, 0, 0, 0]; let dran = -1, seit = 0, jetzt = 0;
        const dinge = [`<path class="fc rand" d="M-20 -100V-20A20 20 0 0 0 20 -20V-100Z"/><path class="fp rand" d="M-10 -50V-36Q0 -28 10 -36V-50Z"/>`, `<path class="fb rand" d="M-27 -92V-27A27 27 0 0 0 27 -27V-92Z"/><path class="lt" d="M-27 -30Q-13 -22 0 -30T27 -30M-27 -46Q-13 -38 0 -46T27 -46M-27 -62Q-13 -54 0 -62T27 -62M-18 -14Q-9 -8 0 -14T18 -14"/><rect x="-31" y="-104" width="62" height="18" rx="5" class="fp rand"/>`, `<path class="fl" d="M-3 -12L0 0L3 -12Z"/><path class="fp rand" d="M-9 -28L-4 -10H4L9 -28Z"/><rect x="-9" y="-104" width="18" height="76" class="fd rand"/><path class="lt dick" d="M9 -96H16V-62"/>`, `<circle cy="-9" r="9" class="fl"/><rect x="-7" y="-104" width="14" height="90" rx="4" class="fa rand"/><rect x="-7" y="-34" width="14" height="6" class="fp rand"/>`];
        const s = bild(el, 340, 226, "Vier Dinge über einem Display", `<rect x="4" y="150" width="332" height="42" rx="10" class="fl"/><rect x="14" y="154" width="312" height="14" rx="3" class="fnacht" stroke="none"/><g id="w"></g>${X.map((x, i) => `<g class="o"><rect x="${x - 40}" y="8" width="80" height="212" class="fgp" opacity="0"/><g class="d">${dinge[i]}</g>${T(x, 216, ["Finger", "Wolle", "Kuli", "Touchstift"][i], "klein mitte")}</g>`).join("")}`);
        const z = zeile(el), g = $$(s, ".o"), mal = () => g.forEach((k, i) => setze($(k, ".d"), { transform: `translate(${X[i]} ${(122 + 30 * tief[i]).toFixed(1)})` }));
        const welle = () => { const t = jetzt - seit; $(s, "#w").innerHTML = dran < 0 || (dran !== 0 && dran !== 3) ? "" : `<rect x="${X[dran] - 30}" y="154" width="60" height="14" class="fa"/>${[0, 0.5].map((v) => { const p = (t * 0.8 + v) % 1; return `<path class="la dick" opacity="${(1 - p).toFixed(2)}" d="M${X[dran] - 22 - p * 20} ${150 - p * 8}Q${X[dran]} ${140 - p * 26} ${X[dran] + 22 + p * 20} ${150 - p * 8}"/>`; }).join("")}`; };
        lauf(el, (t) => { jetzt = t; tief.forEach((v, i) => { const h = i === dran ? 1 : 0; tief[i] = Math.abs(h - v) < 0.01 ? h : v + (h - v) * 0.16; }); mal(); welle(); });
        const nimm = (i) => {
          dran = i; seit = jetzt; if (matchMedia("(prefers-reduced-motion: reduce)").matches) tief.forEach((_, k) => { tief[k] = k === i ? 1 : 0; }); mal(); welle();
          z.innerHTML = ["<b>Erkannt:</b> Der Körper leitet und zapft das Feld an.", "<b>Nichts:</b> Wolle leitet nicht, und der Finger ist zu weit weg.", "<b>Nichts:</b> Plastik leitet nicht, und die Spitze ist winzig.", "<b>Erkannt:</b> Die weiche Spitze leitet, so wie der Finger."][i];
        };
        tippbar(s, ".o", nimm); mal(); z.innerHTML = "<b>Was erkennt das Display?</b> Tipp eines der vier Dinge an.";
      },
    },
  ],
  paare: [["Messpunkt", "Kreuzung von zwei Leitungen"], ["Elektrisches Feld", "wird vom Finger teilweise abgezapft"], ["Berechnete Stelle", "liegt meist zwischen den Leitungen"], ["Wollhandschuh", "leitet nicht und schafft Abstand"]],
  merk: "Unter dem Glas liegt ein unsichtbares Gitter. Dein Finger zapft an mehreren Kreuzungen das elektrische Feld an, und daraus rechnet das Handy die Stelle aus.",
  frage: { f: "Warum reagiert das Display nicht auf dicke Wollhandschuhe?", a: ["Wolle leitet nicht, und der Finger ist zu weit weg", "Wolle drückt zu weich und zu breit auf das Glas", "Wolle hält die Wärme des Fingers vom Glas fern"], r: 0, w: "Gemessen wird weder Druck noch Wärme, sondern wie stark ein leitender Körper das elektrische Feld verändert." },
  quellen: [["Le u. a.: A Smartphone Prototype for Touch Interaction on the Whole Device Surface (Nexus 5: 27 mal 15 Messpunkte)", "https://www.medien.ifi.lmu.de/pubdb/publications/pub/le2017asmartphone/le2017asmartphone.pdf"], ["Mouser: Resistive and Capacitive Touch Technology", "https://www.mouser.com/applications/touch_touchscreen_technology/"], ["Microchip: Surface Sensor Design", "https://onlinedocs.microchip.com/oxy/GUID-A8A0085D-58D1-4E41-A07D-B93BFDE11AFE-en-US-4/GUID-69FF5E85-92B6-41AD-B363-1058F826A57D.html"], ["HowStuffWorks: Multi-touch Systems", "https://electronics.howstuffworks.com/iphone2.htm"], ["Wikipedia: Capacitive sensing", "https://en.wikipedia.org/wiki/Capacitive_sensors"], ["PubNub: Capacitive Touch Sensors Demystified", "https://www.pubnub.com/blog/capacitive-touch-sensors-demystified/"]],
};
