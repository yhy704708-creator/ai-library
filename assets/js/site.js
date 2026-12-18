/* Core NN — site shell: language, theme, header, footer, docs */
(function(){
  var LS_LANG='cnn.lang', LS_THEME='cnn.theme';
  var LANGS=['en','ar','fr','zh'];
  var REPO='https://github.com/yhy704708-creator/ai-library';
  function pick(){
    var s=localStorage.getItem(LS_LANG);
    if(s&&LANGS.indexOf(s)>-1) return s;
    var n=(navigator.language||'en').slice(0,2).toLowerCase();
    if(n==='ar')return 'ar'; if(n==='fr')return 'fr'; if(n==='zh')return 'zh'; return 'en';
  }
  var lang=pick();
  window.CNN={ lang:lang, t:function(){ return I18N[lang]; } };

  function applyTheme(th){
    document.documentElement.setAttribute('data-theme', th||'dark');
    localStorage.setItem(LS_THEME, th||'dark');
    var b=document.getElementById('themeBtn');
    if(b) b.innerHTML = (th==='light') ? sun() : moon();
  }
  function sun(){return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>';}
  function moon(){return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';}
  function ghIcon(){return '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>';}
  function chev(){return '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>';}

  function header(active){
    var t=I18N[lang];
    var links=[
      ['docs', t.nav.docs, '/docs/'],
      ['playground', t.nav.playground, '/playground/'],
      ['api', t.nav.api, '/api/'],
      ['examples', t.nav.examples, '/examples/'],
      ['changelog', t.nav.changelog, '/changelog/']
    ];
    var nav=links.map(function(l){return '<a href="'+l[2]+'"'+(active===l[0]?' class="on"':'')+'>'+l[1]+'</a>';}).join('');
    var langItems=LANGS.map(function(k){return '<button data-lang="'+k+'" class="'+(k===lang?'on':'')+'"><span>'+I18N[k].name+'</span><span class="mono">'+k.toUpperCase()+'</span></button>';}).join('');
    return '<div class="hd"><div class="wrap hd-in">'
      +'<a class="brand" href="/"><span class="mark">NN</span>Core NN<small>v0.4</small></a>'
      +'<nav class="nav">'+nav+'</nav>'
      +'<div class="hd-end">'
        +'<div class="lang"><button class="lang-btn" id="langBtn" aria-label="'+t.language+'">'+I18N[lang].name+chev()+'</button><div class="lang-menu" id="langMenu">'+langItems+'</div></div>'
        +'<button class="icon-btn" id="themeBtn" aria-label="'+t.theme+'"></button>'
        +'<a class="btn btn-ghost btn-sm" href="'+REPO+'" target="_blank" rel="noopener">'+ghIcon()+' GitHub</a>'
        +'<a class="btn btn-primary btn-sm" href="/docs/">'+t.getStarted+'</a>'
        +'<button class="icon-btn burger" id="burger" aria-label="'+t.menu+'"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>'
      +'</div></div>'
      +'<div class="mnav" id="mnav">'+links.map(function(l){return '<a href="'+l[2]+'">'+l[1]+'</a>';}).join('')+'<a href="'+REPO+'" target="_blank" rel="noopener">GitHub</a></div>'
      +'</div>';
  }
  function footer(){
    var t=I18N[lang];
    return '<footer class="ft"><div class="wrap"><div class="ft-in">'
      +'<div><a class="brand" href="/"><span class="mark">NN</span>Core NN</a><p style="margin-top:10px;font-size:13.5px;max-width:34ch">'+t.hero.lead.split('. ')[0]+'.</p></div>'
      +'<div><h5>'+t.ft.product+'</h5><a href="/">'+t.home.start+'</a><a href="/playground/">'+t.nav.playground+'</a><a href="/changelog/">'+t.nav.changelog+'</a></div>'
      +'<div><h5>'+t.ft.docs+'</h5><a href="/docs/">'+t.docs.h+'</a><a href="/docs/?p=quickstart">'+((window.DOCS&&DOCS[2])?DOCS[2].title[lang]:'Quick Start')+'</a><a href="/api/">'+t.nav.api+'</a><a href="/examples/">'+t.nav.examples+'</a></div>'
      +'<div><h5>'+t.ft.res+'</h5><a href="'+REPO+'" target="_blank" rel="noopener">GitHub</a><a href="/core-nn.js" download>core-nn.js</a><a href="/README.md">README</a></div>'
      +'</div><div class="ft-btm"><span>'+t.ft.rights+'</span><span>'+t.ft.made+'</span></div></div></footer>';
  }
  function mount(){
    var h=document.getElementById('hd'); if(h) h.outerHTML=header(document.body.dataset.nav||'');
    var f=document.getElementById('ft'); if(f) f.outerHTML=footer();
    applyTheme(localStorage.getItem(LS_THEME)||'dark');
    var lb=document.getElementById('langBtn'), lm=document.getElementById('langMenu');
    if(lb) lb.onclick=function(e){e.stopPropagation();lm.classList.toggle('open');};
    document.addEventListener('click',function(){ if(lm) lm.classList.remove('open'); });
    if(lm) lm.querySelectorAll('[data-lang]').forEach(function(b){
      b.onclick=function(){ localStorage.setItem(LS_LANG,b.dataset.lang); location.reload(); };
    });
    var tb=document.getElementById('themeBtn');
    if(tb) tb.onclick=function(){ var cur=document.documentElement.getAttribute('data-theme'); applyTheme(cur==='light'?'dark':'light'); };
    var bg=document.getElementById('burger'), mn=document.getElementById('mnav');
    if(bg) bg.onclick=function(){ mn.classList.toggle('open'); };
    document.documentElement.setAttribute('lang',lang);
    document.documentElement.setAttribute('dir',I18N[lang].dir);
    // copy buttons
    document.querySelectorAll('.code').forEach(function(c){
      var b=c.querySelector('.copy'); if(!b) return;
      b.onclick=function(){
        var txt=c.querySelector('pre').innerText;
        navigator.clipboard.writeText(txt).then(function(){ b.textContent='✓'; setTimeout(function(){b.textContent='copy';},1200); });
      };
    });
  }

  /* ---------- docs ---------- */
  function docPage(){
    var t=I18N[lang];
    var params=new URLSearchParams(location.search);
    var slug=params.get('p')||'introduction';
    var page=DOCS.find(function(d){return d.slug===slug;})||DOCS[0];
    var idx=DOCS.indexOf(page);
    var groups={start:{en:'Getting started',ar:'البداية',fr:'Démarrage',zh:'入门'},tr:{en:'Translators',ar:'المترجمات',fr:'Traducteurs',zh:'翻译器'},train:{en:'Training & export',ar:'التدريب والتصدير',fr:'Entraînement et export',zh:'训练与导出'}};
    var side='';
    ['start','tr','train'].forEach(function(g){
      side+='<h4>'+groups[g][lang]+'</h4><ul>';
      DOCS.filter(function(d){return d.group===g;}).forEach(function(d){
        side+='<li><a href="/docs/?p='+d.slug+'"'+(d.slug===page.slug?' class="on"':'')+' data-doc="'+d.slug+'">'+d.title[lang]+'</a></li>';
      });
      side+='</ul>';
    });
    var prev=DOCS[idx-1], next=DOCS[idx+1];
    var html='<div class="wrap"><div class="doc">'
      +'<aside class="side"><div class="side-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg><input id="docSearch" placeholder="'+t.side.search+'"></div>'+side+'</aside>'
      +'<article class="doc-body" id="docBody"><h1>'+page.title[lang]+'</h1>'+page.body[lang]
      +'<nav class="doc-nav">'
        +(prev?'<a href="/docs/?p='+prev.slug+'"><small>← '+t.side.prev+'</small><span>'+prev.title[lang]+'</span></a>':'<span></span>')
        +(next?'<a href="/docs/?p='+next.slug+'" style="text-align:end"><small>'+t.side.next+' →</small><span>'+next.title[lang]+'</span></a>':'<span></span>')
      +'</nav></article>'
      +'<aside class="toc" id="toc"><h4>'+t.side.onpage+'</h4></aside>'
      +'</div></div>';
    var root=document.getElementById('docRoot'); if(root) root.innerHTML=html;
    // toc
    var toc=document.getElementById('toc'), body=document.getElementById('docBody');
    body.querySelectorAll('h2').forEach(function(h,i){
      if(!h.id) h.id='s'+i;
      var a=document.createElement('a'); a.href='#'+h.id; a.textContent=h.textContent; toc.appendChild(a);
    });
    // search
    var si=document.getElementById('docSearch');
    if(si) si.oninput=function(){
      var q=si.value.toLowerCase();
      document.querySelectorAll('.side li').forEach(function(li){
        var a=li.querySelector('a');
        li.style.display=(a.textContent.toLowerCase().indexOf(q)>-1)?'':'none';
      });
    };
  }

  document.addEventListener('DOMContentLoaded',function(){
    mount();
    if(document.getElementById('docRoot')) docPage();
    // translate data-i elements
    var t=I18N[lang];
    document.querySelectorAll('[data-i]').forEach(function(el){
      var path=el.dataset.i.split('.'), v=t;
      path.forEach(function(p){ v=v&&v[p]; });
      if(typeof v==='string') el.textContent=v;
    });
  });
})();
