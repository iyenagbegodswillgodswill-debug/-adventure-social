(() => {
  if (location.pathname.endsWith('/index.html') || location.pathname === '/' || location.pathname.endsWith('/-adventure-social/') || document.getElementById('adventure-home-return')) return;
  const style = document.createElement('style');
  style.textContent = `
    #adventure-home-return{position:fixed;left:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:99999;display:flex;align-items:center;gap:9px;padding:12px 17px;border:1px solid rgba(255,255,255,.22);border-radius:999px;background:var(--accent,#d5a62e);color:#111;text-decoration:none;font:700 14px/1 system-ui,-apple-system,sans-serif;box-shadow:0 5px 22px rgba(0,0,0,.28);touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
    #adventure-home-return:active{cursor:grabbing}
    #adventure-home-return .home-icon{font-size:18px;line-height:1}
    #adventure-home-return.is-dragging{transition:none!important;opacity:.92}
    @media(min-width:700px){#adventure-home-return{left:24px;bottom:24px}}
  `;
  const link=document.createElement('a');
  link.id='adventure-home-return';
  link.href='index.html';
  link.setAttribute('aria-label','Return to Adventure main feed. Drag to move this button.');
  link.innerHTML='<span class="home-icon" aria-hidden="true">⌂</span><span>Home · Main Feed</span>';
  document.head.appendChild(style);
  document.body.appendChild(link);

  const key='adventure-home-return-position';
  let startX=0,startY=0,originX=0,originY=0,dragging=false,moved=false;
  const clamp=(v,min,max)=>Math.min(Math.max(v,min),max);
  function restore(){
    try{
      const saved=JSON.parse(localStorage.getItem(key)||'null');
      if(!saved||!Number.isFinite(saved.x)||!Number.isFinite(saved.y))return;
      const r=link.getBoundingClientRect();
      link.style.left=clamp(saved.x,8,innerWidth-r.width-8)+'px';
      link.style.top=clamp(saved.y,8,innerHeight-r.height-8)+'px';
      link.style.right='auto';link.style.bottom='auto';
    }catch(e){}
  }
  restore();
  link.addEventListener('pointerdown',e=>{
    if(e.button!==0&&e.pointerType==='mouse')return;
    const r=link.getBoundingClientRect();
    startX=e.clientX;startY=e.clientY;originX=r.left;originY=r.top;
    dragging=true;moved=false;
    try{link.setPointerCapture(e.pointerId);}catch(err){}
  });
  link.addEventListener('pointermove',e=>{
    if(!dragging)return;
    const dx=e.clientX-startX,dy=e.clientY-startY;
    if(!moved&&Math.hypot(dx,dy)<7)return;
    moved=true;link.classList.add('is-dragging');
    const r=link.getBoundingClientRect();
    const x=clamp(originX+dx,8,innerWidth-r.width-8);
    const y=clamp(originY+dy,8,innerHeight-r.height-8);
    link.style.left=x+'px';link.style.top=y+'px';link.style.right='auto';link.style.bottom='auto';
  });
  function finish(){
    if(!dragging)return;
    dragging=false;link.classList.remove('is-dragging');
    if(moved){
      const r=link.getBoundingClientRect();
      try{localStorage.setItem(key,JSON.stringify({x:r.left,y:r.top}));}catch(e){}
      setTimeout(()=>{moved=false;},0);
    }
  }
  link.addEventListener('pointerup',finish);
  link.addEventListener('pointercancel',finish);
  link.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;}});
  addEventListener('resize',()=>{
    if(!link.style.top)return;
    const r=link.getBoundingClientRect();
    const x=clamp(r.left,8,innerWidth-r.width-8),y=clamp(r.top,8,innerHeight-r.height-8);
    link.style.left=x+'px';link.style.top=y+'px';
    try{localStorage.setItem(key,JSON.stringify({x,y}));}catch(e){}
  });
})();