/* Adventure TV support: browser-native AirPlay / Remote Playback where available.
   Whole-screen mirroring remains controlled by the phone OS (AirPlay or Cast). */
(()=>{'use strict';
const css=`
#adventure-tv-dock{position:fixed;right:14px;bottom:calc(94px + env(safe-area-inset-bottom));z-index:10001}
#adventure-tv-dock button{border:1px solid #d9ad52;border-radius:999px;background:#17150f;color:#f0cc7b;padding:11px 15px;font:700 13px system-ui;box-shadow:0 8px 24px #0005}
#adventure-tv-panel{position:fixed;inset:auto 12px calc(150px + env(safe-area-inset-bottom)) 12px;z-index:10002;max-width:420px;margin-left:auto;background:#17171b;color:#f7f5ef;border:1px solid #594522;border-radius:16px;padding:16px;box-shadow:0 18px 50px #0009;font:14px/1.5 system-ui}
#adventure-tv-panel h3{margin:0 0 8px;font-size:17px}#adventure-tv-panel p{color:#c4beb2;margin:7px 0}
#adventure-tv-panel button,#adventure-tv-panel a{display:inline-block;margin:6px 6px 0 0;border:1px solid #594522;border-radius:9px;padding:9px 11px;background:#29241a;color:#f0cc7b;text-decoration:none;font:700 12px system-ui}
#adventure-tv-panel .close{float:right;margin:0}#adventure-tv-panel select{max-width:100%;padding:8px;border-radius:8px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function videos(){return [...document.querySelectorAll('video')].filter(v=>v.isConnected)}
function ensureVideo(v){v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.disableRemotePlayback=false;v.controls=true;}
videos().forEach(ensureVideo);
const observer=new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.matches?.('video'))ensureVideo(n);n.querySelectorAll?.('video').forEach(ensureVideo)})));
observer.observe(document.documentElement,{childList:true,subtree:true});
const dock=document.createElement('div');dock.id='adventure-tv-dock';dock.innerHTML='<button type="button" aria-expanded="false">▣ Connect to TV</button>';document.body.appendChild(dock);
let panel=null;
function close(){panel?.remove();panel=null;dock.querySelector('button').setAttribute('aria-expanded','false')}
function open(){
 if(panel){close();return}
 panel=document.createElement('section');panel.id='adventure-tv-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Connect Adventure to TV');
 const list=videos();const canAir= list.some(v=>typeof v.webkitShowPlaybackTargetPicker==='function');
 const canRemote=list.some(v=>v.remotePlayback&&typeof v.remotePlayback.prompt==='function');
 panel.innerHTML='<button class="close" type="button">Close</button><h3>Watch Adventure on TV</h3><p>Choose a video on this page, then use your TV’s available playback connection.</p>';
 if(list.length){
   const sel=document.createElement('select');sel.setAttribute('aria-label','Choose video');list.forEach((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v.getAttribute('aria-label')||v.title||v.closest('.card,.video-card,.post-card')?.querySelector('h3')?.textContent||('Video '+(i+1));sel.appendChild(o)});panel.appendChild(sel);
   const air=document.createElement('button');air.textContent='AirPlay video';air.disabled=!canAir;air.onclick=()=>{const v=list[Number(sel.value)];if(v?.webkitShowPlaybackTargetPicker)v.webkitShowPlaybackTargetPicker();else note('AirPlay picker is not available in this browser for this video.')};panel.appendChild(air);
   const remote=document.createElement('button');remote.textContent='Find nearby playback device';remote.disabled=!canRemote;remote.onclick=async()=>{try{await list[Number(sel.value)].remotePlayback.prompt()}catch(e){note('No playback device selected. Check that your TV and phone are on the same Wi-Fi network.')}};panel.appendChild(remote);
   if(!canAir&&!canRemote){const p=document.createElement('p');p.textContent='This browser does not expose a direct video-casting picker here. Use screen mirroring below, or open Adventure in Safari on iPhone.';panel.appendChild(p)}
 }else{const p=document.createElement('p');p.textContent='No video is playing on this page yet. Open Music or a page with a video, then tap Connect to TV.';panel.appendChild(p)}
 const p=document.createElement('p');p.textContent='To mirror the whole Adventure app, use your phone’s system screen-mirroring controls.';panel.appendChild(p);
 const a=document.createElement('a');a.href='./tv.html';a.textContent='See TV connection steps';panel.appendChild(a);
 panel.querySelector('.close').onclick=close;document.body.appendChild(panel);dock.querySelector('button').setAttribute('aria-expanded','true');
}
function note(t){const p=panel?.querySelector('p');if(p)p.textContent=t}
dock.querySelector('button').addEventListener('click',open);
})();
