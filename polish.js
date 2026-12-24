(()=>{document.body.insertAdjacentHTML('beforeend','<div id="prog"></div><button id="top" aria-label="Back to top">↑</button>');
const p=document.getElementById('prog'),t=document.getElementById('top'),h=document.querySelector('header');
const on=()=>{const d=document.documentElement;p.style.transform=`scaleX(${scrollY/(d.scrollHeight-innerHeight||1)})`;t.classList.toggle('on',scrollY>600);h&&h.classList.toggle('lift',scrollY>10)};
addEventListener('scroll',on,{passive:true});on();t.onclick=()=>scrollTo({top:0,behavior:'smooth'});
})();

(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// click a poster or photo to view it large
const d=document.createElement('dialog');d.id='zoom';d.innerHTML='<img alt=""><button aria-label="Close">✕</button>';document.body.append(d);d.onclick=()=>d.close();
document.querySelectorAll('main img').forEach(i=>{if(i.closest('a,button'))return;i.classList.add('zoomable');i.tabIndex=0;
const o=()=>{d.firstChild.src=i.currentSrc||i.src;d.firstChild.alt=i.alt;d.showModal()};i.addEventListener('click',o);i.addEventListener('keydown',e=>e.key==='Enter'&&o())});
// hero posters follow the mouse
const h=document.querySelector('.hero');if(h&&!calm)h.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;h.querySelectorAll('img').forEach((im,n)=>im.style.translate=`${x*(n+1)*14}px ${y*(n+1)*10}px`)});
// three steps light up one after another
const t=[...document.querySelectorAll('main section h2')].find(x=>x.textContent.includes('three steps'));
if(t){const c=[...t.closest('section').querySelectorAll('.card, li')];new IntersectionObserver((a,o)=>{if(!a[0].isIntersecting)return;o.disconnect();c.forEach((el,n)=>setTimeout(()=>el.classList.add('lit'),calm?0:n*450))},{threshold:.4}).observe(t.closest('section'))}})();

(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches||!matchMedia('(hover:hover)').matches)return;
document.querySelectorAll('main .card').forEach(c=>{
// give emoji-only first lines an icon tile
const f=c.firstElementChild;if(f&&!f.children.length&&/^\p{Extended_Pictographic}\uFE0F?$/u.test(f.textContent.trim()))f.classList.add('ico');
if(c.querySelector('input,textarea,select')||c.offsetWidth>520)return;
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');c.style.setProperty('--rx',(.5-y/r.height)*6+'deg');c.style.setProperty('--ry',(x/r.width-.5)*6+'deg')});
c.addEventListener('pointerleave',()=>['--mx','--my','--rx','--ry'].forEach(v=>c.style.removeProperty(v)))})})();
