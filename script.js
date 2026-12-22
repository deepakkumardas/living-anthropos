const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav-item>a').forEach(link=>link.addEventListener('click',e=>{
  if(window.matchMedia('(max-width:760px)').matches && link.parentElement.querySelector('.dropdown')){
    e.preventDefault();link.parentElement.classList.toggle('expanded');
  }
}));
document.querySelectorAll('.dropdown a').forEach(a=>a.addEventListener('click',()=>{if(window.matchMedia('(max-width:760px)').matches){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}}));
document.getElementById('year').textContent=new Date().getFullYear();
