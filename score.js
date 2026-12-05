(function(){
var SEL='.score,.pop-score,.t2-score';
var css='.sc-i{cursor:pointer}.sc-i::after{content:"i";display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;margin-left:5px;border:1px solid currentColor;border-radius:50%;font:600 9px/1 "IBM Plex Sans",sans-serif;opacity:.55;vertical-align:middle;position:relative;top:-1px}'+
'.sc-m{position:fixed;inset:0;z-index:200;background:rgba(10,14,18,.6);display:none;align-items:center;justify-content:center;padding:16px}.sc-m.open{display:flex}'+
'.sc-b{background:#fff;color:#10161C;max-width:460px;width:100%;max-height:88vh;overflow:auto;border-radius:12px;padding:26px 24px 22px;position:relative;font-family:"IBM Plex Sans",sans-serif;font-size:14.5px;line-height:1.55;box-shadow:0 20px 60px rgba(0,0,0,.35)}'+
'.sc-b h3{font-family:"Newsreader",serif;font-weight:500;font-size:23px;margin:0 0 8px}.sc-b p{margin:0 0 10px;color:#2A333B}.sc-b ul{margin:0 0 12px;padding-left:18px;color:#2A333B}.sc-b li{margin-bottom:4px}'+
'.sc-b .sc-n{font-size:13px;color:#5B6570;border-top:1px solid #E1DFD6;padding-top:10px;margin-top:6px}.sc-b a{color:#0B5F5E}'+
'.sc-x{position:absolute;top:10px;right:12px;background:none;border:0;font-size:26px;line-height:1;cursor:pointer;color:#10161C;padding:4px 8px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var m=document.createElement('div');m.className='sc-m';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','How we score');
m.innerHTML='<div class="sc-b"><button class="sc-x" aria-label="Close">&times;</button><h3>How we score</h3>'+
'<p>Each score is our editorial assessment of a provider, based on public information from the provider and independent reviews. Depending on the category, we weigh:</p>'+
'<ul><li>Price and fees</li><li>Contract terms and flexibility</li><li>Features, equipment or coverage</li><li>Guarantees and cancellation options</li><li>Customer support</li></ul>'+
'<p>Scores are an opinion, not a lab measurement, and they are not calculated from visitor or click data.</p>'+
'<p class="sc-n">Best Radar earns affiliate commissions from some providers, which can affect which providers are listed and in what order. See our <a href="advertising-disclosure.html">advertising disclosure</a> and <a href="about.html">About page</a>.</p></div>';
document.body.appendChild(m);
function close(){m.classList.remove('open')}
m.addEventListener('click',function(e){if(e.target===m||e.target.className==='sc-x')close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
function mark(){document.querySelectorAll(SEL).forEach(function(el){if(!el.classList.contains('sc-i')){el.classList.add('sc-i');el.setAttribute('role','button');el.setAttribute('tabindex','0');el.setAttribute('aria-label','How we score')}})}
mark();
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest(SEL);if(t&&!e.target.closest('a')){m.classList.add('open')}});
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('sc-i')){e.preventDefault();m.classList.add('open')}});
})();
