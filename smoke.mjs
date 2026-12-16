import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {chromium} from 'playwright'
import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_inbox.sql','utf8'))
db.exec(readFileSync('drizzle/0001_notifications.sql','utf8'))
const DB={prepare(sql){return {bind(...args){return {run(){db.prepare(sql).run(...args);return {success:true}},all(){return {results:db.prepare(sql).all(...args)}}}}}},batch:stmts=>stmts.map(s=>s.all())}
const origin='http://127.0.0.1:4791'
const server=createServer(async(req,res)=>{
 const r=await worker.fetch(new Request(origin+req.url,{method:req.method,headers:req.headers,body:req.method==='POST'?req:undefined,duplex:'half'}),{DB})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
}).listen(4791,'127.0.0.1')
const browser=await chromium.launch({channel:'chrome'})
try{
 for(const width of [390,320,1440]){
  const p=await browser.newPage({viewport:{width,height:width===320?568:844},reducedMotion:'reduce'})
  p.setDefaultTimeout(4500)
  p.on('pageerror',e=>console.log(e.message))
  for(const key of ['','about','gallery','services','inquire','ceremony','micro','planning','words','coordination','consultation','faq']){
   await p.goto(origin+'/'+key)
   await p.evaluate(()=>document.fonts.ready)
   await p.screenshot({path:'.test-inbox/local-'+key+width+'.jpg'})
   if(key==='about')assert.equal(await p.locator('.bio li').count(),6)
   if(key==='gallery')assert.match(await p.locator('.creditLine').innerText(),/Fabian's Focus/i)
   if(key==='words'){
    for(const name of ['CB','Tammie M.','Ayeisha W','JH']){
     await p.click('[aria-label="Next note"]')
     assert.ok((await p.locator('.postcards article').textContent()).includes(name))
    }
   }
   if(key==='coordination'){
    assert.match(await p.locator('.agenda').innerText(),/3-6 months/)
    await p.click('.agenda details:last-of-type summary')
    assert.match(await p.locator('.agenda').innerText(),/2 hours/)
   }
   if(key==='planning'){
    await p.getByText('Rehearse',{exact:true}).click()
    assert.match(await p.locator('.planDesk p[aria-live]').innerText(),/processional/)
    await p.click('.choices button:last-child')
    assert.match(await p.locator('.planDesk p[aria-live]').innerText(),/4 hours/)
    assert.match(await p.locator('.scope').innerText(),/12 months/)
   }
   assert.equal(await p.locator('.credits a').getAttribute('href'),'/credits')
   if(key==='inquire'){
    await p.fill('[name=Names]','QA')
    await p.fill('[name=Email]','qa@example.invalid')
    await p.click('form button')
    await p.getByText(/Confirmation/).waitFor()
   }
  }
  await p.close()
 }
 assert.equal(db.prepare('select count(*) n from inquiries').get().n,3)
}finally{await browser.close();server.close()}
