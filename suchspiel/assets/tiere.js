// Egon, Carlo, Waldi und Minka aus der Kaminuhr (assets/schoner.html), dort gepflegt
const TIERE = {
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
  },
};
