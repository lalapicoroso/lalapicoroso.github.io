/* v1: replace arrow glyphs (which phones may draw as emoji) with inline SVG arrows */
(function(){
var RE=/[\u2190\u2191\u2192\u2193\u2196\u2197\u2198\u2199]/;
var ROT={'\u2192':0,'\u2197':-45,'\u2191':-90,'\u2196':-135,'\u2190':180,'\u2199':135,'\u2193':90,'\u2198':45};
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,TITLE:1,NOSCRIPT:1,SVG:1};
function mk(ch){var s=document.createElement('span');s.className='arr';s.setAttribute('aria-hidden','true');
s.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate('+ROT[ch]+'deg)"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"/></svg>';return s}
function fix(root){
var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode;if(!p||SKIP[p.nodeName.toUpperCase()]||(p.closest&&p.closest('.arr')))return NodeFilter.FILTER_REJECT;return RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
var list=[],n;while(n=w.nextNode())list.push(n);
list.forEach(function(t){var parts=t.nodeValue.split(/([\u2190\u2191\u2192\u2193\u2196\u2197\u2198\u2199])/);var f=document.createDocumentFragment();
parts.forEach(function(x){if(!x)return;if(x.length===1&&ROT.hasOwnProperty(x))f.appendChild(mk(x));else f.appendChild(document.createTextNode(x))});
t.parentNode.replaceChild(f,t)})}
var busy=false;function run(){if(busy)return;busy=true;try{fix(document.body)}finally{busy=false}}
run();
var t=null;new MutationObserver(function(){if(busy)return;clearTimeout(t);t=setTimeout(run,30)}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
