(() => {
  'use strict';
  const model=window.ProbabilityStatModel;
  if(!model)return;
  const restore=[], sharedGroups=new Map();
  function write(id,value,initial){
    try {
      const url=new URL(location.href),key='v-'+id;
      if(value===initial)url.searchParams.delete(key);else url.searchParams.set(key,value);
      if(url.href!==location.href)history.replaceState(history.state,'',url);
    } catch { /* Local file readers may restrict URL updates. */ }
  }
  function saved(id){return new URLSearchParams(location.search).get('v-'+id);}
  function prepareReading(event){
    const link=event.target.closest('a[data-figure-reading]');
    if(!link)return;
    const lab=link.closest('[data-sl-lab]'), range=lab.querySelector('[data-sl-range]');
    const value=range?range.value:lab.querySelector('[data-sl-choice][aria-pressed="true"]')?.dataset.slChoice;
    if(value){
      const url=new URL(link.href);
      url.searchParams.set('value',value);
      link.href=url.href;
    }
  }
  for(const event of ['click','auxclick','contextmenu'])document.addEventListener(event,prepareReading,true);
  for(const lab of document.querySelectorAll('[data-sl-lab]')){
    const id=lab.dataset.slLab, state=lab.querySelector('[data-sl-states]'), slider=lab.querySelector('[data-sl-slider]');
    if(state){
      const key=state.dataset.slSync||id;
      const controls=state.querySelector('[role="group"]'), buttons=Array.from(controls.querySelectorAll('button'));
      const panels=Array.from(state.querySelectorAll('[data-sl-panel]')), initial=state.dataset.slDefault;
      function show(value,save){
        if(!buttons.some(b=>b.dataset.slChoice===value))value=initial;
        for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.slChoice===value));
        for(const p of panels)p.hidden=p.dataset.slPanel!==value;
        if(save){
          const panel=panels.find(p=>p.dataset.slPanel===value);
          state.querySelector('[data-sl-announce]').textContent=panel.querySelector('.sl-answer').textContent;
          if(panels.some(p=>'#'+p.id===location.hash)){
            try{const url=new URL(location.href);url.hash=id;history.replaceState(history.state,'',url);}catch{}
          }
          write(key,value,initial);
          for(const other of sharedGroups.get(key)||[])if(other!==show)other(value,false);
        }
      }
      buttons.forEach((b,i)=>{
        b.addEventListener('click',()=>show(b.dataset.slChoice,true));
        b.addEventListener('keydown',e=>{
          if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
          e.preventDefault();
          let pos=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
          buttons[pos].focus();show(buttons[pos].dataset.slChoice,true);
        });
      });
      controls.hidden=false;lab.classList.add('sl-enhanced');
      if(!sharedGroups.has(key))sharedGroups.set(key,[]);
      sharedGroups.get(key).push(show);
      function restoreSelection(){
        const linked=panels.find(p=>'#'+p.id===location.hash);
        show(linked?linked.dataset.slPanel:saved(key),false);
      }
      restore.push(restoreSelection);
    }
    if(slider){
      const range=slider.querySelector('[data-sl-range]'),config=model.sliders[slider.dataset.slSlider], cursor=slider.querySelector('[data-sl-cursor]');
      const presets=Array.from(slider.querySelectorAll('[data-sl-preset]'));
      function update(raw,save){
        const tick=raw===null||!Number.isInteger(+raw)||+raw<+range.min||+raw>+range.max?config.initial:+raw;
        const point=config.read(tick),[px,py]=model.coordinates(point.x,point.y,config.axes);
        range.value=tick;range.setAttribute('aria-valuetext',point.value+'，'+slider.dataset.slMeasure+' '+point.reading);
        cursor.setAttribute('transform','translate('+px+' '+py+')');
        slider.querySelector('[data-sl-stem]').setAttribute('d','M0 0V'+(model.frame.bottom-py));
        slider.querySelector('[data-sl-value]').textContent=point.value;
        slider.querySelector('[data-sl-reading]').textContent=point.reading;
        const note=slider.querySelector('[data-sl-detail]');
        if(note.textContent!==point.detail)note.textContent=point.detail;
        slider.querySelectorAll('[data-sl-weight]').forEach((el,i)=>el.textContent=point.cells[i]);
        presets.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.slPreset)===tick)));
        if(save){
          write(id,String(tick),String(config.initial));
          slider.querySelector('[data-sl-slider-status]').textContent=slider.dataset.slMeasure+' '+point.reading;
        }
      }
      range.addEventListener('input',()=>update(range.value,false));
      range.addEventListener('change',()=>update(range.value,true));
      presets.forEach(b=>b.addEventListener('click',()=>update(b.dataset.slPreset,true)));
      slider.querySelector('.sl-inputs').hidden=false;restore.push(()=>update(saved(id),false));
    }
  }
  function restoreAll(){restore.forEach(fn=>fn());}
  window.addEventListener('hashchange',restoreAll);window.addEventListener('popstate',restoreAll);window.addEventListener('pageshow',restoreAll);restoreAll();
})();
