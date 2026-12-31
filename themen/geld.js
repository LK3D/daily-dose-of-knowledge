import { $, $$, bild, zeile, regler, knopf, lauf, setze, tippbar, zahl, grenze, T } from "../grafik.js";

const euro = (n) => zahl(n).replace(/\s/g, "."); // Tausenderpunkt wie im Text

export const karte = {
  id: "geld", kat: "geld", titel: "Woher kommt neues Geld?", kurz: "Neues Geld",
  deckel: `<g transform="rotate(-12 92 86)"><rect x="16" y="42" width="152" height="86" rx="6" class="fb rand"/><circle cx="92" cy="85" r="26" class="fp rand"/><rect x="26" y="52" width="24" height="12" class="fp"/><rect x="134" y="106" width="24" height="12" class="fp"/></g><circle cx="134" cy="136" r="44" class="fgp"/><circle cx="134" cy="136" r="44" class="fc rand"/><path class="lt sehrfett" d="M134 114V158M112 136H156"/>`,
};

export default {
  einstieg: "Stell dir vor, die Bank gibt dir einen Kredit, und niemand auf der Welt hat deshalb einen Euro weniger. So entsteht ein großer Teil unseres Geldes.",
  schaetz: { f: "Wie viel vom Geld im Euroraum war im Februar 2017 Bargeld, also Scheine und Münzen?", min: 0, max: 100, schritt: 0.5, r: 9.5, e: "%", w: "Es waren 9,5 Prozent der Geldmenge M3. Rund 85 Prozent waren Guthaben, also Zahlen in den Computern der Banken." },
  schritte: [
    {
      h: "Das meiste Geld ist nur eine Zahl",
      t: ["Geld gibt es in zwei Formen. Bargeld sind Scheine und Münzen. Buchgeld ist das Guthaben auf deinem Konto. Zahlst du mit der Karte, wandert kein Schein, es wird nur eine Zahl umgebucht.",
        "Beim Bankomaten tauschst du die eine Form in die andere. Am Konto wird es weniger, in der Geldbörse mehr. Neues Geld entsteht dabei nicht, die Summe bleibt gleich."],
      g(el) {
        const s = bild(el, 340, 190, "Handy mit Kontostand, Bankomat und Geldbörse", `
          <rect x="10" y="22" width="84" height="150" rx="11" class="fl"/><rect x="16" y="34" width="72" height="122" rx="3" class="fgp"/><circle cx="52" cy="164" r="4" class="fgp"/>${T(52, 62, "Konto", "klein mitte")}<text id="k" x="52" y="92" class="mittel fett mitte"></text><rect x="24" y="108" width="56" height="10" rx="5" class="fd"/><rect id="ba" x="24" y="108" height="10" rx="5" class="fb"/>
          <rect x="116" y="12" width="92" height="166" rx="7" class="fd rand"/><rect x="127" y="24" width="70" height="42" rx="4" class="fnacht"/><path class="lp dick" d="M136 38H176M136 50H162"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${133 + (i % 3) * 21}" y="${74 + Math.floor(i / 3) * 14}" width="16" height="10" rx="2" class="fp rand"/>`).join("")}<g id="aus"><rect x="136" y="112" width="52" height="34" class="fa rand"/><circle cx="162" cy="131" r="8" class="fp rand"/></g><rect x="126" y="106" width="72" height="9" rx="4" class="fl"/>
          <g id="n"></g><path class="fgp" d="M226 112H330V166Q330 174 322 174H234Q226 174 226 166Z"/><path class="fc rand" d="M226 112H330V166Q330 174 322 174H234Q226 174 226 166Z"/><path class="lt" d="M232 120H324"/><rect x="302" y="132" width="28" height="20" rx="5" class="fc rand"/><circle cx="312" cy="142" r="4" class="fl"/>${T(262, 150, "Bar", "klein mitte aufc")}`);
        const z = zeile(el);
        regler(el, { name: "Abheben", min: 0, max: 500, schritt: 50, wert: 150, text: (w) => `${w} €` }, (w) => {
          const n = w / 50;
          $(s, "#k").textContent = `${500 - w} €`; setze($(s, "#ba"), { width: (56 * (500 - w)) / 500 }); setze($(s, "#aus"), { opacity: n ? 1 : 0 });
          $(s, "#n").innerHTML = Array.from({ length: n }, (_, i) => `<g transform="translate(278 150) rotate(${n > 1 ? -20 + (40 * i) / (n - 1) : 0})"><rect x="-19" y="-122" width="38" height="110" class="fa rand"/><circle cy="-94" r="9" class="fp rand"/></g>`).join("");
          z.innerHTML = `Am Konto ${500 - w}, in der Börse ${w}. Zusammen sind es immer <b>500 Euro</b>.`;
        });
      },
    },
    {
      h: "Beim Kredit entsteht neues Geld",
      t: ["Viele glauben, die Bank verleiht einfach, was andere angespart haben. So läuft es nicht. Vergibt sie einen Kredit, schreibt sie dir den Betrag am Konto gut. Dieses Guthaben hat es vorher nicht gegeben.",
        "Geschenkt ist es nicht. Im selben Moment entsteht deine Schuld in gleicher Höhe. In den Büchern der Bank stehen beide nebeneinander, und jeder neue Kredit macht beide Seiten länger."],
      g(el) {
        const k = [["Anna", 1000, "kauft ein Rad"], ["Emir", 5000, "baut eine Küche ein"], ["Resi", 10000, "braucht ein Auto"], ["Tom", 20000, "deckt das Dach neu"]]; let n = 0;
        const s = bild(el, 340, 216, "Aufgeschlagenes Buch der Bank mit Schulden links und Guthaben rechts", `<path class="fl" d="M8 14H332V170H8Z"/><path class="fp rand" d="M14 12Q92 2 170 16V164Q92 150 14 160Z"/><path class="fp rand" d="M326 12Q248 2 170 16V164Q248 150 326 160Z"/>${T(92, 32, "Schulden", "mitte fett")}${T(248, 32, "Guthaben", "mitte fett")}${[0, 1, 2, 3].map((i) => `<path class="ld" d="M26 ${68 + i * 26}H156M184 ${68 + i * 26}H314"/>`).join("")}<g id="r"></g><g id="st"><path class="fc rand" d="M0 0L6 -16L44 -54L56 -42L18 -4Z"/><path class="fl" d="M0 0L6 -16L18 -4Z"/></g><text id="t" x="170" y="204" class="gross mitte"></text>`);
        const z = zeile(el);
        const mal = () => {
          const a = k.slice(0, n), x = k[n - 1];
          $(s, "#r").innerHTML = a.map(([w, b], i) => { const y = 63 + i * 26, neu = i === n - 1; return `${neu ? `<rect x="22" y="${y - 16}" width="138" height="21" rx="3" class="fa"/><rect x="180" y="${y - 16}" width="138" height="21" rx="3" class="fb"/>` : ""}${T(28, y, w, neu ? "aufa" : "")}${T(154, y, euro(b), `ende ${neu ? "aufa" : ""}`)}${T(186, y, w, neu ? "aufb" : "")}${T(312, y, euro(b), `ende ${neu ? "aufb" : ""}`)}`; }).join("");
          setze($(s, "#st"), { opacity: n < 4 ? 1 : 0, transform: `translate(272 ${60 + n * 26}) scale(1 -1)` });
          $(s, "#t").textContent = `Neues Geld: ${euro(a.reduce((m, [, b]) => m + b, 0))} €`;
          z.innerHTML = x ? `${x[0]} ${x[2]}. Die Bank schreibt <b>${euro(x[1])} Euro</b> gut, und ebenso viel als Schuld.` : "Noch ist das Buch leer. Vergib den ersten Kredit.";
        };
        knopf(el, "Kredit vergeben", (b) => { n = (n + 1) % 5; b.textContent = n === 4 ? "Von vorne" : "Kredit vergeben"; mal(); }); mal();
        zeile(el, "Vereinfachtes Beispiel, Beträge in Euro.");
      },
    },
    {
      h: "Beim Zurückzahlen verschwindet es",
      t: ["Zahlst du eine Rate, werden dein Guthaben und deine Schuld kleiner. Beides wird ausgebucht. Das Geld, das beim Kredit entstanden ist, löst sich also mit jeder Rate wieder auf.",
        "Die Zinsen kommen dazu, sie sind der Preis für den Kredit. Ob es insgesamt mehr Geld wird, hängt davon ab, was überwiegt: neue Kredite oder Tilgungen. Wie bei einer Badewanne mit offenem Abfluss."],
      g(el) {
        let zu = 6, ab = 3, L = 0.45, vor = 0;
        const s = bild(el, 340, 216, "Badewanne: Kredite fließen zu, Tilgungen fließen ab", `<clipPath id="geld-wanne"><path d="M52 72H288Q286 150 262 164H78Q54 150 52 72Z"/></clipPath><rect id="rein" y="46" class="fb"/><path class="fd rand" d="M52 72H288Q286 150 262 164H78Q54 150 52 72Z"/><g clip-path="url(#geld-wanne)"><path id="w" class="fb"/><g id="m"></g><rect id="rein2" y="40" class="fb"/></g><path class="lt fett" d="M40 72H300M52 72Q54 150 78 164H262Q286 150 288 72"/><path class="fl" d="M88 164H108L104 178H92ZM232 164H252V180H232Z"/><rect id="raus" y="180" class="fb"/>
          <path class="lt sehrfett" d="M24 200V34Q24 22 38 22H84Q96 22 96 36V44"/><path class="lt dick" d="M54 8H78M66 8V20"/>${T(116, 34, "neue Kredite")}${T(222, 200, "Tilgungen", "ende")}<text id="t" x="170" y="0" class="mittel mitte fett hof"></text>`);
        const mal = (t = 0) => {
          const y = 164 - L * 86, d = (x) => (x ? 2 + x * 1.5 : 0), f = 2 * Math.sin(t * 2);
          setze($(s, "#w"), { d: `M40 ${y + f}Q105 ${y - 3 - f} 170 ${y}T300 ${y - f}V170H40Z` });
          setze($(s, "#rein"), { x: 96 - d(zu) / 2, width: d(zu), height: 26 }); setze($(s, "#rein2"), { x: 96 - d(zu) / 2, width: d(zu), height: Math.max(0, y - 40) }); setze($(s, "#raus"), { x: 242 - d(ab) / 2, width: d(ab), height: 36 });
          $(s, "#m").innerHTML = Array.from({ length: Math.round(L * 12) }, (_, i) => `<circle cx="${(84 + ((i * 73 + t * 7) % 176)).toFixed(1)}" cy="${(152 - ((i * 37) % 100) / 100 * Math.max(0, L * 86 - 26)).toFixed(1)}" r="8" class="fc rand voll"/>`).join("");
        };
        const z = zeile(el);
        const sag = () => { z.innerHTML = zu > ab ? "Mehr neue Kredite als Tilgungen: Die Geldmenge <b>wächst</b>." : zu < ab ? "Mehr Tilgungen als neue Kredite: Die Geldmenge <b>schrumpft</b>." : "Zufluss und Abfluss sind gleich: Die Geldmenge <b>bleibt</b>."; };
        regler(el, { name: "Neue Kredite", min: 0, max: 10, wert: 6, text: (w) => (w ? `${w} pro Tag` : "keine") }, (w) => { zu = w; sag(); });
        regler(el, { name: "Tilgungen", min: 0, max: 10, wert: 3, text: (w) => (w ? `${w} pro Tag` : "keine") }, (w) => { ab = w; sag(); });
        lauf(el, (t) => { L = grenze(L + (zu - ab) * (t - vor) * 0.025, 0.06, 0.94); vor = t; mal(t); });
        zeile(el, "Schematisch.");
      },
    },
    {
      h: "Drei Bremsen, eine davon schwach",
      t: ["Unbegrenzt geht das nicht. Den Leitzins setzt die Zentralbank. Erhöht sie ihn, werden Kredite teurer, und weniger Leute wollen einen. Außerdem trägt die Bank das Risiko: Fallen Raten aus, macht sie Verlust. Also prüft sie genau.",
        "Dazu kommen Vorschriften der Bankenaufsicht und die Mindestreserve. Banken müssen ein Prozent bestimmter Einlagen bei der Zentralbank liegen haben. Viel bremst sie nicht, denn die Zentralbank stellt das nötige Geld in der Regel bereit."],
      g(el) {
        const v = [["Leitzins", 21, "Kredite werden teurer, die Nachfrage sinkt."], ["Risiko", 21, "Die Bank rechnet mit Ausfällen und sagt öfter Nein."], ["Reserve", 4, "Nur ein Prozent bestimmter Einlagen. Der Fluss wird kaum dünner."]], zu = [0, 0, 0], X = [104, 170, 236];
        const s = bild(el, 340, 200, "Rohr von der Bank zum Haus mit drei Ventilen", `<g class="zu"></g><path class="fb rand" d="M4 94L34 72L64 94Z"/><path class="fd rand" d="M8 94H60V150H8Z"/><path class="lt sehrfett" d="M18 102V142M34 102V142M50 102V142"/><path class="fl" d="M2 150H66V158H2Z"/><path class="fc rand" d="M276 96L306 70L336 96Z"/><path class="fd rand" d="M281 96H331V158H281Z"/><rect x="299" y="130" width="15" height="28" class="fp rand"/><rect x="290" y="104" width="13" height="13" class="fp rand"/><rect x="310" y="104" width="13" height="13" class="fp rand"/>
          <rect x="60" y="110" width="221" height="34" class="fgp"/><g id="m"></g><path class="lt fett" d="M60 109H281M60 145H281"/>${v.map(([n], i) => `<g class="v"><rect x="${X[i] - 32}" y="26" width="64" height="152" fill="transparent"/><rect x="${X[i] - 7}" y="110" width="14" height="0" class="fa rand t"/><path class="lt fett" d="M${X[i]} 108V74"/><g class="r" transform="translate(${X[i]} 58)"><circle r="20" class="fd rand"/><path class="lt dick" d="M-20 0H20M0 -20V20"/><circle r="5" class="fl"/></g>${T(X[i], 168, n, "klein mitte")}</g>`).join("")}`);
        const z = zeile(el, "Alles offen: Kredite fließen ungehindert.");
        let n = 11;
        const mal = (i) => {
          $$(s, ".v").forEach((g, j) => { setze($(g, ".t"), { height: zu[j] ? v[j][1] : 0, opacity: zu[j] ? 1 : 0 }); setze($(g, ".r"), { transform: `translate(${X[j]} 58) rotate(${zu[j] ? 45 : 0})` }); setze($(g, ".r").firstElementChild, { class: `${zu[j] ? "fa" : "fd"} rand` }); });
          n = 11 - zu[0] * 4 - zu[1] * 4 - zu[2];
          if (i != null) z.innerHTML = zu[i] ? `<b>${v[i][0]}:</b> ${v[i][2]}` : zu.some(Boolean) ? "Eine Bremse gelöst, es fließt wieder mehr." : "Alles offen: Kredite fließen ungehindert.";
        };
        lauf(el, (t) => { $(s, "#m").innerHTML = Array.from({ length: n }, (_, i) => `<circle cx="${(66 + (((i * 209) / n + t * 34) % 209)).toFixed(1)}" cy="137" r="5.500" class="fc rand voll"/>`).join(""); });
        tippbar(s, ".v", (i) => { zu[i] = 1 - zu[i]; mal(i); }); mal();
        zeile(el, "Schematisch. Tipp auf die Räder, um zu bremsen.");
      },
    },
  ],
  paare: [["Buchgeld", "Guthaben auf dem Konto"], ["Kredit", "lässt ein neues Guthaben entstehen"], ["Tilgung", "lässt Guthaben und Schuld verschwinden"], ["Leitzins", "macht Kredite teurer oder billiger"]],
  merk: "Neues Geld entsteht vor allem, wenn Banken Kredite vergeben und den Betrag gutschreiben. Mit jeder Rate verschwindet es wieder.",
  frage: { f: "Du bekommst 5.000 Euro Kredit aufs Konto. Woher kommt dieses Geld?", a: ["Die Bank hat es dir neu gutgeschrieben", "Es wurde anderen Sparern abgebucht", "Die Zentralbank hat Scheine dafür gedruckt"], r: 0, w: "Die Bank trägt dein Guthaben und deine Schuld gleichzeitig ein. Niemand sonst hat deshalb weniger am Konto." },
  quellen: [["Deutsche Bundesbank: Wie entsteht Geld? Teil II, Buchgeld", "https://www.bundesbank.de/de/service/schule-und-bildung/erklaerfilme/wie-entsteht-geld-teil-ii-buchgeld-613628"], ["Deutsche Bundesbank: Monatsbericht April 2017, Geldschöpfung", "https://www.bundesbank.de/resource/blob/614448/c0acb63e33120467bbb3615c63dc7e1a/mL/2017-04-%20%20%20geldschoepfungsprozess-data.pdf"], ["Planet Wissen: Wie neues Geld in die Welt kommt", "https://www.planet-wissen.de/gesellschaft/wirtschaft/geld/pwiewieneuesgeldindieweltkommt100.html"], ["Europäische Zentralbank: Mindestreserve", "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me/html/minimum_reserve_req.de.html"]],
};
