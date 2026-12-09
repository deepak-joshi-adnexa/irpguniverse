
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.phase').forEach(p=>p.classList.toggle('on',p.id==='p'+b.dataset.p))});
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');o.disconnect()}})).observe(document.getElementById('dmg'));
