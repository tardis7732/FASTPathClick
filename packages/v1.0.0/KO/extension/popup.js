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
 catch{paint(s.highlight);say('저장하지 못했어요. 다시 시도해 주세요.')}
};
async function render(){
 s=await chrome.storage.local.get(defaults);
 grants=(await chrome.permissions.getAll()).origins||[];
 paint(s.highlight);
 $('openFile').checked=s.openFile;
 $('hint').textContent=s.openFile?'모든 형식을 열어요. 실행 파일에 주의하세요.':'파일이 있는 폴더를 열어요.';
 $('liveAll').checked=s.liveAll;
 $('liveHint').textContent=s.liveAll?'적용 중인 모든 사이트를 계속 감지해요.':'실시간을 켠 사이트만 계속 감지해요.';
 $('all').checked=s.everywhere;
 $('scopeHint').textContent=s.everywhere?'모든 사이트에서 경로를 찾아요.':'등록한 사이트에서만 경로를 찾아요.';
 $('note').textContent=s.liveAll?'전체 실시간 감지를 끄면 개별 설정이 적용돼요. 내용이 자주 바뀌는 페이지는 느려질 수 있어요.':'새 경로를 실시간으로 찾아요. 내용이 자주 바뀌는 페이지는 느려질 수 있어요.';
 $('grant').hidden=!s.everywhere||broad.every(x=>grants.includes(x));
 $('count').textContent=s.sites.length;
 $('current').textContent=current.replace(/^https:\/\//,'')||'이 페이지는 등록할 수 없습니다.';
 $('add').disabled=!current||s.sites.includes(current);
 $('add').textContent=s.sites.includes(current)?'등록됨':'현재 사이트 추가';
 $('current').title=current;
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
  live.setAttribute('role','switch');label.append(live);row.append(label);
  function button(label,act){
   const b=document.createElement('button');b.onclick=act;b.setAttribute('aria-label',site+' '+label);b.title=label;
   if(label==='삭제'){
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M9 6V3h6v3M6 6l1 14h10l1-14M10 10v6m4-6v6"/></svg>';row.append(b);
   }else{b.textContent=label;name.append(b)}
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
$('all').onchange=()=>run($('all').checked?allSites:async()=>{
 await save({everywhere:false});
 const origins=broad.filter(x=>grants.includes(x));
 if(origins.length)await chrome.permissions.remove({origins});
 if(s.sites.length)say('사이트 관리에서 권한을 확인하고 페이지를 새로고침하세요.');
});
$('openFile').onchange=async()=>{await save({openFile:$('openFile').checked});await render()};
$('liveAll').onchange=async()=>{await save({liveAll:$('liveAll').checked});await render();say('실시간 설정을 저장했습니다.')};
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
