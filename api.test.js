const test = require('node:test')
const assert = require('node:assert/strict')
const app = require('./09-api')
test('student lifecycle with an in-memory collection', async t => {
  const id = 'a'.repeat(24)
  let row
  const store = {
    find:()=>({sort:()=>({toArray:()=>row?[row]:[]})}),
    insertOne:data=>{row={...data,_id:id};return {insertedId:id}},
    updateOne:({ _id },op)=>{
      if(String(_id)!==row?._id) return {matchedCount:0}
      Object.assign(row,op.$set)
      return {matchedCount:1}
    },
    deleteOne:({_id})=>{
      if(String(_id)!==row?._id) return {deletedCount:0}
      row=null
      return {deletedCount:1}
    }
  }
  const server = app(store,String).listen(0,'127.0.0.1')
  await require('node:events').once(server,'listening')
  t.after(()=>server.close())
  const call = (method='GET',suffix='',data)=>fetch('http://127.0.0.1:'+server.address().port+'/students'+suffix,{
    method,headers:{'Content-Type':'application/json'},body:JSON.stringify(data)
  })
  const data={name:'Rahul',rollNo:101,branch:'CSE',age:20,marks:85}
  assert.equal((await call('POST','',{})).status,400)
  assert.equal((await call('POST','',data)).status,201)
  assert.equal((await (await call()).json())[0].marks,85)
  assert.equal((await call('PUT','/'+id,{...data,marks:92})).status,200)
  assert.equal((await (await call()).json())[0].marks,92)
  assert.equal((await call('DELETE','/bad')).status,400)
  assert.equal((await call('DELETE','/'+id)).status,204)
  assert.equal((await call('DELETE','/'+id)).status,404)
  assert.deepEqual(await (await call()).json(),[])
})
