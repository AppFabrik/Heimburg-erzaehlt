self.addEventListener("push",event=>{
  let data={};
  try{data=event.data?event.data.json():{};}catch(_){data={body:event.data?.text()||"Neue Nachricht im Redaktionschat"};}
  event.waitUntil(self.registration.showNotification(data.title||"Heimburg erzählt",{
    body:data.body||"Es gibt eine neue Nachricht im Redaktionschat.",
    icon:"./assets/pavilion-app-icon.png",
    badge:"./assets/pavilion-app-icon.png",
    data:{url:data.url||"https://appfabrik.github.io/Heimburg-erzaehlt/chronisten.html"},
    tag:"heimburg-chat",
    renotify:true
  }));
});
self.addEventListener("notificationclick",event=>{
  event.notification.close();
  const target=event.notification.data?.url||"https://appfabrik.github.io/Heimburg-erzaehlt/chronisten.html";
  event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
    for(const client of list){if("focus" in client)return client.navigate(target).then(()=>client.focus());}
    return clients.openWindow(target);
  }));
});