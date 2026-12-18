const $=id=>document.getElementById(id);
let s,current='',grants=[];
const say=text=>$('status').textContent=text;
const allowed=site=>builtins.includes(site)||grants.includes(site+'/*')||grants.includes(new URL(site).protocol+'//*/*');
async function render(){
 s=await chrome.storage.local.get(defaults);
 grants=(await chrome.permissions.getAll()).origins||[];
 $('openFile').checked=s.openFile;
 $('hint').textContent=s.openFile?'Open all file types. Beware of executables.':'Open the containing folder.';
 $('liveAll').checked=s.liveAll;
 $('liveHint').textContent=s.liveAll?'Monitor every site in scope.':'Monitor only sites checked in the list.';
 $('all').checked=s.everywhere;
 $('some').checked=!s.everywhere;
 $('grant').hidden=!s.everywhere||broad.every(x=>grants.includes(x));
 $('count').textContent=s.sites.length+'  ›';
 $('current').textContent=current||'This page cannot be added.';
 $('add').disabled=!current||s.sites.includes(current);
 $('registered').textContent='Saved sites'+' ('+s.sites.length+')';
 const list=document.querySelector('ul');list.replaceChildren();
 for(const site of s.sites){
  const row=document.createElement('li'),name=document.createElement('span');
  name.textContent=site.replace(/^https:\/\//,'');name.title=site;row.append(name);
  const label=document.createElement('label'),live=document.createElement('input');
  live.type='checkbox';live.checked=s.live.includes(site);
  live.setAttribute('aria-label',site+' Live');
  live.onchange=async()=>{
   const next=new Set(s.live);if(live.checked)next.add(site);else next.delete(site);
   await save({live:[...next]});s.live=[...next];say('Live setting saved.');
  };
  label.append(live,'Live');row.append(label);
  function button(label,act){
   const b=document.createElement('button');b.textContent=label;b.onclick=act;row.append(b);
  }
  if(!allowed(site))button('Allow',()=>run(()=>add(site)));
  button('Remove',()=>run(async()=>{
   await save({sites:s.sites.filter(x=>x!==site),live:s.live.filter(x=>x!==site)});
   if(!builtins.includes(site)&&grants.includes(site+'/*'))await chrome.permissions.remove({origins:[site+'/*']});
  }));
  list.append(row);
 }
}
async function run(action){
 say('');
 try{await action();if(!await chrome.runtime.sendMessage({sync:true}))throw Error();
 if(!$('status').textContent)say('Refresh the page to apply changes.')}
 catch{say('Check site permissions.')}
 finally{await render()}
}
async function save(patch){await chrome.storage.local.set(patch)}
async function allSites(){
 if(!await chrome.permissions.request({origins:broad}))return say('Permission request cancelled.');
 await save({everywhere:true});
}
$('grant').onclick=()=>run(allSites);
$('all').onchange=()=>run(allSites);
$('some').onchange=()=>run(async()=>{
 await save({everywhere:false});
 const origins=broad.filter(x=>grants.includes(x));
 if(origins.length)await chrome.permissions.remove({origins});
 if(s.sites.length)say('Check permissions in Manage sites, then refresh the page.');
});
$('openFile').onchange=async()=>{await save({openFile:$('openFile').checked});await render()};
$('liveAll').onchange=async()=>{await save({liveAll:$('liveAll').checked});await render();say('Live setting saved.')};
function page(manage){$('home').hidden=manage;$('sites').hidden=!manage;say('')}
$('manage').onclick=()=>page(true);
$('back').onclick=()=>page(false);
async function add(site){
 if(!site)return say('Enter an HTTP or HTTPS address.');
 if(!allowed(site)&&!await chrome.permissions.request({origins:[site+'/*']}))return say('Permission request cancelled.');
 await save({sites:[...new Set([...s.sites,site])]});
 $('address').value='';
}
$('add').onclick=()=>run(()=>add(current));
document.querySelector('form').onsubmit=e=>{
 e.preventDefault();const v=$('address').value.trim();
 run(()=>add(siteOf(v.includes('://')?v:'https://'+v)));
};
(async()=>{
 const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
 current=siteOf(tab?.url);await render();
})();
