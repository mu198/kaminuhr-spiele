"use strict";
// Die Bilder des Spiels, alle im Feld 1000 x 750.
// teile: von hinten nach vorn. Ein Text ist fester Hintergrund, ein Objekt kann sich aendern:
//   wo      Trefferflaeche [Mitte x, Mitte y, Breite/2, Hoehe/2]
//   ist     Satz, wenn jemand darauf tippt und dort nichts anders ist
//   normal  so sieht es sonst aus
//   anders  [Bild, Satz] fuer „Zwei Bilder“
//   quatsch [Bild, Satz] fuer „Ein Bild“: etwas, das nicht hierher passt

const F = n => (+n).toFixed(1);
// Emoji: x = Mitte, y = Unterkante, g = Groesse
function e(name, x, y, g, { spiegeln, drehen } = {}) {
  const t = (spiegeln ? `translate(${2 * x} 0) scale(-1 1) ` : "") + (drehen ? `rotate(${drehen} ${x} ${y - g / 2})` : "");
  return `<g${t ? ` transform="${t}"` : ""}><svg x="${F(x - g / 2)}" y="${F(y - g * .95)}" width="${g}" height="${g}" viewBox="0 0 32 32">${window.BILDER[name]}</svg></g>`;
}
// Tier aus der Kaminuhr: b = Breite; dazu = Zeichnung im Feld des Tiers (z. B. eine Brille)
function tier(svg, x, y, b, { spiegeln, dazu = "" } = {}) {
  const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number), hoch = b * h / w;
  const s = svg.replace("<svg ", `<svg x="${F(x - b / 2)}" y="${F(y - hoch)}" width="${b}" height="${F(hoch)}" overflow="visible" `).replace(/<\/svg>\s*$/, dazu + "</svg>");
  return spiegeln ? `<g transform="translate(${2 * x} 0) scale(-1 1)">${s}</g>` : s;
}
const schatten = (x, y, b, o = .22) => `<ellipse cx="${x}" cy="${y}" rx="${b}" ry="${F(b * .11)}" fill="#1a0c04" opacity="${o}"/>`;
const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

// Farbverlaeufe stehen einmal im Dokument und gelten fuer alle Bilder
const VERLAEUFE = [
  ["himmel", "#7cc3ee", "#dff2fb"], ["wiese", "#9ccc5a", "#5f9e3c"], ["wieseHell", "#c5df86", "#96c457"], ["meer", "#3f9fcb", "#8fd6e2"], ["sand", "#f6dfa6", "#e4bf78"],
  ["wand", "#dcb98a", "#c99f6c"], ["wandGelb", "#fbeec6", "#f0d797"], ["wandGruen", "#5f8a72", "#456b58"], ["dielen", "#a9703f", "#7d4d28"], ["balken", "#8d5630", "#5f3519"],
  ["feuer", "#ffdf6b", "#f0561d"], ["russ", "#1b100b", "#3d1d10"], ["nacht", "#1c2c58", "#4a659c"], ["tuch", "#ffffff", "#e6e2da"],
].map(([id, a, b]) => `<linearGradient id="v-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join("")
  + `<radialGradient id="v-schein"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient>`;

const BRILLE_EGON = '<path d="M83 29 L118 27 M88 27 h12 v4 q-1 6 -6 6 q-6 0 -6 -6 z M104 26 h12 v4 q-1 6 -6 6 q-6 0 -6 -6 z" fill="#111" stroke="#111" stroke-width="2" stroke-linejoin="round"/><path d="M91 29 l4 0 M107 28 l4 0" stroke="#fff" stroke-width="1.4" opacity=".7"/>';
const MUETZE_CARLO = '<path d="M42 16 L64 11 L70 -6 Z" fill="#c62828"/><circle cx="70" cy="-6" r="3.4" fill="#fff"/>';

// ---------- Kleine Zeichnungen ----------
const dielen = y => `<rect y="${y}" width="1000" height="${750 - y}" fill="url(#v-dielen)"/><path d="${reihe(4, i => `M0 ${y + 26 + i * i * 9 + i * 18} H1000 `)}" stroke="#5a3416" stroke-width="2.500" opacity=".45"/>`;
function sessel(farbe, dunkel) {
  return schatten(150, 648, 135) + `<rect x="58" y="610" width="16" height="36" rx="5" fill="#4a2a14"/><rect x="226" y="610" width="16" height="36" rx="5" fill="#4a2a14"/>
    <path d="M66 600 V420 Q66 372 114 372 H186 Q234 372 234 420 V600 Z" fill="${farbe}"/><path d="M92 540 V432 Q92 398 122 398 H178 Q208 398 208 432 V540 Z" fill="${dunkel}" opacity=".45"/>
    <rect x="70" y="520" width="160" height="56" rx="18" fill="${farbe}"/><path d="M78 572 H222" stroke="${dunkel}" stroke-width="5"/>
    <rect x="30" y="480" width="56" height="140" rx="26" fill="${farbe}"/><rect x="214" y="480" width="56" height="140" rx="26" fill="${farbe}"/>
    <path d="M42 506 q16 -14 32 0 M226 506 q16 -14 32 0" stroke="${dunkel}" stroke-width="5" fill="none"/><rect x="60" y="576" width="180" height="44" fill="${farbe}"/><path d="M60 577 H240" stroke="${dunkel}" stroke-width="4"/>`;
}
const stehlampe = an => schatten(885, 648, 55) + (an ? '<circle cx="885" cy="330" r="190" fill="url(#v-schein)"/>' : "")
  + `<rect x="880" y="350" width="10" height="290" fill="#5a3a22"/><ellipse cx="885" cy="642" rx="44" ry="9" fill="#5a3a22"/><path d="M850 262 H920 L952 366 H818 Z" fill="${an ? "#ffe49a" : "#8d8069"}"/><path d="M818 366 H952" stroke="${an ? "#f0b94a" : "#6c604c"}" stroke-width="7"/>`;
const feuer = '<circle cx="500" cy="540" r="170" fill="url(#v-schein)"/><path d="M420 612 C396 560 436 540 438 492 C466 516 468 540 470 548 C480 510 476 470 508 430 C514 476 546 500 544 548 C556 536 560 520 560 504 C588 540 602 572 580 612 Z" fill="url(#v-feuer)"/><path d="M462 612 C450 580 478 566 482 536 C500 550 502 562 504 570 C514 556 516 546 516 534 C540 560 548 588 534 612 Z" fill="#fff0a8"/>';
const scheite = '<rect x="410" y="604" width="180" height="22" rx="11" fill="#6b3f1f"/><rect x="430" y="588" width="140" height="22" rx="11" fill="#835029" transform="rotate(-7 500 600)"/><circle cx="421" cy="615" r="7" fill="#c9965c"/><circle cx="579" cy="615" r="7" fill="#c9965c"/>';
const ziegel = reihe(9, r => reihe(8, i => { const x = 316 + i * 52 - (r % 2) * 26, y = 326 + r * 36; return `<rect x="${x}" y="${y}" width="48" height="32" rx="3" fill="${["#b5583a", "#a44c30", "#c26848"][(i * 2 + r) % 3]}"/>`; }));
const gemaelde = (inhalt, dreh) => `<g${dreh ? ` transform="rotate(${dreh} 500 132)"` : ""}><rect x="385" y="42" width="230" height="180" rx="5" fill="#8a5a22"/><rect x="393" y="50" width="214" height="164" fill="#d9a441"/><svg x="405" y="62" width="190" height="140" viewBox="0 0 190 140">${inhalt}</svg></g>`;
const BERGE = '<rect width="190" height="140" fill="#a8d8f0"/><circle cx="150" cy="30" r="15" fill="#ffd84a"/><path d="M0 110 L50 34 L92 96 L122 58 L190 120 V140 H0 Z" fill="#7a8fa6"/><path d="M50 34 L36 56 L48 52 L58 60 L66 57 Z M122 58 L111 72 L122 70 L134 73 Z" fill="#fff"/><path d="M0 108 Q60 88 110 112 T190 106 V140 H0 Z" fill="#5f9e3c"/>';
const SCHIFF = '<rect width="190" height="80" fill="#f6c98a"/><circle cx="140" cy="62" r="22" fill="#f0762a"/><rect y="74" width="190" height="66" fill="#2f7fa8"/><path d="M50 92 H122 L108 114 H64 Z" fill="#7a3f1c"/><path d="M84 90 V26 L122 82 H84 M78 84 V38 L54 84 Z" fill="#fff"/>';
const wolke = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".95"><circle cx="0" cy="0" r="30"/><circle cx="36" cy="-14" r="38"/><circle cx="76" cy="0" r="30"/><rect x="0" y="-4" width="78" height="34" rx="17"/></g>`;
const sonne = (x, y, r) => `<g stroke="#ffcf33" stroke-width="9" stroke-linecap="round">${reihe(12, i => { const a = i * Math.PI / 6; return `<path d="M${F(x + Math.cos(a) * r * 1.25)} ${F(y + Math.sin(a) * r * 1.25)} L${F(x + Math.cos(a) * r * 1.6)} ${F(y + Math.sin(a) * r * 1.6)}"/>`; })}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd84a"/>`;
const wanduhr = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8a4a22"/><circle cx="${x}" cy="${y}" r="${r * .84}" fill="#fffaf0"/>${reihe(12, i => `<rect x="${x - 2.5}" y="${y - r * .76}" width="5" height="${r * .14}" fill="#3a2414" transform="rotate(${i * 30} ${x} ${y})"/>`)}<path d="M${x} ${y} L${x} ${y - r * .6}" stroke="#3a2414" stroke-width="5" stroke-linecap="round"/><path d="M${x} ${y} L${x + r * .36} ${y + r * .2}" stroke="#3a2414" stroke-width="8" stroke-linecap="round"/>`;
const vase = (inhalt, farbe) => `${inhalt}<path d="M250 440 H310 Q306 462 322 486 Q336 530 306 548 H254 Q224 530 238 486 Q254 462 250 440 Z" fill="${farbe}"/><path d="M243 492 Q280 506 317 492" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>`;
const strauss = b => e(b, 238, 448, 105, { drehen: -16 }) + e(b, 322, 448, 105, { drehen: 16 }) + e(b, 280, 444, 125);
const haengelampe = farbe => `<circle cx="500" cy="180" r="200" fill="url(#v-schein)" opacity=".7"/><path d="M500 0 V84" stroke="#5a3a22" stroke-width="6"/><path d="M470 84 H530 Q590 110 600 168 H400 Q410 110 470 84 Z" fill="${farbe}"/><ellipse cx="500" cy="169" rx="100" ry="12" fill="#fff3c4"/>`;
const fensterKueche = (innen, vor = "") => `<svg x="702" y="72" width="226" height="250" viewBox="0 0 226 250">${innen}</svg>${vor}<path d="M815 72 V322 M702 190 H928" stroke="#fff" stroke-width="10"/><rect x="702" y="72" width="226" height="250" fill="none" stroke="#fff" stroke-width="14"/>
  <path d="M680 54 H784 Q776 190 696 262 L680 262 Z M950 54 H846 Q854 190 934 262 L950 262 Z" fill="#d9534a"/><path d="M682 246 L696 262 M948 246 L934 262" stroke="#fff" stroke-width="5"/><rect x="664" y="44" width="302" height="14" rx="7" fill="#8a4a22"/><rect x="686" y="322" width="258" height="16" rx="4" fill="#fff"/>`;
const DRAUSSEN_TAG = '<rect width="226" height="250" fill="url(#v-himmel)"/><path d="M0 170 Q70 130 130 165 T226 155 V250 H0 Z" fill="#7fb850"/><circle cx="176" cy="48" r="24" fill="#ffd84a"/>';
const DRAUSSEN_NACHT = '<rect width="226" height="250" fill="url(#v-nacht)"/><path d="M0 170 Q70 130 130 165 T226 155 V250 H0 Z" fill="#24402f"/><path d="M142 34 a26 26 0 1 0 24 37 a22 22 0 0 1 -24 -37 z" fill="#ffe9a0"/><g fill="#fff"><circle cx="40" cy="40" r="3"/><circle cx="84" cy="66" r="3"/><circle cx="60" cy="106" r="2.5"/><circle cx="130" cy="100" r="3"/></g>';
function baum(inhalt) { return `<path d="M168 660 Q196 560 182 420 H262 Q252 560 284 660 Z" fill="#7a4d2a"/><path d="M240 470 Q300 440 350 432" stroke="#7a4d2a" stroke-width="24" fill="none" stroke-linecap="round"/><g fill="#4f9440"><circle cx="110" cy="330" r="92"/><circle cx="222" cy="360" r="104"/><circle cx="316" cy="300" r="84"/><circle cx="160" cy="220" r="98"/><circle cx="262" cy="200" r="92"/></g><g fill="#66ad50"><circle cx="140" cy="206" r="60"/><circle cx="96" cy="310" r="50"/><circle cx="246" cy="180" r="52"/><circle cx="222" cy="336" r="56"/></g>${inhalt}`; }
const APFELPLATZ = [[100, 270], [186, 190], [280, 236], [150, 370], [236, 330]];
const nest = inhalt => `${inhalt}<path d="M352 402 Q360 462 420 462 Q480 462 488 402 Q420 424 352 402 Z" fill="#9a6a36"/><path d="M356 412 L392 452 M380 414 L432 458 M410 418 L456 450 M484 410 L446 456 M456 416 L402 458 M430 418 L376 446" stroke="#6e4720" stroke-width="5" stroke-linecap="round"/>`;
const scheune = tor => `<path d="M90 520 V300 L220 190 L350 300 V520 Z" fill="#b8432f"/><path d="M66 312 L220 178 L374 312" stroke="#6b2a1c" stroke-width="22" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M124 520 V330 M316 520 V330 M156 330 V300 M284 330 V300" stroke="#963323" stroke-width="4"/><rect x="194" y="252" width="52" height="48" fill="#fff"/><rect x="201" y="259" width="38" height="34" fill="#5a2418"/>${tor}`;
const TOR_ZU = '<rect x="158" y="370" width="124" height="150" fill="#8e2f20" stroke="#fff" stroke-width="8"/><path d="M158 370 L282 520 M282 370 L158 520 M220 370 V520" stroke="#fff" stroke-width="7"/>';
const TOR_AUF = '<rect x="158" y="370" width="124" height="150" fill="#3a1a10" stroke="#fff" stroke-width="8"/><path d="M162 520 V478 Q190 456 220 474 Q250 456 278 478 V520 Z" fill="#e6bd4f"/>';
const strandkorb = inhalt => schatten(200, 700, 130) + `<path d="M86 690 V470 Q86 400 156 400 H244 Q314 400 314 470 V690 Z" fill="#d8b071"/><path d="M108 610 V476 Q108 424 160 424 H240 Q292 424 292 476 V610 Z" fill="#f7f3ea"/>${reihe(4, i => `<rect x="${118 + i * 46}" y="428" width="23" height="180" fill="#3f86c6"/>`)}<path d="M80 474 Q84 384 156 384 H244 Q316 384 320 474 Q200 442 80 474 Z" fill="#3f86c6"/><path d="M80 474 Q200 442 320 474" stroke="#fff" stroke-width="7" fill="none"/>${inhalt}<rect x="86" y="606" width="228" height="86" rx="6" fill="#c99c58"/><path d="M86 634 H314 M86 662 H314 M124 606 V692 M162 606 V692 M200 606 V692 M238 606 V692 M276 606 V692" stroke="#a87c3e" stroke-width="4"/>`;
const turm = farbe => `<path d="M768 330 L790 130 H850 L872 330 Z" fill="#fff"/><path d="M785 176 H855 L860 222 H780 Z M774 270 H866 L872 326 H768 Z" fill="${farbe}"/><rect x="792" y="88" width="56" height="44" fill="#ffe58a" stroke="#4a3a30" stroke-width="5"/><path d="M782 90 L820 54 L858 90 Z" fill="${farbe}"/><rect x="780" y="128" width="80" height="10" fill="#4a3a30"/>`;
const sandburg = fahne => schatten(520, 716, 120, .16) + `<path d="M404 716 L424 604 H616 L636 716 Z" fill="#d9ab5c"/><path d="M424 604 V572 H446 V588 H468 V572 H490 V604 Z M550 604 V572 H572 V588 H594 V572 H616 V604 Z" fill="#d9ab5c"/><path d="M478 604 L486 530 H554 L562 604 Z" fill="#e3b96c"/><path d="M482 530 V508 H500 V520 H512 V508 H528 V520 H540 V508 H558 V530 Z" fill="#e3b96c"/><path d="M496 716 V676 Q520 644 544 676 V716 Z" fill="#9a7032"/>${fahne}`;
const FAHNE = '<path d="M520 520 V430" stroke="#6b4a2a" stroke-width="6"/><path d="M523 432 L580 452 L523 474 Z" fill="#d6372c"/>';
const moewe = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 -14 Q-30 -44 0 0 Q30 -44 60 -14 Q30 -22 6 14 Q0 22 -6 14 Q-30 -22 -60 -14 Z" fill="#fff" stroke="#6d7f8c" stroke-width="3"/><path d="M-60 -14 Q-50 -26 -40 -28 L-42 -20 Z M60 -14 Q50 -26 40 -28 L42 -20 Z" fill="#3b4650"/></g>`;
const KUGELN = [[210, 270], [292, 300], [180, 370], [262, 392], [330, 402], [140, 480], [226, 492], [312, 500], [382, 516]];
const christbaum = (spitze, kugel) => schatten(255, 676, 150) + `<rect x="232" y="580" width="46" height="92" fill="#6b4020"/><path d="M196 640 H314 L300 690 H210 Z" fill="#b8432f"/><path d="M255 130 L345 290 H165 Z" fill="#3d9150"/><path d="M255 210 L385 420 H125 Z" fill="#348345"/><path d="M255 330 L430 590 H80 Z" fill="#2b743b"/><path d="M186 282 Q255 312 326 262 M152 396 Q255 442 360 366 M112 552 Q255 600 398 530" stroke="#ffd84a" stroke-width="6" fill="none"/>${kugel}${spitze}`;
const kugeln = (a, b) => KUGELN.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="17" fill="${i % 2 ? a : b}"/><circle cx="${x - 5}" cy="${y - 6}" r="4.500" fill="#fff" opacity=".8"/>`).join("");
const winterfenster = inhalt => `<svg x="560" y="90" width="300" height="290" viewBox="0 0 300 290"><rect width="300" height="290" fill="url(#v-nacht)"/><path d="M0 220 Q80 180 160 214 T300 206 V290 H0 Z" fill="#eef4fb"/>${reihe(22, i => `<circle cx="${(i * i * 37 + i * 61) % 300}" cy="${(i * i * 23 + i * 89) % 205}" r="${3 + i % 3}" fill="#fff"/>`)}${inhalt}</svg><path d="M710 90 V380 M560 220 H860" stroke="#f3e6cf" stroke-width="9"/><rect x="560" y="90" width="300" height="290" fill="none" stroke="#f3e6cf" stroke-width="16"/><rect x="540" y="380" width="340" height="18" rx="5" fill="#f3e6cf"/>`;

// ---------- Die Bilder ----------
const SZENEN = [
  { id: "kamin", name: "Am Kamin", frage: "Hatten Sie früher auch einen Hund oder eine Katze?", teile: [
    `<rect width="1000" height="750" fill="url(#v-wand)"/>${reihe(17, i => `<rect x="${i * 60 + 20}" width="16" height="590" fill="#fff" opacity=".13"/>`)}<rect y="572" width="1000" height="20" fill="#f3e6cf"/>${dielen(590)}`,
    { wo: [500, 132, 125, 100], ist: "Das ist das Gemälde.", normal: gemaelde(BERGE),
      anders: [[gemaelde(SCHIFF), "Auf dem Gemälde ist jetzt ein Schiff."], ["", "Das Gemälde ist weg."]], quatsch: [[gemaelde(BERGE, 180), "Das Gemälde hängt auf dem Kopf!"]] },
    `<rect x="310" y="310" width="380" height="330" fill="#7a3a26"/><svg x="310" y="310" width="380" height="330" viewBox="310 310 380 330">${ziegel}</svg><path d="M390 640 V470 Q390 390 500 390 Q610 390 610 470 V640 Z" fill="url(#v-russ)" stroke="#e0b98a" stroke-width="12"/><rect x="280" y="276" width="440" height="38" rx="5" fill="url(#v-balken)"/><rect x="280" y="276" width="440" height="6" fill="#c08a5a"/>`,
    { wo: [500, 530, 105, 115], ist: "Das ist das Kaminfeuer.", normal: feuer + scheite,
      anders: [[scheite, "Das Feuer ist ausgegangen."]],
      quatsch: [[e("sunflower", 450, 630, 130) + e("sunflower", 552, 630, 130) + e("sunflower", 500, 610, 160), "Im Kamin wachsen Sonnenblumen!"], [e("fish", 500, 620, 170), "Im Kamin schwimmt ein Fisch!"]] },
    '<rect x="280" y="636" width="440" height="22" rx="4" fill="#9b8f84"/><rect x="280" y="636" width="440" height="6" fill="#c9beb2"/>',
    { wo: [345, 220, 62, 68], ist: "Das ist die Uhr.", normal: e("mantelpiece-clock", 345, 284, 120),
      anders: [[e("tulip", 325, 282, 100, { drehen: -8 }) + e("tulip", 368, 282, 100, { drehen: 8 }), "Statt der Uhr stehen da Tulpen."], ["", "Die Uhr ist weg."]],
      quatsch: [[e("womans-boot", 345, 282, 120), "Auf dem Kamin steht ein Stiefel!"], [e("rooster", 345, 282, 130), "Auf dem Kamin steht ein Hahn!"]] },
    { wo: [662, 222, 52, 64], ist: "Das ist die Kerze.", normal: '<circle cx="662" cy="196" r="70" fill="url(#v-schein)"/>' + e("candle", 662, 282, 105),
      anders: [[reihe(3, i => e("candle", 620 + i * 42, 282, 88)), "Jetzt sind es drei Kerzen."]], quatsch: [[e("banana", 662, 282, 105), "Da steht eine Banane statt der Kerze!"]] },
    { wo: [885, 380, 82, 135], ist: "Das ist die Stehlampe.", normal: stehlampe(true), anders: [[stehlampe(false), "Die Lampe ist aus."]],
      quatsch: [[schatten(885, 648, 70) + e("palm-tree", 885, 650, 330), "Im Wohnzimmer wächst eine Palme!"]] },
    { wo: [150, 500, 125, 135], ist: "Das ist der Sessel.", normal: sessel("#b8432f", "#7a2618"),
      anders: [[sessel("#2f6fb0", "#1b4878"), "Der Sessel ist jetzt blau."], [sessel("#b8432f", "#7a2618") + tier(TIERE.dackel(), 150, 536, 200), "Waldi, der Dackel, sitzt im Sessel."]],
      quatsch: [[sessel("#b8432f", "#7a2618") + e("cow", 152, 560, 200), "Im Sessel steht eine Kuh!"], [sessel("#b8432f", "#7a2618") + e("penguin", 150, 546, 160), "Im Sessel sitzt ein Pinguin!"]] },
    '<ellipse cx="520" cy="706" rx="330" ry="36" fill="#b03a3a"/><ellipse cx="520" cy="704" rx="296" ry="28" fill="none" stroke="#f0c98c" stroke-width="5"/>',
    { wo: [410, 664, 140, 70], ist: "Das ist Egon.", normal: tier(TIERE.mopsLiegt(), 410, 722, 270),
      anders: [[tier(TIERE.mopsLiegt(true), 410, 722, 270), "Egon trägt eine Mütze."], ["", "Egon ist weggelaufen."]], quatsch: [[tier(TIERE.mopsLiegt(), 410, 722, 270, { dazu: BRILLE_EGON }), "Egon trägt eine Sonnenbrille!"]] },
    { wo: [690, 630, 85, 90], ist: "Das ist Kater Carlo.", normal: tier(TIERE.carloSitzt(), 690, 714, 150),
      anders: [[tier(TIERE.carloSitzt(), 690, 714, 150, { dazu: MUETZE_CARLO }), "Carlo trägt eine Mütze."], ["", "Kater Carlo ist weg."]],
      quatsch: [[e("octopus", 690, 716, 170), "Da sitzt ein Tintenfisch vor dem Kamin!"]] },
  ] },

  { id: "garten", name: "Im Garten", frage: "Was wuchs bei Ihnen im Garten?", teile: [
    `<rect width="1000" height="520" fill="url(#v-himmel)"/>${wolke(420, 120, .9)}<path d="M0 420 Q250 330 520 410 T1000 380 V600 H0 Z" fill="url(#v-wieseHell)"/><rect y="500" width="1000" height="250" fill="url(#v-wiese)"/>`,
    `<g fill="#fff">${reihe(14, i => `<path d="M${440 + i * 44} 540 V424 L${455 + i * 44} 404 L${470 + i * 44} 424 V540 Z"/>`)}</g><path d="M430 450 H1000 M430 508 H1000" stroke="#fff" stroke-width="13"/><path d="M430 459 H1000 M430 517 H1000" stroke="#c9d6c0" stroke-width="4"/>`,
    { wo: [850, 120, 105, 105], ist: "Das ist die Sonne.", normal: sonne(850, 120, 58), anders: [[sonne(850, 120, 58) + wolke(810, 150, 1.2), "Vor der Sonne ist eine Wolke."]],
      quatsch: [[e("cooking", 850, 215, 200), "Am Himmel hängt eine Bratpfanne!"]] },
    schatten(230, 662, 150),
    { wo: [190, 270, 170, 165], ist: "Das ist der Apfelbaum.", normal: baum(APFELPLATZ.map(([x, y]) => e("red-apple", x, y + 30, 62)).join("")),
      anders: [[baum(""), "Am Baum hängen keine Äpfel mehr."], [baum(APFELPLATZ.map(([x, y]) => e("lemon", x, y + 30, 66)).join("")), "Am Baum hängen jetzt Zitronen."]],
      quatsch: [[baum(APFELPLATZ.map(([x, y]) => e("socks", x, y + 40, 84)).join("")), "Am Baum wachsen Socken!"]] },
    { wo: [420, 392, 80, 78], ist: "Das ist das Vogelnest.", normal: nest(e("hatching-chick", 420, 428, 100)),
      anders: [[nest(e("front-facing-baby-chick", 388, 426, 88) + e("front-facing-baby-chick", 454, 426, 88)), "Jetzt sitzen zwei Küken im Nest."], [nest(""), "Das Nest ist leer."]],
      quatsch: [[nest(e("tropical-fish", 420, 432, 124)), "Im Vogelnest sitzt ein Fisch!"], [nest(e("teapot", 420, 430, 116)), "Im Vogelnest steht eine Teekanne!"]] },
    { wo: [620, 300, 65, 65], ist: "Das ist der Schmetterling.", normal: e("butterfly", 620, 350, 100), anders: [["", "Der Schmetterling ist weggeflogen."], [e("butterfly", 590, 340, 90) + e("butterfly", 680, 290, 90), "Jetzt sind es zwei Schmetterlinge."]],
      quatsch: [['<path d="M596 290 Q592 312 624 326" stroke="#3f5bf0" stroke-width="5" fill="none"/>' + e("balloon", 620, 290, 150) + e("pig", 620, 392, 130), "Ein Schwein fliegt am Luftballon!"]] },
    '<path d="M600 712 Q610 600 790 600 T984 712 Z" fill="#6e4526"/>',
    { wo: [792, 600, 180, 85], ist: "Das sind die Tulpen.", normal: [660, 750, 840, 925].map((x, i) => e("tulip", x, 670 + i % 2 * 14, 140)).join(""),
      anders: [[[660, 750, 840, 925].map((x, i) => e("sunflower", x, 670 + i % 2 * 14, 150)).join(""), "Statt der Tulpen blühen Sonnenblumen."], ["", "Die Tulpen sind weg."]],
      quatsch: [[[660, 750, 840, 925].map((x, i) => e("lollipop", x, 670 + i % 2 * 14, 140, { drehen: 45 })).join(""), "Im Beet wachsen Lutscher!"]] },
    { wo: [400, 655, 135, 68], ist: "Das ist Waldi, der Dackel.", normal: schatten(400, 710, 110) + tier(TIERE.dackel(), 400, 716, 250), anders: [["", "Waldi ist weg."], [schatten(400, 710, 110) + tier(TIERE.dackel(true), 400, 716, 250), "Waldi trägt einen Hut."]],
      quatsch: [[schatten(400, 712, 120) + e("penguin", 400, 718, 190), "Ein Pinguin steht im Garten!"]] },
    { wo: [130, 690, 80, 55], ist: "Das ist der Igel.", normal: e("hedgehog", 130, 736, 110, { spiegeln: true }), anders: [["", "Der Igel ist weg."], [e("snail", 130, 736, 100), "Statt des Igels ist da eine Schnecke."]], quatsch: [[e("cactus", 130, 740, 140), "Da steht ein Kaktus!"]] },
  ] },

  { id: "kaffee", name: "Die Kaffeetafel", frage: "Welchen Kuchen essen Sie am liebsten?", teile: [
    `<rect width="1000" height="750" fill="url(#v-wandGelb)"/>${reihe(9, r => reihe(11, i => `<circle cx="${i * 100 + (r % 2) * 50}" cy="${r * 56 + 20}" r="5" fill="#d99a4a" opacity=".3"/>`))}`,
    { wo: [160, 170, 95, 95], ist: "Das ist die Wanduhr.", normal: wanduhr(160, 170, 86), anders: [["", "Die Wanduhr ist weg."], [e("mantelpiece-clock", 160, 260, 180), "Da hängt eine andere Uhr."]], quatsch: [[e("pizza", 160, 262, 190), "An der Wand hängt eine Pizza!"]] },
    { wo: [500, 110, 115, 90], ist: "Das ist die Lampe.", normal: haengelampe("#d9534a"), anders: [[haengelampe("#3f86c6"), "Die Lampe ist jetzt blau."]],
      quatsch: [['<path d="M500 0 V40" stroke="#5a3a22" stroke-width="6"/>' + e("umbrella", 500, 226, 200), "Statt der Lampe hängt da ein Regenschirm!"]] },
    { wo: [815, 190, 130, 140], ist: "Das ist das Fenster.", normal: fensterKueche(DRAUSSEN_TAG), anders: [[fensterKueche(DRAUSSEN_NACHT), "Draußen ist es Nacht geworden."]],
      quatsch: [[fensterKueche(DRAUSSEN_TAG + `<svg x="22" y="68" width="190" height="190" viewBox="0 0 32 32">${window.BILDER["elephant"]}</svg>`), "Ein Elefant schaut zum Fenster herein!"]] },
    '<path d="M772 560 V372 Q772 350 794 350 H926 Q948 350 948 372 V560 Z" fill="none" stroke="#8a4a22" stroke-width="20"/><path d="M822 356 V560 M898 356 V560" stroke="#8a4a22" stroke-width="12"/>',
    { wo: [860, 450, 85, 88], ist: "Das ist Kater Carlo.", normal: tier(TIERE.carloSitzt(), 860, 560, 178), anders: [["", "Kater Carlo ist weg."], [tier(TIERE.mops(), 846, 580, 260, { spiegeln: true }), "Statt Carlo sitzt da Egon."]],
      quatsch: [[e("frog", 860, 545, 190), "Am Kaffeetisch sitzt ein Frosch!"]] },
    '<path d="M0 530 H1000 V750 H0 Z" fill="url(#v-tuch)"/><path d="M0 530 H1000" stroke="#fff" stroke-width="10"/><path d="M0 660 H1000" stroke="#d9534a" stroke-width="12" opacity=".75"/><path d="M0 684 H1000" stroke="#d9534a" stroke-width="5" opacity=".75"/>' + reihe(10, i => `<path d="M${i * 100 + 50} 710 l14 14 -14 14 -14 -14z" fill="#d9534a" opacity=".75"/>`),
    { wo: [280, 430, 105, 125], ist: "Das sind die Blumen.", normal: vase(strauss("tulip"), "#3f86c6"), anders: [[vase(strauss("sunflower"), "#3f86c6"), "In der Vase sind jetzt Sonnenblumen."], [vase("", "#3f86c6"), "Die Vase ist leer."]],
      quatsch: [[vase([[242, -14], [280, 0], [318, 14]].map(([x, d]) => e("carrot", x, 462, 120, { drehen: d + 135 })).join(""), "#3f86c6"), "In der Vase stecken Möhren!"]] },
    schatten(530, 616, 135, .16) + '<ellipse cx="530" cy="604" rx="138" ry="22" fill="#cfe3ee"/><ellipse cx="530" cy="599" rx="128" ry="17" fill="#fff"/>',
    { wo: [530, 510, 118, 92], ist: "Das ist die Geburtstagstorte.", normal: e("birthday-cake", 530, 610, 215), anders: [[e("shortcake", 530, 610, 180), "Von der Torte ist nur ein Stück übrig."], ["", "Die Torte ist aufgegessen."]],
      quatsch: [[e("running-shoe", 530, 612, 200), "Auf dem Tortenteller liegt ein Schuh!"], [e("hedgehog", 530, 612, 190), "Auf dem Tortenteller sitzt ein Igel!"]] },
    { wo: [110, 585, 85, 70], ist: "Das ist die Teekanne.", normal: schatten(110, 646, 62, .16) + e("teapot", 110, 652, 155), anders: [["", "Die Teekanne ist weg."], [schatten(110, 646, 62, .16) + e("cookie", 110, 650, 115), "Statt der Kanne liegt da ein Keks."]],
      quatsch: [[schatten(110, 646, 55, .16) + e("duck", 110, 652, 160), "Auf dem Tisch steht eine Ente!"]] },
    { wo: [760, 612, 72, 62], ist: "Das ist die Kaffeetasse.", normal: schatten(760, 660, 56, .16) + e("hot-beverage", 760, 668, 125), anders: [[schatten(720, 660, 50, .16) + schatten(830, 660, 50, .16) + e("hot-beverage", 720, 668, 112) + e("hot-beverage", 830, 668, 112), "Jetzt sind es zwei Tassen."], ["", "Die Tasse ist weg."]],
      quatsch: [[e("cactus", 760, 668, 140), "Statt der Tasse steht da ein Kaktus!"]] },
  ] },

  { id: "bauernhof", name: "Auf dem Bauernhof", frage: "Waren Sie schon einmal auf einem Bauernhof?", teile: [
    `<rect width="1000" height="480" fill="url(#v-himmel)"/>${sonne(620, 90, 38)}${wolke(790, 110, .9)}<path d="M0 400 Q280 320 560 400 T1000 370 V560 H0 Z" fill="url(#v-wieseHell)"/><path d="M560 402 Q760 340 1000 372 V500 H480 Z" fill="#e6bd4f"/><rect y="490" width="1000" height="260" fill="url(#v-wiese)"/>`,
    { wo: [220, 430, 95, 90], ist: "Das ist das Scheunentor.", normal: scheune(TOR_ZU), anders: [[scheune(TOR_AUF), "Das Scheunentor steht offen."]], quatsch: [[scheune(TOR_AUF + e("spouting-whale", 220, 522, 124)), "In der Scheune wohnt ein Wal!"]] },
    { wo: [220, 125, 72, 65], ist: "Das ist der Hahn.", normal: e("rooster", 220, 182, 125), anders: [["", "Der Hahn ist weg."], [e("bird", 220, 180, 100), "Statt des Hahns sitzt da ein Vogel."]], quatsch: [[e("penguin", 220, 184, 130), "Auf dem Dach steht ein Pinguin!"]] },
    { wo: [800, 400, 145, 125], ist: "Das ist der Traktor.", normal: schatten(800, 518, 125) + e("tractor", 800, 526, 270), anders: [["", "Der Traktor ist weggefahren."], [schatten(800, 518, 105) + e("bicycle", 800, 528, 220), "Statt des Traktors steht da ein Fahrrad."]],
      quatsch: [[e("sailboat", 800, 526, 280), "Auf der Wiese steht ein Segelboot!"]] },
    { wo: [500, 450, 85, 78], ist: "Das ist das Schaf.", normal: schatten(500, 520, 62) + e("ewe", 500, 526, 150), anders: [["", "Das Schaf ist weg."], [schatten(450, 520, 50) + schatten(565, 520, 50) + e("ewe", 450, 526, 128) + e("ewe", 565, 526, 128), "Jetzt sind es zwei Schafe."]],
      quatsch: [[schatten(500, 520, 75) + e("giraffe", 500, 526, 270), "Eine Giraffe steht auf dem Bauernhof!"]] },
    { wo: [200, 640, 130, 95], ist: "Das ist die Kuh.", normal: schatten(200, 724, 105) + e("cow", 200, 732, 230), anders: [["", "Die Kuh ist weg."], [schatten(200, 724, 90) + e("ewe", 200, 732, 200), "Statt der Kuh steht da ein Schaf."]],
      quatsch: [[schatten(200, 724, 105) + e("cow", 200, 732, 230) + e("top-hat", 126, 640, 78, { drehen: -8 }), "Die Kuh trägt einen Zylinder!"]] },
    '<ellipse cx="560" cy="704" rx="150" ry="30" fill="#8a5a34"/><ellipse cx="550" cy="700" rx="110" ry="17" fill="#a06c40"/>',
    { wo: [560, 640, 105, 80], ist: "Das ist das Schwein.", normal: e("pig", 560, 714, 175), anders: [["", "Das Schwein ist weg."], [e("pig", 500, 714, 145) + e("pig", 630, 714, 145), "Jetzt sind es zwei Schweine."]], quatsch: [[e("flamingo", 560, 716, 200), "In der Pfütze steht ein Flamingo!"]] },
    { wo: [850, 660, 100, 72], ist: "Das sind die Küken.", normal: [790, 850, 910].map((x, i) => e("front-facing-baby-chick", x, 716 + i % 2 * 14, 82)).join(""), anders: [["", "Die Küken sind weg."], [e("duck", 850, 726, 135), "Statt der Küken ist da eine Ente."]],
      quatsch: [[[785, 850, 915].map((x, i) => e("soft-ice-cream", x, 716 + i % 2 * 14, 100)).join(""), "Auf der Wiese wächst Eis!"]] },
  ] },

  { id: "strand", name: "Am Strand", frage: "Waren Sie gern am Meer?", teile: [
    `<rect width="1000" height="340" fill="url(#v-himmel)"/>${wolke(440, 80, .8)}<rect y="318" width="1000" height="180" fill="url(#v-meer)"/><path d="M60 372 q20 -10 40 0 t40 0 M360 420 q20 -10 40 0 t40 0 M640 390 q20 -10 40 0 t40 0 M250 352 q16 -8 32 0 t32 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/><path d="M700 340 Q760 300 850 312 Q940 318 1000 340 V372 H690 Z" fill="#6aa04a"/><path d="M0 478 Q200 440 420 472 T1000 456 V750 H0 Z" fill="#fff" opacity=".85"/><path d="M0 494 Q200 456 420 488 T1000 472 V750 H0 Z" fill="url(#v-sand)"/>`,
    { wo: [150, 130, 100, 100], ist: "Das ist die Sonne.", normal: sonne(150, 130, 56), anders: [[wolke(100, 150, 1.4), "Die Sonne ist hinter einer Wolke."]], quatsch: [[e("pizza", 150, 230, 190), "Am Himmel ist eine Pizza!"]] },
    { wo: [820, 200, 75, 145], ist: "Das ist der Leuchtturm.", normal: turm("#d6372c"), anders: [[turm("#2f6fb0"), "Der Leuchtturm ist jetzt blau."], ["", "Der Leuchtturm ist weg."]], quatsch: [[e("soft-ice-cream", 820, 334, 290), "Statt des Leuchtturms steht da ein Eis!"]] },
    { wo: [490, 345, 100, 85], ist: "Das ist das Segelboot.", normal: e("sailboat", 490, 422, 175), anders: [["", "Das Segelboot ist weg."], [e("duck", 490, 418, 130), "Statt des Bootes schwimmt da eine Ente."]], quatsch: [[e("bus", 490, 422, 190), "Auf dem Meer fährt ein Bus!"]] },
    { wo: [620, 190, 85, 55], ist: "Das ist die Möwe.", normal: moewe(620, 200, 1.1), anders: [["", "Die Möwe ist weggeflogen."], [moewe(580, 220, .9) + moewe(670, 150, .9), "Jetzt sind es zwei Möwen."]], quatsch: [[e("hot-beverage", 620, 240, 110), "Da fliegt eine Kaffeetasse!"]] },
    { wo: [200, 540, 125, 150], ist: "Das ist der Strandkorb.", normal: strandkorb(""), anders: [[strandkorb(tier(TIERE.carloSitzt(), 200, 612, 130)), "Kater Carlo sitzt im Strandkorb."]], quatsch: [[strandkorb(e("cow-face", 200, 614, 165)), "Im Strandkorb sitzt eine Kuh!"]] },
    { wo: [520, 600, 120, 118], ist: "Das ist die Sandburg.", normal: sandburg(FAHNE), anders: [[sandburg(""), "Die Fahne auf der Sandburg fehlt."], ["", "Die Sandburg ist weg."]], quatsch: [[schatten(520, 712, 80) + e("snowman", 520, 720, 230), "Am Strand steht ein Schneemann!"]] },
    { wo: [835, 600, 145, 105], ist: "Das ist Egon.", normal: schatten(835, 690, 105) + tier(TIERE.mops(), 835, 706, 240, { spiegeln: true }), anders: [["", "Egon ist weggelaufen."], [schatten(835, 690, 105) + tier(TIERE.mopsLiegt(), 835, 706, 250, { spiegeln: true }), "Egon hat sich schlafen gelegt."]],
      quatsch: [[schatten(835, 690, 100) + e("camel", 835, 706, 240), "Ein Kamel ist am Strand!"]] },
  ] },

  { id: "weihnacht", name: "Weihnachten", frage: "Wie haben Sie früher Weihnachten gefeiert?", nurAdvent: true, teile: [
    `<rect width="1000" height="750" fill="url(#v-wandGruen)"/>${reihe(8, r => reihe(11, i => `<path d="M${i * 96 + (r % 2) * 48 + 20} ${r * 70 + 20} l9 12 -9 12 -9 -12z" fill="#ffe3a0" opacity=".16"/>`))}<rect y="582" width="1000" height="20" fill="#f3e6cf"/>${dielen(600)}`,
    { wo: [710, 235, 155, 150], ist: "Das ist der Schneemann vor dem Fenster.", normal: winterfenster(`<svg x="140" y="102" width="160" height="160" viewBox="0 0 32 32">${window.BILDER["snowman"]}</svg>`), anders: [[winterfenster(""), "Der Schneemann ist weg."]],
      quatsch: [[winterfenster(`<svg x="92" y="42" width="225" height="225" viewBox="0 0 32 32">${window.BILDER["palm-tree"]}</svg>`), "Im Schnee wächst eine Palme!"], [winterfenster(`<svg x="110" y="68" width="190" height="190" viewBox="0 0 32 32">${window.BILDER["camel"]}</svg>`), "Im Schnee steht ein Kamel!"]] },
    { wo: [255, 420, 160, 165], ist: "Das ist der Christbaum.", normal: christbaum("", kugeln("#e23b32", "#ffd84a")), anders: [[christbaum("", ""), "Am Christbaum fehlen die Kugeln."], [christbaum("", kugeln("#5aa9e6", "#ffffff")), "Die Kugeln sind jetzt blau und weiß."]],
      quatsch: [[christbaum("", KUGELN.map(([x, y]) => e("carrot", x, y + 30, 66)).join("")), "Am Christbaum hängen Möhren!"]] },
    { wo: [255, 115, 75, 70], ist: "Das ist der Stern.", normal: e("star", 255, 172, 120), anders: [["", "Der Stern ist weg."], [e("bell", 255, 168, 100), "Oben ist jetzt eine Glocke."]], quatsch: [[e("banana", 255, 170, 125), "Oben auf dem Baum ist eine Banane!"], [e("rooster", 255, 176, 135), "Oben auf dem Baum sitzt ein Hahn!"]] },
    '<ellipse cx="720" cy="700" rx="250" ry="34" fill="#b03a3a"/><ellipse cx="720" cy="698" rx="222" ry="26" fill="none" stroke="#f0c98c" stroke-width="5"/>',
    { wo: [130, 678, 105, 66], ist: "Das sind die Geschenke.", normal: e("wrapped-gift", 85, 734, 130) + e("wrapped-gift", 185, 742, 105), anders: [["", "Die Geschenke sind weg."], [e("locomotive", 130, 742, 150), "Da steht jetzt eine Lokomotive."]], quatsch: [[e("cheese-wedge", 130, 742, 170), "Unter dem Baum liegt ein Käse!"]] },
    { wo: [445, 655, 75, 65], ist: "Das ist der Schlitten.", normal: e("sled", 445, 722, 145), anders: [["", "Der Schlitten ist weg."]], quatsch: [[e("turtle", 445, 722, 150), "Da kommt eine Schildkröte!"]] },
    { wo: [820, 610, 125, 95], ist: "Das ist Egon.", normal: tier(TIERE.mops(), 820, 712, 230, { spiegeln: true }), anders: [[tier(TIERE.mops(true), 820, 712, 230, { spiegeln: true }), "Egon trägt eine Weihnachtsmütze."], ["", "Egon ist weggelaufen."]], quatsch: [[e("octopus", 820, 716, 210), "Unter dem Fenster sitzt ein Tintenfisch!"]] },
    { wo: [622, 648, 72, 82], ist: "Das ist Kater Carlo.", normal: tier(TIERE.carloSitzt(), 622, 718, 128), anders: [["", "Kater Carlo ist weg."], [tier(TIERE.carloSitzt(true), 622, 718, 128), "Carlo trägt eine Weihnachtsmütze."]], quatsch: [[e("flamingo", 622, 720, 180), "Da steht ein Flamingo!"]] },
  ] },
];
