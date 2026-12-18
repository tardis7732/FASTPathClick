importScripts('paths.js');
const id='fastpathclick';
async function sync(){
 const s=await chrome.storage.local.get(defaults);
 const grants=(await chrome.permissions.getAll()).origins||[];
 const matches=s.everywhere?broad.filter(x=>grants.includes(x)):
  s.sites.filter(x=>siteOf(x)===x&&!builtins.includes(x)).map(x=>x+'/*').filter(x=>grants.includes(x)||grants.includes(x.split('//')[0]+'//*/*'));
 const [old]=await chrome.scripting.getRegisteredContentScripts({ids:[id]});
 if(!matches.length){
  if(old)await chrome.scripting.unregisterContentScripts({ids:[id]});
  return;
 }
 const config={id,matches,excludeMatches:builtins.map(x=>x+'/*'),js:['paths.js','chat.js'],css:['chat.css'],runAt:'document_idle',allFrames:false};
 if(old)await chrome.scripting.updateContentScripts([config]);
 else await chrome.scripting.registerContentScripts([config]);
}
let pending=Promise.resolve();
function schedule(){pending=pending.catch(()=>{}).then(sync);return pending}
chrome.runtime.onInstalled.addListener(()=>{schedule()});
chrome.runtime.onStartup.addListener(()=>{schedule()});
chrome.storage.onChanged.addListener((changes,area)=>{if(area==='local'&&(changes.sites||changes.everywhere))schedule()});
chrome.permissions.onAdded.addListener(()=>{schedule()});
chrome.permissions.onRemoved.addListener(()=>{schedule()});
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
 if(sender.url===chrome.runtime.getURL('popup.html')&&msg.sync){
  schedule().then(()=>reply(true),()=>reply(false));return true;
 }
 if(!sender.tab||(sender.frameId!==0&&!builtins.includes(siteOf(sender.url)))||typeof msg.path!=='string'||normalizePath(msg.path)!==msg.path)return;
 (async()=>{
  const s=await chrome.storage.local.get(defaults);
  if(!matchesSite(sender.url,s)||(sender.frameId!==0&&(!builtins.includes(siteOf(sender.tab.url))||!matchesSite(sender.tab.url,s))))return {ok:false,error:'Check site permissions.'};
  const grants=(await chrome.permissions.getAll()).origins||[];
  const site=siteOf(sender.url);
  if(!builtins.includes(site)&&!grants.includes(site+'/*')&&!grants.includes(new URL(site).protocol+'//*/*'))return {ok:false,error:'Check site permissions.'};
  return chrome.runtime.sendNativeMessage(id,{path:msg.path,openFile:s.openFile===true});
 })().then(reply,()=>reply({ok:false,error:'Cannot reach the helper. Run Setup again.'}));
 return true;
});
