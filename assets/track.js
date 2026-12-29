/* Medição e cookies. Nada é carregado sem consentimento.
   Para ativar: preencher os IDs abaixo (Google Analytics 4 e/ou Meta Pixel). */
(function(){
  var CFG={ga4:'',metaPixel:''};
  var KEY='lo_consent',loaded=false;
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function put(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function load(){
    if(loaded)return;loaded=true;
    if(CFG.ga4){
      var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(CFG.ga4);document.head.appendChild(s);
      window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
      gtag('js',new Date());gtag('config',CFG.ga4,{anonymize_ip:true});
    }
    if(CFG.metaPixel){
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init',CFG.metaPixel);fbq('track','PageView');
    }
  }
  function track(name,p){
    if(!loaded)return;
    if(window.gtag&&CFG.ga4)gtag('event',name,p||{});
    if(window.fbq&&CFG.metaPixel&&name==='whatsapp_click')fbq('track','Contact');
  }
  /* cliques no WhatsApp (botões, cards, triagem e botão flutuante) */
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
    if(!a||a.hasAttribute('data-dev')||a.href.indexOf('wa.me/')<0)return;
    var sec=a.closest('section,header,footer');
    track('whatsapp_click',{link_location:a.classList.contains('fab')?'botao_flutuante':(sec?(sec.id||sec.tagName.toLowerCase()):'pagina'),page_path:location.pathname});
  },true);
  /* aviso de cookies */
  var st=document.createElement('style');
  st.textContent='.ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:120;max-width:560px;padding:20px 22px;border-radius:20px;background:rgba(10,17,40,.94);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border:1px solid rgba(197,160,89,.4);color:#dfe3ee;font:400 14.5px/1.6 Outfit,system-ui,sans-serif;box-shadow:0 30px 60px -30px rgba(0,0,0,.6)}.ck p{margin:0 0 14px}.ck a{color:#d6b26a}.ck .r{display:flex;gap:10px;flex-wrap:wrap}.ck button{font:500 14px/1 Outfit,system-ui,sans-serif;padding:12px 20px;border-radius:999px;cursor:pointer;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff}.ck button.y{background:#C5A059;border-color:#C5A059;color:#0A1128}.ck button:focus-visible{outline:2px solid #d6b26a;outline-offset:2px}@media(min-width:700px){.ck{left:24px;right:auto;bottom:24px}}';
  document.head.appendChild(st);
  function banner(){
    if(document.getElementById('ck'))return;
    var d=document.createElement('div');d.className='ck';d.id='ck';d.setAttribute('role','dialog');d.setAttribute('aria-label','Aviso de cookies');
    d.innerHTML='<p>Usamos cookies de medição para entender como o site é usado e melhorá-lo. Eles só são ativados se você aceitar. Veja a <a href="privacidade.html">Política de Privacidade</a>.</p><div class="r"><button class="y" type="button" data-v="yes">Aceitar</button><button type="button" data-v="no">Recusar</button></div>';
    d.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;put(v);d.remove();if(v==='yes')load()});
    document.body.appendChild(d);
  }
  document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('[data-cookies]');if(c){e.preventDefault();banner()}});
  var on=!!(CFG.ga4||CFG.metaPixel),c=get();
  if(c==='yes')load();
  else if(!c&&(on||/[?&]cookies\b/.test(location.search)))banner();
})();
