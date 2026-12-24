/* Silverheart generators. Tables in tables.js. */
(function(){
var S=window.SH; if(!S) return;
function d6(){return 1+Math.floor(Math.random()*6)}
function d66(){return ''+d6()+d6()}
function idx66(k){return (k.charCodeAt(0)-49)*6+(k.charCodeAt(1)-49)}
function lc(s){return s.charAt(0).toLowerCase()+s.slice(1)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function band(r,a){return r<=3?a[0]:(r<=5?a[1]:a[2])}

/* ---------- character ---------- */
var C={}, forced=null;
var steps={
  type:function(){var r=d6();C.type=forced||(r<=3?'Widow':'Vagabond');return {roll:forced?'':r,text:'The '+C.type}},
  background:function(){var r=d6();C.bg=r-1;var t=C.type==='Widow'?S.widow_bg:S.vag_bg;return {roll:r,text:t[r-1]}},
  name:function(){var r=d6();var t=C.type==='Widow'?S.widow_names:S.vag_names;C.name=t[C.bg][r-1];return {roll:r,text:C.name}},
  money:function(){var r=d6(),n=d6();if(r<=3)return {roll:r,text:'Nothing, you live hand to mouth'};if(r<=5)return {roll:r+' + '+n,text:n+' shillings'};return {roll:r+' + '+n,text:n+' riksdaler'}},
  debt:function(){var r=d6();return {roll:r,text:S.debt[r-1]}},
  notes:function(){var r=d6();if(C.type==='Widow'){var h=S.vag_names[d6()-1][d6()-1],m=S.mines[d6()-1].split(',')[0];return {roll:r,text:'Pension of '+band(r,S.pension)+'. Your late husband '+h+' worked in '+m+'.'}}return {roll:r,text:'You used to work in '+S.mines[r-1]}},
  skill:function(){var r=d6();var t=C.type==='Widow'?S.widow_skill:S.vag_skill;return {roll:r,text:t[C.bg][r-1]}},
  equipment:function(){var r=d6(),k=d66();var t=C.type==='Widow'?S.widow_eq:S.vag_eq;return {roll:r+' + '+k,text:t[C.bg][r-1]+'<br>'+S.big_eq[idx66(k)]}},
  residence:function(){var r=d6();return {roll:r,text:band(r,S.res)}},
  creditor:function(){var a=d6(),b=d6();var B=band(b,S.credB);return {roll:a+' + '+b,text:'A '+lc(S.credA[a-1])+' '+lc(B)+' (shared by the group)'}}
};
var order=[['type','1','Type'],['background','2','Background'],['name','3','Name'],['money','4','Money'],['debt','5','Debt'],['notes','6','Notes'],['skill','7','Skill'],['equipment','8','Equipment'],['residence','9','Residence'],['creditor','10','Creditor']];
var deps={type:['background','name','notes','skill','equipment'],background:['name','skill','equipment']};
var res={};
function drawC(){var h='';order.forEach(function(o){var v=res[o[0]];h+='<div class="gl"><span class="gn">'+o[1]+'</span><div><b>'+o[2]+'</b><span>'+v.text+'</span></div><button type="button" class="gd" data-step="'+o[0]+'" title="Roll this step again">'+(v.roll===''?'&#8635;':esc(v.roll))+'</button></div>'});document.getElementById('gc-out').innerHTML=h}
function rollC(){C={};order.forEach(function(o){res[o[0]]=steps[o[0]]()});drawC()}
function reroll(k){res[k]=steps[k]();(deps[k]||[]).forEach(function(d){res[d]=steps[d]()});drawC()}
document.addEventListener('click',function(e){
  var b=e.target.closest('.gd'); if(b&&b.dataset.step){reroll(b.dataset.step);return}
  var t=e.target.closest('[data-type]'); if(t){forced=t.dataset.type||null;document.querySelectorAll('[data-type]').forEach(function(x){x.classList.toggle('on',x===t)});rollC();return}
  if(e.target.closest('#gc-roll')){rollC();return}
  if(e.target.closest('#ga-roll')){rollA();return}
  var m=e.target.closest('[data-mode]'); if(m){mode=m.dataset.mode;document.querySelectorAll('[data-mode]').forEach(function(x){x.classList.toggle('on',x===m)});rollA();return}
  if(e.target.closest('#ga-more')){if(A.ob.length<6){A.ob.push(obst());drawA()}return}
  var a=e.target.closest('.gd[data-a]'); if(a){rerollA(a.dataset.a);return}
  var cp=e.target.closest('[data-copy-out]'); if(cp){var el=document.getElementById(cp.dataset.copyOut);var txt=el.innerText.replace(/\n(?=\S)/g,'\n');navigator.clipboard.writeText(txt).then(function(){var o=cp.textContent;cp.textContent='Copied';setTimeout(function(){cp.textContent=o},1800)});return}
});

/* ---------- adventure ---------- */
var A={}, mode='hunt';
function landmark(){var t=d6(),k=d66();return {roll:t+' + '+k,text:(t<=3?S.lmA:S.lmB)[k]}}
function treasure(){var k=d66();return {roll:k,text:S.tcat[k[0]]+'. '+S.treasure[k]}}
function obst(){var k=d66();return {roll:k,text:S.obcat[k[0]]+', '+lc(S.obstacles[k])}}
function weather(){var k=d66();return {roll:k,text:S.wcat[k[0]]+', '+lc(S.weather[k])}}
function rumor(){var k=d66();return {roll:k,text:S.rumors[k]}}
function npc(){var c=d6(),cls=c<=2?'extremely poor':(c<=5?'working class':'upper class');var rich=c===6,f=Math.random()<.5;var tab=S.names[(f?'female':'male')+'_'+(rich?'rich':'poor')];var n=tab[d66()],v=d66(),h=d66();return {roll:c+' + '+v+' + '+h,text:'<b class="nm">'+n+'</b>, '+cls+'. You notice: '+lc(S.visible[v])+'. Hidden: '+lc(S.hidden[h])+'.'}}
function cast(){var k=d66();return {roll:k,text:S.npc[k]}}
function rollA(){A={start:landmark(),where:landmark(),tre:treasure(),ob:[obst(),obst(),obst()],npc:npc(),cast:cast(),wx:weather(),rum:rumor()};drawA()}
function rerollA(k){if(k.indexOf('ob')===0){A.ob[+k.slice(2)]=obst()}else{A[k]={start:landmark,where:landmark,tre:treasure,npc:npc,cast:cast,wx:weather,rum:rumor}[k]()}drawA()}
function line(k,n,label,v){return '<div class="gl"><span class="gn">'+n+'</span><div><b>'+label+'</b><span>'+v.text+'</span></div><button type="button" class="gd" data-a="'+k+'" title="Roll again">'+esc(v.roll)+'</button></div>'}
function drawA(){var h='';
  if(mode==='hunt'){
    h+=line('start','1','Where it starts',A.start)+line('where','2','Where the treasure is',A.where)+line('tre','3','The treasure',A.tre);
    A.ob.forEach(function(o,i){h+=line('ob'+i,i===0?'4':'',i===0?'In the way':'And',o)});
    h+='<p class="gnote">Make at least one of the obstacles deadly. There is always a buyer who pays, and asks few questions.'+(A.ob.length<6?' <button type="button" id="ga-more" class="glink">Add an obstacle</button>':'')+'</p>';
    h+=line('cast','','Someone in town',A.cast)+line('npc','','A stranger',A.npc)+line('wx','','The weather',A.wx);
  } else {
    h+=line('start','1','Where you are',A.start)+line('rum','2','The word on the street',A.rum)+line('cast','','Someone in town',A.cast)+line('npc','','A stranger',A.npc)+line('wx','','The weather',A.wx);
    h+='<p class="gnote">The Fortune Seekers are broke and deep in debt, and they need to fix it fast. Roll the landmark&rsquo;s own event table in the book the moment they arrive.</p>';
  }
  document.getElementById('ga-out').innerHTML=h}
rollC(); rollA();
})();
