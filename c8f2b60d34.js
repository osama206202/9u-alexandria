/* minimal lazy image loader with fade-in */
(function(){'use strict';
function load(img){var src=img.getAttribute('data-lazy');if(!src)return;var p=new Image();p.onload=function(){img.src=src;img.classList.add('is-loaded');img.removeAttribute('data-lazy');};p.src=src;}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){load(e.target);io.unobserve(e.target);}});},{rootMargin:'180px'}):null;
function scan(){var l=document.querySelectorAll('img[data-lazy]');for(var i=0;i<l.length;i++){if(io){io.observe(l[i]);}else{load(l[i]);}}}
if(document.readyState!=='loading'){scan();}else{document.addEventListener('DOMContentLoaded',scan);}
})();
