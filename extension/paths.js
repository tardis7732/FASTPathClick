const broad=['https://*/*','http://*/*'];
const builtins=['https://chat.google.com','https://mail.google.com'];
const defaults={highlight:'green',openFile:false,everywhere:false,liveAll:false,sites:builtins,live:builtins};
function siteOf(value){
 try{const u=new URL(value);if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.hostname.includes('*')||u.hostname.includes(':'))return '';return u.protocol+'//'+u.hostname}catch{return ''}
}
function matchesSite(url,s){const site=siteOf(url);return !!site&&(s.everywhere||s.sites.includes(site))}
function driveOf(p){return p.startsWith('\\\\')?'UNC':p[0].toUpperCase()}

function normalizePath(raw){
 let p=raw;
 if(/^file:\/\//i.test(p)){
  try{p=decodeURIComponent(p.slice(7))}catch{return}
  p=p.replace(/^localhost\//i,'/');
  if(/^\/+[a-z]:[\\/]/i.test(p))p=p.replace(/^\/+/,'');
  else if(!/^[a-z]:/i.test(p))p='\\\\'+p.replace(/^\/+/,'');
 }
 p=p.replaceAll('/','\\');
 if(/^\\\\\?\\unc\\/i.test(p))p='\\\\'+p.slice(8);
 else if(/^\\\\\?\\[a-z]:\\/i.test(p))p=p.slice(4);
 const unc=p.startsWith('\\\\');
 p=(unc?'\\\\':'')+p.slice(unc?2:0).replace(/\\+/g,'\\');
 if(!/^(?:[a-z]:\\|\\\\[\w가-힣][\w가-힣.-]*\\[^\\]+)/i.test(p))return;
 if(/[<>:"|?*\x00-\x1f\p{Cf}]/u.test(p.slice(unc?0:2))||/\\\.{1,2}(\\|$)/.test(p))return;
 return p;
}
function parsePaths(text){
 const start=/(?<![\w:/\\])(?:file:\/\/(?=[^ \r\n]+)|(?:\\\\\?\\)?[a-z]:[\\/]|\\\\(?:\?\\UNC\\)?[\w가-힣][\w가-힣.-]*\\|\/\/[\w가-힣.-]+\/)/gi;
 const matches=[...text.matchAll(start)],out=[];
 const pairs={'"':'"',"'":"'",'“':'”','‘':'’','(' :')','[':']','<':'>','「':'」','《':'》','{':'}','\x60':'\x60'};
 for(let i=0;i<matches.length;i++){
  const m=matches[i],a=m.index,prev=text[a-1],close=pairs[prev];
  let tail=text.slice(a+m[0].length,matches[i+1]?.index).split(/[\n\r\t<>|"“”]/)[0];
  if(close&&tail.includes(close)){
   let depth=1;
   for(let j=0;j<tail.length;j++){
    if(tail[j]===close&&!--depth){tail=tail.slice(0,j);break}
    if(tail[j]===prev)depth++;
   }
  }else if(!close){
   tail=tail.split(/\s+(?:[-–—→]|\/\/|#)\s+|[,;]\s+/)[0].replace(/[\s,;.!。]+$/u,'');
   for(const [l,r] of [['(',')'],['[',']'],['{','}']])if(tail.endsWith(r)&&tail.split(r).length>tail.split(l).length)tail=tail.slice(0,-1);
  }
  let raw=(m[0]+tail).trimEnd();
  if(!close&&i+1<matches.length)raw=raw.replace(/[,;]+$/,'').trimEnd();
  const path=normalizePath(raw);
  if(path)out.push({a,b:a+raw.length,path});
 }
 return out;
}

function isLive(s){return s.liveAll||s.live.includes(siteOf(location.href))}
