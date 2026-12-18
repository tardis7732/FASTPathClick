const box=document.querySelector('#openFile');
const hint=document.querySelector('#hint');
function render(value){
  box.checked=value;
  hint.textContent=value?'모든 형식을 열어요. 실행 파일에 주의하세요.':'파일이 있는 폴더를 열어요.';
}
chrome.storage.local.get({openFile:false}).then(({openFile})=>{
  render(openFile);
  box.disabled=false;
});
box.onchange=async()=>{
  const value=box.checked;
  render(value);
  try{await chrome.storage.local.set({openFile:value})}
  catch{render(!value);hint.textContent='저장하지 못했어요. 다시 시도해 주세요.'}
};
