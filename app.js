document.documentElement.classList.add('js');
const grid = document.querySelector('#projects');
const count = document.querySelector('#project-count');
const dialog = document.querySelector('#case-dialog');
let opener = null;
const clean = v => String(v).replace(/[&<>"']/g, x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
function media(p) {
  const img = p.image ? '<img class="media-image" src="'+clean(p.image)+'" alt="'+clean(p.title)+' project screenshot" loading="lazy">' : '';
  return '<div class="project-media" style="--tone:'+clean(p.tone)+'"><div class="media-mark" aria-hidden="true">'+clean(p.mark)+'</div>'+img+'</div>';
}
function tags(items){return '<div class="tags">'+items.map(t=>'<span>'+clean(t)+'</span>').join('')+'</div>'}
function attachImages(root){root.querySelectorAll('.media-image').forEach(img=>{img.addEventListener('error',()=>img.remove(),{once:true});img.addEventListener('load',()=>{const label=img.parentElement.querySelector('.media-caption');if(label)label.hidden=true;},{once:true})})}
function render(filter='all') {
 const shown=PROJECTS.filter(p=>filter==='all'||p.filters.includes(filter));
 count.textContent=shown.length+' '+(shown.length===1?'project':'projects');
 grid.innerHTML=shown.map((p,i)=>'<button type="button" class="project-card" data-id="'+clean(p.id)+'" style="animation-delay:'+Math.min(i*35,210)+'ms" aria-label="View '+clean(p.title)+' case study">'+media(p)+'<div class="project-body"><div class="category">'+clean(p.category)+'</div><h3>'+clean(p.title)+'</h3><p>'+clean(p.summary)+'</p>'+tags(p.stack.slice(0,4))+'<div class="card-end"><span>'+clean(p.status)+'</span><strong>Case study</strong></div></div></button>').join('');
 attachImages(grid);
}
function openProject(p,element) {
 opener=element;
 document.querySelector('#case-content').innerHTML='<p class="case-status">'+clean(p.category)+' · '+clean(p.status)+'</p><h2 id="case-title">'+clean(p.title)+'</h2>'+media(p)+'<p>'+clean(p.overview)+'</p><h3>My contributions</h3><ul>'+p.contributions.map(x=>'<li>'+clean(x)+'</li>').join('')+'</ul><h3>Tools &amp; technologies</h3>'+tags(p.stack)+'<h3>Project context</h3><p>'+clean(p.note)+'</p>';
 const gallery=renderProjectGallery(p);if(gallery){const content=document.querySelector('#case-content');if(p.video&&!p.image)content.querySelector('.project-media').after(gallery);else content.appendChild(gallery);}
 attachImages(dialog);
 dialog.showModal();document.body.style.overflow='hidden';dialog.scrollTop=0;dialog.querySelector('.close-button').focus();
}
render();
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
  render(button.dataset.filter);
}));
grid.addEventListener('click',event=>{const card=event.target.closest('.project-card');if(card){const p=PROJECTS.find(x=>x.id===card.dataset.id);if(p)openProject(p,card)}});
dialog.querySelector('.close-button').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{dialog.querySelectorAll('video').forEach(v=>v.pause());document.body.style.overflow='';if(opener&&opener.isConnected)opener.focus();opener=null;});
const menu=document.querySelector('#menu-toggle'),nav=document.querySelector('#nav-links');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
 const sections=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}})},{rootMargin:'-20% 0px -60% 0px'});
 document.querySelectorAll('#work,#experience,#skills,#about').forEach(e=>sections.observe(e));
}else document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible'));
