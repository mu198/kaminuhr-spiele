"use strict";
const TEILE = { 2: [2, 1], 4: [2, 2], 6: [3, 2], 12: [4, 3], 20: [5, 4] }; // Spalten, Reihen
const HILFE_NACH = 12000, RUHE_SPIEL = 15 * 60000, RUHE_START = 5 * 60000;
const $ = id => document.getElementById(id);
const G = window.Geraet; // Android-Bruecke; im Browser nicht vorhanden

// ---------- Einstellungen ----------
const E = Object.assign({ bild: "kamin", teile: 6, vorlage: .38, hilfe: true, ziehen: false }, (() => { try { return JSON.parse(localStorage.getItem("puzzle")) || {}; } catch (e) { return {}; } })());
if (!TEILE[E.teile]) E.teile = 6;
const merken = () => { try { localStorage.setItem("puzzle", JSON.stringify(E)); } catch (e) { } };
const mischen = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let fotos = [], foto = null; // Ordner des Personals: [{id, name}], die Bilddaten kommen erst beim Puzzeln
const FOTO_SYMBOL = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90"><rect width="120" height="90" fill="#5a3a1e"/><rect x="18" y="12" width="84" height="66" rx="4" fill="#fff8ec"/><rect x="24" y="18" width="72" height="54" fill="#9fc6dd"/><path d="M24 72l22-30 16 20 9-11 25 21z" fill="#5c8a4a"/><circle cx="80" cy="32" r="8" fill="#ffd27a"/></svg>');
for (const s of Object.values(SZENEN)) s.url = alsBild(s.bild());

// ---------- Seiten ----------
let seite = "start", ruheUhr;
function zeige(s) {
  seite = s; clearTimeout(hilfeUhr);
  for (const x of ["start", "spiel", "ende", "personal"]) $(x).hidden = x !== s;
  if (s === "start") startBauen();
  if (s === "personal") personalBauen();
  ruhe();
}
function ruhe() {
  clearTimeout(ruheUhr);
  ruheUhr = setTimeout(() => seite === "start" ? schliessen() : zeige("start"), seite === "spiel" ? RUHE_SPIEL : RUHE_START);
}
addEventListener("pointerdown", ruhe, true);
function schliessen() { if (G) G.beenden(); }
function uhr() {
  const j = new Date(), h = j.getHours();
  document.querySelectorAll("[data-uhr]").forEach(e => e.textContent = String(h).padStart(2, "0") + ":" + String(j.getMinutes()).padStart(2, "0"));
  const zeit = h < 5 ? "nacht" : h < 10 ? "morgen" : h < 12 ? "vormittag" : h < 14 ? "mittag" : h < 18 ? "nachmittag" : h < 22 ? "abend" : "nacht";
  $("tag").textContent = "Es ist " + j.toLocaleDateString("de-DE", { weekday: "long" }) + zeit + ", " + j.toLocaleDateString("de-DE", { day: "numeric", month: "long" });
}
uhr(); setInterval(uhr, 5000);

// ---------- Startseite ----------
function wahlKnopf(inhalt, an, tun) {
  const b = document.createElement("button");
  b.className = "wahl"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", an); b.append(...[].concat(inhalt)); b.onclick = tun;
  return b;
}
function startBauen() {
  if (!SZENEN[E.bild] && !(E.bild === "fotos" && fotos.length)) E.bild = "kamin";
  $("bilder").classList.toggle("mitFotos", fotos.length > 0);
  $("bilder").replaceChildren(...[...Object.entries(SZENEN), ...(fotos.length ? [["fotos", { name: "Eigene Fotos", url: FOTO_SYMBOL }]] : [])].map(([k, m]) => {
    const i = new Image(), s = document.createElement("span"); i.src = m.url; i.alt = ""; i.draggable = false; s.textContent = m.name;
    return wahlKnopf([i, s], k === E.bild, () => { E.bild = k; merken(); startBauen(); });
  }));
  $("anzahl").replaceChildren(...Object.keys(TEILE).map(n => wahlKnopf(n, +n === E.teile, () => { E.teile = +n; merken(); startBauen(); })));
}
$("los").onclick = () => spielen();
$("nochmal").onclick = () => spielen(true);
$("anderes").onclick = $("zurueck").onclick = () => zeige("start");
$("beenden").onclick = schliessen;
if (!G) $("beenden").style.visibility = "hidden";

// ---------- Puzzle ----------
let P = null, runde = 0, hilfeUhr;
const sage = t => { $("ansage").textContent = t; };
const laden = url => new Promise((r, x) => { const i = new Image(); i.onload = () => r(i); i.onerror = x; i.src = url; });
const auftakt = () => E.ziehen ? "Schieben Sie ein Teil auf seinen Platz im Bild." : "Tippen Sie auf ein Teil.";
const DANN = "Und jetzt auf seinen Platz im Bild tippen.";

// ---------- Eigene Fotos ----------
const warten = new Map();
// Antworten der Android-App
window.fotosDa = l => { fotos = l; if (seite === "start") startBauen(); if (seite === "personal") personalBauen(); };
window.fotoDa = (id, daten) => { const w = warten.get(id); warten.delete(id); if (w) w(daten); };
const holeFoto = f => f.url ? Promise.resolve(f.url) : new Promise(r => { warten.set(f.id, r); G.foto(f.id); });
// Dateiname als Bildunterschrift („Oma Erna.jpg“), aber keine Kameranamen wie IMG_2034
function fotoName(n) {
  n = n.replace(/\.[^.]+$/, "").replace(/_+/g, " ").trim();
  return /\d{3}|^(img|dsc|pxl|image|foto|bild|screenshot|photo)\b/i.test(n) ? "" : n;
}
let gezeigt = []; // jedes Foto kommt einmal dran, bevor sich eines wiederholt
async function naechstesFoto(wieder) {
  if (wieder && foto) return foto;
  const l = mischen(fotos.slice()).sort((a, b) => gezeigt.indexOf(a.id) - gezeigt.indexOf(b.id));
  for (const f of l) {
    const url = await holeFoto(f); if (!url) continue;
    try { await laden(url); } catch (e) { continue; }
    gezeigt = [...gezeigt.filter(i => i !== f.id), f.id]; return foto = { url, satz: fotoName(f.name) };
  }
  return null;
}

async function spielen(wieder) {
  const r = ++runde;
  P = null; zeige("spiel"); $("lage").replaceChildren(); $("brett").width = 0; sage(E.bild === "fotos" ? "Das Foto wird geholt …" : "");
  let m, bild; try { m = SZENEN[E.bild] || await naechstesFoto(wieder); bild = await laden(m.url); } catch (e) { sage("Das Bild lässt sich gerade nicht öffnen."); return; }
  if (r !== runde || seite !== "spiel") return;
  const hoch = bild.width < bild.height, [a, b] = TEILE[E.teile], sp = hoch ? b : a, re = hoch ? a : b;
  // Nasen: +1 oder -1 fuer jede Kante zwischen zwei Teilen
  const nase = () => Math.random() < .5 ? 1 : -1;
  const quer = Array.from({ length: re + 1 }, (_, y) => Array.from({ length: sp }, () => y % re ? nase() : 0));
  const laengs = Array.from({ length: re }, () => Array.from({ length: sp + 1 }, (_, x) => x % sp ? nase() : 0));
  P = { m, bild, sp, re, v: hoch ? 3 / 4 : 4 / 3, teile: [], gewaehlt: null };
  const plaetze = mischen([...Array(sp * re).keys()]);
  for (let y = 0; y < re; y++) for (let x = 0; x < sp; x++) {
    const el = document.createElement("canvas"), t = { x, y, el, liegt: false, platz: plaetze[y * sp + x], k: [quer[y][x], laengs[y][x + 1], quer[y + 1][x], laengs[y][x]] };
    el.className = "teil"; el.setAttribute("role", "img"); el.setAttribute("aria-label", "Puzzleteil"); greifbar(t); P.teile.push(t); $("lage").append(el);
  }
  auslegen(); sage(auftakt()); hilfeStellen();
}
// Umriss eines Teils mit Ecke 0,0. Die Nasen sind symmetrisch, darum passt die Kante von beiden Seiten.
function umriss(t) {
  const { w, h, n } = P, p = (x, y) => x.toFixed(1) + " " + y.toFixed(1);
  const kante = (ax, ay, bx, by, s) => {
    if (!s) return "L" + p(bx, by);
    const l = Math.hypot(bx - ax, by - ay), ex = (bx - ax) / l, ey = (by - ay) / l;
    const q = (u, v) => { const d = l / 2 + u * n, e = v * n * s; return p(ax + ex * d - ey * e, ay + ey * d + ex * e); };
    return `L${q(-.6, 0)}C${q(-.3, 0)} ${q(-.25, .2)} ${q(-.38, .42)}C${q(-.75, 1)} ${q(-.4, 1.35)} ${q(0, 1.35)}C${q(.4, 1.35)} ${q(.75, 1)} ${q(.38, .42)}C${q(.25, .2)} ${q(.3, 0)} ${q(.6, 0)}L${p(bx, by)}`;
  };
  return "M0 0" + kante(0, 0, w, 0, t.k[0]) + kante(w, 0, w, h, t.k[1]) + kante(w, h, 0, h, -t.k[2]) + kante(0, h, 0, 0, -t.k[3]) + "Z";
}
/** Groesse von Bild und Teilen so waehlen, dass beides den Bildschirm fuellt, hoch wie quer. */
function auslegen() {
  if (!P || $("spiel").hidden) return;
  const L = $("lage"), W = L.clientWidth, H = L.clientHeight, luft = Math.min(innerWidth, innerHeight) * .03, n = P.teile.length;
  let best = { wert: 0 };
  for (const quer of [true, false]) for (let i = 40; i <= 100; i++) {
    const bw = i / 100 * Math.min(W, H * P.v), bh = bw / P.v, tw = quer ? W - bw - luft : W, th = quer ? H : H - bh - luft;
    if (tw < 40 || th < 40) continue;
    for (let c = 1; c <= n; c++) {
      const z = Math.ceil(n / c), s = Math.min(1, tw / (c * bw / P.sp * 1.3), th / (z * bh / P.re * 1.3)), wert = bw * Math.sqrt(s);
      if (wert > best.wert) best = { wert, quer, bw, bh, tw, th, c, z, s };
    }
  }
  const { quer, bw, bh, tw, th, c, z, s } = best;
  Object.assign(P, { bw, bh, s, w: bw / P.sp, h: bh / P.re, bx: quer ? 0 : (W - bw) / 2, by: quer ? (H - bh) / 2 : 0 });
  P.n = Math.min(P.w, P.h) * .17; P.rand = P.n * 1.35 + 8;
  const d = Math.min(2, devicePixelRatio || 1), voll = document.createElement("canvas"); // das ganze Bild in Anzeigegroesse
  voll.width = Math.round(bw * d); voll.height = Math.round(bh * d);
  const f = Math.max(bw / P.bild.width, bh / P.bild.height), fw = P.bild.width * f, fh = P.bild.height * f;
  const vc = voll.getContext("2d"); vc.scale(d, d); vc.drawImage(P.bild, (bw - fw) / 2, (bh - fh) * .35, fw, fh);
  P.voll = voll;
  // Brett mit blasser Vorlage
  const B = $("brett"); B.width = voll.width; B.height = voll.height;
  B.style.cssText = `width:${bw}px;height:${bh}px;left:${P.bx}px;top:${P.by}px`;
  const g = B.getContext("2d"); g.scale(d, d); g.fillStyle = "#ecdcc0"; g.fillRect(0, 0, bw, bh);
  g.globalAlpha = E.vorlage; g.drawImage(voll, 0, 0, bw, bh); g.globalAlpha = 1; g.lineWidth = 2.5; g.strokeStyle = "rgba(90,50,24,.55)";
  for (const t of P.teile) {
    t.d = umriss(t); const pfad = new Path2D(t.d);
    g.save(); g.translate(t.x * P.w, t.y * P.h); g.stroke(pfad); g.restore();
    const e = t.el, b = P.w + 2 * P.rand, h = P.h + 2 * P.rand;
    e.width = Math.round(b * d); e.height = Math.round(h * d); e.style.width = b + "px"; e.style.height = h + "px";
    const k = e.getContext("2d"); k.scale(d, d); k.translate(P.rand, P.rand);
    k.save(); k.shadowColor = "rgba(0,0,0,.55)"; k.shadowBlur = 7 * d; k.shadowOffsetY = 2 * d; k.fillStyle = "#6b4022"; k.fill(pfad); k.restore();
    k.save(); k.clip(pfad); k.drawImage(voll, -t.x * P.w, -t.y * P.h, bw, bh);
    k.lineWidth = 5; k.strokeStyle = "rgba(255,255,255,.4)"; k.translate(1.5, 1.5); k.stroke(pfad); k.translate(-3, -3); k.strokeStyle = "rgba(0,0,0,.28)"; k.stroke(pfad); k.restore();
    k.lineWidth = 1.2; k.strokeStyle = "rgba(50,25,10,.7)"; k.stroke(pfad);
    const sp = t.platz % c, ze = Math.floor(t.platz / c), letzte = ze === z - 1 ? n - c * (z - 1) : c;
    t.rx = (quer ? bw + luft : 0) + tw * (sp + .5) / letzte; t.ry = (quer ? 0 : bh + luft) + th * (ze + .5) / z;
    stelle(t);
  }
}
// t.mx/t.my: Mitte des Teils in der Lage
function setze(t, mx, my, s) { t.mx = mx; t.my = my; t.el.style.transform = `translate(${mx - P.w / 2 - P.rand}px,${my - P.h / 2 - P.rand}px) scale(${s})`; }
const zielX = t => P.bx + (t.x + .5) * P.w, zielY = t => P.by + (t.y + .5) * P.h;
function stelle(t) {
  t.el.classList.toggle("liegt", t.liegt);
  if (t.liegt) setze(t, zielX(t), zielY(t), 1); else setze(t, t.rx, t.ry, P.s);
}
function waehle(t) {
  if (P.gewaehlt) P.gewaehlt.el.classList.remove("gewaehlt");
  P.gewaehlt = t; if (t) t.el.classList.add("gewaehlt");
  $("brett").classList.toggle("wartet", !!t);
}
// Legen: Ein Tipp nimmt das Teil, der naechste legt es ins Bild. Beides gilt schon beim Aufsetzen des Fingers,
// Zittern, Wischen, langes Druecken oder ein zweiter Tipp aufs selbe Teil aendern nichts.
function nimm(t) { if (P.gewaehlt !== t) waehle(t); sage(DANN); }
// Ziehen gibt es nur, wenn das Personal es einschaltet, dann auch mit mehreren Personen gleichzeitig.
function greifbar(t) {
  let zug = null; const e = t.el;
  e.addEventListener("pointerdown", ev => {
    if (t.liegt || zug || !P) return;
    ev.preventDefault(); hilfeStellen();
    if (!E.ziehen) return nimm(t);
    zug = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, mx: t.mx, my: t.my, los: false };
    try { e.setPointerCapture(ev.pointerId); } catch (x) { }
  });
  e.addEventListener("pointermove", ev => {
    if (!zug || ev.pointerId !== zug.id) return;
    const dx = ev.clientX - zug.x, dy = ev.clientY - zug.y;
    if (!zug.los && Math.hypot(dx, dy) < 14) return; // zitternde Hand
    if (!zug.los) { zug.los = true; if (P.gewaehlt) waehle(null); e.classList.add("zieht"); }
    ruhe(); hilfeStellen(); setze(t, zug.mx + dx, zug.my + dy, 1);
  });
  const ende = (ev, abbruch) => {
    if (!zug || ev.pointerId !== zug.id) return;
    const los = zug.los; zug = null; e.classList.remove("zieht");
    if (!P || !P.teile.includes(t)) return;
    if (abbruch) return stelle(t);
    if (!los) return nimm(t);
    const nah = Math.hypot(t.mx - zielX(t), t.my - zielY(t)) < Math.max(P.w, P.h) * .6;
    const imBild = t.mx > P.bx && t.mx < P.bx + P.bw && t.my > P.by && t.my < P.by + P.bh;
    ablegen(t, nah, imBild);
  };
  e.addEventListener("pointerup", ev => ende(ev)); e.addEventListener("pointercancel", ev => ende(ev, true));
}
$("tisch").addEventListener("pointerdown", ev => {
  if (!P || !P.gewaehlt || ev.target.classList.contains("teil")) return;
  const t = P.gewaehlt, r = $("brett").getBoundingClientRect(), x = (ev.clientX - r.left) / P.w, y = (ev.clientY - r.top) / P.h;
  // knapp daneben gilt auch: bis zu 30 % einer Teilbreite neben dem richtigen Platz
  const passt = x > t.x - .3 && x < t.x + 1.3 && y > t.y - .3 && y < t.y + 1.3;
  if (!passt && (x < 0 || y < 0 || x > P.sp || y > P.re)) return;
  hilfeStellen(); if (passt) waehle(null); // sonst bleibt das Teil in der Hand, ein weiterer Tipp genuegt
  ablegen(t, passt, true);
});
const LOB = ["Das passt!", "Schön, das sitzt.", "Genau da gehört es hin.", "Wunderbar!"];
function ablegen(t, passt, imBild) {
  hilfeStellen();
  if (!passt) { stelle(t); sage(imBild ? P.gewaehlt ? "Noch nicht ganz. Tippen Sie auf einen anderen Platz." : "Dieses Teil kommt an einen anderen Platz." : auftakt()); return; }
  t.liegt = true; stelle(t);
  t.el.classList.add("sitzt"); setTimeout(() => t.el.classList.remove("sitzt"), 1200);
  const rest = P.teile.filter(x => !x.liegt).length;
  sage(rest === 1 ? "Das passt! Nur noch ein Teil." : LOB[rest % LOB.length]);
  if (!rest) { clearTimeout(hilfeUhr); sage("Das Bild ist fertig!"); const r = runde; setTimeout(() => { if (r === runde && seite === "spiel") endeZeigen(); }, 2200); }
}
// Sanfte Hilfe: ein Teil und sein Platz leuchten langsam auf
function hilfeStellen() {
  clearTimeout(hilfeUhr); $("ziel").hidden = true;
  if (P) P.teile.forEach(t => t.el.classList.remove("hilfe"));
  if (P && E.hilfe) hilfeUhr = setTimeout(() => {
    if (!P || seite !== "spiel") return;
    const t = P.gewaehlt || P.teile.filter(x => !x.liegt).sort((a, b) => a.platz - b.platz)[0]; if (!t) return;
    const z = $("ziel"); z.style.cssText = `left:${P.bx + t.x * P.w}px;top:${P.by + t.y * P.h}px;width:${P.w}px;height:${P.h}px`;
    z.setAttribute("viewBox", `0 0 ${P.w} ${P.h}`); z.firstElementChild.setAttribute("d", t.d); z.hidden = false;
    t.el.classList.add("hilfe"); sage("Dieses Teil passt an die leuchtende Stelle.");
  }, HILFE_NACH);
}
let wartet;
addEventListener("resize", () => { clearTimeout(wartet); wartet = setTimeout(() => { auslegen(); if (P && seite === "spiel") hilfeStellen(); }, 120); });
function endeZeigen() {
  const c = P.voll, b = $("fertigBild"); b.width = c.width; b.height = c.height; b.getContext("2d").drawImage(c, 0, 0);
  $("satz").textContent = P.m.satz || "Ihr Bild ist fertig."; $("frage").textContent = P.m.frage || "Wer oder was ist auf dem Bild zu sehen?";
  P = null; $("lage").replaceChildren(); zeige("ende");
}

// ---------- Personal ----------
$("personalKnopf").onclick = () => G ? G.personal() : zeige("personal");
$("fertig").onclick = () => zeige("start");
window.personalDa = () => zeige("personal");
window.zurueckTaste = () => { if (seite === "start") schliessen(); else zeige("start"); };
$("waehlen").onclick = () => G ? G.ordnerWaehlen() : $("dateien").click();
$("weg").onclick = () => { if (G) G.ordnerWeg(); foto = null; fotosDa([]); };
$("dateien").onchange = e => { const l = [...e.target.files].map((f, i) => ({ id: i, name: f.name, url: URL.createObjectURL(f) })); if (l.length) { E.bild = "fotos"; gezeigt = []; fotosDa(l); } };
const SCHALTER = [
  ["ziehen", "Teile bewegen", "„Antippen“ ist leichter: ein Tipp auf das Teil, ein Tipp auf seinen Platz. „Auch ziehen“ erlaubt zusätzlich das Schieben mit dem Finger.", [[false, "Antippen"], [true, "Auch ziehen"]]],
  ["vorlage", "Vorlage im Bild", "Wie deutlich das Bild auf dem leeren Brett zu sehen ist. Deutlich ist am leichtesten.", [[.38, "Deutlich"], [.16, "Blass"], [0, "Keine"]]],
  ["hilfe", "Sanfte Hilfe", "Passiert 12 Sekunden nichts, leuchten ein Teil und sein Platz langsam auf.", [[true, "An"], [false, "Aus"]]],
];
function personalBauen() {
  $("fotoStand").textContent = fotos.length ? (fotos.length === 1 ? "Ein Foto" : fotos.length + " Fotos") + " gefunden, auf der Startseite unter „Eigene Fotos“. Jede Runde zeigt ein anderes."
    : "Zum Beispiel Familie, Haustier oder das alte Zuhause. Der Dateiname steht am Ende unter dem Bild („Oma Erna.jpg“). Die Fotos bleiben auf dem Gerät.";
  $("weg").hidden = !fotos.length;
  $("schalter").replaceChildren(...SCHALTER.map(([k, titel, text, werte]) => {
    const p = document.createElement("div"), r = document.createElement("div");
    p.className = "punkt"; p.innerHTML = `<div>${titel}<small>${text}</small></div>`; r.className = "reihe"; r.setAttribute("role", "radiogroup"); r.setAttribute("aria-label", titel);
    r.append(...werte.map(([w, n]) => wahlKnopf(n, E[k] === w, () => { E[k] = w; merken(); personalBauen(); })));
    p.append(r); return p;
  }));
}
zeige("start");
if (G) G.fotoListe();
