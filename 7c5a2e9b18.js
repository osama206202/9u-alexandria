/* number counter for stat blocks */
function countUp(el,to,dur){dur=dur||1200;var from=0,t0=null;
function step(ts){if(!t0)t0=ts;var k=Math.min(1,(ts-t0)/dur);var e=1-Math.pow(1-k,3);
el.textContent=Math.round(from+(to-from)*e).toLocaleString('ar-EG');if(k<1)requestAnimationFrame(step);}
requestAnimationFrame(step);}
