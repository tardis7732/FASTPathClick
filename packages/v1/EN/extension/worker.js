chrome.runtime.onInstalled.addListener(()=>chrome.storage.local.remove(['all','drives','selectFile']));
importScripts('paths.js');
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
 if(!sender.tab||!/^https:\/\/(chat\.google\.com\/|mail\.google\.com\/chat\/)/.test(sender.url)||typeof msg.path!=='string'||normalizePath(msg.path)!==msg.path)return;
 chrome.storage.local.get(defaults).then(s=>{

  chrome.runtime.sendNativeMessage('googlechatpathopener',{path:msg.path,openFile:s.openFile===true},response=>{
   if(chrome.runtime.lastError||!response)reply({ok:false,error:'Cannot reach the helper. Run Setup again.'});
   else reply(response);
  });
 });
 return true;
});

