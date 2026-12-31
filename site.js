const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
function showMenu(open) {
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
}
toggle.onclick = () => showMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target)) showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape') showMenu(false)});
