(function(){ function fit(){ const vw=window.innerWidth, vh=window.innerHeight, R=document.documentElement;
  if(vw<500){ const k=vw/402; R.classList.add('full'); R.style.setProperty('--fit',k); R.style.setProperty('--apph',(vh/k)+'px'); return; }
  R.classList.remove('full'); const pad=32; const k=Math.min((vw-pad)/402,(vh-pad)/874); R.style.setProperty('--fit',k); }
  fit(); addEventListener('resize',fit); addEventListener('orientationchange',()=>setTimeout(fit,200)); })();
