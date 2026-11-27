(()=>{const h=document.querySelector('.site-header');const onS=()=>h&&h.classList.toggle('scrolled',scrollY>24);onS();addEventListener('scroll',onS,{passive:true});
const mb=document.querySelector('.menu-btn'),ul=document.getElementById('nav-links');
if(mb&&ul){mb.addEventListener('click',()=>{const o=ul.classList.toggle('open');mb.setAttribute('aria-expanded',o)});ul.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ul.classList.remove('open');mb.setAttribute('aria-expanded','false')}))}
if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.reveal').forEach(el=>io.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
const dlg=document.querySelector('dialog.lightbox');if(!dlg)return;const items=[...document.querySelectorAll('.gallery-grid [data-full]')];const img=dlg.querySelector('img'),cnt=dlg.querySelector('.lb-count');let i=0,last=null;
const show=n=>{i=(n+items.length)%items.length;const b=items[i];img.src=b.dataset.full;img.alt=b.querySelector('img').alt;cnt.textContent=String(i+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0')};
items.forEach((b,n)=>b.addEventListener('click',()=>{last=b;show(n);dlg.showModal()}));
dlg.querySelector('.lb-close').onclick=()=>dlg.close();dlg.querySelector('.lb-prev').onclick=()=>show(i-1);dlg.querySelector('.lb-next').onclick=()=>show(i+1);
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.classList.contains('lb-inner'))dlg.close()});
dlg.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
dlg.addEventListener('close',()=>{img.removeAttribute('src');last&&last.focus()});
let x0=null;dlg.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});dlg.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(i+(dx<0?1:-1));x0=null})})();
