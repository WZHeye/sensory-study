/* Interactive report of paired HRS and ELSA validation results. */
(function(){
'use strict';
const ids=['Logistic','RF','XGB','SVM','MLP','NB'];
const names=['Logistic','随机森林','XGBoost','支持向量机','多层感知机','朴素贝叶斯'];
const colors=['#007b72','#4a75ab','#cd5724','#be8a18','#85569f','#687789'];
const dashed=['','7 3','3 2','','7 2 2 2','2 2'];
const num=(a,n=3)=>a.toFixed(n).replace(/^-0\.000$/,'0.000');
const pct=(a,n=1)=>a==null?'—':(a*100).toFixed(n)+'%';
const count=x=>x.toLocaleString('en-US');
const ratio=(a,b)=>b?a/b:null;
const css=`
.srv{--ink:#153c50;--muted:#516a79;--teal:#087f79;color:var(--ink);font-size:14px;font-variant-numeric:tabular-nums;display:grid;gap:20px;line-height:1.6;min-width:0;grid-template-columns:minmax(0,1fr)}
.srv *{box-sizing:border-box}
.srv .sv-card{background:white;border:1px solid #dce5e9;padding:21px 23px;border-radius:14px;min-width:0}
.srv .sv-head,.srv .sv-flex{display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between}
.srv .sv-title{font-size:18px;line-height:1.4;letter-spacing:0;color:#15384a;font-weight:700;margin:0}
.srv .sv-note{font-size:13px;line-height:1.7;color:var(--muted);margin:8px 0 0}
.srv .sv-link{font:inherit;font-size:13px;background:#f4faf9;border:1px solid #c7dfdb;color:#096963;cursor:pointer;border-radius:8px;min-height:32px;padding:5px 12px;box-shadow:none}
.srv .sv-link:hover{background:#e4f5f3}
.srv .sv-scroll{overflow:auto;margin-top:14px}
.srv table.sv-table{margin:0;width:100%;min-width:820px;border-collapse:collapse;display:table;text-align:right;white-space:nowrap;line-height:1.45;font-size:14px}
.srv .sv-table td,.srv .sv-table th{padding:11px 10px;text-align:right;border:0;border-bottom:1px solid #ebf0f3;background:none;color:var(--ink)}
.srv .sv-table th{background:#f2f6f8;font-size:13px;color:#4b6172;font-weight:550}
.srv .sv-table td:first-child,.srv .sv-table th:first-child{text-align:left}
.srv .sv-table tr:first-child td{background:#eff9f7;color:#006b65}
.srv .sv-table small{font-size:12px;color:#57717e;letter-spacing:0}
.srv .sv-table td b{font-weight:620}
.srv .sv-dot{display:inline-block;width:9px;height:9px;border-radius:50%;flex-shrink:0;margin-right:7px}
.srv .sv-choice{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin:15px 0 1px}
.srv .sv-choice label{font-size:13px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;padding:7px 11px;background:#fafcfd;border:1px solid #dae4e8;border-radius:8px;white-space:nowrap}
.srv .sv-choice input{appearance:auto;box-shadow:none;border-radius:3px;height:15px;width:15px;margin:0;cursor:pointer;accent-color:var(--color)}
.srv .sv-choice label:has(:not(:checked)){color:#667e8c}
.srv .sv-choice label:has(:checked){color:var(--color);border-color:color-mix(in srgb,var(--color) 40%, white);background:color-mix(in srgb,var(--color) 5%, white)}
.srv .sv-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;min-width:0}
.srv .sv-chart{position:relative;min-width:0}
.srv .sv-chart svg{width:100%;display:block;height:auto;font-family:inherit;touch-action:pan-y}
.srv .sv-chart text{fill:#516978;font-size:13px}
.srv .sv-chart .sv-title{font-size:16px}
.srv .sv-chart .sv-note{margin:0 0 9px;font-size:12px}
.srv .sv-tooltip{position:absolute;box-shadow:0 8px 22px #07283d1c;padding:9px 13px;background:rgba(255,255,255,.98);border:1px solid #dce5e9;z-index:10;pointer-events:none;line-height:1.75;border-radius:10px;font-size:12px;color:#203e50;width:174px}
.srv .sv-tooltip div{display:flex;align-items:center;gap:4px}
.srv .sv-tooltip b{margin-left:auto}
.srv .sv-tooltip strong{display:block;padding-bottom:4px;margin-bottom:4px;border-bottom:1px solid #ebf1f3}
.srv .sv-controls{margin-top:16px;display:grid;grid-template-columns:180px 1fr;gap:24px;align-items:center}
.srv .sv-controls select{appearance:auto;font:inherit;color:#14364b;padding:8px 10px;border:1px solid #cedee1;width:100%;background:white;border-radius:8px;cursor:pointer;margin-top:5px}
.srv .sv-controls input[type=range]{width:100%;height:7px;appearance:auto;accent-color:var(--teal);padding:0;margin:10px 0;cursor:pointer;display:block}
.srv .sv-controls output{font-weight:700;font-size:21px;color:var(--teal)}
.srv .sv-ends{font-size:12px;color:#57717e}
.srv .sv-results{display:grid;grid-template-columns:minmax(0,1.28fr) minmax(0,1fr);align-items:center;gap:26px;margin-top:17px}
.srv .sv-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.srv .sv-stats>div{border-radius:9px;background:#f3f7f9;padding:11px}
.srv .sv-stats b{display:block;font-size:clamp(18px,1.6vw,24px);font-weight:650;line-height:1.4;color:#143e56}
.srv .sv-stats span{font-size:12px;color:#516978}
.srv .sv-matrix{display:grid;grid-template-columns:auto 1fr 1fr;gap:5px;text-align:center;align-items:center;font-size:13px}
.srv .sv-matrix>span{color:#516978;font-size:12px;padding:0 4px}
.srv .sv-matrix>div{background:#e3f4f0;color:#046c63;border-radius:9px;padding:9px 2px;line-height:1.5}
.srv .sv-matrix .sv-err{background:#fff2e9;color:#a14923}
.srv .sv-matrix b{display:block;font-weight:650;font-size:20px}
.srv .sv-help{margin:16px 0 0;border-left:3px solid #81b6b4;padding:8px 13px;color:#33566a;background:#f4faf9;font-size:13px}
@media(max-width:950px){.srv .sv-results{grid-template-columns:1fr}.srv .sv-grid{gap:10px}.srv .sv-card{padding:15px}}
@media(max-width:730px){.srv .sv-grid,.srv .sv-controls{grid-template-columns:1fr}.srv .sv-table td:first-child,.srv .sv-table th:first-child{position:sticky;left:0;background:#f8fbfc}.srv .sv-controls{gap:10px}.srv .sv-choice label{padding:6px 7px}.srv .sv-stats{grid-template-columns:repeat(2,1fr)}.srv .sv-stats>div{padding:8px 10px}.srv .sv-title{font-size:16px}.srv .sv-chart text{font-size:15px}}
`;
function drawChart(el,key,d,shown){
  const cfg={
    roc:['ROC 曲线','假阳性率','敏感度','虚线表示随机排序。'],
    pr:['精确率与召回率','召回率','精确率',`虚线为事件比例 ${pct(d.events/d.n,2)}。`],
    cal:['风险校准','平均预测风险','实际事件比例','圆点为风险分组，斜虚线表示理想校准。'],
    dca:['决策曲线','风险阈值','净获益 / 100 个区间','斜虚线为全部评估，水平线为均不评估。']
  }[key];
  const [title,xname,yname,note]=cfg;
  const decision=key==='dca', calibration=key==='cal', pr=key==='pr';
  const minX=decision ? .05 : 0,maxX=decision ? .5 : calibration ? .7 : 1,minY=decision?-3:0,maxY=decision?10:maxX;
  const xTicks=decision?[.05,.10,.20,.30,.40,.50]:calibration?[0,.1,.2,.3,.4,.5,.6,.7]:[0,.2,.4,.6,.8,1];
  const yTicks=decision?[-2,0,2,4,6,8,10]:xTicks;
  const l=52,t=29,r=458,b=241,w=r-l,h=b-t;
  const X=x=>l+(x-minX)*w/(maxX-minX),Y=y=>b-(y-minY)*h/(maxY-minY);
  const line=(x,y,x2,y2,extra='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" ${extra}/>`;
  const path=pts=>`M${pts.map(z=>num(X(z[0]),2)+' '+num(Y(z[1]),2)).join('L')}`;
  const txt=(x,y,s,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
  const axisx=x=>decision||calibration?pct(x,0):num(x,1);
  const axisy=y=>decision?String(y):axisx(y);
  const valueX=x=>decision?pct(x,0):calibration?pct(x):num(x);
  const valueY=y=>decision?num(y,2):calibration?pct(y):num(y);
  const prevalence=d.events/d.n;
  let svg=`<svg viewBox="0 0 480 303" role="img" aria-label="${title}，横轴${xname}，纵轴${yname}"><defs><clipPath id="sv-c-${key}"><rect x="${l-2}" y="${t-2}" width="${w+4}" height="${h+4}"/></clipPath></defs>`;
  svg+=txt(l,16,yname,'start')+txt((l+r)/2,293,xname);
  xTicks.forEach(x=>svg+=line(X(x),t,X(x),b,'stroke="#e7eef1"')+txt(X(x),b+21,axisx(x)));
  yTicks.forEach(y=>svg+=line(l,Y(y),r,Y(y),'stroke="#e7eef1"')+txt(l-10,Y(y)+4,axisy(y),'end'));
  svg+=`<g clip-path="url(#sv-c-${key})" fill="none">`;
  if(decision){
    const all=Array.from({length:91},(_,i)=>{const q=(10+i)/200;return [q,100*(prevalence-q)/(1-q)]});
    svg+=`<path d="${path(all)}" stroke="#5d6e78" stroke-dasharray="5 4" stroke-width="1.5"/>`+line(l,Y(0),r,Y(0),'stroke="#5d6e78" stroke-width="1.4"');
  }else svg+=line(l,pr?Y(prevalence):b,r,pr?Y(prevalence):t,'stroke="#637682" stroke-dasharray="5 4" stroke-width="1.4"');
  shown.slice().reverse().forEach(i=>{
    const pts=d.models[ids[i]][key];
    svg+=`<path d="${path(pts)}" stroke="${colors[i]}" stroke-width="${i===0?2.4:1.8}" stroke-dasharray="${dashed[i]}" stroke-linejoin="round"/>`;
    if(calibration) svg+=pts.map(v=>`<circle cx="${X(v[0])}" cy="${Y(v[1])}" r="3.2" fill="${colors[i]}" stroke="#fff" stroke-width=".75"/>`).join('');
  });
  svg+='</g><g class="sv-cursor" style="display:none"></g></svg>';
  el.innerHTML=`<h3 class="sv-title">${title}</h3><p class="sv-note">${note}</p>${svg}<div class="sv-tooltip" hidden></div>`;
  const target=el.querySelector('svg'),tooltip=el.querySelector('.sv-tooltip'),cross=target.querySelector('.sv-cursor');
  function reset(){tooltip.hidden=true;cross.style.display='none'}
  function hover(e){
    const box=target.getBoundingClientRect(),parent=el.getBoundingClientRect();
    const px=(e.clientX-box.left)*480/box.width,py=(e.clientY-box.top)*303/box.height;
    if(px<l-6||px>r+6||py<t-6||py>b+6) return reset();
    const x=Math.max(minX,Math.min(maxX,minX+(px-l)*(maxX-minX)/w));
    const pointList=[];
    let heading=`${xname} ${valueX(x)}`;
    const values=shown.map(i=>{
      const pts=d.models[ids[i]][key];let a=0,z=pts.length-1;
      while(z-a>1){const m=(a+z)>>1;if(pts[m][0]<x)a=m;else z=m}
      let [vx,vy]=pts[x-pts[a][0]<pts[z][0]-x?a:z];
      if(!calibration&&!decision && pts[z][0]>pts[a][0]){
        vx=x;vy=pts[a][1]+(x-pts[a][0])*(pts[z][1]-pts[a][1])/(pts[z][0]-pts[a][0]);
      }
      pointList.push(`<circle r="4" cx="${X(vx)}" cy="${Y(vy)}" fill="${colors[i]}" stroke="white" stroke-width="1.3"/>`);
      if(decision)heading=`${xname} ${valueX(vx)}`;
      if(calibration)heading='相邻组预测值 / 实际值';
      return `<div><i class="sv-dot" style="background:${colors[i]};margin-right:0"></i>${calibration?ids[i]:names[i]}<b>${calibration?valueX(vx)+' / ':''}${valueY(vy)}</b></div>`;
    });
    cross.innerHTML=line(X(x),t,X(x),b,'stroke="#91a6af" stroke-dasharray="3 3"')+pointList.join('');
    cross.style.display='';tooltip.innerHTML=`<strong>${heading}</strong>${values.join('')}`;
    tooltip.hidden=false;
    const pos=e.clientX-parent.left;
    tooltip.style.left=Math.max(5,Math.min(parent.width-180,pos+190<parent.width?pos+12:pos-185))+'px';
    tooltip.style.top=Math.max(5,Math.min(parent.height-tooltip.offsetHeight-5,e.clientY-parent.top-38))+'px';
  }
  target.addEventListener('pointermove',hover);
  target.addEventListener('pointerdown',hover);
  target.addEventListener('pointerleave',reset);
}
window.renderModels=function renderModels(el,site){
  const d=window.sensoryPlots[site];
  if(!document.getElementById('sv-model-style')){
    const style=document.createElement('style');style.id='sv-model-style';style.textContent=css;document.head.appendChild(style);
  }
  el.innerHTML=`<div class="srv">
    <section class="sv-card">
      <div class="sv-head"><h3 class="sv-title">六种模型的验证表现</h3>
      <span class="sv-note">${site==='HRS'?'按人分组的折外预测':'固定模型的外部预测'} · ${count(d.people)} 人 · ${count(d.n)} 个区间 · ${count(d.events)} 个事件</span></div>
      <div class="sv-choice" role="group" aria-label="选择比较模型">${ids.map((id,i)=>`<label style="--color:${colors[i]}"><input type="checkbox" value="${i}" checked>${names[i]}</label>`).join('')}
      <button type="button" class="sv-link sv-toggle">仅主模型</button></div>
      <div class="sv-scroll" tabindex="0"><table class="sv-table"><thead><tr><th>模型</th><th>AUC（95% CI）</th><th>AP（95% CI）</th><th>Brier 评分</th><th>校准截距</th><th>校准斜率</th><th>净获益 / 100</th></tr></thead><tbody></tbody></table></div>
      <p class="sv-note">AUC 衡量风险排序能力，AP 为平均精确率。Brier 评分越低，平均预测误差越小。净获益按 15% 风险阈值计算。95% 置信区间按受访者整组重抽样 1,000 次估计。</p>
    </section>
    <div class="sv-grid">${['roc','pr','cal','dca'].map(k=>`<section class="sv-card sv-chart" data-curve="${k}"></section>`).join('')}</div>
    <section class="sv-card">
      <div class="sv-head"><h3 class="sv-title">分类阈值与随访工作量</h3><button type="button" class="sv-link sv-reset">恢复 HRS 阈值</button></div>
      <p class="sv-note">初始阈值取 HRS 折外预测中约登指数最大的截点。滑动以比较不同阈值下的分类结果，演示范围为 5% 至 50%。</p>
      <div class="sv-controls">
        <label>预测模型<select class="sv-select">${ids.map((m,i)=>`<option value="${m}">${names[i]}</option>`).join('')}</select></label>
        <div><div class="sv-flex"><label for="sv-risk-cut">判为高风险的概率阈值</label><output for="sv-risk-cut"></output></div>
        <input type="range" min="5" max="50" step="0.5" id="sv-risk-cut" aria-label="分类阈值">
        <div class="sv-flex sv-ends"><span>5%</span><span class="sv-info"></span><span>50%</span></div></div>
      </div>
      <div class="sv-results"><div class="sv-stats"></div><div class="sv-matrix"></div></div>
      <p class="sv-help" aria-live="polite"></p>
    </section></div>`;
  const root=el.querySelector('.srv'), get=s=>root.querySelector(s),checks=Array.from(root.querySelectorAll('.sv-choice input'));
  const select=get('.sv-select'),slider=get('input[type=range]');
  const fmtCI=v=>`<b>${num(v[0])}</b> <small>(${num(v[1])}–${num(v[2])})</small>`;
  function refresh(){
    const shown=checks.map((c,i)=>c.checked?i:-1).filter(x=>x>=0);
    checks.forEach(c=>c.disabled=c.checked&&shown.length===1);
    get('.sv-toggle').textContent=shown.length===ids.length?'仅主模型':'选中全部';
    get('tbody').innerHTML=shown.map(i=>{
      const m=d.models[ids[i]];
      return `<tr><td><i class="sv-dot" style="background:${colors[i]}"></i>${names[i]}${i===0?' · 主模型':''}</td><td>${fmtCI(m.auc)}</td><td>${fmtCI(m.ap)}</td><td>${num(m.brier,4)}</td><td>${num(m.intercept)}</td><td>${num(m.slope)}</td><td>${num(m.dca[10][1],2)}</td></tr>`;
    }).join('');
    root.querySelectorAll('.sv-chart').forEach(chart=>drawChart(chart,chart.dataset.curve,d,shown));
  }
  checks.forEach(c=>c.addEventListener('change',refresh));
  get('.sv-toggle').onclick=()=>{
    const all=checks.every(c=>c.checked);
    checks.forEach((c,i)=>c.checked=!all||i===0);
    refresh();
  };
  function result(fixed){
    const m=d.models[select.value],t=fixed?m.t:Number(slider.value)/100;
    if(fixed)slider.value=Math.round(t*200)/2;
    get('output').textContent=pct(t,2);
    get('.sv-info').textContent=fixed?'HRS 约登阈值 · 按原精度计算':'自选阈值 · 每档 0.5 个百分点';
    slider.setAttribute('aria-valuetext',pct(t,2));
    const [tp,fp]=fixed?m.default:m.matrix[Number(slider.value)*2-10],fn=d.events-tp,tn=d.n-d.events-fp;
    const sn=tp/d.events,sp=tn/(tn+fp),nb=(tp-fp*t/(1-t))*100/d.n;
    const vals=[['敏感度',pct(sn)],['特异度',pct(sp)],['阳性预测值',pct(ratio(tp,tp+fp))],['阴性预测值',pct(ratio(tn,tn+fn))],['准确率',pct((tp+tn)/d.n)],['F1 值',num(2*tp/(2*tp+fp+fn))],['高风险比例',pct((tp+fp)/d.n)],['净获益 / 100',num(nb,2)]];
    get('.sv-stats').innerHTML=vals.map(v=>`<div><span>${v[0]}</span><b>${v[1]}</b></div>`).join('');
    get('.sv-matrix').innerHTML=`<span>区间数</span><span>预测低风险</span><span>预测高风险</span><span>实际非事件</span><div>真阴性<b>${count(tn)}</b></div><div class="sv-err">假阳性<b>${count(fp)}</b></div><span>实际事件</span><div class="sv-err">假阴性<b>${count(fn)}</b></div><div>真阳性<b>${count(tp)}</b></div>`;
    get('.sv-help').textContent=`${site} 的 ${count(d.n)} 个随访区间中，${count(tp+fp)} 个区间被判为高风险。实际发生的 ${count(d.events)} 个事件中，识别出 ${count(tp)} 个，漏判 ${count(fn)} 个。`;
  }
  slider.addEventListener('input',()=>result(false));
  select.addEventListener('change',()=>result(true));
  get('.sv-reset').onclick=()=>result(true);
  refresh();result(true);
};
})();

