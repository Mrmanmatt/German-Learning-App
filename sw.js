const CACHE_NAME='german-learning-shell-v0.14.1';
const APP_SHELL=[
  './',
  './index.html',
  './styles.css?v=0.14.0',
  './app.js?v=0.14.0',
  './manifest.webmanifest?v=0.14.1',
  './icons/app-icon-flag.svg?v=0.14.1',
  './data/grammar.json?v=0.14.0',
  './data/vocabulary.json?v=0.14.0',
  './data/lessons.json?v=0.14.0',
  './data/picture-prompts.json?v=0.14.0'
];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('german-learning-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  const scope=new URL(self.registration.scope);
  if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  event.respondWith((async()=>{
    try{
      const response=await fetch(request);
      if(response&&response.ok&&response.type!=='opaque'){
        const cache=await caches.open(CACHE_NAME);
        await cache.put(request,response.clone());
      }
      return response;
    }catch(error){
      const cache=await caches.open(CACHE_NAME);
      const cached=await cache.match(request);
      if(cached)return cached;
      if(request.mode==='navigate'){
        const shell=await cache.match('./index.html');
        if(shell)return shell;
      }
      return new Response('You are offline and this item is not available in the saved app yet.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
