
const cd=document.getElementById('cd');
function tick(){if(!cd)return;const ms=Math.max(0,new Date(cd.dataset.d+'T00:00:00')-new Date());const v=[ms/864e5|0,ms/36e5%24|0,ms/6e4%60|0];cd.querySelectorAll('div').forEach((d,i)=>d.firstChild.nodeValue=v[i])}tick();setInterval(tick,30000);
let ft='All';const sel=document.getElementById('g');
function apply(){let n=0;document.querySelectorAll('#list .nitem').forEach(a=>{const ok=(ft==='All'||a.dataset.t===ft)&&(!sel.value||a.dataset.g===sel.value);a.style.display=ok?'':'none';if(ok)n++});document.getElementById('empty').style.display=n?'none':'block'}
document.querySelectorAll('.bar .chip').forEach(b=>b.onclick=()=>{ft=b.dataset.f;document.querySelectorAll('.bar .chip').forEach(x=>x.classList.toggle('on',x===b));apply()});
sel.onchange=apply;
