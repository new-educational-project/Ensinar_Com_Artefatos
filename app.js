'use strict';
const $=id=>document.getElementById(id);
// Capas verticais somente em navegadores identificados como Android.
const isAndroid = /Android/i.test(navigator.userAgent || '') || /^Android$/i.test(navigator.userAgentData?.platform || '');
// V2.7 — nomes exatos dos PNG que ficam na raiz do GitHub Pages.
const COVER_FILES = Object.freeze({
  "bingo": {
    "desktop": "Bingo Inteligente_ Método POE.png",
    "android": "Bingo inteligente_ método POE-1.png"
  },
  "gems": {
    "desktop": "Estúdio de criação Gems com IA.png",
    "android": "Eduarte_ estúdio de criação GEMS-3.png"
  },
  "biblioteca": {
    "desktop": "Cartão Editar na biblioteca digital.png",
    "android": "Biblioteca digital EDUARTE-2.png"
  },
  "memoria": {
    "desktop": "Jogo da memória com grade simétrica.png",
    "android": "Jogo da Memória EDUARTE-5.png"
  },
  "leo": {
    "desktop": "Robô Léo_ Jornada Gamificada de Aprendizagem.png",
    "android": "Robô Léo_ Missões de Aprendizagem-6.png"
  },
  "circuito": {
    "desktop": "Circuito do conhecimento_ perguntar, desafiar, responder.png",
    "android": "Circuito do conhecimento_ perguntar, desafiar, responder-4.png"
  }
});
// Os nomes das capas têm prioridade sobre o catálogo anterior para conservar URLs e repositórios já cadastrados.

document.documentElement.classList.toggle('android-mode',isAndroid);
function coverSource(name){return window.EDUARTE_PREVIEW_IMAGES?.[name] || safeCover(name)}

function safeURL(v){if(!v)return '';try{let u=new URL(v);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}}
function safeCover(v){if(!v)return '';if(safeURL(v))return safeURL(v);if(/^[^/\\?#:]+\.(png|jpe?g|webp|avif|svg|gif)$/i.test(v))return './'+encodeURIComponent(v);return ''}
function normalize(a){if(!Array.isArray(a)||a.length>300)throw Error('O catálogo deve ser uma lista de até 300 artefatos.');let ids=new Set();return a.map((p,i)=>{if(!p||typeof p!=='object'||typeof p.title!=='string'||!p.title.trim())throw Error('Título inválido no item '+(i+1));let id=String(p.id||'artefato-'+i).slice(0,100);if(ids.has(id))throw Error('Identificador duplicado: '+id);ids.add(id);return {id,title:p.title.trim().slice(0,100),category:String(p.category||'Outros').trim().slice(0,70)||'Outros',short:String(p.short||'').slice(0,180),description:String(p.description||'').slice(0,8000),tags:Array.isArray(p.tags)?p.tags.map(String).slice(0,30):[],url:safeURL(p.url),repo:safeURL(p.repo),cover:typeof p.cover==='string'&&safeCover(p.cover)?p.cover:'',featured:p.featured===true}})}
const projects=normalize(window.EDUVERSE_CATALOG||[]);
for (const p of projects) {
  if (Object.prototype.hasOwnProperty.call(COVER_FILES,p.id)) p.cover=COVER_FILES[p.id].desktop;
}
let category='Todos',featureIndex=0;
const revisedDescriptions = {"bingo": "Artefato multidisciplinar de associação de conceitos por meio de sorteios personalizados. O método POE (Predizer, Observar e Explicar) orienta a formulação de hipóteses, a observação de evidências e a argumentação. O professor define a estratégia pedagógica e os estudantes podem participar da autoria dos desafios.\nIdeal para revisão de conteúdos e avaliação formativa.", "gems": "Estúdio de criação de recursos educacionais com inteligência artificial, orientado pela intencionalidade pedagógica. Espaço de apoio à elaboração, personalização e compartilhamento de materiais de professores para professores.\nPossibilidade de inúmeros formatos de materiais: apresentações, textos, HQ, avaliações, planejamentos, material adaptado e personalizado para promover a inclusão.", "biblioteca": "Biblioteca digital imersiva para leitura, pesquisa, criação e publicação. O professor pode reunir suas próprias publicações editando e fazendo uso em apresentações tela cheia enquanto explica o conteúdo; abre novas páginas com recursos textuais ou geométricos.\nPode transformar antigos PDF e apresentações em materiais interativos, é o chamado Flipbook digital.", "memoria": "Experiência de associação e descoberta de pares que mobiliza a atenção e a memória durante a aprendizagem. Prático de usar tanto nos pares de conceitos e significados; imagem e texto, ou pares de imagens.", "leo": "Jornada gamificada de aprendizagem que articula missões, desafios e evolução. A proposta aproxima a investigação, o pensamento computacional e a participação ativa do estudante.\n\nOs temas do jogo circulam entre: higiene, higiene do sono, rendimento escolar, sustentabilidade e diversidade cultural. Baseado na ideia original da implementação no GE pela Profª Valéria, e aprimorado pelo Profº Diovani, na intervenção pedagógica da pós-graduação em Metodologias Ativas, Tecnologias Educacionais e BNCC.", "palavra": "Em sua jogabilidade lembra o “jogo da forca”, mas sem fazer referência a este nome. Onde o participante precisa responder uma pergunta, registrando como resposta uma única palavra, com a opção de indicar letras que a palavra possui ou não enquanto apresenta hipóteses para suas respostas."};
for (const p of projects) { if (Object.prototype.hasOwnProperty.call(revisedDescriptions,p.id)) p.description=revisedDescriptions[p.id]; }

const featured=()=>projects.filter(p=>p.featured), get=id=>projects.find(p=>p.id===id), text=(id,v)=>$(id).textContent=v, pad=n=>String(n).padStart(2,'0');
function el(tag,cls,txt){let n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function btn(cls,txt,fn){let b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b}
function showImage(img,p,onMissing=()=>{}){
  const landscape=coverSource(p.cover);
  const portrait=isAndroid && Object.prototype.hasOwnProperty.call(COVER_FILES,p.id) ? coverSource(COVER_FILES[p.id].android) : '';
  const mark=vertical=>{img.classList.toggle('portraitCover',vertical);const wrapper=img.parentElement;if(wrapper?.matches('.coverWrap,.featureImage'))wrapper.classList.toggle('portraitCover',vertical)};
  img.alt='Capa de '+p.title;
  function apply(src,vertical){mark(vertical);img.hidden=!src;if(src)img.src=src;else{img.removeAttribute('src');onMissing()}}
  img.onerror=()=>{if(img.classList.contains('portraitCover')&&landscape){apply(landscape,false)}else{img.onerror=null;img.hidden=true;mark(false);onMissing()}};
  apply(portrait||landscape,!!portrait);
  return !!(portrait||landscape);
}
function cardImage(p){let w=el('div','coverWrap'),fallback=el('div','placeholder',p.title),img=el('img','artifactCover');img.loading='lazy';img.decoding='async';w.append(img,fallback);fallback.hidden=showImage(img,p,()=>{fallback.hidden=false});return w}
function renderFeature(){let list=featured();$('feature').hidden=!list.length;$('featureDetails').hidden=!list.length;if(!list.length)return;featureIndex=(featureIndex%list.length+list.length)%list.length;let p=list[featureIndex];showImage($('featureImage'),p);$('featureImageButton').style.backgroundImage='none';if(!safeCover(p.cover))$('featureImageButton').setAttribute('aria-label',p.title+' — detalhes');text('featureNumber',pad(featureIndex+1)+' / '+pad(list.length));text('featureCategory',p.category);text('featureTitle',p.title);$('featureDots').replaceChildren(...list.map((p,i)=>{let b=btn(i===featureIndex?'active':'',undefined,()=>{featureIndex=i;renderFeature()});b.setAttribute('aria-label','Destacar '+p.title);b.setAttribute('aria-pressed',String(i===featureIndex));return b}));$('prevFeature').disabled=list.length<2;$('nextFeature').disabled=list.length<2}
function renderCatalog(){let list=featured();let cats=['Todos',...new Set(list.map(p=>p.category))];if(!cats.includes(category))category='Todos';$('filters').replaceChildren(...cats.map(c=>{let b=btn(category===c?'active':'',c,()=>{category=c;renderCatalog()});b.setAttribute('aria-pressed',String(category===c));return b}));let results=list.filter(p=>category==='Todos'||category===p.category);$('cards').replaceChildren(...results.map(p=>{let a=el('article','artifact'),body=el('div','artifactBody'),foot=el('div','artifactFoot');foot.append(btn('go','Conhecer →',()=>details(p.id)));body.append(el('h3','',p.title),foot);a.append(cardImage(p),body);return a}));text('resultCount',results.length+' '+(results.length===1?'artefato':'artefatos'));$('empty').hidden=!!results.length;text('statCount',pad(list.length));}
function renderAll(){renderFeature();renderCatalog()}
function details(id){let p=get(id);if(!p)return;showImage($('detailImage'),p);text('detailCategory',p.category.toUpperCase());text('detailTitle',p.title);text('detailDescription',p.description||p.short);$('detailTags').replaceChildren(...p.tags.map(t=>el('span','',t)));text('detailStatus',p.url?'Endereço de acesso cadastrado. O recurso será aberto em uma nova aba.':'Este artefato ainda não tem endereço de execução cadastrado.');$('launch').hidden=!p.url;if(p.url)$('launch').href=p.url;else $('launch').removeAttribute('href');$('repoLink').hidden=!p.repo;if(p.repo)$('repoLink').href=p.repo;else $('repoLink').removeAttribute('href');if(!$('detailDialog').open)$('detailDialog').showModal()}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());for(let d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d)d.close()});$('resetFilters').onclick=()=>{category='Todos';renderCatalog()};$('prevFeature').onclick=()=>{featureIndex--;renderFeature()};$('nextFeature').onclick=()=>{featureIndex++;renderFeature()};$('featureDetails').onclick=$('featureImageButton').onclick=()=>{let p=featured()[featureIndex];if(p)details(p.id)};renderAll();
