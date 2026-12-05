// Original Adventure illustrated avatar collection. These are local SVG presets, not generated user photographs.
export const ADVENTURE_AVATARS = [
  {id:'sunrise',name:'Sunrise'},
  {id:'ocean',name:'Ocean'},
  {id:'forest',name:'Forest'},
  {id:'violet',name:'Violet'},
  {id:'ember',name:'Ember'},
  {id:'coral',name:'Coral'},
  {id:'midnight',name:'Midnight'},
  {id:'gold',name:'Gold'}
];
const palettes={
 sunrise:['#f5c56a','#70422f','#2b1d1a','#f0a56f','#315e58'],
 ocean:['#9bd5e8','#603b2e','#1f252f','#9b6047','#2f607c'],
 forest:['#b5d6a0','#382820','#191716','#8e563f','#45684b'],
 violet:['#c9b5e8','#51362e','#211c28','#a86f54','#65518a'],
 ember:['#f0a17f','#39231f','#171313','#7d4b37','#9b4c37'],
 coral:['#f4b6a8','#4b3027','#25202a','#a96e50','#9b5b68'],
 midnight:['#a8b9d7','#382b29','#121522','#8b5a48','#394c78'],
 gold:['#e8c56f','#513b2c','#241a18','#aa7053','#80602d']
};
export function avatarSvg(id='sunrise'){
 const p=palettes[id]||palettes.sunrise;
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[4]+'"/></linearGradient></defs><rect width="160" height="160" rx="80" fill="url(#g)"/><circle cx="126" cy="34" r="18" fill="#fff" opacity=".18"/><path d="M20 160c5-34 27-52 60-52s55 18 60 52" fill="'+p[4]+'"/><path d="M42 73c-5-35 12-54 39-54 31 0 43 22 37 57l-8 26H49z" fill="'+p[2]+'"/><ellipse cx="80" cy="76" rx="34" ry="42" fill="'+p[3]+'"/><path d="M45 68c-2-29 13-48 36-48 26 0 39 17 37 43-13-2-23-11-29-21-9 14-24 22-44 26" fill="'+p[2]+'"/><path d="M64 78h5m22 0h5" stroke="#2b211e" stroke-width="4" stroke-linecap="round"/><path d="M72 96q8 7 16 0" fill="none" stroke="#6c302e" stroke-width="3" stroke-linecap="round"/><path d="M59 120q21 16 42 0" fill="none" stroke="#f5d4b9" stroke-width="5" opacity=".75"/></svg>';
}
export function avatarDataUrl(path){
 if(!path||!String(path).startsWith('preset:'))return null;
 const id=String(path).slice(7);
 if(!palettes[id])return null;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(avatarSvg(id));
}
