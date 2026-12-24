/* Studio facile. S'appuie sur les fonctions de Studio (editor, style, setMedia, addSection…). */
(()=>{
const ICONS={
 briefcase:'M3 7h18v13H3zM8 7V4h8v3M3 12l9 2 9-2M12 12v4',
 tools:'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',shape:'M4 14h7v7H4zM17.5 21a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 2l5 8H7z',heart:'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z',star:'M12 3l3 6 6 1-4.500 4.500 1 6.500-5.500-3-5.500 3 1-6.500L3 10l6-1z',mail:'M3 6h18v13H3zM3 7l9 7 9-7',save:'M12 4v12M7 11l5 5 5-5M4 20h16',cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',camera:'M4 7h4l2-3h4l2 3h4v12H4zM12 9.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7',film:'M3 5h18v14H3zM8 5v14M16 5v14M3 12h18',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5',pause:'M8 5v14M16 5v14',check:'M4 12l5 6L20 6',
 plus:'M12 5v14M5 12h14',pages:'M6 3h9l4 4v14H6zM15 3v4h4',media:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M16 9h.01',text:'M5 6V4h14v2M12 4v16M9 20h6',more:'M5 12h.01M12 12h.01M19 12h.01',
 close:'M6 6l12 12M18 6L6 18',up:'M12 19V5M6 11l6-6 6 6',down:'M12 5v14M6 13l6 6 6-6',left:'M19 12H5M11 6l-6 6 6 6',right:'M5 12h14M13 6l6 6-6 6',copy:'M9 9h11v11H9zM5 15H4V4h11v1',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
 gear:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',pen:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',swap:'M4 9h14l-4-4M20 15H6l4 4',crop:'M7 2v15h15M2 7h15v15',link:'M10 14l4-4M8 11l-3 3a4 4 0 0 0 6 6l3-3M16 13l3-3a4 4 0 0 0-6-6l-3 3',play:'M7 4l13 8-13 8z',corner:'M4 20V10a6 6 0 0 1 6-6h10',
 parent:'M9 14L4 9l5-5M4 9h9a7 7 0 0 1 7 7v4',l:'M4 6h16M4 12h10M4 18h13',c:'M4 6h16M7 12h10M5 18h14',r:'M4 6h16M10 12h10M7 18h13',drag:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',paint:'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z',
 undo:'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',redo:'M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3',chev:'M6 9l6 6 6-6',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',import:'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',button:'M3 8h18v8H3zM8 12h8',cols:'M4 5h7v14H4zM13 5h7v14h-7z',space:'M4 5h16M4 19h16M12 8v8M9 10l3-3 3 3M9 14l3 3 3-3',title:'M6 4v16M18 4v16M6 12h12',open:'M7 17L17 7M9 7h8v8'
}
const ico=n=>'<svg class="fc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>'
const make=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m])
const btn=(icon,label,fn,opt={})=>{const b=make('button',opt.cls,(icon?ico(icon):'')+(opt.show?'<span class="'+(opt.long?'fc-long':'')+'">'+esc(label)+'</span>':''));b.type='button';b.title=opt.title||label;b.setAttribute('aria-label',b.title);b.onclick=fn;return b}
const canvasDoc=()=>editor.Canvas.getDocument()
const work=$('workspace'),area=document.querySelector('.canvas-area'),right=document.querySelector('.right')
const lang=()=>$('canvas-lang').value

/* ---------- Messages ---------- */
let toastTimer
function toast(msg,action,fn){
 document.querySelector('.fc-toast')?.remove();clearTimeout(toastTimer)
 const t=make('div','fc-toast');t.setAttribute('role','status');t.append(make('span','',esc(msg)))
 if(action){const b=make('button','',esc(action));b.onclick=()=>{t.remove();fn()};t.append(b)}
 document.body.append(t);toastTimer=setTimeout(()=>t.remove(),action?8000:4500)
}
window.note=toast
const undo=()=>{stopWriting(true);editor.UndoManager.undo();afterUndo()},redo=()=>{stopWriting(true);editor.UndoManager.redo();afterUndo()}
function afterUndo(){setTimeout(()=>{if(!pageFor(current))showPage('home');refreshCanvasLanguage();prepareCanvas();drawBar();if(openTab==='pages')drawPages();if(openTab==='tools')drawTools();if(openTab==='jobs')drawJobs()},30)}

/* ---------- Structure de l'ecran ---------- */
const head=document.querySelector('.header'),startSide=make('div','fc-side'),mid=make('div','fc-side'),end=make('div','fc-side end')
const pageBtn=make('button','fc-pagebtn');pageBtn.title='Changer de page';pageBtn.onclick=()=>toggleTab('pages')
startSide.append(head.querySelector('.brand'),pageBtn)
const devices=make('div','fc-seg');devices.append(...document.querySelectorAll('[data-device]'))
const langs=make('div','fc-seg')
for(const l of ['fr','en']){const b=make('button','',l.toUpperCase());b.dataset.lang=l;b.title=l==='fr'?'Voir la page en français':'Voir la page en anglais';b.onclick=()=>{stopWriting(true);$('canvas-lang').value=l;refreshCanvasLanguage()};langs.append(b)}
$('canvas-lang').hidden=true
mid.append(devices,langs)
$('undo').innerHTML=ico('undo');$('redo').innerHTML=ico('redo');$('undo').title='Annuler';$('redo').title='Rétablir'
$('preview-toggle').title='Ouvrir la page comme sur le site'
end.append($('canvas-lang'),$('status'),$('undo'),$('redo'),$('preview-toggle'),$('publish'));$('files').hidden=true;area.append($('files'))
head.replaceChildren(startSide,mid,end)

const rail=make('nav','fc-rail');rail.setAttribute('aria-label','Outils')
const TABS={add:['plus','Ajouter'],pages:['pages','Pages'],media:['media','Médias'],texts:['text','Textes'],jobs:['briefcase','Expériences'],tools:['tools','Logiciels'],more:['more','Plus']}
for(const [id,[i,label]] of Object.entries(TABS)){const b=make('button',id==='more'?'fc-end':'',ico(i)+label);b.dataset.tab=id;b.onclick=()=>{insertAt=null;replacing=null;mediaKind='all';toggleTab(id)};rail.append(b)}
work.prepend(rail)
const fly=make('section','fc-fly');fly.hidden=true
const flyHead=make('header'),flyTitle=make('h2'),flyBody=make('div','fc-body')
flyHead.append(flyTitle,btn('close','Fermer',()=>closeTab(),{cls:'fc-x'}));fly.append(flyHead,flyBody);work.append(fly)
const stash=make('div');stash.hidden=true;document.body.append(stash)
stash.append($('layers-pane'),$('texts-pane'),$('template-list'),$('player-settings'),$('framing'))
$('layers-pane').classList.remove('hide');$('texts-pane').classList.add('hide');$('framing').open=true

/* Panneau de droite : l'essentiel d'abord, le technique replie. */
const drawerHead=make('div','fc-drawer-head','<h2>Réglages</h2>');drawerHead.append(btn('close','Fermer les réglages',()=>drawer(false),{cls:'fc-x'}));right.prepend(drawerHead)
$('empty').textContent='Clique sur un élément de la page pour voir ses réglages.'
const adv=make('details','','<summary>Réglages avancés</summary>');adv.id='fc-advanced'
adv.append($('width').closest('.field-grid'),$('free').parentElement,$('z').parentElement,$('media-controls'),right.querySelector('.props'));$('selected-panel').append(adv)
$('duplicate').parentElement.hidden=true
function drawer(on){document.body.classList.toggle('fc-drawer',on);drawBar()}

/* ---------- Pages ---------- */
let current='home',pageSheet
const pageIds=()=>editor.getWrapper().components().models.map(c=>c.getAttributes()['data-page']).filter(Boolean)
function pageLabel(id){if(id==='home')return 'Accueil';if(id==='lab')return 'Lab';return pageFor(id)?.getEl()?.querySelector('h2')?.textContent.trim()||id.replace('p/','')}
function applyPage(){
 jobSheet()
 const doc=canvasDoc();if(!doc?.head)return
 let s=doc.getElementById('fc-page');if(!s){s=doc.createElement('style');s.id='fc-page';doc.head.append(s)}
 s.textContent=pageFor(current)?'main[data-page]:not([data-page="'+CSS.escape(current).replace('\\/','/')+'"]),body dialog{display:none!important}[data-fc-write]{outline:none;cursor:text;white-space:pre-wrap;user-select:text!important;-webkit-user-select:text!important;pointer-events:auto!important;min-width:1ch}.ct-tools{cursor:pointer;border-radius:12px}.ct-tools:hover{outline:2px dashed #d9ba9e;outline-offset:7px}.ct-tools *,.ct-message :is(input,textarea){pointer-events:none}':''
 pageBtn.innerHTML=ico('pages')+'<span>'+esc(pageLabel(current))+'</span>'+ico('chev')
}
function showPage(id,keep){
 if(!pageFor(id))return
 stopWriting(true);current=id;applyPage()
 if(!keep){editor.select(null);canvasDoc().defaultView.scrollTo(0,0)}
 editor.refresh();plus.hidden=true;if(openTab==='pages')drawPages();if(openTab==='tools')drawTools()
 setTimeout(()=>prepareCanvas(),50)
}
const cardsTo=id=>editor.getWrapper().find('.grid > a').filter(c=>c.getAttributes().href==='#'+id)
const isLab=id=>(collectPaths(canvasDoc())[id]||'').startsWith('/lab')
function drawPages(){
 const top=flyBody.scrollTop;flyBody.replaceChildren()
 const add=btn('plus','Nouveau projet',newProject,{cls:'fc-wide primary',show:true});flyBody.append(add)
 const ids=pageIds(),projects=ids.filter(i=>i.startsWith('p/'))
 const order=id=>{const c=cardsTo(id)[0];return c?[...canvasDoc().querySelectorAll('.grid > a')].indexOf(c.getEl()):999}
 projects.sort((a,b)=>order(a)-order(b))
 for(const [title,list] of [['Site',ids.filter(i=>!i.startsWith('p/'))],['Projets',projects.filter(i=>!isLab(i))],['Lab',projects.filter(isLab)]]){
  if(!list.length)continue
  flyBody.append(make('h3','',title))
  for(const id of list){
   const row=make('div','fc-page'+(id===current?' active':'')),go=make('button')
   const src=cardsTo(id)[0]?.getEl()?.querySelector('img')?.getAttribute('src')
   if(src){const i=make('img');i.src=src;i.alt='';i.loading='lazy';go.append(i)}else go.append(make('i','fc-noimg',ico(id==='home'?'open':'pages')))
   go.append(make('span','',esc(pageLabel(id))));go.onclick=()=>{showPage(id);closeTab()};row.append(go)
   row.append(btn('gear','Logiciels et mise en page',()=>pageOptions(id),{cls:'fc-act'}))
   if(id.startsWith('p/'))row.append(btn('trash','Supprimer ce projet',()=>deleteProject(id),{cls:'fc-act'}))
   flyBody.append(row)
  }
 }
 flyBody.scrollTop=top
}
function pageOptions(id){showPage(id);closeTab();const p=pageFor(id);editor.select(p.find('h2')[0]||p.find('section')[0]);$('open-page-settings').onclick()}
function deleteProject(id){
 const cards=cardsTo(id)
 if(!confirm('Supprimer « '+pageLabel(id)+' » du brouillon'+(cards.length?', avec sa vignette':'')+' ? Tes images et vidéos restent dans la médiathèque.'))return
 if(current===id)showPage(isLab(id)?'lab':'home')
 editor.select(null);cards.forEach(c=>c.remove());pageFor(id).remove();drawPages();queueSave()
}
const projectDialog=make('dialog','','<form method="dialog"><h2>Nouveau projet</h2><p>Je crée la vignette et la page du projet. Tu n’auras plus qu’à les remplir.</p><div class="field"><label for="fc-pname">Nom du projet</label><input id="fc-pname" required autocomplete="off"></div><div class="field"><label for="fc-pwhere">Où l’afficher</label><select id="fc-pwhere"></select></div><div class="actions"><button class="primary" id="fc-pok" type="submit" value="ok">Créer le projet</button><button type="submit" value="" formnovalidate>Annuler</button></div></form>')
document.body.append(projectDialog)
let grids=[]
function newProject(){
 grids=[]
 for(const id of ['home','lab'])for(const g of pageFor(id)?.find('.grid')||[]){
  if(!g.components().models.some(c=>c.get('tagName')==='a'))continue
  let t=g.getEl().previousElementSibling;while(t&&!/^H\d$/.test(t.tagName))t=t.previousElementSibling
  grids.push([g,(id==='lab'?'Lab':(t?.textContent.trim()||'Accueil'))])
 }
 $('fc-pwhere').replaceChildren(...grids.map((g,i)=>new Option(g[1],i,false,i===0||current==='lab'&&g[1]==='Lab')))
 $('fc-pname').value='';projectDialog.returnValue='';projectDialog.showModal();$('fc-pname').focus()
}
function setAllText(c,value){const n=directText(c)[0];if(!n)return;n.set('content',value);c.addAttributes({'data-en-0':value});showCanvasText(n)}
projectDialog.onclose=()=>{
 const name=$('fc-pname').value.trim(),grid=grids[$('fc-pwhere').value]?.[0]
 if(projectDialog.returnValue!=='ok'||!name||!grid)return
 const model=grid.components().find(c=>c.get('tagName')==='a')
 const card=grid.append(model.clone())[0]
 card.addAttributes({href:'#'})
 const h=card.find('h3')[0];if(h)setAllText(h,name)
 for(const s of card.find('span'))setAllText(s,'CG Generalist')
 const img=card.find('img')[0]
 if(img){img.removeAttributes('data-framing');const up=items.find(i=>i.url.endsWith('/upcoming.webp'));if(up)img.addAttributes({src:up.url,alt:name})}
 editor.select(card);updateCard(card);$('card-page').onclick()
 const id=card.getAttributes().href.slice(1)
 closeTab();showPage(id);refreshCanvasLanguage();queueSave()
 toast('Projet créé. Clique sur l’image pour la remplacer, double-clique sur le texte pour écrire.')
}

/* ---------- Panneaux de gauche ---------- */
let openTab=null,insertAt=null,replacing=null,mediaKind='all',mediaTimer,items=[],mediaSig=''
function putBack(){for(const id of ['layers-pane','texts-pane','template-list'])if(flyBody.contains($(id)))stash.append($(id));$('texts-pane').classList.add('hide')}
function closeTab(){work.classList.remove("jobs-open");putBack();openTab=null;insertAt=null;replacing=null;fly.hidden=true;clearTimeout(mediaTimer);rail.querySelectorAll('button').forEach(b=>b.classList.remove('active'))}
function toggleTab(id){if(openTab===id&&!insertAt&&!replacing)return closeTab();showTab(id)}
function showTab(id){
 stopWriting(true);closePop();putBack();clearTimeout(mediaTimer);openTab=id;work.classList.toggle('jobs-open',id==='jobs');fly.hidden=false;flyBody.scrollTop=0;flyBody.replaceChildren();flyTitle.textContent=TABS[id][1]
 rail.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.tab===id))
 ;({add:drawAdd,pages:drawPages,media:drawMediaTab,texts:drawTexts,jobs:drawJobs,tools:drawTools,more:drawMore})[id]()
}
function drawTexts(){$('texts-pane').classList.remove('hide');flyBody.append(make('p','fc-hint','Tous les textes du site. Clique sur un texte pour y aller.'),$('texts-pane'));listTexts();$('find-text').focus()}
function drawMore(){
 const go=(label,fn)=>{const b=btn(null,label,fn,{show:true,cls:'fc-wide'});b.style.cssText='justify-content:flex-start;margin-bottom:8px';flyBody.append(b)}
 go('Sauvegarder ou importer un projet',()=>{closeTab();$('files').onclick()})
 go('Clé de publication',studioCle)
 go('Me déconnecter',()=>{save();enregistrer().then(()=>studioSortir())})
 if(outdated())go('Récupérer la version complète du 21 décembre',()=>{closeTab();offerFull()})
 flyBody.append(make('h3','','Raccourcis'),make('p','fc-hint','Double-clic : écrire<br>Ctrl + Z : annuler<br>Ctrl + D : dupliquer<br>Suppr : supprimer<br>Échap : désélectionner'),make('h3','','Tous les éléments'),$('layers-pane'))
}
/* Ajouter */
const T=(tagName,fr,en)=>({tagName,type:'text',attributes:{'data-en-0':en},components:[{type:'textnode',content:fr}]})
const group=(cls,components)=>({tagName:'div',classes:['ct-stack',...cls],components})
const ELEMENTS=[
 ['title','Titre',()=>T('h2','Nouveau titre','New title')],
 ['text','Texte',()=>T('p','Écris ton texte ici','Write your text here')],
 ['media','Image',()=>pickMedia('image')],
 ['play','Vidéo',()=>pickMedia('video')],
 ['button','Bouton',()=>({tagName:'a',type:'link',classes:['pill'],attributes:{href:'#contact','data-en-0':'Contact me'},components:[{type:'textnode',content:'Me contacter'}]})],
 ['cols','2 colonnes',()=>group(['ct-duo'],[group([],[T('h2','Colonne 1','Column 1'),T('p','Écris ton texte ici','Write your text here')]),group([],[T('h2','Colonne 2','Column 2'),T('p','Écris ton texte ici','Write your text here')])])]
]
function drawAdd(){
 if(insertAt)flyBody.append(make('p','fc-target','Ton choix s’ajoutera à l’endroit du « + ».'))
 flyBody.append(make('h3','','Éléments'))
 const g=make('div','fc-elements')
 for(const [i,label,build] of ELEMENTS){g.append(btn(i,label,()=>{const m=build();if(m)insert(m)},{show:true}))}
 flyBody.append(g,make('h3','','Sections toutes prêtes'),$('template-list'))
}
;[...$('template-list').children].forEach(b=>{const base=b.onclick;b.onclick=()=>{
 const page=pageFor(current),spot=insertAt
 destination.replaceChildren(new Option(current,current,true,true))
 if(!spot&&!editor.getSelected()){const s=visibleSection();if(s?.get('tagName')==='section')editor.select(s)}
 page.getEl().querySelectorAll('.ct-tools').forEach(x=>x.remove())
 base()
 const block=editor.getSelected()
 if(spot&&block?.parent()===page&&spot.page===current)place(block,page,spot.at)
 closeTab();revealSoon(block);toast('Section ajoutée. Clique sur une image pour la remplacer.')
}})
function visibleSection(){
 const page=pageFor(current),h=canvasDoc().defaultView.innerHeight/2
 const list=page.components().models.filter(c=>blockish(c));let best=list[0],d=1e9
 for(const c of list){const r=c.getEl().getBoundingClientRect(),v=r.top<=h&&r.bottom>=h?0:Math.min(Math.abs(r.top-h),Math.abs(r.bottom-h));if(v<d){d=v;best=c}}
 return best
}
const blockish=c=>c.getEl?.()?.nodeType===1&&!['header','footer'].includes(c.get('tagName'))
function place(c,parent,at){
 if(c.parent()===parent&&c.index()===at)return c
 const list=parent.components(),from=c.parent()===parent?c.index():-1
 const kept=list.models.filter(x=>x!==c),target=from>-1&&from<at?at-1:at
 const next=kept[target];c.remove({temporary:true});list.add(c,{at:next?next.index():list.length});setTimeout(drawBar);return c
}
function insert(def){
 const spot=insertAt;let added
 const page=pageFor(spot?.page||current)
 if(spot)added=page.append({tagName:'section',classes:['ct-block'],components:[group([],[def])]},{at:spot.at})[0].components().at(0).components().at(0)
 else{
  let sel=editor.getSelected();if(sel&&!page.getEl().contains(sel.getEl()))sel=null
  if(sel?.getEl().closest('header,footer'))sel=null
  if(!sel)sel=visibleSection()
  if(blockish(sel)&&sel.parent()===page){
   if(sel.get('tagName')!=='section')added=page.append({tagName:'section',classes:['ct-block'],components:[group([],[def])]},{at:sel.index()+1})[0].components().at(0).components().at(0)
   else{const kids=sel.components(),only=kids.length===1&&kids.at(0).getClasses().includes('ct-stack')&&!kids.at(0).getClasses().some(c=>/duo|trio|detail/.test(c))?kids.at(0):sel;added=only.append(def)[0]}
  }else{
   // Une vignette, une figure ou un lien restent entiers : on ajoute apres eux.
   const box=sel.getEl().closest('.grid > *,.reels > *,figure,a,.ct-multi,.ct-split')
   const at=box?compOf(box):sel;added=at.parent().append(def,{at:at.index()+1})[0]
  }
 }
 closeTab();allComponents().forEach(enable);editor.select(added);refreshCanvasLanguage();prepareCanvas();queueSave();revealSoon(added)
 if(textBlock(added))setTimeout(()=>window.editText(added),160)
 return added
}
function revealSoon(c){setTimeout(()=>c?.getEl?.()?.scrollIntoView({block:'center',behavior:'smooth'}),60)}

/* ---------- Medias ---------- */
function pickMedia(kind,target){const spot=insertAt;replacing=target||null;mediaKind=kind;showTab('media');insertAt=spot;return null}
async function loadItems(){const r=await fetch('/studio/catalogue-live.json',{cache:'no-store'});if(!r.ok)throw Error();items=await r.json();return items}
function drawMediaTab(){
 if(replacing)flyBody.append(make('p','fc-target',replacing.link?'Choisis la vidéo à ouvrir au clic.':'Choisis '+(mediaKind==='video'?'la vidéo':'l’image')+' de remplacement.'))
 const file=make('input');file.type='file';file.multiple=!replacing;file.hidden=true
 file.accept=mediaKind==='image'?'.svg,.jpg,.jpeg,.png,.webp,.avif,.gif':mediaKind==='video'?'.mp4,.webm,.m4v':'.svg,.jpg,.jpeg,.png,.webp,.avif,.gif,.mp4,.webm,.m4v'
 file.onchange=async()=>{const t=replacing;if(t?.c&&!t.link&&file.files.length===1&&isSvg(file.files[0]))return svgIntoImage(t.c,file.files[0]);const up=await sendFiles([...file.files]);if(up.length===1&&(t||insertAt))chooseMedia(up[0],t)}
 const seg=make('div','fc-seg');seg.style.marginTop='10px'
 for(const [k,l] of [['all','Tout'],['image','Images'],['video','Vidéos']]){const b=make('button',k===mediaKind?'active':'',l);b.style.flex='1';b.onclick=()=>{mediaKind=k;seg.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));mediaSig='';paintMedia()};seg.append(b)}
 const q=make('input','fc-search');q.type='search';q.placeholder='Chercher un projet ou un fichier…';q.setAttribute('aria-label',q.placeholder);q.oninput=()=>{mediaSig='';paintMedia()}
 const list=make('div');list.id='fc-media-list'
 flyBody.append(btn('import','Importer depuis mon PC',()=>file.click(),{show:true,cls:'fc-wide'}),file)
 if(!replacing)flyBody.append(seg)
 flyBody.append(q,list);mediaSig=''
 const tick=async()=>{try{await loadItems();if(openTab==='media')paintMedia()}catch{if(!list.children.length)list.textContent='Médiathèque indisponible pour le moment.'}if(openTab==='media')mediaTimer=setTimeout(tick,1500)}
 if(items.length)paintMedia();tick()
}
function paintMedia(){
 const list=$('fc-media-list');if(!list)return
 const q=flyBody.querySelector('.fc-search').value.trim().toLowerCase()
 const shown=items.filter(i=>i.kind!=='pdf'&&(mediaKind==='all'||i.kind===mediaKind)&&i.name.toLowerCase().includes(q))
 const videos=new Set(items.filter(i=>i.kind==='video').map(i=>i.name.replace(/\.[^.]+$/,'')))
 const sig=JSON.stringify([shown.map(i=>i.name+i.version)]);if(sig===mediaSig)return;mediaSig=sig
 const groups=new Map();for(const i of shown){const k=i.name.split('/').slice(0,-1).join('/')||'Divers';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i)}
 const here=folderFor(current),keys=[...groups.keys()].sort((a,b)=>(b===here)-(a===here)||a.localeCompare(b))
 list.replaceChildren()
 for(const k of keys){
  list.append(make('h3','',esc((k===here?'Cette page · ':'')+k.replace(/^(projects|lab)\//,'').replace(/[-_]/g,' '))))
  const g=make('div','fc-media');list.append(g)
  for(const item of groups.get(k)){
   const b=make('button');b.title=item.name;b.draggable=true;b.ondragstart=e=>{dragItem=item;e.dataTransfer.setData('text/plain',item.url);e.dataTransfer.effectAllowed='copy'};b.ondragend=()=>{dragItem=null;dropBox.hidden=true}
   const small=item.sizes&&Object.entries(item.sizes).sort((a,b)=>a[0]-b[0])[0]?.[1]
   const poster=item.kind==='image'?(small||item.url):items.find(i=>i.kind==='image'&&i.name.replace(/\.[^.]+$/,'')===item.name.replace(/\.[^.]+$/,''))?.url
   if(poster){const i=make('img');i.loading='lazy';i.alt='';i.src=poster;b.append(i)}else{const v=make('video');v.preload='metadata';v.muted=true;v.src=item.url+'#t=0.5';b.append(v)}
   if(item.kind==='video')b.append(make('i','',ico('play')))
   b.append(make('small','',esc(item.name.split('/').pop().replace(/\.[^.]+$/,'')+(item.kind==='image'&&videos.has(item.name.replace(/\.[^.]+$/,''))?' (couverture)':''))))
   b.onclick=()=>chooseMedia(item,replacing);g.append(b)
  }
 }
 if(!keys.length)list.append(make('p','fc-hint','Rien trouvé. Essaie un autre mot ou importe un fichier.'))
}
const mediaModel=item=>item.kind==='image'?{type:'image',tagName:'img',attributes:{src:item.url,alt:'',loading:'lazy'},style:{width:'100%',height:'auto'}}:{type:'cottarts-native-video',tagName:'video',attributes:{src:item.url,playsinline:'','data-player':'loop','data-corner':'18'},style:{width:'100%',height:'auto'}}
function chooseMedia(item,target){
 const sel=editor.getSelected(),tag=sel?.get('tagName')
 if(target?.link){target.c.addAttributes({href:item.url});closeTab();queueSave();return toast('Vidéo associée à la bande démo.')}
 const c=target?.c||(!insertAt&&(tag==='img'&&item.kind==='image'||tag==='video'&&item.kind==='video')?sel:null)
 if(c)swapMedia(c,item);else insert(mediaModel(item))
 closeTab()
}
function swapMedia(c,item){
 const tag=c.get('tagName')
 if((tag==='img')!==(item.kind==='image'))return toast(tag==='img'?'Ici il faut une image, pas une vidéo.':'Ici il faut une vidéo, pas une image.')
 setMedia(c,item.url);editor.select(c);loadPosters().then(prepareCanvas);updateInspector();queueSave();toast('Média remplacé.','Annuler',undo)
}
function folderFor(id){
 const n={};for(const m of pageFor(id)?.getEl()?.querySelectorAll('section img[src],section video[src]')||[]){const f=m.getAttribute('src').match(/^\/assets\/((?:projects|lab)\/[^/]+)\//)?.[1];if(f&&f!=='projects/upcoming')n[f]=(n[f]||0)+1}
 if(!id.startsWith('p/'))return 'images'
 return Object.keys(n).sort((a,b)=>n[b]-n[a])[0]||(isLab(id)?'lab/':'projects/')+id.slice(2)
}
async function upload(blob,name,dir){
 const r=await fetch('/studio/upload?dir='+encodeURIComponent(dir)+'&name='+encodeURIComponent(name),{method:'POST',headers:{'Content-Type':'application/octet-stream','X-Cottarts':'studio'},body:blob})
 if(!r.headers.get('content-type')?.includes('json'))throw Error('Import impossible. Vérifie ta connexion, puis réessaie.')
 const d=await r.json();if(!r.ok)throw Error(d.error);return d
}
function cover(file){
 return new Promise(done=>{
  const v=document.createElement('video'),url=URL.createObjectURL(file),stop=b=>{clearTimeout(t);URL.revokeObjectURL(url);done(b)},t=setTimeout(()=>stop(null),8000)
  v.muted=true;v.preload='auto';v.onerror=()=>stop(null);v.onloadeddata=()=>{v.currentTime=Math.min(1,(v.duration||2)/3)}
  v.onseeked=()=>{const c=document.createElement('canvas'),k=Math.min(1,1920/v.videoWidth);c.width=v.videoWidth*k;c.height=v.videoHeight*k;c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.toBlob(stop,'image/jpeg',.86)}
  v.src=url
 })
}
async function sendFiles(files){
 const done=[],dir=folderFor(current)
 const svgs=files.filter(isSvg);files=files.filter(f=>!isSvg(f))
 for(const f of svgs)await addSvgFile(f)
 if(!files.length)return done
 for(const f of files){
  if(!/\.(jpe?g|png|webp|avif|gif|mp4|webm|m4v)$/i.test(f.name)){toast('« '+f.name+' » : utilise une image JPG, PNG ou WebP, ou une vidéo MP4.');continue}
  if(f.size>=95*1024*1024){toast('« '+f.name+' » est trop lourd pour le site (95 Mo maximum). Exporte une version plus légère.');continue}
  toast('Import de « '+f.name+' »…')
  try{
   const d=await upload(f,f.name,dir);done.push(d)
   if(d.kind==='video'){const img=await cover(f);if(img)await upload(img,d.name.replace(/\.[^.]+$/,'.jpg'),dir)}
  }catch(e){toast(e.message||'Import impossible.');return done}
 }
 if(done.length){mediaSig='';await loadItems().catch(()=>{});await loadPosters();if(openTab==='media')paintMedia();toast(done.length>1?done.length+' fichiers importés.':'Fichier importé.')}
 return done
}

/* ---------- Calque au-dessus de la page ---------- */
const over=make('div','fc-over'),bar=make('div','fc-bar'),pop=make('div','fc-pop'),plus=make('div','fc-plus'),dropBox=make('div','fc-drop','<b></b>'),devTip=make('div','fc-device')
bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Outils de l’élément')
for(const e of [bar,pop,plus,dropBox,devTip])e.hidden=true
over.append(plus,dropBox,devTip,bar,pop);area.append(over)
function geo(){const f=editor.Canvas.getFrameEl(),r=f.getBoundingClientRect(),a=area.getBoundingClientRect();return{z:r.width/f.offsetWidth,x:r.left-a.left,y:r.top-a.top,w:a.width,h:a.height}}
function rectOf(el){const g=geo(),r=el.getBoundingClientRect();return{l:g.x+r.left*g.z,t:g.y+r.top*g.z,r:g.x+r.right*g.z,b:g.y+r.bottom*g.z,g}}
const clamp=(v,a,b)=>Math.max(a,Math.min(Math.max(a,b),v))
const LETTERS={form:'Formulaire',svg:'Icône',image:'Image',video:'Vidéo',frame:'Vidéo externe',section:'Section',text:'Texte',link:'Lien',card:'Vignette',compare:'Comparateur',block:'Bloc'}
function kind(c){
 const e=c?.getEl?.();if(!e||e.nodeType!==1)return null
 if(e.matches('main[data-page],body')||c===editor.getWrapper())return null
 if(e.tagName==='FORM')return 'form';if(e.tagName==='svg')return 'svg';if(e.ownerSVGElement)return null
 if(e.tagName==='IMG')return 'image';if(e.tagName==='VIDEO')return 'video';if(e.tagName==='IFRAME')return 'frame'
 if(e.parentElement?.matches('main[data-page]')&&blockish(c))return 'section'
 if(e.matches('.ct-multi,.ct-split'))return 'compare'
 if(e.matches('.grid > a,.reels > a'))return 'card'
 if(e.tagName==='A')return 'link'
 if(textBlock(c)&&directText(c).some(n=>fieldText(n).trim()))return 'text'
 return 'block'
}
function compOf(e){for(;e;e=e.parentElement){const m=e.__gjsv?.model;if(m)return m}}
let barFor=null
const sel=()=>editor.getSelected()
function neighbours(c){
 const p=c.parent();if(!p)return{};const list=p.components().models,i=c.index(),ok=x=>x.getEl?.()?.nodeType===1&&blockish(x)
 return{prev:list.slice(0,i).reverse().find(ok),next:list.slice(i+1).find(ok)}
}
function shift(c,dir){const n=neighbours(c)[dir<0?'prev':'next'];if(!n)return;place(c,c.parent(),dir<0?n.index():n.index()+1);editor.select(c);prepareCanvas();refreshCanvasLanguage();queueSave();drawBar();revealSoon(c)}
function duplicate(c=sel()){if(!c||!kind(c))return;$('duplicate').onclick();prepareCanvas();refreshCanvasLanguage()}
function removeIt(c=sel()){if(!c||!kind(c))return;const k=LETTERS[kind(c)];editor.select(null);c.remove();queueSave();toast(k+(/^(Image|Vidéo|Section|Vignette)/.test(k)?' supprimée.':' supprimé.'),'Annuler',undo)}
function drawBar(){
 const c=sel(),k=kind(c);bar.hidden=!k;if(!k){barFor=null;closePop();return}
 if(barFor!==c)closePop();barFor=c
 const e=c.getEl(),sep=()=>bar.append(make('hr'));bar.replaceChildren()
 if(writing){
  bar.append(make('span','fc-name',lang()==='fr'?'&nbsp; Tu écris en français':'&nbsp; Tu écris en anglais'),
   btn(null,lang()==='fr'?'Passer en EN':'Passer en FR',()=>{const w=writing.c;stopWriting(true);$('canvas-lang').value=lang()==='fr'?'en':'fr';refreshCanvasLanguage();window.editText(w)},{show:true}),btn(null,'Terminé',()=>{stopWriting(true)},{show:true,cls:'on'}));return
 }
 let p=c.parent();while(p&&kind(p)&&kind(p)==='block'&&p.components().length===1)p=p.parent()
 if(p&&kind(p))bar.append(btn('parent','Sélectionner : '+LETTERS[kind(p)],()=>editor.select(p)))
 bar.append(make('span','fc-name',LETTERS[k]+'&nbsp;'));sep()
 const card=e.closest('.grid > a,.reels > a'),reel=e.closest('.reels > a')
 if(['text','link'].includes(k)&&directText(c).length){
  bar.append(btn('pen','Écrire',()=>window.editText(c),{show:true,long:true}))
  const cs=e.ownerDocument.defaultView.getComputedStyle(e),size=Math.round(parseFloat(cs.fontSize))
  bar.append(btn(null,'A−',()=>resize(c,-1),{show:true,title:'Plus petit'}),make('output','',size),btn(null,'A+',()=>resize(c,1),{show:true,title:'Plus grand'}))
  const col=btn(null,'Couleur du texte',()=>openPop('Couleur du texte',colours(c,'color')));col.append(make('i','fc-dot'));col.firstChild.style.background=cs.color;bar.append(col)
  const bold=btn(null,'Gras',()=>{style(c,{'font-weight':+cs.fontWeight>=600?'400':'700'});drawBar()});bold.innerHTML='<b>G</b>';bold.classList.toggle('on',+cs.fontWeight>=600);bar.append(bold)
  if(k==='text'){const now=cs.textAlign==='center'?'c':['right','end'].includes(cs.textAlign)?'r':'l',nxt={l:['c','center'],c:['r','right'],r:['l','left']}[now];bar.append(btn(now,'Alignement',()=>{style(c,{'text-align':nxt[1]});drawBar()}))}
 }
 if(k==='link')bar.append(btn('link','Où mène ce lien',()=>openPop('Où mène ce lien ?',linkForm(c))))
 if(k==='image')bar.append(btn('swap','Remplacer',()=>pickMedia('image',{c}),{show:true}),btn('crop','Recadrer',()=>openPop('Recadrer',$('framing')),{show:true,long:true}),btn('corner','Coins arrondis',()=>openPop('Coins arrondis',$('player-settings'))))
 if(k==='video')bar.append(btn('swap','Remplacer',()=>pickMedia('video',{c}),{show:true}),btn('play','Lecture et coins',()=>openPop('Lecture',$('player-settings'))))
 if(k==='card'){const i=c.find('img')[0];if(i)bar.append(btn('swap','Changer l’image',()=>pickMedia('image',{c:i}),{show:true,long:true}))}
 if(reel)bar.append(btn('play','Changer la vidéo',()=>pickMedia('video',{c:compOf(reel),link:true}),{show:true,long:true}))
 else if(card){const id=(compOf(card).getAttributes().href||'').slice(1);if(pageFor(id)&&id!==current)bar.append(btn('open','Ouvrir le projet',()=>showPage(id),{show:true,long:true}))}
 if(k==='svg')svgBar(c)
 if(e.matches('.software-name,.tool-group')||current.startsWith('p/')&&(e.tagName==='H2'||k==='section'&&e.querySelector('h2')===pageFor(current).getEl().querySelector('section h2')))bar.append(btn('tools','Logiciels',()=>showTab('tools'),{show:true,long:true}))
 if(k==='compare')bar.append(btn('media','Gérer les images',()=>e.matches('.ct-multi')?manageMulti(e):$('split-edit').click(),{show:true}))
 if(k==='section'||k==='block')bar.append(btn('paint','Fond et espace',()=>openPop('Fond et espace',boxForm(c)),{show:k==='section',long:true}))
 sep()
 const n=neighbours(c),me=e.getBoundingClientRect(),row=[n.prev,n.next].some(x=>{const o=x?.getEl().getBoundingClientRect();return o&&Math.abs(o.top-me.top)<me.height/2&&(o.left>=me.right-2||o.right<=me.left+2)})
 const inside=!e.closest('header,footer')
 if(inside&&(n.prev||n.next)){const a=btn(row?'left':'up',row?'Déplacer à gauche':'Monter',()=>shift(c,-1)),b=btn(row?'right':'down',row?'Déplacer à droite':'Descendre',()=>shift(c,1));a.disabled=!n.prev;b.disabled=!n.next;bar.append(a,b)}
 if(inside)bar.append(btn('copy','Dupliquer',()=>duplicate(c)))
 bar.append(btn('trash','Supprimer',()=>removeIt(c)))
 const g=btn('gear','Tous les réglages',()=>drawer(!document.body.classList.contains('fc-drawer')));g.classList.toggle('on',document.body.classList.contains('fc-drawer'));bar.append(g)
}
/* Une taille reglee sur PC se reduit toute seule sur les petits ecrans. */
function resize(c,dir){
 const e=c.getEl(),w=e.ownerDocument.defaultView,size=parseFloat(w.getComputedStyle(e).fontSize),step=size>=60?6:size>=28?3:1,n=Math.max(10,Math.round(size)+dir*step)
 const v=editor.getDevice()==='Desktop'&&n>28?'clamp('+Math.max(20,Math.round(n*.45))+'px,'+(n/w.innerWidth*100).toFixed(2)+'vw,'+n+'px)':n+'px'
 style(c,{'font-size':v});requestAnimationFrame(drawBar)
}
function colours(c,prop){
 const box=make('div'),row=make('div','fc-swatches'),cs=getComputedStyle(canvasDoc().documentElement),lime=cs.getPropertyValue('--lime').trim()||'#edff82'
 const set=v=>{style(c,{[prop]:v});if(prop==='color')requestAnimationFrame(drawBar)}
 const list=prop==='color'?['#ffffff','#eee9df','#a9aaa4',lime,'#101110']:['transparent','#101110','#1b1c1b','#282a28',lime,'#eee9df']
 for(const v of list){const b=make('button');b.type='button';b.title=v==='transparent'?'Sans fond':v;b.setAttribute('aria-label',b.title);b.style.background=v==='transparent'?'linear-gradient(135deg,#222 46%,#e66 47% 53%,#222 54%)':v;b.onclick=()=>set(v);row.append(b)}
 const l=make('label'),i=make('input');l.title='Autre couleur';i.type='color';i.setAttribute('aria-label','Autre couleur');i.oninput=()=>set(i.value);l.append(i);row.append(l);box.append(row);return box
}
function boxForm(c){
 const box=colours(c,'background-color'),l=make('label','','Espace en haut et en bas'),r=make('input');r.type='range';r.min=0;r.max=240;r.step=4
 r.value=parseFloat(getComputedStyle(c.getEl()).paddingTop)||0;r.oninput=()=>style(c,{'padding-top':r.value+'px','padding-bottom':r.value+'px'});l.append(r);box.append(l);return box
}
function linkForm(c){
 const box=make('div'),s=make('select'),i=make('input'),now=c.getAttributes().href||''
 s.setAttribute('aria-label','Destination');i.placeholder='https://… ou mailto:…';i.setAttribute('aria-label','Adresse')
 for(const [v,t] of [['#home','Accueil'],['#reels','Bandes démo'],['#work','Projets'],['#about','À propos'],['#contact','Contact'],['#lab','Lab'],...pageIds().filter(x=>x.startsWith('p/')).map(x=>['#'+x,'Projet : '+pageLabel(x)]),['ext','Autre site, fichier ou e-mail…']])s.add(new Option(t,v))
 s.value=now;if(s.selectedIndex<0)s.value='ext';i.value=s.value==='ext'?now:'';i.hidden=s.value!=='ext'
 s.onchange=()=>{i.hidden=s.value!=='ext';if(i.hidden){c.removeAttributes('target');c.addAttributes({href:s.value});queueSave()}else i.focus()}
 i.onchange=()=>{let v=i.value.trim();if(!v)return;if(/^[^\s@/:]+@[^\s@]+\.\w+$/.test(v))v='mailto:'+v;else if(/^[\w-]+(\.[\w-]+)+(\/|$)/.test(v))v='https://'+v;const ok=safeLink(v);if(!ok)return toast('Cette adresse n’est pas valide.');i.value=ok;c.addAttributes({href:ok,...(/^https?:/.test(ok)?{target:'_blank',rel:'noopener'}:{})});queueSave();toast('Lien enregistré.')}
 box.append(s,i);return box
}
function openPop(title,node){const same=!pop.hidden&&pop.dataset.t===title;closePop();if(same)return;pop.dataset.t=title;pop.replaceChildren(make('h3','',esc(title)),node);pop.hidden=false}
function closePop(){if(pop.hidden)return;for(const id of ['framing','player-settings'])if(pop.contains($(id)))stash.append($(id));pop.hidden=true;pop.replaceChildren()}
function layout(){
 requestAnimationFrame(layout)
 const c=sel(),e=c?.getEl?.()
 if(bar.hidden||!e?.isConnected||dragging){if(!bar.hidden&&dragging)bar.style.visibility='hidden';return}
 const r=rectOf(e),bw=bar.offsetWidth,bh=bar.offsetHeight
 const L=openTab?348:8,R=r.g.w-(document.body.classList.contains('fc-drawer')?338:8)
 const off=r.b<0||r.t>r.g.h;bar.style.visibility=off?'hidden':'visible'
 let y=r.t-bh-12;if(y<8)y=r.b+12+bh<r.g.h?r.b+12:8;if(r.t<8&&r.b>r.g.h-bh)y=8
 const x=clamp((r.l+r.r)/2-bw/2,L,R-bw);bar.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
 if(!pop.hidden){
  const pw=pop.offsetWidth,ph=pop.offsetHeight;let py=y+bh+8;if(py+ph>r.g.h-8)py=y-ph-8
  let px=x;if(py<8){py=clamp(y,8,r.g.h-ph-8);px=x+bw+8+pw<R?x+bw+8:x-pw-8<L?R-pw:x-pw-8;if(px<x+bw&&px+pw>x)py=clamp(y+bh+8,8,r.g.h-ph-8)}
  pop.style.transform='translate('+Math.round(clamp(px,L,R-pw))+'px,'+Math.round(py)+'px)'
 }
}
requestAnimationFrame(layout)

/* Le « + » entre deux sections */
let plusSpot=null
const plusBtn=make('button','',ico('plus')+'Ajouter ici');plusBtn.onclick=()=>{insertAt=plusSpot;editor.select(null);showTab('add')};plus.append(plusBtn)
function findPlus(y){
 if(writing||dragging||openTab||dragItem)return void(plus.hidden=true)
 const page=pageFor(current);if(!page)return
 const g=geo();let best=null,d=46
 for(const c of page.components().models.filter(blockish)){const b=c.getEl().getBoundingClientRect().bottom,v=Math.abs(b-y)*g.z;if(v<d){d=v;best=[c,b]}}
 if(!best)return void(plus.hidden=true)
 plusSpot={page:current,at:best[0].index()+1};const f=canvasDoc().defaultView.innerWidth*g.z
 plus.hidden=false;plus.style.left=g.x+'px';plus.style.width=f+'px';plus.style.top=clamp(g.y+best[1]*g.z,18,g.h-18)+'px'
}

/* ---------- Ecrire directement sur la page ---------- */
let writing=null
window.editText=function(c,index=0){
 stopWriting(true)
 if(!c?.getEl?.()||!directText(c).length)return
 if(sel()!==c)editor.select(c)
 const el=c.getEl(),doc=el.ownerDocument,all=directText(c),parts=[]
 all.forEach((node,i)=>{
  const dom=node.getEl();if(dom?.nodeType!==3||!dom.isConnected)return
  const raw=dom.data;if(!raw.trim()&&all.length>1)return
  const span=doc.createElement('span'),a=raw.match(/^\s*/)[0],z=raw.trim()?raw.match(/\s*$/)[0]:''
  span.setAttribute('data-fc-write','');span.textContent=raw.trim();try{span.contentEditable='plaintext-only'}catch{span.contentEditable='true'}
  dom.replaceWith(span);parts.push({node,i,dom,span,a,z,start:raw.trim()})
 })
 if(!parts.length)return
 writing={c,parts,lang:lang()};closePop();drawBar()
 const p=parts.find(x=>x.i===index)||parts[0];p.span.focus({preventScroll:true})
 const s=doc.getSelection();s.selectAllChildren(p.span)
}
function stopWriting(keep){
 const w=writing;if(!w)return;writing=null
 for(const p of w.parts){
  p.span.querySelectorAll('br').forEach(b=>b.replaceWith('\n'))
  const text=p.span.textContent.replace(/\u00a0/g,' ').replace(/\n+$/,'')
  if(p.span.isConnected)p.span.replaceWith(p.dom)
  if(!keep||text===p.start)continue
  const value=p.a+text+p.z,key='data-en-'+p.i,had=Object.hasOwn(w.c.getAttributes(),key),before=fieldText(p.node)
  if(w.lang==='en')w.c.addAttributes({[key]:value})
  else{if(!had&&englishOf(before)!==before)w.c.addAttributes({[key]:englishOf(before)});p.node.set('content',value)}
  if(value.includes('\n')&&!/pre/.test(getComputedStyle(w.c.getEl()).whiteSpace))style(w.c,{'white-space':'pre-wrap'})
  sameElsewhere(w.c,p,value,before,w.lang,key);showCanvasText(p.node)
 }
 for(const p of w.parts)showCanvasText(p.node)
 if(w.c.getEl()?.closest('.software-name'))renderToolLists(canvasDoc())
 editor.refresh();queueSave();setTimeout(drawBar)
}
/* Le menu et le pied de page existent sur chaque page : un texte identique y est change partout. */
function sameElsewhere(c,p,value,before,l,key){
 const path=[];let n=c;while(n?.parent()&&!n.getAttributes()['data-page']){path.unshift(n.index());n=n.parent()}
 const zone=n.components().at(path[0])?.get('tagName');if(!['header','footer'].includes(zone))return
 let count=0
 for(const id of pageIds()){
  const page=pageFor(id);if(page===n)continue
  let t=page.components().find(x=>x.get('tagName')===zone);for(const i of path.slice(1))t=t?.components?.().at(i)
  const node=t&&directText(t)[p.i];if(!node)continue
  if(l==='fr'?fieldText(node)!==before:(t.getAttributes()[key]??englishOf(fieldText(node))).trim()!==p.start)continue
  if(l==='en')t.addAttributes({[key]:value});else node.set('content',value)
  showCanvasText(node);count++
 }
 if(count)toast('Changé aussi sur les autres pages.')
}

/* ---------- Souris, clavier et glisser-deposer dans la page ---------- */
let dragItem=null,dragging=false
function dropTarget(e){
 const el=e.target?.nodeType===1?e.target:e.target?.parentElement
 let m=el?.closest?.('img,video');if(!m||!m.__gjsv){const a=el?.closest?.('.grid > a,.reels > a,figure');m=a?.querySelector('img,video')||null}
 return m&&compOf(m)?.getEl()===m?m:null
}
function bindCanvas(){
 const doc=canvasDoc(),win=doc?.defaultView;if(!win||win.__facile)return;win.__facile=true
 const inWrite=e=>e.target?.nodeType&&(e.target.nodeType===3?e.target.parentElement:e.target).closest?.('[data-fc-write]')
 for(const ev of ['mousedown','pointerdown','mouseup','click','dblclick','keypress','keyup','input','paste','copy','cut','selectstart'])win.addEventListener(ev,e=>{
  if(!writing)return
  if(inWrite(e)){e.stopImmediatePropagation();if(ev==='click')e.preventDefault()}
  else if(ev==='mousedown'){stopWriting(true)}
 },true)
 for(const ev of ['mousedown','pointerdown','mouseup','click','dblclick'])win.addEventListener(ev,e=>{
  if(!e.target.closest?.('.ct-tools'))return
  e.preventDefault();e.stopImmediatePropagation();if(ev==='click'){editor.select(null);showTab('tools')}
 },true)
 win.addEventListener('mousedown',()=>{closePop();if(openTab&&!replacing)closeTab()},true)
 win.addEventListener('keydown',e=>{
  if(writing){
   if(!inWrite(e))return
   e.stopImmediatePropagation()
   if(e.isComposing)return
   if(e.key==='Escape'){e.preventDefault();stopWriting(false)}
   else if((e.ctrlKey||e.metaKey)&&['Enter','s'].includes(e.key)){e.preventDefault();stopWriting(true);save()}
   return
  }
  keys(e)
 },true)
 win.addEventListener('mousemove',e=>findPlus(e.clientY));win.addEventListener('scroll',()=>plus.hidden=true)
 const ours=e=>dragItem||[...(e.dataTransfer?.types||[])].includes('Files')
 for(const ev of ['dragenter','dragover'])win.addEventListener(ev,e=>{
  if(!ours(e))return;e.preventDefault();e.stopImmediatePropagation();e.dataTransfer.dropEffect='copy'
  const m=dropTarget(e),sv=!dragItem&&e.target.closest?.('svg'),el=sv||m||doc.elementFromPoint(e.clientX,e.clientY)?.closest('main[data-page] > section,#home');if(!el)return void(dropBox.hidden=true)
  const r=rectOf(el),t=Math.max(4,r.t),b=Math.min(r.g.h-4,r.b);dropBox.hidden=false;Object.assign(dropBox.style,{left:r.l+'px',top:t+'px',width:r.r-r.l+'px',height:Math.max(0,b-t)+'px'});dropBox.firstChild.textContent=m||sv?'Remplacer':'Ajouter dans cette section'
 },true)
 win.addEventListener('dragleave',e=>{if(!e.relatedTarget)dropBox.hidden=true},true)
 win.addEventListener('drop',async e=>{
  if(!ours(e))return;e.preventDefault();e.stopImmediatePropagation();dropBox.hidden=true
  const m=dropTarget(e),sect=compOf(doc.elementFromPoint(e.clientX,e.clientY)?.closest('main[data-page] > section,#home'))
  const files=dragItem?[]:[...e.dataTransfer.files],svgEl=e.target.closest?.('svg')
  if(files.length===1&&svgEl&&compOf(svgEl))return pickSvgFile(compOf(svgEl),files[0])
  if(files.length===1&&isSvg(files[0])&&m)return svgIntoImage(compOf(m),files[0])
  if(files.length&&sect)editor.select(sect)
  const list=dragItem?[dragItem]:await sendFiles(files);dragItem=null
  if(!list.length)return
  const c=m&&compOf(m)
  if(c&&list.length===1)return swapMedia(c,list[0])
  for(const item of list){editor.select(sect||null);insert(mediaModel(item))}
 },true)
}
for(const ev of ['dragover','drop'])window.addEventListener(ev,async e=>{
 if(![...(e.dataTransfer?.types||[])].includes('Files'))return
 e.preventDefault();if(ev==='drop'){const files=[...e.dataTransfer.files];mediaKind='all';if(openTab!=='media')showTab('media');await sendFiles(files)}
})
function keys(e){
 if(e.isComposing||document.querySelector('dialog[open]'))return
 if(e.target.closest?.('input,textarea,select,[contenteditable]'))return
 const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey,stop=()=>{e.preventDefault();e.stopImmediatePropagation()}
 if(mod&&k==='z'){stop();e.shiftKey?redo():undo()}
 else if(mod&&k==='y'){stop();redo()}
 else if(mod&&k==='d'){stop();duplicate()}
 else if(k==='delete'||k==='backspace'){if(sel()){stop();removeIt()}}
 else if(k==='escape'){if(!pop.hidden)closePop();else if(openTab)closeTab();else if(document.body.classList.contains('fc-drawer'))drawer(false);else editor.select(null)}
 else if(k==='enter'&&sel()&&['text','link'].includes(kind(sel()))&&(e.target===e.target.ownerDocument.body)){stop();window.editText(sel())}
}
window.addEventListener('keydown',keys,true)

/* ---------- Logiciels ---------- */
const readJSON=(id,key)=>{try{return JSON.parse(decodeURIComponent(pageFor(id)?.getAttributes()[key]||''))||{}}catch{return {}}}
const writeJSON=(key,v)=>pageFor('home').addAttributes({[key]:encodeURIComponent(JSON.stringify(v))})
const baseIcon=window.softwareIcon,basePaint=window.paintTools
const norm=n=>n.trim().toLowerCase()
/* Un logo choisi a la main passe avant le logo automatique, sur tout le site. */
window.softwareIcon=function(item){
 const own=readJSON('home','data-tools-logos'),name=norm(item.textContent)
 baseIcon(item);if(!Object.hasOwn(own,name))return
 item.querySelectorAll('.software-logo').forEach(x=>x.remove());if(!own[name])return
 const i=item.ownerDocument.createElement('img');i.className='software-logo';i.src=own[name];i.alt='';i.loading='lazy';item.prepend(i)
}
window.paintTools=function(page){
 basePaint(page);const look=readJSON('home','data-tools-look'),list=page?.querySelector('.ct-tools');if(!list)return
 const k=look.size||1
 if(k!==1)list.style.fontSize=14*k+'px'
 for(const li of list.children){
  const img=li.querySelector('.software-logo');if(k!==1)li.style.padding=8*k+'px '+15*k+'px'
  if(!img)continue
  if(look.mode==='name'){img.remove();continue}
  const big=look.mode==='logo'?1.45:1
  if(k*big!==1)for(const p of ['width','height'])img.style.setProperty(p,Math.round(19*k*big)+'px','important')
  if(look.mode==='logo'){const n=li.textContent.trim();li.textContent='';li.append(img);img.alt=n;li.title=n;li.style.padding=9*k+'px '+11*k+'px'}
 }
}
function logoOf(name){const d=document.createElement('span');d.textContent=name;window.softwareIcon(d);return d.querySelector('img')?.getAttribute('src')||''}
function toolLists(){
 const page=pageFor(current)
 if(current.startsWith('p/'))return [{title:'',get:()=>softwareNames(page.getAttributes()['data-tools']),set(v){page.addAttributes({'data-tools':encodeURIComponent(JSON.stringify(v))})}}]
 return page.find('.tool-group').map(g=>({title:g.getEl().querySelector('h4')?.textContent||'Logiciels',
  get:()=>g.find('.software-name').map(c=>directText(c).map(fieldText).join('').trim()),
  set(v){
   const old=g.find('.software-name'),at=old[0]?.index()??g.components().length;old.forEach(c=>c.remove())
   g.append(v.map(n=>({tagName:'span',type:'text',classes:['software-name'],components:[{type:'textnode',content:n}]})),{at});allComponents().forEach(enable)
  }}))
}
function known(){
 const all=new Map();const add=n=>{n=n.trim();if(n&&!all.has(norm(n)))all.set(norm(n),n)}
 ;['After Effects','Arnold','Blender','Cinema 4D','ComfyUI','DaVinci Resolve','Gaea','Guerilla Render','Houdini','Karma','Mari','Marvelous Designer','Maya','Nuke','Photoshop','Premiere Pro','Redshift','Solaris','SpeedTree','Substance 3D Designer','Substance 3D Painter','Unreal Engine','USD','V-Ray','ZBrush'].forEach(add)
 for(const id of pageIds())softwareNames(pageFor(id).getAttributes()['data-tools']).forEach(add)
 return [...all.values()].sort((a,b)=>a.localeCompare(b))
}
/* Expériences : les lignes du portfolio restent la seule source des données. */
const jobCSS=`
#about .cv-work{container-type:inline-size}
#about .cv-work .cv-row{--mark:64px;--gutter:22px;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;padding:24px 0}
#about .cv-work .cv-studio{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:baseline;gap:4px 16px;min-width:0;overflow-wrap:anywhere}
#about .cv-work .cv-studio h4{margin:0;line-height:1.2}
#about .cv-work .cv-studio small{font-size:13px;color:#aaa9a5}
#about .cv-work .cv-studio>.cv-logo{position:absolute;left:0;top:24px;display:block;width:var(--mark)!important;height:var(--mark)!important;max-width:none!important;box-sizing:border-box;object-fit:contain!important;object-position:center!important;border-radius:10px!important;margin:0!important;padding:7px;background:#090909;border:1px solid #ffffff14}
#about .cv-work:has(.cv-logo) .cv-row{position:relative;padding-left:calc(var(--mark) + var(--gutter));min-height:calc(var(--mark) + 48px);box-sizing:border-box;align-content:center}
#about .cv-work .cv-row p{white-space:pre-line;overflow-wrap:anywhere;max-width:60ch;color:#bdbdb9;font-size:clamp(15px,1.05vw,19px);line-height:1.5}
#about .cv-work .cv-row p:empty{display:none}
@container (max-width:610px){
 #about .cv-work .cv-studio{grid-template-columns:1fr}
 #about .cv-work .cv-row{--mark:52px;--gutter:16px}
}
@container (max-width:430px){
 #about .cv-work:has(.cv-logo) .cv-row{padding-left:0;gap:14px}
 #about .cv-work:has(.cv-logo) .cv-studio{min-height:var(--mark);align-content:center;padding-left:calc(var(--mark) + var(--gutter))}
}
`
const jobStyle=make('style')
jobStyle.textContent=`
@media(min-width:761px){
 .workspace.jobs-open .fc-fly{width:clamp(290px,26vw,340px);box-shadow:none}
 .workspace.jobs-open .canvas-area{margin-left:clamp(290px,26vw,340px)}
}
@media(max-width:760px){
 .workspace.jobs-open .fc-fly{top:auto;width:calc(100% - 76px);height:42%;box-shadow:none}
 .workspace.jobs-open .canvas-area{margin-bottom:0;height:58%}
}
.fc-rail{overflow-y:auto;scrollbar-width:thin}
.fc-rail [data-tab="jobs"]{font-size:11px;padding-inline:0;letter-spacing:-.4px}
.fc-job{display:flex;align-items:center;gap:3px;padding:10px 0;border-bottom:1px solid var(--border)}
.fc-job>button{padding:7px;flex-shrink:0}
.fc-job .fc-job-main{display:flex;align-items:center;gap:10px;text-align:left;justify-content:start;padding:7px 3px;flex:1;min-width:0;background:transparent;border:0}
.fc-job-main:hover strong{color:var(--accent)}
.fc-job-main span{display:grid;min-width:0;gap:3px}
.fc-job-main :is(strong,small){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fc-job-main small,.fc-exp small{color:var(--muted)}
.fc-job-main :is(img,i){width:42px;height:42px;padding:4px;box-sizing:border-box;flex:none;object-fit:contain;border-radius:7px;display:grid;place-items:center;background:#17181b;color:var(--accent);font-style:normal}
dialog.fc-exp{width:min(610px,94vw);max-height:92dvh;overflow:auto;padding:22px}
.fc-exp form{display:grid;gap:15px}
.fc-exp h2{margin:0;font-size:19px}
.fc-exp label{display:grid;gap:5px;min-width:0;color:var(--fg)}
.fc-exp :is(input:not([type=file]),textarea){background:#17181b;color:white;border:1px solid var(--border);border-radius:8px;padding:10px;width:100%;font:inherit;min-width:0}
.fc-exp textarea{resize:vertical;min-height:110px}
.fc-exp .job-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.fc-exp .job-logo{display:flex;align-items:center;gap:10px;flex-wrap:wrap;border:1px dashed #676872;padding:12px;border-radius:10px}
.fc-exp .job-logo img{width:80px;height:48px;object-fit:contain;background:#101110;border-radius:6px}
.fc-exp .job-actions{display:flex;gap:10px;justify-content:flex-end}
.fc-exp .job-error{color:#ffb6a8}
.fc-exp .job-error:empty{display:none}
@media(max-width:570px){.fc-exp .job-grid{grid-template-columns:1fr}}
`
document.head.append(jobStyle)
function jobSheet(){
 const doc=canvasDoc()
 if(!doc||doc.getElementById('fc-jobs-css'))return
 const sheet=doc.createElement('style');sheet.id='fc-jobs-css';sheet.textContent=jobCSS;doc.head.append(sheet)
}
const jobGroup=()=>pageFor('home')?.find('.cv-work')[0]
function jobData(c){
 const fr=x=>x?directText(x).map(fieldText).join(''):''
 const both=x=>[fr(x),x?.getAttributes()['data-en-0']||englishOf(fr(x))]
 const small=c.find('small')[0]
 const meta=both(small).map((text,i)=>{
  const val=text||'',split=Number(small?.getAttributes()['data-role-'+i])
  if(split===0)return ['',val]
  if(val.length===split)return [val,'']
  if(val.slice(split,split+3)===' · ')return [val.slice(0,split),val.slice(split+3)]
  return val.split(/\s+·\s+/)
 })
 return {name:fr(c.find('h4')[0]),role:meta.map(a=>a[0]),dates:meta.map(a=>a.slice(1).join(' · ')),body:both(c.find('p')[0]),logo:c.find('.cv-logo')[0]?.getAttributes().src||''}
}
function jobRefresh(row){
 editor.select(null);refreshCanvasLanguage();prepareCanvas();editor.refresh();queueSave();drawJobs()
 row?.getEl()?.scrollIntoView({block:'center'})
}
const jobBrands=JSON.parse('{"buf":"data:image/webp;base64,UklGRkgMAABXRUJQVlA4WAoAAAAMAAAAswAAswAAVlA4IPwIAACwMwCdASq0ALQAPhEGgUChBvIwBABBLS3fW2Z+6huVLNZAbqC/h74Fh/RPFISq0iuUYjhuqs63eEf5920f2L8ff2v6cv1p/cDQPfWL6j+O/7n/8HoT4AXpj+hfkl/L/+F/pOV9AB+M/yr++fkj/YvJ39E+8p/Kv7n+S/7//PHjP0AP4v/Nf8J/Yv2w/0fxrfyf5Sf4D24/Rv+k/w/7sf3z7B/47/Nf7j/af8B/uP79/+P+h49/3I9ir9OC+sL1CU+MYxjF9l9/VphrGQAFAAT+cI9rVXSF8PJdOkZAyoh8prlb+k8kg6XCOXeXESRnLW0UCqxK6w+J567Xu4F3GKTzlJMxV0wO4shHRn0NDNUjycyB33fERG7frIURpXldn97CMl7twmkesydAXNeKipVtehOC0iZ+QtdqvE23ICPWYro/21ngJxI1rbPELoM0cstYtqBNzpqAeIDwaPqb22lToaZHMRFjYdnjonwdt8XbJ3FKdXaaUtB+HlmiR5/wxJt3cp7dHGgMBdUdewxPC7okKaEBiMxsJHAEo6kBhkBYxAK3+iDwAAD+/98t3XldCRdeDF/nUhqBkyLz+ZtkSFUA/74xo3BEfXFw0WhjHb3uUoisKUVh2dLF4A6LnezGDdbJUYYUuD90r9tG6A8vzoq3f+LQljGrl7Y7o0My5++MeuL6lwHeyohLEa9FW3PZIYiB5lAAAAvGo+3ekE52nnd7FsKuJcRzH0ohX6JX//2mHzyvUY4GbEythCnB04v2Lmkq41uLWQLtWaGM5kqarOn+ChbQ87FI+jmvWukYAuoTvFaPvA6Y/IcpHqCIqzX2tCHD5ojO+WSQfUpduR7V0yAggv7pahnR2Zb5cNuFmQRpskLUnnqzvmPZpso2rnLU/pI9XlRiFBSFW9gxUqyy8uSgoif+pRAG6P9/oyYHvyLgTttEquSxmzB8o46bN5jZzwwKvnPP7Eco4xgqPaC1xoEbRGQ5I6/jKVjUNmOVoy5jSM0SKiJDP0yuMyaawkcf/45e9BylgypjeRMDh6QGa+7O+4uXrWpR1657zB88McjLjl4e20cIZwKyweou5FYvp2vvIJOBnIh4tjl4mx75h66L6fN4ISNW8PeXQZ2vUvlfEDZppjFW6eYpt3zFaOwp56v+5ijcbeGq8snd0KF+F/2fligQPNbpZTnm6lWI2f/ifJgupSPV208iJw7ngMoR4BL5LVMOEXwlpNtKZhVN+jpeGUdN0L71ohLybzc5Chiv99xXgHot3yc13IT441Gy9VCL/z8kWcBCbaJiRCuj3koEcht7f9t47TgDKE2RyDhQQ0BKqF6lgnuyqNOrRjKWmA3hU1h/i0EI2FVPPFta45B5eSLWYLRhmMW3y36rzU0U9yjHZKjqKoxsgXpyc3zEvuk9DTFv/Zb1qmHCL4S0mkzhEPcc05wl5aJXqvGei38h8odT/QXo1iOhld0fbLubXaO4ljFdV73DNq3gu4Pz/FYbQm8at4i+nt71wc8PsgPFobpGZFcpNxArUPj3qAFHrhGs2kYzXwkAkhU6A4HY9LAFT7i1uux+dT3IwW03/MS/xqvzzmRYSQmaZL89RSX0Opqdczs06RBQTfB8QCfiFLB0IMbvrJdIES//AO/4XobSvIpA3gAVi+jR8jUiAwcegIopH7d77cLc/sQW8TCEJxuCqlCU/YSIp8/jPoH2qgoCD1M5mKndxAW8Om09i8hFQGqfnkz1FWpjUeD14XTjLCmNzeRZvlElwaw9IG+2BEOSIhwBfpq+/QYE1E1yAAT2VNaTjCr0PqCYnnNbzrvPuBymaqwC0syt1cP9Xr4hbwIP+2xXfzRNUaLe2e1XkdHOTb1nBsVKxW5mKZ66wJY5NyIg3st61TDhF8JaTbf/lILPKXFSdc/eDcomUtglZXl70HIr+A6MhYNXLyGoz2gjn6KdqU9nwKZjl9jxSswAgMC/10jf1WOBFPTs32Bk7vXdB6EVKh+6jzonqDpbxT4ERvp5PMPtyldo/jBAqZdI/3g+yD9n+3nnNUO8NZo08t/iWlaTtflIRUcNxw7uVGufcP54nYzncriZyOphaDZJT2GTBhZMaGHtmsrl6ykoQ87cdseQNPyaJceSyO2pkO3eyCb5RVojyIvAFWJsv2QXQEqM1ma/kbJQHAGyIuv0ByuAhsNFc9CxlXXIcYwlGKqLjRSNq7ed7TQ99NVJHfJ69QnswiMJaKQwkzBT4OJwTWqbTmLsLBI7a04MdSAmbJwAOOOUbUFPYHMhVBbZ08Khhj5pVEhk59sUqwHC8K1ptYf//DLJoAc2UkLHS1s3UTE6TYo/wXLuV0xetJtod0Uk6+DOV3oS8HPf5B97s5c3wWDoxM7LJGfT7/VU1iKLpaoxG8ewjtm7a+I5Xbs4eyz0KtgvzF41VmzDgrzlIMrpHyt+WGqC5JcmH/cveVpNQ4wwlPrnVR+c8Vuib+3e4qukMpzXhVtnr6oqcMd1IhyUw5ARFrAKo718ZSjhlsv5a+E+TUD1FH2rTvmSV9lvJvwpfnBO2b0NRDoPLVdlc4JseOFtL6q3IgPpFGtbeG0AbAx6Oj4jxylYO7i9zld20yW4kn6RhpTrayAkobhE3vMiVif8HWVLgyIHVXi8/QgQ7y2KVIvW1KCyezaLgATXa+ZIUzd85UXsdRxd8yjxFlG/81xdBm4PZk4IjiH/8SsKeYOmnWpnSS1uPMOElvsfx1ViVCqbsLYUDSpvBYBG8SkkHMNi4eRZMXgLFTf727Xyivxqq1sv7nD7FPCLm7KnPv3YQUcQ76P5nGRq6+a/3GKi6yvOfCHyo0+AZAA/PYXiw2S6GYzRKhI9INlX0KqVSq8IcoupJz5jS06R2IaulH7y9kdJt1SyrPvQRM//M1jN3RjHxVdzRjaW7avn6SNKw3oe+Ekzv6l0KW6iK5/vyedamK8d503wdVNv6GL4nM5HVSYwpTuPsgPEO5RMMIexF4rIL13uHUeppIq80ezqOJgOQ9fQ/zKEKSvanRt9X+sVtExHNBlxXlmLG6UwaVyP77d2ZWO7gaYtxbvAAAAAAAAAAEVYSUYQAAAASUkqAAgAAAAAAAAAAAAAAFhNUCAOAwAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS4wLWMwNjEgNjQuMTQwOTQ5LCAyMDEwLzEyLzA3LTEwOjU3OjAxICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ1M1LjEgTWFjaW50b3NoIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOkQxRDRCMEQ5QTZEMTExRTM4QkM2QzRCQjlEMDk0MTM0IiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOkQxRDRCMERBQTZEMTExRTM4QkM2QzRCQjlEMDk0MTM0Ij4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6RDFENEIwRDdBNkQxMTFFMzhCQzZDNEJCOUQwOTQxMzQiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6RDFENEIwRDhBNkQxMTFFMzhCQzZDNEJCOUQwOTQxMzQiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4=","42post": "data:image/webp;base64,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", "1080p": "data:image/webp;base64,UklGRm4MAABXRUJQVlA4WAoAAAAQAAAAHwEAMQAAQUxQSEUIAAAB8Eftv+om/v/tkzQFKsFb3Oot0uLj7u6KwzDuyAu31XEt4+5uuLu7O1WkCQ5xOfcfac5+rb3HZa2ImAAR31aj0NKW2q5zt47NagmtE9Pyu3bNT0sUOhtJrQq7FbZONsSvstH1+cklJZMnNNagVs8Js3dWHijb+PXgtoYuRpsBn6zZX1W1f+2nA9oautjzn/p5a/mBim1ThnVM+BWq3WcvsRVZ6uW+7TKpObztkXp6NB6yPUzc0PYhjfVoMrY0Ss3RyuIWvzrNXj1NjeWZqhmXbcRy8NPmOhRMD2M5PKVAh/wZEaxGF3b+dTHOXhBFl0tLifVXVx2LAJjfN1EvbxmxkaOVFUcjxC7PVS9nCbEhd5U7SOzawl+TpPvLAU64dchZD+B+/6ai/LPunxcEoiV1VKv7PYBvxqCeOTk9B071AHxfT7X63wN4f+zVLb/rPd+cBpiV/uvR6m0vwPa7Pteg9nsAW692iNgGI04Cp29XrW8AqH7QKWpMvb8aCPZX7YkQcGhQiohN6lUORMfafi2SvwEI/9TR9oEGV5wA9p0r4jqGBoAlaWo55wC+B20iru0+LzCvrlrZu4AT9xoi7s1uoKLw16L+KuDo+AbC/qF6tb8E/AOFRec3QLC3WkWHgRlOYTF1GuDuotZIgJccIr59fBR4zvi1WAlbbkoQWnQ5DMyqZ0Wc5wZ+TlLqphDwhLD8SBT8tyqVvgbYlS2stt4MbGuljc1uWFsV+S5fCD2GAMFewnLtb4BDhUr1i0LgWmvX+iDSX6mrPcBzhiUxBgjcrlSXO26/4zybELbMe4vf+6hk6JVNjDgNpo2tLzRJmgLsamNN9A5BZJBSvaLgv9LalV4I91GqGDhxobDeww2U2FSaHAlGfqol6g/ZFSLWs25Is5rqdEgUurTdC3zukMirBN6xq3SZB6L9rfUNgecqlZJnAWvTJOovAZbWU+ktYEpik89CxI8sPrcGixpcfArMJ4SkcwGwuK5K7fYAHyZYSfgA2JehUpvdwId2CWMyUJGr2i91XzexvPdK3fpFwHuNjPEOsK+tSo53gUMXWLmwGnjfoVLPE8BQIfsQ4LlYtWn3nyG6/5Phgx9/fW0AYHuRZmMAVycZ8T/A3V0lcdZBYFmHeIUrgUPnCJVv9kPgDqlr/RDupdpxN56SvAQhhJH+UDnAj06tbCXAnjZS/aPguUwp+1A/sHVgi1qGSGw5cCvgH2pXalAETl0iddZRMJ9UDbzD64i4V5QCvnu0SvgMWJ8udVMYwrcqJZLHnQAC2759/fVvtgWAk+OShdJDgGNdpdofBMar90GSsNjfC8x26uT4AVjZQOpyH5h91BKJ1/x0HIsnf7kuUag9HqgukMqqBF5QrqpIWE39BTh+vla/AMvqSV10BhiomL1g9F4rZRMK7IoVAweypdqWAq8q97HDkrg7AIz49blQgwYjy01iTTMGs3xUw9+ocB9hvd1e4NvaOv0IrGggdZkPzL5KNf4oDEQrfy5+8snin6uiQPiLpkqNB6rzpbIqgBdUc3eVSJoGrEvXKOFzYH261I0hiNymUtLkCOB6tkMdIYSo0/E5F2C+nazSUOBYF6n2B4EJqu1qLSFKgH15GtneAHa3luoXBe/lKt3pAfZeZxdx7TeWAd7eKg2OwKmLpXoeBfNp1dY3khkLHOimkRgPVHeUGg4c6aFQ/fnA8VuE5duOA8sbK3RbAAK3SV3jg0gf1VbWlRkKHD5Lp4FR8F4lY7wFlGYqdOkp4L1Ea4nvA74bFDrnFPC01AMmeC9TbU19mRHAoZ46XX4azMdknPOA5fUUGgF4rxGS13qBZxVqtw943y5hvA5UFai2rZnM80B5oU6ZZcAnDoncCuCjBHVsHwDl2TK5VcC3tdRJXQCsbiRRbxGwqoFqVQUSCV8BO9rolDIL2NFK4t4gRB8W6tq/BXa0kmm5F5iZoo54CTh+vkQ3F/COXTXftRJpa4H5Tp3EaCBwt7VaXwHu7ip9CVTkyOQdAKYkKXSTDyg2rI0CQr2EakySuOAE8IZdq3OOAtOcls51AbNTFRIvAL4bZW72Ae/aFWqxBdiRaanVRmBPpnprmlgyngdCvYRWKb8Avr5WUr8GwvcLle8JAl8nW0v5FojcLxQ2ngHM5xIs2MZGgcl29YL3WyosBfZm6iVuOQPsPjueY1gAWNdCqbY7AN9jDiuJT3mB/bkqiU7lwPF7jHi3uIHqs4R67OpmoeG3AK/aNUv5GmDz5Y4aGow4CfgHCqWNERHgxKRWRk1G6+JTgDnRppRtbBQ4OCC5hjr3VgC8lKCeabKqp1FT8/fCQHmR0EwU7QRwvXNjh5zug+cGAT5NVUukzwCIbC6+vlNWVsfrijdHAOY1F2o3mQ1w5vt7i3IK7/r6FMDy1kK90ukmpaO7pKU2yO67NAqEnja0EzcdItZfXXk8TOzctkL1/MXEmn5XWanLbxK7spNQvfNGYoNHKt1BYnedKzRYf/YGiLo2LF1dFgSIvOcU+tlu2hUTPzwlW6if9YUPSd9XuUL97kuiWDXXXiB02NToqiqsBt5NExIfARVZqglR9PmJeOb+kWlCx9ReizxWPIv7OIWOrV48ZMH1RqbQo7Fx7SYzjrn3caeQtPX94P33n0tTTyRd/MLiUveRw9unPJVnF5o2vPr52TsOHTlyaOecF65pKDR1dBk9a7friGvPnAk9E4UuQmROWFN96vTxinkj8mzi19NWr21h1/bNk4TORkqz/C5dCpqnGkJjI6Vlx66dWqUaQsd4wtao00WXnZvtNMSfjBb+tPxvmM1pf2YUH6iomtXwz4yWRUVFuQn/HwBWUDggAgQAAFAbAJ0BKiABMgA+HQyDQSEGR+cZBABxLSEOS/wAZ5tkFqpt9DRPH6M/8hu1/Ez9UfTevQA/YDrPfKHzVL5AKasuAXGiLLGwfsnoAfrMP4VCguI1aNnpnG5hb8XleOV127D0r79uANJhMGcjEdzs9ei1oR9VBn+Ez+SbvDJliuMHqpl/RVIFg3VwU+wbx1Pm8zXT+zf2ur+nWijdVm3E7upHMrJYaUfxT3D0L+2L2odmV8sb0puR2YdY5C3bnLnfBtAoLecSVjz+/x+FuNDith1qAIHOGqwMjDX/9VAFArec6fIAAP60vHDEv5grCYuHHCfVOrQpqBwqXptM+pBsFlvyrg9gHFAQRmhk5yUX5qH//s2anZ8u6RmwrJvsV95B3DFiDZLobnzRVC8ZZGdqEyIpJzBk5NvxXaQZ1thXHe07ifWIv/FM+1rn1tcLG+B669LBhFbJA39aq3d2VdbydNyLyH9xz008xTEx0aFoj//+4sUhnXnXDu7/NuPsPj7P//7iYt6uPGuN8/9lIAa1PgI7kZYL6RBpfWsmQHciTs3mTX4j9LWVxteN8VvJJn9uV9HATiIboXaeVql4nwCr/+sCmKPLlJGRE8P1mro7tOWluAeN8Q08ZwiVmWc13XILPAHv9OT9oK15/W1xQeK9A2FBAkbcHiNnnP3ERF9ly7JKDOf2QJyNjNv8uSVeWHP4AExAQo5KjlgkhjYyCBJkqEwsgMwczWtV/CXYuM1MIDPrXIb6cP//7kKKTQDXZjhmm2MFVji5DaSQB7dB9GGbErTGvMGTJxLXN7uB56Mf/0cnBABETy6JQrE/X3r9BvZlG0Pm/oChlmR9TANumCZjMw4w7iyiNaD+MBqfNGlGh59qbKgDbmJE/Eph6WZlanIh5a3RnPKw86dv8xdRRACgkoI2h4e/cQkv16PDqERy7NC70tf8qtna3eVeh6vYqSOQeiY5CEXi/+iaHgSQhbSt5hmY//QEYYOGAGEr24BiZlOgArZGg/gL0PRKWKg39zxoCxafClFv4S/U8EdMVS3jsKFDQvsSBeJMXbrVqR2wx1BXzYCwQyubiqLnWHr3fjAAOXD/0vHdxrLi0vHBHuR6L1A//TKMpU+NEhmfxAfNnCp8ZMTJ0er7KiLFXdT8M0EyZLAUG+mEt/Dms2oi/ee8Z5Yhj4png8EYAQ2rRp7o5N7hzsgN4h/xET0ZHRXeEYqk9SR4oBCj811yv7wHJTcnauxyU7xGo0/CwGyE/U5uVOm33/dM13EC+f/jPyrUaVuYVbjL09PgBtTYLIrlWPsEKVlXj+azR/BNKsk//9EvQ70etj8lJDwIyQAD1KqkRAzHteuIr6nBfL0QD0v9p7mQAAAAAA==", "qanine": "data:image/webp;base64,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", "themill": "data:image/webp;base64,UklGRoACAABXRUJQVlA4IHQCAABQGACdASqsAJAAPhkKhEEhBt0ABABhLS3e2Ay+XvfyRuAAHAAfwDzABbUvhj+NdTuub/h/4Afrho2vwv/XLLN/1r8dNUA/o/4Ka4/+Qflv/gPgroCP4h/If8p/Wv3Z/uHIcnG1rQFvUeKi8NNT3gyU7/Nf28a5FazQxwVGVgxL6l0fLPxfwM+QaH9cL7Evzq0PtUgDMa3+QeghuUTtdmjPgFb/I1LQBDcona7NGfAK3+RqWgBEfJcohhkB9TZO0PVK5ltb3lCoL20wAAD+/2AaF5QLj9apDPR+Tz5AoDilt03bn/70jF6xlAZgORgLkvmcNSM0cT3PMyMTlixpWtUz7kQSa6k6FAE7s+cVstqgSasSAffnIjYjw1uT3WTLlzPCOCH/+eS5z+4I9+DBWMct/yKG4hUsPtuERP/8dMDvoBJIRXir6Loz8u+oN3nJ//mzWh2EYX6v//gAx4ucavO29DWwo+9oL5QJiM5mVQro+o6PA4taPvM8N+/9CNM4yL6uOZHbTkHe7+UMDGwtEKoOv09OQj/9FpzL28R4cTMPCwUUsfWYYP73aJkUyLrfT/8VImYelcXeD4fg09L9It1cvbmErYivSSFb56+JY1f7fcvKrQxzep0+Fyn7/a1P9/lb/iyKgJ0r/tHBT3YMUgShgpDoc/VvrIB7zv/pb//f5+EH70YYPKtz1/5OHcEDI58Wr1ltopP2/Mq1Zdj/9mNn1GhYqWwC+uTsBmzMfynxIqvM3jMyw//tsO/syZOf63f2Bf27nXdEKf396G0NGZInYx66L/AH5TfvbGt1jkcIm0BsH8Eu6oGa2EacLA3gKr6gcvAA"}')
function brandFor(name){return jobBrands[name.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/(studio|compagnie|compagny|company|paris|vfx)$/,'')]||''}
function drawJobs(){
 if(current!=='home')showPage('home')
 const group=jobGroup()
 flyBody.replaceChildren()
 if(!group)return flyBody.append(make('p','fc-hint','Section Expérience introuvable dans À propos.'))
 const rows=group.find('.cv-row')
 flyBody.append(btn('plus','Ajouter une expérience',()=>editJob(),{show:true,cls:'fc-wide primary'}),make('p','fc-hint','À propos · Clique sur une expérience pour la modifier.'))
 const missing=rows.filter(c=>!c.find('.cv-logo').length&&c.find('.cv-studio').length&&brandFor(jobData(c).name))
 if(missing.length)flyBody.append(btn('plus',missing.length===1?'Ajouter le logo disponible':'Ajouter les '+missing.length+' logos disponibles',()=>{
  for(const c of missing){
   enable(c.find('.cv-studio')[0].append({type:'image',classes:['cv-logo'],attributes:{src:brandFor(jobData(c).name),alt:'',loading:'lazy','data-corner':'0'}},{at:0})[0])
  }
  jobRefresh();toast('Logos ajoutés au brouillon.')
 },{show:true,cls:'fc-wide'}))
 rows.forEach((c,i)=>{
  const data=jobData(c),row=make('div','fc-job')
  const edit=btn(null,'Modifier '+data.name,()=>editJob(c),{cls:'fc-job-main'})
  const pic=make(data.logo?'img':'i')
  if(data.logo){pic.src=data.logo;pic.alt=''}else pic.textContent=data.name.split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()
  edit.append(pic,make('span','', '<strong>'+esc(data.name)+'</strong><small>'+esc(data.dates[0]||data.role[0])+'</small>'))
  const move=d=>{const dest=rows[i+d];place(c,group,dest.index()+(d>0?1:0));jobRefresh(c)}
  const up=btn('up','Monter '+data.name,()=>move(-1)),down=btn('down','Descendre '+data.name,()=>move(1))
  up.disabled=i===0;down.disabled=i===rows.length-1
  row.append(edit,up,down,btn('trash','Retirer '+data.name,()=>{
   if(!confirm('Retirer « '+data.name+' » des expériences ?'))return
   c.remove();jobRefresh();toast('Expérience retirée.','Annuler',undo)
  }))
  flyBody.append(row)
 })
 group.getEl()?.scrollIntoView({block:'start'})
}
function editJob(row){
 const data=row?jobData(row):{name:'',role:['',''],dates:['',''],body:['',''],logo:''}
 const modal=make('dialog','fc-exp'),form=make('form')
 modal.append(form);document.body.append(modal)
 modal.onclose=()=>modal.remove()
 form.innerHTML=`<h2>${row?'Modifier l’expérience':'Nouvelle expérience'}</h2>
 <label>Studio ou entreprise<input name="studio" required maxlength="120" placeholder="Nom du studio"></label>
 <div class="job-logo"><img alt="Aperçu du logo"><input type="file" hidden accept=".png,.jpg,.jpeg,.svg,.webp"><button type="button" class="job-pick">Importer un logo</button><button type="button" class="job-clear">Retirer</button><small>Dépose une image ici · PNG, SVG, WebP ou JPG</small></div>
 <div class="job-error" role="alert"></div>
 <small>La version anglaise reprend le français si tu la laisses vide.</small>
 <div class="job-grid"></div>
 <div class="job-actions"><button type="button">Annuler</button><button class="primary" type="submit">${row?'Enregistrer':'Ajouter en haut de la liste'}</button></div>`
 const studio=form.elements.studio;studio.value=data.name
 for(const [key,title,ex] of [['role','Poste ou contrat',['CG Generalist · Freelance','CG Generalist · Freelance']],['dates','Période',['Janv. 2026 – aujourd’hui','Jan 2026 – present']],['body','Missions',['Projets et contributions','Projects and contributions']]]){
  for(const [i,l] of ['FR','EN'].entries()){
   const lab=make('label'),field=make(key==='body'?'textarea':'input')
   field.name=key+i;field.lang=l.toLowerCase();field.value=data[key][i];field.placeholder=ex[i]
   lab.append(title+' · '+l,field);form.querySelector('.job-grid').append(lab)
  }
 }
 const zone=form.querySelector('.job-logo'),pic=zone.querySelector('img'),file=zone.querySelector('input'),clear=zone.querySelector('.job-clear'),saveButton=form.querySelector('[type=submit]'),err=form.querySelector('.job-error')
 const suggest=make('button','','Utiliser le logo du studio')
 suggest.type='button';zone.insertBefore(suggest,clear)
 suggest.onclick=()=>{data.logo=brandFor(studio.value);paint()}
 studio.addEventListener('input',()=>paint())
 const paint=()=>{suggest.hidden=!brandFor(studio.value)||brandFor(studio.value)===data.logo;pic.hidden=clear.hidden=!data.logo;if(data.logo)pic.src=data.logo;else pic.removeAttribute('src')}
 paint()
 async function upload(f){
  if(!f||saveButton.disabled)return
  saveButton.disabled=true;err.textContent=''
  try{data.logo=await shrink(f,288);paint()}catch{err.textContent='Impossible de lire ce logo. Essaie un PNG ou un SVG.'}
  finally{saveButton.disabled=false;file.value=''}
 }
 zone.querySelector('.job-pick').onclick=()=>file.click()
 file.onchange=()=>upload(file.files[0])
 zone.ondragover=e=>{e.preventDefault();e.stopPropagation()}
 zone.ondrop=e=>{e.preventDefault();e.stopPropagation();upload(e.dataTransfer.files[0])}
 clear.onclick=()=>{data.logo='';paint()}
 form.querySelector('.job-actions button').onclick=()=>modal.close()
 studio.oninput=()=>studio.setCustomValidity('')
 form.onsubmit=e=>{
  e.preventDefault()
  const name=studio.value.trim()
  if(!name){studio.setCustomValidity('Indique le nom du studio.');studio.reportValidity();return}
  if(saveButton.disabled)return
  const get=(k,i)=>form.elements[k+i].value.trim()||form.elements[k+(1-i)].value.trim()
  const meta=i=>[get('role',i),get('dates',i)].filter(Boolean).join(' · ')
  const logo={type:'image',classes:['cv-logo'],attributes:{src:data.logo,alt:'',loading:'lazy','data-corner':'0'}}
  if(!row){
   const group=jobGroup()
   row=group.append({classes:['cv-row'],resizable:true,components:[
    {classes:['cv-studio'],resizable:true,components:[...(data.logo?[logo]:[]),T('h4',name,name),T('small',meta(0),meta(1))]},
    T('p',get('body',0),get('body',1))
   ]},{at:group.find('.cv-row')[0]?.index()??group.components().length})[0]
   ;[row,...row.find('*')].forEach(enable)
  }else{
   if(!row.find('.cv-studio')[0])row.append({classes:['cv-studio']},{at:0})
   const write=(tag,fr,en)=>{
    const x=row.find(tag)[0]
    if(!x){(tag==='p'?row:row.find('.cv-studio')[0]).append(T(tag,fr,en));return}
    const n=directText(x)[0]
    if(n)n.set('content',fr);else x.append({type:'textnode',content:fr})
    x.addAttributes({'data-en-0':en})
   }
   write('h4',name,name);write('small',meta(0),meta(1));write('p',get('body',0),get('body',1))
   const old=row.find('.cv-logo')[0]
   if(!data.logo)old?.remove()
   else if(old){old.set('src',data.logo);old.addAttributes({src:data.logo})}
   else enable(row.find('.cv-studio')[0].append(logo,{at:0})[0])
  }
  row.find('small')[0].addAttributes({'data-role-0':String(get('role',0).length),'data-role-1':String(get('role',1).length)})
  modal.close();jobRefresh(row);toast('Expérience enregistrée dans le brouillon.')
 }
 modal.showModal();studio.focus()
}

function drawTools(){
 const top=flyBody.scrollTop;flyBody.replaceChildren()
 const lists=toolLists(),repaint=()=>{renderToolLists(canvasDoc());editor.refresh();queueSave();drawTools()}
 if(!lists.length){
  flyBody.append(make('p','fc-hint',current==='home'?'La liste de logiciels de ta page d’accueil se règle ici quand elle existe. Pour un projet, ouvre sa page.':'Ouvre la page d’un projet pour choisir ses logiciels.'),btn('pages','Choisir un projet',()=>showTab('pages'),{show:true,cls:'fc-wide'}))
  return
 }
 for(const l of lists){
  const names=l.get();flyBody.append(make('h3','',esc(l.title||'Sur « '+pageLabel(current)+' »')))
  const change=v=>{l.set(v);repaint()}
  names.forEach((name,i)=>{
   const row=make('div','fc-tool'),src=logoOf(name),pic=btn(null,'Changer le logo de '+name,()=>drawLogos(name),{cls:'fc-logo'})
   if(src){const im=make('img');im.src=src;im.alt='';pic.append(im)}else pic.innerHTML=ico('plus')
   row.ondragover=e=>{e.preventDefault();e.stopPropagation();row.classList.add('over')};row.ondragleave=()=>row.classList.remove('over')
   row.ondrop=e=>{e.preventDefault();e.stopPropagation();const f=e.dataTransfer.files[0];if(f)logoFile(name,f)}
   const input=make('input');input.value=name;input.setAttribute('aria-label','Nom du logiciel');input.onchange=()=>{
    const v=input.value.trim();if(!v)return void(input.value=name)
    const own=readJSON('home','data-tools-logos');if(!Object.hasOwn(own,norm(v))&&!logoOf(v)&&src){own[norm(v)]=src;writeJSON('data-tools-logos',own)}
    change(names.map((n,j)=>j===i?v:n))
   }
   const go=d=>{const v=[...names],[x]=v.splice(i,1);v.splice(i+d,0,x);change(v)}
   const a=btn('up','Monter',()=>go(-1)),b=btn('down','Descendre',()=>go(1));a.disabled=!i;b.disabled=i===names.length-1
   row.append(pic,input,a,b,btn('trash','Retirer '+name,()=>change(names.filter((_,j)=>j!==i))));flyBody.append(row)
  })
  if(!names.length)flyBody.append(make('p','fc-hint','Aucun logiciel pour l’instant.'))
  const add=make('form','fc-addtool'),q=make('input');q.placeholder='Ajouter un logiciel…';q.setAttribute('aria-label',q.placeholder);add.append(q,btn('plus','Ajouter',()=>add.requestSubmit(),{cls:'primary'}))
  const chips=make('div','fc-chips')
  const paint=()=>{chips.replaceChildren();for(const n of known().filter(n=>!names.some(x=>norm(x)===norm(n))&&norm(n).includes(norm(q.value))).slice(0,lists.length>1&&!q.value?6:40)){const c=btn(null,n,()=>change([...names,n])),s=logoOf(n);if(s){const im=make('img');im.src=s;im.alt='';c.append(im)}c.append(n);chips.append(c)}}
  q.oninput=paint;q.onkeydown=e=>e.stopPropagation()
  add.onsubmit=e=>{e.preventDefault();const v=q.value.trim();if(!v)return q.focus();if(names.some(n=>norm(n)===norm(v)))return toast('Ce logiciel est déjà dans la liste.');change([...names,known().find(n=>norm(n)===norm(v))||v])}
  paint();flyBody.append(add,chips)
 }
 if(current.startsWith('p/')){
  const look=readJSON('home','data-tools-look'),seg=make('div','fc-seg')
  for(const [m,t] of [['','Logo et nom'],['logo','Logo'],['name','Nom']]){const b=make('button',(look.mode||'')===m?'active':'',t);b.style.flex='1';b.onclick=()=>{look.mode=m;writeJSON('data-tools-look',look);repaint()};seg.append(b)}
  const r=make('input');r.type='range';r.min=.7;r.max=2;r.step=.05;r.value=look.size||1;r.style.cssText='width:100%;accent-color:var(--accent)';r.setAttribute('aria-label','Taille');r.oninput=()=>{look.size=+r.value;writeJSON('data-tools-look',look);renderToolLists(canvasDoc());queueSave()}
  flyBody.append(make('h3','','Affichage, pour tous les projets'),seg,make('p','fc-hint','<br>Taille'),r)
 }
 flyBody.scrollTop=top
}
function setLogo(name,src){
 const own=readJSON('home','data-tools-logos');if(src===null)delete own[norm(name)];else own[norm(name)]=src
 writeJSON('data-tools-logos',own);renderToolLists(canvasDoc());queueSave();if(openTab==='tools')drawTools();toast('Logo de '+name+' changé sur tout le site.','Annuler',undo)
}
async function logoFile(name,f){try{setLogo(name,await shrink(f,128))}catch{toast('Ce fichier n’est pas une image lisible. Essaie un SVG ou un PNG.')}}
function drawLogos(name){
 flyBody.replaceChildren();flyBody.scrollTop=0
 const file=make('input');file.type='file';file.hidden=true;file.accept='.svg,.png,.jpg,.jpeg,.webp';file.onchange=()=>file.files[0]&&logoFile(name,file.files[0])
 const grid=make('div','fc-logos'),urls=new Set([...Object.values(logoFiles),...Object.values(readJSON('home','data-tools-logos')).filter(Boolean)])
 for(const u of urls){const b=btn(null,u.startsWith('data:')?'Logo importé':u.split('/').pop().replace(/\.\w+$/,''),()=>setLogo(name,u)),im=make('img');im.src=u;im.alt='';b.append(im);grid.append(b)}
 flyBody.append(btn('left','Retour',drawTools,{show:true,cls:'fc-wide'}),make('h3','','Logo de '+esc(name)),btn('import','Importer un logo (SVG, PNG, JPG)',()=>file.click(),{show:true,cls:'fc-wide primary'}),file,make('h3','','Ou choisis-en un'),grid,make('h3','','Autre'),btn(null,'Sans logo',()=>setLogo(name,''),{show:true}),btn(null,'Logo d’origine',()=>setLogo(name,null),{show:true}))
}

/* ---------- SVG ---------- */
const isSvg=f=>/\.svg$/i.test(f.name)||f.type==='image/svg+xml'
const b64=t=>{let s='';for(const b of new TextEncoder().encode(t))s+=String.fromCharCode(b);return btoa(s)}
function parseSvg(text){
 const d=new DOMParser().parseFromString(text,'image/svg+xml'),root=d.documentElement
 if(d.querySelector('parsererror')||root.localName!=='svg')throw Error('svg')
 d.querySelectorAll('script,foreignObject,metadata,title,desc').forEach(x=>x.remove())
 for(const e of [root,...root.querySelectorAll('*')]){
  if(e.prefix&&e.prefix!=='svg'){e.remove();continue}
  for(const a of [...e.attributes])if(/^on/i.test(a.name)||/^(inkscape|sodipodi):/.test(a.name)||/href$/.test(a.name)&&!/^(#|data:image\/)/.test(a.value.trim()))e.removeAttributeNode(a)
 }
 if(!root.getAttribute('viewBox')){const w=parseFloat(root.getAttribute('width'))||100,h=parseFloat(root.getAttribute('height'))||100;root.setAttribute('viewBox','0 0 '+w+' '+h)}
 return root
}
const ratioOf=root=>{const v=root.getAttribute('viewBox').trim().split(/[\s,]+/).map(Number);return v[2]>0&&v[3]>0?v[2]/v[3]:1}
/* Taille explicite : sans elle certains navigateurs ne dessinent pas un SVG charge comme image. */
function svgData(root){const r=ratioOf(root),c=root.cloneNode(true);c.setAttribute('width',Math.round(512*Math.min(1,r)));c.setAttribute('height',Math.round(512*Math.min(1,1/r)));return 'data:image/svg+xml;base64,'+b64(new XMLSerializer().serializeToString(c))}
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})
async function shrink(f,max){
 const url=isSvg(f)?svgData(parseSvg(await f.text())):URL.createObjectURL(f)
 const i=await loadImg(url),k=Math.min(isSvg(f)?9:1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas')
 c.width=Math.max(1,Math.round(i.naturalWidth*k));c.height=Math.max(1,Math.round(i.naturalHeight*k));c.getContext('2d').drawImage(i,0,0,c.width,c.height)
 if(url.startsWith('blob:'))URL.revokeObjectURL(url)
 const w=c.toDataURL('image/webp',.92);return w.startsWith('data:image/webp')?w:c.toDataURL('image/png')
}
const PAINT=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-miterlimit','stroke-dasharray','opacity','fill-opacity','stroke-opacity','fill-rule','clip-rule']
const KEEP=new Set([...PAINT,'d','points','x','y','x1','y1','x2','y2','cx','cy','r','rx','ry','width','height','transform'])
const part=(tagName,attributes,components=[])=>({tagName,type:'svg-in',attributes,components})
/* Un SVG simple devient modifiable (couleur, epaisseur). Un SVG complexe garde son rendu exact, comme une image. */
function svgModel(root){
 const all=[...root.querySelectorAll('*')],ratio=ratioOf(root),viewBox=root.getAttribute('viewBox')
 const simple=all.length<=250&&all.every(e=>['g','path','rect','circle','ellipse','line','polyline','polygon','style','defs'].includes(e.localName)&&!(e.localName==='defs'&&[...e.children].some(x=>x.localName!=='style')))&&!/url\(/.test(new XMLSerializer().serializeToString(root))
 if(!simple)return {ratio,viewBox:'0 0 100 '+(100/ratio).toFixed(3),embed:true,parts:[part('image',{href:svgData(root),width:'100',height:(100/ratio).toFixed(3)})]}
 const put=(e,st)=>{for(const p of PAINT){const v=st.getPropertyValue(p);if(v)e.setAttribute(p,v)}if(st.display==='none')e.setAttribute('data-off','')}
 for(const s of root.querySelectorAll('style')){const sheet=new CSSStyleSheet();sheet.replaceSync(s.textContent);for(const r of sheet.cssRules)if(r.selectorText)try{root.querySelectorAll(r.selectorText).forEach(e=>put(e,r.style))}catch{}}
 for(const e of [root,...all])if(e.getAttribute('style')){const t=document.createElement('i');t.style.cssText=e.getAttribute('style');put(e,t.style)}
 const walk=e=>[...e.children].filter(x=>!['style','defs'].includes(x.localName)&&!x.hasAttribute('data-off')).map(x=>part(x.localName,Object.fromEntries([...x.attributes].filter(a=>KEEP.has(a.name)).map(a=>[a.name,a.value])),walk(x)))
 const parts=walk(root),any=[root,...all].some(e=>e.getAttribute('fill')&&e.getAttribute('fill')!=='none'||e.getAttribute('stroke')&&e.getAttribute('stroke')!=='none')
 return {ratio,viewBox,parts,fill:root.getAttribute('fill')||(any?'#000000':'currentColor'),stroke:root.getAttribute('stroke')||'none',width:root.getAttribute('stroke-width')||'1'}
}
const iconModel=n=>({ratio:1,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',width:'1.5',parts:[part('path',{d:ICONS[n].replace(/(\.\d)00\b/g,'$1')})]})
function fillSvg(c,m,height){
 const h=height||Math.round(c.getEl().getBoundingClientRect().height)||24
 c.addAttributes({viewBox:m.viewBox,width:String(Math.round(h*m.ratio)),height:String(h),fill:m.fill||'none',stroke:m.stroke||'none','stroke-width':m.width||'1'})
 style(c,{width:Math.round(h*m.ratio)+'px',height:h+'px',fill:m.fill||'none',stroke:m.stroke||'none','stroke-width':m.width||'1','max-width':'100%','flex-shrink':'0'})
 c.components(m.parts)
}
const svgKey=c=>JSON.stringify([c.getAttributes().viewBox,c.components().models.map(x=>x.toHTML({attributes:(m,a)=>{const{id,...r}=a;return r}}))])
/* Le logo du menu existe sur chaque page : on garde toutes les copies identiques. */
function eachSame(c,fn){
 const zone=c.getEl().closest('header,footer')?.tagName.toLowerCase(),list=[c]
 if(zone){const k=svgKey(c);for(const id of pageIds()){const z=pageFor(id).components().find(x=>x.get('tagName')===zone);for(const s of z?.find('svg')||[])if(s!==c&&svgKey(s)===k)list.push(s)}}
 const h=Math.round(c.getEl().getBoundingClientRect().height)||24
 list.forEach(s=>fn(s,h));queueSave();editor.refresh();later();return list.length
}
function swapSvg(c,m){const n=eachSame(c,(s,h)=>fillSvg(s,m,h));closePop();toast(n>1?'Changé sur toutes les pages.':'Icône changée.','Annuler',()=>{for(let i=0;i<1;i++)undo()})}
async function pickSvgFile(c,f){
 try{
  if(isSvg(f))return swapSvg(c,svgModel(parseSvg(await f.text())))
  const src=await shrink(f,512),i=await loadImg(src),ratio=i.naturalWidth/i.naturalHeight,h=(100/ratio).toFixed(3)
  swapSvg(c,{ratio,viewBox:'0 0 100 '+h,embed:true,parts:[part('image',{href:src,width:'100',height:h})]})
 }catch(e){console.error(e);toast('Ce fichier n’est pas lisible. Réexporte-le en SVG ou en PNG.')}
}
async function svgIntoImage(c,f){try{const src=svgData(parseSvg(await f.text()));if(src.length>4e5)return toast('Ce SVG est trop lourd. Exporte-le plutôt en PNG.');c.addAttributes({src});c.set('src',src);closeTab();editor.select(c);queueSave();toast('Image remplacée.','Annuler',undo)}catch{toast('Ce SVG n’est pas lisible.')}}
async function addSvgFile(f){
 try{const m=svgModel(parseSvg(await f.text())),c=insert({type:'svg',tagName:'svg',attributes:{viewBox:m.viewBox},components:m.parts});fillSvg(c,m,Math.round(240/Math.max(1,m.ratio)));toast('SVG ajouté à la page.')}
 catch(e){console.error(e);toast('« '+f.name+' » n’est pas un SVG lisible.')}
}
function svgBar(c){
 const embed=!!c.getEl().querySelector('image'),line=[c.getEl(),...c.getEl().querySelectorAll('*')].some(x=>{const s=x.ownerDocument.defaultView.getComputedStyle(x).stroke;return s&&s!=='none'})
 bar.append(btn('swap','Changer',()=>openPop('Changer l’icône',svgForm(c)),{show:true}))
 bar.append(btn('crop','Taille',()=>openPop('Taille',svgSlider(c,'Hauteur','size')),{show:true,long:true}))
 if(!embed){bar.append(btn('paint','Couleur',()=>openPop('Couleur',svgColours(c)),{show:true,long:true}));if(line)bar.append(btn('pen','Épaisseur du trait',()=>openPop('Épaisseur du trait',svgSlider(c,'Trait','line'))))}
}
function svgForm(c){
 const box=make('div'),file=make('input'),g=make('div','fc-icons');file.type='file';file.hidden=true;file.accept='.svg,.png,.jpg,.jpeg,.webp';file.onchange=()=>file.files[0]&&pickSvgFile(c,file.files[0])
 for(const [n,t] of [['play','Lecture'],['pause','Pause'],['left','Gauche'],['right','Droite'],['up','Haut'],['down','Bas'],['open','Ouvrir'],['chev','Chevron'],['plus','Plus'],['close','Croix'],['check','Validé'],['save','Télécharger'],['mail','E-mail'],['link','Lien'],['eye','Œil'],['heart','Cœur'],['star','Étoile'],['cube','Cube'],['camera','Photo'],['film','Film'],['sun','Lumière'],['media','Image'],['shape','Formes'],['tools','Calques']])g.append(btn(n,t,()=>swapSvg(c,iconModel(n))))
 box.append(btn('import','Importer un SVG ou un PNG',()=>file.click(),{show:true,cls:'fc-wide primary'}),file,make('p','fc-hint','<br>Ou choisis une icône :'),g);return box
}
function svgSlider(c,label,what){
 const box=make('label','',label+' <output></output>'),r=make('input'),out=box.querySelector('output'),e=c.getEl(),b=e.getBoundingClientRect(),ratio=b.width/b.height||1
 r.type='range';if(what==='size'){r.min=10;r.max=Math.max(240,Math.round(b.height*1.5));r.value=Math.round(b.height)}else{r.min=.25;r.max=8;r.step=.25;r.value=parseFloat(getComputedStyle(e).strokeWidth)||1}
 const show=()=>out.textContent=r.value+(what==='size'?' px':'');show()
 r.oninput=()=>{show();eachSame(c,s=>what==='size'?style(s,{width:Math.round(r.value*ratio)+'px',height:r.value+'px','max-width':'100%','flex-shrink':'0'}):(style(s,{'stroke-width':r.value}),deep(s,x=>x.removeAttributes('stroke-width'))))}
 box.append(r);return box
}
function deep(c,fn){c.components().forEach(x=>{fn(x);deep(x,fn)})}
function svgColours(c){
 const box=colours(c,'color'),set=v=>eachSame(c,s=>{
  const cs=getComputedStyle(s.getEl()),f=cs.fill!=='none',st=cs.stroke!=='none'
  deep(s,x=>{const a=x.getAttributes(),n={};for(const k of ['fill','stroke'])if(a[k]&&a[k]!=='none')n[k]='currentColor';if(Object.keys(n).length)x.addAttributes(n)})
  style(s,{color:v,fill:f?'currentColor':'none',stroke:st?'currentColor':'none'})
 })
 box.querySelectorAll('button').forEach(b=>{const v=b.title;b.onclick=()=>set(v)});box.querySelector('input').oninput=e=>set(e.target.value);return box
}

/* ---------- Version complete retrouvee ---------- */
let full=null
const outdated=()=>full&&!editor.getWrapper().find('.tool-group').length&&(pageFor('p/open-parsec')?.getEl()?.querySelectorAll('img').length||0)<3
async function restoreFull(){
 const now={project:editor.getProjectData(),sourceHead,sourceCSS,sourceScripts,bodyAttrs}
 try{localStorage.setItem('cottarts-avant-restauration',JSON.stringify(now))}catch{}
 editor.select(null);loadProject(structuredClone(full));editor.UndoManager.clear();clearTimeout(saveTimer);save()
 setTimeout(()=>{bindCanvas();addContactForm();showPage('home');refreshCanvasLanguage();fitSoon();closeTab();toast('Version complète récupérée.')},300)
}
function offerFull(publishing){
 const d=make('dialog','','<h2>Ton brouillon est plus ancien que ton site</h2><p>Il manque ton expérience, ta liste de logiciels et la page OpenParsec complète, qui sont pourtant en ligne sur cottarts.fr.'+(publishing?' <b>Si tu publies maintenant, tu les effaces du site.</b>':'')+'</p><p>J’ai retrouvé la version complète, enregistrée le 21 décembre. Ton brouillon actuel reste sauvegardé.</p><div class="actions"><button class="primary">Récupérer la version complète</button><button>'+(publishing?'Annuler':'Plus tard')+'</button></div>')
 const [a,b]=d.querySelectorAll('button');a.onclick=()=>{d.close();restoreFull()};b.onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}

/* ---------- Formulaire de contact ---------- */
/* Le visiteur reste sur le site. Le message va directement a l'hebergement Infomaniak, sans service tiers.
   Tant que l'envoi n'est pas installe, le formulaire n'est pas publie : l'adresse mail reste affichee. */
const MAILER='https://envoi.cottarts.fr/'
let mailReady=false
async function checkMailer(){
 try{const r=await fetch(MAILER,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(6000)}),d=await r.json();mailReady=r.ok&&d.service==='cottarts-contact'&&d.pret===true}catch{mailReady=false}
 return mailReady
}
const exportSite=window.exportHTML
window.exportHTML=function(target){
 /* L'ancien moteur rajoute FormSubmit quand il ne trouve pas de formulaire : on l'enleve toujours. */
 const raw=exportSite(target)
 const out=(raw.includes('cv-work')?raw.replace('</head>','<style>'+jobCSS+'</style></head>'):raw).replace(/<form\b[^>]*formsubmit[\s\S]*?<\/form>/gi,'')
 return mailReady?out:out.replace(/<form\b[^>]*class="ct-message"[\s\S]*?<\/form>/,'')
}
function addContactForm(){
 const zone=editor.getWrapper().find('#contact')[0];if(!zone)return
 const old=zone.find('form')[0];if(old){if(/^mailto:/.test(old.getAttributes().action||''))old.remove();else{if(old.getAttributes().action!==MAILER)old.addAttributes({action:MAILER});return}}
 const mail=zone.find('a[href^="mailto:"]')[0];if(!mail||zone.getAttributes()['data-form'])return
 zone.addAttributes({'data-form':'1'})
 const lab=(fr,en,field)=>({tagName:'label',components:[T('span',fr,en),field]})
 zone.append({tagName:'form',classes:['ct-message'],attributes:{action:MAILER,method:'post'},components:[
  lab('Ton e-mail','Your email',{tagName:'input',attributes:{type:'email',name:'email',autocomplete:'email',required:'',maxlength:'254'}}),
  lab('Objet','Subject',{tagName:'input',attributes:{type:'text',name:'_subject',required:'',maxlength:'150'}}),
  lab('Message','Message',{tagName:'textarea',attributes:{name:'message',rows:'6',required:'',maxlength:'6000'}}),
  {tagName:'input',attributes:{type:'text',name:'_honey',hidden:'',tabindex:'-1',autocomplete:'off'}},
  {tagName:'div',classes:['send-line'],components:[
   {tagName:'button',type:'text',classes:['pill'],attributes:{type:'submit','data-en-0':'Send ↗'},components:[{type:'textnode',content:'Envoyer ↗'}]},
   T('small','Je te réponds par e-mail.','I’ll reply by email.')]},
  {tagName:'div',attributes:{role:'status','aria-live':'polite'}}
 ]},{at:mail.index()+1})
 allComponents().forEach(enable);queueSave()
}
/* Sans la mise a jour du serveur local, publier effacerait les reglages Google du site. */
const baseAPI=window.localAPI
window.localAPI=async function(action,data){
 const result=await baseAPI(action,data)
 if(action==='plan'&&!(result.seo>=2))throw Error('Version du serveur trop ancienne.')
 return result
}
$('publish-target').value=portfolioMode?'index.html':$('publish-target').value

/* ---------- Mise en route ---------- */
$('undo').onclick=undo;$('redo').onclick=redo
const baseRefresh=window.refreshCanvasLanguage
window.refreshCanvasLanguage=function(){baseRefresh();langs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang()))}
devices.addEventListener('click',()=>{stopWriting(true);const d=editor.getDevice();devTip.hidden=d==='Desktop';devTip.textContent='Version '+(d==='Mobile'?'mobile':'tablette')+' : les tailles changées ici ne touchent pas le PC.';setTimeout(drawBar,150)})
const publish=$('publish').onclick;$('publish').onclick=async()=>{stopWriting(true);if(outdated())return offerFull(true);if(!await checkMailer())toast('Le formulaire de contact sera masqué : l’envoi Infomaniak n’est pas encore prêt.');publish()}
const preview=$('preview-toggle').onclick;$('preview-toggle').onclick=()=>{stopWriting(true);preview()}
let redraw
const later=()=>{clearTimeout(redraw);redraw=setTimeout(()=>{if(!writing)drawBar()},40)}
editor.on('component:selected',c=>{
 if(writing&&writing.c!==c)stopWriting(true)
 const e=c?.getEl?.();if(!e)return later()
 if(e.ownerSVGElement){let p=c;while(p&&p.getEl().tagName!=='svg')p=p.parent();if(p)setTimeout(()=>editor.select(p));return}
 if(!kind(c)){setTimeout(()=>{if(sel()===c)editor.select(null)});return}
 const id=e.closest('main[data-page]')?.dataset.page
 if(id&&id!==current){showPage(id,true);setTimeout(()=>e.scrollIntoView({block:'center'}),60)}
 plus.hidden=true;drawBar()
})
editor.on('component:deselected',()=>{stopWriting(true);later()})
editor.on('component:styleUpdate component:remove component:resize',later)
/* Le cadre est recree au chargement du brouillon : on remet la page a la largeur de l'ecran choisi. */
function fit(){
 const box=editor.Canvas.getFrameEl()?.parentElement,a=editor.Canvas.getElement();if(!box||!a?.clientWidth)return
 const w=editor.getDevice()==='Desktop'?Math.max(1280,a.clientWidth):parseInt(editor.Devices.getSelected().get('width')),z=Math.min(1,a.clientWidth/w)
 box.style.width=w+'px';box.style.height=z<1?Math.round(a.clientHeight/z)+'px':'';editor.Canvas.setZoom(z*100);editor.Canvas.setCoords(-a.clientWidth*(1-z)/2,-a.clientHeight*(1-z)/2)
}
const fitSoon=()=>{requestAnimationFrame(fit);setTimeout(fit,250)}
new ResizeObserver(fitSoon).observe(area)
editor.on('device:select',fitSoon)
editor.on('canvas:frame:load',()=>{bindCanvas();applyPage();fitSoon()})
/* Le meme brouillon ouvert et modifie dans une autre fenetre : on arrete d'enregistrer ici. */
window.addEventListener('storage',e=>{
 if(e.key!==KEY||!e.newValue||e.newValue===lastSaved||!ready)return
 clearTimeout(saveTimer);ready=false
 const d=make('dialog','','<h2>Ce brouillon a changé dans une autre fenêtre</h2><p>Recharge cette page pour continuer avec la dernière version.</p><button class="primary">Recharger</button>');d.oncancel=x=>x.preventDefault();d.querySelector('button').onclick=()=>location.reload();document.body.append(d);d.showModal()
})
checkMailer()
setInterval(()=>{try{studioBrancher(editor.Canvas.getDocument())}catch{}},500)
/* En ligne, chaque enregistrement passe par GitHub : on garde tout de suite dans le navigateur, puis on envoie au plus une fois toutes les 30 secondes. */
let enCours=null,dernierEnvoi=0,envoiPlus,aEnvoyer=null,refus=false
window.save=function(){
 if(!ready||!editor)return
 const raw=JSON.stringify({project:editor.getProjectData(),sourceHead,sourceCSS,sourceScripts,bodyAttrs})
 if(raw===lastSaved)return
 lastSaved=raw;aEnvoyer=raw
 try{localStorage.setItem(KEY,raw);localStorage.setItem(KEY+'-attente','1');localStorage.setItem(KEY+'-rev',window.studioRev||'0')}catch{}
 $('status').textContent='Enregistrement…';clearTimeout(envoiPlus);envoiPlus=setTimeout(enregistrer,Math.max(0,dernierEnvoi+30000-Date.now()))
}
function enregistrer(){
 clearTimeout(envoiPlus)
 if(enCours)return enCours.then(()=>aEnvoyer&&!refus?enregistrer():undefined)
 if(!aEnvoyer||refus)return Promise.resolve()
 const raw=aEnvoyer;aEnvoyer=null;dernierEnvoi=Date.now()
 enCours=localAPI('draft',{key:draftKey,data:JSON.parse(raw)}).then(()=>{
  try{localStorage.setItem(KEY+'-rev',window.studioRev);if(!aEnvoyer)localStorage.removeItem(KEY+'-attente')}catch{}
  if(!aEnvoyer)$('status').textContent='Enregistré en ligne'
 }).catch(e=>{aEnvoyer??=raw;$('status').textContent='Pas encore envoyé';if(!refus){toast('Pas encore enregistré en ligne : '+e.message);envoiPlus=setTimeout(enregistrer,30000)}}).finally(()=>enCours=null)
 return enCours
}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){save();enregistrer()}})
addEventListener('beforeunload',e=>{if(aEnvoyer&&!refus){enregistrer();e.preventDefault()}})
window.studioCle=studioCle
function studioCle(){
 const d=make('dialog','','<h2>Clé de publication</h2><p>À faire quand ta clé GitHub a expiré. Crée-en une nouvelle, puis colle-la ici avec ton mot de passe.</p><p><a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noopener noreferrer">Ouvrir mes clés GitHub</a></p><form method="dialog"><div class="field"><label>Nouvelle clé<input name="k" type="password" autocomplete="off" required></label></div><div class="field"><label>Identifiant<input name="i" autocomplete="username" required></label></div><div class="field"><label>Mot de passe<input name="p" type="password" autocomplete="current-password" required></label></div><p role="alert"></p><div class="actions"><button class="primary">Remplacer</button><button type="button">Annuler</button></div></form>')
 const f=d.querySelector('form'),[ok,non]=f.querySelectorAll('button');non.onclick=()=>d.close();d.onclose=()=>d.remove()
 f.onsubmit=async e=>{e.preventDefault();ok.disabled=true;const el=f.elements;try{await StudioAcces.changerCoffre(el.i.value,el.p.value,el.k.value.trim());await StudioAcces.entrer(el.i.value,el.p.value);d.close();aEnvoyer=null;location.reload()}catch(x){f.querySelector('[role=alert]').textContent=x.message;ok.disabled=false}}
 document.body.append(d);d.showModal()
}
function arreter(titre,texte,bouton,fn){
 if(document.getElementById('fc-arret'))return
 const d=make('dialog','','<h2>'+titre+'</h2><p>'+texte+'</p><button class="primary">'+bouton+'</button>');d.id='fc-arret';d.oncancel=e=>e.preventDefault();d.querySelector('button').onclick=()=>fn(d);document.body.append(d);d.showModal()
}
window.studioDeconnecte=()=>arreter('Reconnecte-toi','Ta session est terminée. Tes changements sont gardés dans ce navigateur.','Me reconnecter',()=>location.reload())
window.studioConflit=()=>{clearTimeout(saveTimer);ready=false;refus=true;aEnvoyer=null;try{localStorage.setItem(KEY+'-secours',localStorage.getItem(KEY));localStorage.removeItem(KEY+'-attente')}catch{};arreter('Ce brouillon a changé sur un autre appareil','Recharge cette page pour continuer avec la dernière version. Celle de cet appareil reste gardée dans ce navigateur.','Recharger',()=>location.reload())}
const wait=setInterval(()=>{
 if(!ready||!pageFor('home'))return
 clearInterval(wait);bindCanvas();fitSoon();addContactForm();showPage('home');refreshCanvasLanguage();renderToolLists(canvasDoc());loadItems().catch(()=>{});document.title='Cottarts Studio'
 let seen=false;try{seen=localStorage.getItem('cottarts-facile-vu')}catch{}
 if(!seen){const t=make('div','fc-tip','<span>Clique sur un élément pour le modifier. Double-clique sur un texte pour écrire.</span>'),b=make('button','','Compris');b.onclick=()=>{t.remove();try{localStorage.setItem('cottarts-facile-vu','1')}catch{}};t.append(b);over.append(t)}
},60)
window.__facile={showPage,place,compOf,kind,insert,get current(){return current}}
})()
