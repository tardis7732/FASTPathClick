const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=name=>fs.readFileSync('extension/'+name,'utf8');
let state={},origins=[],registry=[],messages=[],receive;
const event={addListener(){}};
const sandbox={URL,importScripts(){},chrome:{
 storage:{onChanged:event,local:{get:async defaults=>({...defaults,...state})}},
 permissions:{onAdded:event,onRemoved:event,getAll:async()=>({origins})},
 scripting:{getRegisteredContentScripts:async()=>registry,registerContentScripts:async x=>registry=x,updateContentScripts:async x=>registry=x,unregisterContentScripts:async()=>registry=[]},
 runtime:{onInstalled:event,onStartup:event,onMessage:{addListener(fn){receive=fn}},getURL:x=>'chrome-extension://test/'+x,sendNativeMessage:async(name,msg)=>{messages.push([name,msg]);return {ok:true}}}
}};
vm.createContext(sandbox);
vm.runInContext(script('paths.js')+'\n'+script('worker.js'),sandbox);
const send=(url,frameId=0,top=url)=>new Promise(resolve=>{
 if(!receive({path:'C:\\Projects'},{url,tab:{url:top},frameId},resolve))resolve(null)
});
(async()=>{
 await sandbox.sync();assert.equal(registry.length,0);
 assert((await send('https://chat.google.com/',1,'https://mail.google.com/')).ok);
 assert(!(await send('https://unlisted.test/')).ok);
 assert(!(await send('https://chat.google.com/',1,'https://unlisted.test/')).ok);
 state={sites:['https://studio.test'],liveAll:true};origins=['https://studio.test/*'];
 await sandbox.sync();assert.equal(registry[0].matches[0],origins[0]);
 assert(!(await send('https://chat.google.com/')).ok);
 assert((await send('https://studio.test/work')).ok);
 assert.equal(await send('https://studio.test/work',1),null);
 state.everywhere=true;origins=['http://*/*','https://*/*'];await sandbox.sync();
 assert.equal(registry[0].matches.length,2);assert.equal(registry[0].excludeMatches.length,2);
 assert((await send('https://unlisted.test/')).ok);
 origins=[];await sandbox.sync();assert.equal(registry.length,0);
 assert(!(await send('https://unlisted.test/')).ok);
 assert.equal(messages.length,3);assert(messages.every(([name])=>name==='fastpathclick'));
 console.log('Scope, frames, permissions and native routing passed');
})()
