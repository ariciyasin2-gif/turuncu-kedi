import {test} from 'node:test'
import assert from 'node:assert/strict'
import {timeline,pulse,frame} from './animation.mjs'
const item = {icon:'sut',label:'Süt & ekmek',at:0}
const scene = {title:'Deneme <1>',duration:1,items:[item]}
test('vurgu söner',()=>{
  assert.deepEqual([-.2,0,.25,.5,.7].map(t=>pulse(t,.5)),[0,0,1,0,0])
})
test('sahne sınırı ve XML',()=>{
  const plan=timeline([scene,{...scene,title:'Yeni'}])
  assert.match(frame(plan,29),/Deneme &lt;1&gt;/)
  assert.match(frame(plan,30),/Yeni/)
  assert.match(frame(plan,30),/Süt &amp; ekmek/)
  assert.throws(()=>frame(plan,60))
})
test('hatalı planı reddeder',()=>{
  for (const items of [[],[item,item],[{...item,at:1}],[{...item,icon:'../ses'}]]) {
    assert.throws(()=>timeline([{...scene,items}]))
  }
})
