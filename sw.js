self.addEventListener('push',e=>e.waitUntil((async()=>{
  let list=[];
  try{
    const c=await(await caches.open('cfg')).match('/cfg'),{url,key,user}=await c.json();
    const r=await fetch(url.replace(/\/$/,'')+'/pending',{headers:{'x-key':key,'x-user':user||''},cache:'no-store'});
    list=(await r.json()).pending||[];
  }catch(x){}
  if(!list.length)list=[{title:'Reminder',body:'Open My Day to see what is due.',tag:'generic'}];
  for(const n of list)await self.registration.showNotification(n.title,{body:n.body,tag:n.tag});
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
