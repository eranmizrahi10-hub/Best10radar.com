(function(){
  function send(name,p){try{if(window.gtag)window.gtag('event',name,p);else if(window.dataLayer)window.dataLayer.push(Object.assign({event:name},p))}catch(e){}}
  function prov(a){
    var c=a.closest('.list-card,.pop-card,.pick-card,.top2-card,.cta-box,.mid-cta,.sticky-cta,.adv-pick,.rv');
    var n=c&&(c.getAttribute('data-name')||c.getAttribute('data-brand'));
    if(n)return n;
    var im=c&&c.querySelector('img[alt]');if(im&&im.alt&&!/logo$/i.test(im.alt.trim())&&im.alt.length<40)return im.alt.replace(/ logo$/i,'');if(im&&im.alt&&im.alt.length<40)return im.alt.replace(/ logo$/i,'');
    var t=(a.textContent||'').replace(/\s+/g,' ').trim();
    var m=t.match(/^Visit (.+)$/i);if(m&&!/^site$/i.test(m[1]))return m[1];
    try{return new URL(a.href).hostname.replace(/^www\./,'')}catch(e){return t.slice(0,40)}
  }
  function place(a){
    var c=a.closest('.list-card,.pop-card,.top2-grid,.pick-card,.cta-box,.mid-cta,.sticky-cta,.adv-pick,.rv,.hero');
    if(!c)return 'other';
    var k=c.className||'';
    return ['list-card','pop-card','top2-grid','pick-card','cta-box','mid-cta','sticky-cta','adv-pick','rv','hero'].filter(function(x){return k.indexOf(x)>-1})[0]||'other';
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href')||'';
    var base={page_path:location.pathname,provider:prov(a),link_text:(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,60),placement:place(a)};
    if(/^tel:/i.test(h)){send('phone_click',base);return}
    if((a.rel||'').indexOf('sponsored')>-1){base.link_url=a.href;send('affiliate_click',base)}
  },true);
})();
