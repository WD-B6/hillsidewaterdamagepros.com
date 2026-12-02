(function(){
var nav=document.getElementById('nav');var btn=nav&&nav.querySelector('.menu-toggle');
if(!btn)return;
btn.addEventListener('click',function(){var o=nav.classList.toggle('nav-open');btn.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('nav-open')){nav.classList.remove('nav-open');btn.setAttribute('aria-expanded','false');btn.focus();}});
})();
