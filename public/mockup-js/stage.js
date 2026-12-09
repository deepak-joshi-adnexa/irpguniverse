
const mk=document.getElementById('mark');
mk.onclick=()=>{const on=mk.classList.toggle('on');mk.textContent=on?'✓ Stage done':'Mark stage done';try{localStorage.setItem('er-liurnia',on?'1':'')}catch(e){}};
try{if(localStorage.getItem('er-liurnia')){mk.classList.add('on');mk.textContent='✓ Stage done'}}catch(e){}
const links=[...document.querySelectorAll('#toc a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-30% 0px -60% 0px'});
document.querySelectorAll('article section[id]').forEach(s=>io.observe(s));
