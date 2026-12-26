/* Cuenta atrás de temporada (hora de España): del 26 de diciembre al 6 de enero
   cuenta hasta los Reyes Magos; el resto del año, hasta Navidad. */
(function(){
  var box=document.querySelector('[data-xmas-countdown]');
  if(!box)return;
  var lang=(document.documentElement.lang||'es').slice(0,2);
  var T={
    es:{u:['días','horas','min','seg'],one:['día','hora','min','seg'],
        xmas:{title:'Cuenta atrás para Navidad',today:'¡Feliz Navidad!',sub:'Hoy es el día más mágico del año.'},
        kings:{title:'Cuenta atrás para los Reyes Magos',today:'¡Felices Reyes!',sub:'Que los Reyes Magos te traigan muchas historias.'}},
    en:{u:['days','hours','min','sec'],one:['day','hour','min','sec'],
        xmas:{title:'Countdown to Christmas',today:'Merry Christmas!',sub:'Today is the most magical day of the year.'},
        kings:{title:'Countdown to Three Kings’ Day',today:'Happy Three Kings’ Day!',sub:'May the Three Wise Men bring you lots of stories.'}},
    fr:{u:['jours','heures','min','sec'],one:['jour','heure','min','sec'],
        xmas:{title:'Compte à rebours jusqu’à Noël',today:'Joyeux Noël !',sub:'Aujourd’hui est le jour le plus magique de l’année.'},
        kings:{title:'Compte à rebours jusqu’aux Rois mages',today:'Joyeuse Épiphanie !',sub:'Que les Rois mages vous apportent plein d’histoires.'}}
  }[lang]||null;
  if(!T)T={u:['días','horas','min','seg'],one:['día','hora','min','seg'],
    xmas:{title:'Cuenta atrás para Navidad',today:'¡Feliz Navidad!',sub:''},
    kings:{title:'Cuenta atrás para los Reyes Magos',today:'¡Felices Reyes!',sub:''}};
  // Medianoche de Madrid (UTC+1 en diciembre y enero).
  function madridMidnight(y,m,d){return Date.UTC(y,m,d)-3600000;}
  function events(y){return [
    {key:'kings',start:madridMidnight(y,0,6)},
    {key:'xmas',start:madridMidnight(y,11,25)}
  ];}
  var fallback=box.querySelector('.big-number');
  var wrap=document.createElement('div');wrap.className='xmas-countdown';
  wrap.innerHTML='<p class="xmas-countdown-title"></p><div class="xmas-countdown-grid" role="timer" aria-live="off"></div>';
  var title=wrap.querySelector('.xmas-countdown-title');
  var grid=wrap.querySelector('.xmas-countdown-grid');
  var cells=[0,1,2,3].map(function(i){var d=document.createElement('div');d.className='xmas-cell';d.innerHTML='<span class="xmas-tile"><span class="xmas-num">--</span></span><span class="xmas-label">'+T.u[i]+'</span>';grid.appendChild(d);return d;});
  if(fallback)fallback.replaceWith(wrap);else box.insertBefore(wrap,box.firstChild);
  function pad(n){return n<10?'0'+n:''+n;}
  function tick(){
    var now=Date.now(),y=new Date(now+3600000).getUTCFullYear();
    var list=events(y).concat(events(y+1));
    for(var k=0;k<list.length;k++){
      var e=list[k];
      if(now>=e.start&&now<e.start+86400000){
        wrap.classList.add('is-today');title.hidden=true;
        grid.innerHTML='<p class="xmas-today">'+T[e.key].today+'</p><p class="xmas-today-sub">'+T[e.key].sub+'</p>';
        setTimeout(function(){location.reload();},e.start+86400000-now+1000);
        return;
      }
    }
    var next=list.filter(function(e){return e.start>now;}).sort(function(a,b){return a.start-b.start;})[0];
    title.textContent=T[next.key].title;
    var s=Math.max(0,Math.floor((next.start-now)/1000));
    var v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
    v.forEach(function(n,i){var num=cells[i].querySelector('.xmas-num'),t=pad(n);if(num.textContent!==t){num.textContent=t;num.classList.toggle('is-3',t.length>2);var tile=cells[i].firstChild;tile.classList.remove('flip');void tile.offsetWidth;tile.classList.add('flip');}cells[i].lastChild.textContent=n===1?T.one[i]:T.u[i];});
    grid.setAttribute('aria-label',T[next.key].title+': '+v[0]+' '+cells[0].lastChild.textContent+', '+v[1]+' '+cells[1].lastChild.textContent+', '+v[2]+' '+cells[2].lastChild.textContent);
    setTimeout(tick,1000-now%1000);
  }
  tick();
})();
