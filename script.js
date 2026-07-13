const slides = document.querySelectorAll('.slide');
  const total = slides.length;
  let idx = 0;

  const counter = document.getElementById('counter');
  const barFill = document.getElementById('barFill');

  function pad(n){ return String(n+1).padStart(2,'0'); }

  function render(){
    slides.forEach((s,i)=> s.classList.toggle('active', i===idx));
    counter.textContent = pad(idx) + ' / ' + pad(total-1);
    barFill.style.width = ((idx)/(total-1))*100 + '%';
    if(idx === 5){ animateChart(); }
  }

  function go(delta){
    idx = Math.max(0, Math.min(total-1, idx+delta));
    render();
  }

  document.getElementById('prevBtn').addEventListener('click', ()=>go(-1));
  document.getElementById('nextBtn').addEventListener('click', ()=>go(1));

  window.addEventListener('keydown', (e)=>{
    if(['ArrowRight','ArrowDown',' ','PageDown'].includes(e.key)){ e.preventDefault(); go(1); }
    if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){ e.preventDefault(); go(-1); }
  });

  let touchStartX = null;
  window.addEventListener('touchstart', (e)=>{ touchStartX = e.touches[0].clientX; });
  window.addEventListener('touchend', (e)=>{
    if(touchStartX===null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if(Math.abs(dx) > 50){ go(dx < 0 ? 1 : -1); }
    touchStartX = null;
  });

  let chartAnimated = false;
  function animateChart(){
    if(chartAnimated) return;
    chartAnimated = true;
    document.querySelectorAll('#chart .bar').forEach(bar=>{
      const h = bar.getAttribute('data-h');
      requestAnimationFrame(()=>{ bar.style.height = h + '%'; });
    });
  }

  render();
