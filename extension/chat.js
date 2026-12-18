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
   link.title=settings.openFile?'폴더 또는 기본 앱으로 열기':'탐색기로 폴더 열기';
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
  if(driveOf(item.path)==='UNC'&&!confirm('네트워크 공유에 연결합니다. 신뢰하는 서버인지 확인하세요.\n\n'+item.path))return;
  try{
   const res=await chrome.runtime.sendMessage({path:item.path});
   if(!res.ok)alert(res.error+'\n'+item.path);
  }catch{alert('Google Chat을 새로고침해 주세요.')}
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
