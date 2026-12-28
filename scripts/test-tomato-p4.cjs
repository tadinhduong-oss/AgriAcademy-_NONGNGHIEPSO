const assert=require('node:assert/strict');
const store=new Map();
global.window={localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}};
for(const name of ['data','events','simulation','save','field','ui'])require('../js/modules/tomato-'+name+'.js');
const V=window.VuonAo, {Sim:S,Save,UI}=V;
const opts={soilType:'phu-sa',seed:7};
const legacy=S.createSeason(opts);
legacy.growth=2.8;
Save.saveCurrent(legacy);
const before=JSON.stringify(Save.loadCurrent());
require('../js/modules/tomato-p4.js');
assert.equal(before,JSON.stringify(Save.loadCurrent()));
assert(!S.createSeason({...opts,mode:'original'}).p4);
const fresh=()=>S.createSeason({...opts,mode:'exam'});
const reload=s=>{assert(Save.saveCurrent(s));return Save.loadCurrent()};
const ripe=()=>{
 let s=fresh();
 s.day=61;s.phase=5;s.growth=55;s.plant.ripeness=88;s.plant.fruitCount=69;
 return s;
};
for(const end of ['harvest','dead','late','deadline','event']){
 let s=ripe();
 assert(S.applyAction(s,'p4-pick').ok);
 assert(!S.applyAction(s,'p4-pick').ok);
 s=reload(s);assert.equal(s.plant.fruitCount,46);
 s.day++;assert(S.applyAction(s,'p4-pick').ok);
 s.day++;assert(!S.applyAction(s,'p4-pick').ok);
 const prev=s.p4.lots.reduce((a,l)=>a+l.revenue,0);
 if(end==='dead'){s.health=0;S.finishUnharvested(s,'dead')}
 if(end==='late'){s.day=70;s.plant.ripeness=50;S.finishUnharvested(s,'late')}
 if(end==='harvest') assert(S.applyAction(s,'harvest').ok);
 if(end==='deadline'){s.day=70;S.advanceDay(s)}
 if(end==='event')S.harvest(s,{reason:'event'});
 assert.equal(s.result.revenue,prev+s.p4.lastRevenue);
 assert.equal(s.result.profit,s.result.revenue-s.spent.total);
 assert.equal(s.result.fruitCount,69);
 if(end==='dead')assert.equal(s.result.revenue,prev);
 assert(Save.recordResult(s,s.result));
 const html=UI.resultScreen(reload(s));
 assert(!/NaN|undefined|mất trắng|Cây chết trước khi thu hoạch/.test(html),end);
}
let runs=0,h=0,batches=0;
for(const climate of ['dry','stable','volatile','rainy'])
for(const variety of ['classic','early','heat','hardy'])
for(const soilType of V.SOIL_ORDER){
 let s=S.createSeason({climate,variety,soilType,seed:100+runs,mode:runs%2?'exam':'learn'});
 assert.equal(s.weather[0].archetype,climate);
 for(let i=0;i<71&&s.status==='active';i++){
  s=reload(s);
  assert.equal(s.money+s.spent.total,V.START_MONEY);
  if(s.events.pending){
    const ev=V.getEvent(s.events.pending.id);
    const priority=['manual','bio','cut','quick_drain','skip','rest','deep_water','repair','ignore'];
    const rank=c=>priority.includes(c.id)?priority.indexOf(c.id):99;
    const choice=[...ev.choices].sort((a,b)=>rank(a)-rank(b)).find(c=>!c.harvestNow&&(!c.disabled||!c.disabled(s))&&c.cost<=s.money);
    assert(S.applyEventChoice(s,choice.id).ok);
  }
  const act=id=>S.applyAction(s,id);
  if(s.p4.mode==='exam' && s.p4.answers[s.phase]===null){
    const id='p4-q-'+s.phase+'-'+[1,0,2,1,2,0][s.phase];
    assert(act(id).ok);assert(!act(id).ok);
  }
  assert(!/undefined|NaN/.test(UI.actionsArea(s)));
  if(V.P4.preview(s)&&s.plant.ripeness>=85){assert(act('p4-pick').ok);batches++}
  else if(S.canHarvest(s)&&s.plant.ripeness>=85){S.harvest(s);break}
  act('inspect_plant');
  if(soilType==='set'&&s.day===1){act('lime');act('drain')}
  if(s.hidden.pest>28){if(!s.inventory.pesticide)S.buySupply(s,'pesticide');act('pest_control')}
  if(s.hidden.disease>25)act('care_fungus');
  if(s.phase===2&&!s.flags.trellis)act('prune');
  if(s.soil.moisture<53){if(s.inventory.water<15)S.buySupply(s,'water');act('water')}
  if(s.soil.nutrients<28){if(!s.inventory.npk)S.buySupply(s,'npk');act('fertilize_npk')}
  if(s.day===16)act('fertilize_organic');
  assert(S.advanceDay(s).ok);
 }
 assert(s.result&&s.p4.closed);
 assert.equal(s.result.profit,s.result.revenue-s.spent.total);
 assert(V.P4.answerScore(s).total<=100);
 if(s.result.harvested)h++;
 runs++;
}
assert(batches>0&&h>0);
console.log({runs,h,batches});
