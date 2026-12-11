/* scroll progress + section spy */
(function(){'use strict';
var t=document.querySelector('.js-progress'),spy=document.querySelectorAll('[data-spy]');
function p(){if(!t)return;var h=document.documentElement,c=h.scrollTop||document.body.scrollTop,m=(h.scrollHeight-h.clientHeight)||1;t.style.transform='scaleX('+(c/m).toFixed(4)+')';}
function s(){if(!spy.length)return;var y=window.pageYOffset+120;for(var i=0;i<spy.length;i++){var e=spy[i],n=e.getBoundingClientRect();var top=n.top+y;var bot=top+e.offsetHeight;if(y>=top&&y<bot){e.setAttribute('data-active','1');}else{e.removeAttribute('data-active');}}}
window.addEventListener('scroll',function(){p();s();},{passive:true});
window.addEventListener('resize',p);p();
})();
