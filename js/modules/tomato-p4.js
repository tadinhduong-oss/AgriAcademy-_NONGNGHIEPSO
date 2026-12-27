// Optional P3/P4 extension. The v1 save and all original modules stay in place.
(function(V) {
  "use strict";
  if (!V?.Sim || V.P4) return;
  const S=V.Sim, UI=V.UI, U=V.util, money=U.fmtMoney;
  const core={...S}, view={...UI}, hasDOM=typeof document!=="undefined";
  const seeds={
    classic:["Đại trà",0,"Cân bằng, không phụ phí"],
    early:["Chín sớm",12000,"Quả tăng thêm 2 điểm chín mỗi ngày ở giai đoạn cuối"],
    heat:["Chịu nóng",22000,"Giảm sốc nhiệt trong ngày trên 34°C"],
    hardy:["Kháng nấm",18000,"Giảm 40% mức tăng áp lực nấm tự nhiên"]
  };
  const seasons={
    stable:["Đông Xuân","Thời tiết tương đối ổn định"],
    dry:["Xuân Hè","Nắng nóng, ít mưa"],
    rainy:["Hè Thu","Nhiều đợt mưa, dễ úng"],
    volatile:["Thu Đông","Nắng mưa biến động"]
  };
  const modes={learn:["Học tập","Đọc bài và luyện lại tùy ý"],exam:["Thi thực hành","6 câu, mỗi giai đoạn được trả lời một lần"],original:["Chơi như cũ","Giữ nguyên cách chơi P2"]};
  const medals=[
    ["p4_batches","🧺","Chia đợt khéo","Bán được ít nhất hai đợt và có lãi."],
    ["p4_exam","🎓","Vững tay nghề","Đạt ít nhất 80 điểm ở chế độ thi."],
    ["p4_learn","📚","Chăm thực hành","Hoàn thành cả sáu bài luyện và có thu hoạch."],
    ["p4_clean","🌿","Vườn khỏe","Thu hoạch với sức khỏe từ 85, không có điểm tồn dư."]
  ];
  V.ACHIEVEMENTS.push(...medals.map(([id,icon,name,desc])=>({id,icon,name,desc})));
  const topics=[
    ["l12","6 · Thời vụ"],["l13","7 · Cây giống"],["l14","8 · Tưới và bón"],
    ["l15","9 · Làm giàn và rung hoa"],["l16","10 · Bảo vệ và thu hái"],["l33","27 · IPM"]
  ];
  const questions=[
    ["Trước khi gieo, dữ liệu nào giúp chọn thời vụ?",["Giá bán hôm qua","Nhiệt độ, mưa và yêu cầu giống","Chỉ màu vỏ quả"],1,0],
    ["Chọn cây nào để đưa ra luống?",["Thân vững, rễ khỏe, lá không có đốm bất thường","Cây cao nhất dù thân yếu","Cây có rễ thâm mềm"],0,1],
    ["Đất đang úng sau mưa, việc nào cần ưu tiên?",["Bón thêm đạm","Tưới theo lịch","Kiểm tra và khơi đường thoát nước"],2,2],
    ["Khi tạo cây một thân, chồi nào cần nhận diện để tỉa?",["Ngọn thân chính","Chồi ở nách lá","Chùm hoa"],1,3],
    ["Vài quả có lỗ và vụn nâu. Nên làm gì trước?",["Phun đồng loạt khi chưa xác định nguyên nhân","Tăng nước tưới","Tách quả nghi hại và kiểm tra tác nhân"],2,5],
    ["Lúc phân loại, xử lý quả nứt có dấu thối thế nào?",["Tách khỏi lô quả lành","Gộp vào loại A nếu đỏ đều","Đóng chung để đủ cân"],0,4]
  ];
  const sum=(rows,key)=>rows.reduce((n,r)=>n+r[key],0);
  const active=s=>s?.p4 && s.status==="active";
  const readChoice=id=>hasDOM ? document.getElementById("p4-"+id)?.value : undefined;
  S.createSeason=function(opts={}) {
    const mode=opts.mode||readChoice("mode"), seed=opts.variety||readChoice("seed")||"classic";
    if (!["learn","exam"].includes(mode)) return core.createSeason(opts);
    const climate=opts.climate||readChoice("season")||"stable";
    if(!Object.hasOwn(seeds,seed)||!Object.hasOwn(seasons,climate)) throw Error("Lựa chọn không hợp lệ");
    // Choose a deterministic weather series from the original simulator, preserving linked events.
    let key=(opts.seed??Math.floor(Math.random()*4294967295))>>>0||1;
    for(let attempt=0;core.generateWeather(key)[0].archetype!==climate;attempt++){
      if(attempt>250) throw Error("Không tạo được mùa vụ");
      key=(Math.imul(key,1664525)+1013904223)>>>0||1;
    }
    const s=core.createSeason({...opts,seed:key});
    s.p4={mode,seed,climate,answers:Array(6).fill(null),lots:[]};
    if(seeds[seed][1]){
      U.spend(s,seeds[seed][1],"seed");
      U.decision(s,"Phụ phí giống "+seeds[seed][0],seeds[seed][1],"start");
    }
    U.log(s,seeds[seed][0]+" · "+seasons[climate][0]+" · "+modes[mode][0],"info");
    return s;
  };

  function preview(s){
    if(!active(s)||s.events.pending||!S.canHarvest(s)||s.day>=V.MAX_DAY||
       s.p4.lots.length>=2||s.p4.lots.some(l=>l.day===s.day)||s.plant.fruitCount<3) return null;
    const count=Math.ceil(s.plant.fruitCount/3);
    const sample={...s,plant:{...s.plant,fruitCount:count}};
    const e=core.estimateHarvest(sample);
    if(!e.yieldKg)return null;
    return {day:s.day,count,kg:e.yieldKg,revenue:e.revenue,price:e.pricePerKg,
      sold:U.round1(count*(1-e.damagePct/100)),grade:e.gradeA,quality:e.qualityScore};
  }
  function answerScore(s){
    const correct=questions.filter((q,i)=>s.p4.answers[i]===q[2]).length;
    const r=s.result;
    const harvest=r?.harvested?10:0, quality=r?.harvested?Math.round(r.qualityScore/5):0;
    const profit=r?.profit>0?10:0;
    return {correct,harvest,quality,profit,total:correct*10+harvest+quality+profit};
  }
  function finalize(s){
    if(!s?.p4||s.status!=="ended"||!s.result||s.p4.closed)return;
    const r=s.result,p=s.p4;
    p.closed=true;
    p.lastCount=s.plant.fruitCount;
    p.lastRevenue=r.revenue;
    p.lastKg=r.yieldKg;
    if(p.lots.length){
      const kg=U.round1(sum(p.lots,"kg")+r.yieldKg);
      const mean=(k,val)=>Math.round((p.lots.reduce((n,l)=>n+l.kg*l[k],0)+r.yieldKg*(val||0))/kg);
      r.gradeA=mean("grade",r.gradeA);
      r.qualityScore=mean("quality",r.qualityScore);
      r.fruitCount+=sum(p.lots,"count");
      r.marketableFruits=U.round1((r.marketableFruits||0)+sum(p.lots,"sold"));
      r.revenue+=sum(p.lots,"revenue");
      r.yieldKg=kg;
      r.pricePerKg=Math.round(r.revenue/kg);
      r.profit=r.revenue-r.costs.total;
      r.harvested=true;
      r.success=true;
      r.report=S.buildReport(s,r);
      r.causes=r.report.causes;
      const loss=r.causes.find(c=>c.key==="dead");
      if(loss)loss.damageText="Mất phần còn lại trên cây. Các đợt đã bán vẫn được ghi nhận.";
      r.report.causes=r.causes;
      r.strengths=r.report.strengths;
      if(r.reason==="dead"){
        r.strengths=r.report.strengths=["Đã bán một phần sản lượng trước khi cây chết."];
      }
      r.achievementIds=S.evalAchievements(s,r);
    }
    const award=i=>r.achievementIds.push(medals[i][0]);
    if(r.profit>0 && p.lots.length+Number(p.lastKg>0)>=2)award(0);
    if(p.mode==="exam" && answerScore(s).total>=80)award(1);
    if(p.mode==="learn" && s.practice?.filter(Boolean).length===6 && r.harvested)award(2);
    if(r.harvested && s.health>=85 && !s.flags.residue)award(3);
    r.achievementIds=[...new Set(r.achievementIds)];
  }

  S.advanceDay=function(s){
    if(!active(s)||s.events.pending)return core.advanceDay(s);
    const v=s.p4.seed,disease=s.hidden.disease,heat=s.effects.heatToleranceDays;
    const protect=v==="heat"&&s.weather[s.day-1].temp>34&&!heat;
    if(protect)s.effects.heatToleranceDays=1;
    const result=core.advanceDay(s);
    if(protect)s.effects.heatToleranceDays=0;
    if(result.ok && active(s)){
      if(v==="hardy" && s.hidden.disease>disease)s.hidden.disease=U.round1(disease+0.6*(s.hidden.disease-disease));
      if(v==="early" && s.phase===5)s.plant.ripeness=Math.min(100,U.round1(s.plant.ripeness+2));
    }
    finalize(s);
    return result;
  };
  for(const key of ["applyEventChoice","harvest","finishUnharvested"]){
    S[key]=function(s,...args){const result=core[key](s,...args);finalize(s);return result;};
  }
  const fail=message=>({ok:false,message,tone:"warn"});
  S.applyAction=function(s,id){
    if(id==="p4-pick"||id.startsWith("p4-q-")){
      if(!active(s)||s.events.pending)return fail("Vui lòng giải quyết sự kiện trước.");
      if(id==="p4-pick"){
        const lot=preview(s);
        if(!lot)return fail("Chưa thể hái đợt này.");
        s.p4.lots.push(lot);
        s.plant.fruitCount-=lot.count;
        s.plant.ripeness=U.round1(Math.max(0,s.plant.ripeness-14));
        s.plant.overripeDays=0;
        const message="Đã hái "+lot.count+" quả · "+lot.kg+" kg · "+money(lot.revenue)+" chờ quyết toán.";
        U.decision(s,message,0,"harvest");
        U.log(s,message,"success");
        return {ok:true,message,tone:"success"};
      }
      const i=s.phase,match=/^p4-q-([0-5])-([0-2])$/.exec(id);
      if(!match||Number(match[1])!==i||s.p4.mode!=="exam"||s.p4.answers[i]!==null)return fail("Câu này đã khóa.");
      s.p4.answers[i]=Number(match[2]);
      U.log(s,"Đã nộp câu "+(i+1),"info");
      return {ok:true,message:"Đã ghi câu trả lời. Đáp án mở khi tổng kết.",tone:"info"};
    }
    const result=core.applyAction(s,id);finalize(s);return result;
  };
  V.P4={preview,answerScore};
  const exam=s=>s.p4?.mode==="exam";
  const lesson=i=>'<a target="_blank" rel="noopener" href="student-lesson-view.html?lesson='+topics[i][0]+(hasDOM && /[?&](demo|static)=1\b/.test(location.search)?'&amp;demo=1':'')+'">Bài '+topics[i][1]+' ↗</a>';
  function group(key,title,items){
    return '<label>'+title+'<select id="p4-'+key+'">'+Object.entries(items).map(([id,[label]])=>
      '<option value="'+id+'">'+label+(key==="seed"?" · "+money(V.SEED_COST+items[id][1]):"")+'</option>').join("")+
      '</select><small id="p4-'+key+'-info">'+Object.values(items)[0].at(-1)+'</small></label>';
  }
  function setup(){
    return '<section class="p4 p4-config"><strong>Thiết lập vụ mới</strong><div class="p4-grid">'+
      group("mode","Cách chơi",modes)+group("seed","Giống cà chua",seeds)+group("season","Vụ trồng",seasons)+
      '</div><small id="p4-rule">Các mùa là kịch bản mô phỏng. Chọn đất phía dưới để gieo hạt.</small></section>';
  }
  if(hasDOM){
    const style=document.createElement("link");
    style.rel="stylesheet";style.href="../css/tomato-p4.css";
    document.head.appendChild(style);
    document.addEventListener("change",e=>{
      if(!e.target.closest(".p4-config"))return;
      const original=readChoice("mode")==="original";
      for(const [key,list] of Object.entries({mode:modes,seed:seeds,season:seasons})){
        const input=document.getElementById("p4-"+key);
        input.disabled=original && key!=="mode";
        document.getElementById(input.id+"-info").textContent=input.disabled?"Theo luật P2":list[input.value].at(-1);
      }
      document.getElementById("p4-rule").textContent=readChoice("mode")==="exam"?
        "60 điểm kiến thức + 10 thu hoạch + 20 chất lượng + 10 có lãi. Câu bỏ qua được 0 điểm. Kết quả lưu trên trình duyệt.":
        "Các mùa là kịch bản mô phỏng. Chọn đất phía dưới để gieo hạt.";
    });
  }
  UI.startScreen=function(...args){
    const html=view.startScreen(...args);
    return html.replace('phí giống ','phí giống từ ').replace('<h2 class="va-section-title">Chọn loại đất',setup()+'<h2 class="va-section-title">Chọn loại đất');
  };
  function heading(s){
    const p=s.p4;
    return '<div class="p4-tag">'+modes[p.mode][0]+' · '+seeds[p.seed][0]+' · '+seasons[p.climate][0]+'</div>';
  }
  const oldPanel=V.Field.panel;
  V.Field.panel=function(s){
    if(!s.p4)return oldPanel(s);
    const p=s.p4, i=s.phase;
    if(!exam(s)){
      const links=new Set([[0,1,2,3,4,4][i],5]);
      if(s.soil.nutrients<24||s.soil.moisture<V.PHASES[i].minMoisture)links.add(2);
      if(s.hidden.disease>=30||s.hidden.pest>=30)links.add(4);
      return oldPanel(s)+'<nav class="p4 p4-links" aria-label="Bài liên quan"><b>Đọc thêm ở thẻ mới</b>'+[...links].map(lesson).join("")+'</nav>';
    }
    return '<div class="p4"><b>Đã nộp '+p.answers.filter(x=>x!==null).length+'/6 câu</b><p>Trả lời trước khi chuyển giai đoạn. Mỗi câu chỉ nộp một lần.</p></div>';
  };
  function question(s){
    const i=s.phase, q=questions[i], done=s.p4.answers[i]!==null;
    return '<section class="p4"><div class="p4-tag">Câu '+(i+1)+'/6 · 10 điểm</div><b>'+q[0]+'</b>'+
      (done?'<p>Đã nộp · '+q[1][s.p4.answers[i]]+'</p>':q[1].map((a,j)=>
      '<button class="p4-answer" data-action="p4-q-'+i+'-'+j+'" '+(s.events.pending?"disabled":"")+'>'+a+'</button>').join("")+
      '<small>Chọn để nộp ngay. Xem đáp án cuối vụ.</small>')+'</section>';
  }
  function ledger(s,ended){
    const p=s.p4;
    if(!p.lots.length && !ended && s.phase<4)return "";
    const lot=preview(s);
    const rows=p.lots.map((l,i)=>'<div class="p4-row"><span>Đợt '+(i+1)+' · ngày '+l.day+' · '+l.kg+' kg</span><b>'+money(l.revenue)+'</b></div>').join("");
    return '<section class="p4"><strong>Sổ thu hoạch</strong>'+rows+
      (ended?'<div class="p4-row"><span>Phần cuối · '+p.lastKg+' kg</span><b>'+money(p.lastRevenue)+'</b></div>':
      '<p>Còn '+s.plant.fruitCount+' quả trên cây · Đã bán '+money(sum(p.lots,"revenue"))+'</p>'+
      (lot?'<button class="p4-answer" data-action="p4-pick">Hái riêng '+lot.count+' quả · '+money(lot.revenue)+'</button>':'')+
      '<small>Chín từ 60% có thể hái riêng ⅓ số quả mỗi ngày, tối đa hai lần trước ngày 70. Độ chín trung bình phần còn lại giảm 14 điểm. Doanh thu được giữ đến cuối vụ. Nút Thu hoạch bên dưới bán phần còn lại và kết thúc vụ.</small>')+'</section>';
  }
  UI.actionsArea=function(s){
    if(!s.p4)return view.actionsArea(s);
    return heading(s)+(exam(s)?question(s):"")+ledger(s,false)+view.actionsArea(s);
  };
  UI.plantBody=s=>exam(s)?view.plantBody(s).replace(/<p class="va-plant__tip">.*?<\/p>/,""):view.plantBody(s);
  UI.eventModalBody=(s,e)=>exam(s)?view.eventModalBody(s,e).replace(/<span class="va-choice__desc">.*?<\/span>/g,""):view.eventModalBody(s,e);
  UI.warningsArea=s=>exam(s)?'<div class="p4"><strong>Thi thực hành</strong><p>Tự đánh giá chỉ số và thời tiết. Gợi ý chăm sóc tạm ẩn.</p></div>':view.warningsArea(s);
  const fieldSkip=V.Field.skip;
  V.Field.skip=(s,n)=>exam(s)&&s.p4.answers[s.phase]===null?
    {days:0,reason:"Hãy nộp câu hỏi trước khi đi nhanh."}:fieldSkip(s,n);
  UI.harvestModalBody=function(s){
    const prior=sum(s.p4?.lots||[],"revenue");
    if(!prior)return view.harvestModalBody(s);
    const est=S.estimateHarvest(s);
    return '<section class="p4">Đã bán '+money(prior)+' · Đợt cuối '+money(est.revenue)+
      '<br><b>Lãi/lỗ dự kiến cả vụ '+money(prior+est.profit)+'</b></section>'+
      view.harvestModalBody(s).replace("Lợi nhuận dự kiến","Đợt cuối trừ chi phí vụ").replace("Doanh thu dự kiến","Doanh thu đợt cuối");
  };
  function review(s){
    if(!exam(s))return "";
    const a=answerScore(s);
    return '<section class="p4"><strong>Điểm thi · '+a.total+'/100</strong><p>Đúng '+a.correct+'/6 câu · Thu hoạch '+a.harvest+'/10 · Chất lượng '+a.quality+'/20 · Lãi '+a.profit+'/10</p>'+
      '<details><summary>Đối chiếu đáp án và ôn lại</summary>'+questions.map(([prompt,opts,right,topic],i)=>{
        const picked=s.p4.answers[i];
        return '<p><b>'+(i+1)+'. '+prompt+'</b><br>'+(picked===right?"✓ Chính xác":(picked===null?"Bỏ qua":"Đã chọn "+opts[picked])+" · Đáp án đúng là "+opts[right])+'<br>'+lesson(topic)+'</p>';
      }).join("")+'</details></section>';
  }
  UI.resultScreen=function(s,...args){
    let html=view.resultScreen(s,...args);
    if(!s.p4)return html;
    const r=s.result, p=s.p4;
    if(exam(s))html=html.replace(/Thực hành \d+\/6/,"Thi "+answerScore(s).total+"/100");
    if(p.lots.length){
      const title=r.reason==="dead"?"Cây chết sau khi hái một phần":r.greenSale?"Bán phần cuối khi còn xanh":"Đã kết thúc thu hoạch";
      html=html.replace(/<span class="va-note__cover-outcome">.*?<\/span><b>.*?<\/b><\/span>/,'<span class="va-note__cover-outcome"><b>'+title+'</b></span>')
       .replace(/<span class="va-note__cover-meta">.*?<\/span>/,'<span class="va-note__cover-meta">Kết thúc ngày '+s.day+' · Tổng cộng '+r.yieldKg+' kg · '+money(r.revenue)+'</span>')
       .replace(/Sản lượng [^<]+? = Doanh thu /,"Cộng các đợt bán = Doanh thu ")
       .replace("Độ chín lúc thu","Độ chín phần cuối").replace("Tổn thương quả","Tổn thương phần cuối");
    }
    return heading(s)+review(s)+(p.lots.length?ledger(s,true):"")+html;
  };
  // Optional metadata indexed by the existing history ID. Never rewrite the v1 wrapper.
  const metaKey=V.SAVE_KEY+".p4-history";
  function meta(){
    try{return JSON.parse(window.localStorage.getItem(metaKey)||"{}")||{};}catch{return {};}
  }
  const record=V.Save.recordResult;
  V.Save.recordResult=function(s,r){
    const summary=record(s,r);
    if(summary?.id && s.p4){
      const info=meta();
      const keep=V.Save.getHistory().map(x=>x.id);
      const rows=Object.fromEntries(Object.entries(info).filter(([id])=>keep.includes(id)));
      rows[summary.id]={score:exam(s)?answerScore(s).total:null,seed:s.p4.seed,climate:s.p4.climate,
        sales:s.p4.lots.length+Number(s.p4.lastKg>0)};
      try{window.localStorage.setItem(metaKey,JSON.stringify(rows));}catch{/* The main history is already saved. */}
    }
    return summary;
  };
  UI.historyBody=function(history){
    const info=meta();
    return view.historyBody((history||[]).map(h=>{
      const x=info[h.id];
      if(!x || !Object.hasOwn(seeds,x.seed)|| !Object.hasOwn(seasons,x.climate))return h;
      return {...h,soilName:h.soilName+" · "+seeds[x.seed][0]+" · "+seasons[x.climate][0]+" · "+x.sales+" đợt"+
        (Number.isFinite(x.score)?" · Thi "+x.score+"/100":" · Học tập")};
    }));
  };
  UI.helpBody=()=>'<section class="p4"><strong>Mùa vụ và thực hành</strong><p>Chọn cách chơi trước khi gieo. Trong chế độ học, mở bài liên quan dưới cây. Khi thi, mỗi câu được nộp một lần. Sáu câu tối đa 60 điểm, thu hoạch 10, chất lượng 20 và có lãi 10.</p><p>Từ 60% độ chín, có thể hái riêng một phần ba số quả tối đa hai lần vào hai ngày khác nhau. Doanh thu được giữ riêng đến khi tổng kết. Thu hoạch toàn bộ sẽ kết thúc vụ.</p></section>'+view.helpBody();
  const load=V.Save.loadCurrent;
  V.Save.loadCurrent=function(){
    const s=load();
    if(s?.p4){
      const p=s.p4;
      if(!Object.hasOwn(seeds,p.seed)||!Object.hasOwn(seasons,p.climate)||!["learn","exam"].includes(p.mode)
        ||!Array.isArray(p.answers)||p.answers.length!==6||!p.answers.every(x=>[null,0,1,2].includes(x))
        ||!Array.isArray(p.lots)||p.lots.length>2||!p.lots.every(l=>l&&["day","count","sold","revenue","kg","quality","grade"].every(k=>Number.isFinite(l[k])))
        ||(s.status==="ended"&&!Number.isFinite(p.lastKg)))delete s.p4;
    }
    return s;
  };
})(window.VuonAo);
