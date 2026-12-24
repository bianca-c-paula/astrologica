import json,glob,os,shutil,subprocess
from concurrent.futures import ThreadPoolExecutor
D='/home/user/astrologica/posts/janeiro-2027'
L=[
(1,18,'Tarô','0101-o-mago',"O Mago é a carta de número 1, e hoje é dia 1. Na mesa dele estão os quatro naipes: bastão, taça, espada e pentáculo. Tudo de que ele precisa pra começar já está ali. O que você já tem na mesa pra começar 2027?",'tarot omago arcanosmaiores 2027'),
(2,18,'Signos','0102-elementos',"Fogo, terra, ar e água: cada elemento reúne três signos e tem o seu jeito de começar o ano. Seu Sol pode ser de um e a sua Lua de outro, então vale ler os dois. Qual deles é você em janeiro?",'signos elementos astrologia anonovo'),
(3,19,'Horóscopo','0103',"Horóscopo da semana de 4 a 10 de janeiro, para os 12 signos. Quinta tem Lua Nova em Capricórnio, a primeira do ano, e Vênus entra em Sagitário no mesmo dia. No domingo, Marte fica retrógrado em Virgem. Qual é o seu signo?",'horoscopodasemana horoscopo signos astrologia'),
(4,18,'Tarô','0104-justica',"Some os números de 2027 e chegue a 11, A Justiça no baralho Rider-Waite. A balança pesa os fatos e a espada corta a dúvida. É uma boa carta pra um ano de conversas honestas e combinados claros. Que decisão você quer tomar com calma este ano?",'tarot ajustica cartadoano 2027'),
(5,18,'Védica','0105-vedica',"A astrologia védica, da Índia, usa o zodíaco sideral. A ocidental costuma usar o tropical. Entre os dois existe hoje uma diferença de uns 24 graus, por isso muita gente muda de signo de um mapa pro outro. Um não anula o outro. Você já viu o seu mapa védico?",'astrologiavedica jyotish mapaastral signos'),
(6,18,'Tarô','0106-reis',"Hoje é Dia de Reis, e o tarô também tem os seus. São quatro, um de cada naipe, e cada um cuida das coisas do seu jeito. Qual desses reis você seria? E qual você chamaria pra um café?",'diadereis tarot arcanosmenores cartasdetarot'),
(7,19,'Lua','nova.mp4',"A primeira Lua Nova de 2027 foi hoje, às 17h25, em Capricórnio. É um signo que gosta de plano possível e de passo firme. Lua Nova combina com começo pequeno. O que você quer começar?",'luanova luanovaemcapricornio capricornio astrologia'),
(8,18,'Planetas','0108-venus',"Vênus está em Sagitário desde ontem e fica até 3 de fevereiro. O planeta do afeto no signo da viagem: mais riso, mais franqueza e vontade de conhecer gente e lugar novo. Pra onde você iria com quem você gosta?",'venusemsagitario sagitario astrologia signos'),
(9,18,'Chinesa','0109-animais',"No horóscopo chinês, o animal vem do ano em que você nasceu. Só que o ano chinês começa entre o fim de janeiro e o fim de fevereiro, então quem nasceu nesse comecinho pode ser do animal anterior. Qual é o seu?",'horoscopochines astrologiachinesa zodiacochines signochines'),
(10,19,'Horóscopo','0110',"Horóscopo da semana de 11 a 17 de janeiro, para os 12 signos. Na quarta, Mercúrio entra em Aquário e a conversa fica mais solta. Na sexta tem Lua Crescente em Áries, boa pra decidir o próximo passo. Qual é o seu signo?",'horoscopodasemana horoscopo signos astrologia'),
(11,18,'Planetas','0111-marte',"Marte ficou retrógrado ontem, em Virgem, e segue assim até 1º de abril. Visto da Terra, ele parece andar pra trás no céu. Na astrologia, é tempo de rever o ritmo, retomar o que parou e brigar menos por detalhe. Qual projeto antigo merece uma segunda chance?",'marteretrogrado virgem astrologia signos'),
(12,18,'Cabala','0112-cabala',"A Árvore da Vida é o desenho central da Cabala: dez esferas ligadas por vinte e dois caminhos. A Cabala hermética liga cada esfera a um astro e às cartas numeradas do tarô, do Ás ao Dez. Qual dessas palavras você quer por perto agora: bondade, força, beleza ou fundamento?",'cabala arvoredavida tarot hermetismo'),
(13,18,'Planetas','0113-mercurio',"Mercúrio entrou em Aquário nesta madrugada e fica até 31 de janeiro. A conversa sai do óbvio, a curiosidade aumenta e ideia estranha ganha ouvinte. Que assunto você tem vontade de aprender este mês?",'mercurioemaquario aquario astrologia signos'),
(14,18,'Védica','0114-sankranti',"Makar Sankranti marca a entrada do Sol em Capricórnio no zodíaco sideral. É festa de colheita em várias partes da Índia, com pipas, doces de gergelim e banho nos rios. O que você colheu nos últimos meses e quer agradecer?",'makarsankranti astrologiavedica india jyotish'),
(15,18,'Lua','0115-crescente',"A Lua ficou meio acesa hoje, às 17h35, em Áries. Uma semana depois da Lua Nova, é hora de ajustar a rota e dar o próximo passo. O que você começou no dia 7 e ainda está de pé?",'luacrescente aries astrologia fasesdalua'),
(16,18,'Tarô','0116-detalhes',"As cartas do Rider-Waite foram ilustradas por Pamela Colman Smith em 1909, e ela encheu os cantos de detalhes. Separei quatro que passam batido. Qual deles você nunca tinha visto?",'tarot riderwaite pamelacolmansmith cartasdetarot'),
(17,19,'Horóscopo','0117',"Horóscopo da semana de 18 a 24 de janeiro, para os 12 signos. Na quarta, o Sol entra em Aquário. Na sexta tem Lua Cheia em Leão, a mais próxima da Terra em 2027. Qual é o seu signo?",'horoscopodasemana horoscopo signos astrologia'),
(18,18,'I Ching','0118-iching',"O I Ching é um livro chinês muito antigo, feito de 64 figuras de seis linhas. A terceira fala justamente de começos difíceis: a imagem é a de um broto abrindo caminho na terra. O que na sua vida ainda está embaixo da terra, mas crescendo?",'iching hexagrama taoismo oraculo'),
(19,18,'Chinesa','0119-trios',"Na astrologia chinesa, os doze animais formam quatro trios que costumam se entender com facilidade. Isso não quer dizer que os outros pares não funcionam, só que esses começam a conversa mais à vontade. Em qual trio você está?",'horoscopochines astrologiachinesa zodiacochines compatibilidade'),
(20,19,'Signos','sol.mp4',"O Sol entrou em Aquário hoje e fica até 18 de fevereiro. É tempo de pensar no grupo, testar jeito novo e dar espaço pro que é diferente. Feliz temporada pra quem é de Aquário! Que ideia estranha sua merece uma chance?",'aquario solemaquario temporadadeaquario astrologia'),
(21,18,'Védica','0121-lua-vedica',"Na astrologia védica, a Lua passa por 27 estrelas, chamadas nakshatras, e cada uma tem um animal. Ele fala do seu jeito de se aproximar e de criar intimidade. Pra achar o seu, veja em qual nakshatra estava a Lua quando você nasceu. Que animal você acha que é?",'nakshatra astrologiavedica jyotish lua'),
(22,20,'Lua','leao.mp4',"A Lua Cheia de hoje, em Leão, é a mais próxima da Terra em 2027. Leão gosta de alegria, de palco e de quem fala com o coração. O que você fez este mês que merece aplauso?",'luacheia luacheiaemleao leao astrologia'),
(23,18,'Signos','0123-mensagem',"Cada signo com o celular na mão. Vale conferir também o seu Mercúrio, que é o planeta da conversa. Acertou o seu? Marca aquela pessoa que manda cinco áudios.",'signos humor astrologia memesdesignos'),
(24,19,'Horóscopo','0124',"Horóscopo da semana de 25 a 31 de janeiro, para os 12 signos. Na quinta, Vênus e Júpiter ficam em harmonia, um céu generoso. Na sexta tem Lua Minguante em Escorpião, boa pra encerrar. Qual é o seu signo?",'horoscopodasemana horoscopo signos astrologia'),
(25,18,'Sinastria','0125-sinastria',"Sinastria é a comparação entre dois mapas. O signo solar sozinho conta pouco dessa história. Lua, Vênus, Marte e Mercúrio mostram melhor como vocês cuidam, se atraem e conversam. Serve pra amor, amizade e família. Com quem você faria a sua?",'sinastria mapaastral astrologia relacionamentos'),
(26,18,'Mapa astral','0126-casas',"As doze casas dividem o mapa astral em áreas da vida. O planeta diz o quê, o signo diz como e a casa diz onde. Elas dependem da hora e do lugar em que você nasceu. Em qual casa está o seu Sol?",'mapaastral casasastrologicas astrologia signos'),
(27,18,'Chinesa','0127-cinco',"Além do animal, o ano chinês tem um elemento, e ele aparece no último número do ano. 2027 termina em 7, então é Fogo: Cabra de Fogo. Se você nasceu em janeiro ou fevereiro, confira se o ano chinês já tinha virado. Qual é o seu elemento?",'horoscopochines cincoelementos astrologiachinesa zodiacochines'),
(28,18,'I Ching','0128-moedas',"Três moedas jogadas seis vezes, com uma pergunta na cabeça. Cada jogada vira uma linha, de baixo pra cima, até formar um hexagrama. Se as três moedas caem iguais, a linha muda e surge uma segunda figura. O que você perguntaria?",'iching hexagrama oraculo moedas'),
(29,18,'Lua','0129-minguante',"Lua Minguante em Escorpião, desde hoje cedo. É a última fase de janeiro: bom momento pra terminar o que ficou pela metade, limpar uma gaveta e dormir mais cedo. O que pode ir embora com o mês?",'luaminguante escorpiao astrologia fasesdalua'),
(30,18,'Chinesa','0130-ano-cabra',"O Ano da Cabra de Fogo começa em 6 de fevereiro, mesmo dia do eclipse do Sol. É um ano de arte, cuidado e gente por perto. Aqui vai uma frase pra cada animal, como tendência e não como regra. Qual é a sua?",'anodacabra anonovochines horoscopochines 2027'),
(31,19,'Horóscopo','0131',"Horóscopo da semana de 1 a 7 de fevereiro, para os 12 signos. Vênus entra em Capricórnio na quarta e no sábado tem eclipse do Sol em Aquário, visível no Brasil, junto com o Ano Novo Chinês. Qual é o seu signo?",'horoscopodasemana horoscopo eclipse signos'),
]
out={};pag=[];jobs=[]
for d,h,tema,k,t,tags in L:
    assert '\u2014' not in t and '\u2013' not in t
    base=f'01{d:02}'
    if k.endswith('mp4'): fs=[(f'r/{k}',f'{base}-lua-{k}' if k!='sol.mp4' else f'{base}-{k}')];tipo='REEL'
    elif tema=='Horóscopo': fs=[(f'horo/{k}/horo-{i:02}.jpg',f'{k}-horo-{i:02}.jpg') for i in range(13)];tipo='POST + STORY'
    else: fs=[(f,os.path.basename(f)) for f in sorted(glob.glob(f'o/{k}.jpg')+glob.glob(f'o/{k}-[0-9].jpg'))];tipo='POST'
    assert fs,k
    st=[(f'horo/{k}/horo-story.jpg',f'{k}-horo-story.jpg')] if tema=='Horóscopo' else []
    for a,b in fs+st: shutil.copy(a,f'{D}/{b}'); jobs.append((a,b))
    txt=t+'\n\n'+' '.join('#'+x for x in tags.split())
    out[f'2027-01-{d:02}T{h}:00']={'tipo':tipo,'tema':tema,'midia':[b for _,b in fs],'texto':txt,**({'story':st[0][1]} if st else {})}
    pag.append(dict(d=d,h=h,tema=tema,m=[b for _,b in fs],t=txt,**({'s':st[0][1]} if st else {})))
def red(j):
    a,b=j
    if b.endswith('mp4'):
        subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-vf','scale=540:-2','-crf','23','-c:a','copy','-movflags','+faststart','pag/m/'+b],check=True)
        subprocess.run(['ffmpeg','-v','error','-y','-ss','8','-i',a,'-frames:v','1','-vf','scale=540:-2','pag/m/'+b[:-4]+'-capa.jpg'],check=True)
    else: subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-vf','scale=720:-2','-q:v','4','pag/m/'+b],check=True)
with ThreadPoolExecutor(8) as p: list(p.map(red,jobs))
open(D+'/legendas.json','w').write('{\n'+',\n'.join('  '+json.dumps(k)+': '+json.dumps(v,ensure_ascii=False) for k,v in out.items())+'\n}\n')
html=r'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Janeiro no Instagram</title>
<meta name="claude:search" content="Calendário de posts do Instagram para janeiro de 2027, com 31 dias de astrologia, tarô, horóscopo chinês, astrologia védica, I Ching e cabala. Mostra cada imagem, carrossel e vídeo com horário e legenda, e filtra por tema. Fundo escuro com colagem em lilás, verde e creme. Também chamado de prévia de feed ou calendário editorial.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Permanent+Marker&family=UnifrakturCook:wght@700&display=swap">
<style>
:root{color-scheme:dark}*{box-sizing:border-box;min-width:0}
body{margin:0;background:#191420;color:#F3EDE6;font:16px/1.55 Inter,sans-serif;overflow-x:clip}
header,main{max-width:1240px;margin:auto;padding:24px max(16px,4vw)}header{padding-bottom:8px}
h1{font:700 clamp(40px,8vw,52px)/1.05 UnifrakturCook,serif;margin:0 0 8px}p{margin:0;max-width:62ch}
nav{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}
button{font:600 15px Inter,sans-serif;min-height:44px;padding:0 14px;border:0;background:#33293f;color:#F3EDE6;cursor:pointer}
button[aria-pressed=true]{background:#C58BF2;color:#15111A}:focus-visible{outline:3px solid #A9C46C;outline-offset:2px}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:36px 28px}
article{display:flex;flex-direction:column;gap:12px}
h2{font:700 34px/1 UnifrakturCook,serif;margin:0;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
h2 span{font:20px "Permanent Marker",cursive;color:#A9C46C}h2 small{font:400 15px Inter,sans-serif;color:#cfc4da;margin-left:auto}
.f{position:relative}.r{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;background:#0f0b14;scrollbar-width:none}
.r>*{flex:0 0 100%;width:100%;scroll-snap-align:start;display:block;aspect-ratio:4/5;object-fit:contain}
.f button{position:absolute;top:50%;translate:0 -50%;width:44px;padding:0;background:#F3EDE6;color:#15111A;font-size:20px}.f .a{left:0}.f .p{right:0}
.n{font-size:14px;color:#cfc4da}article p{white-space:pre-line;font-size:15px}
</style></head><body>
<header><h1>Janeiro no Instagram</h1><p>Um post por dia, com todos os conhecimentos do site. Nada foi agendado ainda.</p><nav id="filtros"></nav></header>
<main id="lista"></main>
<script>
{
const P = __P__
const S = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
const temas = ['Todos', ...new Set(P.map(p => p.tema))]
const midia = (p, m, i) => m.endsWith('mp4') ? `<video src="m/${m}" poster="m/${m.replace('.mp4', '-capa.jpg')}" controls playsinline preload="none"></video>` : `<img src="m/${m}" loading="lazy" alt="Post do dia ${p.d}, imagem ${i + 1}">`
const mostra = tema => {
  filtros.innerHTML = temas.map(t => `<button aria-pressed="${t === tema}">${t}</button>`).join('')
  lista.innerHTML = P.filter(p => tema === 'Todos' || p.tema === tema).map(p => {
    const m = [...p.m, ...(p.s ? [p.s] : [])]
    return `<article><h2>${p.d}<span>${p.tema}</span><small>${S[(p.d + 4) % 7]}, ${p.h}h</small></h2><div class="f"><div class="r" tabindex="0" aria-label="Imagens do dia ${p.d}">${m.map((x, i) => midia(p, x, i)).join('')}</div>${m.length > 1 ? '<button class="a" aria-label="Anterior">‹</button><button class="p" aria-label="Próxima">›</button>' : ''}</div>${m.length > 1 ? `<div class="n">${p.m.length} imagens${p.s ? ' e um story' : ''}</div>` : ''}<p>${p.t}</p></article>`
  }).join('')
}
filtros.onclick = e => e.target.tagName === 'BUTTON' && mostra(e.target.textContent)
lista.onclick = e => { const b = e.target.closest('.f button'); if (!b) return; const r = b.parentElement.querySelector('.r'); r.scrollBy({ left: r.clientWidth * (b.className === 'a' ? -1 : 1), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
lista.onkeydown = e => { if (!e.target.classList.contains('r') || !/Arrow(Left|Right)/.test(e.key)) return; e.preventDefault(); e.target.scrollBy({ left: e.target.clientWidth * (e.key === 'ArrowLeft' ? -1 : 1) }) }
mostra('Todos')
}
</script></body></html>'''
open('pag/index.html','w').write(html.replace('__P__',json.dumps(pag,ensure_ascii=False)))
print(len(out),len(jobs),max(len(v['texto']) for v in out.values()))
