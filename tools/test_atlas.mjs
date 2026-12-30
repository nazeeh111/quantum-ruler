// Local DOM integration checks. Pass the path to LinkeDOM's standalone worker
// or install linkedom as a development dependency. No browser or network needed.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const {parseHTML,HTMLElement} = await import(process.argv[2]?pathToFileURL(process.argv[2]).href:'linkedom');
const dir=fileURLToPath(new URL('../atlas/', import.meta.url));
const html=readFileSync(join(dir,'index.html'),'utf8');
const js=readFileSync(join(dir,'records.js'),'utf8')+'\n'+readFileSync(join(dir,'app.js'),'utf8');
const standalone=readFileSync(join(dir,'../dist/Quantum-Ruler.html'),'utf8');
const sourceFromFile=[...standalone.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
assert.equal(sourceFromFile,js);
const failures=[];
const results=[];
for (const width of [1440,768,390]){
  const {document}=parseHTML(html);
  const loc={hash:'#dimpy'};
  const window={scrollTo(){},addEventListener(name,f){this[name]=f}};
  const obs={log(){},error(e){failures.push(e)}};
  const ctx=vm.createContext({document,window,location:loc,console:obs,requestAnimationFrame:f=>f()});
  HTMLElement.prototype.getBoundingClientRect=function(){return {width:width>1000?736:width>700?340:322}};
  const el=id=>document.getElementById(id);
  const signal=(id,event,props)=>el(id)['on'+event]({target:props});
  const select=(id,i)=>{
    const elm=el(id);
    elm.selectedIndex=i;
    Array.from(elm.options).forEach((b,k)=>b.selected=k===i);
    if(elm.value!==String(i))Object.defineProperty(elm,'value',{configurable:true,value:String(i)});
    elm.onchange({target:elm});
  };
  const run=text=>vm.runInContext(text,ctx);
  run(js);
  const read=()=>run('exported');
  const go=route=>{
    loc.hash='#'+route; window.hashchange();window.resize();
    assert.equal(document.querySelectorAll('h1').length,1);
    assert.ok(el('main').textContent.length>100);
    assert.doesNotMatch(el('main').textContent,/NaN|undefined|Infinity/);
    for(const svg of el('main').querySelectorAll('svg')){
      assert.doesNotMatch(svg.outerHTML,/NaN|undefined|Infinity/);
      assert.equal(svg.getAttribute('role'),'img');
      if(process.argv[3])writeFileSync(join(process.argv[3],route+'-'+svg.parentNode.id+'-'+width+'.svg'),svg.outerHTML);
    }
    if(failures.length)throw failures[0];
    results.push(document.title);
  };
  go('dimpy');
  assert.equal(read().depth_lower,334);
  assert.equal(read().rectangle_columns,167);
  signal('model','change',{value:'2'});
  assert.equal(read().rectangle_columns,24);
  signal('temps','click',{dataset:{temp:'1500'}});
  assert.equal(read().rectangle_columns,1);
  signal('temp','input',{value:''+run('record.ladder[0].rows.length-1')});
  assert.equal(read().rectangle_columns,0);
  assert.match(el('reading').textContent,/do not exclude/);
  for(const material of ['kybse2','kcuf3']){
    go(material);
    assert.equal(read().depth_lower,material==='kybse2'?6:5);
    for(let temper=0;temper<(material==='kybse2'?3:1);temper++){
      signal('peakTemp','change',{value:String(temper)});
      for(let cost=0;cost<7;cost++){
        signal('peakCost','change',{value:String(cost)});
        for(let i=0;i<(material==='kybse2'?5:3);i++){
          signal('peakAxes','change',{value:String(i)});
          const e=run('ref.'+material+'.rows['+(7*temper+cost)+'].bounds['+i+']');
          assert.equal(read().depth_lower,e.depth_lower);
          assert.equal(read().response,e.response);
          assert.equal(read().density_lower,e.density_lower);
          assert.doesNotMatch(el('main').textContent,/NaN|undefined|Infinity/);
        }
      }
    }
  }
  go('bpcb');
  assert.equal(read().mean_concurrence_lower,'0.5007723');
  assert.equal(read().four_spin_test,'excluded');
  assert.equal(read().alternative_fit.field_T,read().field_T);
  signal('runs','click',{closest(){return {dataset:{run:'6'}}}});
  assert.equal(read().temperature_K,'5/2');
  go('copper');
  assert.equal(read().singlet_on_cut_lower,'3/4');
  for(let budget=0;budget<7;budget++){
    signal('err','change',{value:budget});
    for(let i=10;i<=20;i++){
      signal('cut','input',{value:i});
      const rate=read();
      assert.equal(rate.cut_fraction,run('record.cut_scan['+budget+']['+(i-10)+'].cut_fraction'));
      assert.match(el('cuRead').textContent,/Bell pairs/);
    }
  }
  go('cftd');
  assert.equal(read().decision,'excluded');
  signal('planeChoice','change',{value:'5'});
  assert.equal(read().decision,'unresolved');
  go('diamond');
  assert.equal(read().geometry.thickness_nm_lower,'0.06097929');
  assert.equal(read().geometry.diameter_nm_lower,'1.56115811');
  assert.equal(read().seven_spin_preparation.genuine_weight_lower,'0.13800000');
  assert.equal(read().assisted_pair_prediction.pair_concurrence_gain_lower,'0.302522474');
  assert.equal(read().distinct_output_templates_lower,9);
  for(let idx=0;idx<11;idx++){
    signal('placement','change',{value:''+idx});
    const current=read();
    assert.equal(current.geometry.sites.length,[4,7,8,9].includes(idx)?4:5);
    assert.equal(current.joint_nonplanar_factor,![0,4,10].includes(idx));
    const plotted=run('carbonBasis(exported.geometry.sites).thickness*.0891');
    assert.ok(Math.abs(plotted-Number(current.geometry.thickness_nm_lower))<1e-8);
    for(let tilt of [0,23,47,80,90]){
      signal('tilt','input',{value:''+tilt});
      assert.doesNotMatch(el('slab').innerHTML,/NaN|undefined|Infinity/);
      assert.equal(read().geometry.thickness_nm_lower,current.geometry.thickness_nm_lower);
      assert.equal(el('slab').querySelectorAll('circle').length,current.geometry.sites.length*3);
    }
    for(let b=0;b<5;b++){
      signal('overlap','change',{value:''+b});
      assert.equal(read().seven_spin_preparation.ghz_floor,run('ref.diamond.scenarios['+b+'].groups[4].ghz_floor'));
      assert.equal(read().distinct_output_templates_lower,b<3?9:8);
    }
  }
  go('sr2cuo3');
  assert.equal(read().depth_lower,11);
  for(let strict of [true,false]){
    el('strict').checked=strict;el('strict').onchange();
    for(let temperature=0;temperature<2;temperature++){
      signal('orbitalTemp','change',{value:''+temperature});
      for(let j=0;j<7;j++){
        signal('retention','change',{value:''+j});
        for(let k=0;k<3;k++){
          signal('response','change',{value:''+k});
          const index=7*temperature+j;
          const eq=(strict?'ref.sr2cuo3.rows['+index+'].bounds':'record.orbital_inclusive['+index+']')+'['+k+']';
          assert.equal(read().depth_lower,run(eq+'.depth_lower'));
          assert.equal(read().ratio_strict,strict);
          if(!j&&k===2)assert.equal(read().depth_lower,(temperature?9:15)-(strict?0:1));
          assert.doesNotMatch(el('main').textContent,/NaN|undefined|Infinity|null/);
        }
      }
    }
  }
  go('limits');
  for(let i=0;i<17;i++){
    signal('wave','input',{value:''+i});
    assert.equal(read().selected_index,i);
    assert.equal(el('waveValue').value,read().band.dispersion[i].q_over_pi);
    assert.doesNotMatch(el('main').textContent,/NaN|undefined|Infinity/);
  }
  go('probe');
  assert.equal(read().displayed_status,'excluded');
  assert.match(el('weightResult').textContent,/0.8302/);
  signal('strategy','click',{dataset:{s:'0'}});
  assert.equal(read().displayed_status,'unresolved');
  assert.equal(read().displayed_score_lower,'32713/16500');
  signal('strategy','click',{dataset:{s:'1'}});
  assert.equal(read().displayed_status,'excluded');
  go('scans');
  assert.equal(read().excluded,true);
  assert.equal(read().sufficient_ratio_exceed,'2.14821');
  assert.equal(run('thermalFloor(250000000n,1500000000n)'),5586048917n);
  const edit=(id,value)=>{el(id).value=value;el(id).oninput()};
  edit('cap','');
  assert.equal(read(),null);
  assert.equal(el('save').disabled,true);
  edit('cap','200');
  assert.equal(read().excluded,false);
  edit('cap','20');
  edit('eFloor','0');
  assert.equal(read().excluded,false);
  edit('eFloor','0.25');
  edit('tUpper','-1');
  assert.equal(read(),null);
  el('example').onclick();
  if(process.argv[3])writeFileSync(join(process.argv[3],'atlas-leg.json'),JSON.stringify(read().input));
  select('scanMode',1);
  assert.equal(read().excluded,true);
  assert.match(read().result,/multiple of 6/);
  if(process.argv[3])writeFileSync(join(process.argv[3],'atlas-comb.json'),JSON.stringify(read().input));
  edit('period','3.1');
  assert.equal(read(),null);
  el('clear').onclick();
  assert.equal(read(),null);
  go('fisher');
  assert.equal(read().depth_lower,6);
  el('patch').checked=true;el('patch').onchange();
  assert.equal(read().planar_diameter_squared_or_interlayer_lower,9);
  edit('signal','2.82');assert.equal(read().planar_diameter_squared_or_interlayer_lower,7);
  edit('signal','2.51');assert.equal(read().planar_diameter_squared_or_interlayer_lower,0);
  edit('signal','3.58');assert.equal(read().depth_lower,8);
  select('axisCount',1);assert.equal(read().depth_lower,6);
  select('axisCount',0);assert.equal(read().depth_lower,4);
  edit('signal','3');assert.equal(read().depth_lower,3);
  edit('signal','-0.5');assert.equal(read(),null);
  go('plaquette');
  assert.equal(read().excluded,true);
  assert.equal(read().observable_upper,'-4855760000000/1000000000000');
  edit('legUpper','0');
  assert.equal(read().excluded,false);
  edit('magLower','0.8');
  assert.equal(read(),null);
  el('clear').onclick();
  assert.equal(read(),null);
  go('test');
  assert.equal(read().excluded,true);
  assert.equal(read().upper,'-0.50');
  const mode=el('testMode');
  for(const [i,limit] of [[0,'-0.25'],[1,'-0.46045'],[2,'-0.58408']]){
    mode.selectedIndex=i;
    [...mode.options].forEach((el,k)=>el.selected=k===i);
    if(mode.value!==String(i))Object.defineProperty(mode,'value',{configurable:true,value:String(i)});
    mode.onchange();
    assert.equal(read().excluded,true);
    el('upper').value=limit;
    el('upper').oninput();
    assert.equal(read().excluded,false);
    el('upper').value=limit+'0001';
    el('upper').oninput();
    assert.equal(read().excluded,true);
    el('upper').value='-4';
    el('upper').oninput();
    assert.equal(el('save').disabled,true);
    el('clear').onclick();
    assert.equal(read(),null);
  }
  go('swaps');
  assert.equal(read().boltzmann_ratio,'7/6');
  assert.equal(read().E,'entangled');
  assert.equal(read().O,'separable');
  for(let i=0;i<=90;i++){
    signal('chill','input',{value:''+i});
    const a=(1+i/300)**8;
    assert.equal(read().E,a>3?'entangled':'separable');
    assert.equal(read().O,a>5?'entangled':'separable');
    assert.doesNotMatch(el('main').textContent,/NaN|undefined|Infinity/);
  }
  signal('swapChoices','click',{dataset:{i:'30'}});
  assert.equal(read().E,'separable');
  go('repeat');
  assert.equal(read().status,'excluded');
  el('planar').onclick();
  assert.equal(read().status,'admitted');
  el('clear').onclick();
  assert.equal(read(),null);
  edit('fmin','0.82437673');
  assert.equal(read().status,'admitted');
  edit('fmin','0.82437674');
  assert.equal(read().status,'excluded');
  edit('fmin','1.79');
  assert.equal(read().status,'excluded');
  edit('fmax','1.78');assert.equal(read(),null);
  edit('fmax','');edit('fmin','50');
  assert.equal(read().status,'feasibility unverified');
  edit('fmin','-1');assert.equal(read(),null);
  el('published').onclick();
  assert.equal(read().status,'excluded');
  assert.equal(read().witness,'network.all_readings.width');

  go('sweep');
  assert.equal(read().published_work,'unavailable');
  assert.equal(read().thresholds.targets['1'].must_exceed,'0.616626246');
  for(let i=0;i<5;i++){
    select('sweepT',i);
    for(let j=0;j<3;j++){
      select('sweepModel',j);
      for(let axis=0;axis<2;axis++){
        select('sweepG',axis);
        const r=read();
        assert.equal(r.axis_calibration,['esr_g','alternate_magnetization_g'][axis]);
        assert.equal(r.thresholds.targets['1'].must_exceed,run('ref.magnetometry.design['+(5*j+i)+'].targets["1"].must_exceed'));
        assert.doesNotMatch(el('workTable').textContent,/undefined|NaN/);
      }
    }
  }
  for(let k=0;k<12;k++){
    signal('sweepField','input',{value:''+k});
    assert.equal(read().independent_example.results[0].rectangle_columns,[10,9,1][k]||0);
  }
  go('echo');
  assert.equal(read().photons,174549);
  assert.equal(read().available_intervals,2699997);
  const curve=el('photons').querySelector('polyline').getAttribute('points');
  signal('echoCases','click',{dataset:{echo:'1'}});
  assert.match(read().selected_candidate,/maximally entangled/);
  assert.equal(el('photons').querySelector('polyline').getAttribute('points'),curve);
  assert.equal(read().status,'unresolved');
  go('bridges');
  assert.equal(read().model.low_temperature.four_spin_weight_lower,'0.036131616');
  for(let j=0;j<3;j++){
    select('bridgeFit',j);
    for(let i=0;i<12;i++){
      signal('bridgeT','input',{value:''+i});
      assert.equal(read().model.temperature_K,run('ref.bridges.models[Object.keys(ref.bridges.models)['+j+']]['+i+'].temperature_K'));
      if(i===3)assert.match(el('bridgeStatus').textContent,/Genuine/);
      if(i>=10)assert.match(el('bridgeStatus').textContent,/Separable/);
    }
    for(let k=0;k<3;k++){
      select('bridgeAllowance',k);
      const closed=j===0?k===0:j===1?k<2:false;
      assert.equal(read().audit.isothermal_interpretation.status,closed?'incompatible':'open');
    }
  }
  go('quartet');
  assert.equal(read().weight,'0.1650256410');
  edit('weakMin','0.017');
  assert.equal(read().branch,'Critical cut');
  edit('weakMin','0.015');
  assert.equal(read().test,'unresolved');
  edit('weakMin','0.1');
  assert.equal(read().weight,'0.9096410256');
  edit('weakMin','0.11');
  assert.equal(read(),null);
  el('quartetZero').onclick();
  assert.equal(read().test,'unresolved');
  edit('tripMax','0.100');edit('weakMin','0.122909539');
  assert.equal(read().test,'excluded');
  edit('weakMin','0.122909538');
  assert.equal(read().test,'unresolved');
  edit('weakMin','0.3');
  assert.equal(read().weight,'0.9333333333');
  el('clear').onclick();assert.equal(read(),null);
  go('tags');
  assert.equal(read().weight_lower,'0.0700000000');
  assert.equal(read().independent_design.repeats.join(), '1,3,4');
  assert.equal(read().independent_design.axis,'-X');
  edit('tagDraw','008');assert.equal(read().independent_design,null);
  edit('tagDraw','345');assert.equal(read().independent_design.axis,'Y');
  el('tagOne').onclick();assert.equal(read().shared_factor_required,false);
  edit('tagS','.000000001');assert.equal(read().shared_factor_required,true);
  edit('tagLoss','1.1');assert.equal(read(),null);
  el('tagDemo').onclick();assert.equal(read().weight_lower,'0.0700000000');
  el('clear').onclick();assert.equal(read(),null);
  go('nuclei');
  assert.match(el('main').textContent,/uses nitrogen with imaging carbons 6 and 9\./);
  assert.equal(run('ref.isotope.contact_pairs.filter(x=>x.flat_admitted===false).length'),1);
  assert.equal(run('ref.isotope.contact_pairs.find(x=>x.flat_admitted===false).distinct'),789);
  assert.equal(read().width_nm_lower,'0.35445582');
  for(let i=0;i<4;i++){
    select('nModel',i);
    for(let j=0;j<3;j++){
      select('nPrep',j);
      const c=read(),entry=run('Object.values(ref.isotope.profiles)['+i+'].registers['+j+']');
      assert.equal(c.width_nm_lower,entry.width.lower_nm);
      assert.equal(c.sites.length,j+4);
      assert.equal(c.sites[3].index,28);
      for(const v of [0,41,90]){
        signal('nTilt','input',{value:String(v)});
        assert.doesNotMatch(el('nPlanes').innerHTML,/NaN|undefined|Infinity/);
      }
    }
  }
  select('nModel',1);select('nPrep',0);
  signal('nDrift','input',{value:'1'});assert.equal(read().width_nm_lower,'0.00000000');
  select('nPrep',2);assert.equal(read().width_nm_lower,'0.35245582');
  go('nitrogen');
  assert.equal(read().witness_indices.join(),'44,45,46,47');
  assert.equal(read().widths_nm_lower.join(),'0.02203716,0.42605185,0.57764263');
  el('nFine').onclick();assert.equal(read().witness_indices.join(),'46');
  if(process.argv[3])writeFileSync(join(process.argv[3],'atlas-nitrogen.json'),JSON.stringify(read().input));
  el('nReject').onclick();assert.equal(read().status,'inconsistent');
  edit('n9lo','3.616855073');edit('n9hi','3.616855073');assert.equal(read().witness_indices.length,0);
  edit('n9hi','3.616855074');assert.equal(read().witness_indices.length,176);
  edit('n18hi','0');edit('n18lo','-1');assert.equal(read(),null);
  el('clear').onclick();assert.equal(read(),null);
  go('gradient');
  assert.equal(read().exposure.guaranteed_gain,'0.00651037112');
  assert.equal(read().plan_at_029_rad.shots_each,235299);
  for(let i=0;i<3;i++){
    select('signError',i);select('signPattern',i);
    for(let j=0;j<75;j++){
      signal('signPhase','input',{value:String(j+1)});
      const e=run('ref.gradient.grid['+i+'].rows['+j+']');
      assert.equal(read().exposure.success_floor,e.success_floor);
      assert.equal(read().exposure.product_cap,e.product_cap);
      assert.doesNotMatch(el('signTrace').innerHTML,/NaN|undefined|Infinity/);
    }
  }
  el('signReset').onclick();assert.equal(read().exposure.advantage,false);
  go('blind');
  assert.equal(read().mean_lower,'0.771303464893');
  assert.equal(read().joined_weight_lower,'0.2200237331');
  assert.equal(read().wins_to_exclude_biseparable,616158);
  assert.equal(read().wins_inconsistent_from,626351);
  if(process.argv[3])writeFileSync(join(process.argv[3],'atlas-blind.json'),JSON.stringify(read().input));
  edit('blindWins','616157');assert.equal(read().status,'beats product');
  edit('blindWins','616158');assert.equal(read().status,'four joined');
  edit('blindWins','626350');assert.equal(read().status,'four joined');
  edit('blindWins','626351');assert.equal(read().status,'inconsistent');
  assert.equal(read().joined_weight_lower,null);
  el('blindOpen').onclick();assert.equal(read().status,'unresolved');
  el('blindFail').onclick();assert.equal(read().status,'inconsistent');
  edit('blindLeak','1.1');assert.equal(read(),null);
  el('blindGood').onclick();edit('blindCount','1.5');assert.equal(read(),null);
  el('clear').onclick();assert.equal(read(),null);
  go('guide');
  go('bad-route');
  assert.equal(run('route'),'dimpy');
}
assert.deepEqual(failures,[]);
console.log('PASS 26 views, 12 isotope profiles and preparations, calibrated repeat intervals, 225 phase designs, hidden-pattern boundary counts, both photon explanations, 36 thermal dimer settings, 30 sweep calibrations, 12 fields, quartet and phase-tag tools, 55 diamond placements and angles, 91 inverse temperatures, 84 occupancy cases, 17 matching poles, both probe strategies, 126 peak sensitivities, 77 dimer cuts, nine measurement tools, export data and fallback route at three figure widths');
