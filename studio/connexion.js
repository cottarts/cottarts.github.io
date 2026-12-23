if(top!==self)document.documentElement.remove()
else{
 const $=id=>document.getElementById(id),suite='./editeur.html?template=portfolio'
 if(StudioAcces.session())location.replace(suite)
 $('f').onsubmit=async e=>{
  e.preventDefault();$('b').disabled=true;$('b').textContent='Ouverture…';$('e').hidden=true
  try{await StudioAcces.entrer($('i').value,$('p').value);location.replace(suite)}
  catch(x){$('e').textContent=x instanceof StudioAcces.Souci?x.message:'Ce navigateur ne peut pas ouvrir Studio. Mets-le à jour ou essaie avec Chrome.';$('e').hidden=false;$('b').disabled=false;$('b').textContent='Entrer';$('p').select()}
 }
}
