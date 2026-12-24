/* Shared project screenshot gallery, used by both portfolio views. */
function renderProjectGallery(project) {
  const sources=[project.image,...(Array.isArray(project.gallery)?project.gallery:[])].filter(Boolean);
  if(!sources.length&&!project.video)return null;
  const section=document.createElement('section'); section.className='project-gallery';
  const h=document.createElement('h3');h.textContent=sources.length?'Project screenshots':'Project video';section.appendChild(h);
  if(project.mediaNote){const n=document.createElement('p');n.className='gallery-note';n.textContent=project.mediaNote;section.appendChild(n)}
  const grid=document.createElement('div');grid.className='gallery-grid';if(sources.length)section.appendChild(grid);
  const captions=project.galleryCaptions||[];
  sources.forEach((src,i)=>{
    const btn=document.createElement('button');btn.type='button';btn.className='gallery-card';
    const name=captions[i]||project.title+' screenshot '+(i+1);
    const img=document.createElement('img');img.alt=name;img.src=src;img.loading='lazy';img.decoding='async';
    img.addEventListener('load',()=>{if(img.naturalHeight>img.naturalWidth*1.2)img.classList.add('gallery-tall')});
    const cap=document.createElement('span');cap.textContent=name;
    btn.append(img,cap);btn.setAttribute('aria-label','Enlarge '+name);
    btn.addEventListener('click',()=>showProjectScreenshot(project,sources,captions,i,btn));
    grid.appendChild(btn);
  });
  if(project.video){const panel=document.createElement('div');panel.className='project-video';const title=document.createElement('p');title.className='video-title';title.textContent=project.videoTitle||project.title+' video';const vid=document.createElement('video');vid.src=project.video;vid.controls=true;vid.preload='metadata';vid.playsInline=true;vid.setAttribute('aria-label',title.textContent);if(project.videoPoster)vid.poster=project.videoPoster;const msg=document.createElement('p');msg.className='video-error';msg.hidden=true;msg.textContent='The video could not load. Try opening the extracted portfolio in a browser.';vid.addEventListener('error',()=>{msg.hidden=false});panel.append(title,vid,msg);section.appendChild(panel)}
  return section;
}
function showProjectScreenshot(project,sources,captions,start,trigger){
  const viewer=document.createElement('dialog');viewer.className='screenshot-viewer';viewer.setAttribute('aria-label',project.title+' image viewer');
  const bar=document.createElement('header');bar.className='viewer-bar';
  const title=document.createElement('div');title.className='viewer-title';
  const controls=document.createElement('div');controls.className='viewer-controls';
  const button=(label,text,action)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.setAttribute('aria-label',label);b.onclick=action;controls.appendChild(b);return b};
  const body=document.createElement('div');body.className='viewer-body';
  const img=document.createElement('img');body.appendChild(img);
  let at=start;
  const update=()=>{
    const caption=captions[at]||project.title+' screenshot '+(at+1);
    title.textContent=caption+'  ('+(at+1)+' / '+sources.length+')';img.alt=caption;img.src=sources[at];
    body.scrollTop=0;prev.disabled=at===0;next.disabled=at===sources.length-1;
  };
  const prev=button('Previous screenshot','‹',()=>{if(at>0){at--;update()}});
  const next=button('Next screenshot','›',()=>{if(at<sources.length-1){at++;update()}});
  const close=button('Close screenshot','×',()=>viewer.close());
  bar.append(title,controls);viewer.append(bar,body);document.body.appendChild(viewer);
  viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}if(e.key==='ArrowRight'){e.preventDefault();next.click()}});
  viewer.addEventListener('close',()=>{viewer.remove();if(trigger?.isConnected)trigger.focus()},{once:true});
  update();viewer.showModal();close.focus();
}
