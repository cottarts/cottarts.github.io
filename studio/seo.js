/* Meme regles que _tools/seo.py : garde le referencement a chaque publication. */
const StudioSeo=(()=>{
const SITE='https://cottarts.fr',CROCHET='  displayed=id\n',SUIVI='  window.cottartsSeo?.(id)\n',INDEX='index, follow, max-image-preview:large'
const LIENS='<link rel="icon" href="/favicon.ico" sizes="48x48">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96">\n<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'
const stop=m=>{throw new StudioAcces.Souci(m)}
const json=v=>JSON.stringify(v).replaceAll('</','<\\/')
function objet(s,debut){
 for(let i=debut,p=0,txt=false;i<s.length;i++){const c=s[i];if(txt){if(c==='\\')i++;else if(c==='"')txt=false}else if(c==='"')txt=true;else if(c==='{')p++;else if(c==='}'&&--p===0)return[JSON.parse(s.slice(debut,i+1)),i+1]}
 stop('Référencement : données illisibles.')
}
function images(source){let page='';const l=[];for(const m of source.matchAll(/<main [^>]*data-page="([^"]*)"|<img [^>]*>/g)){if(m[1]!==undefined)page=m[1];else{const s=m[0].match(/ src="([^"]*)"/);if(s)l.push([m[0],m.index,page+'|'+s[1]])}}return l}
function garder(source,enligne){
 const connu=new Map();for(const [t,,k] of images(enligne)){const a=t.match(/ alt="([^"]+)"/);if(a&&!connu.has(k))connu.set(k,a[1])}
 let r='',fin=0
 for(const [t,pos,k] of images(source))if(connu.has(k)&&/ alt="(?:Image fixe|Nouvelle image)?"/.test(t)){r+=source.slice(fin,pos)+t.replace(/ alt="(?:Image fixe|Nouvelle image)?"/,()=>' alt="'+connu.get(k)+'"');fin=pos+t.length}
 return r+source.slice(fin)
}
function lire(doc,id){
 const r={titre:'',texte:'',image:''},main=[...doc.querySelectorAll('main[data-page]')].find(m=>m.dataset.page===id)
 for(const e of main?.querySelectorAll('h2,p,figcaption,img,video')||[]){
  const v=e.textContent.replace(/\s+/g,' ').trim(),t=e.tagName
  if(t==='IMG'||t==='VIDEO'){const s=e.getAttribute(t==='IMG'?'src':'data-preview-poster')||'';if(!r.image&&s.startsWith('/assets/')&&!/^\/assets\/(software|social)\//.test(s))r.image=s}
  else if(t==='H2')r.titre=r.titre||v
  else if(r.titre&&v.length>24)r.texte=r.texte||v
 }
 return r
}
const court=t=>t.length<=158?t:t.slice(0,157).replace(/ [^ ]*$/,'').replace(/[ ,;:.–—]+$/,'')+'…'
function avecImage(f,url){f.image=url;for(const n of f.schema['@graph'])if(n.primaryImageOfPage)n.primaryImageOfPage.url=url;return f}
function decrire(id,chemin,doc,fiches){
 const p=lire(doc,id),nom=p.titre||id.split('/').pop().replaceAll('-',' '),pret=p.texte&&!/^(describe your project here|décris ton projet ici|write your text here)/i.test(p.texte)
 const title=nom+' — Guillaume Cotton | Cottarts',description=pret?court(p.texte):nom+', a CG project by Guillaume Cotton.',url=SITE+chemin+'/',f=structuredClone(fiches['p/scar']||fiches.home)
 Object.assign(f.schema['@graph'].at(-1),{'@id':url+'#webpage',url,name:title,description})
 Object.assign(f,{title,description,url,imageAlt:nom+' — project preview',robots:!pret||nom.toLowerCase().startsWith('upcoming')?'noindex, follow':INDEX,auto:true})
 return avecImage(f,p.image?SITE+p.image:fiches.home.image)
}
function entete(f){
 const e=k=>f[k].replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),[t,d,i,u,a]=['title','description','image','url','imageAlt'].map(e)
 return `<title>${t}</title>\n<link rel="canonical" href="${u}">\n<meta name="description" content="${d}">\n<meta name="robots" content="${e('robots')}">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Cottarts">\n<meta property="og:title" content="${t}">\n<meta property="og:description" content="${d}">\n<meta property="og:url" content="${u}">\n<meta property="og:image" content="${i}">\n<meta property="og:image:alt" content="${a}">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${t}">\n<meta name="twitter:description" content="${d}">\n<meta name="twitter:image" content="${i}">\n<meta name="twitter:image:alt" content="${a}">\n<script type="application/ld+json" id="cottarts-structured-data">${json(f.schema)}</`+`script>\n<script src="/seo.js" defer></`+`script>\n`+LIENS
}
function appliquer(cible,source,routes,script,existe,enligne){
 source=garder(source,enligne)
 const m=/<title>[\s\S]*?<\/title>/.exec(source);if(!m)stop('Référencement : la page n’a pas de titre.')
 const deb=m.index,fin=deb+m[0].length
 if(cible!=='index.html')return Object.fromEntries(routes.map(r=>[r,source.slice(0,fin)+'\n<meta name="robots" content="noindex, follow">\n'+LIENS+source.slice(fin)]))
 let s=script.indexOf('entries=');const c=/^const sitePaths=/m.exec(source)
 if(s<0||!c||source.split(CROCHET).length!==2)stop('Référencement : format inattendu. Publication arrêtée pour ne pas effacer les réglages Google.')
 s+=8
 const [fiches,bout]=objet(script,s),[chemins]=objet(source,c.index+c[0].length),doc=new DOMParser().parseFromString(source,'text/html'),registre={}
 for(let [id,chemin] of Object.entries(chemins)){
  chemin=chemin.replace(/\/+$/,'');const v=fiches[id]
  if(v&&!v.auto&&v.url===SITE+chemin+'/'){if(!existe(decodeURIComponent(new URL(v.image).pathname).slice(1)))avecImage(v,decrire(id,chemin,doc,fiches).image);registre[id]=v}
  else registre[id]=decrire(id,chemin,doc,fiches)
 }
 source=source.replace(CROCHET,()=>CROCHET+SUIVI)
 const f={}
 for(const [id,chemin] of Object.entries(chemins)){const nom=(chemin.replace(/^\/+|\/+$/g,'')+'/index.html').replace(/^\//,'');if(!routes.includes(nom))stop('Référencement : page inattendue '+nom);f[nom]=source.slice(0,deb)+entete(registre[id])+source.slice(fin)}
 const reste=routes.filter(r=>!(r in f));if(reste.length)stop('Référencement : pages sans fiche '+reste.join(', '))
 f['seo.js']=script.slice(0,s)+json(registre)+script.slice(bout)
 f['sitemap.xml']='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.values(registre).filter(x=>!x.robots.startsWith('noindex')).map(x=>'  <url><loc>'+x.url.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</loc></url>\n').join('')+'</urlset>\n'
 return f
}
return{appliquer,LIENS,objet}
})()
