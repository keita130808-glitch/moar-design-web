'use strict';
const shelf=document.querySelector('.shelf'),modes=[...document.querySelectorAll('.view')];
if(shelf){
  const update=()=>{
    const list=location.hash==='#list';
    shelf.classList.toggle('list',list);
    for(const b of modes)b.setAttribute('aria-pressed',String((b.dataset.mode==='list')===list));
  };
  for(const b of modes)b.onclick=()=>{
    location.hash=b.dataset.mode==='list'?'list':'books';
    update();
  };
  window.addEventListener('hashchange',update);
  window.addEventListener('pageshow',update);
  update();
}
const dlg=document.querySelector('dialog'),pic=dlg.querySelector('img');
for(const b of document.querySelectorAll('[data-zoom]')){
 b.addEventListener('click',()=>{
   const image=b.querySelector('img');
   pic.alt=image.alt;pic.src=image.src;dlg.showModal();
 });
}
dlg.addEventListener('click',()=>dlg.close());
dlg.addEventListener('close',()=>pic.removeAttribute('src'));
