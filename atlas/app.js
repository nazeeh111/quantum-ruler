"use strict";
const view = document.getElementById('main');
const save = document.getElementById('save');
const $ = s=>document.getElementById(s);
const n = x=>(''+x).split('/').map(Number).reduce((a,b)=>a/b);
const agentRoot = 'https://github.com/nazeeh111/quantum-ruler';
const record = typeof RECORDS === 'undefined' ? null : RECORDS;
const ref = record?.reference;
let route = '', exported = null;
const pick = { temp:0, assumptions:0, b:2, c:3, net:0, cut:10 };
const dash='—';
const materialRoutes = ['dimpy','kybse2','kcuf3','bpcb','copper','cftd'];
const flo = (x,d=2)=>(Math.floor(n(x)*10**d)/10**d).toFixed(d);
const pc = (x,d=1)=>flo(100*n(x),d)+'%';
const join = items=>items.join('');
const label = (txt,type='')=>`<span class="tag ${type}">${txt}</span>`;
const note = (doc,name='Read the proof')=>`<a class="external" href="${agentRoot}/blob/main/docs/${doc}.md">${name} ↗</a>`;
const source = (url,txt)=>`<a class="external" href="${url}">${txt} ↗</a>`;
const keyval = (name,value)=>`<div class="line"><dt>${name}</dt><dd>${value}</dd></div>`;
const metric = (name,value,unit='')=>`<div><dt>${name}</dt><dd>${value} <span>${unit}</span></dd></div>`;
const panel = (title,body,tag='',className='')=>`<section class="panel ${className}"><div class="head"><h2>${title}</h2>${tag}</div>${body}</section>`;
const title = (text,detail,flag='')=>`<div class="heading"><div><h1>${text}</h1><p>${detail}</p></div>${flag}</div>`;
const tagModel = label('Model bound','amber');
const table = (head,rows)=>`<div class="table-wrap"><table><thead><tr>${join(head.map(x=>`<th>${x}</th>`))}</tr></thead><tbody>${join(rows.map(row=>`<tr>${join(row.map(x=>`<td>${x}</td>`))}</tr>`))}</tbody></table></div>`;
const select = (id,txt,options,idx)=>`<label class="field">${txt}<select id="${id}">${join(options.map((s,i)=>`<option value="${i}" ${i===idx?'selected':''}>${s}</option>`))}</select></label>`;
const text = (x,y,t,anchor='middle',cls='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${t}</text>`;
const line = (x1,y1,x2,y2,stroke='var(--rule)',w=1)=>`<line x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"/>`;
const dot = (x,y,r,fill='var(--data)')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const svg = (w,h,t,hint)=>`<svg role="img" aria-label="${hint}" width="100%" viewBox="0 0 ${w} ${h}">${t}</svg>`;

function ruler(width,h){
  const w=Math.max(248,Math.floor(width)), x0=11,full=w-22,dx=full/179;
  const ink='var(--data)', edge='#50535e', base='#393b43';
  let z='',ticks='';
  for(let j of [0,1]) z+=line(x0,43+30*j,x0+full,43+30*j,edge,1);
  for(let i=0;i<180;i++){
    const x=x0+dx*i, lit=i<h;
    if(lit) z+=line(x,43,x,73,'#487fb7',Math.min(1.15,dx*.54));
    else if(i%3===0) z+=line(x,43,x,73,base,1);
    for(let y of [43,73])z+=dot(x,y,Math.min(1.7,dx*.38),lit?ink:edge);
    if(i%5===0)ticks+=line(x,87,x,i%30===0?98:92,i<h?'#7e9dbd':edge);
    if(i%30===0 && (w>=440||i%60===0))ticks+=text(x,115,i+1,i===0?'start':'middle');
  }
  if(h){
    let end=x0+(h-1)*dx;
    z+=line(x0,26,end,26,ink)+line(x0,22,x0,30,ink)+line(end,22,end,30,ink);
    for(let y of [43,73])z+=line(x0,y,end,y,ink,1.25);
    const t=h===1?'1 rung':h+' rungs';
    if(h*dx>115)z+=text((x0+end)/2,15,t,'middle','blue');
    else z+=text(end+8,29,t,'start','blue');
  }else z+=text(10,18,'No rectangle certified','start');
  return svg(w,123,z+ticks+text(w-3,115,'180','end'),`Two ladder legs. The first ${h} of 180 rungs illustrate the lower bound.`);
}

function plot(width,pts,mark,xs,ys,opts={}){
  const w=Math.max(235,Math.floor(width)), h=192, right=w-15, left=37;
  const sx=v=>left+(right-left)*(v-xs[0])/(xs.at(-1)-xs[0]);
  const sy=v=>160-144*v/ys.at(-1);
  const ink='var(--data)';
  let a='';
  if(opts.band){
    const [b0,b1]=opts.band;
    a+=`<rect x="${sx(b0)}" y="16" width="${sx(b1)-sx(b0)}" height="144" fill="#383940"/>`;
  }
  for(const v of ys) a+=line(left,sy(v),right,sy(v))+text(left-9,sy(v)+4,v,'end');
  for(const v of xs)a+=text(sx(v),183,v);
  if(opts.threshold!==undefined) a+=line(left,sy(opts.threshold),right,sy(opts.threshold),'var(--warn)',1);
  if(opts.line){
    const path=pts.map(([x,y])=>sx(x)+','+sy(y)).join(' ');
    a+=`<polyline points="${path}" stroke="${ink}" stroke-width="2.15" fill="none" stroke-linejoin="round"/>`;
  }
  pts.forEach(([x,y,hi],i)=>{
    const xx=sx(x), yy=sy(y);
    if(hi!==undefined){
      a+=line(xx,yy,xx,sy(hi),i===mark?'#f7f7fa':ink,2);
      for(const h0 of [yy,sy(hi)])a+=line(xx-5,h0,xx+5,h0,i===mark?'#fff':ink,2);
    }
    if(!opts.line||i===mark){
      if(i===mark) a+=dot(xx,yy,7,'#fff')+dot(xx,yy,5,'#2366ad');
      else a+=dot(xx,yy,3.6);
    }
  });
  return svg(w,h,a,opts.alt);
}

function scene(holder,draw){
  const el=$(holder);
  if(el) el.innerHTML=draw(el.getBoundingClientRect().width);
}

function dimpy(){
  view.innerHTML=title('DIMPY','Must a single entangled group span both chains?',tagModel)+`<div class="layout">
  ${panel('Minimum shared block',`<dl class="metrics" id="span" aria-live="polite"></dl>
    <figure id="ladder" class="art"></figure>
    <p id="reading"></p>`,label('Two-leg ladder'),'major')}
  ${panel('Model settings',`
    <div class="range-label"><label for="temp">Temperature</label><output id="temp-value" for="temp"></output></div>
    <input id="temp" type="range" min="0" max="${record.ladder[0].rows.length-1}" step="1" value="${pick.temp}">
    <div class="seg" id="temps">${join([70,100,1500,3000].map(v=>`<button data-temp="${v}">${v===70?'70 mK':v===100?'100 mK':v===1500?'1.5 K':'3 K'}</button>`))}</div>
    ${select('model','Extra interactions',['Ideal ladder','Leg anisotropy only','Anisotropy + 4.5 μeV / spin','Anisotropy + 10 μeV / spin'],pick.assumptions)}
    <p id="terms" class="small"></p>`,'','settings')}
  ${panel('Temperature dependence',`<figure id="series"></figure><p class="small">Temperature in kelvin. The line joins computed lower bounds at sampled temperatures. A zero means the test is inconclusive.</p>`,'<span class="small">Rungs</span>')}
  ${panel('What the bound means',`<p id="model-reading"></p><dl id="facts" class="facts"></dl>${note('geometry','Shape theorem')}`)}
  ${panel('What the spectra establish',`<p>Published channel maps alone leave the independent-chain explanation open. Their intensity reduction does not supply the common scale and missing-weight bounds this test needs.</p>
    <p>At 100 mK, the fitted peak shape and the ideal model together leave at least <strong>${pc(ref.dimpy.pole.outside_pole_fraction_lower,2)}</strong> of the energy-weighted odd signal at π outside the peak. A 6.34% shift in the permitted ratio could erase this bound.</p>
    <div class="links"><a class="external" href="#scans">Test both channels</a>${source(ref.sources.dimpy[0],'Channel maps')}${source(ref.sources.dimpy[2],'Peak fit')}${note('pole','Moment calculation')}</div>`,label('Direct test open','amber'))}
  ${panel('Reduced pairs',`<p>Concurrence runs from 0 to 1. Positive values certify that two spins remain entangled when all other spins are discarded.</p><dl class="facts" id="pairs"></dl><p class="small">A zero lower bound says nothing about separability. The diagonal result uses an independent symmetry argument.</p>`)}
  </div>`;
  const update=()=>{
    const scenario=record.ladder[pick.assumptions], data=scenario.rows, row=data[pick.temp];
    const [mk,h,p,length,depth,run,share,delta,rung,leg,sixty]=row;
    const kelvin=(mk/1000).toFixed(3).replace(/0$/,'');
    exported={material:'DIMPY',kind:'model',temperature_mK:mk,dm_limit_meV:scenario.dm,
      other_meV_per_spin:scenario.other,rectangle_columns:h,nominal_span_nm:length,
      common_rung_fraction:p,depth_lower:depth,rectangle_fraction:share,
      maximum_energy_excess:delta,crossing_run_sites:run,rung_concurrence:rung,
      leg_concurrence:leg,window_64_fraction:sixty, sources:ref.sources.dimpy};
    $('temp').value=pick.temp;
    $('temp-value').value=kelvin+' K';
    $('temp').setAttribute('aria-valuetext',kelvin+' kelvin');
    document.querySelectorAll('[data-temp]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.temp)===mk));
    $('terms').textContent=pick.assumptions===0?'Zero field, equilibrium and two isotropic exchanges. The quoted exchange intervals are treated as hard limits.':
      'Sensitivity case. A common anisotropy axis, at most 0.026 meV per leg bond, plus '+n(scenario.other)*1000+' μeV per spin for other terms. These are illustrative caps.';
    $('span').innerHTML=metric('Rungs in one group',h||dash,h?'rungs':'')+metric('Spins in block',h?2*h:dash)+metric('Nominal span',h?n(length).toFixed(2):dash,h?'nm':'');
    $('reading').textContent=h>1?
      'In every product decomposition, some components must put both legs of '+h+' consecutive rungs in a single factor. The position can vary.':
      h?'The chains cannot be independent. This test only guarantees a single joined rung.':
      'These assumptions do not exclude independent chains. A weaker certificate need not mean less entanglement.';
    $('model-reading').textContent=h?'At least '+pc(p)+' of rung partners share a factor, averaged over positions and components. The blue block illustrates a guaranteed size. Its location can vary.':'No positive lower bound survives. The model remains compatible with larger groups.';
    $('facts').innerHTML=keyval('Depth, at least',depth+' spins')+
      keyval('64-rung windows joined',pc(sixty))+keyval('Longest required run',run?run+' sites':dash);
    $('pairs').innerHTML=keyval('Mean leg concurrence, at least',flo(leg,4))+
       keyval('Mean rung concurrence, at least',flo(rung,4))+
       keyval('Short diagonals',pick.assumptions===0?'Separable':'Open');
    scene('ladder',w=>ruler(w,h));
    scene('series',w=>plot(w,data.map(v=>[v[0]/1000,v[1]]),pick.temp,
      w<460?[0,1,2,3]:[0,.5,1,1.5,2,2.5,3],[0,45,90,135,180],{line:true,alt:'Lower bound on the number of rungs in a common entangled group by temperature'}));
  };
  $('temp').oninput=e=>{pick.temp=Number(e.target.value);update()};
  $('model').onchange=e=>{pick.assumptions=Number(e.target.value);update()};
  $('temps').onclick=e=>{
    if(e.target.dataset.temp){pick.temp=record.ladder[0].rows.findIndex(v=>v[0]===Number(e.target.dataset.temp));update()}
  };
  update();
  return update;
}

function bpcb(){
  const entries=ref.bpcb.settings;
  view.innerHTML=title('BPCB','Do two neighboring rungs stay genuinely entangled through the critical field?',tagModel)+`<div class="layout">
  ${panel('Rung concurrence',`<dl id="fieldRead" class="metrics" aria-live="polite"></dl>
    <figure id="fields"></figure><p class="small">Applied field in tesla at 0.35 K. The shaded band marks the reported zero-temperature critical field, 6.66 ± 0.06 T. Points are model floors.</p>`,label('Lower bound'))}
  ${panel('Measured conditions',`<div id="runs" class="choices">${join(entries.map((r,i)=>`<button data-run="${i}"><span>${n(r.field_T).toFixed(2)} T</span><span>${n(r.temperature_K).toFixed(2)} K</span><span>≥ ${flo(r.mean_concurrence_lower,3)}</span></button>`))}</div><p class="small">Select a field and temperature to inspect the result.</p>`)}
  ${panel('Four spins after discarding the rest',`<p id="genuine"></p><dl class="facts" id="gmeData"></dl>
    <p class="small">The four-spin weight bounds how much of the reduced state must remain after removing every possible mixture of states split across the seven bipartitions. At 17 T, axial symmetry gives an extrapolated upper limit below 0.0033%.</p>
    <div class="links"><a href="#plaquette" class="external">Test four spins</a>${note('plaquettes','Proof')}</div>`)}
  ${panel('A second fit',`<p id="twist"></p>
    <p>High-resolution spectra resolve an anisotropy. One proposed model twists the exchanges in opposite directions on the two legs. We allowed any common axis. Several mechanisms fit the measured splitting.</p>
    <div class="links">${source(ref.sources.bpcb[3],'Anisotropy fit')}${note('twists','Angle bounds')}</div>`)}
  ${panel('What changes with field',`<p>The model rules out separable rungs from 6 to 7 T at 0.35 K. The bound survives the onset of magnetization. At this finite temperature the system crosses the field of the zero-temperature transition.</p>
    <p>At 17 T and the same temperature the model gives a concurrence <strong>below 0.000017</strong>. This high-field value is an extrapolation. The intermediate lower bounds alone could not establish a decrease.</p>
    <div class="links">${source(ref.sources.bpcb[0],'Neutron data')}${source(ref.sources.bpcb[1],'Exchange fit')}${note('thermal','Proof')}</div>`)}
  ${panel('Model assumptions',`<p>Two isotropic exchanges, thermal equilibrium and field along the b axis. Energy scales in kelvin divide by Boltzmann’s constant.</p><dl class="facts">${keyval('Leg exchange','3.51–3.57 K')}${keyval('Rung exchange','12.61–12.73 K')}${keyval('Magnetic g factor','2.13–2.19')}</dl>`)}
  </div>`;
  const update=()=>{
    const e=entries[pick.b];
    const alt=pick.b<5?ref.bpcb.anisotropic[pick.b+1]:null;
    exported={...e,alternative_fit:alt,high_field:ref.bpcb.high_field,sources:ref.sources.bpcb};
    $('genuine').textContent=e.four_spin_test==='excluded'?
      'Every adjacent four-spin state in the uniform model is genuinely entangled. No mixture of independent pieces can explain even the four spins left after tracing out all the others.':
      'Rung pairs remain entangled in this model. The four-spin test at this temperature is inconclusive.';
    $('gmeData').innerHTML=keyval('Four-spin weight, at least',pc(e.four_spin_weight_lower,2))+
      keyval('Exclusion margin',e.biseparable_margin_K+' K / spin');
    $('twist').textContent=alt?'The anisotropic model gives a four-spin weight of at least '+pc(alt.four_spin_weight_lower,2)+' here. An extra energy cost of '+flo(alt.biseparable_margin_K,6)+' K per spin nearly exhausts the margin.':
      'The anisotropic calculation covers only temperatures up to 0.35 K.';
    document.querySelectorAll('[data-run]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.run)===pick.b));
    $('fieldRead').innerHTML=metric('At least',flo(e.mean_concurrence_lower,4))+metric('Field',n(e.field_T).toFixed(2),'T')+metric('Temperature',n(e.temperature_K).toFixed(2),'K');
    scene('fields',w=>plot(w,entries.slice(0,5).map(e=>[n(e.field_T),n(e.mean_concurrence_lower)]),
       pick.b,[6,6.25,6.5,6.75,7],[0,.2,.4,.6,.8],{band:[6.6,6.72],alt:'Model lower bounds on concurrence at five fields, 0.35 K'}));
  };
  $('runs').onclick=e=>{let button=e.target.closest('button');if(button){pick.b=Number(button.dataset.run);update()}};
  update();return update;
}

function copper(){
  const data=ref.archive.rows;
  view.innerHTML=title('Copper nitrate','How many dimer bonds must carry entanglement?',label('Fit sensitivity','amber'))+`<div class="layout">
  ${panel('What survives calibration error',`<dl id="cuRead" class="metrics" aria-live="polite"></dl>
    <figure id="cuRuler" class="art"></figure><p id="cuText"></p>`,label('0.30 K'))}
  ${panel('Error and cut',`
    ${select('err','Total absolute error on the fitted correlation',ref.copper.map(r=>n(r.absolute_error_cap).toFixed(2)),pick.c)}
    <p class="small" id="errorDesc"></p>
    <div class="range-label"><label for="cut">Bonds crossing the cut</label><output id="cutLabel"></output></div>
    <input id="cut" type="range" min="10" max="20" value="${pick.cut+10}">
    <p class="small">The cut can miss the strongest dimers first. Rates count all original dimers.</p>`)}
  ${panel('Temperature series',`<figure id="curve"></figure>
    <p class="small">Temperature in kelvin. Bars give allowed magnitudes of the negative dot product under the separate fixed scale test. The gold line is the pair threshold of 0.25.</p>
    <p>Two reported errors per digitized point, a shared calibration and a 0.40 absolute error cap on the cold fit give positive pair bounds through about 3 K. A separate upper bound gives separable pairs near 7 K if the dimers are equivalent and rotation invariant. A 1.21% shift in the warm-to-peak ratio can erase that conclusion.</p>
    <div class="links">${source(ref.sources.copper_nitrate[0],'Neutron fit')}${source('https://github.com/asche1/EntanglementWitnessesTutorial','Data tables')}${note('matching','Pair protocol')}</div>`)}
  ${panel('What the signal means',`<p>The fitted value −0.9 lies outside the physical range, which stops at −0.75. The error control includes bias and multiple scattering. It is a sensitivity assumption with no confidence level attached.</p>
    <dl class="facts">${keyval('Nominal separation',ref.copper[0].nominal_separation_angstrom+' Å')}${keyval('Energy bins',ref.archive.points)}${keyval('Negative bins retained',ref.archive.negative_bins)}${keyval('Normalized Fisher estimate','2.34 ± 0.47')}</dl>
    <p class="small">The last error includes an illustrative 20% scale term. It does not support a three-spin conclusion.</p>`)}
  </div>`;
  const update=()=>{
    const item=record.cut_scan[pick.c][pick.cut], eta=n(item.cut_fraction);
    const f=n(item.singlet_on_cut_lower), fraction=n(item.entangled_fraction_lower);
    const display=Math.round(fraction*1000)/10;
    exported={...item,sources:ref.sources.copper_nitrate};
    $('errorDesc').textContent='Assume an error no larger than '+n(item.absolute_error_cap).toFixed(2)+', including all systematic effects.';
    $('cutLabel').value=Math.round(eta*100)+'%';
    $('cuRead').innerHTML=metric('Entangled across cut',display.toFixed(1)+'%')+metric('Singlet fraction',Math.max(0,Math.floor(f*1000)/10).toFixed(1)+'%')+metric('Bell pairs per dimer',flo(item.ebits_per_dimer_lower,5));
    scene('cuRuler',w=>{
      let s='';
      for(let i=0;i<20;i++){
        const x=(i+.5)*w/20, lit=i<Math.round(fraction*20),cut=i<Math.round(eta*20);
        const col=lit?'var(--data)':cut?'#888b96':'#3d3e47';
        s+=line(x,15,x,48,col,lit?2:1)+dot(x,15,Math.min(w/70,5),col)+dot(x,48,Math.min(w/70,5),col);
      }
      return svg(w,69,s,'Twenty representative dimers. The blue share is the guaranteed fraction across the cut.');
    });
    $('cuText').textContent=(display>0?'At least '+display.toFixed(1)+'% of all dimers must cross this cut and have entangled pair states. The drawing shows the share, without identifying individual pairs.':'No entangled pairs are guaranteed across this cut.')+
      ' The yield assumes many independent copies and ideal local control.';
    scene('curve',w=>plot(w,data.map(r=>[n(r.kelvin),r.lower,r.upper]),-1,[0,2,4,6,8],[0,.2,.4,.6,.8],
      {threshold:.25,alt:'Allowed bond correlation bands at seven temperatures and the 0.25 entanglement threshold'}));
  };
  $('cut').oninput=e=>{pick.cut=Number(e.target.value)-10;update()};
  $('err').onchange=e=>{pick.c=Number(e.target.value);update()};
  update();return update;
}

function net(){
  const entries=ref.cftd;
  view.innerHTML=title('CFTD','Can paths and loops alone explain a square-lattice magnet?',tagModel)+`<div class="layout">
    ${panel('Required branching',`<dl id="netRead" class="metrics" aria-live="polite"></dl><figure id="net" class="art"></figure><p id="netNote"></p>`)}
    ${panel('Experimental settings',`${select('planeChoice','Temperature and model',entries.map(r=>n(r.temperature_K).toFixed(1)+' K · '+(n(r.dm_meV)?'With anisotropy':'Ideal plane')),pick.net)}
      <dl class="facts" id="netFacts"></dl>
      <p class="small">Anisotropy is a stress test of a common axis and a cap of 0.46 meV per bond. The actual interaction pattern may differ.</p>`)}
    ${panel('Why a junction matters',`<p>Give one color to spins in the same factor. Draw an edge only when neighboring spins share a color. If every site has at most two edges, the groups can wind and form loops but cannot branch.</p>
      <p>A low enough exchange energy forces some sites to share a factor with at least three of their nearest neighbors. This places a restriction on geometry even when a path may be arbitrarily long.</p>
      <div class="links">${source(ref.sources.cftd[0],'Polarized experiment')}${source(ref.sources.cftd[1],'Earlier fit')}${note('plane','Branching proof')}</div>`)}
    ${panel('Pair entanglement',`<p>Blue junctions show shared membership in an entangled group. Individual bonds in that group may have separable pair states.</p><dl class="facts" id="netPairs"></dl><p class="small">The pair fraction follows separately from the singlet projector averaged over all bonds.</p>`)}
    </div>`;
  const update=()=>{
    const e=entries[pick.net], ok=e.decision==='excluded';
    exported={...e,sources:ref.sources.cftd};
    $('netRead').innerHTML=metric('Sites in branched components',pc(e.sites_in_branched_components_lower))+
        metric('Junction sites',pc(e.junction_sites_lower,2))+metric('Temperature',n(e.temperature_K).toFixed(1),'K');
    $('netFacts').innerHTML=keyval('Coordination','4 nearest neighbors')+keyval('Exchange floor',n(e.j_min_meV).toFixed(2)+' meV')+keyval('Energy upper limit',e.energy_upper.substring(0,8))+keyval('Path and loop floor',e.curve_energy_lower.substring(0,8));
    $('netPairs').innerHTML=keyval('Entangled bonds, at least',pc(e.mean_entangled_edge_fraction_lower,2));
    $('netNote').textContent=ok?'At least one junction must occur in every explanation. This is an example of a required shape. The site and orientation are unknown.':'The bound permits a description by paths and loops. The experiment could still contain junctions.';
    scene('net',w=>{
      const cols=2*Math.floor((w-35)/60)+1, step=Math.min((w-12)/(cols-1),32);
      const xy=(x,y)=>[w/2+step*x,76+32*y];
      let z='';
      for(let i=-(cols-1)/2;i<=(cols-1)/2;i++)for(let j=-2;j<=2;j++){
        const [x,y]=xy(i,j);
        if(i<(cols-1)/2)z+=line(x,y,x+step,y);
        if(j<2)z+=line(x,y,x,y+32);
        z+=dot(x,y,2.6,'#666872');
      }
      if(ok)for(const [a,b] of [[0,-1],[0,1],[-1,0]]){
        z+=line(...xy(0,0),...xy(a,b),'var(--data)',2.5)+dot(...xy(a,b),5)+dot(...xy(0,0),5);
      }
      return svg(w,152,z,ok?'Illustration of three neighbors in a common entangled factor.':'Square lattice with no certified junction.');
    });
  };
  $('planeChoice').onchange=e=>{pick.net=Number(e.target.value);update()};
  update();return update;
}

const peakPicks={
  kybse2:{temp:0,cost:3,direction:2},
  kcuf3:{temp:0,cost:4,direction:1}
};
const peakNames=['One axis','Two perpendicular axes','Three-axis average','Matched zones, nominal g','Matched zones, g range'];
const peakShort=['One axis','Two axes','Three axes','Nominal g','Range of g'];
const extentLabel=s=>s===9?'3a':s===7?'√7a':'Open';
function triangleGrid(width,sq){
  const w=Math.max(235,Math.floor(width)),dx=Math.min(33,(w-36)/8),dy=dx*Math.sqrt(.75),x0=w/2,y0=88;
  const at=(a,b)=>[x0+dx*(a-b/2),y0+dy*b];
  let z='';
  for(let b=-3;b<=3;b++)for(let a=-6;a<=6;a++){
    const p=at(a,b);
    if(p[0]<8||p[0]>w-8)continue;
    for(const [i,j] of [[1,0],[0,1],[1,1]]){
      const q=at(a+i,b+j);
      if(q[0]>8&&q[0]<w-8&&b+j<=3)z+=line(...p,...q);
    }
    z+=dot(...p,2.6,'#687182');
  }
  if(sq){
    const p=sq===9?at(-1,0):at(-1,1),q=sq===9?at(2,0):at(1,0);
    z+=line(...p,...q,'var(--data)',2.7)+dot(...p,5.2)+dot(...q,5.2);
    z+=text(x0,203,'Minimum span in one layer   '+extentLabel(sq),'middle','blue');
  }else z+=text(x0,203,'No diameter certified');
  return svg(w,213,z,'Triangular spin lattice. '+(sq?'The segment illustrates the span if the factor stays in one layer.':'No separation was established.'));
}

function cuGrid(width,count){
  const w=Math.max(245,Math.floor(width)),x0=w/2-67,y0=49;
  const at=(i,j,k)=>[x0+85*i+48*j,y0-31*j+81*k];
  let z='';
  for(let u=0;u<8;u++){
    const i=u&1,j=u>>1&1,k=u>>2&1,p=at(i,j,k);
    if(!i)z+=line(...p,...at(1,j,k),'#576477');
    if(!j)z+=line(...p,...at(i,1,k),'#576477');
    if(!k)z+=line(...p,...at(i,j,1),'#576477');
    z+=dot(...p,3.6,'#9da8b9');
  }
  const a=at(0,0,1),b=at(count>=3?1:0,count>=5?1:0,0);
  if(count>=2)z+=line(...a,...b,'var(--data)',2.8)+dot(...a,5.3)+dot(...b,5.3);
  z+=text(x0+42,153,'4.126 Å');
  z+=text(x0-8,95,'3.914 Å','end');
  return svg(w,165,z,'Orthogonal copper grid with the implied geometric span highlighted.');
}

function peak(key){
  const tri=key==='kybse2',r=ref[key],p=peakPicks[key];
  const choices=r.rows.slice(0,7).map(e=>!e.error_multiple?'Central estimate only':
    e.error_multiple+' × reported error, '+Math.round(100*n(e.scale_lower))+'% scale');
  const material=tri?'KYbSe₂':'KCuF₃';
  const names=peakNames.slice(0,tri?5:3);
  const prompt=tri?'Can every entangled group fit inside a small triangular patch?':'How many sites have to belong to one group?';
  view.innerHTML=title(material,prompt,label('Reported signal · sensitivity','amber'))+`<div class="layout">
    ${panel('Spatial implication',`<dl class="metrics" id="peakNumbers" aria-live="polite"></dl>
      <figure id="peakGrid" class="art"></figure><p id="peakNote"></p>`,'','major')}
    ${panel('Interpret the signal',`${select('peakTemp','Reported Fisher density',r.settings.map(([t,a,e])=>t+' K   ·   '+a+' ± '+e),p.temp)}
      ${select('peakCost','Allowance for error and calibration',choices,p.cost)}
      ${select('peakAxes','Spin directions represented',names,p.direction)}
      <p class="small" id="peakCaution"></p>`)}
    ${panel('Which assumption matters?',`<div id="peakAlternatives" class="choices"></div>
      <p class="small">Rows show what follows for different calibrated observables. The measurement determines which row can be used.</p>
      <p id="peakLimits"></p>${note('directions','Directional bounds')}`)}
    ${panel('Experimental limits',`<p>${tri?'The reported window was ±0.025 reciprocal lattice units near a zone corner. The test requires the signal to come from inside that window. The authors used a 12 K background and normalized the base-temperature scattering to the spin sum.':'MAPS data were normalized to the full spin sum at 6 K. The elastic line and energies below 4 meV were masked. If magnetic intensity is missing, the resulting peak can be too high.'}</p>
      <p>We subtract the selected error, then multiply by the selected scale. This is an assumed total allowance, with no confidence level attached.</p>
      <div class="links">${source(ref.sources[key][0],tri?'Neutron study':'Corrected value')}${source(ref.sources[key][1],tri?'Published article':'Original reduction')}${note('evidence','Evidence')}</div>`)}
    </div>`;
  const update=()=>{
    const row=r.rows[7*p.temp+p.cost],e=row.bounds[p.direction];
    const k=e.depth_lower,sq=e.planar_diameter_squared_or_interlayer_lower;
    const span=k>=5?'7.03':k>=3?'5.69':k>=2?'3.91':dash;
    const a=tri?extentLabel(sq):span;
    exported={material,kind:r.kind,reported:r.settings[p.temp],temperature_K:row.temperature_K,
      error_multiple:row.error_multiple,scale_lower:row.scale_lower,observable:names[p.direction],...e,
      hypotheses:'True normalized Fisher lower bound, calibrated spin response and effective spin-half equilibrium. See docs/evidence.md.',
      spatial_reading:tri?'If confined to one layer, units of nearest-neighbor spacing. Otherwise a factor crosses layers.':'Diameter on the ideal copper grid, nominal angstroms.',
      ...(tri?{}:{nominal_diameter_angstrom:span}),sources:ref.sources[key]};
    $('peakNumbers').innerHTML=metric('Depth, at least',k===1?dash:k,k>1?'spins':'')+metric('Fisher floor',n(row.density_lower).toFixed(3))+
      metric(tri?'In-layer span':'Nominal span',a,tri?'':'Å');
    $('peakAxes').selectedIndex=p.direction;
    const phrase=k>1?'A factor of at least '+k+' spins is required. ':'The signal does not force an entangled group in this reading. ';
    $('peakNote').textContent=tri?phrase+(sq?'That factor must cross layers or span at least '+a+' in one layer. The blue line illustrates the distance. Each nearest-neighbor step has length a.':'The patch test cannot rule out confinement within a layer at this setting.'):
      phrase+(k>=5?'A unit box has four pairs of opposite corners. Any five sites must span at least its body diagonal or extend outside that box.':'The distance assumes the nominal copper grid. A single peak does not identify which sites share the factor.');
    $('peakCaution').textContent=[
      'One measured spin direction. Other directions can have arbitrary responses.',
      'Requires equal weighting of two orthogonal components. Unequal magnetic g factors need correction.',
      'Requires the full spin trace divided by three, or a justified reconstruction.',
      'Requires matched in-plane zones and g factors of 3.0 and 1.8. Folding peaks by symmetry alone is insufficient.',
      'Requires matched zones. The ratio of the two g factors varies from 3/8 to 6/7.'][p.direction];
    $('peakAlternatives').innerHTML=join(row.bounds.map((v,i)=>`<button type="button" aria-pressed="${p.direction===i}" data-axis="${i}"><span>${peakShort[i]}</span><span>${v.depth_lower===1?'Open':'≥ '+v.depth_lower+' spins'}</span><span>${tri?extentLabel(v.planar_diameter_squared_or_interlayer_lower):v.depth_lower>=5?'≥ 7.02 Å':v.depth_lower>=3?'≥ 5.68 Å':'Open'}</span></button>`));
    if(tri){
      const threshold=n(e.patch_caps['9']);
      $('peakLimits').textContent='To require 3a or an interlayer group, the calibrated floor must exceed '+(Math.ceil(threshold*100000)/100000).toFixed(5)+' for this response.'+(e.response==='star-box'&&Math.abs(n(row.density_lower)-threshold)<.002?' The margin here is under 0.002. Rounding alone could reverse it.':'');
    }else $('peakLimits').textContent='With a uniform average across chains, the intersection test would require '+e.intersection_if_dephased+' sites of one group on one chain. That average is unverified for this record.';
    scene('peakGrid',w=>tri?triangleGrid(w,sq):cuGrid(w,k));
  };
  for(const [id,s] of [['peakTemp','temp'],['peakCost','cost'],['peakAxes','direction']]){
    $(id).onchange=e=>{p[s]=Number(e.target.value);update()};
  }
  $('peakAlternatives').onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    p.direction=Number(b.dataset.axis);update();
    $('peakAlternatives').querySelector('[data-axis="'+p.direction+'"]').focus();
  };
  update();return update;
}

const testRoutes=['scans','test','fisher','plaquette'];
const testNav=()=>`<nav class="subtabs" aria-label="Measurement type">${join([['scans','Channel contrast'],['test','Bond averages'],['fisher','Fisher density'],['plaquette','Four spins']].map(([id,name])=>`<a href="#${id}" ${route===id?'aria-current="page"':''}>${name}</a>`))}</nav>`;
const unit=1000000000n;
const filterUnit=10000000000n;
function decimal(raw) {
  if(!/^-?(?:\d+|\d*\.\d{1,9})$/.test(raw)||raw.length>15)return null;
  const parts=raw.replace('-','').split('.');
  return (raw.startsWith('-')?-1n:1n)*(BigInt(parts[0]||0)*unit+BigInt((parts[1]||'').padEnd(9,'0')));
}
function thermalFloor(energy,temperature){
  // Same 63-term lower Taylor sum and rational rounding as spectra.py.
  if(energy<0n||temperature<=0n)throw Error('Bad thermal inputs');
  let a=energy*1000000n,b=86174n*temperature;
  if(a>32n*b){a=32n;b=1n}
  let x=1n,y=1n;
  for(let i=63n;i>=1n;i--){
    y=y*b*i;x=y+a*x;
  }
  return filterUnit*(x-y)**2n/((x+y)**2n);
}
function fmt(num,den,d=5,upper=false){
  // Exact truncation outwards on positive bounds.
  if(den<=0n)return 'Unbounded';
  if(num<0n)return '−'+fmt(-num,den,d,!upper);
  const k=10n**BigInt(d),v=(num*k+(upper?den-1n:0n))/den;
  return (v/k).toString()+(d?'.'+(v%k).toString().padStart(d,'0'):'');
}
const inputBox=(id,name,val)=>`<label class="field" for="${id}">${name}<input id="${id}" inputmode="decimal" type="text" maxlength="15" value="${val}"></label>`;
function scans(){
  const fields=['oddLo','evenHi','cap','eFloor','tUpper','period'];
  const defaults=[['362','119','20','0.25','1.5','1'],['280','220','9','0.48','0.30','6']];
  view.innerHTML=title('Test a measurement','Can the two channels come from independent spin groups?',label('Relative intensity'))+testNav()+`<div class="layout">
   ${panel('Matched measurements',`${select('scanMode','Target',['Opposite legs','Sites at a selected spacing'],0)}
     <div class="inputs">${inputBox('oddLo','Odd lower limit','362')}${inputBox('evenHi','Even upper limit','119')}
     ${inputBox('cap','Extra even weight (%)','20')}${inputBox('eFloor','True energy floor (meV)','0.25')}
     ${inputBox('tUpper','Temperature ceiling (K)','1.5')}<div id="periodWrap" hidden>${inputBox('period','Spacing in lattice steps','1')}</div></div>
     <p class="small">Use corrected, symmetrized intensities in the same units. Include all statistical and systematic errors. An empty tail allowance means the even signal has no proven cap.</p>
     <div class="links"><button id="example">Load example</button><button id="clear">Clear</button></div>`)}
   ${panel('What follows',`<div id="output" aria-live="polite"></div><p class="small" id="exampleFlag"></p>
     <div class="links"><button id="asInput">Download CLI input</button></div>`)}
   ${panel('What to measure',`<p id="recipe"></p><p>The energy floor applies to the true odd transitions, including resolution tails. Even weight below the detector cutoff, above its energy range and in the elastic line needs an upper bound. Enter the maximum extra as a percentage of the seen even weight.</p>
     <div class="links">${note('experiments','DIMPY experiment')}${note('interference','Interference')}${note('grids','Momentum grids')}</div>`)}
   ${panel('Assumptions',`<p>Equilibrium on the observed spins, matched momentum kernels, the same spin components and a common gain. Use conservative limits after separating the channels. The command-line version also treats coherent mixing, detector errors and count statistics.</p>
     <p>Each decision compares exact rational numbers. A margin displayed close to zero may require more digits to resolve.</p>${note('spectroscopy','Spectral convention')}`)}
  </div>`;
  let sample=true,cliInput=null;
  const output=$('output'),asInput=$('asInput');
  function update(){
    save.disabled=asInput.disabled=true;
    exported=cliInput=null;
    const grid=$('scanMode').value==='1';
    $('periodWrap').hidden=!grid;
    $('recipe').textContent=grid?'Use two alternating momentum grids with m points each. In units of π take 2j/m and (2j+1)/m for j from 0 to m−1. Match their widths, shifts and weights before averaging the signals.':'Use the difference and sum of the two leg spin operators. Measure near the same momentum along the legs. Bound channel leakage and their interference together. The sum and difference can interfere even when the geometric leakage looks small.';
    $('exampleFlag').textContent=sample?'Design example only. These limits are illustrative.':'Conditional on the entered limits and physical assumptions.';
    const vals=fields.map(id=>$(id).value.trim());
    const [odd,even,cap,e,t,m]=vals.map(decimal);
    const fail=message=>{output.innerHTML=`<h3 class="decision">Unresolved</h3><p>${message}</p>`};
    if(!vals[2])return fail('The missing even intensity has no upper bound. A positive decision would be unsafe.');
    if([odd,even,cap,e,t].some(v=>v===null||v<0n)||t===0n||
       (grid&&(m===null||m<=0n||m%unit||m>1000000n*unit)))
       return fail('Use nonnegative decimals with up to nine places and a positive temperature. The grid spacing must be a whole number from 1 to 1,000,000.');
    const period=grid?Number(m/unit):1;
    const f=thermalFloor(e,t);
    const score=odd*f*100n*unit-even*(100n*unit+cap)*filterUnit;
    const ok=score>0n;
    const ratio=fmt((100n*unit+cap)*filterUnit,100n*unit*f,5,true);
    const margin=fmt(score,100n*unit*filterUnit*unit,7);
    const result=!ok?'This test leaves the target explanation open.':
      grid?'Some factor must include sites separated by an odd multiple of '+period+' lattice steps. The exact multiple is unknown.':
      'Every mixture of states confined to individual legs is excluded. Each leg can have arbitrary entanglement within it.';
    output.innerHTML=`<h3 class="decision">${ok?(grid?'Span of at least '+period+' steps':'Independent legs excluded'):'Unresolved'}</h3>
      <p>${result}</p><dl class="facts">${keyval('Thermal factor, at least',fmt(f,filterUnit,10))}
      ${keyval('Sufficient ratio, exceed',ratio)}${keyval('Margin, at least',margin)}
      ${grid?keyval('Momentum settings',period*2):''}</dl>`;
    const data={schema:grid?'qr-comb/1':'qr-parity/1',kind:sample?'design':'measurement',
      source:sample?'Illustrative design from the offline atlas.':'User-entered atlas intervals. Supply sample identity and evidence before scientific use.',
      state:'spin-gibbs',channel_units:'common-symmetrized',
      ...(grid?{period,coordinate:'integer lattice steps'}:{}),
      min_abs_E_meV:vals[3],temperature_upper_K:vals[4],even_tail_ratio_cap:String(cap)+'/'+String(100n*unit),
      observations:[{id:'odd',bounds:[vals[0],null],response:{odd:[1,1],even:[0,0]}},
                    {id:'even',bounds:[0,vals[1]],response:{odd:[0,0],even:[1,1]}}]};
    // The one-sided endpoints are the worst corner for the contrast. The
    // proof needs no upper odd value and no lower even value.
    cliInput=data;
    exported={kind:sample?'illustration':'user input',excluded:ok,result,lower_margin:margin,
      sufficient_ratio_exceed:ratio,input:data};
    asInput.disabled=save.disabled=false;
  }
  function reset(){
    sample=true;
    fields.forEach((id,i)=>{$(id).value=defaults[Number($('scanMode').value)][i]});
    update()
  }
  for(const id of fields)$(id).oninput=()=>{sample=false;update()};
  $('scanMode').onchange=reset;
  $('example').onclick=reset;
  $('clear').onclick=()=>{sample=false;fields.forEach(id=>$(id).value='');update();$('oddLo').focus()};
  asInput.onclick=()=>{if(cliInput)download(cliInput,'quantum-ruler-intervals.json')};
  update();return update;
}

function fisher(){
  const names=peakNames.slice(0,3);
  view.innerHTML=title('Test a measurement','How large must a spin group be to explain a neutron peak?',label('Fisher density'))+testNav()+`<div class="layout">
    ${panel('Calibrated input',`${inputBox('signal','Lower limit on normalized Fisher density','3.20')}
       ${select('axisCount','Component average',names,2)}
       <label class="check"><input id="patch" type="checkbox">Triangular lattice near the K point</label>
       <p class="small">Enable the diameter test only for the full, matched true momentum window specified in the proof, or a kernel supported inside it.</p>
       <div class="links"><button id="example">Load example</button><button id="clear">Clear</button></div>`)}
    ${panel('What follows',`<div id="output" aria-live="polite"></div><p class="small" id="exampleFlag"></p>`)}
    ${panel('Measurement convention',`<p>Use the Fisher information per spin for spin one-half. Add sine and cosine quadratures and average equally over the chosen orthogonal directions. Require a common spin response through the energy integral. A count rate without this calibration cannot be used.</p>
       <div class="links">${note('directions','Directional proof')}${note('evidence','Published peaks')}</div>`)}
    ${panel('Spatial meaning',`<p>Each product decomposition must place some weight on a group at least as large as the bound. The locations can vary. Depth alone does not prove entanglement between a particular pair. For the triangular test, a denotes the nearest-neighbor spacing.</p>`)}
  </div>`;
  let sample=true;
  function update(){
    save.disabled=true;exported=null;
    const raw=$('signal').value.trim(),x=decimal(raw),axes=Number($('axisCount').value)+1,tri=$('patch').checked;
    $('exampleFlag').textContent=sample?'Illustrative signal. Replace it with a calibrated lower limit.':'Conditional on your input and selected spin directions.';
    if(x===null||x<0n||x>1000000n*unit){
      $('output').innerHTML='<p>Enter a lower bound between zero and one million, with at most nine decimal places.</p>';return;
    }
    const excluded=k=>{
      if(axes===1)return x>k*unit;
      if(axes===2)return x*2n*k>unit*((k+2n)*k-k%2n);
      if(k===1n)return x*3n>unit*2n;
      return x*3n*k>unit*((k+4n)*k-2n*(k%2n))
    };
    let lo=0n,hi=3n*x/unit+1n;
    while(hi-lo>1n){
      const m=(hi+lo)/2n;
      if(excluded(m))lo=m;else hi=m;
    }
    const k=Number(hi),t=record.certificate.triangular,cap=s=>t[axes+':'+s];
    const span=tri?(x>decimal(cap(9))?9:x>decimal(cap(7))?7:0):0;
    let phrase=k===1?'No entanglement is certified.':'At least one quantum group must reach this size in every decomposition.';
    if(tri)phrase+=span?' This group must touch multiple layers or span at least '+extentLabel(span)+' in a single layer.':' The diameter test is inconclusive.';
    $('output').innerHTML=`<h3 class="decision">${k===1?'Unresolved':'Depth of at least '+k+' spins'}</h3>
      <p>${phrase}</p><dl class="facts">${keyval('Spin directions',axes)}
      ${tri?keyval('For √7a, exceed',cap(7))+keyval('For 3a, exceed',cap(9)):''}</dl>`;
    exported={kind:sample?'illustration':'user input',density_lower:raw,axes,depth_lower:k,
      triangular_K_window:!!tri,planar_diameter_squared_or_interlayer_lower:span};
    save.disabled=false;
  }
  $('signal').oninput=()=>{sample=false;update()};
  $('axisCount').onchange=$('patch').onchange=update;
  $('clear').onclick=()=>{sample=false;$('signal').value='';update();$('signal').focus()};
  $('example').onclick=()=>{sample=true;$('signal').value='3.20';update()};
  update();return update;
}

function plaquette(){
  const proof=record.local_four;
  const ids=['legUpper','rungUpper','magLower'],samples=['-0.119','-0.70','0'];
  view.innerHTML=title('Test a measurement','Do four adjacent spins remain entangled when the rest are discarded?',label('Four-spin test'))+testNav()+`<div class="layout">
   ${panel('Two neighboring rungs',`<p class="small">Use conservative, simultaneous limits on both legs and both rungs. Spin operators have eigenvalues ±1/2. The field direction defines the magnetization axis.</p>
      ${inputBox(ids[0],'Leg dot product, upper limit',samples[0])}
      ${inputBox(ids[1],'Rung dot product, upper limit',samples[1])}
      ${inputBox(ids[2],'Magnetization per rung, lower limit',samples[2])}
      <div class="links"><button id="example">Load example</button><button id="clear">Clear</button></div>`)}
   ${panel('Four-spin entanglement',`<div id="output" aria-live="polite"></div><p class="small" id="exampleFlag"></p>
      <figure class="art" id="fourSpins"></figure>${note('plaquettes','All seven bipartitions')}`)}
   ${panel('One observable',`<p>Weight the mean leg dot product by 3.54 and the mean rung dot product by 6.335. Subtract 4.75 times the polarization, which is one at full saturation. The same measurement neighborhood and weights must be used throughout.</p>
     <p>The coefficients define a test. No particular Hamiltonian, field or temperature is required to apply it.</p>`)}
   ${panel('What survives the trace',`<p>A biseparable state is a mixture of states each split into two independent groups. Each term can use a different split. A violation rules out every such construction.</p>
     <p>If an experiment averages over many pairs of rungs, the lower bound applies to the share of genuinely entangled plaquettes. With translation symmetry each plaquette has the same marginal.</p>`)}
   </div>`;
  let sample=true;
  function update(){
    const raw=ids.map(id=>$(id).value.trim());
    const [l,r,m]=raw.map(decimal);
    $('exampleFlag').textContent=sample?'Constructed input, based on a variational state.':'Conditional on simultaneous measurement limits.';
    save.disabled=true;exported=null;$('fourSpins').innerHTML='';
    if([l,r,m].some(v=>v===null)||l< -750000000n||r< -750000000n||l>250000000n||r>250000000n||m>unit||m< -unit){
      $('output').innerHTML='<p>Enter dot products between −0.75 and 0.25 and a polarization between −1 and 1, with at most nine decimal places.</p>';return;
    }
    const v=3540n*l+6335n*r-4750n*m;
    const b=decimal(proof.biseparable_lower)*1000n,g=decimal(proof.unrestricted_lower)*1000n;
    if(v<g||m>750000000n+r){
      $('output').innerHTML='<p>These limits violate a physical bound. Check the normalization before drawing a conclusion.</p>';return;
    }
    const ok=v<b,frac=ok?fmt(100n*(b-v),b-g,4):'0.0000';
    $('output').innerHTML=`<h3 class="decision">${ok?'All seven splits excluded':'Unresolved'}</h3>
      <p>${ok?'The genuine four-spin weight is at least '+frac+'%. This is a statement about the reduced state.':'These limits do not rule out a biseparable four-spin state.'}</p>
      <dl class="facts">${keyval('Observable ceiling',fmt(v,unit*1000n,9,true))}
      ${keyval('Biseparable floor',proof.biseparable_lower)}${keyval('Margin, at least',fmt(b-v,unit*1000n,9))}</dl>`;
    scene('fourSpins',w=>{
      const x=w/2-56,ink=ok?'var(--data)':'#76818b';
      let d='';
      for(let y of [12,68]){
        d+=line(x,y,x+112,y,ink,1.8);
        for(let a of [x,x+112])d+=dot(a,y,6,ink);
      }
      for(let a of [x,x+112])d+=line(a,12,a,68,ink,1.8);
      return svg(w,86,d,'The four spins being tested, connected by two leg and two rung bonds.');
    });
    exported={kind:sample?'illustration':'user input',leg_dot_upper:raw[0],rung_dot_upper:raw[1],
      magnetization_per_rung_lower:raw[2],observable_upper:String(v)+'/1000000000000',excluded:ok,
      biseparable_lower:proof.biseparable_lower,unrestricted_lower:proof.unrestricted_lower,
      four_spin_weight_percent_lower:frac};
    save.disabled=false;
  }
  for(const id of ids)$(id).oninput=()=>{sample=false;update()};
  $('clear').onclick=()=>{sample=false;ids.forEach(id=>$(id).value='');update();$('legUpper').focus()};
  $('example').onclick=()=>{sample=true;ids.forEach((id,i)=>$(id).value=samples[i]);update()};
  update();return update;
}

function test(){
  view.innerHTML=title('Test a measurement','Enter a conservative upper limit on a measured spin correlation.',label('Static test'))+testNav()+`<div class="layout">
    ${panel('Calibrated input',`${select('testMode','Observable',['Dimer dot product','Ladder energy per spin','Square energy per spin'],0)}
      <label class="field" for="upper">Upper limit<input id="upper" type="number" step="any" value="-0.50" inputmode="decimal"></label>
      <p class="small" id="units"></p><div class="links"><button id="example">Load example</button><button id="clear">Clear</button></div>`)}
    ${panel('What follows',`<div id="output" aria-live="polite"></div><p class="small" id="exampleFlag"></p>`)}
    ${panel('How to set the limit',`<p>Use the largest value compatible with background, calibration, resolution, missing weights and noise together. For negative correlations this is the least negative allowed value. A central estimate alone is insufficient.</p><p>The calculation assumes spin one-half and the matching or lattice shown. For raw foreground and background counts with uncertain response use the command-line instrument.</p><div class="links">${note('spectroscopy','Input contract')}${note('experiments','Measurement plan')}</div>`)}
    ${panel('Run the full analysis',`<p>The source release includes worked examples, an exact linear program and a verifier that checks the reported inequalities without rerunning the search.</p><pre>python -m quantum_ruler analyze \\
  examples/contrast.json</pre>${source(agentRoot,'Get the instrument')}`)}
    </div>`;
  const modes=[
    ['-0.50','Mean spin dot product across a specified matching. Include all three components. Physical range −0.75 to +0.25.'],
    ['-0.48','Mean leg dot product plus 10/37 times the mean rung dot product, in the bulk limit. The coefficient defines the test, independently of the material Hamiltonian.'],
    ['-0.60','Sum of dot products on all distinct nearest-neighbor bonds divided by the number of sites. Use a square net with even periods of at least four.']
  ];
  let sample=true;
  function update(){
    const i=Number($('testMode').value), raw=$('upper').value.trim();
    $('units').textContent=modes[i][1];
    $('exampleFlag').textContent=sample?'Illustrative input. Replace it with your measured limit.':'The result depends on your input and the stated geometry.';
    save.disabled=true;exported=null;
    if(!/^-?(?:\d+|\d*\.\d{1,9})$/.test(raw)||raw.length>15){
      $('output').innerHTML='<p>Enter a decimal number with up to nine places.</p>';return
    }
    const neg=raw.startsWith('-'), parts=raw.replace('-','').split('.');
    const x=(neg?-1n:1n)*(BigInt(parts[0]||0)*1000000000n+BigInt((parts[1]||'').padEnd(9,'0')));
    const scalar=v=>BigInt(Math.round(n(v)*1e9)), table=record.certificate;
    const bottom=[-750000000n,scalar(table.geometry.bulk[0]),scalar(table.plane.bulk)][i];
    const threshold=[-250000000n,scalar(table.geometry.chain[0]),scalar(table.plane.curve)][i];
    if(x<bottom){$('output').innerHTML='<p>The limit is below the physical floor. Check units, calibration and the stated geometry.</p>';return}
    const margin=threshold-x, positive=margin>0;
    let result;
    if(!positive)result='This limit does not exclude the proposed explanation. It is compatible with a stronger signal hidden by uncertainty.';
    else if(i===0)result='At least '+(Number(margin*20000n/1000000000n)/100).toFixed(2)+'% of pair states must be entangled.';
    else if(i===1)result='At least '+(Number(margin*10000n/(threshold-bottom))/100).toFixed(2)+'% of rung partners must share a factor with one another on average. Independent chains are excluded.';
    else result='Paths and loops alone are excluded. At least '+(Number(margin*20000n/3000000000n)/100).toFixed(2)+'% of sites are junctions in the ensemble average.';
    const rejected=['Separable pairs excluded','Independent chains excluded','Paths and loops excluded'][i];
    $('output').innerHTML=`<h3 class="decision">${positive?rejected:'Unresolved'}</h3>
      <p>${result}</p><dl class="facts">${keyval('Exclusion requires less than',Number(threshold)/1e9)}${keyval('Margin',Number(margin)/1e9)}</dl>`;
    exported={kind:sample?'illustration':'user input',input:modes[i][1],upper:raw,
              threshold:String(Number(threshold)/1e9),excluded:positive,result};
    save.disabled=false;
  }
  function reset(){sample=true;$('upper').value=modes[Number($('testMode').value)][0];update()}
  $('testMode').onchange=reset;
  $('upper').oninput=()=>{sample=false;update()};
  $('example').onclick=reset;
  $('clear').onclick=()=>{sample=false;$('upper').value='';update();$('upper').focus()};
  update();return update;
}

function guide(){
  exported={...ref};
  view.innerHTML=title('Reading the evidence','The same experiment can constrain a model while leaving a direct test open.')+`<div class="layout">
    ${panel('What “required” means',`<p>Imagine writing the state of a crystal as a random choice of products of smaller quantum states. Within one product, each independent group of spins is a <strong>factor</strong>. The groups can change with every choice.</p>
      <p>A positive lower bound means every such explanation needs some weight on the specified structure. It need not occur at the same location each time. The length is a minimum span of one group, not a correlation decay length.</p>${note('geometry')}`)}
    ${panel('Six different questions',`<div class="readNav"><a href="#dimpy">DIMPY <span>Length along a ladder</span></a><a href="#kybse2">KYbSe₂ <span>Diameter on a triangular layer</span></a><a href="#kcuf3">KCuF₃ <span>Size from a neutron peak</span></a><a href="#bpcb">BPCB <span>Four spins in a field</span></a><a href="#copper">Copper nitrate <span>Number of entangled dimers</span></a><a href="#cftd">CFTD <span>Branching in two dimensions</span></a></div>`)}
    ${panel('Kinds of evidence',`<p><strong>Model bound</strong> uses measured parameter ranges and the stated equilibrium spin Hamiltonian. A real crystal may have omitted interactions.</p>
      <p><strong>Fit sensitivity</strong> uses an experimentally fitted observable with a specified total error cap. That cap is a hypothesis unless independently calibrated.</p>
      <p><strong>Direct test</strong> takes a measured interval as input. An unresolved result does not demonstrate separability. Temperature samples between published conditions are model calculations.</p>`)}
    ${panel('Reproduce the result',`<p>Download a record for the open view or run the source release. The atlas is a local snapshot. All calculations with your entries stay on this device.</p><div class="links">${note('evidence','Sources')}${note('numerics','Numerics')}${source(agentRoot+'/releases','Download')}</div>`)}
    </div>`;
  return ()=>{};
}

let redraw=()=>{};
function navigate(){
  const page=location.hash.slice(1);
  route=[...materialRoutes,...testRoutes,'guide'].includes(page)?page:'dimpy';
  save.disabled=false;
  const atlas=materialRoutes.includes(route), section=atlas?'atlas':testRoutes.includes(route)?'test':'guide';
  $('trail').textContent=atlas?'Materials atlas':testRoutes.includes(route)?'Measurement test':'Guide';
  $('materials').hidden=!atlas;
  for(const a of document.querySelectorAll('nav a')){
    if(a.getAttribute('href')==='#'+route||a.dataset.section===section)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  try{
    if(!ref)throw new Error('No local records');
    redraw=({dimpy,kybse2:()=>peak("kybse2"),kcuf3:()=>peak("kcuf3"),bpcb,copper,cftd:net,scans,test,fisher,plaquette,guide})[route]();
    document.title='Quantum Ruler · '+view.querySelector('h1').textContent;
  }catch(err){
    save.disabled=true;redraw=()=>{};
    view.innerHTML='<h1>Could not open this view</h1><p>Keep the atlas files together or use the standalone release. The source release also includes the full JSON report.</p>';
    console.error(err);
  }
  window.scrollTo(0,0);
}
function download(recordToSave,name){
  const blob=new Blob([JSON.stringify(recordToSave,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
save.onclick=()=>{
  if(exported)download({instrument:'Quantum Ruler 0.1.0',view:route,record:exported},'quantum-ruler-'+route+'.json')
};
window.addEventListener('hashchange',navigate);
window.addEventListener('resize',()=>requestAnimationFrame(redraw));
navigate();
