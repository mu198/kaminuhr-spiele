"use strict";
// Figuren aus der Kaminuhr (assets/schoner.html)
const TIER_BILD = {
  katze(f, mutze, streifen, brust) {
    const dunkel = streifen || (f === "#2b2622" ? "#000" : "#a85f22");
    return `<svg viewBox="0 0 120 80">
      <path class="schwanz" d="M24 44 C10 40 6 22 14 10" stroke="${f}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect class="b1" x="30" y="50" width="8" height="26" rx="4" fill="${f}"/><rect class="b2" x="40" y="50" width="8" height="26" rx="4" fill="${dunkel}" opacity=".9"/>
      <rect class="b2" x="72" y="50" width="8" height="26" rx="4" fill="${f}"/><rect class="b1" x="82" y="50" width="8" height="26" rx="4" fill="${dunkel}" opacity=".9"/>
      <ellipse cx="57" cy="46" rx="36" ry="16" fill="${f}"/>
      <path d="M44 32 q3 10 0 20 M56 31 q3 10 0 22 M68 32 q3 10 0 20" stroke="${dunkel}" stroke-width="3" fill="none" opacity=".55"/>
      ${brust ? `<ellipse cx="86" cy="45" rx="9" ry="11" fill="${brust}"/>` : ""}
      <path d="M82 24 L84 8 L93 19 Z M97 18 L106 8 L106 25 Z" fill="${f}"/>
      <circle cx="94" cy="31" r="14" fill="${f}"/>
      <circle cx="100" cy="28" r="2.2" fill="#1a1208"/><path d="M106 33 l3 1 -3 1 z" fill="#e8a0a0"/>
      <path d="M104 36 l12 -2 M104 37 l12 2" stroke="#fff3e2" stroke-width=".8" opacity=".7"/>
      ${mutze ? '<path d="M82 20 L104 14 L112 -4 Z" fill="#c62828"/><circle cx="112" cy="-4" r="3.5" fill="#fff"/><rect x="80" y="17" width="26" height="5" rx="2.5" fill="#fff" transform="rotate(-14 93 19)"/>' : ""}
    </svg>`;
  },
  katzeSchlaeft(f, mutze) {
    return `<svg viewBox="0 0 120 60">
      <ellipse cx="60" cy="42" rx="40" ry="16" fill="${f}"/>
      <path d="M48 30 q3 9 0 18 M60 28 q3 10 0 20 M72 30 q3 9 0 18" stroke="#00000033" stroke-width="3" fill="none"/>
      <path d="M86 30 L88 18 L95 26 Z M98 26 L106 18 L106 32 Z" fill="${f}"/>
      <circle cx="96" cy="38" r="12" fill="${f}"/>
      <path d="M96 38 q3 2 6 0" stroke="#1a1208" stroke-width="1.6" fill="none"/>
      <path d="M22 46 C26 60 78 62 96 52" stroke="${f}" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${mutze ? '<path d="M86 26 L106 22 L116 6 Z" fill="#c62828"/><circle cx="116" cy="6" r="3.2" fill="#fff"/>' : ""}
    </svg>`;
  },
  hund(f, hut) {
    return `<svg viewBox="0 0 140 100">
      <path class="schwanz" d="M30 46 C18 40 16 28 22 18" stroke="${f}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect class="b1" x="36" y="56" width="10" height="38" rx="5" fill="${f}"/><rect class="b2" x="48" y="56" width="10" height="38" rx="5" fill="#8a5a2c"/>
      <rect class="b2" x="84" y="56" width="10" height="38" rx="5" fill="${f}"/><rect class="b1" x="96" y="56" width="10" height="38" rx="5" fill="#8a5a2c"/>
      <ellipse cx="68" cy="52" rx="42" ry="19" fill="${f}"/>
      <ellipse cx="74" cy="56" rx="22" ry="9" fill="#f1dcc0" opacity=".6"/>
      <circle cx="110" cy="34" r="17" fill="${f}"/>
      <ellipse cx="125" cy="41" rx="11" ry="8" fill="#f1dcc0"/><circle cx="134" cy="38" r="3.6" fill="#1a1208"/>
      <ellipse cx="101" cy="38" rx="6.5" ry="13" fill="#7a4a22" transform="rotate(14 101 38)"/>
      <circle cx="115" cy="29" r="2.4" fill="#1a1208"/>
      <path d="M122 48 q5 3 9 0" stroke="#7a3a2a" stroke-width="1.6" fill="none"/>
      ${hut ? '<path d="M100 20 L118 16 L106 -6 Z" fill="#3a7bd5"/><circle cx="106" cy="-6" r="3" fill="#ffd54f"/><circle cx="108" cy="12" r="2" fill="#ffd54f"/>' : ""}
    </svg>`;
  },
  maus() {
    return `<svg viewBox="0 0 60 40">
      <path d="M16 30 C6 34 4 24 0 26" stroke="#c9a3a3" stroke-width="1.6" fill="none"/>
      <ellipse cx="30" cy="27" rx="16" ry="10" fill="#9a9590"/>
      <circle cx="44" cy="22" r="8" fill="#9a9590"/><circle cx="41" cy="13" r="5.5" fill="#9a9590"/><circle cx="41" cy="13" r="3" fill="#e3b3b3"/>
      <circle cx="47" cy="20" r="1.4" fill="#111"/><circle cx="52" cy="24" r="1.6" fill="#e3a0a0"/>
      <path d="M50 24 l8 -2 M50 25 l8 2" stroke="#ddd" stroke-width=".6"/>
    </svg>`;
  },
  vogel() {
    return `<svg viewBox="0 0 50 40">
      <path d="M10 26 L0 20 L4 30 Z" fill="#5d3d22"/>
      <ellipse cx="24" cy="25" rx="14" ry="11" fill="#7a5230"/>
      <ellipse cx="30" cy="27" rx="8" ry="8" fill="#e0692a"/>
      <circle cx="34" cy="15" r="7.5" fill="#7a5230"/><circle cx="37" cy="17" r="4.5" fill="#e0692a"/>
      <circle cx="36" cy="13" r="1.3" fill="#111"/><path d="M41 15 l6 1.5 -6 1.5 z" fill="#3a2a1a"/>
      <path d="M22 35 v5 M28 35 v5" stroke="#3a2a1a" stroke-width="1.5"/>
    </svg>`;
  },
  igel() {
    let st = "";
    for (let i = 0; i <= 12; i++) { const a = Math.PI * (1 - i / 12), x = 40 + Math.cos(a) * 32, y = 40 - Math.sin(a) * 26; st += `L${(40 + Math.cos(a) * 40).toFixed(1)} ${(40 - Math.sin(a) * 34).toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)} `; }
    return `<svg viewBox="0 0 92 50">
      <path class="b1" d="M26 40 v8" stroke="#4a3020" stroke-width="5" stroke-linecap="round"/><path class="b2" d="M54 40 v8" stroke="#4a3020" stroke-width="5" stroke-linecap="round"/>
      <path d="M2 40 ${st} L80 40 Z" fill="#5a3e28"/>
      <ellipse cx="40" cy="38" rx="34" ry="10" fill="#6d4c33"/>
      <path d="M68 30 C80 28 88 34 90 38 C86 42 76 44 68 42 Z" fill="#d8b994"/>
      <circle cx="90" cy="38" r="2.4" fill="#111"/><circle cx="78" cy="34" r="1.5" fill="#111"/>
      <path class="blatt" d="M30 6 q8 -8 16 0 q-8 8 -16 0z" fill="#d9822b"/>
    </svg>`;
  },
  hase() {
    return `<svg viewBox="0 0 80 80">
      <circle cx="14" cy="52" r="7" fill="#fff"/>
      <ellipse cx="36" cy="56" rx="24" ry="17" fill="#c9c0b4"/>
      <ellipse cx="50" cy="70" rx="10" ry="5" fill="#b8aea1"/>
      <ellipse cx="52" cy="14" rx="4.5" ry="15" fill="#c9c0b4" transform="rotate(8 52 26)"/><ellipse cx="52" cy="14" rx="2" ry="11" fill="#eab8b8" transform="rotate(8 52 26)"/>
      <ellipse cx="60" cy="16" rx="4.5" ry="15" fill="#c9c0b4" transform="rotate(22 60 28)"/>
      <circle cx="60" cy="40" r="12" fill="#c9c0b4"/>
      <circle cx="64" cy="37" r="2" fill="#111"/><circle cx="71" cy="42" r="2" fill="#e3a0a0"/>
    </svg>`;
  },
  wolle() { return `<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="13" fill="#c0392b"/><path d="M4 12 q11 -8 22 4 M5 19 q10 -9 21 0 M9 26 q6 -12 15 -22" stroke="#e57368" stroke-width="1.6" fill="none"/></svg>`; },
  ei() { return `<svg viewBox="0 0 30 38"><ellipse cx="15" cy="21" rx="12" ry="15" fill="#5aa9e6"/><path d="M3 18 q6 -4 12 0 q6 4 12 0" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M4 26 q5 3 11 0 q6 -3 11 0" stroke="#ffd54f" stroke-width="2.4" fill="none"/></svg>`; }
};
Object.assign(TIER_BILD, {
  mops(mutze) { // Egon nach Svens Fotos: weiss, Ruecken grau gestromt, rechts schwarzes Ohr bis ans Auge, links weisses Ohr mit schwarzem Rand, hellblaue Augen, schwarze Nase mit Fleck bis zum Maul, rosa Lefzen, braunes Halsband
    return `<svg viewBox="0 0 130 92">
      <path class="schwanz" d="M30 40 C16 40 16 24 26 24 C34 24 32 34 26 32" stroke="#7d7268" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M30 40 C16 40 16 24 26 24" stroke="#3e3732" stroke-width="2" stroke-dasharray="2 3" fill="none"/>
      <rect class="b1" x="34" y="58" width="11" height="28" rx="5.5" fill="#d6d0c9"/><rect class="b2" x="47" y="58" width="11" height="28" rx="5.5" fill="#b9b2aa"/>
      <path d="M37 64 l3 2 M40 72 l2 1 M50 66 l3 1" stroke="#7d7268" stroke-width="1.6"/>
      <rect class="b2" x="78" y="58" width="12" height="28" rx="6" fill="#f4f1ec"/><rect class="b1" x="91" y="58" width="12" height="28" rx="6" fill="#e2ddd6"/>
      <ellipse cx="66" cy="52" rx="40" ry="22" fill="#f4f1ec"/>
      <path d="M27 50 C26 34 46 29 74 31 C86 32 88 42 80 46 C66 50 46 54 27 50 Z" fill="#6b625a"/>
      <path d="M35 37 q3 5 4 11 M42 34 q2 6 3 13 M47 33 q3 7 2 12 M54 32 q2 8 3 15 M59 33 q1 6 2 11 M65 32 q3 7 2 14 M71 33 q2 5 2 11 M77 35 q1 4 1 8" stroke="#3a332e" stroke-width="1.3" opacity=".75"/>
      <ellipse cx="46" cy="47" rx="8" ry="5" fill="#f4f1ec"/>
      <ellipse cx="86" cy="58" rx="14" ry="12" fill="#f8f6f2"/>
      <circle cx="104" cy="36" r="21" fill="#f4f1ec"/>
      <path d="M112 17 Q125 16 124 32 Q121 39 112 38 Q107 34 108 27 Q109 21 112 17 Z" fill="#3a3430"/>
      <path d="M89 20 q-11 0 -12 14 q7 -1 11 -8 z" fill="#f4f1ec" stroke="#1e1a18" stroke-width="2" stroke-linejoin="round"/><path d="M78 29 q0 4 -1 5 q3 -1 5 -3 z" fill="#1e1a18"/>
      <path d="M117 15 q10 2 11 15 q-8 -2 -13 -9 z" fill="#1a1614"/>
      <path d="M96 21 q8 -3 16 0 M95 25 q9 -3 18 0" stroke="#dcd3c8" stroke-width="1.6" fill="none"/>
      <circle cx="97" cy="33" r="5.4" fill="#e9bdb4"/><circle cx="114" cy="32" r="5.4" fill="#d9a9a2"/>
      <circle cx="97" cy="33" r="4" fill="#a9cdec" stroke="#2a2420" stroke-width="1.1"/><circle cx="114" cy="32" r="4" fill="#a9cdec" stroke="#2a2420" stroke-width="1.1"/>
      <circle cx="95.6" cy="33.2" r="1.5" fill="#1a1a1a"/><circle cx="115.4" cy="32.2" r="1.5" fill="#1a1a1a"/>
      <circle cx="97.6" cy="31.8" r=".9" fill="#fff"/><circle cx="114.6" cy="30.8" r=".9" fill="#fff"/>
      <path d="M91 39 q5 4 10 1 M110 38 q6 3 11 -1" stroke="#b08a6a" stroke-width="1.5" fill="none"/>
      <ellipse cx="106" cy="47" rx="13" ry="9" fill="#f2dfd9"/>
      <path d="M102 44 Q108 42 111 45 Q112 51 109 55 Q105 56 105 52 Q104 48 102 44 Z" fill="#1a1716"/>
      <ellipse cx="106" cy="41.5" rx="6.5" ry="4.4" fill="#111"/><circle cx="104" cy="41" r=".9" fill="#444"/><circle cx="108" cy="41" r=".9" fill="#444"/>
      <path d="M95 52 q11 6 22 0 q-3 6 -11 6 q-8 0 -11 -6 z" fill="#e7a3a8"/>
      <circle cx="98" cy="49" r=".7" fill="#8a8580"/><circle cx="100" cy="51" r=".7" fill="#8a8580"/><circle cx="114" cy="49" r=".7" fill="#8a8580"/>
      <path d="M86 42 Q89 54 96 59 Q104 62 112 58" stroke="#4a2e1e" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <path d="M95 59 q-3 9 0 17" stroke="#4a2e1e" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${mutze ? '<path d="M90 21 L114 15 L120 -5 Z" fill="#c62828"/><circle cx="120" cy="-5" r="3.6" fill="#fff"/><rect x="88" y="17" width="28" height="5" rx="2.5" fill="#fff" transform="rotate(-12 102 19)"/>' : ""}
    </svg>`;
  },
  mopsLiegt(mutze) {
    return `<svg viewBox="0 0 130 60">
      <ellipse cx="58" cy="42" rx="42" ry="16" fill="#f4f1ec"/>
      <path d="M18 42 C18 30 40 26 66 28 C78 29 80 36 74 40 C58 44 36 46 18 42 Z" fill="#6b625a"/>
      <path d="M28 31 l3 10 M36 29 l3 12 M44 28 l2 12 M52 28 l2 12 M60 28 l2 11 M68 29 l1 9" stroke="#3a332e" stroke-width="1.5" opacity=".8"/>
      <ellipse cx="40" cy="38" rx="7" ry="4" fill="#f4f1ec"/>
      <path d="M22 40 C12 40 12 28 20 28 C26 28 25 36 20 35" stroke="#7d7268" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="82" y="48" width="28" height="9" rx="4.5" fill="#f8f6f2"/>
      <circle cx="100" cy="34" r="18" fill="#f4f1ec"/>
      <path d="M108 17 Q118 18 118 29 Q114 33 110 31 Q107 24 108 17 Z" fill="#2a2420"/>
      <path d="M86 20 q-9 0 -10 12 q6 -1 9 -7 z" fill="#f4f1ec" stroke="#1e1a18" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M112 16 q9 2 9 13 q-7 -2 -11 -8 z" fill="#1a1614"/>
      <path d="M90 31 q3 2.5 6 0 M106 30 q3 2.5 6 0" stroke="#2a2420" stroke-width="1.6" fill="none"/>
      <path d="M88 36 q4 3 8 1 M104 35 q5 2 9 -1" stroke="#b08a6a" stroke-width="1.3" fill="none"/>
      <ellipse cx="101" cy="43" rx="11" ry="8" fill="#f2dfd9"/>
      <path d="M98 41 Q103 39 106 42 Q107 47 104 50 Q101 51 101 47 Q100 44 98 41 Z" fill="#1a1716"/>
      <ellipse cx="101" cy="38.5" rx="5.5" ry="3.8" fill="#111"/>
      <path d="M92 47 q9 5 18 0 q-3 5 -9 5 q-6 0 -9 -5 z" fill="#e7a3a8"/>
      <path d="M84 40 Q87 50 94 53" stroke="#4a2e1e" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${mutze ? '<path d="M86 20 L108 15 L114 -3 Z" fill="#c62828"/><circle cx="114" cy="-3" r="3.2" fill="#fff"/>' : ""}
    </svg>`;
  },
  katzeSitzt(f, streifen, brust, mutze) { // sitzend, putzt sich mit der Pfote (Kater Carlo)
    const d = streifen || "#5e5246", b = brust || f;
    return `<svg viewBox="0 0 80 90">
      <path d="M24 86 C4 88 2 72 14 70" stroke="${f}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="34" cy="62" rx="20" ry="24" fill="${f}"/>
      <ellipse cx="28" cy="76" rx="17" ry="11" fill="${f}"/>
      <path d="M20 48 q5 4 4 12 M26 42 q5 5 4 14 M18 62 q6 3 6 10" stroke="${d}" stroke-width="3" fill="none" opacity=".6"/>
      <ellipse cx="46" cy="58" rx="9" ry="14" fill="${b}"/>
      <rect x="42" y="62" width="8" height="25" rx="4" fill="${f}"/><ellipse cx="47" cy="86" rx="6" ry="3" fill="${b}"/>
      <g class="pfote"><rect x="49" y="40" width="8" height="26" rx="4" fill="${f}"/><ellipse cx="53" cy="41" rx="5" ry="4" fill="${b}"/></g>
      <g class="kopf">
        <path d="M42 22 L44 6 L52 16 Z M58 15 L66 6 L66 23 Z" fill="${f}"/><path d="M45 18 L46 10 L50 15 Z" fill="#e8a8a8" opacity=".6"/>
        <circle cx="55" cy="28" r="14" fill="${f}"/>
        <ellipse cx="60" cy="33" rx="7" ry="5" fill="${b}"/>
        <path d="M54 25 q3 2 6 0" stroke="#1a1208" stroke-width="1.6" fill="none"/>
        <path d="M65 30 l3 1 -3 1 z" fill="#e8a0a0"/><path d="M62 36 q2 3 4 0" fill="#e88a9a"/>
        <path d="M48 22 q4 -3 7 -2 M50 19 q4 -2 7 0" stroke="${d}" stroke-width="2" fill="none" opacity=".6"/>
        ${mutze ? '<path d="M42 16 L64 11 L70 -6 Z" fill="#c62828"/><circle cx="70" cy="-6" r="3.4" fill="#fff"/>' : ""}
      </g>
    </svg>`;
  },
  // Kater Carlo nach Svens Foto: schwarz-weiss. Schwarz: Stirn ueber Auge bis Ohr, Ruecken, Flanke, Schulterfleck.
  // Weiss: Schnauze und Wange, breiter Kragen, Streifen unter dem Schulterfleck, Bauch, Vorderbeine (rosa Ballen).
  carlo(mutze) {
    const S = "#1c1a1a", W = "#f6f3ee";
    return `<svg viewBox="0 0 120 80">
      <path class="schwanz" d="M24 44 C10 40 6 22 14 10" stroke="${S}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect class="b1" x="30" y="50" width="8" height="26" rx="4" fill="${S}"/><rect class="b2" x="40" y="50" width="8" height="26" rx="4" fill="#2c2828"/>
      <rect class="b2" x="72" y="50" width="8" height="26" rx="4" fill="${W}"/><rect class="b1" x="82" y="50" width="8" height="26" rx="4" fill="#e6e1da"/>
      <ellipse cx="57" cy="46" rx="36" ry="16" fill="${S}"/>
      <ellipse cx="64" cy="55" rx="22" ry="5" fill="${W}"/>
      <path d="M64 33 C70 40 70 52 64 60 L74 60 C80 50 78 40 72 33 Z" fill="${W}"/>
      <ellipse cx="83" cy="42" rx="9" ry="15" fill="${W}"/>
      <path d="M82 24 L84 8 L93 19 Z M97 18 L106 8 L106 25 Z" fill="${S}"/><path d="M85 20 L86 12 L90 18 Z M100 19 L104 12 L104 22 Z" fill="#b8aaaa"/>
      <circle cx="94" cy="31" r="14" fill="${S}"/>
      <path d="M88 33 C92 30 100 28 108 31 C109 40 102 45 94 45 C88 44 85 39 88 33 Z" fill="${W}"/>
      <circle cx="100" cy="27" r="2.4" fill="#d6b24a"/><circle cx="100.6" cy="27" r="1.1" fill="#111"/>
      <path d="M106 33 l3 1 -3 1 z" fill="#e8a0a8"/>
      <path d="M104 36 l12 -2 M104 37 l12 2 M103 38 l11 4" stroke="#ffffff" stroke-width=".8" opacity=".9"/>
      <ellipse cx="76" cy="76" rx="4" ry="1.6" fill="#e8a8b0"/><ellipse cx="86" cy="76" rx="4" ry="1.6" fill="#e8a8b0"/>
      ${mutze ? '<path d="M82 20 L104 14 L112 -4 Z" fill="#c62828"/><circle cx="112" cy="-4" r="3.5" fill="#fff"/><rect x="80" y="17" width="26" height="5" rx="2.5" fill="#fff" transform="rotate(-14 93 19)"/>' : ""}
    </svg>`;
  },
  carloSitzt(mutze) { // sitzend, putzt sich mit der weissen Pfote
    const S = "#1c1a1a", W = "#f6f3ee";
    return `<svg viewBox="0 0 80 90">
      <path d="M24 86 C4 88 2 72 14 70" stroke="${S}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="34" cy="62" rx="20" ry="24" fill="${S}"/>
      <ellipse cx="28" cy="77" rx="17" ry="10" fill="${S}"/><ellipse cx="34" cy="84" rx="12" ry="4" fill="${W}"/>
      <path d="M30 44 C36 52 38 62 34 72 L42 72 C46 62 44 50 38 44 Z" fill="${W}"/>
      <ellipse cx="46" cy="56" rx="10" ry="15" fill="${W}"/>
      <rect x="42" y="62" width="8" height="25" rx="4" fill="${W}"/><ellipse cx="46" cy="87" rx="4.5" ry="1.8" fill="#e8a8b0"/>
      <g class="pfote"><rect x="49" y="40" width="8" height="26" rx="4" fill="${W}"/><ellipse cx="53" cy="41" rx="3.6" ry="2.6" fill="#e8a8b0"/></g>
      <g class="kopf">
        <path d="M42 22 L44 6 L52 16 Z M58 15 L66 6 L66 23 Z" fill="${S}"/><path d="M45 18 L46 10 L50 15 Z M60 16 L64 10 L64 20 Z" fill="#b8aaaa"/>
        <circle cx="55" cy="28" r="14" fill="${S}"/>
        <path d="M47 31 C52 28 60 27 68 30 C69 38 62 43 55 43 C49 42 46 37 47 31 Z" fill="${W}"/>
        <path d="M54 25 q3 2 6 0" stroke="#d6b24a" stroke-width="1.8" fill="none"/>
        <path d="M65 31 l3 1 -3 1 z" fill="#e8a0a8"/><path d="M62 37 q2 3 4 0" fill="#e88a9a"/>
        <path d="M64 34 l10 -1 M64 35 l10 2" stroke="#fff" stroke-width=".7"/>
        ${mutze ? '<path d="M42 16 L64 11 L70 -6 Z" fill="#c62828"/><circle cx="70" cy="-6" r="3.4" fill="#fff"/>' : ""}
      </g>
    </svg>`;
  },
  carloSchlaeft(mutze) { // eingerollt wie auf dem Foto: weisse Vorderpfoten nach vorn, Kopf auf dem Kissen
    const S = "#1c1a1a", W = "#f6f3ee";
    return `<svg viewBox="0 0 120 60">
      <ellipse cx="58" cy="42" rx="40" ry="16" fill="${S}"/>
      <path d="M56 28 C62 34 62 46 56 56 L66 56 C72 46 70 34 64 28 Z" fill="${W}"/>
      <ellipse cx="60" cy="54" rx="26" ry="4.5" fill="${W}"/>
      <path d="M22 46 C26 60 78 62 96 52" stroke="${S}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect x="84" y="49" width="30" height="8" rx="4" fill="${W}"/><ellipse cx="113" cy="53" rx="2.4" ry="3" fill="#e8a8b0"/>
      <ellipse cx="82" cy="38" rx="7" ry="11" fill="${W}"/>
      <path d="M86 30 L88 18 L95 26 Z M98 26 L106 18 L106 32 Z" fill="${S}"/>
      <circle cx="96" cy="38" r="12" fill="${S}"/>
      <path d="M88 40 C92 37 100 36 107 39 C107 46 101 50 95 50 C90 49 87 45 88 40 Z" fill="${W}"/>
      <path d="M95 36 q3 2 6 0" stroke="#d6b24a" stroke-width="1.6" fill="none"/>
      <path d="M106 41 l2.5 1 -2.5 1 z" fill="#e8a0a8"/>
      ${mutze ? '<path d="M86 26 L106 22 L116 6 Z" fill="#c62828"/><circle cx="116" cy="6" r="3.2" fill="#fff"/>' : ""}
    </svg>`;
  },
  dackel(hut) { // Waldi: lang und niedrig
    return `<svg viewBox="0 0 160 70">
      <path class="schwanz" d="M22 34 C12 30 8 22 6 14" stroke="#8a4a22" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect class="b1" x="28" y="44" width="9" height="20" rx="4.5" fill="#8a4a22"/><rect class="b2" x="39" y="44" width="9" height="20" rx="4.5" fill="#6e3818"/>
      <rect class="b2" x="100" y="44" width="9" height="20" rx="4.5" fill="#8a4a22"/><rect class="b1" x="111" y="44" width="9" height="20" rx="4.5" fill="#6e3818"/>
      <rect x="18" y="26" width="112" height="26" rx="13" fill="#8a4a22"/>
      <circle cx="132" cy="26" r="13" fill="#8a4a22"/>
      <path d="M136 22 C148 20 156 26 158 31 C152 35 142 36 136 33 Z" fill="#8a4a22"/><circle cx="157" cy="30" r="2.8" fill="#1a1208"/>
      <ellipse cx="125" cy="31" rx="6" ry="12" fill="#5a2c12" transform="rotate(12 125 31)"/>
      <circle cx="137" cy="22" r="2.2" fill="#1a1208"/>
      ${hut ? '<path d="M124 14 L142 10 L130 -10 Z" fill="#3a7bd5"/><circle cx="130" cy="-10" r="3" fill="#ffd54f"/>' : ""}
    </svg>`;
  }
});
