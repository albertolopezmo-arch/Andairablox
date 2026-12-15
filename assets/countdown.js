/* Cuenta atrás hasta Navidad (25 de diciembre, hora de España) */
(function(){
  var box=document.querySelector('[data-xmas-countdown]');
  if(!box)return;
  var lang=(document.documentElement.lang||'es').slice(0,2);
  var T={
    es:{title:'Cuenta atrás para Navidad',u:['días','horas','min','seg'],one:['día','hora','min','seg'],today:'¡Feliz Navidad!',sub:'Hoy es el día más mágico del año.'},
    en:{title:'Countdown to Christmas',u:['days','hours','min','sec'],one:['day','hour','min','sec'],today:'Merry Christmas!',sub:'Today is the most magical day of the year.'},
    fr:{title:'Compte à rebours jusqu’à Noël',u:['jours','heures','min','sec'],one:['jour','heure','min','sec'],today:'Joyeux Noël !',sub:'Aujourd’hui est le jour le plus magique de l’année.'}
  }[lang]||null;
  if(!T)T={title:'Cuenta atrás para Navidad',u:['días','horas','min','seg'],one:['día','hora','min','seg'],today:'¡Feliz Navidad!',sub:''};
  // Navidad empieza a las 00:00 de Madrid (UTC+1 en diciembre)
  function xmas(y){return Date.UTC(y,11,24,23,0,0);}
  var fallback=box.querySelector('.big-number');
  var wrap=document.createElement('div');wrap.className='xmas-countdown';
  wrap.innerHTML='<p class="xmas-countdown-title">'+T.title+'</p><div class="xmas-countdown-grid" role="timer" aria-live="off"></div>';
  var grid=wrap.querySelector('.xmas-countdown-grid');
  var cells=[0,1,2,3].map(function(i){var d=document.createElement('div');d.className='xmas-cell';d.innerHTML='<span class="xmas-tile"><span class="xmas-num">--</span></span><span class="xmas-label">'+T.u[i]+'</span>';grid.appendChild(d);return d;});
  if(fallback)fallback.replaceWith(wrap);else box.insertBefore(wrap,box.firstChild);
  function pad(n){return n<10?'0'+n:''+n;}
  function tick(){
    var now=Date.now(),y=new Date(now+3600000).getUTCFullYear(),start=xmas(y),end=start+86400000;
    if(now>=start&&now<end){wrap.classList.add('is-today');grid.innerHTML='<p class="xmas-today">'+T.today+'</p><p class="xmas-today-sub">'+T.sub+'</p>';wrap.querySelector('.xmas-countdown-title').hidden=true;return;}
    var target=now<start?start:xmas(y+1),s=Math.max(0,Math.floor((target-now)/1000));
    var v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
    v.forEach(function(n,i){var num=cells[i].querySelector('.xmas-num'),t=pad(n);if(num.textContent!==t){num.textContent=t;var tile=cells[i].firstChild;tile.classList.remove('flip');void tile.offsetWidth;tile.classList.add('flip');}cells[i].lastChild.textContent=n===1?T.one[i]:T.u[i];});
    grid.setAttribute('aria-label',v[0]+' '+cells[0].lastChild.textContent+', '+v[1]+' '+cells[1].lastChild.textContent+', '+v[2]+' '+cells[2].lastChild.textContent);
    setTimeout(tick,1000-now%1000);
  }
  tick();
})();
