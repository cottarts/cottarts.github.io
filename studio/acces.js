/* Acces en ligne a Studio : chiffrement dans le navigateur et echanges avec GitHub.
   Le mot de passe n'est jamais envoye ni enregistre. Il sert a ouvrir un coffre chiffre (AES-GCM). */
const StudioAcces=(()=>{
const API='https://api.github.com/repos/cottarts/cottarts.github.io',BRANCHE='studio-prive',TOURS=1200000
const enc=new TextEncoder(),dec=new TextDecoder()
class Souci extends Error{constructor(m,code){super(m);this.code=code}}
function b64(octets){const u=new Uint8Array(octets);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)}
const deb64=t=>Uint8Array.from(atob(t.replace(/\s/g,'')),c=>c.charCodeAt(0))
const hasard=n=>crypto.getRandomValues(new Uint8Array(n))

/* ---------- Chiffrement ---------- */
async function cleDe(id,mdp,sel,tours){
 const base=await crypto.subtle.importKey('raw',enc.encode(mdp.normalize('NFKC')),'PBKDF2',false,['deriveKey'])
 const identite=enc.encode('cottarts-studio|'+id.trim().toLowerCase().normalize('NFKC')+'|'),s=new Uint8Array(identite.length+sel.length);s.set(identite);s.set(sel,identite.length)
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:tours},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function fermer(cle,octets,role){const iv=hasard(12),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(role)},cle,octets)),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return r}
const ouvrir=(cle,o,role)=>crypto.subtle.decrypt({name:'AES-GCM',iv:o.subarray(0,12),additionalData:enc.encode(role)},cle,o.subarray(12))
const cleDonnees=brut=>crypto.subtle.importKey('raw',brut,'AES-GCM',false,['encrypt','decrypt'])
const flux=(octets,f)=>new Response(new Blob([octets]).stream().pipeThrough(f)).arrayBuffer()
async function creerCoffre(id,mdp,jeton,donnees){
 const sel=hasard(16),cle=await cleDe(id,mdp,sel,TOURS)
 return JSON.stringify({v:1,tours:TOURS,sel:b64(sel),coffre:b64(await fermer(cle,enc.encode(JSON.stringify({jeton,donnees})),'coffre'))})
}
async function ouvrirCoffre(texte,id,mdp){
 const c=JSON.parse(texte);if(c.v!==1||!(c.tours>=600000&&c.tours<=1e7))throw new Souci('Coffre illisible.')
 const cle=await cleDe(id,mdp,deb64(c.sel),c.tours)
 try{return JSON.parse(dec.decode(await ouvrir(cle,deb64(c.coffre),'coffre')))}catch{throw new Souci('Identifiant ou mot de passe incorrect.','refus')}
}
const chiffrer=async(donnees,texte)=>fermer(await cleDonnees(deb64(donnees)),new Uint8Array(await flux(enc.encode(texte),new CompressionStream('gzip'))),'brouillon')
async function dechiffrer(donnees,octets){return dec.decode(await flux(await ouvrir(await cleDonnees(deb64(donnees)),octets,'brouillon'),new DecompressionStream('gzip')))}
/* Mot de passe solide et lisible : 80 bits de hasard. */
function proposer(){const c='bcdfghjkmnprstvz',v='aeiou',a=[];let s=''
 const au=n=>{let x;do x=hasard(1)[0];while(x>=256-256%n);return x%n}
 for(let g=0;g<6;g++){let m='';for(let i=0;i<2;i++)m+=c[au(16)]+v[au(5)];a.push(m+(2+au(8)))}return a.join('-')}
function faible(mdp){return mdp.length<16||new Set(mdp).size<8?'Il faut au moins 16 caractères variés. Le plus simple est de garder celui que je propose.':''}

/* ---------- GitHub ---------- */
async function appel(jeton,methode,chemin,corps,type='json'){
 let r
 try{r=await fetch(API+chemin,{method:methode,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',headers:{Accept:type==='json'?'application/vnd.github+json':'application/vnd.github.raw+json',...(jeton?{Authorization:'Bearer '+jeton}:{}),...(corps?{'Content-Type':'application/json'}:{})},body:corps?JSON.stringify(corps):undefined})}
 catch{throw new Souci('GitHub ne répond pas. Vérifie ta connexion internet.','reseau')}
 if(r.ok)return type==='json'?r.json():new Uint8Array(await r.arrayBuffer())
 if(r.status===401)throw new Souci('La clé GitHub n’est plus valable. Remplace-la dans Plus > Clé de publication.','cle')
 if(r.status===409||r.status===422)throw new Souci('Le contenu a changé entre-temps.','conflit')
 if(r.status===404)throw new Souci('Introuvable, ou la clé GitHub n’a pas la permission « Contents : Read and write ».','absent')
 if(r.status===403||r.status===429)throw new Souci('GitHub refuse pour le moment : trop de demandes, ou clé sans la bonne permission. Réessaie dans quelques minutes.','limite')
 throw new Souci('GitHub a refusé la demande ('+r.status+').')
}
async function verifierJeton(jeton){
 if(!/^github_pat_[A-Za-z0-9_]{20,300}$/.test(jeton))throw new Souci('Cette clé n’a pas la bonne forme. Elle commence par « github_pat_ ».')
 let d;try{d=await appel(jeton,'GET','')}catch(e){if(e.code==='cle')throw new Souci('GitHub ne reconnaît pas cette clé. Vérifie que tu l’as copiée en entier.');throw e};if(!d.permissions?.push)throw new Souci('Cette clé ne permet pas de modifier le site.')
}
const lire=(jeton,nom)=>appel(jeton,'GET','/contents/'+nom+'?ref='+BRANCHE)
async function ecrire(jeton,nom,octets,sha,message){return (await appel(jeton,'PUT','/contents/'+nom,{message,branch:BRANCHE,content:b64(octets),...(sha?{sha}:{})})).content.sha}
async function lireCoffre(jeton){try{return dec.decode(await appel(jeton,'GET','/contents/acces.json?ref='+BRANCHE,null,'brut'))}catch(e){if(e.code==='absent')return null;throw e}}
async function lireBrouillon(s){
 let f;try{f=await lire(s.jeton,'brouillon.bin')}catch(e){if(e.code==='absent')return{texte:null,sha:''};throw e}
 const o=f.content&&f.encoding==='base64'?deb64(f.content):await appel(s.jeton,'GET','/git/blobs/'+f.sha,null,'brut')
 return{texte:await dechiffrer(s.donnees,o),sha:f.sha}
}
const ecrireBrouillon=async(s,texte,sha)=>ecrire(s.jeton,'brouillon.bin',await chiffrer(s.donnees,texte),sha,'Brouillon')

/* Premiere installation, faite depuis le Studio du PC : cree la branche privee avec le coffre et le brouillon chiffres. */
async function installer(id,mdp,jeton,brouillon){
 await verifierJeton(jeton)
 const donnees=b64(hasard(32)),coffre=await creerCoffre(id,mdp,jeton,donnees),b=await chiffrer(donnees,brouillon)
 const depot=async o=>(await appel(jeton,'POST','/git/blobs',{content:b64(o),encoding:'base64'})).sha
 const tree=[['acces.json',enc.encode(coffre)],['brouillon.bin',b],['LISEZ-MOI.txt',enc.encode('Donnees chiffrees de Studio. Ne pas modifier.\n')]],e=[]
 for(const [path,o] of tree)e.push({path,mode:'100644',type:'blob',sha:await depot(o)})
 const arbre=(await appel(jeton,'POST','/git/trees',{tree:e})).sha
 let avant=null;try{avant=(await appel(jeton,'GET','/git/ref/heads/'+BRANCHE)).object.sha}catch(x){if(x.code!=='absent')throw x}
 const commit=(await appel(jeton,'POST','/git/commits',{message:'Acces en ligne',tree:arbre,parents:avant?[avant]:[]})).sha
 if(avant)await appel(jeton,'PATCH','/git/refs/heads/'+BRANCHE,{sha:commit,force:false});else await appel(jeton,'POST','/git/refs',{ref:'refs/heads/'+BRANCHE,sha:commit})
}
async function changerCoffre(id,mdp,jeton){
 const texte=await lireCoffre(jeton),contenu=await ouvrirCoffre(texte,id,mdp);await verifierJeton(jeton)
 const f=await lire(jeton,'acces.json');await ecrire(jeton,'acces.json',enc.encode(await creerCoffre(id,mdp,jeton,contenu.donnees)),f.sha,'Cle renouvelee')
}
/* ---------- Session : seulement dans cet onglet, effacee a sa fermeture ---------- */
const SESSION='cottarts-studio-session'
const session=()=>{try{return JSON.parse(sessionStorage.getItem(SESSION))}catch{return null}}
async function entrer(id,mdp){const t=await lireCoffre();if(!t)throw new Souci('L’accès en ligne n’est pas encore activé. Ouvre Studio sur ton PC, puis Plus > Accès depuis internet.');const c=await ouvrirCoffre(t,id,mdp);sessionStorage.setItem(SESSION,JSON.stringify(c))}
const sortir=()=>sessionStorage.removeItem(SESSION)
return{Souci,b64,deb64,appel,verifierJeton,lireCoffre,lireBrouillon,ecrireBrouillon,installer,changerCoffre,session,entrer,sortir,proposer,faible,creerCoffre,ouvrirCoffre}
})()
