const $=id=>document.getElementById(id);
let s,current='',grants=[];
const say=text=>$('status').textContent=text;
const allowed=site=>builtins.includes(site)||grants.includes(site+'/*')||grants.includes(new URL(site).protocol+'//*/*');
async function render(){
 s=await chrome.storage.local.get(defaults);
 grants=(await chrome.permissions.getAll()).origins||[];
 $('openFile').checked=s.openFile;
 $('hint').textContent=s.openFile?'모든 형식을 열어요. 실행 파일에 주의하세요.':'파일이 있는 폴더를 열어요.';
 $('liveAll').checked=s.liveAll;
 $('liveHint').textContent=s.liveAll?'적용 범위의 모든 사이트를 계속 검사해요.':'목록에서 체크한 사이트만 계속 검사해요.';
 $('all').checked=s.everywhere;
 $('some').checked=!s.everywhere;
 $('grant').hidden=!s.everywhere||broad.every(x=>grants.includes(x));
 $('count').textContent=s.sites.length+'  ›';
 $('current').textContent=current||'이 페이지는 등록할 수 없습니다.';
 $('add').disabled=!current||s.sites.includes(current);
 $('registered').textContent='등록된 사이트'+' ('+s.sites.length+')';
 const list=document.querySelector('ul');list.replaceChildren();
 for(const site of s.sites){
  const row=document.createElement('li'),name=document.createElement('span');
  name.textContent=site.replace(/^https:\/\//,'');name.title=site;row.append(name);
  const label=document.createElement('label'),live=document.createElement('input');
  live.type='checkbox';live.checked=s.live.includes(site);
  live.setAttribute('aria-label',site+' 실시간');
  live.onchange=async()=>{
   const next=new Set(s.live);if(live.checked)next.add(site);else next.delete(site);
   await save({live:[...next]});s.live=[...next];say('실시간 설정을 저장했습니다.');
  };
  label.append(live,'실시간');row.append(label);
  function button(label,act){
   const b=document.createElement('button');b.textContent=label;b.onclick=act;row.append(b);
  }
  if(!allowed(site))button('허용',()=>run(()=>add(site)));
  button('삭제',()=>run(async()=>{
   await save({sites:s.sites.filter(x=>x!==site),live:s.live.filter(x=>x!==site)});
   if(!builtins.includes(site)&&grants.includes(site+'/*'))await chrome.permissions.remove({origins:[site+'/*']});
  }));
  list.append(row);
 }
}
async function run(action){
 say('');
 try{await action();if(!await chrome.runtime.sendMessage({sync:true}))throw Error();
 if(!$('status').textContent)say('적용하려면 페이지를 새로고침하세요.')}
 catch{say('사이트 권한을 확인하세요.')}
 finally{await render()}
}
async function save(patch){await chrome.storage.local.set(patch)}
async function allSites(){
 if(!await chrome.permissions.request({origins:broad}))return say('권한 요청이 취소되었습니다.');
 await save({everywhere:true});
}
$('grant').onclick=()=>run(allSites);
$('all').onchange=()=>run(allSites);
$('some').onchange=()=>run(async()=>{
 await save({everywhere:false});
 const origins=broad.filter(x=>grants.includes(x));
 if(origins.length)await chrome.permissions.remove({origins});
 if(s.sites.length)say('사이트 관리에서 권한을 확인하고 페이지를 새로고침하세요.');
});
$('openFile').onchange=async()=>{await save({openFile:$('openFile').checked});await render()};
$('liveAll').onchange=async()=>{await save({liveAll:$('liveAll').checked});await render();say('실시간 설정을 저장했습니다.')};
function page(manage){$('home').hidden=manage;$('sites').hidden=!manage;say('')}
$('manage').onclick=()=>page(true);
$('back').onclick=()=>page(false);
async function add(site){
 if(!site)return say('HTTP 또는 HTTPS 주소를 입력하세요.');
 if(!allowed(site)&&!await chrome.permissions.request({origins:[site+'/*']}))return say('권한 요청이 취소되었습니다.');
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
