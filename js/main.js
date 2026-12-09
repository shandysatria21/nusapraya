(function(){
var b=document.getElementById('menuBtn'),n=document.getElementById('mainNav');
if(!b||!n)return;
function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o));}
b.addEventListener('click',function(){set(!n.classList.contains('open'));});
n.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();
