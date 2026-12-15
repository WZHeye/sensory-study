(function(){
'use strict';
const D=window.studyExploreData, ink='#174865', sea='#087f79', orange='#cc642e', dim='#60778a', grid='#deeaee';
const N=n=>n.toLocaleString('en-US'), pct=(a,b)=>`${(100*a/b).toFixed(2)}%`, text=(x,y,s,fill=ink,size=14,a='start',w=500)=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${a}" fill="${fill}" font-weight="${w}">${s}</text>`, line=(x,y,u,v,c=grid,t=1)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${t}"/>`;
const css=document.createElement('style');
css.textContent=`
.xp{color:#173d56;font-size:14px;line-height:1.6;font-variant-numeric:tabular-nums;display:grid;gap:19px;min-width:0;grid-template-columns:minmax(0,1fr)}
.xp *{box-sizing:border-box}
.xp .xp-card{background:#fff;border:1px solid #dbe6ea;border-radius:14px;min-width:0;padding:22px 24px}
.xp .xp-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:15px}
.xp h3{font-size:18px;font-weight:650;color:#133a52;letter-spacing:.01em;line-height:1.4;margin:0}
.xp .xp-caption{font-size:13px;color:#576f81;margin-top:5px;line-height:1.7}
.xp .xp-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:19px}
.xp .xp-scroll{overflow:auto;max-width:100%;padding:1px;scrollbar-width:thin}
.xp svg{max-width:none;display:block;width:100%;height:auto;overflow:visible;font-family:inherit}
.xp svg text{pointer-events:none}
.xp [data-hint]{cursor:pointer}
.xp [data-hint]:focus-visible{outline:2px solid #0b8285}
.xp .xp-info{display:flex;align-items:center;min-height:41px;background:#f0f7f7;padding:9px 13px;font-size:13px;color:#17545e;border-radius:8px;line-height:1.65;margin-top:12px}
.xp .xp-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.xp .xp-kpis>div{border-left:1px solid #dbe6ea;padding:1px 12px 1px 24px}
.xp .xp-kpis>div:first-child{border:none;padding-left:0}
.xp .xp-kpis strong{display:block;font-size:27px;line-height:1.32;letter-spacing:-.02em;margin-top:6px}
.xp .xp-kpis span{font-size:13px;color:#526f80}
.xp .xp-kpis>div:last-child strong{color:#087f79}
.xp .xp-btns{display:inline-flex;padding:3px;background:#f0f5f6;border-radius:9px;gap:3px;flex-wrap:wrap}
.xp button{font:inherit;font-size:13px;line-height:1.45;cursor:pointer;border:0;box-shadow:none;background:transparent;color:#476574;padding:6px 12px;border-radius:7px;min-height:0;min-width:0;margin:0}
.xp button[aria-pressed=true]{background:#087f79;color:white}
.xp button:hover:not([aria-pressed=true]){color:#087f79;background:#e2eeee}
.xp button.xp-dl{border:1px solid #bfd3d7;color:#155d61;background:white}
.xp table{font-size:13px;width:100%;text-align:right;border-collapse:collapse;white-space:nowrap}
.xp table :is(th,td){border:0;border-bottom:1px solid #e8eef1;padding:10px 12px;text-align:right;color:#24455a}
.xp table :is(th,td):first-child{text-align:left}
.xp table th{font-weight:600;background:#f2f6f8;color:#486377}
.xp table tbody tr:hover{background:#f3faf8}
.xp .xp-btns+button{margin-left:6px}
.xp .xp-bar{display:grid;grid-template-columns:112px minmax(45px,1fr) 117px;align-items:center;gap:10px;font-size:13px;margin:15px 0}
.xp .xp-bar>div{background:#eef3f5;height:9px;border-radius:4px}
.xp .xp-bar i{display:block;height:100%;border-radius:4px}
.xp .xp-bar b{text-align:right;font-weight:550}
.xp .xp-process{position:relative;padding-left:20px;display:grid;grid-template-columns:minmax(0,1fr) 76px 82px;align-items:center;min-height:39px;gap:5px;font-size:13px}
.xp .xp-process::before{content:'';position:absolute;width:8px;height:8px;left:0;background:#72aaa9;border-radius:50%;top:calc(50% - 4px)}
.xp .xp-process:not(:last-child)::after{content:'';position:absolute;width:1px;left:3px;top:calc(50% + 5px);height:calc(100% - 10px);background:#ccdce4}
.xp .xp-process:last-child{color:#087f79;font-weight:bold}
.xp .xp-process :is(strong,small){text-align:right}
.xp .xp-process small{font-size:12px;color:#60778a}
.xp .xp-sub{font-size:15px;margin:17px 0 10px;color:#174865;font-weight:600}
.xp .xp-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}
.xp .xp-tags span{background:#e8f4f2;color:#145f5c;font-size:12px;padding:5px 10px;border-radius:5px}
.xp .xp-muted{font-size:12px;color:#60778a}
@media(max-width:850px){.xp .xp-grid{grid-template-columns:minmax(0,1fr)}.xp .xp-card{padding:18px}}
@media(max-width:620px){.xp .xp-kpis{grid-template-columns:1fr 1fr;gap:16px 6px}.xp .xp-kpis>div:nth-child(odd){border:none;padding-left:0}.xp .xp-kpis>div{padding:0 0 0 13px}.xp .xp-kpis strong{font-size:23px}.xp .xp-card{padding:15px}.xp .xp-caption{font-size:12px}.xp .xp-bar{grid-template-columns:90px minmax(12px,1fr) 103px;gap:6px;font-size:12px}.xp .xp-process{grid-template-columns:minmax(0,1fr) 57px 62px;font-size:12px}.xp h3{font-size:16px}.xp button{padding:6px 9px}.xp .xp-scroll{padding-bottom:5px}}
`;
document.head.appendChild(css);
const card=(name,subtitle,body,ctrl='')=>`<div class="xp-card"><div class="xp-top"><div><h3>${name}</h3><div class="xp-caption">${subtitle}</div></div>${ctrl}</div>${body}</div>`;
const chart=(w,h,items,min=w*.72,desc='统计图')=>`<div class="xp-scroll"><svg viewBox="0 0 ${w} ${h}" role="group" aria-label="${desc}" style="min-width:${min}px">${items}</svg></div>`;
const buttons=(key,labels,sel=0)=>`<div class="xp-btns" data-key="${key}">${labels.map((l,i)=>`<button type="button" data-value="${i}" aria-pressed="${i===sel}">${l}</button>`).join('')}</div>`;
const info=s=>`<div class="xp-info" aria-live="polite">${s}</div>`;
function wire(root){
 function hover(e){const b=e.target.closest('[data-hint]');if(!b||!root.contains(b))return;
 const box=b.closest('.xp-card'), msg=box.querySelector('.xp-info');if(msg)msg.textContent=b.dataset.hint;
 if(b.hasAttribute('data-route')){box.querySelectorAll('[data-route]').forEach(p=>p.style.opacity=p===b?'.97':'.14')}
 }
 ['mouseover','focusin','click'].forEach(evt=>root.addEventListener(evt,hover));
 const clear=e=>{if(e.target.hasAttribute('data-route'))root.querySelectorAll('[data-route]').forEach(p=>p.style.opacity='')};
 ['mouseout','focusout'].forEach(evt=>root.addEventListener(evt,clear));
}
const hint=s=>`data-hint="${s}" tabindex="0" aria-label="${s}"`;
function action(el,k,fn,num=0){const p=el.querySelector('[data-key="'+k+'"]');p.onclick=e=>{const b=e.target.closest('button');if(!b)return;p.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',t===b));fn(+b.dataset.value)};fn(num)}
const states=['双重感觉困难','仅视功能困难','仅听力困难','两项均无困难'], grades=['极好','很好','好'], palette=[orange,'#316d94','#9483bd','#168779'];
function sankey(d,sel){
 const all=d.rates.slice(0,4),r=d.rates.slice(4),out=[],unit=275/d.n;
 let x=148,u=707,y=58;const ys=[];let t=46;
 out.push(text(3,21,'基线自评听力',dim,14),text(739,21,'下一轮视听状态',dim,14));
 all.forEach((s,i)=>{ys.push(t);let h=unit*s.count;out.push(`<rect x="${u}" y="${t}" width="10" height="${h}" rx="2" fill="${palette[i]}"/>`,text(739,t+h/2-4,states[i],ink,16,'start',600),text(739,t+h/2+17,`${N(s.count)}  ·  ${s.pct.toFixed(2)}%`,dim,14));t+=h+24});
 for(let i=0;i<3;i++){
   let h=unit*r[4*i].n;out.push(`<rect x="${x-10}" y="${y}" width="10" height="${h}" rx="2" fill="${ink}"/>`,text(x-28,y+h/2-4,grades[i],ink,16,'end',600),text(x-28,y+h/2+17,`${N(r[i*4].n)}  ·  ${pct(r[i*4].n,d.n)}`,dim,14,'end'));
   for(let j=0;j<4;j++){
    let a=r[i*4+j],h=a.count*unit,yy=ys[j],str=`基线听力${grades[i]} → ${states[j]}　${N(a.count)} / ${N(a.n)} 个区间，占该听力等级的 ${a.pct.toFixed(2)}%（95% CI ${a.lo95.toFixed(2)}%–${a.hi95.toFixed(2)}%）`;
    out.push(`<path d="M${x} ${y} C410 ${y} 445 ${yy} ${u} ${yy} v${h} C445 ${yy+h} 410 ${y+h} ${x} ${y+h} Z" fill="${palette[j]}" fill-opacity="${sel&&sel!==i+1?.10:.59}" data-route="" ${hint(str)}><title>${str}</title></path>`);
    if(h<5)out.push(`<path d="M${x} ${y+h/2} C410 ${y+h/2} 445 ${yy+h/2} ${u} ${yy+h/2}" fill="none" stroke="${palette[j]}" stroke-opacity="${sel&&sel!==i+1?.08:.83}" stroke-width="2.5" pointer-events="none"/>`);
    y+=h;ys[j]+=h;
   }y+=36
 }
 let a=sel?r[4*(sel-1)]:all[0];
 return chart(900,416,out.join(''),630,'基线听力至随访四态的流向')+info(`${sel?'基线听力'+grades[sel-1]:'全部区间'}　双重感觉困难 ${N(a.count)} / ${N(a.n)}（${a.pct.toFixed(2)}%）。悬停或点选彩色流带可查看各去向。`)
}
function bars(vals,labels,max,format,c=sea){return vals.map((n,i)=>`<div class="xp-bar"><span>${labels[i]}</span><div><i style="width:${100*n/max}%;background:${c}"></i></div><b>${format(n,i)}</b></div>`).join('')}
function wave(d,sel){
 const W=870,L=60,R=847,T=15,B=183,dx=(R-L)/d.waves.length, max=sel?.25:Math.ceil(Math.max(...d.waves.map(v=>v.size))/200)*200;
 let out=[];
 for(let i=0;i<=4;i++){let y=B-(B-T)*i/4;out.push(line(L,y,R,y),text(L-10,y+4,sel?(max*100*i/4).toFixed(1)+'%':max*i/4,dim,12,'end'))}
 d.waves.forEach((r,i)=>{let x=L+dx*(i+.5),v=sel?r.mean:r.size,y=B-(B-T)*v/max,s=`第 ${r.wave_b} → ${r.wave_b+1} 轮　${N(r.size)} 个区间，${N(r.sum)} 个事件，事件比例 ${(100*r.mean).toFixed(2)}%`;
 out.push(`<rect ${hint(s)} x="${x-dx*.265}" y="${y}" width="${dx*.53}" height="${B-y}" rx="3" fill="${sel?orange:sea}"><title>${s}</title></rect>`,text(x,y-6,sel?(v*100).toFixed(1)+'%':N(v),ink,13,'middle',600),text(x,B+21,r.wave_b+'→'+(r.wave_b+1),dim,13,'middle'))});
 return chart(W,211,out.join(''),615,'相邻轮次分布')+info('悬停或点选柱形，查看相邻两次访谈的区间数和事件比例。')
}
window.renderExplore=function(el,site='HRS'){
 const d=D[site],steps=['调查记录','可作为基线的轮次','年龄 ≥ 65 岁','符合基线访谈要求','自报视功能困难','听力好及以上','下一轮有访谈','间隔 18–30 个月','符合随访访谈要求','结局可判定'],miss=['prior_hgrade','iadl4','distance','near','depress_screen','recall20'].map(k=>[D.labels[k],D.base.find(r=>r.variable===k)[site+'_missing']]).sort((a,b)=>b[1]-a[1]);
 let age=bars(d.ages,['65–69 岁','70–74 岁','75–79 岁','80–84 岁','85–89 岁','≥ 90 岁'],Math.max(...d.ages),n=>`${N(n)} · ${pct(n,d.n)}`),
 fl=d.steps.map((n,i)=>`<div class="xp-process"><span>${steps[i]}</span><strong>${N(n)}</strong><small>${i?'−'+N(d.steps[i-1]-n):'排除数'}</small></div>`).join(''),
 missing=bars(miss.map(x=>x[1]),miss.map(x=>x[0]),.25*d.n,n=>`${N(n)} · ${pct(n,d.n)}`,ink),
 kpis=[['独立受访者',N(d.people)],['随访区间',N(d.n)],['双重感觉困难事件',N(d.events)],['事件比例',pct(d.events,d.n)]];
 el.innerHTML=`<div class="xp"><div class="xp-card xp-kpis">${kpis.map(([a,b])=>`<div><span>${a}</span><strong>${b}</strong></div>`).join('')}</div>
 ${card('从基线听力到随访视听状态','流带宽度与区间数成比例，两侧百分比均以全队列区间数为分母。','<div class="xp-flow"></div>',buttons('grade',['全部',...grades]))}
 <div class="xp-grid">${card('样本筛选','按调查记录及相邻访谈配对计数。',fl)}
 ${card('基线年龄分布','各年龄段随访区间数及占比。',age+`<div class="xp-sub">重复随访</div><div class="xp-caption">${N(d.repeated_people)} 名受访者贡献了至少两个区间。随访间隔中位数为 ${d.median_month} 个月，四分位数为 ${d.q1_month}、${d.q3_month} 个月。</div>`)}</div>
 ${card('相邻调查轮次','横轴为基线轮次 → 随访轮次。','<div class="xp-wave"></div>',buttons('mode',['区间数','事件比例']))}
 ${card('预测变量缺失情况','按缺失比例降序排列，条形范围为 0–25%。',missing+info(`既往听力缺失的 ${N(d.missing_history)} 个区间中，${N(d.first_missing)} 个以数据首轮为基线，占 ${d.first_pct_missing.toFixed(2)}%。`))}</div>`;
 const root=el.querySelector('.xp');wire(root);
 action(root,'grade',i=>root.querySelector('.xp-flow').innerHTML=sankey(d,i));
 action(root,'mode',i=>root.querySelector('.xp-wave').innerHTML=wave(d,i));
};

function forest(sel){
 const k=sel?'adjusted_':'crude_',out=[],X=v=>290+Math.log2(v*4)*68;
 [0.25,.5,1,2,4,8].forEach(v=>out.push(line(X(v),27,X(v),544,v===1?'#7591a1':grid),text(X(v),19,v,dim,13,'middle')));
 out.push(text(10,19,'特征与参照组',dim),text(750,19,'OR（95% CI）',dim,14,'middle'),text(906,19,'P 值',dim,14,'end'));
 D.assoc.forEach((r,i)=>{
   let [v,l,h,p]=['or','lo','hi','p'].map(t=>r[k+t]),s=p<.001?'<0.001':p.toFixed(3),y=45+i*32,col=l<=1&&h>=1?'#7b8e99':v>1?orange:sea;
   s=s.replace('<','&lt;');let a=`${v.toFixed(2)}（${l.toFixed(2)}–${h.toFixed(2)}）`;
   out.push(`<g ${hint(`${r.contrast}　OR ${a}　P ${s}　VIF ${r.vif.toFixed(2)}`)}><rect x="0" y="${y-16}" width="922" height="32" fill="${i%2?'#eaf1f4':'white'}" opacity=".4"/>`,text(10,y+5,r.contrast,ink,14),line(X(l),y,X(h),y,col,2),line(X(h),y-4,X(h),y+4,col),line(X(l),y-4,X(l),y+4,col),`<circle cx="${X(v)}" cy="${y}" r="5" fill="${col}"/>`,text(750,y+5,a,ink,14,'middle'),text(906,y+5,s,dim,14,'end'),'</g>')
 });
 return chart(922,548,out.join(''),770,'HRS回归比值比和95%置信区间')+info(sel?'同时纳入 9 项基线变量、既往听力及其缺失标记。各列方差膨胀因子为 1.02–2.65。':'每次纳入一项特征，既往听力的粗估计同时控制其缺失标记。')
}
function corr(){
 const names=Object.keys(D.labels),out=[],x=i=>131+i*43,y=i=>10+(i-1)*33;
 names.forEach((k,i)=>{if(i>0)out.push(text(120,y(i)+21,D.labels[k],dim,14,'end'));if(i<17)out.push(`<text font-size="13.5" fill="${dim}" text-anchor="end" transform="translate(${x(i)+24} 589) rotate(-45)">${D.labels[k]}</text>`)});
 D.corr.forEach(({x:a,y:b,rho:v,n})=>{const i=names.indexOf(a),j=names.indexOf(b),s=`${D.labels[a]} × ${D.labels[b]}　Spearman 相关系数 ${v.toFixed(3)}　有效区间 ${N(n)}`,opacity=.055+Math.min(1,Math.abs(v)/.45)*.945;
 out.push(`<rect ${hint(s)} x="${x(i)}" y="${y(j)}" width="42" height="32" fill="${v>0?orange:ink}" opacity="${opacity}"><title>${s}</title></rect>`,text(x(i)+21,y(j)+20,(Math.round(v*100)/100).toFixed(2),opacity>.76?'white':ink,12.3,'middle'))});
 out.push(text(535,65,'负相关',ink),text(783,65,'正相关',orange));
 for(let i=0;i<21;i++)out.push(`<rect x="${594+i*8}" y="52" width="8" height="14" fill="${i>10?orange:ink}" opacity="${.04+.094*Math.abs(i-10)}"/>`);
 out.push(text(535,104,'基线听力与既往听力相关性最高',ink,16,'start',600),text(535,135,'ρ = 0.450    ·    7,466 个有效区间',dim,15));
 return chart(900,662,out.join(''),753,'Spearman秩相关矩阵')+info('悬停或点选任一色块，查看相关系数及两项变量均有观测值的区间数。')
}
function lasso(sel){
 const X=p=>54+383*(Math.log10(p)+4)/3,Y=v=>203-169*(v-.352)/.018,Z=v=>203-169*(v+.25)/.55;
 const cv=[],cf=[],chosen=D.cv[sel?12:21];
 const colors=[sea,ink,orange,'#764da4','#918022','#4170a2'];
 for(const [ar,lab,scale,ticks] of [[cv,'平均对数损失 ± 1 个标准误',Y,[.354,.357,.360,.363,.366,.369]],[cf,'受惩罚的标准化回归系数',Z,[-.2,-.1,0,.1,.2,.3]]]){
  ar.push(text(5,17,lab,ink,14,'start',600));
  ticks.forEach(v=>ar.push(line(54,scale(v),437,scale(v)),text(48,scale(v)+4,v,dim,11,'end')));
  [.0001,.001,.01,.1].forEach(v=>ar.push(text(X(v),223,v,dim,12,'middle')));
  ar.push(text(240,246,'惩罚参数 λ（对数尺度）',dim,12,'middle'),`<path d="M${X(chosen.penalty)} 34V203" stroke="${orange}" stroke-dasharray="4 3" stroke-width="1.7"/>`)
 }
 const path=(points,color,width)=>`<polyline points="${points.join(' ')}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
 cv.push(...D.cv.map(r=>line(X(r.penalty),Y(r.cv_loss-r.se),X(r.penalty),Y(r.cv_loss+r.se),'#a5bec8')),path(D.cv.map(r=>X(r.penalty)+','+Y(r.cv_loss)),ink,1.5));
 D.cv.forEach(r=>{let s=`λ = ${r.penalty.toPrecision(4)}，平均对数损失 ${r.cv_loss.toFixed(5)}，标准误 ${r.se.toFixed(5)}，保留 ${r.n_variables} 项`;
 cv.push(`<circle cx="${X(r.penalty)}" cy="${Y(r.cv_loss)}" r="${r===chosen?5:2.5}" fill="${r===chosen?orange:ink}"/><rect x="${X(r.penalty)-5}" y="34" width="10" height="170" fill="transparent" ${hint(s)}><title>${s}</title></rect>`)});
 let tags=new Set(['年龄','基线听力']);const c=D.coefs[sel?12:21];
 Object.keys(c).slice(4).forEach((k,i)=>{let selected=Math.abs(c[k])>1e-7;if(selected)tags.add(D.labels[k.split('=')[0]]);cf.push(path(D.coefs.map(r=>X(r.penalty)+','+Z(r[k])),selected?colors[i%colors.length]:'#b9c8cd',selected?1.7:1))});
 return `<div class="xp-grid">${chart(462,251,cf.join(''),305)}${chart(462,251,cv.join(''),305)}</div><div class="xp-sub">λ = ${chosen.penalty.toPrecision(3)}　保留 ${chosen.n_variables} 项基线变量</div><div class="xp-tags">${Array.from(tags).map(l=>`<span>${l}</span>`).join('')}</div>`+info(`五折平均对数损失 ${chosen.cv_loss.toFixed(5)}。正式模型按 1-SE 规则保留 9 项基线变量，再加入既往听力及其缺失标记。`)
}
const baseTable=()=>{
 const title=['特征','HRS','ELSA','|SMD|'],levels={'hearing_grade':['','极好','很好','好'],'prior_hgrade':['','极好','很好','好','一般','差'],'distance':['好及以上','一般','差或失明'],'near':['好及以上','一般','差或失明']};
 const rows=D.base.filter(r=>r.level!='0'||levels[r.variable]).map(r=>{const k=r.variable,name=(D.labels[k]||'至少一项 IADL 困难')+(levels[k]?' · '+levels[k][r.level]:'');
 const fmt=s=>r.level==='continuous'?r[s+'_mean'].toFixed(2)+' ± '+r[s+'_sd'].toFixed(2):`${N(r[s+'_count'])}（${r[s+'_pct'].toFixed(2)}%）`;
 return [name,fmt('HRS'),fmt('ELSA'),r.abs_smd.toFixed(3)]});
 return [title,...rows]
};
window.renderStats=function(el){
 const table=baseTable(),tr=(r,t)=>'<tr>'+r.map(v=>`<${t}>${v}</${t}>`).join('')+'</tr>';
 el.innerHTML=`<div class="xp">${card('两队列基线特征','均数 ± 标准差或区间数（百分比）。各变量按填补前的有效观测计算。',`<div class="xp-scroll" style="max-height:360px"><table><thead style="position:sticky;top:0">${tr(table[0],'th')}</thead><tbody>${table.slice(1).map(r=>tr(r,'td')).join('')}</tbody></table></div>`, '<button class="xp-dl" type="button">下载汇总 CSV ↓</button>')}
 ${card('HRS  ·  双重感觉困难相关因素','5,532 名受访者，9,488 个区间。点为比值比（OR），横线为按人聚类的 95% 置信区间。','<div class="xp-forest"></div>',buttons('adj',['粗 OR','调整 OR'],1))}
 ${card('HRS  ·  基线变量筛选','年龄和基线听力强制保留。彩色曲线为选定惩罚强度下的非零系数。','<div class="xp-cv"></div>',buttons('pen',['最小损失','1-SE 规则'],1))}
 ${card('HRS  ·  变量相关性','17 项候选变量与前一轮听力的 Spearman 秩相关系数。',corr())}</div>`;
 const root=el.querySelector('.xp');wire(root);
 action(root,'adj',i=>root.querySelector('.xp-forest').innerHTML=forest(i),1);
 action(root,'pen',i=>root.querySelector('.xp-cv').innerHTML=lasso(i),1);
 root.querySelector('.xp-dl').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+table.map(row=>row.map(v=>'"'+v+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='HRS_ELSA_基线特征.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
};
})();
