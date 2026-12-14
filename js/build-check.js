/* Self-correcting build check.
   The document carries its build id in data-build; version.json carries the live
   one. When they differ, replace the URL with the same page plus ?b=<live build>,
   so the browser has to fetch a document it has never cached. */
(function(){
  var el=document.getElementById('build-check');
  if(!el) return;
  var mine=el.getAttribute('data-build')||'';
  var q=location.search||'';
  if(mine && q.indexOf('b='+mine)>=0) return;      /* already reloaded for this build */
  fetch('/version.json?cb='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(v){
    if(!v||!v.build||v.build===mine) return;
    if(q.indexOf('b='+v.build)>=0) return;          /* tried this one already */
    var sep=q?'&':'?';
    location.replace(location.pathname+q+sep+'b='+v.build+(location.hash||''));
  }).catch(function(){});
})();
