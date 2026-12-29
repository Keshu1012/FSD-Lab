const test = require('node:test')
const assert = require('node:assert/strict')
for(const [file,port] of [['03-http',3003],['04-graphql',3004],['05-routes',3005],['06-pages',3006]]){
  test(file,async t=>{
    const child = require('node:child_process').spawn(process.execPath,[require.resolve('./'+file)],{stdio:'inherit'})
    t.after(()=>child.kill())
    const get = (url,method='GET',data)=>fetch('http://127.0.0.1:'+port+url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
    for(let i=0;i<60;i++){
      try{await get('/');break}catch{await new Promise(done=>setTimeout(done,100))}
    }
    assert.equal(child.exitCode,null)
    if(port===3003){
      const r=await get('/')
      assert.equal(r.status,200)
      assert.match(r.headers.get('content-type'),/text\/plain/)
      assert.equal(await r.text(),'Hello World')
    }
    if(port===3004)assert.equal((await (await get('/graphql','POST',{query:'{ hello }'})).json()).data.hello,'Hello World')
    if(port===3005){
      assert.equal((await get('/notes','POST',{text:'Hi'})).status,201)
      assert.equal((await get('/notes/1','PUT',{text:'Bye'})).status,200)
      assert.equal((await (await get('/notes')).json())[0].text,'Bye')
      assert.equal((await get('/notes/1','DELETE')).status,204)
    }
    if(port===3006)for(const url of ['/','/about','/contact'])assert.match(await (await get(url)).text(),/<h1>/)
  })
}
