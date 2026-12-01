/* Click-to-call numbers. Fill in the numbers from your affiliate program (partner tracking numbers). Empty = not shown. */
window.PHONES = window.PHONES || {"ADT":"","Vivint":""};
/* Call-center hours per provider (only providers with verified hours show "Open now").
   tz = IANA time zone; days: 0=Sun..6=Sat, [open hour, close hour] in 24h; "24/7" = always open. */
window.PHONE_HOURS = window.PHONE_HOURS || {
  "Choice Home Warranty":{tz:"America/New_York",d:{1:[8,19],2:[8,19],3:[8,19],4:[8,19],5:[8,19],6:[9,18]}},
  "First American Home Warranty":"24/7"
};
(function(){
  var P=window.PHONES, any=false; for(var k in P) if(P[k]) any=true; if(!any) return;
  var st=document.createElement('style');
  st.textContent='.call-link{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:8px;font-size:13px;font-weight:700;color:#fff;text-decoration:none;background:#0E7C7B;border:1.5px solid #0E7C7B;border-radius:7px;padding:8px 10px;white-space:nowrap;box-shadow:0 2px 0 rgba(0,60,60,.25)}@media (hover:hover){.call-link:hover{background:#0B6665}}.call-link svg{flex:none}.pop-btns .pop-call{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;font-size:15px;font-weight:700;color:#fff;background:#0E7C7B;border:2px solid #0E7C7B;border-radius:8px;text-decoration:none;box-shadow:0 2px 0 rgba(0,60,60,.25)}.pop-btns:has(.pop-call) .pop-btn.fill{background:#fff;color:#0E7C7B;box-shadow:none}.pop-btns:has(.pop-call) .pop-btn.fill::after{content:none}';
  st.textContent+='.call-status{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:6px;font-size:12.5px;color:#10161C}.call-status i{width:8px;height:8px;border-radius:50%;background:#2E9E4F;flex:none}.call-status.off i{background:#9AA3AA}.call-status.off{color:#5B6670}.pop-status{width:50%;margin:6px 0 0 auto;font-size:13px}@media (max-width:560px){.list-card .score-col.has-call .call-status{grid-column:2;grid-row:5;justify-self:center}}';
  document.head.appendChild(st);
  var ic='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z"/></svg>';
  function link(cls,num){var a=document.createElement('a');a.className=cls;a.href='tel:'+num.replace(/[^+\d]/g,'');a.innerHTML=ic+'<span>'+num+'</span>';a.setAttribute('aria-label','Call '+num);return a}
  function isOpen(h){if(h==='24/7')return true;try{var f=new Intl.DateTimeFormat('en-US',{timeZone:h.tz,weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()),o={};f.forEach(function(x){o[x.type]=x.value});var dn={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday],hr=(+o.hour%24)+(+o.minute)/60,r=h.d[dn];return !!r&&hr>=r[0]&&hr<r[1]}catch(e){return null}}
  function status(name,extra){var h=window.PHONE_HOURS[name];if(!h)return null;var o=isOpen(h);if(o===null)return null;var s=document.createElement('div');s.className='call-status'+(o?'':' off')+(extra?' '+extra:'');s.innerHTML='<i></i><span>'+(o?'Open now':'Closed now')+'</span>';return s}
  document.querySelectorAll('.list-card').forEach(function(c){
    var n=c.querySelector('.prov-name'); if(!n) return; var num=P[n.textContent.trim()]; if(!num) return;
    var cta=c.querySelector('a.cta'); if(cta){var cl=link('call-link',num);cta.insertAdjacentElement('afterend',cl);var ss=status(n.textContent.trim());if(ss)cl.insertAdjacentElement('afterend',ss);var sc=c.querySelector('.score-col');if(sc)sc.classList.add('has-call')}
  });
  var pop=document.querySelector('.pop-card .pop-brand span'), pb=document.querySelector('.pop-btns');
  if(pop&&pb&&P[pop.textContent.trim()]) {pb.appendChild(link('pop-call',P[pop.textContent.trim()]));var ps=status(pop.textContent.trim(),'pop-status');if(ps)pb.insertAdjacentElement('afterend',ps)}
})();
