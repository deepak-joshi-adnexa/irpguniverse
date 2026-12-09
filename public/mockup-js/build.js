
const S=['Vigor','Mind','Endurance','Strength','Dexterity','Intelligence'],L=[[20,14,10,12,10,30],[45,22,16,16,12,60],[60,30,25,20,14,80]];
const st=document.getElementById('st');st.innerHTML=S.map(n=>`<span>${n}</span><div class="bar"><b style="width:0"></b></div><span class="v">0</span>`).join('');
function show(l){const bars=st.querySelectorAll('b'),vs=st.querySelectorAll('.v');L[l].forEach((v,i)=>{bars[i].style.width=(v/99*100)+'%';vs[i].textContent=v})}
setTimeout(()=>show(0),100);
document.querySelectorAll('.lv button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lv button').forEach(x=>x.classList.toggle('on',x===b));show(+b.dataset.l)});
document.getElementById('copy').onclick=()=>{const l=[...document.querySelectorAll('.lv button')].findIndex(b=>b.classList.contains('on'));const txt='Moonlight Sorcerer (Elden Ring)\n'+S.map((n,i)=>n+': '+L[l][i]).join('\n')+'\nDark Moon Greatsword, Lusat\'s Staff, Rock Sling, Comet Azur, Carian Slicer';navigator.clipboard&&navigator.clipboard.writeText(txt).catch(()=>{});const t=document.getElementById('toast');t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1600)};
