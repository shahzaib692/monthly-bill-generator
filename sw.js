/* Monthly Bill Generator PWA service worker. Bump version on each release. */
const CACHE_VERSION = 'bill-generator-pwa-v2';
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
const SHELL = ['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png','./icons/favicon-32.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const results = await Promise.allSettled(SHELL.map(path => cache.add(path)));
    const failed = results.map((r,i)=>r.status==='rejected'?SHELL[i]:null).filter(Boolean);
    if (failed.length) console.warn('Some optional shell files were not cached:', failed);
    try { const response = await fetch(new Request(CDN,{mode:'cors'})); if(response.ok) await cache.put(CDN,response); } catch {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('bill-generator-pwa-')&&k!==CACHE_VERSION).map(k=>caches.delete(k)));await self.clients.claim()})());
});
self.addEventListener('fetch', event => {
  const req=event.request; if(req.method!=='GET') return;
  const url=new URL(req.url); const isCdn=req.url===CDN;
  if(url.origin!==self.location.origin&&!isCdn) return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{try{const response=await fetch(req);if(response.ok){const c=await caches.open(CACHE_VERSION);await c.put('./index.html',response.clone())}return response}catch{return (await caches.match('./index.html'))||new Response('You are offline. Open this app online once first.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}})());return;
  }
  event.respondWith((async()=>{const c=await caches.open(CACHE_VERSION);const cached=await c.match(isCdn?CDN:req);if(cached)return cached;try{const response=await fetch(req);if(response.ok)await c.put(isCdn?CDN:req,response.clone());return response}catch{return Response.error()}})());
});
