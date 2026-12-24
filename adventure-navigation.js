(()=>{if(window.__adventureUnifiedNav)return;window.__adventureUnifiedNav=true;
const file=(location.pathname.split('/').pop()||'index.html').toLowerCase();
const groups={
 home:['index.html'],
 explore:['discover.html','people.html','marketplace.html','news.html','music.html','music-discover.html','game-center.html','movies.html'],
 create:['create.html','studio.html','photo-studio.html','art-house.html'],
 messages:['messages.html'],
 profile:['profile.html','account.html','settings.html','notifications.html','support.html','policies.html']
};
const active=Object.keys(groups).find(k=>groups[k].includes(file))||'home';
const icon={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 explore:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.4 5.2-5.2 2.4 2.4-5.2z"/>',
 create:'<defs><linearGradient id="advHeartGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff416c"/><stop offset="48%" stop-color="#ff8a45"/><stop offset="100%" stop-color="#f5c542"/></linearGradient></defs><path class="adv-heart-shape" d="M12 21s-8-4.8-8-11.1C4 4.3 9 2.8 12 7c3-4.2 8-2.7 8 2.9C20 16.2 12 21 12 21Z"/>',
 messages:'<path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8 8 0 0 1-3.5-.8L4 20l1.2-3.7A7.3 7.3 0 0 1 4 12c0-4.2 3.6-7.5 8-7.5s8 2.8 8 7z"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
};
const links=[['home','Home','./index.html'],['explore','Explore','./discover.html'],['create','Create','./create.html'],['messages','Messages','./messages.html'],['profile','Profile','./profile.html']];
document.querySelectorAll('.adventure-nav').forEach(n=>n.remove());
const nav=document.createElement('nav');nav.className='adv-unified-nav';nav.setAttribute('aria-label','Main Adventure navigation');
nav.innerHTML=links.map(([key,label,url])=>'<a class="adv-nav-item '+(active===key?'is-active ':'')+(key==='create'?'adv-create-heart':'')+'" href="'+url+'" '+(active===key?'aria-current="page"':'')+(key==='create'?' aria-label="Create on Adventure" title="Create on Adventure"':'')+'><span class="adv-nav-icon"><svg viewBox="0 0 24 24" aria-hidden="true">'+icon[key]+'</svg>'+(key==='create'?'<span class="adv-heart-plus" aria-hidden="true">＋</span>':'')+'</span><span>'+label+'</span></a>').join('');
document.body.appendChild(nav);
if(file!=='notifications.html'){
 const alerts=document.createElement('a');alerts.className='adv-alert-shortcut';alerts.href='./notifications.html';alerts.setAttribute('aria-label','Notifications and activity');alerts.title='Notifications and activity';
 alerts.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>';
 document.body.appendChild(alerts);
}
})();