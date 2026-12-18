const $=id=>document.getElementById(id);
let s,current='',grants=[];
const say=text=>$('status').textContent=text;
const allowed=site=>builtins.includes(site)||grants.includes(site+'/*')||grants.includes(new URL(site).protocol+'//*/*');
function paint(value){
 const items=[...document.querySelectorAll('.options input')];
 const choice=items.find(item=>item.value===value)||items[0];
 choice.checked=true;
 $('choice').textContent=choice.getAttribute('aria-label');
 $('example').dataset.fpc=choice.value;
}
document.querySelector('.options').onchange=async e=>{
 const highlight=e.target.value;
 paint(highlight);
 try{await save({highlight});s.highlight=highlight}
 catch{paint(s.highlight);say('Could not save. Please try again.')}
};
async function render(){
 s=await chrome.storage.local.get(defaults);
 grants=(await chrome.permissions.getAll()).origins||[];
 paint(s.highlight);
 $('openFile').checked=s.openFile;
 $('hint').textContent=s.openFile?'All types, including executables.':'Open the containing folder.';
 $('liveAll').checked=s.liveAll;
 $('liveHint').textContent=s.liveAll?'Monitor all sites in scope.':'Only sites with Live enabled.';
 $('all').checked=s.everywhere;
 $('scopeHint').textContent=s.everywhere?'Find paths on all sites.':'Only scan saved sites.';
 $('note').textContent=s.liveAll?'Turn off Live on all sites to use individual switches. Frequently updated pages may slow down.':'Live detects new paths as they appear. Frequently updated pages may slow down.';
 $('grant').hidden=!s.everywhere||broad.every(x=>grants.includes(x));
 $('count').textContent=s.sites.length;
 $('current').textContent=current.replace(/^https:\/\//,'')||'This page cannot be added.';
 $('add').disabled=!current||s.sites.includes(current);
 $('add').textContent=s.sites.includes(current)?'Saved':'Add current site';
 $('current').title=current;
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
  live.setAttribute('role','switch');label.append(live);row.append(label);
  function button(label,act){
   const b=document.createElement('button');b.onclick=act;b.setAttribute('aria-label',site+' '+label);b.title=label;
   if(label==='Delete'){
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M9 6V3h6v3M6 6l1 14h10l1-14M10 10v6m4-6v6"/></svg>';row.append(b);
   }else{b.textContent=label;name.append(b)}
  }
  if(!allowed(site))button('Allow',()=>run(()=>add(site)));
  button('Delete',()=>run(async()=>{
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
$('all').onchange=()=>run($('all').checked?allSites:async()=>{
 await save({everywhere:false});
 const origins=broad.filter(x=>grants.includes(x));
 if(origins.length)await chrome.permissions.remove({origins});
 if(s.sites.length)say('Check permissions in Manage sites, then refresh the page.');
});
$('openFile').onchange=async()=>{await save({openFile:$('openFile').checked});await render()};
$('liveAll').onchange=async()=>{await save({liveAll:$('liveAll').checked});await render();say('Live setting saved.')};
function page(manage){
 $('home').hidden=manage;$('sites').hidden=!manage;say('');
 for(const tab of [$('back'),$('manage')]){
  const selected=(tab.id==='manage')===manage;
  tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;
  if(selected)tab.focus();
 }
}
document.querySelector('nav').onkeydown=e=>{
 if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
  e.preventDefault();page(e.key==='End'||(e.key!=='Home'&&$('sites').hidden))
 }
};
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
