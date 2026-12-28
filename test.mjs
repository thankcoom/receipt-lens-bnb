import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8')
class Element {
 children=[]
 append(child){this.children.push(child)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this[k]=v}
}
function mount(){
 const ui=Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],new Element()]))
 const urls={createObjectURL(blob){ui.file=blob;return 'blob:local'},revokeObjectURL(url){ui.released=url}}
 new Function('document','URL','setTimeout','"use strict";'+html.split('<script type="module">')[1].split('</script>')[0])({getElementById:k=>ui[k],createElement:tag=>tag==='a'?{click(){ui.download=this.download}}:new Element()},urls,fn=>fn())
 return ui
}
test('correct walkthrough, truthful labels and reset',()=>{
 const ui=mount()
 for (const [i,answer] of ['yes','no','no'].entries()){
  assert.equal(ui.steps.children[i]['aria-pressed'],'true')
  assert.equal(ui.rows.children.length,0)
  ui[answer].onclick()
  assert.equal(ui.rows.children[0].children[0].textContent,i===1?'Shielded':'Visible')
  if(i===2)ui.some.onclick()
  assert.match(ui.score.textContent,new RegExp((i+1)+' correct'))
  ui.next.onclick()
 }
 assert.match(ui.score.textContent,/0 correct/)
 assert.equal(ui.choices.hidden,false)
})
test('answer history persists across out-of-order navigation',()=>{
 const ui=mount()
 ui.steps.children[2].onclick()
 ui.yes.onclick()
 ui.next.onclick()
 ui.steps.children[2].onclick()
 assert.match(ui.answer.textContent,/Review/)
 ui.no.onclick()
 assert.match(ui.score.textContent,/0 correct/)
})
test('preview is unscored and remains so after navigation',()=>{
 const ui=mount()
 ui.veil.onclick()
 ui.next.onclick()
 ui.steps.children[0].onclick()
 ui.yes.onclick()
 assert.match(ui.score.textContent,/0 correct · 1 previewed/)
 assert.match(ui.answer.textContent,/Preview/)
 assert.equal(ui.operator.disabled,true)
})
test('proving service, studio and ledger show distinct boundaries',()=>{
 const ui=mount()
 ui.steps.children[1].onclick()
 ui.operator.onclick()
 assert.equal(ui.rows.children.length,0)
 ui.no.onclick()
 const values=()=>ui.rows.children.map(line=>line.children[0].textContent)
 assert.deepEqual(values(),['Shielded','Shielded','Shielded','Visible'])
 ui.operator.onclick()
 assert.deepEqual(values(),['Processed','Processed','Not granted'])
 ui.studio.onclick()
 assert.deepEqual(values(),['Studio','Designer','120 USDC'])
 ui.public.onclick()
 assert.equal(ui.public['aria-pressed'],'true')
 assert.equal(ui.studio['aria-pressed'],'false')
 assert.equal(values()[2],'Shielded')
})
test('download locks first response, distinguishes preview and clears on restart',async()=>{
 const ui=mount()
 ui.export.onclick()
 assert.equal(ui.file,undefined)
 ui.veil.onclick()
 ui.next.onclick()
 ui.no.onclick()
 ui.next.onclick()
 ui.yes.onclick()
 assert.equal(ui.result.hidden,false)
 assert.equal(ui.next.hidden,true)
 assert.equal(ui.export.hidden,true)
 ui.all.onclick()
 ui.some.onclick()
 assert.match(ui.summary.textContent,/Review/)
 assert.equal(ui.next.hidden,false)
 ui.export.onclick()
 assert.equal(ui.download,'receipt-lens-learning-record.txt')
 assert.equal(ui.released,'blob:local')
 const report=await ui.file.text()
 assert.match(report,/Shield — previewed \(unscored\)/)
 assert.match(report,/Pay inside — correct/)
 assert.match(report,/Unshield — review/)
 assert.match(report,/New example — review/)
 ui.next.onclick()
 assert.equal(ui.result.hidden,true)
 assert.equal(ui.export.hidden,true)
 assert.match(ui.score.textContent,/0 correct · 0 previewed/)
})
test('all 27 combinations of attempts and previews preserve counts',()=>{
 for(const a of ['yes','no','veil'])for(const b of ['yes','no','veil'])for(const c of ['yes','no','veil']){
  const ui=mount()
  const choices=[a,b,c]
  for(const [i,c] of choices.entries()){
   ui.steps.children[i].onclick()
   ui[c].onclick()
  }
  const correct=choices.filter((v,i)=>v===['yes','no','no'][i]).length
  const previews=choices.filter(v=>v==='veil').length
  assert.equal(ui.score.textContent,'3 / 3 completed · '+correct+' correct · '+previews+' previewed')
  ui.some.onclick()
  assert.match(ui.summary.textContent,/Correct/)
 }
})
