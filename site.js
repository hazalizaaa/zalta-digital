const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
function showMenu(open) {
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
}
toggle.onclick = () => showMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target)) showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape') showMenu(false)});
const art=document.querySelector('aside');
art.onpointermove=e=>{
 if(e.pointerType!=='mouse')return;
 const rect=art.getBoundingClientRect();
 art.style.setProperty('--y',((e.clientX-rect.left)/rect.width-.5)*14+'deg');
 art.style.setProperty('--x',(.5-(e.clientY-rect.top)/rect.height)*10+'deg');
};
art.onpointerleave=()=>art.removeAttribute('style');
