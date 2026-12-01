/* Click-to-call numbers. Fill in the numbers from your affiliate program (partner tracking numbers). Empty = not shown. */
window.PHONES = window.PHONES || {"ADT":"","Vivint":""};
(function(){
  var P=window.PHONES, any=false; for(var k in P) if(P[k]) any=true; if(!any) return;
  var st=document.createElement('style');
  st.textContent='.call-link{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:8px;font-size:13px;font-weight:600;color:#0B5F5E;text-decoration:none;background:#fff;border:1.5px solid #0E7C7B;border-radius:7px;padding:6px 10px;white-space:nowrap}@media (hover:hover){.call-link:hover{background:#EAF5F4}}.call-link svg{flex:none}.pop-call{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:8px;font-size:14px;font-weight:600;color:#0B5F5E;text-decoration:none}';
  document.head.appendChild(st);
  var ic='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z"/></svg>';
  function link(cls,num){var a=document.createElement('a');a.className=cls;a.href='tel:'+num.replace(/[^+\d]/g,'');a.innerHTML=ic+'<span>'+num+'</span>';a.setAttribute('aria-label','Call '+num);return a}
  document.querySelectorAll('.list-card').forEach(function(c){
    var n=c.querySelector('.prov-name'); if(!n) return; var num=P[n.textContent.trim()]; if(!num) return;
    var cta=c.querySelector('a.cta'); if(cta){cta.insertAdjacentElement('afterend',link('call-link',num));var sc=c.querySelector('.score-col');if(sc)sc.classList.add('has-call')}
  });
  var pop=document.querySelector('.pop-card .pop-brand span'), pb=document.querySelector('.pop-btns');
  if(pop&&pb&&P[pop.textContent.trim()]) pb.insertAdjacentElement('afterend',link('pop-call',P[pop.textContent.trim()]));
})();
