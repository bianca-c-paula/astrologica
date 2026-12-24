const W = 1080, H = 1920, c = document.querySelector('canvas'), g = c.getContext('2d')
const I = {}, lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), p = (t, a, b) => lim((t - a) / (b - a))
const sai = x => 1 - (1 - x) ** 3, vai = x => x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2, mola = x => x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2, mix = (a, b, k) => a + (b - a) * k
let sem = 9; const r = () => (sem = sem * 16807 % 2147483647) / 2147483647
const NEVE = Array.from({ length: 90 }, () => ({ x: r() * W, y: r() * H, v: 60 + r() * 130, s: [6, 6, 9, 12][r() * 4 | 0], f: r() * 7, d: 10 + r() * 26, z: r() < .12 }))
const CHAO = Array.from({ length: 91 }, (_, i) => Math.round((Math.sin(i * .19) * 3 + Math.sin(i * .47 + 1) * 2 + 6)) * 12)
const VERSO = new Path2D('M50 58Q53 83 78 86Q53 89 50 114Q47 89 22 86Q47 83 50 58ZM74 52Q75 61 84 62Q75 63 74 72Q73 63 64 62Q73 61 74 52ZM27 100Q28 107 35 108Q28 109 27 116Q26 109 19 108Q26 107 27 100Z')
const ARV = []
;[4, 3, 2, 1].forEach((n, l) => { for (let i = 0; i < n; i++) { const k = i - (n - 1) / 2; ARV.push({ x: 392 + k * 134, y: 1018 - l * 158 + k * k * 9, a: k * 9, l, i }) } })
const FRENTE = { 0: 'quatro', 6: 'tres', 7: 'dez' }
const spr = (k, dy = 0) => g.drawImage(I.astra, k * 68, 0, 68, 76, -34, -76 + dy, 68, 76)
const astra = (x, y, s, o) => {
  g.save(); g.translate(x, y - (o.pulo || 0) * s); g.scale(s * (1 + (o.amassa || 0) * .5), s * (1 - (o.amassa || 0))); g.imageSmoothingEnabled = false
  const b = o.resp ? 1 : 0
  spr([2, 3, 2, 4][o.asa]); spr(b)
  g.drawImage(I.astra, 5 * 68, 0, 68, 4, -34, -76 + o.aur, 68, 4)
  if (o.gorro !== null) g.drawImage(I.gorro, -34, -92 + b + o.gorro, 68, 92)
  g.drawImage(I.astra, 5 * 68, 4, 68, 5, -34, -72 + o.aur, 68, 5)
  if (o.olho) spr(o.olho, b); if (o.boca) spr(o.boca, b)
  g.restore()
}
const estrelinha = (x, y, s, cor) => { g.fillStyle = cor; g.fillRect(x - s * 3.5, y - s / 2, s * 7, s); g.fillRect(x - s / 2, y - s * 3.5, s, s * 7); g.fillRect(x - s * 1.5, y - s * 1.5, s * 3, s * 3) }
const estrela = (x, y, s, a) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); for (const [k, cor] of [[1.22, '#15111A'], [1, '#FFD23E'], [.55, '#FFF6B0']]) { g.beginPath(); for (let i = 0; i < 10; i++) { const q = i * Math.PI / 5 - Math.PI / 2, d = (i % 2 ? 30 : 68) * k; g.lineTo(Math.cos(q) * d, Math.sin(q) * d) } g.closePath(); g.lineJoin = 'round'; g.fillStyle = cor; g.fill() } g.restore() }
const carta = (x, y, w, a, cor, face, giro) => {
  const h = w * 1.72, k = Math.cos(giro * Math.PI); g.save(); g.translate(x, y); g.rotate(a); g.scale(Math.max(.02, Math.abs(k)), 1)
  g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, 12); g.fill()
  g.fillStyle = '#F3EDE6'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 12); g.fill()
  if (k < 0) { g.beginPath(); g.roundRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 10); g.clip(); g.drawImage(I[face], -w / 2, -h / 2, w, h) }
  else {
    g.beginPath(); g.roundRect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 6); g.fillStyle = cor; g.fill(); g.clip(); g.fillStyle = '#15111A'
    for (let j = 0; j < 9; j++) for (let i = -8; i < 9; i++) { g.globalAlpha = lim(1 - j * .12); for (const m of [-1, 1]) { g.beginPath(); g.arc(i * 10, m * (h / 2 - 16 - j * 9), 2.3, 0, 7); g.fill() } }
    g.globalAlpha = 1; g.scale(w / 100, w / 100); g.translate(-50, -86); g.fill(VERSO)
  }
  g.restore()
}
const fita = (x, y, w, a) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(169,196,108,.88)'; g.beginPath(); const h = 50; g.moveTo(-w / 2, -h / 2); g.lineTo(w / 2, -h / 2); for (let i = 0; i < 5; i++) g.lineTo(w / 2 + (i % 2 ? 0 : 9), -h / 2 + (i + .5) * h / 5); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); for (let i = 4; i >= 0; i--) g.lineTo(-w / 2 - (i % 2 ? 0 : 9), -h / 2 + (i + .5) * h / 5); g.fill(); g.restore() }
const papel = (PX, PW, PH, y, giro) => {
  g.save(); g.translate(PX, y); g.rotate(giro); const f = new Path2D(); f.moveTo(0, 0); f.lineTo(PW, 0); f.lineTo(PW, PH - 14); for (let i = 1; i <= 24; i++) f.lineTo(PW - i * PW / 24, PH - 14 + (i % 2 ? 16 : -4) + Math.sin(i * 2.3) * 7); f.closePath()
  g.fillStyle = 'rgba(0,0,0,.4)'; g.translate(10, 14); g.fill(f); g.translate(-10, -14); g.fillStyle = '#F3EDE6'; g.fill(f); g.clip(f); g.fillStyle = 'rgba(21,17,26,.13)'
  for (let a = 9; a < PW; a += 18) for (let b = 9; b < PH + 20; b += 18) { g.beginPath(); g.arc(a, b, 2.1, 0, 7); g.fill() } g.restore()
  fita(PX + PW / 2, y + 2, 180, giro * 3 - .04)
}
const flocos = (t, z) => { for (const n of NEVE) if (n.z === z) { const y = (n.y + n.v * t) % (H + 40) - 20, x = n.x + Math.sin(t * 1.1 + n.f) * n.d; g.fillStyle = '#F3EDE6'; g.globalAlpha = n.s > 9 ? .9 : .55; g.fillRect(Math.round(x / 3) * 3, Math.round(y / 3) * 3, n.s, n.s) } g.globalAlpha = 1 }

const LUA = { x: 540, y: 455, r: 300 }
const MARES = [[-120, -105, 84], [-40, -140, 60], [40, -110, 48], [96, -40, 58], [120, 30, 36], [-165, 60, 30], [10, 150, 44], [-24, 128, 30], [-120, 170, 20], [205, -70, 20]]
const lua = (y, brilho) => {
  g.save(); g.translate(LUA.x, y)
  for (let k = 3; k; k--) { g.globalAlpha = .07 * brilho; g.fillStyle = '#C58BF2'; g.beginPath(); g.arc(0, 0, LUA.r + k * 46, 0, 7); g.fill() }
  g.globalAlpha = 1; g.fillStyle = '#F3EDE6'; g.beginPath(); g.arc(0, 0, LUA.r, 0, 7); g.fill(); g.clip()
  g.fillStyle = '#D9C3EC'; for (const [x, b, r] of MARES) { g.beginPath(); g.arc(x, b, r, 0, 7); g.fill() }
  g.fillStyle = '#8E4FC4'
  for (let a = -LUA.r; a < LUA.r; a += 17) for (let b = -LUA.r; b < LUA.r; b += 17) { const d = Math.hypot(a + 150, b + 150) / (LUA.r * 1.5), q = (d - .62) * 11; if (q > .6) { g.beginPath(); g.arc(a + (Math.round(b / 17) % 2) * 8, b, Math.min(q, 6.4), 0, 7); g.fill() } }
  g.restore()
}
const escreve = (txt, x, y, fonte, cor, k, larg) => { if (!k) return; g.save(); g.font = fonte; g.textBaseline = 'alphabetic'; const w = g.measureText(txt).width, e = Math.min(1, larg / w); g.translate(x - w * e / 2, y); g.scale(e, e); g.beginPath(); g.rect(-20, -240, (w + 40) * k, 340); g.clip(); g.fillStyle = cor; g.fillText(txt, 0, 0); g.restore() }
const morro = (cor, base, f, a) => { g.fillStyle = cor; for (let i = 0; i < 91; i++) { const h = Math.round((Math.sin(i * .07 + f) * 6 + Math.sin(i * .19 + f * 2) * 2) * a) * 12; g.fillRect(i * 12, base - h, 12, H) } }

const V = { nova: { t: 'Lua Nova em Capricórnio', s: 'a primeira de 2027', f: ['Capricórnio constrói', 'um tijolo por vez.', 'O que você quer', 'começar pequeno?'], m: ['#2B2440', '#4B3A78'] },
  sol: { t: 'Sol em Aquário', s: 'até 18 de fevereiro', f: ['Aquário pensa no grupo,', 'do seu próprio jeito.', 'Que ideia estranha sua', 'merece uma chance?'], m: ['#3B2358', '#7D3FB5'] },
  leao: { t: 'Lua Cheia em Leão', s: 'a mais perto da Terra em 2027', f: ['Leão fala de coração,', 'alegria e palco.', 'O que você fez que', 'merece aplauso?'], m: ['#5E7A30', '#A9C46C'] } }
const nova = (t, k) => { g.save(); g.translate(LUA.x, LUA.y); g.scale(mix(.9, 1, k), mix(.9, 1, k)); g.fillStyle = '#0F0B14'; g.beginPath(); g.arc(0, 0, LUA.r, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = '#C58BF2'; g.beginPath(); g.arc(0, 0, LUA.r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke()
  g.clip(); g.fillStyle = '#4B2E83'; for (let a = -LUA.r; a < LUA.r; a += 17) for (let b = -LUA.r; b < LUA.r; b += 17) { const q = ((Math.hypot(a + 150, b + 150) / (LUA.r * 1.5)) - .62) * 11 * k; if (q > .6) { g.beginPath(); g.arc(a + (Math.round(b / 17) % 2) * 8, b, Math.min(q, 6), 0, 7); g.fill() } } g.restore() }
const sol = (y, t) => { g.save(); g.translate(LUA.x, y); g.save(); g.rotate(t * .12); for (let i = 0; i < 24; i++) { g.save(); g.rotate(i * Math.PI / 12); g.fillStyle = i % 2 ? '#E0922E' : '#C58BF2'; g.beginPath(); g.moveTo(-22, -272); g.lineTo(22, -272); g.lineTo(0, (i % 2 ? -345 : -318) - Math.sin(t * 3 + i) * 7); g.fill(); g.restore() } g.restore(); g.fillStyle = '#FFD23E'; g.beginPath(); g.arc(0, 0, 250, 0, 7); g.fill(); g.clip(); g.fillStyle = '#E0922E'; for (let a = -250; a < 250; a += 17) for (let b = -250; b < 250; b += 17) { const q = (Math.hypot(a + 125, b + 125) / 375 - .62) * 11; if (q > .6) { g.beginPath(); g.arc(a + (Math.round(b / 17) % 2) * 8, b, Math.min(q, 6.4), 0, 7); g.fill() } } g.restore() }
const onda = (cor, base, t, f) => { g.fillStyle = cor; for (let i = 0; i < 91; i++) { const z = ((i + t * f + 900) % 12), h = Math.round(Math.abs(z - 6)) * 10; g.fillRect(i * 12, base - h, 12, H) } }
const juba = (x, y, s, k) => { if (!k) return; g.save(); g.translate(x, y - 47 * s); for (let i = 0; i < 14; i++) { g.save(); g.rotate(i * Math.PI / 7 + .1); g.fillStyle = i % 2 ? '#E0922E' : '#FFD23E'; const q = s * 4; for (let j = 0; j < 3; j++) g.fillRect(-q * (3 - j) / 1.4, -s * (30 + j * 4.4) * k, q * (3 - j) * 1.4, s * 5.4); g.restore() } g.restore() }
window.desenha = (t, qual) => {
  const C = V[qual]; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#191420'; g.fillRect(0, 0, W, H)
  NEVE.forEach((n, i) => { if (n.y > 1500) return; const nasce = qual === 'nova' ? sai(p(t, .1 + i * .026, .5 + i * .026)) : 1; if (!nasce) return; g.globalAlpha = (.35 + .45 * Math.abs(Math.sin(t * .9 + n.f))) * nasce; if (i % (qual === 'nova' ? 4 : 9) === 0) estrelinha(n.x, n.y, 4, i % 2 ? '#C58BF2' : '#FFF9AA'); else { g.fillStyle = '#F3EDE6'; g.fillRect(Math.round(n.x / 3) * 3, Math.round(n.y / 3) * 3, n.s * .7, n.s * .7) } }); g.globalAlpha = 1
  const sobe = vai(p(t, .3, 3)), y = mix(1640, LUA.y, sobe) + Math.sin(t * .8) * 5
  if (qual === 'nova') nova(t, sai(p(t, 1, 3))); else if (qual === 'sol') sol(y, t); else lua(y, sobe)
  if (qual === 'sol') { onda(C.m[0], 1545, t, 5); onda(C.m[1], 1650, t, -7) } else { morro(C.m[0], 1530, 1.2, .8); morro(C.m[1], 1632, 3.4, .7) }
  const pulos = [[2.9, 3.3], [3.3, 3.7], [9.6, 10]], pl = pulos.reduce((z, [a, b]) => z + Math.sin(p(t, a, b) * Math.PI), 0)
  const olho = t < .9 ? 0 : t < 2.9 ? 9 : t < 3.8 ? 7 : [5.2, 8.1].some(q => t > q && t < q + .13) ? 6 : t < 6.4 ? 9 : t < 9.4 ? 8 : 7
  const ay = 1700 + (qual === 'sol' ? Math.sin(t * 1.9) * 12 - 6 : 0)
  if (qual === 'leao') juba(540, ay - pl * 30, 4.6, mola(p(t, 2.7, 3.2)) * (t > 2.7))
  astra(540, ay, 4.6, { asa: Math.floor(t * (pl > .02 ? 12 : 1.8)) % 4, resp: Math.floor(t / 1.1) % 2, aur: [0, -1, 0, 1][Math.floor(t * 1.3) % 4], gorro: null, olho, boca: t > 2.9 ? 11 : 0, pulo: pl * 7, amassa: 0 })
  const y1 = mix(2050, 775, sai(p(t, 3.2, 3.9)))
  if (t > 3.2) { papel(70, 940, 300, y1, -.014); g.save(); g.translate(540, y1); g.rotate(-.014); escreve(C.t, 0, 150, '700 150px Gotica', '#15111A', sai(p(t, 3.9, 4.7)), 860); escreve(C.s, 0, 238, '50px Marcador', '#6E3AA0', sai(p(t, 4.7, 5.5)), 820); g.restore() }
  const y2 = mix(2050, 1085, sai(p(t, 6.2, 6.8)))
  if (t > 6.2) { papel(190, 700, 236, y2, .016); const v = t > 8.4 ? 2 : 0, z = v ? 8.4 : 6.7; g.save(); g.translate(540, y2); g.rotate(.016); escreve(C.f[v], 0, 102, '54px Marcador', '#15111A', sai(p(t, z, z + .6)), 620); escreve(C.f[v + 1], 0, 176, '54px Marcador', '#15111A', sai(p(t, z + .45, z + 1.05)), 620); g.restore() }
}
