/* Radar match advisor: compact guided questions inside the provider list. Config: window.ADVISOR */
(function(){
  var C = window.ADVISOR; if(!C) return;
  var css = '.adv{margin:14px 0;background:#EAF5F4;border:1px solid #BFE0DD;border-radius:14px;font-family:"IBM Plex Sans",sans-serif;color:#10161C;overflow:hidden}'
  +'.adv *{box-sizing:border-box}'
  +'.adv-bar{display:flex;align-items:center;gap:12px;padding:12px 14px;flex-wrap:wrap}'
  +'.adv-ic{width:36px;height:36px;border-radius:50%;background:#0E7C7B;color:#fff;display:flex;align-items:center;justify-content:center;flex:none}'
  +'.adv-tx{flex:1;min-width:180px;font-size:14px;line-height:1.4}.adv-tx b{display:block;font-size:15px;margin-bottom:1px}'
  +'.adv-go{background:#0E7C7B;color:#fff;border:0;border-radius:8px;padding:9px 16px;font:600 14px "IBM Plex Sans",sans-serif;cursor:pointer;box-shadow:0 2px 0 rgba(0,60,60,.25)}'
  +'@media (hover:hover){.adv-go:hover{background:#0B6B6A}}'
  +'.adv-body{padding:12px 14px 14px;border-top:1px solid #BFE0DD;background:#fff}'
  +'.adv-prog{display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#5B666E;margin-bottom:8px}'
  +'.adv-dots{display:flex;gap:4px}.adv-dots i{width:22px;height:4px;border-radius:2px;background:#D5E5E3}.adv-dots i.on{background:#0E7C7B}'
  +'.adv-q{background:#EAF5F4;border-radius:12px 12px 12px 2px;padding:10px 12px;font-size:15px;font-weight:600;margin-bottom:10px;max-width:92%}'
  +'.adv-opts{display:flex;flex-wrap:wrap;gap:8px}'
  +'.adv-opt{background:#fff;border:1.5px solid #0E7C7B;color:#0B5F5E;border-radius:99px;padding:8px 14px;font:500 14px "IBM Plex Sans",sans-serif;cursor:pointer}'
  +'.adv-opt:focus{outline:none}.adv-opt:focus-visible{outline:2px solid #0E7C7B;outline-offset:2px}@media (hover:hover){.adv-opt:hover{background:#0E7C7B;color:#fff}}.adv-opt:active{background:#0E7C7B;color:#fff}'
  +'.adv-ln{background:none;border:0;color:#5B666E;font-size:12.5px;text-decoration:underline;cursor:pointer;padding:6px 0 0}'
  +'.adv-typing{display:inline-flex;gap:4px;padding:10px 12px;background:#EAF5F4;border-radius:12px}.adv-typing i{width:6px;height:6px;border-radius:50%;background:#0E7C7B;animation:advb 1s infinite}.adv-typing i:nth-child(2){animation-delay:.15s}.adv-typing i:nth-child(3){animation-delay:.3s}@keyframes advb{0%,60%,100%{opacity:.3}30%{opacity:1}}'
  +'.adv-res-h{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#0B5F5E;font-weight:700;margin-bottom:6px}'
  +'.adv-pick{display:flex;align-items:center;gap:12px;margin-bottom:8px}.adv-pick img{height:40px;max-width:110px;object-fit:contain}'
  +'.adv-mono{width:40px;height:40px;border-radius:9px;background:#10161C;color:#E1962E;display:flex;align-items:center;justify-content:center;font:600 20px Newsreader,serif}'
  +'.adv-name{font:600 20px Newsreader,serif}.adv-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.adv-sc{margin-left:auto;text-align:center;font-weight:600;font-size:22px;line-height:1}.adv-sc small{display:block;font-size:11px;font-weight:400;color:#5B666E;margin-top:2px}'
  +'.adv-why{margin:6px 0 10px;padding:0;list-style:none;font-size:13.5px;line-height:1.5}.adv-why li{padding-left:16px;position:relative;margin-bottom:2px}.adv-why li:before{content:"\\2713";position:absolute;left:0;color:#0E7C7B;font-weight:700}'
  +'.adv-cta{display:block;text-align:center;background:#0E7C7B;color:#fff;font-weight:600;font-size:15px;border-radius:8px;padding:11px 12px;text-decoration:none;box-shadow:0 2px 0 rgba(0,60,60,.25)}'
  +'@media (hover:hover){.adv-cta:hover{background:#0B6B6A}}'
  +'.adv-sub{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12.5px;color:#5B666E;margin-top:8px}'
  +'.adv-sub button{background:none;border:0;color:#0B5F5E;text-decoration:underline;cursor:pointer;font:inherit;padding:0}'
  +'.adv-note{font-size:11px;color:#8a949b;margin-top:6px}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var host = document.createElement('div'); host.className='adv'; host.setAttribute('aria-live','polite');
  var cards = document.querySelectorAll('#compare .list-card');
  var after = cards[(C.after||2)-1];
  if(!after) return; after.parentNode.insertBefore(host, after.nextSibling);

  var ans=[], step=0, SP='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8zM19 14l.9 2.6L22.5 17.5l-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9z"/></svg>';
  function h(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
  function intro(){
    step=0;ans=[];host.innerHTML='';
    var b=h('div','adv-bar');
    b.innerHTML='<span class="adv-ic">'+SP+'</span><div class="adv-tx"><b>'+C.title+'</b>'+C.sub+'</div>';
    var g=h('button','adv-go');g.textContent='Find my match';g.onclick=function(){ask()};b.appendChild(g);host.appendChild(b);
  }
  function shell(){
    host.innerHTML='';
    var b=h('div','adv-bar');b.innerHTML='<span class="adv-ic">'+SP+'</span><div class="adv-tx"><b>'+C.title+'</b></div>';host.appendChild(b);
    var body=h('div','adv-body');host.appendChild(body);return body;
  }
  function ask(){
    var body=shell(), q=C.questions[step];
    var p=h('div','adv-prog');p.innerHTML='<span>Question '+(step+1)+' of '+C.questions.length+'</span>';
    var d=h('div','adv-dots');C.questions.forEach(function(_,i){var x=document.createElement('i');if(i<=step)x.className='on';d.appendChild(x)});p.appendChild(d);body.appendChild(p);
    var qq=h('div','adv-q');qq.textContent=q.q;body.appendChild(qq);
    var o=h('div','adv-opts');
    q.opts.forEach(function(op,i){var bt=h('button','adv-opt');bt.textContent=op.t;bt.onclick=function(){bt.blur();ans[step]=i;step++;step<C.questions.length?ask():think()};o.appendChild(bt)});
    body.appendChild(o);
    var bk=h('button','adv-ln');bk.textContent=step?'Back':'Cancel';bk.onclick=function(){if(step){step--;ask()}else intro()};body.appendChild(bk);
  }
  function think(){var body=shell();var t=h('div','adv-typing');t.innerHTML='<i></i><i></i><i></i>';body.appendChild(t);setTimeout(result,700)}
  function rowVal(label,name){var rs=window.COMPARE_ROWS||[];for(var i=0;i<rs.length;i++)if(rs[i].label===label)return rs[i].v[name]}
  function result(){
    var sc={};C.order.forEach(function(n,i){sc[n]=(C.order.length-i)*(C.rankBonus||0.15)});
    ans.forEach(function(a,qi){var s=C.questions[qi].opts[a].s||{};for(var n in s)sc[n]=(sc[n]||0)+s[n]});
    var rank=C.order.slice().sort(function(a,b){return sc[b]-sc[a]});
    var best=rank[0], alt=rank[1];
    var body=shell();
    var hd=h('div','adv-res-h');hd.textContent='Your best match';body.appendChild(hd);
    var pk=h('div','adv-pick');
    var L=(window.LOGOS||{})[best];
    if(L){var im=document.createElement('img');im.src=L;im.alt=best+' logo';im.onerror=function(){var m=h('div','adv-mono');m.textContent=best.charAt(0);pk.replaceChild(m,im);var q=pk.querySelector('.adv-name');if(q)q.className='adv-name'};pk.appendChild(im)}else{var m=h('div','adv-mono');m.textContent=best.charAt(0);pk.appendChild(m)}
    var nm=h('div','adv-name'+(L?' adv-sr':''));nm.textContent=best;pk.appendChild(nm);
    var s=(C.scores||{})[best];if(s){var sd=h('div','adv-sc');sd.innerHTML=s+'<small>Score</small>';pk.appendChild(sd)}
    body.appendChild(pk);
    var ul=h('ul','adv-why');var items=[];
    if(C.why&&C.why[best])items.push(C.why[best]);
    (C.facts||[]).forEach(function(f){var v=rowVal(f.label,best);if(v&&v!=='no'&&v!=='yes')items.push(f.text.replace('{v}',v))});
    items.slice(0,4).forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li)});body.appendChild(ul);
    var a=h('a','adv-cta');a.textContent='Visit '+best+' →';var u=(window.AFFILIATE_LINKS||{})[best]||'#';a.href=u;a.target='_blank';a.rel='sponsored nofollow noopener';body.appendChild(a);
    var sub=h('div','adv-sub');var l=h('span');l.textContent='Runner-up: '+alt;sub.appendChild(l);
    var r=h('button');r.textContent='Start over';r.onclick=intro;sub.appendChild(r);body.appendChild(sub);
    var n=h('div','adv-note');n.textContent='Based on your answers and our scores. Confirm current terms on the provider’s site.';body.appendChild(n);
  }
  intro();
})();
