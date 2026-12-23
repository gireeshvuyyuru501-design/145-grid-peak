const score=require('./engine.js'), assert=require('node:assert/strict')
const s={},normal=[320,450],stress=[810,450]
assert.ok(score(normal,s)[2]<=0)
const result=score(stress)[2]
assert.ok(Math.abs(result-360)<0.02,String(result))
assert.throws(()=>score([]))
assert.throws(()=>score(normal.map(()=>NaN)))
for(let i=0;i<4;i++)assert.ok(score(stress,s).every(x=>x===null||Number.isFinite(x)))
