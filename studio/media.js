const library = document.getElementById('library')
const results = document.getElementById('library-results')
const searchMedia = document.getElementById('library-search')
let catalogue = []
function useMedia(item) {
 const selected = editor.getSelected()
 const tag = selected?.get('tagName')
 if (item.kind==='pdf' || tag==='a' && item.kind==='video') {
   if(tag==='a')selected.addAttributes({href:item.url})
   else editor.select(editor.addComponents({type:'link',attributes:{href:item.url},components:'Voir le CV'})[0])
 } else {
   const image=item.kind==='image'
   if(tag===(image?'img':'video'))setMedia(selected,item.url)
   else {
     const attrs=image?{src:item.url,alt:''}:{src:item.url,playsinline:'',controls:'',preload:'metadata'}
     const parent=selected?.parent()||editor.getWrapper()
     const [added]=parent.append({tagName:image?'img':'video',type:image?'image':'cottarts-native-video',attributes:attrs,style:{width:'100%',height:'auto'}},selected?{at:selected.index()+1}:{})
     editor.select(added)
     added.getEl()?.scrollIntoView({block:'center'})
   }
 }
 library.close()
 updateInspector()
 queueSave()
}
function previewURL(item){
 return item.version ? item.url+'?v='+item.version : item.url
}
function drawMedia(){
 const previous=new Map([...results.children].map(card=>[card.dataset.key,card]))
 if(!previous.size)results.replaceChildren()
 let last=null
 const query=searchMedia.value.trim().toLowerCase()
 for(const item of catalogue.filter(i=>i.name.toLowerCase().includes(query))){
   const poster=item.kind==='video'&&catalogue.find(i=>i.name===item.name.replace(/\.[^.]+$/,'.jpg'))
   const key=previewURL(item)+(poster?previewURL(poster):'')
   if(previous.has(key)){
     last=previous.get(key)
     previous.delete(key)
     continue
   }
   const card=document.createElement('div')
   card.dataset.key=key
   const title=document.createElement('strong')
   title.textContent=item.name
   if(item.kind!=='pdf'){
     const view=document.createElement(item.kind==='video'?'video':'img')
     if(item.kind==='video'){view.controls=true;view.preload=poster?'none':'metadata';if(poster)view.poster=previewURL(poster)}
     else view.loading='lazy'
     view.src=previewURL(item)
     card.append(view)
   }
   const apply=document.createElement('button'),copy=document.createElement('button')
   const tag=editor.getSelected()?.get('tagName')
   apply.textContent=tag==='a'&&item.kind!=='image'?'Lier':(tag==='img'&&item.kind==='image'||tag==='video'&&item.kind==='video')?'Remplacer':'Insérer'
   apply.onclick=()=>useMedia(item)
   copy.textContent='Copier le chemin'
   copy.onclick=async()=>{try{await navigator.clipboard.writeText(item.url);copy.textContent='Copié'}catch{prompt('Chemin du média',item.url)}}
   card.append(title,apply,copy)
   const next=last?last.nextElementSibling:results.firstElementChild
   results.insertBefore(card,next||null)
   last=card
 }
 previous.forEach(card=>card.remove())
 if(!results.children.length)results.textContent='Aucun média trouvé.'
}
const localStudio=true
let timer, session=0
async function refreshMedia(id){
 if(!library.open||id!==session)return
 try{
  const response=await fetch(localStudio?'/studio/catalogue-live.json':'/assets/catalogue.json',{cache:'no-store'})
  if(!response.ok)throw Error()
  const items=await response.json()
  if(!library.open||id!==session)return
  if(!results.children.length||JSON.stringify(items)!==JSON.stringify(catalogue)){
   catalogue=items
   loadPosters().then(prepareCanvas)
   drawMedia()
  }
 }catch{
  if(id===session&&!results.children.length)results.textContent='Catalogue momentanément indisponible.'
 }finally{
  if(localStudio&&library.open&&id===session)timer=setTimeout(()=>refreshMedia(id),800)
 }
}
library.onclose=()=>{session++;clearTimeout(timer);results.replaceChildren()}
searchMedia.oninput=drawMedia
document.getElementById('open-library').onclick=()=>{
 library.showModal()
 searchMedia.focus()
 results.textContent='Chargement…'
 refreshMedia(++session)
}
