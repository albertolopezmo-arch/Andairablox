(() => {
'use strict';
const texts = {"es": {"settings": "Preferencias de privacidad", "notice": "Utilizamos almacenamiento necesario para recordar tu elección. Las estadísticas opcionales están desactivadas hasta completar la revisión de privacidad.", "opt": "Con tu permiso podemos medir visitas e interacciones mediante Supabase. Si eres menor, pide a un adulto responsable que gestione esta elección. No aceptar no limita el acceso a los libros.", "accept": "Aceptar estadísticas (solo adultos)", "reject": "Rechazar estadísticas", "disabled": "Las estadísticas opcionales están desactivadas.", "prefix": "", "names": ["Aviso legal", "Política de privacidad", "Política de cookies"]}, "en": {"settings": "Privacy preferences", "notice": "Necessary storage remembers your choice. Optional analytics are disabled pending a privacy review.", "opt": "With your permission, we can measure visits and interactions using Supabase. Children should ask a parent or guardian to manage this choice. Refusing does not restrict access.", "accept": "Accept analytics (adults only)", "reject": "Reject analytics", "disabled": "Optional analytics are disabled.", "prefix": "/en", "names": ["Legal notice", "Privacy policy", "Cookie policy"]}, "fr": {"settings": "Préférences de confidentialité", "notice": "Un stockage nécessaire mémorise votre choix. Les statistiques facultatives sont désactivées en attendant la vérification de confidentialité.", "opt": "Avec votre accord, nous pouvons mesurer les visites et interactions via Supabase. Les mineurs doivent demander à un parent ou tuteur de gérer ce choix. Le refus ne limite pas la navigation.", "accept": "Accepter les statistiques (adultes uniquement)", "reject": "Refuser les statistiques", "disabled": "Les statistiques facultatives sont désactivées.", "prefix": "/fr", "names": ["Mentions légales", "Politique de confidentialité", "Politique de cookies"]}};
const t=texts[document.documentElement.lang.split('-')[0]]||texts.es;
const key='andaira_privacy_v1', ttl=183*86400000;
const enabled=window.ANDAIRA_OPTIONAL_ANALYTICS_ENABLED===true;
let choice=null;try { const x=JSON.parse(localStorage.getItem(key)); if(x && ['yes','no'].includes(x.value) && x.until>Date.now()) choice=x.value; }catch{}
window.andairaAnalyticsAllowed=()=>enabled && choice==='yes' && navigator.doNotTrack!=='1' && !navigator.globalPrivacyControl && !navigator.webdriver;
let panel;
function close(){if(panel){panel.remove();panel=null;}}
function set(value){choice=value;try{localStorage.setItem(key,JSON.stringify({value,until:Date.now()+ttl}));}catch{} close(); if(enabled) location.reload();}
function show(){if(panel)return; panel=document.createElement('section'); panel.className='ab-privacy-panel';panel.setAttribute('aria-label',t.settings);
 const title=document.createElement('h2');title.textContent=t.settings;panel.append(title);
 const p=document.createElement('p');p.textContent=enabled?t.opt:t.notice;panel.append(p);
 const a=document.createElement('a');a.href=t.prefix+'/cookies/';a.textContent=t.names[2];panel.append(a);
 const actions=document.createElement('div');actions.className='ab-privacy-actions';
 const reject=document.createElement('button');reject.type='button';reject.textContent=t.reject;reject.onclick=()=>set('no');actions.append(reject);
 if(enabled){const accept=document.createElement('button');accept.type='button';accept.textContent=t.accept;accept.onclick=()=>set('yes');actions.append(accept);}panel.append(actions);document.body.append(panel);
}
document.querySelectorAll('[data-ab-privacy]').forEach(b=>b.addEventListener('click',show));
if(enabled && choice===null)show();
addEventListener('storage',e=>{if(e.key===key){choice=null;try{const x=JSON.parse(e.newValue);if(x&&x.until>Date.now())choice=x.value;}catch{} if(enabled)location.reload();}});
})();
