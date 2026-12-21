const dialog=document.getElementById('work-dialog');
const dialogTitle=document.getElementById('dialog-title');
const dialogPlaceholder=document.getElementById('dialog-placeholder');
document.querySelectorAll('.work-tile').forEach((tile,index)=>tile.addEventListener('click',()=>{
  dialogTitle.textContent=tile.dataset.title;
  dialogPlaceholder.textContent=String(index+1).padStart(2,'0');
  dialog.showModal();
}));
document.getElementById('dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
const demoCard=document.getElementById('demo-card');
const demoTitle=document.getElementById('demo-title');
const demoState=document.getElementById('demo-state');
const demoAction=document.getElementById('demo-action');
const states={
  default:{title:'A new life for good things.',description:'Available component state',action:'Explore',className:''},
  saved:{title:'A new life for good things.',description:'Saved to your favorites',action:'Saved',className:'is-saved'},
  disabled:{title:'A new life for good things.',description:'This action is currently unavailable',action:'Unavailable',className:'is-disabled'}
};
document.querySelectorAll('.demo-choice').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.demo-choice').forEach(item=>item.classList.toggle('is-active',item===button));
  const state=states[button.dataset.variant];
  demoCard.className='demo-card '+state.className;
  demoTitle.textContent=state.title;
  demoState.textContent=state.description;
  demoAction.textContent=state.action;
  demoAction.disabled=button.dataset.variant==='disabled';
}));
document.getElementById('noiseCanvas')?.remove();
