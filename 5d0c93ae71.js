/* date + duration formatting helpers */
var DateKit={pad:function(n){return n<10?'0'+n:''+n;},
iso:function(d){d=d||new Date();return d.getFullYear()+'-'+this.pad(d.getMonth()+1)+'-'+this.pad(d.getDate());},
long:function(d){var m=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];return d.getDate()+' '+m[d.getMonth()]+' '+d.getFullYear();},
diff:function(a,b){var ms=Math.abs(b-a);var h=Math.floor(ms/36e5);var d=Math.floor(h/24);return {days:d,hours:h%24,minutes:Math.floor(ms/6e4)%60};}};
