/* Small helpers every behaviour module shares. Behaviour runs once per page load, after React has rendered the markup. */
export var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
export function play(v){var p=v.play(); if(p&&p.catch)p.catch(function(){})}

/* the brand ease, cubic-bezier(.22,1,.36,1), as a function GSAP can use */
export function bezier(x1,y1,x2,y2){
    function c(a1,a2){return [3*a1,3*(a2-a1)-3*a1,1-3*a2+3*a1-3*(a2-a1)]}
    var X=c(x1,x2), Y=c(y1,y2);
    function f(k,t){return ((k[2]*t+k[1])*t+k[0])*t}
    return function(x){var t=x;for(var i=0;i<6;i++){var d=(3*X[2]*t+2*X[1])*t+X[0];if(Math.abs(d)<1e-6)break;t-=(f(X,t)-x)/d}return f(Y,Math.min(1,Math.max(0,t)))};
  }
export var EASE=bezier(.22,1,.36,1);
