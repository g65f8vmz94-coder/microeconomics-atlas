from pathlib import Path
import re,json,sys
root=Path(__file__).resolve().parent.parent
check = "--check" in sys.argv
configs=[('pricing-decisions','03-01-如何定价.md','如何定价',[[0,'single-price'],[1,'airline-segments'],[2,'market-exit'],[3,'peak-tariff'],[4,'markup-bases']]),('pricing-products','03-02-更复杂的定价问题.md','更复杂的定价问题',[[0,'channel-bundles'],[1,'pack-sizes'],[2,'joint-output']]),('pricing-interdependence','03-03-企业间的依赖性.md','企业间的依赖性',[[0,'price-game']])]
for id,filename,title,mapping in configs:
 text=(root/'content'/filename).read_text()
 parts=re.split(r'^## [一二三四]、[^\n]*\n',text,flags=re.M); lesson,review,practice,notes=parts[1:5]
 chunks=re.split(r'^### (第[一二三四五]步[^\n]*)\n',lesson,flags=re.M); sections=[(chunks[i],chunks[i+1]) for i in range(1,len(chunks),2)]
 steps=[]
 for ix,chart in mapping:
  heading,body=sections[ix]
  if id=='pricing-interdependence': body='\n\n'.join('### '+a+'\n'+b for a,b in sections)
  q=re.search(r'\*\*本步问题\*\*：([^\n]+)',body)
  steps.append(dict(title=heading,question=q.group(1) if q else '如何根据条件作出判断？',body=body.strip(),chart=chart))
 rev=re.split(r'^### ([^\n]+)\n',review,flags=re.M); reviews=[dict(title=rev[i],body=rev[i+1].strip()) for i in range(1,len(rev),2)]
 ex=re.split(r'^### (练习 [^\n]+)\n',practice,flags=re.M); exercises=[]
 for i in range(1,len(ex),2):
  sub=re.split(r'^#### [^\n]+\n',ex[i+1],flags=re.M)
  if len(sub)<4: raise Exception((filename,ex[i],len(sub)))
  exercises.append(dict(title=ex[i].replace('`',''),question=sub[1].strip(),hint=sub[2].strip(),answer='\n'.join(sub[3:]).strip()))
 data=dict(id=id,title=title,conditions='来源及待核：\n\n'+notes.strip(),steps=steps,review=reviews,practice=exercises)
 target=root/'content'/f'{id}.json'
 generated=json.dumps(data,ensure_ascii=False,indent=2)
 if check:
  if not target.exists() or json.loads(target.read_text()) != data: raise SystemExit(f'稿件与构建数据不一致：{target}；请运行 python3 scripts/sync-pricing.py')
 else: target.write_text(generated)
print('第三章网站稿件与构建数据一致' if check else '已同步第三章构建数据')
