(async()=>{
 let settings=await chrome.storage.local.get(defaults);
 if(window.top!==window.self && (!builtins.includes(siteOf(location.ancestorOrigins?.[location.ancestorOrigins.length-1]))))return;
 const links=new WeakMap();
 const cls='fastpathclick-path';
 function convert(node){
  const el=node.parentElement;
  if(!el||!/[\\/]/.test(node.data)||el.isContentEditable||el.closest('a,script,style,input,textarea,button,select,code,pre,svg,[role=textbox],[role=link],.'+cls))return;
  const frag=document.createDocumentFragment();
  let end=0;
  for(const {a,b,path} of parsePaths(node.data)){

   const link=document.createElement('span');
   link.className=cls;link.dataset.fpc=settings.highlight;
   link.setAttribute('role','link');
   link.tabIndex=0;
   link.title=settings.openFile?'Open folder or use the default app':'Open in File Explorer';
   link.textContent=node.data.slice(a,b);
   links.set(link,{path,raw:link.textContent});
   frag.append(node.data.slice(end,a),link);
   end=b;
  }
  if(end){frag.append(node.data.slice(end));node.replaceWith(frag)}
 }
 const pending=new Set();
 let burst=0,windowStart=0,busyUntil=0;
 let walker=null,queued=false;
 function scan(node){
  if(![1,3].includes(node.nodeType)||node.parentElement?.closest('.'+cls)||node.classList?.contains(cls))return;
  pending.add(node);
  if(!queued){queued=true;plan()}
 }
 function plan(){
  const idle=()=>requestIdleCallback(drain,{timeout:180});
  if(performance.now()<busyUntil)setTimeout(idle,90);else idle();
 }
 function drain(){
  const end=performance.now()+5;
  while((pending.size||walker)&&performance.now()<end){
   if(!walker){
    const root=pending.values().next().value;pending.delete(root);
    if(!root.isConnected)continue;
    if(root.nodeType===3){convert(root);continue}
    walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
   }
   const node=walker.nextNode();
   if(!node){walker=null;continue}
   // Advance before replacing a text node, so the cursor stays in the tree.
   const batch=[node];
   while(batch.length<100){
    const next=walker.nextNode();
    if(!next){walker=null;break}
    batch.push(next);
   }
   if(walker){const last=batch.pop();pending.add(last)}
   for(const item of batch)if(item.isConnected)convert(item);
  }
  queued=!!(pending.size||walker);
  if(queued)plan();
 }

 async function activate(e){
  const link=e.target.closest?.('.'+cls),item=links.get(link);
  if(!matchesSite(location.href,settings)||!item||!e.isTrusted||item.raw!==link.textContent)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.type==='click'&&!getSelection().isCollapsed&&getSelection().containsNode(link,true))return;
  if(driveOf(item.path)==='UNC'&&!confirm('Connect to this network share? Only continue if you trust the server.\n\n'+item.path))return;
  try{
   const res=await chrome.runtime.sendMessage({path:item.path});
   if(!res.ok)alert(res.error+'\n'+item.path);
  }catch{alert('Refresh this page.')}
 }
 window.addEventListener('click',activate,true);
 window.addEventListener('keydown',e=>{if(e.key==='Enter')activate(e)},true);
 const observer=new MutationObserver(records=>{
  const now=performance.now();
  if(now-windowStart>500){windowStart=now;burst=0}
  burst+=records.length;
  if(burst>40)busyUntil=now+700;
  for(const r of records)if(r.type==='characterData')scan(r.target);else r.addedNodes.forEach(scan);
 });
 function refresh(){
  observer.disconnect();pending.clear();walker=null;

  for(const link of document.querySelectorAll('.'+cls)){
   if(!links.has(link))continue;
   link.replaceWith(link.textContent);
  }

  if(!matchesSite(location.href,settings)||!document.body)return;
  if(window.top!==window.self&&!matchesSite(location.ancestorOrigins[location.ancestorOrigins.length-1],settings))return;
  scan(document.body);
  if(isLive(settings))observer.observe(document.body,{childList:true,subtree:true,characterData:true});
 }
 chrome.storage.onChanged.addListener(async(_,area)=>{
  if(area!=='local')return;
  const was=matchesSite(location.href,settings),previousLive=isLive(settings);
  settings=await chrome.storage.local.get(defaults);
  if(_.highlight)for(const link of document.querySelectorAll('.'+cls))if(links.has(link))link.dataset.fpc=settings.highlight;
  if(was!==matchesSite(location.href,settings)||window.top!==window.self||previousLive!==isLive(settings))refresh();
  else if(_.openFile)for(const link of document.querySelectorAll('.'+cls))if(links.has(link))link.title=settings.openFile?'Open folder or use the default app':'Open in File Explorer';
 });
 let lastURL=location.href,routeTimer;
 window.navigation?.addEventListener('currententrychange',()=>{
  if(lastURL===location.href)return;lastURL=location.href;
  if(isLive(settings))return;
  clearTimeout(routeTimer);routeTimer=setTimeout(refresh,350);
 });
 refresh();
})();

