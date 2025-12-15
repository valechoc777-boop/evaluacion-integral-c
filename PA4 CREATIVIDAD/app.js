document.addEventListener('DOMContentLoaded', ()=>{

  const pins = document.querySelectorAll('.pin');
  const title = document.getElementById('tachoTitle');
  const status = document.getElementById('tachoStatus');
  const scanBtn = document.getElementById('scanBtn');
  const evidenceBtn = document.getElementById('evidenceBtn');
  const photoInput = document.getElementById('photoInput');
  const evidenceMsg = document.getElementById('evidenceMsg');
  const pointsEl = document.getElementById('points');
  const claimBtn = document.getElementById('claimBtn');
  const toastTpl = document.getElementById('toastTpl');

  let points = 0;

  pins.forEach(pin=>{
    pin.addEventListener('click',()=>{
      title.textContent = pin.innerText.split('\n')[0];
      status.textContent = 'Estado: Disponible';
      toast('Tacho seleccionado');
    });
  });

  scanBtn.addEventListener('click',()=>{
    points += 10;
    pointsEl.textContent = points + ' pts';
    status.textContent = 'Reciclaje registrado correctamente';
    toast('+10 puntos');
  });

  evidenceBtn.addEventListener('click',()=>photoInput.click());

  photoInput.addEventListener('change',e=>{
    if(e.target.files[0]){
      evidenceMsg.textContent = 'Foto adjuntada correctamente';
      toast('Evidencia adjuntada');
    }
  });

  claimBtn.addEventListener('click',()=>{
    if(points < 50){
      toast('Puntos insuficientes');
      return;
    }
    points -= 50;
    pointsEl.textContent = points + ' pts';
    toast('Recompensa canjeada');
  });

  function toast(msg){
    const t = toastTpl.content.cloneNode(true);
    t.querySelector('.toast').textContent = msg;
    document.body.appendChild(t);
    setTimeout(()=>t.remove(),3000);
  }

});