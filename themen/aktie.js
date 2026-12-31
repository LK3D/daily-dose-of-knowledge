import { $, $$, bild, zeile, regler, wahl, lauf, setze, tippbar, wuerfel, ruhig, zahl, grenze, T } from "../grafik.js";

export const karte = {
  id: "aktie", kat: "geld", titel: "Was ist eine Aktie?", kurz: "Aktie",
  deckel: `<path class="fl" d="M136 24H156V80H136Z"/><path class="fb rand" d="M20 92V58L70 92V58L120 92V58L170 92V130H120V168H20Z"/><path class="lt" d="M70 92V168M120 92V130M20 92H170M20 130H120"/><rect x="130" y="138" width="54" height="42" class="fa rand"/><rect x="142" y="150" width="12" height="16" class="fp"/><rect x="161" y="150" width="12" height="16" class="fp"/>`,
};

export default {
  einstieg: "Mit einer Aktie gehört dir ein kleines Stück einer Firma, in guten und in schlechten Zeiten. Was dieses Stück wert ist, machen Käufer und Verkäufer untereinander aus.",
  schaetz: { f: "Eine Aktie verliert die Hälfte ihres Werts. Um wie viel Prozent muss sie steigen, damit sie wieder dort ist, wo sie war?", min: 0, max: 200, schritt: 5, r: 100, e: "%", w: "Aus 100 Euro sind 50 geworden. Von 50 zurück auf 100 ist eine Verdopplung, also plus 100 Prozent." },
  schritte: [
    {
      h: "Ein kleines Stück vom Ganzen",
      t: ["Eine Firma braucht Geld, etwa für neue Maschinen. Sie kann es sich ausborgen. Oder sie teilt sich in viele gleiche Anteile und verkauft sie. So ein Anteil heißt Aktie, und wer eine kauft, wird Miteigentümer.",
        "Das bringt Rechte: Meist darf man einmal im Jahr bei der Hauptversammlung mitstimmen. Und wird Gewinn ausgeschüttet, steht einem ein Teil davon zu. Wie viel, hängt davon ab, wie viele Stücke man hat."],
      g(el) {
        const mein = Array.from({ length: 20 }, (_, i) => i === 7), X = (i) => 40 + (i % 5) * 52, Y = (i) => 84 + Math.floor(i / 5) * 25;
        const s = bild(el, 340, 200, "Fabrik aus zwanzig Stücken", `<path class="fl" d="M266 20H284V70H266Z"/><g class="rauch"><circle cx="286" cy="12" r="7" class="fd rand voll"/><circle cx="302" cy="9" r="9" class="fd rand voll"/></g><path class="fb rand" d="M40 84${[0, 1, 2, 3, 4].map((i) => `V54L${92 + i * 52} 84`).join("")}Z"/>${mein.map((_, i) => `<g class="a"><rect x="${X(i)}" y="${Y(i)}" width="52" height="25" class="rand"/><rect x="${X(i) + 9}" y="${Y(i) + 6}" width="13" height="13"/><rect x="${X(i) + 30}" y="${Y(i) + 6}" width="13" height="13"/></g>`).join("")}<path class="lt fett" d="M22 186H318"/>`);
        const z = zeile(el);
        const mal = () => {
          $$(s, ".a").forEach((g, i) => { const [r, a, b] = g.children; setze(r, { class: `${mein[i] ? "fa" : "fd"} rand` }); [a, b].forEach((f) => setze(f, { class: mein[i] ? "fc" : "fp" })); });
          const n = mein.filter(Boolean).length;
          z.innerHTML = n ? `Du hast <b>${n} von 20 Aktien</b>: ${n * 5}&nbsp;% der Stimmen und ${n * 5}&nbsp;% vom ausgeschütteten Gewinn.` : "Dir gehört noch nichts von der Firma.";
        };
        tippbar(s, ".a", (i) => { mein[i] = !mein[i]; mal(); }); mal();
        zeile(el, "Tipp auf Stücke der Fabrik. Echte Firmen haben viel mehr Aktien.");
      },
    },
    {
      h: "Den Kurs machen Käufer und Verkäufer",
      t: ["An der Börse treffen sich Leute, die kaufen, und Leute, die verkaufen wollen. Wollen mehr kaufen, steigt der Kurs. Wollen mehr verkaufen, fällt er, bis sich beide Seiten wieder die Waage halten.",
        "Dahinter stecken Erwartungen. Wer glaubt, dass die Firma bald mehr verdient, zahlt heute mehr. Eine schlechte Nachricht kann den Kurs drücken, noch bevor sich im Betrieb irgendetwas geändert hat."],
      g(el) {
        const wer = wuerfel(23), N = 80; let p = 100, ziel = 100, vor = 0, rest = 0, sch = 0, alt = null;
        const h = Array.from({ length: N }, () => (p += (wer() - 0.5) * 3 + (100 - p) * 0.2)), y = (v) => 100 - (v - 60) * 1.08;
        const mensch = (f) => `<path class="lt fett" d="M-2 0L6 -18L15 -38M12 0L6 -18M14 -36L-3 -37"/><circle cx="19" cy="-49" r="7.500" class="f${f} rand voll"/><path class="l${f} sehrfett" d="M7 -20L14 -35"/>`;
        const s = bild(el, 340, 222, "Seilziehen zwischen Verkäufern und Käufern, darüber der Kurs", `<rect x="6" y="6" width="328" height="102" rx="6" class="fgp rand"/><path class="ld punktiert" d="M12 ${y(100)}H328"/><path id="l" class="lt dick"/><circle id="pu" r="5" class="fc rand voll"/><text id="t" x="16" y="30" class="mittel fett hof"></text>${T(8, 130, "Verkäufer", "klein")}${T(332, 130, "Käufer", "klein ende")}<path class="lt fett" d="M6 214H334"/><path class="ld" d="M170 206V222"/><g id="z"><path id="se" class="lt dick"/><g id="v"></g><g id="k"></g><path class="fc rand" d="M-7 -44H7L4 -20L0 -26L-4 -20Z"/></g>`);
        const z = zeile(el), z2 = zeile(el);
        const mal = () => {
          const k = 4 + grenze(Math.round((ziel - p) / 8), -2, 2), v = 8 - k, reihe = (n, f) => Array.from({ length: n }, (_, i) => `<g transform="translate(${20 + i * 18} 0)">${mensch(f)}</g>`).join("");
          if (k !== alt) {
            alt = k; $(s, "#k").innerHTML = reihe(k, "b"); $(s, "#v").innerHTML = `<g transform="scale(-1 1)">${reihe(v, "a")}</g>`; setze($(s, "#se"), { d: `M${-(20 + v * 18)} -37H${20 + k * 18}` });
            z.innerHTML = k > 4 ? "Mehr Käufer als Verkäufer: Der Kurs <b>steigt</b>." : k < 4 ? "Mehr Verkäufer als Käufer: Der Kurs <b>fällt</b>." : "Beide Seiten sind gleich stark: Der Kurs <b>pendelt</b>.";
          }
          setze($(s, "#z"), { transform: `translate(${170 + sch} 212)` });
          setze($(s, "#l"), { d: `M${h.map((w, i) => `${(14 + i * 3.8).toFixed(1)} ${y(w).toFixed(1)}`).join("L")}` }); setze($(s, "#pu"), { cx: 14 + (N - 1) * 3.8, cy: y(h[N - 1]) });
          $(s, "#t").textContent = `${zahl(h[N - 1])} €`;
        };
        const weiter = (dt) => { sch += ((alt - 4) * 9 - sch) * Math.min(1, dt * 3); for (rest += dt; rest > 0.1; rest -= 0.1) { p += (ziel - p) * 0.035 + (wer() - 0.5) * 1.8; h.shift(); h.push(p); } };
        wahl(el, ["Ruhe", "Erfolg", "Panne"], (i) => {
          ziel = i === 1 ? Math.min(132, p + 32) : i ? Math.max(68, p - 32) : p;
          z2.innerHTML = ["Gerade gibt es keine Nachrichten.", "Nachricht: Das neue Produkt verkauft sich bestens.", "Nachricht: Ein Produkt muss zurückgerufen werden."][i];
          if (ruhig()) { mal(); weiter(4); } mal();
        });
        lauf(el, (t) => { weiter(t - vor); vor = t; mal(); });
      },
    },
    {
      h: "Gewinn ist möglich, Verlust auch",
      t: ["Verdienen kann man auf zwei Arten: Der Kurs steigt, und du verkaufst teurer, als du gekauft hast. Oder die Firma zahlt eine Dividende, also einen Teil vom Gewinn. Versprochen ist sie nicht, sie kann auch ausfallen.",
        "Genauso kann der Kurs fallen. Im schlimmsten Fall ist der ganze Einsatz weg. Und Verluste sind zäh: Nach einem Minus von 50 Prozent braucht es ein Plus von 100 Prozent, um wieder am Anfang zu stehen."],
      g(el) {
        let k = 14, d = 0; const B = 190, H = 7;
        const s = bild(el, 340, 204, "Zehn Aktien als Münztürme mit Linie beim Kaufpreis", `<g id="g" class="duenn"></g><path class="lt dick" d="M10 ${B}H330"/><path class="lt dick punktiert" d="M8 ${B - 10 * H}H332"/><text id="t" x="14" y="28" class="gross"></text>${T(328, 26, "gekauft um 100 €", "klein ende")}`);
        const z = zeile(el);
        const mal = () => {
          const w = 10 * k + 10 * d, u = w - 100;
          $(s, "#g").innerHTML = Array.from({ length: 10 }, (_, i) => { const x = 22 + i * 30, m = (j, f) => `<rect x="${x}" y="${B - (j + 1) * H}" width="25" height="${H}" rx="2.500" class="${f} rand"/>`; return `${k < 10 ? `<rect x="${x}" y="${B - 10 * H}" width="25" height="${(10 - k) * H}" class="leer"/>` : ""}${Array.from({ length: k }, (_, j) => m(j, j < 10 ? "fc" : "fb")).join("")}${d ? m(k + 0.4, "fa") : ""}`; }).join("");
          $(s, "#t").textContent = `${w} €`;
          z.innerHTML = `${k ? (k > 9 ? `Wert ${10 * k} Euro${d ? " und 10 Euro Dividende" : ""}. ` : "") : "Die Aktien sind wertlos. "}${u ? `<b>${u > 0 ? "Plus" : "Minus"} ${Math.abs(u)} Euro</b>${d && k < 10 ? ", Dividende eingerechnet" : ""}.` : "Du bist genau <b>bei null</b>."}${k && k < 10 ? ` Zurück auf 10 Euro müsste der Kurs um ${zahl((10 / k - 1) * 100)} % steigen.` : ""}`;
        };
        regler(el, { name: "Kurs einer Aktie", min: 0, max: 20, wert: 14, text: (w) => `${w} €` }, (w) => { k = w; mal(); });
        wahl(el, ["Ohne Dividende", "Mit Dividende"], (i) => { d = i; mal(); });
        zeile(el, "Beispiel: zehn Aktien um je 10 Euro, Dividende 1 Euro je Aktie.");
      },
    },
    {
      h: "Nicht alle Eier in einen Korb",
      t: ["Steckt alles in einer einzigen Firma und die geht pleite, trifft dich das voll. Verteilt auf viele Firmen ist es nur ein kleiner Teil. Das heißt Streuung. Fonds machen das mit vielen Aktien auf einmal.",
        "Ein Schutz vor allem ist das nicht. Kursverluste lassen sich nie ganz ausschließen, und fällt die ganze Börse, fallen auch viele Körbe gemeinsam. Wie es weitergeht, weiß vorher niemand."],
      g(el) {
        const s = bild(el, 340, 214, "Körbe mit zwölf Eiern", `<g id="g"></g>`), z = zeile(el); let n = 1, weg = [];
        const ei = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="14" class="fp rand"/>`, platsch = (x, y) => `<path class="fp rand" d="M${x - 17} ${y}q2 -7 10 -5q6 -6 12 -1q10 -2 11 5q-3 6 -11 4q-8 5 -13 0q-8 2 -9 -3Z"/><circle cx="${x}" cy="${y - 1}" r="4.500" class="fc rand voll"/>`;
        const korb = (w, h) => `<path class="fgp" d="M${-w / 2} ${-h}H${w / 2}L${w * 0.38} 0H${-w * 0.38}Z"/><path class="fb rand" d="M${-w / 2} ${-h}H${w / 2}L${w * 0.38} 0H${-w * 0.38}Z"/><path class="lt" d="M${-w * 0.46} ${-h * 0.66}H${w * 0.46}M${-w * 0.42} ${-h * 0.33}H${w * 0.42}"/>`;
        const auf = {
          1: { w: 150, h: 58, o: [[170, 200]], e: [[-34, -92], [-11, -96], [11, -96], [34, -92], [-46, -68], [-23, -72], [0, -74], [23, -72], [46, -68], [-23, -108], [0, -114], [23, -108]].sort((a, b) => a[1] - b[1]), k: [[-120, -2], [-80, -4], [-40, 0], [0, -3], [40, -1], [80, -4], [120, -2], [-100, -20], [-60, -22], [60, -22], [100, -20], [-20, -22]] },
          4: { w: 70, h: 40, o: [0, 1, 2, 3].map((i) => [44 + i * 84, 170]), e: [[0, -62], [-13, -46], [13, -46]], k: [[-20, -2], [18, -4], [0, -18]] },
          12: { w: 44, h: 28, o: Array.from({ length: 12 }, (_, i) => [32 + (i % 6) * 55, 92 + Math.floor(i / 6) * 100]), e: [[0, -34]], k: [[0, -3]] },
        };
        const sag = () => { const b = weg.filter(Boolean).length; z.innerHTML = !b ? "Jeder Korb ist eine Firma. Tipp einen an, dann geht sie pleite." : `${n === 1 ? "Die einzige Firma ist" : `${b} von ${n} Firmen ${b === 1 ? "ist" : "sind"}`} pleite: <b>${zahl((100 * b) / n)} %</b> vom Einsatz sind weg.`; };
        wahl(el, ["1 Korb", "4 Körbe", "12 Körbe"], (i) => {
          n = [1, 4, 12][i]; weg = Array(n).fill(false); const a = auf[n];
          $(s, "#g").innerHTML = a.o.map(([x, y]) => `<g class="kb" transform="translate(${x} ${y})"><rect x="${-a.w / 2 - 3}" y="${-a.h - (n === 1 ? 74 : 40)}" width="${a.w + 6}" height="${a.h + (n === 1 ? 80 : 48)}" fill="transparent"/><g>${a.e.map(([u, v]) => ei(u, v)).join("")}${korb(a.w, a.h)}</g><g display="none"><g transform="translate(0 ${-(a.h * 0.78 + a.w * 0.22) / 2}) rotate(165) translate(0 ${a.h * 0.4})" opacity=".35">${korb(a.w * 0.8, a.h * 0.8)}</g>${a.k.map(([u, v]) => platsch(u, v)).join("")}</g></g>`).join("");
          tippbar(s, ".kb", (j) => { weg[j] = !weg[j]; const [, h, k] = $$(s, ".kb")[j].children; setze(h, { display: weg[j] ? "none" : "inline" }); setze(k, { display: weg[j] ? "inline" : "none" }); sag(); });
          sag();
        });
        zeile(el, "Vereinfachtes Beispiel, keine Anlageempfehlung.");
      },
    },
  ],
  paare: [["Aktie", "ein Anteil an einer Firma"], ["Dividende", "ausgeschütteter Teil des Gewinns"], ["Kurs", "ergibt sich aus Angebot und Nachfrage"], ["Streuung", "Einsatz auf viele Firmen verteilen"]],
  merk: "Eine Aktie ist ein Anteil an einer Firma. Ihr Kurs entsteht aus Angebot und Nachfrage. Er kann steigen, fallen und im schlimmsten Fall bei null landen.",
  frage: { f: "Warum steigt der Kurs einer Aktie?", a: ["Weil mehr Leute kaufen als verkaufen wollen", "Weil die Firma den Preis neu festgelegt hat", "Weil Aktien mit der Zeit immer teurer werden"], r: 0, w: "Der Kurs entsteht an der Börse zwischen Käufern und Verkäufern. Die Firma selbst bestimmt ihn nicht." },
  quellen: [["Erste Bank und Sparkasse: Aktien", "https://www.sparkasse.at/investments/service-wissen/produktwissen/aktien"], ["Raiffeisen Capital Management: Finanzwissen Aktien", "https://wissen.raiffeisen.at/resources/rbg/microsites/finanzwissen/infografik_finanzwissen_aktien.pdf"], ["Deutsche Börse: Aktien, an Unternehmen teilhaben", "https://live.deutsche-boerse.com/einstieg/aktien-an-unternehmen-teilhaben"], ["Beispiele und Prozentwerte: eigene Rechnung", ""]],
};
