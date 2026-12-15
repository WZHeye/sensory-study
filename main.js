'use strict';
const pageRoot=document.getElementById('main');
const menuInfo={
 home:['研究首页','研究概览',''],
 explore:['数据探索','数据探索','按调查队列查看研究样本、感觉功能变化及变量分布。'],
 stats:['统计分析','统计分析','比较两库基线特征，并查看 HRS 的变量筛选与关联分析。'],
 models:['模型评价','模型评价','六种算法使用相同的预测变量。HRS 按受访者分组进行内部验证，ELSA 用于外部验证。'],
 predict:['风险预测','个体风险预测','以当前访谈为基线，估计 18–30 个月后的下一轮访谈中同时存在视力和听力困难的概率。'],
 explain:['模型解释','模型解释','查看总体变量贡献，并追踪单次预测如何从参考水平变化到最终结果。']
};
const elById=id=>document.getElementById(id);
const percent=n=>(n*100).toFixed(2)+'%';
function selector(){return `<div class="segment" aria-label="选择队列"><button data-co="HRS">HRS · 美国</button><button data-co="ELSA">ELSA · 英格兰</button></div>`}
function connect(fn){const pick=s=>{document.querySelectorAll('[data-co]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.co===s));fn(s)};document.querySelectorAll('[data-co]').forEach(btn=>btn.onclick=()=>pick(btn.dataset.co));pick('HRS')}
function iris(){
 let s=`<svg aria-hidden="true" viewBox="0 0 560 350"><defs><linearGradient id="line"><stop stop-color="#60cdfa" stop-opacity="0"/><stop offset=".31" stop-color="#7eeadf"/><stop offset=".7" stop-color="#9debd6"/><stop offset="1" stop-color="#60cdfa" stop-opacity=".15"/></linearGradient><radialGradient id="ir"><stop stop-color="#39bda9" stop-opacity=".55"/><stop offset="1" stop-color="#0c6069" stop-opacity="0"/></radialGradient></defs><circle cx="281" cy="175" r="174" fill="url(#ir)"/><g fill="none" stroke="url(#line)">`;
 for(let i=0;i<31;i++){let d=i-15;s+=`<path d="M-10 ${180+d*4} C120 ${10-d*3} 168 ${370-d*2} 285 ${236+d*3} S458 ${41+d*5} 595 ${218-d*3}" stroke-width="1" opacity=".38"/><path d="M-10 ${170-d*4} C120 ${340+d*3} 168 ${-20+d*2} 285 ${114-d*3} S458 ${309-d*5} 595 ${132+d*3}" opacity=".36"/>`}
 s+='</g><g transform="translate(281 175)" stroke="#a9fcec" fill="none">';
 for(let i=0;i<160;i++)s+=`<path transform="rotate(${i*2.25})" d="M0 -52V-${57+Math.abs(Math.sin(i*7))*8}" stroke-width="1.2" opacity=".74"/>`;
 for(let i=0;i<21;i++){let h=4+Math.exp(-((i-10)**2)/28)*(15+17*Math.sin(i*2.3)**2);s+=`<path d="M${(i-10)*4} ${-h}v${h*2}" stroke-width="2" stroke-linecap="round"/>`}
 return s+'<circle r="107" opacity=".35" stroke-dasharray="2 5"/><circle r="141" opacity=".15"/><circle r="77" opacity=".6"/><circle r="5" cy="-107" fill="#86ebd9"/><circle r="4" cx="141" fill="#86ebd9"/></g></svg>';
}
function homePage(){
 pageRoot.innerHTML=`<article class="hero">${iris()}<div class="eyebrow">HRS &nbsp; × &nbsp; ELSA　 /　 LONGITUDINAL STUDY</div><h1>老年人双重感觉困难<br>风险预测研究</h1><p>对于已有视功能困难、听力尚可的老年人，如何识别约两年后可能同时出现视听困难的人群？</p><div class="links"><a href="#predict" class="call">体验风险预测　→</a><a href="#models" class="ghost">比较六种模型</a></div></article>
 <div class="numbers">${[['7,393','独立受访者（人）'],['12,469','随访区间（个）'],['1,544','双重感觉困难事件（个）'],['0.771','主模型外部验证 AUC']].map(([v,k])=>`<section><b>${v}</b><span>${k}</span></section>`).join('')}</div>
 <div class="columns"><section class="panel"><div class="lined"><h2>当前听力与随访结局</h2>${selector()}</div><p>按基线自评听力分组，比较下一轮访谈中双重感觉困难的比例。</p><div id="homebars"></div><a href="#explore" class="more">查看四种感觉状态的流向　→</a></section>
 <section class="panel"><h2>研究路径</h2>${[['stats','统计分析','从 17 项基线变量中筛选预测因子'],['models','开发与验证','HRS 按人分组，ELSA 外部验证'],['explain','模型解释','当前听力、既往听力与远视力的贡献']].map(([id,a,b],i)=>`<a class="route" href="#${id}"><strong>0${i+1}</strong><span>${a}<small>${b}</small></span>↗</a>`).join('')}</section></div>`;
 connect(s=>{let h=s==='HRS';elById('homebars').innerHTML=(h?[5.05,6.77,17.79]:[2.20,5.66,15.64]).map((p,i)=>`<div class="hbar"><span>${['极好','很好','好'][i]}</span><div class="track"><i style="width:${p*5}%;background:${h?'#087f79':'#cc642e'}"></i></div><b>${p.toFixed(2)}%</b></div>`).join('')+`<p class="small">${h?'HRS　5,532 人 · 9,488 个区间 · 事件比例 12.93%':'ELSA　1,861 人 · 2,981 个区间 · 事件比例 10.63%'}</p>`})
}
const grades=['极好','很好','好','一般','差'];
const vision=['好及以上','一般','差','失明'];
const items={
 age90:['年龄（岁）',null,65,120],male:['性别',['女性','男性']],hearing_grade:['当前听力',grades,1],prior_hgrade:['前一轮听力',[...grades,'未知'],1],
 distance:['远视力',vision],near:['近视力',vision],lung_dx:['慢性肺部疾病史',['无','有']],depress_screen:['抑郁症状筛查',['阴性','阳性']],recall20:['词语回忆总分（0–20）',null,0,20],iadl4:['IADL 困难数（0–4）',['0','1','2','3','4']]};
const examples=[[69,0,2,2,0,1,0,0,13,0],[76,0,3,'',1,1,0,0,9,0],[83,1,3,4,2,1,0,0,8,1]];
const keys=Object.keys(items);
let saved=examples[1].slice(),preset=1;
const simple={age90:'年龄',hearing_grade:'基线听力',prior_hgrade:'既往听力',male:'性别',distance:'远视力',near:'近视力',lung_dx:'慢性肺病',depress_screen:'抑郁症状',history_missing:'既往听力缺失标记',recall20:'词语回忆',iadl4:'IADL 困难数'};
function compute(){
 let input={};
 for(let [i,x] of saved.entries()){
  const key=keys[i],n=Number(x);
  if(x===''&&key==='prior_hgrade'){input[key]=null;continue}
  if(x===''||!Number.isInteger(n))return '请填写完整的整数年龄和词语回忆总分。';
  input[key]=n;
 }
 if(input.age90<65)return '研究对象的基线年龄为 65 岁及以上，当前年龄超出模型适用范围。';
 if(input.age90>120)return '请核对年龄输入。90 岁及以上统一按 90 岁计算。';
 if(input.hearing_grade>3)return '当前已有听力困难，不符合本研究的基线条件。';
 if(!input.distance&&!input.near)return '远、近视力均为好及以上，不符合本研究的基线视功能困难标准。';
 if(input.recall20<0||input.recall20>20)return '词语回忆总分应在 0–20 分之间。';
 if(input.distance===3||input.near===3)input.near=input.distance=2;
 return window.sensoryPredict(input);
}
function tag(p){let high=p.probability>=p.threshold;return `<div class="lined"><b class="big">${percent(p.probability)}</b><span class="risk ${high?'':'low'}">${high?'达到分类阈值':'低于分类阈值'}</span></div><div class="gauge"><i style="width:${percent(p.probability)};background:${high?'#cc642e':'#087f79'}"></i></div><div class="muted">竖线为 HRS 分类阈值 ${percent(p.threshold)}</div>`}
function predictPage(){
 pageRoot.innerHTML=`<div class="calc"><section class="panel"><div class="lined"><h2>基线与既往信息</h2><button class="link" id="reset">重置</button></div><div class="presets"><span class="muted">模拟案例</span>${['A · 69 岁','B · 76 岁','C · 83 岁'].map((v,i)=>`<button data-sample="${i}">${v}</button>`).join('')}</div><form class="fields" id="inputs">${keys.map((k,i)=>{let [name,options,offset=0,max]=items[k];return `<label>${name}${options?`<select name="${k}">${options.map((v,j)=>`<option value="${v==='未知'?'':j+offset}">${v}</option>`).join('')}</select>`:`<input type="number" step="1" min="${offset}" max="${max}" name="${k}" required>`}</label>`}).join('')}</form>
 <div class="rules">自评采用日常使用眼镜或助听器时的状态。若任一视力项为失明，两项均按最差等级计。前一轮指基线前 18–30 个月的相邻访谈，缺访或间隔不符请选择“未知”。</div>
 <details><summary>量表与评分说明</summary><p>CES-D-8 总分达到 3 分为筛查阳性。即时与延迟词语回忆各 0–10 分。IADL 汇总购物、做饭、服药和管理钱财四项活动中的困难项目数。</p></details></section><section class="panel"><h2>下一轮双重感觉困难的预测概率</h2><div id="result" aria-live="polite"></div><hr><p>预测来自全部 HRS 开发数据拟合的 Logistic 回归。ELSA 中平均预测风险 13.02%，实际事件比例 10.63%，存在总体高估。</p><p class="small">仅用于课程演示。该截点由统计方法确定，不能作为诊断或转诊标准。输入仅在当前页面会话中使用。</p></section></div>`;
 const form=elById('inputs');
 function refresh(){
 document.querySelectorAll('[data-sample]').forEach(b=>b.classList.toggle('active',Number(b.dataset.sample)===preset));
 let p=compute();
 elById('result').innerHTML=typeof p==='string'?`<div class="warn">${p}</div>`:tag(p)+`<hr><h2>主要预测贡献</h2>${Object.entries(p.contributions).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,4).map(([k,v])=>`<div class="lined" style="margin:10px 0"><span>${simple[k]}</span><b style="color:${v>0?'#b95121':'#087f79'}">${v>0?'+':''}${v.toFixed(3)}</b></div>`).join('')}<p class="small">对数优势尺度，正值推高预测，负值降低预测。${saved[3]===''?'既往听力按 HRS 众数“好”填补，并启用缺失标记。':''}${+saved[0]>90?'年龄按 90 岁计。':''}</p><a href="#explain" class="go">查看本例贡献瀑布图　→</a>`;
 }
 function fill(i){if(i!==undefined){preset=i;saved=examples[i].slice()}keys.forEach((k,j)=>form.elements[k].value=saved[j]);refresh()}
 elById('reset').onclick=()=>fill(1);
 document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>fill(+b.dataset.sample));
 form.onsubmit=e=>e.preventDefault();
 form.oninput=()=>{saved=keys.map(k=>form.elements[k].value);preset=-1;refresh()};
 fill()
}

const globalRanks={"HRS":{"age90":0.14876085669596376,"hearing_grade":0.4431545257356259,"distance":0.24239195994619905,"near":0.12105073143904052,"male":0.094882385055832,"lung_dx":0.048768203017007426,"depress_screen":0.13599826761897063,"recall20":0.12414567067342622,"iadl4":0.024751321896245175,"prior_hgrade":0.25840031097484045,"history_missing":0.061913976630381534},"ELSA":{"age90":0.14944232992831277,"hearing_grade":0.44859472097320097,"distance":0.24061575202578317,"near":0.1191927129141595,"male":0.09619571792028604,"lung_dx":0.044487450095884375,"depress_screen":0.13930034406824096,"recall20":0.13319485622687444,"iadl4":0.025217376585019418,"prior_hgrade":0.2806631664931872,"history_missing":0.06009172273902284}};

function waterfall(p){
 const sorted=Object.entries(p.contributions).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
 const points=[p.base];
 sorted.forEach(([k,v])=>points.push(points.at(-1)+v));
 const lo=Math.min(...points),hi=Math.max(...points);
 const sx=v=>132+(v-lo)/Math.max(.01,hi-lo)*242;
 const guide=x=>`<path d="M${x} 29V395" stroke="#bdd0d5" stroke-dasharray="4 4"/>`;
 let content=`<text x="1" y="17">参考值</text><text x="459" y="17" text-anchor="end">${p.base.toFixed(3)}</text>${guide(sx(lo))}${guide(sx(hi))}<circle cx="${sx(p.base)}" cy="15" r="4" fill="#163d54"/>`;
 sorted.forEach(([key,v],i)=>{
 let y=48+i*31,left=sx(points[i]),right=sx(points[i+1]),c=v>0?'#cc642e':'#087f79';
 content+=`<g><title>${simple[key]}　${v.toFixed(5)}</title><path d="M${left} ${y-25}V${y}" stroke="#758b96" stroke-dasharray="2 2"/><text x="1" y="${y+5}">${simple[key]}</text><rect x="${Math.min(left,right)}" y="${y-7}" width="${Math.max(1,Math.abs(right-left))}" height="14" rx="2" fill="${c}"/><text x="459" y="${y+5}" text-anchor="end" fill="${c}">${v>0?'+':''}${v.toFixed(3)}</text></g>`
 });
 return `<svg class="wf" viewBox="0 0 462 415" role="img" aria-label="当前案例 SHAP 贡献瀑布图"><g font-size="14" fill="#173c50">${content}<path d="M${sx(p.logit)} 365v31" stroke="#789ba0" stroke-dasharray="2 2"/><circle cx="${sx(p.logit)}" cy="396" r="4" fill="#13384f"/><text x="1" y="401">最终对数优势</text><text x="459" y="401" text-anchor="end">${p.logit.toFixed(3)}</text></g></svg>`;
}
function explainPage(){
 let p=compute();
 elById('bodyArea').innerHTML=`<article class="exp"><section class="panel"><div class="lined"><h2>总体变量贡献</h2>${selector()}</div><p>使用最终 Logistic 模型与同一 HRS 参考分布，按平均绝对 SHAP 值排序。</p><div id="ranks"></div><div class="groupblock"><h2>怎样读这两张图？</h2><p>左图衡量每项变量在整个队列的平均贡献幅度。个体瀑布图从 HRS 的平均对数优势出发，逐项加上当前案例的贡献，再换算为概率。</p><p>SHAP 解释模型预测。相关变量之间可能共享信息，贡献大小不能解释为改变某一项所产生的干预效果。</p></div></section>
 <section class="panel"><div class="lined"><h2>${preset<0?'当前输入':'模拟案例 '+['A','B','C'][preset]} · 个体解释</h2><a href="#predict" class="more">修改输入 →</a></div>
 ${typeof p==='string'?`<p class="warn">${p}</p>`:`<div class="lined"><b class="big">${percent(p.probability)}</b><span class="leg"><i style="background:#cc642e"></i>推高预测<i style="background:#087f79"></i>降低预测</span></div><p>${saved[0]} 岁 · 当前听力${grades[Number(saved[2])-1]} · 既往听力${grades[Number(saved[3])-1]||'未知'}。贡献以对数优势计。</p>${waterfall(p)}`}</section></article>`;
 connect(site=>{elById('ranks').innerHTML=Object.entries(globalRanks[site]).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="hbar"><span>${simple[k]}</span><div class="track"><i style="width:${v*200}%;background:${site==='HRS'?'#087f79':'#cc642e'}"></i></div><b>${v.toFixed(3)}</b></div>`).join('')})
}
function showDistribution(){
 const box=document.createElement('section');
 box.className='panel';
 box.style.marginTop='18px';
 box.innerHTML='<div class="lined"><h2>ELSA · 变量贡献分布</h2><div class="segment"><button aria-pressed="true">SHAP 蜂群图</button><button aria-pressed="false">关键变量关系</button></div></div><p></p><a target="_blank" title="打开原图"><img style="display:block;width:100%;max-width:880px;margin:auto"></a>';
 const swap=i=>{
 const name=i?'effects.png':'swarm.png';
 box.querySelector('img').src=box.querySelector('a').href=name;
 box.querySelector('img').alt=i?'既往听力、基线听力与远视力的 SHAP 贡献':'ELSA 全部变量的 SHAP 值分布';
 box.querySelector('p').textContent=i?'左至右依次展示基线听力、既往听力和远视力。听力由 1（极好）至 5（差），基线仅保留 1–3 级。远视力 0、1、2 依次代表好及以上、一般、差或失明。点击图像可放大。':'横向位置表示单项贡献，颜色表示该变量的取值由低到高，灰色表示原始值缺失。点击图像可放大。';
 box.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.onclick=()=>swap(j)});
 };
 swap(0);elById('bodyArea').append(box);
}
function routePage(){
 const tag=location.hash.slice(1),id=Object.hasOwn(menuInfo,tag)?tag:'home';
 elById('nav').innerHTML=Object.entries(menuInfo).map(([k,x])=>`<a href="#${k}" ${k===id?'aria-current="page"':''}>${x[0]}</a>`).join('');
 document.title=menuInfo[id][1]+' · 视听研究';
 if(id==='home'){homePage()}else{
 pageRoot.innerHTML=`<div class="headrow"><div><div class="eyebrow">SENSORY STUDY　 /　 0${Object.keys(menuInfo).indexOf(id)}</div><h1>${menuInfo[id][1]}</h1><p>${menuInfo[id][2]}</p></div>${['models','explore'].includes(id)?selector():''}</div><div id="bodyArea"></div>`;
 const el=elById('bodyArea');
 if(id==='explore')connect(s=>window.renderExplore(el,s));
 if(id==='stats')window.renderStats(el);
 if(id==='models')connect(s=>window.renderModels(el,s));
 if(id==='predict')predictPage();
 if(id==='explain'){explainPage();showDistribution()}
 }
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',routePage);
routePage();

