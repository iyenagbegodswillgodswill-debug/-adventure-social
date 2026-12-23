(() => {
  if (location.pathname.endsWith('/index.html') || location.pathname === '/' || location.pathname.endsWith('/-adventure-social/') || document.getElementById('adventure-home-return')) return;
  const style = document.createElement('style');
  style.textContent = `
    #adventure-home-return{position:fixed;left:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:99999;display:flex;align-items:center;gap:9px;padding:12px 17px;border:1px solid rgba(255,255,255,.22);border-radius:999px;background:var(--accent,#d5a62e);color:#111;text-decoration:none;font:700 14px/1 system-ui,-apple-system,sans-serif;box-shadow:0 5px 22px rgba(0,0,0,.28);transition:transform .18s ease}
    #adventure-home-return:active{transform:scale(.96)}
    #adventure-home-return .home-icon{font-size:18px;line-height:1}
    @media(min-width:700px){#adventure-home-return{left:24px;bottom:24px}}
  `;
  const link=document.createElement('a');
  link.id='adventure-home-return';
  link.href='index.html';
  link.setAttribute('aria-label','Return to Adventure main feed');
  link.innerHTML='<span class="home-icon" aria-hidden="true">⌂</span><span>Home · Main Feed</span>';
  document.head.appendChild(style);
  document.body.appendChild(link);
})();