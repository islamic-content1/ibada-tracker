// Live Rajab notifications for the Ramz girls page only.
const CACHE_VERSION='ibadah-app-2026.11.15.1';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{
  if(res.ok){const copy=res.clone();caches.open(CACHE_VERSION).then(c=>c.put(r,copy)).catch(()=>{});}
  return res;
 }).catch(()=>caches.match(r,{ignoreSearch:true})));
});
self.addEventListener('push',e=>{
 let d;try{d=e.data.json();}catch(_){return;}
 if(!d||typeof d.title!=='string'||typeof d.body!=='string'||!/^challenge-\d+$|^reminder-\d{4}-\d{2}-\d{2}$/.test(d.tag||''))return;
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,tag:d.tag,icon:'icon.png',badge:'icon.png',dir:'rtl',lang:'ar'}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 const url=new URL('follow-rajab-girl.html?g=g-rf-89a6e2d71b',self.registration.scope).href;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  const match=cs.find(c=>new URL(c.url).pathname===new URL(url).pathname);
  return match?match.focus():self.clients.openWindow(url);
 }));
});