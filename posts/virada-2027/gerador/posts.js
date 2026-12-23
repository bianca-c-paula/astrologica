const W = 1080, H = 1350, c = document.querySelector('canvas'), g = c.getContext('2d')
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

const morro = (cor, base, f, a) => { g.fillStyle = cor; for (let i = 0; i < 91; i++) { const h = Math.round((Math.sin(i * .07 + f) * 6 + Math.sin(i * .19 + f * 2) * 2) * a) * 12; g.fillRect(i * 12, base - h, 12, H) } }

const LILAS = '#C58BF2', VERDE = '#A9C46C', CREME = '#F3EDE6', TINTA = '#15111A', ROXO = '#8E4FC4', AMARELO = '#FFD23E'
const G = n => `700 ${n}px Gotica`, M = n => `${n}px Marcador`, N = n => `500 ${n}px Inter`
const ceu = (ate = H) => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#191420'; g.fillRect(0, 0, W, H); limite = ate }
let limite = H
const livre = (x, y, m) => { const q = g.getImageData(x - m, y - m, 2 * m, 2 * m).data; for (let i = 0; i < q.length; i += 4) if (q[i + 3] && (q[i] !== 25 || q[i + 1] !== 20 || q[i + 2] !== 32)) return false; return true }
const estrelas = () => { NEVE.forEach((n, i) => { const y = n.y % H; if (y > limite || !livre(n.x, y, 30)) return; g.globalAlpha = .3 + (i % 5) * .12; if (i % 9 === 0) estrelinha(n.x, y, 4, i % 2 ? LILAS : '#FFF9AA'); else { g.fillStyle = CREME; g.fillRect(Math.round(n.x / 3) * 3, Math.round(y / 3) * 3, n.s * .7, n.s * .7) } }); g.globalAlpha = 1 }
const linha = (txt, x, y, f, cor, larg = 900, lado = 'center') => { g.font = f; const w = g.measureText(txt).width, e = Math.min(1, larg / w); g.save(); g.translate(x, y); g.scale(e, e); g.textAlign = lado; g.fillStyle = cor; g.fillText(txt, 0, 0); g.restore() }
const quebra = (txt, x, y, f, cor, larg, entre, lado = 'center') => { g.font = f; let a = ''; for (const w of txt.split(' ')) { const n = a ? a + ' ' + w : w; if (g.measureText(n).width > larg && a) { linha(a, x, y, f, cor, larg, lado); y += entre; a = w } else a = n } linha(a, x, y, f, cor, larg, lado); return y + entre }
const no = (x, y, a, f) => { g.save(); g.translate(x, y); g.rotate(a); f(); g.restore() }
const reticula = (R, cor) => { g.fillStyle = cor; for (let a = -R; a < R; a += 17) for (let b = -R; b < R; b += 17) { const q = (Math.hypot(a + R / 2, b + R / 2) / (R * 1.5) - .62) * 11; if (q > .6) { g.beginPath(); g.arc(a + (Math.round(b / 17) % 2) * 8, b, Math.min(q, 6.4), 0, 7); g.fill() } } }
const disco = (x, y, R, cor, ret, halo) => { g.save(); g.translate(x, y); if (halo) for (let k = 3; k; k--) { g.globalAlpha = .08; g.fillStyle = halo; g.beginPath(); g.arc(0, 0, R + k * R * .15, 0, 7); g.fill() } g.globalAlpha = 1; g.fillStyle = cor; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.clip(); if (ret) reticula(R, ret); g.restore() }
const simbolo = (txt, x, y, n, cor) => { g.save(); g.font = `${n}px Simbolos`; g.fillStyle = cor; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const m = g.measureText(txt + '\ufe0e'); g.fillText(txt + '\ufe0e', x, y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); g.restore() }
const quadrado = (x, y, l, a, sinal, cor = '#8E4FC4') => { no(x, y, a, () => { g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(-l / 2 + 8, -l / 2 + 10, l, l); g.fillStyle = CREME; g.fillRect(-l / 2, -l / 2, l, l); simbolo(sinal, 0, 0, l * .68, cor) }); fita(x, y - l / 2, l * .55, a * -2) }
const datas = (t, itens, corpo, extra) => {
  ceu(); extra && extra(); linha(t, 70, 190, G(112), CREME, 940, 'left'); let y = 262
  itens.forEach(([d, q], i) => { const a = i % 2 ? .009 : -.011; papel(70, 940, 196, y, a); no(110, y, a, () => { linha(d, 0, 98, M(56), '#6E3AA0', 860, 'left'); linha(q, 0, 156, N(34), TINTA, 860, 'left') }); y += 252 })
  quebra(corpo, 70, y + 74, N(40), CREME, 930, 58, 'left')
}
const POSTS = {
  '1225-mercurio': () => {
    ceu(); disco(500, 400, 235, LILAS, ROXO, LILAS); simbolo('☿', 500, 395, 300, TINTA); quadrado(812, 575, 190, .11, '♑')
    papel(60, 960, 292, 745, -.012); no(540, 745, -.012, () => { linha('Mercúrio em Capricórnio', 0, 150, G(140), TINTA, 870); linha('de hoje até 13 de janeiro', 0, 232, M(48), '#6E3AA0', 800) })
    linha('A conversa fica mais direta.', 540, 1150, M(50), CREME); linha('Bom momento pra tirar um plano do papel.', 540, 1222, N(38), CREME)
  },
  '1226-carta-do-ano': () => {
    ceu(); linha('Que carta foi', 540, 122, G(108), CREME); linha('o seu 2026?', 540, 224, G(108), CREME)
    ;[['torre', 'A Torre', 'caiu, e abriu espaço', 285, 460, -.04], ['eremita', 'O Eremita', 'mais silêncio, mais clareza', 795, 460, .03], ['roda', 'A Roda', 'mudou tudo de lugar', 285, 980, .035], ['sol', 'O Sol', 'enfim, um respiro', 795, 980, -.03]].forEach(([k, n, f, x, y, a], i) => { carta(x, y, 214, a, 0, k, 1); fita(x, y - 184, 120, a * -2 + .04); linha(n, x, y + 246, G(56), i % 3 ? VERDE : LILAS); linha(f, x, y + 292, N(31), CREME, 470) })
  },
  '1228-ceu2027-0': () => {
    ceu(); disco(540, 430, 262, AMARELO, '#E0922E', AMARELO); disco(540, 430, 226, TINTA); for (let i = 0; i < 5; i++) estrelinha(220 + i * 160, [180, 130, 760, 110, 740][i], 7, i % 2 ? LILAS : '#FFF9AA')
    papel(60, 960, 330, 815, -.012); no(540, 815, -.012, () => { linha('O céu de 2027', 0, 170, G(170), TINTA, 860); linha('as datas pra guardar', 0, 262, M(54), '#6E3AA0', 800) })
  },
  '1228-ceu2027-1': () => datas('Dois eclipses do Sol', [['6 de fevereiro', 'Anular, em Aquário. Dá pra ver no Brasil.'], ['2 de agosto', 'Total, em Leão. Aparece na Espanha e no Egito.']], 'Eclipse costuma marcar troca de capítulo. Em São Paulo, no começo da tarde de 6 de fevereiro, a Lua cobre quase 80% do Sol. Pra olhar, só com óculos próprios pra eclipse.', () => { disco(880, 1200, 96, AMARELO, '#E0922E', AMARELO); disco(880, 1200, 80, TINTA) }),
  '1228-ceu2027-2': () => datas('Mercúrio retrógrado', [['9 de fevereiro a 3 de março', 'Começa em Peixes e volta pra Aquário.'], ['10 de junho a 4 de julho', 'Começa em Câncer e volta pra Gêmeos.'], ['7 a 28 de outubro', 'Começa em Escorpião e volta pra Libra.']], 'Três fases boas pra revisar, reler e retomar conversas. A vida segue normal.'),
  '1228-ceu2027-3': () => datas('Marte retrógrado', [['10 de janeiro a 1º de abril', 'Começa em Virgem e volta pra Leão.']], 'Marte fala de energia e iniciativa. Quando fica retrógrado, o ritmo baixa e projetos antigos pedem outra olhada. Se o ano começar devagar pra você, tudo bem.', () => { disco(800, 1010, 170, '#D6304A', '#7A1830', '#D6304A'); simbolo('♂', 800, 1010, 220, CREME) }),
  '1228-ceu2027-4': () => datas('Júpiter em Virgem', [['a partir de 26 de julho', 'Fica até agosto de 2028.']], 'Até lá ele segue em Leão, com vontade de aparecer e criar. Em Virgem, crescer passa pelo cuidado com o detalhe: rotina, saúde e trabalho bem feito.', () => { disco(800, 1010, 170, LILAS, ROXO, LILAS); simbolo('♃', 800, 1010, 220, TINTA) }),
  '1228-ceu2027-5': () => { datas('Ano da Cabra de Fogo', [['6 de fevereiro de 2027', 'Ano Novo Chinês, no mesmo dia do eclipse.']], 'Na tradição chinesa, a Cabra fala de delicadeza, arte e vida em grupo. O Fogo traz calor e vontade de se mostrar.'); g.save(); g.textAlign = 'center'; disco(800, 1010, 170, AMARELO, '#E0922E', AMARELO); g.font = '230px Chines'; g.fillStyle = '#B3263C'; g.textBaseline = 'middle'; g.fillText('羊', 800, 1018); g.restore() },
  '1229-o-mundo': () => {
    ceu(); no(320, 470, 0, () => {}); carta(300, 480, 400, -.035, 0, 'mundo', 1); fita(300, 140, 170, .05)
    linha('O Mundo', 555, 300, G(140), CREME, 470, 'left'); quebra('a carta de quem chega ao fim de um ciclo', 555, 390, M(48), VERDE, 460, 64, 'left')
    papel(60, 960, 372, 895, .009); no(110, 895, .009, () => quebra('Terminar também é uma conquista. Antes de pensar em tudo que falta pra 2027, vale olhar o que você já deu conta de fazer este ano, até o que ninguém viu.', 0, 92, N(42), TINTA, 860, 62, 'left'))
  },
  '1231-feliz-2027': () => {
    ceu(1100); morro('#3B2358', 1180, 1.2, .7); morro('#7D3FB5', 1262, 3.4, .6)
    ;[[180, 250, LILAS], [905, 215, VERDE], [150, 700, VERDE], [930, 660, LILAS]].forEach(([x, y, cor], j) => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; for (let k = 1; k < 5; k++) { g.fillStyle = k % 2 ? cor : '#FFF9AA'; const z = 13 - k; g.fillRect(x + Math.cos(a) * k * 27 - z / 2, y + Math.sin(a) * k * 27 - z / 2, z, z) } } })
    astra(540, 690, 7.6, { asa: 1, resp: 0, aur: 0, gorro: null, olho: 7, boca: 11, pulo: 0, amassa: 0 })
    papel(60, 960, 322, 740, -.012); no(540, 740, -.012, () => { linha('Feliz 2027', 0, 184, G(180), TINTA, 850); linha('no seu tempo, do seu jeito', 0, 266, M(50), '#6E3AA0', 800) })
  },
}
window.faz = k => { sem = 9; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; POSTS[k](); estrelas() }
window.lista = Object.keys(POSTS)
