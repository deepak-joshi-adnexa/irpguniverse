
document.querySelectorAll('[data-w]').forEach(b=>requestAnimationFrame(()=>b.style.width=b.dataset.w+'%'));
document.querySelectorAll('.lv button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lv button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('[data-v]').forEach(r=>{const v=JSON.parse(r.dataset.v)[+b.dataset.l];r.querySelector('b').style.width=(v/r.dataset.max*100)+'%';r.querySelector('.v').textContent=v})});
document.querySelectorAll('.end .rv').forEach(b=>b.onclick=()=>b.closest('.end').classList.add('open'));
document.querySelectorAll('.end input').forEach(c=>{try{c.checked=!!localStorage.getItem(c.dataset.k)}catch(x){};c.onchange=()=>{try{localStorage.setItem(c.dataset.k,c.checked?'1':'')}catch(x){}}});
