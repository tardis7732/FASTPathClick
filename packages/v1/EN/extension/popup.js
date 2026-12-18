const box=document.querySelector('#openFile');
const hint=document.querySelector('#hint');
function render(value){
  box.checked=value;
  hint.textContent=value?'Open all file types. Beware of executables.':'Open the containing folder.';
}
chrome.storage.local.get({openFile:false}).then(({openFile})=>{
  render(openFile);
  box.disabled=false;
});
box.onchange=async()=>{
  const value=box.checked;
  render(value);
  try{await chrome.storage.local.set({openFile:value})}
  catch{render(!value);hint.textContent='Could not save. Please try again.'}
};
