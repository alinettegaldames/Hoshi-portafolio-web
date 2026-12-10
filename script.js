// Menú móvil
const nav=document.querySelector('.nav'),btn=document.querySelector('.burger'),menu=nav.querySelector('nav');
btn.addEventListener('click',()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');btn.setAttribute('aria-expanded',false)}));
// Fondo de la barra al hacer scroll
const onScroll=()=>nav.classList.toggle('solid',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();
// Aparición suave de elementos
if('IntersectionObserver' in window){
  document.documentElement.classList.add('js-reveal');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}

// Cerrar menú con Escape
addEventListener('keydown',e=>{if(e.key==='Escape'){menu.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
// Filtro de proyectos por categoría
const fb=document.querySelectorAll('.filters .btn'),arts=document.querySelectorAll('article[data-cat]');
fb.forEach(b=>b.addEventListener('click',()=>{
  fb.forEach(x=>x.classList.toggle('on',x===b));
  arts.forEach(a=>a.classList.toggle('hide',b.dataset.f!=='all'&&!a.dataset.cat.split(' ').includes(b.dataset.f)));
}));
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{
  const target=document.getElementById(link.getAttribute('href').slice(1));
  if(target && target.closest('article.hide')) fb[0].click();
}));

