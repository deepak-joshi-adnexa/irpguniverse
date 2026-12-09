
const E=[
 ['Age of Fracture','a1','The default ending.',['Beat the final boss','Choose to mend the Ring with no Mending Rune'],'Nothing blocks it.'],
 ['Age of the Stars','a2','Ranni\'s path.',['Finish Ranni\'s quest (Nokron, Ainsel, Lake of Rot)','Get the Dark Moon Ring and give it to her','Use her summon sign at the Elden Throne'],'Killing Ranni\'s helpers early can stall the quest.'],
 ['Lord of Frenzied Flame','a3','Embrace the Three Fingers.',['Get naked under Leyndell\'s Subterranean Shunning-Grounds','Reach the Three Fingers and accept the Frenzied Flame'],'Overrides every other ending unless undone.'],
 ['Age of Order','a4','Goldmask and Corhyn.',['Help Brother Corhyn find Goldmask','Get the Mending Rune of Perfect Order'],'Must be done before burning the Erdtree.'],
 ['Age of the Duskborn','a3','Fia\'s quest.',['Finish Fia\'s quest through Deeproot Depths','Take the Mending Rune of the Death-Prince'],'Missed if Fia\'s steps are skipped.'],
 ['Blessing of Despair','a1','The Dung Eater.',['Free the Dung Eater and follow his quest','Get the Mending Rune of the Fell Curse'],'Some steps lock after the Ashen Capital.']];
const ends=document.getElementById('ends');
ends.innerHTML=E.map((e,i)=>`<article class="card end"><div class="art ${e[1]}"></div><div class="body"><h3>${e[0]}</h3><p class="muted lore">${e[2]}</p><ul class="req">${e[3].map((r,j)=>`<li><label><input type="checkbox" data-k="er-end-${i}-${j}">${r}</label></li>`).join('')}</ul><div class="blocks">⚠ ${e[4]}</div></div><div class="reveal"><button class="btn ghost">Reveal ending ${i+1}</button></div></article>`).join('');
ends.querySelectorAll('.reveal button').forEach(b=>b.onclick=()=>b.closest('.end').classList.add('open'));
ends.querySelectorAll('input').forEach(c=>{try{c.checked=!!localStorage.getItem(c.dataset.k)}catch(e){};c.onchange=()=>{try{localStorage.setItem(c.dataset.k,c.checked?'1':'')}catch(e){}}});
document.querySelectorAll('.level button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.level button').forEach(x=>x.classList.toggle('on',x===b));document.body.dataset.lv=b.dataset.l});
