(function(){
  "use strict";
  const originals=new WeakMap(),ns="http://www.w3.org/1998/Math/MathML";
  const make=(name,attributes={})=>{
    const el=document.createElementNS(ns,name);
    for(const [key,value] of Object.entries(attributes))el.setAttribute(key,value);
    return el;
  };
  window.fitFinanceMath=function(root){
    for(const wrapper of root.querySelectorAll(".prose .katex")){
      const semantics=wrapper.querySelector("math > semantics");
      if(!semantics)continue;
      if(!originals.has(wrapper))originals.set(wrapper,semantics.firstElementChild.cloneNode(true));
      const original=originals.get(wrapper);
      semantics.firstElementChild.replaceWith(original.cloneNode(true));
      wrapper.classList.remove("finance-stacked-math");
      const limit=wrapper.clientWidth-4;
      if(limit<=0||wrapper.scrollWidth<=wrapper.clientWidth+2)continue;
      const source=semantics.firstElementChild;
      const atoms=[];
      function flatten(node){
        if(node.localName==="mrow"&&!node.attributes.length){for(const c of node.children)flatten(c);return;}
        if(node.localName==="mtext"&&node.textContent.length>12){
          const chars=Array.from(node.textContent);
          for(let i=0;i<chars.length;i+=12){const part=make("mtext");part.textContent=chars.slice(i,i+12).join("");atoms.push({node:part,width:Math.min(12,chars.length-i)*16});}
          return;
        }
        atoms.push({node:node.cloneNode(true),width:node.getBoundingClientRect().width});
      }
      flatten(source);
      const before=source.textContent;
      const groups=[];let current=[],depth=0;
      for(const atom of atoms){
        const text=atom.node.textContent;
        const operator=atom.node.localName==="mo";
        const split=depth===0&&((operator&&/^(=|≈|≃|>|<|≥|≤|⇒|⟹|→|\+|−|×|⋅)$/.test(text))||atom.node.localName==="mtext");
        if(split&&current.length){groups.push(current);current=[];}
        current.push(atom);
        const fences=operator?[atom.node]:atom.node.querySelectorAll("mo");
        for(const fence of fences){
          if(["(","[","{"].includes(fence.textContent))depth++;
          if([")","]","}"].includes(fence.textContent))depth=Math.max(0,depth-1);
        }
      }
      if(current.length)groups.push(current);
      for(const factor of [.91,.78,.65]){
        const lines=[];let line=[],used=0;
        const available=limit*factor;
        const pieces=groups.flatMap(group=>{
          if(group.reduce((n,a)=>n+a.width+3,0)<=available)return [group];
          // Long parenthesized expressions can continue at an interior operator.
          const parts=[];let part=[];
          for(const atom of group){
            if(part.length && atom.node.localName==="mo" && /^[+−×⋅=,;]$/.test(atom.node.textContent)){
              parts.push(part);part=[];
            }
            part.push(atom);
          }
          if(part.length)parts.push(part);
          return parts;
        });
        for(const group of pieces){
          const size=group.reduce((n,a)=>n+a.width+3,0);
          if(line.length&&used+size>limit*factor){lines.push(line);line=[];used=0;}
          line.push(...group);used+=size;
        }
        if(line.length)lines.push(line);
        if(lines.length<2)break;
        const table=make("mtable",{columnalign:"left",columnspacing:"0",rowspacing:"0.35em"});
        for(const entries of lines){
          const row=make("mtr"),cell=make("mtd"),content=make("mrow");
          for(const a of entries)content.append(a.node.cloneNode(true));
          cell.append(content);row.append(cell);table.append(row);
        }
        if(table.textContent!==before)throw new Error("Formula text changed during line wrapping");
        semantics.firstElementChild.replaceWith(table);
        wrapper.classList.add("finance-stacked-math");
        if(wrapper.scrollWidth<=wrapper.clientWidth+2)break;
      }
    }
  };
  let scheduled;
  function scheduleFit(){
    cancelAnimationFrame(scheduled);
    scheduled=requestAnimationFrame(()=>{
      window.fitFinanceMath(document.getElementById("app"));
    });
  }
  window.addEventListener("resize",scheduleFit);
  document.addEventListener("toggle",event=>{
    if(event.target instanceof HTMLDetailsElement&&event.target.open)scheduleFit();
  },true);
})();
