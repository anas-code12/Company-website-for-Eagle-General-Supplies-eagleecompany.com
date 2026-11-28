const CATS={printing:['Printing & Publications','مطبوعات ونشر'],signage:['Signage & Banners','لافتات وإعلانات'],gifts:['Corporate Gifts','هدايا دعائية'],trophies:['Trophies & Awards','دروع وكؤوس'],uniforms:['Uniforms & Safety','يونيفورم ومهمات سلامة'],idcards:['ID & Badges','كروت وشارات تعريف']};
const EXT=['jpg','png','webp','jpeg'];
// auto-detect images 1.jpg, 2.jpg ... in a folder
function seq(dir,cb,done){let n=1;(function next(){if(n>150)return done&&done(n-1);let i=0;(function t(){if(i>=EXT.length)return done&&done(n-1);const im=new Image();im.onload=()=>{cb(im.src,n++);next()};im.onerror=()=>{i++;t()};im.src=`${dir}/${n}.${EXT[i]}`})()})()}
// language
function setLang(l){document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-ar]').forEach(e=>{if(!e.dataset.en)e.dataset.en=e.innerHTML;e.innerHTML=l=='ar'?e.dataset.ar:e.dataset.en});
 document.querySelectorAll('.lang').forEach(b=>b.textContent=l=='ar'?'EN':'عربي');try{localStorage.l=l}catch(e){}}
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const rv=()=>document.querySelectorAll('.rv:not(.in)').forEach(e=>io.observe(e));
// lightbox
function lightbox(){let lb=document.querySelector('.lb');if(!lb){lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img>';document.body.appendChild(lb);lb.onclick=()=>lb.classList.remove('on')}
 document.addEventListener('click',e=>{if(e.target.matches('.mas img,.strip img')){lb.querySelector('img').src=e.target.src;lb.classList.add('on')}})}
addEventListener('DOMContentLoaded',()=>{
 let l='en';try{l=localStorage.l||'en'}catch(e){}
 setLang(l);document.querySelectorAll('.lang').forEach(b=>b.onclick=()=>setLang(document.documentElement.lang=='ar'?'en':'ar'));
 const n=document.querySelector('nav');addEventListener('scroll',()=>n.classList.toggle('s',scrollY>40));
 const cur=document.createElement('div');cur.className='cur';document.body.appendChild(cur);
 let x=0,y=0,cx=0,cy=0;addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY});
 (function f(){cx+=(x-cx)*.08;cy+=(y-cy)*.08;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(f)})();
 document.querySelectorAll('.card').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${px*12}deg) rotateX(${-py*12}deg) translateY(-6px)`};c.onmouseleave=()=>c.style.transform=''});
 const h=document.querySelector('.orb');if(h)addEventListener('scroll',()=>h.style.marginTop=scrollY*.25+'px');
 setTimeout(()=>{const p=document.getElementById('pre');p&&p.classList.add('go')},900);
 rv();lightbox();
 // 3D tilt on images following the mouse
 document.addEventListener('mousemove',e=>{const t=e.target;if(!t.matches||!t.matches('.mas img.in')){return}const r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(900px) rotateY(${px*14}deg) rotateX(${-py*14}deg) scale(1.05)`});
 document.addEventListener('mouseout',e=>{if(e.target.matches&&e.target.matches('.mas img'))e.target.style.transform=''});
 // scroll parallax on cover images
 addEventListener('scroll',()=>document.querySelectorAll('.wk img').forEach(i=>{const r=i.parentElement.getBoundingClientRect();i.style.top=((r.top-innerHeight/2)*-.05)+'px'}));
});
