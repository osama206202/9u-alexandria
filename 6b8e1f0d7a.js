/* cookie notice */
(function(){'use strict';
var KEY='site_consent_v1';var el=document.getElementById('cookieBar');
if(!el)return;
try{if(localStorage.getItem(KEY)){el.hidden=true;return;}}catch(e){}
el.hidden=false;
var b=el.querySelector('[data-accept]');
if(b){b.addEventListener('click',function(){try{localStorage.setItem(KEY,'1');}catch(e){}el.hidden=true;});}
})();
