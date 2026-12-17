import {createServer} from 'node:http'
import {mkdirSync} from 'node:fs'
import {chromium} from 'playwright'
import worker from './dist/server/index.js'
import assert from 'node:assert/strict'
mkdirSync('.test-inbox',{recursive:true})
const accepted=new Map()
let mailFails=false
const env={INQUIRY_LIMIT:{limit:async()=>({success:true})},RESEND_API_KEY:'offline-only',MAIL_FROM:'forms@example.invalid'}
const owner='victoria.finney91@gmail.com'
const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([env.RESEND_API_KEY,env.MAIL_FROM,owner])))
env.MAIL_RECEIPT_CODE=Buffer.from(hash).subarray(0,10).toString('hex')
globalThis.fetch=async(url,options)=>{
 assert.equal(url,'https://api.resend.com/emails')
 if(mailFails)return new Response(null,{status:403})
 const message=JSON.parse(options.body)
 assert.deepEqual(message.to,[owner])
 accepted.set(options.headers['Idempotency-Key'],message)
 return Response.json({id:'mock-email'})
}
const origin='http://127.0.0.1:4791'
const server=createServer(async(req,res)=>{
 const r=await worker.fetch(new Request(origin+req.url,{method:req.method,headers:req.headers,body:req.method==='POST'?req:undefined,duplex:'half'}),env)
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
    if(width===390){
     mailFails=true
     await p.click('form button')
     await p.getByText(/Send not confirmed/).waitFor()
     assert.equal(await p.locator('[name=Names]').inputValue(),'QA')
     assert.equal(accepted.size,0)
     mailFails=false
    }
    await p.click('form button')
    await p.getByText(/Confirmation/).waitFor()
    assert.equal(await p.locator('[name=Names]').inputValue(),'')
   }
  }
  await p.close()
 }
 assert.equal(accepted.size,3)
 for(const message of accepted.values())assert.equal(message.reply_to,'qa@example.invalid')
 console.log('PASS: browser checks at 3 widths; failure retained form fields; email acceptance cleared fields.')
}finally{await browser.close();server.close()}
