/* Core NN — playground (uses the library as-is) */
(function(){
  var $=function(id){return document.getElementById(id);};
  var model=null, trainer=null, enc=null, running=false, stopFlag=false, hist=[], done=0, total=0;
  var cv, cx;
  function t(){return CNN.t().pg;}
  function label(){
    var p=t();
    $('pgTitle').textContent=p.title; $('pgPriv').textContent=p.privacy;
    $('lblData').textContent=p.data; $('lblMode').textContent=p.mode; $('lblCtx').textContent=p.ctx;
    $('lblDim').textContent=p.dim; $('lblHidden').textContent=p.hidden; $('lblSteps').textContent=p.steps;
    $('lblLr').textContent=p.lr; $('lblPrompt').textContent=p.prompt;
    $('btnTrain').textContent=p.train; $('btnStop').textContent=p.stop; $('btnGen').textContent=p.gen;
    $('btnExport').textContent=p.export; $('btnImport').textContent=p.import;
    $('lblLoss').textContent=p.loss; $('kStep2').textContent=p.step; $('kParams').textContent=p.params;
    $('kLossV').textContent=p.loss; $('lblGen').textContent=p.output; $('lblOut').textContent=p.output;
    $('status').textContent=p.idle;
  }
  function setStatus(k){ $('status').textContent=t()[k]; }
  function draw(){
    if(!cx) return;
    var w=cv.width, h=cv.height, pad=8;
    cx.clearRect(0,0,w,h);
    cx.strokeStyle='rgba(255,255,255,.07)'; cx.lineWidth=1;
    for(var i=1;i<4;i++){cx.beginPath();cx.moveTo(0,h*i/4);cx.lineTo(w,h*i/4);cx.stroke();}
    if(hist.length<2) return;
    var mn=Math.min.apply(null,hist), mx=Math.max.apply(null,hist);
    if(mx-mn<1e-6){mx=mn+1;}
    cx.beginPath(); cx.strokeStyle='#8ab4ff'; cx.lineWidth=2.2; cx.lineJoin='round';
    hist.forEach(function(v,i){
      var x=pad+(w-2*pad)*(i/(hist.length-1));
      var y=h-pad-(h-2*pad)*((v-mn)/(mx-mn));
      i?cx.lineTo(x,y):cx.moveTo(x,y);
    });
    cx.stroke();
    var g=cx.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'rgba(52,120,232,.28)'); g.addColorStop(1,'rgba(52,120,232,0)');
    cx.lineTo(w-pad,h-pad); cx.lineTo(pad,h-pad); cx.closePath(); cx.fillStyle=g; cx.fill();
  }
  function params(){
    try{
      if(model && typeof model.params==='number') return model.params;
      var v=(model&&model.vocab?model.vocab.length:0), d=+$('dim').value, hd=+$('hidden').value;
      return v*d + d*hd + hd*v;
    }catch(e){return '—';}
  }
  function build(){
    var text=$('data').value.trim();
    if(!text){ setStatus('empty'); return false; }
    var mode=$('mode').value;
    var vocab=CoreNN.buildVocab(text, mode);
    enc=CoreNN.encode(text, vocab);
    model=new CoreNN.Model({ mode:mode, ctx:+$('ctx').value, dim:+$('dim').value, hidden:+$('hidden').value, vocab:vocab.tokens });
    trainer=new CoreNN.Trainer(model,{ lr:+$('lr').value });
    hist=[]; done=0; total=+$('steps').value;
    $('vParams').textContent=params();
    $('vStep').textContent='0 / '+total;
    $('vLoss').textContent='—';
    $('meter').style.width='0%';
    draw();
    $('btnGen').disabled=false; $('btnExport').disabled=false;
    return true;
  }
  function stepChunk(){
    if(!running) return;
    if(stopFlag || done>=total){
      running=false; stopFlag=false;
      $('btnTrain').disabled=false; $('btnStop').disabled=true;
      setStatus('done');
      return;
    }
    var chunk=Math.min(10,total-done);
    var r;
    try{ r=trainer.run(enc, chunk); }catch(e){ setStatus('idle'); running=false; $('btnTrain').disabled=false; $('btnStop').disabled=true; return; }
    var loss=(typeof r==='number')?r:(r&&typeof r.loss==='number'?r.loss:(model&&typeof model.loss==='number'?model.loss:null));
    done+=chunk;
    if(loss!==null&&isFinite(loss)){ hist.push(loss); $('vLoss').textContent=loss.toFixed(4); }
    $('vStep').textContent=done+' / '+total;
    $('meter').style.width=Math.round(done/total*100)+'%';
    draw();
    requestAnimationFrame(stepChunk);
  }
  document.addEventListener('DOMContentLoaded',function(){
    label();
    cv=$('loss'); cx=cv.getContext('2d'); draw();
    $('btnTrain').onclick=function(){
      if(!build()) return;
      running=true; stopFlag=false;
      $('btnTrain').disabled=true; $('btnStop').disabled=false;
      setStatus('training');
      requestAnimationFrame(stepChunk);
    };
    $('btnStop').onclick=function(){ stopFlag=true; };
    $('btnGen').onclick=function(){
      if(!model) return;
      try{ $('out').textContent=model.generate($('prompt').value, 40, 0.7); }
      catch(e){ $('out').textContent='ERR '+e.message; }
    };
    $('btnExport').onclick=function(){
      if(!model) return;
      try{
        var pkg=model.exportPackage({ name:'core-nn-model' });
        var blob=new Blob([JSON.stringify(pkg)],{type:'application/json'});
        var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='core-nn-model.json'; a.click();
        setTimeout(function(){URL.revokeObjectURL(a.href);},4000);
        setStatus('exported');
      }catch(e){ $('out').textContent='ERR '+e.message; }
    };
    $('btnImport').onclick=function(){ $('file').click(); };
    $('file').onchange=function(){
      var f=$('file').files[0]; if(!f) return;
      var rd=new FileReader();
      rd.onload=function(){
        try{
          var pkg=JSON.parse(rd.result);
          model=CoreNN.loadPackage(pkg);
          $('vParams').textContent=params();
          $('btnGen').disabled=false; $('btnExport').disabled=false;
          $('out').textContent='loaded: '+(pkg.format||'package');
        }catch(e){ $('out').textContent='ERR '+e.message; }
      };
      rd.readAsText(f);
    };
  });
})();
