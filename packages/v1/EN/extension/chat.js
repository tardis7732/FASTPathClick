(async()=>{
 let settings=await chrome.storage.local.get(defaults);
 const links=new WeakMap();
 const cls='googlechatpathopener-path';
 function convert(node){
  const el=node.parentElement;
  if(!el||el.isContentEditable||el.closest('script,style,input,textarea,button,[role=textbox],.'+cls)||!/[\\/]/.test(node.data))return;
  const frag=document.createDocumentFragment();
  let end=0;
  for(const {a,b,path} of parsePaths(node.data)){

   const link=document.createElement('span');
   link.className=cls;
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
 function scan(root){
  if(root.nodeType===3)return convert(root);
  if(root.nodeType!==1)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[];
  while(w.nextNode())if(/[\\/]/.test(w.currentNode.data))list.push(w.currentNode);
  list.forEach(convert);
 }
 async function activate(e){
  const link=e.target.closest?.('.'+cls),item=links.get(link);
  if(!item||!e.isTrusted||item.raw!==link.textContent)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(e.type==='click'&&!getSelection().isCollapsed&&getSelection().containsNode(link,true))return;
  if(driveOf(item.path)==='UNC'&&!confirm('Connect to this network share? Only continue if you trust the server.\n\n'+item.path))return;
  try{
   const res=await chrome.runtime.sendMessage({path:item.path});
   if(!res.ok)alert(res.error+'\n'+item.path);
  }catch{alert('Refresh Google Chat.')}
 }
 window.addEventListener('click',activate,true);
 window.addEventListener('keydown',e=>{if(e.key==='Enter')activate(e)},true);
 const observer=new MutationObserver(records=>{
  for(const r of records)if(r.type==='characterData')scan(r.target);else r.addedNodes.forEach(scan);
 });
 function refresh(){
  observer.disconnect();
  const parents=new Set();
  for(const link of document.querySelectorAll('.'+cls)){
   if(!links.has(link))continue;
   parents.add(link.parentNode);link.replaceWith(link.textContent);
  }
  parents.forEach(p=>p.normalize());
  scan(document.body);
  observer.observe(document.body,{childList:true,subtree:true,characterData:true});
 }
 chrome.storage.onChanged.addListener(async(_,area)=>{
  if(area==='local'){settings=await chrome.storage.local.get(defaults);refresh()}
 });
 refresh();
})();
