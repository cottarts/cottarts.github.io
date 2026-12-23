/* Fait marcher l'editeur sans serveur : repond a la place du Studio du PC. */
if(top!==self)document.documentElement.remove()
else if(!StudioAcces.session())location.replace('./')
;(()=>{
const s=StudioAcces.session();if(!s||top!==self)return
const A=StudioAcces,appel=(m,c,b,t)=>A.appel(s.jeton,m,c,b,t),stop=m=>{throw new A.Souci(m)}
const TYPES={jpg:'image',jpeg:'image',png:'image',avif:'image',webp:'image',gif:'image',mp4:'video',webm:'video',m4v:'video',pdf:'pdf'},MIME={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',avif:'image/avif',webp:'image/webp',gif:'image/gif',mp4:'video/mp4',webm:'video/webm',m4v:'video/mp4'}
const PAGES=['index.html','portfolio/index.html','preview/index.html'],ICONES=['favicon.ico','favicon.svg','favicon-96.png','favicon-192.png','apple-touch-icon.png']
const ext=n=>n.split('.').pop().toLowerCase(),url=n=>'/'+n.split('/').map(encodeURIComponent).join('/')

/* ---------- Etat du site public ---------- */
let site=null,lu=0,connus=null
async function etat(age=0){
 if(site&&Date.now()-lu<age)return site
 const commit=(await appel('GET','/git/ref/heads/main')).object.sha
 if(site?.commit!==commit){
  const arbre=(await appel('GET','/git/commits/'+commit)).tree.sha,t=await appel('GET','/git/trees/'+arbre+'?recursive=1')
  if(t.truncated)stop('Le site contient trop de fichiers pour être lu.')
  site={commit,arbre,fichiers:new Map(t.tree.filter(e=>e.type==='blob').map(e=>[e.path,e.sha]))};connus=null
 }
 lu=Date.now();return site
}
const contenu=async(e,n)=>e.fichiers.has(n)?new TextDecoder().decode(await appel('GET','/git/blobs/'+e.fichiers.get(n),null,'brut')):''
async function lireConnus(e){if(!connus){try{connus=JSON.parse(await contenu(e,'studio/medias.json')||'{}')}catch{connus={}}}return connus}

/* ---------- Medias importes ici, gardes dans ce navigateur jusqu'a la publication ---------- */
const boite=()=>caches.open('studio-medias'),config=()=>caches.open('studio-config')
const locaux=async()=>{const r=await (await config()).match('/studio/locaux');return r?r.json():{}}
const noter=async(nom,v)=>(await config()).put('/studio/'+nom,new Response(JSON.stringify(v),{headers:{'Content-Type':'application/json'}}))
async function catalogue(){
 const e=await etat(120000),k=await lireConnus(e),mien=await locaux(),noms={},la=t=>t&&Object.keys(t).length&&Object.values(t).every(u=>e.fichiers.has(decodeURI(u).slice(1)))
 for(const [f,sha] of e.fichiers)if(f.startsWith('assets/')&&!f.includes('/web-sizes/')&&TYPES[ext(f)])noms[f.slice(7)]=sha
 const remplace={};for(const [n,i] of Object.entries(k))if(la(i.sizes)&&!noms[n]){noms[n]='copie';remplace['/assets/'+n]=i.sizes[Math.max(...Object.keys(i.sizes))]}
 let menage=false
 for(const [n,i] of Object.entries(mien)){
  if(e.fichiers.has('assets/'+n)&&Date.now()-i.le>864e5||la(i.sizes)&&Date.now()-i.le>864e5){for(const u of ['/assets/'+n,...Object.values(i.sizes||{})])await (await boite()).delete(u);delete mien[n];menage=true}
  else noms[n]='ici-'+i.le
 }
 if(menage)await noter('locaux',mien)
 await montrer(remplace,mien)
 return Object.keys(noms).sort().map(n=>{const i=mien[n]||k[n]||{},x={name:n,kind:TYPES[ext(n)],url:url('assets/'+n),version:noms[n]};if(i.dimensions)x.dimensions=i.dimensions;if(mien[n]?Object.keys(i.sizes||{}).length:la(i.sizes))x.sizes=i.sizes;return x})
}
/* L'editeur garde les vraies adresses. Seul l'affichage pointe vers le fichier garde ici, ou vers la copie web d'un original jamais publie. */
const vues=new Map(),docs=new Set()
async function montrer(remplace,mien){
 const b=await boite()
 for(const [n,i] of Object.entries(mien))for(const u of ['/assets/'+n,...Object.values(i.sizes||{})])if(!vues.get(u)?.startsWith('blob:')){const r=await b.match(u);if(r)vues.set(u,URL.createObjectURL(await r.blob()))}
 for(const [u,v] of Object.entries(remplace||{}))if(!vues.has(u))vues.set(u,v)
 for(const d of docs)poser(d)
}
function ajuster(e){
 for(const a of ['src','poster']){const v=e.getAttribute(a);if(!v?.startsWith('/assets/'))continue
  const [,chemin,suite]=/^([^?#]*)[^#]*(#.*)?$/.exec(v),r=vues.get(chemin)||vues.get(decodeURI(chemin));if(r&&r!==v)e.setAttribute(a,r+(suite||''))}
}
const poser=n=>{if(n.nodeType!==1&&n.nodeType!==9)return;if(n.matches?.('img,video,source'))ajuster(n);n.querySelectorAll('img,video,source').forEach(ajuster)}
window.studioBrancher=d=>{
 if(!d||docs.has(d))return
 docs.add(d);poser(d)
 new MutationObserver(l=>{for(const m of l)if(m.type==='attributes')ajuster(m.target);else m.addedNodes.forEach(poser)}).observe(d,{subtree:true,childList:true,attributes:true,attributeFilter:['src','poster']})
}
studioBrancher(document)
async function copies(blob,nom,b){
 let im;try{im=await createImageBitmap(blob)}catch{return{}}
 const r={dimensions:[im.width,im.height],sizes:{}}
 if(blob.size<120000||!['jpg','jpeg','png','webp'].includes(ext(nom))||im.width*im.height>80e6)return r
 const base='/assets/'+nom.split('/').slice(0,-1).join('/')+'/web-sizes/'+[...crypto.getRandomValues(new Uint8Array(10))].map(x=>x.toString(16).padStart(2,'0')).join('')+'/'
 for(const w of new Set([720,1440,2560].map(l=>Math.min(l,im.width)))){
  const c=document.createElement('canvas');c.width=w;c.height=Math.max(1,Math.round(w*im.height/im.width));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height)
  const o=await new Promise(f=>c.toBlob(f,'image/webp',.86))
  if(o?.type==='image/webp'&&o.size<blob.size*.92){await b.put(base+w+'.webp',new Response(o,{headers:{'Content-Type':'image/webp'}}));r.sizes[w]=base+w+'.webp'}
 }
 return r
}
let file=Promise.resolve()
const importer=(q,corps)=>file=file.catch(()=>{}).then(async()=>{
 const dossier=q.get('dir')||'images',brut=q.get('name')||'',x=ext(brut)
 if(!['image','video'].includes(TYPES[x]))stop('Format non pris en charge.')
 if(!/^(?:images|videos|(?:projects|lab)\/[A-Za-z0-9][A-Za-z0-9_-]*)$/.test(dossier))stop('Dossier non autorisé.')
 if(corps.size>50*1048576)stop('Depuis internet, un fichier peut faire 50 Mo maximum. Exporte une version plus légère.')
 const base=brut.replace(/\.[^.]+$/,'').normalize('NFD').replace(/[^A-Za-z0-9_-]+/g,(m)=>/^\p{Mn}+$/u.test(m)?'':'-').replace(/^[-_]+|[-_]+$/g,'').slice(0,80)||'media'
 const e=await etat(120000),mien=await locaux(),b=await boite();let nom,i=1;do nom=dossier+'/'+base+(i>1?'-'+i:'')+'.'+x;while((e.fichiers.has('assets/'+nom)||mien[nom])&&i++)
 try{
  await b.put('/assets/'+nom,new Response(corps,{headers:{'Content-Type':MIME[x],'Accept-Ranges':'bytes'}}))
  mien[nom]={le:Date.now(),...(TYPES[x]==='image'?await copies(corps,nom,b):{})};await noter('locaux',mien)
  await montrer(null,mien)
 }catch{stop('Ce navigateur n’a plus assez de place pour garder ce fichier.')}
 navigator.storage?.persist?.()
 return{name:nom.split('/').pop(),kind:TYPES[x],url:'/assets/'+nom}
})

/* ---------- Publication ---------- */
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')
const empreinte=async o=>{const t=new TextEncoder().encode('blob '+o.length+'\0'),u=new Uint8Array(t.length+o.length);u.set(t);u.set(o,t.length);return hex(await crypto.subtle.digest('SHA-1',u))}
function chemins(source,cible='index.html'){
 const m=/<meta name="cottarts-paths" content="([^"]+)">/.exec(source);if(!m)return[]
 const p='/'+cible.slice(0,-'index.html'.length),l=m[1].split(',')
 for(const c of l)if(!c.startsWith(p)||!/^(?:(?:lab|projets|showreels)(?:\/[a-z0-9-]+)?|contact|a-propos)$/.test(c.slice(p.length)))stop('Adresse non autorisée : '+c)
 return[...new Set(l)]
}
async function publier({target:cible,source},base){
 if(!PAGES.includes(cible)||!source.includes('<body'))stop('Destination ou page non valide.')
 if(/localhost|127\.0\.0\.1|file:\/\/\/|\/studio\/|\/home\/cottarts\/|github_pat_/i.test(source))stop('La page contient un lien vers Studio ou une donnée privée.')
 const e=await etat();if(base&&base!==e.commit)stop('GitHub a changé. Ferme et rouvre la fenêtre de publication.')
 const la=e.fichiers,b=await boite(),mien=await locaux(),medias=new Map(),textes={}
 for(const [,u] of source.matchAll(/["'(\s](\/assets\/[^"'()?#\s]+)/g)){
  const d=document.createElement('textarea');d.innerHTML=u;const n=decodeURIComponent(d.value).slice(1);if(medias.has(n))continue
  const r=await b.match('/'+n);if(n.includes('..')||!TYPES[ext(n)]||!r&&!la.has(n))stop('Image ou vidéo introuvable : '+n.split('/').pop()+'. Elle a peut-être été importée depuis un autre appareil sans être publiée.')
  medias.set(n,la.has(n)?null:r)
 }
 for(const i of ICONES)if(!la.has(i))stop('Icône du site manquante. Publie une fois depuis ton PC.')
 const routes=[...new Set([cible,...chemins(source,cible).map(c=>c.slice(1)+'/index.html')])]
 Object.assign(textes,StudioSeo.appliquer(cible,source,routes,cible==='index.html'?await contenu(e,'seo.js'):'',n=>medias.has(n)||la.has(n),await contenu(e,cible)))
 const k={...await lireConnus(e)};let neuf=false
 for(const [n,i] of Object.entries(mien))if(medias.has('assets/'+n)||Object.values(i.sizes||{}).some(u=>medias.has(u.slice(1)))){
  const {le,...x}=i;for(const u of Object.values(i.sizes||{}))if(!medias.has(u.slice(1))&&!la.has(u.slice(1)))medias.set(u.slice(1),await b.match(u))
  k[n]=x;neuf=true
 }
 if(neuf)textes['studio/medias.json']=JSON.stringify(k)
 const change=[]
 for(const [n,t] of Object.entries(textes)){const o=new TextEncoder().encode(t);if(la.get(n)!==await empreinte(o))change.push([n,o])}
 for(const [n,r] of medias)if(r)change.push([n,r])
 change.sort((x,y)=>x[0]<y[0]?-1:1)
 const r={base:e.commit,changed:change.map(c=>c[0]),media:medias.size,seo:3}
 if(!base||!change.length)return r
 const faits=new Map(),tree=[]
 for(const [n,c] of change){
  const o=c instanceof Response?new Uint8Array(await c.arrayBuffer()):c,h=await empreinte(o)
  if(!faits.has(h))faits.set(h,(await appel('POST','/git/blobs',{content:A.b64(o),encoding:'base64'})).sha)
  tree.push({path:n,mode:'100644',type:'blob',sha:faits.get(h)})
 }
 const arbre=(await appel('POST','/git/trees',{base_tree:e.arbre,tree})).sha,commit=(await appel('POST','/git/commits',{message:'Publish '+cible+' from online Studio',tree:arbre,parents:[e.commit]})).sha
 try{await appel('PATCH','/git/refs/heads/main',{sha:commit,force:false})}catch(x){if(x.code==='conflit')stop('GitHub a changé. Ferme et rouvre la fenêtre de publication.');throw x}
 lu=0;return{...r,commit}
}

/* ---------- Reponses a l'editeur ---------- */
const vrai=window.fetch.bind(window),reponse=(v,code=200,h={})=>new Response(typeof v==='string'?v:JSON.stringify(v),{status:code,headers:{'Content-Type':'application/json',...h}})
window.fetch=async(cible,o={})=>{
 const u=new URL(cible instanceof Request?cible.url:cible,location.href)
 if(u.origin!==location.origin||!u.pathname.startsWith('/studio/'))return vrai(cible,o)
 const quoi=u.pathname.slice(8)
 try{
  if(quoi==='catalogue-live.json')return reponse(await catalogue())
  if(quoi==='upload')return reponse(await importer(u.searchParams,o.body instanceof Blob?o.body:new Blob([o.body])))
  if(o.method!=='POST')return vrai(cible,o)
  const d=JSON.parse(o.body)
  if(quoi==='draft'){
   if(d.key!=='portfolio')return reponse('null')
   if(!d.data){const b=await A.lireBrouillon(s);return reponse(b.texte??'null',200,{'X-Rev':b.sha||'0'})}
   const sha=await A.ecrireBrouillon(s,JSON.stringify(d.data),window.studioRev==='0'?'':window.studioRev);return reponse(true,200,{'X-Rev':sha})
  }
  if(quoi==='preview')return reponse({paths:chemins(d.source)})
  if(quoi==='plan')return reponse(await publier(d))
  if(quoi==='publish'){if(!d.base)stop('Aperçu de publication requis.');return reponse(await publier(d,d.base))}
  return reponse({error:'Inconnu.'},404)
 }catch(e){if(!(e instanceof A.Souci))console.error(e);return reponse({error:e instanceof A.Souci?e.message:'Erreur inattendue. Réessaie.'},quoi==='draft'&&e.code==='conflit'?409:400)}
}
/* L'apercu s'ecrit dans un nouvel onglet, avec les vraies adresses du site. */
window.studioApercu=(onglet,source,chemin)=>{for(const [u,v] of vues)if(v.startsWith('blob:'))source=source.replaceAll(u,v);const d=onglet.document;d.open();try{onglet.history.replaceState(null,'',chemin)}catch{}d.write(source);d.close()}
/* Sans le brouillon, on n'ouvre rien : un modele vide pourrait etre publie par erreur. */
window.studioBloque=message=>{
 const d=document.createElement('dialog');d.innerHTML='<h2>Ton brouillon n’a pas pu s’ouvrir</h2><p></p><p>Rien n’est perdu, il est toujours en ligne.</p><div class="actions"><button class="primary">Réessayer</button><button>Remplacer la clé GitHub</button><button>Me déconnecter</button></div>'
 d.querySelector('p').textContent=message;const [a,b,c]=d.querySelectorAll('button');a.onclick=()=>location.reload();b.onclick=()=>studioCle();c.onclick=()=>studioSortir();d.oncancel=e=>e.preventDefault()
 document.body.append(d);d.showModal();return new Promise(()=>{})
}
window.studioSortir=()=>{A.sortir();location.replace('./')}
})()
