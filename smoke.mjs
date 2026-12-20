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
 const production='https://www.finchandfolioevents.com'
 const get=path=>worker.fetch(new Request(production+path),env)
 const sitemap=await (await get('/sitemap.xml')).text()
 const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match=>match[1])
 assert.equal(new Set(urls).size,13)
 assert.ok((await (await get('/robots.txt')).text()).includes('Sitemap: '+production+'/sitemap.xml'))
 const errors=new Set()
 const links=new Set()
 for(const width of [390,320,1440]){
  const p=await browser.newPage({viewport:{width,height:width===320?568:844},reducedMotion:'reduce'})
  p.setDefaultTimeout(4500)
  p.on('pageerror',e=>errors.add(e.message))
  p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('/api/inquiries'))errors.add(r.url())})
  for(const key of ['','about','gallery','process','services','inquire','ceremony','micro','planning','words','coordination','consultation','faq']){
   await p.goto(origin+'/'+key)
   await p.evaluate(()=>document.fonts.ready)
   await p.screenshot({path:'.test-inbox/local-'+key+width+'.jpg'})
   assert.equal(await p.locator('h1').count(),1,key)
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),key)
   const canonical=await p.locator('link[rel=canonical]').getAttribute('href')
   assert.equal(canonical,production+'/'+key)
   assert.ok(urls.includes(canonical))
   assert.equal(await p.locator('meta[property="og:url"]').getAttribute('content'),canonical)
   for(const path of await p.locator('a[href^="/"],img,link[rel=icon]').evaluateAll(nodes=>nodes.map(n=>new URL(n.href||n.src).pathname)))links.add(path)
   if(key===''&&width<600){
    await p.click('#menu')
    assert.ok(await p.locator('nav').isVisible())
    await p.keyboard.press('Escape')
    assert.equal(await p.locator('#menu').getAttribute('aria-expanded'),'false')
   }
   if(key==='process'){
    await p.click('.stepView button')
    await p.click('.stepView button')
    assert.match(await p.locator('.stepView').textContent(),/Step 03/)
   }
   if(key==='faq'){
    await p.fill('input[type=search]','zzzz')
    assert.equal(await p.locator('details:visible').count(),0)
    await p.fill('input[type=search]','travel')
    assert.ok(await p.locator('details:visible').count())
    await p.fill('input[type=search]','')
   }
   if(key==='gallery'){
    await p.click('.choices button:last-child')
    for(const photo of await p.locator('#gallery button').all()){
     await photo.click()
     await p.keyboard.press('ArrowRight')
     await p.click('dialog .controls button:first-child')
     await p.keyboard.press('Escape')
     assert.equal(await p.locator('dialog').isVisible(),false)
    }
   }
   if(key==='micro'){
    const guests=p.locator('input[type=range]').first()
    await guests.press('End')
    assert.ok(await p.locator('.intimate .letter').isHidden())
    await guests.press('Home')
    assert.ok(await p.locator('.intimate .letter').isVisible())
   }
   if(key==='consultation'){
    await p.locator('.pad label').first().click()
    await p.click('.pad .cta')
    assert.equal(await p.locator('select').inputValue(),'Planning consultation')
    assert.match(await p.locator('textarea').inputValue(),/budget/)
   }
   if(key==='ceremony'||key==='words'){
    await p.click('.turn button:first-child')
    await p.click('.turn button:last-child')
   }
   if(width===390){
    for(const button of await p.locator('.choices button').all()){
     await button.click()
     assert.equal(await button.getAttribute('aria-pressed'),'true')
    }
    if(key==='faq')await p.click('.choices button:first-child')
    for(const summary of (await p.locator('details summary').all()).reverse()){
     if(!await summary.evaluate(el=>el.parentElement.open))await summary.click()
     assert.ok(await summary.evaluate(el=>el.parentElement.open))
    }
    for(const link of await p.locator('.directory a').all())await link.focus()
    if(key==='micro'){
     await p.locator('input[type=range]').last().press('End')
     assert.ok(await p.locator('.intimate .letter').isHidden())
    }
   }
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
 const normal=await browser.newPage({viewport:{width:390,height:844}})
 await normal.goto(origin+'/',{waitUntil:'domcontentloaded'})
 await normal.getByRole('button',{name:'Skip intro'}).click({timeout:4000})
 await normal.locator('.intro .cta').click({timeout:4000})
 assert.equal(normal.url(),origin+'/services')
 await normal.close()
 assert.deepEqual([...errors],[])
 for(const path of links)assert.equal((await get(path)).status,200,path)
 assert.equal((await get('/missing-page')).status,404)
 assert.equal((await get('/constructor')).status,404)
 assert.equal((await get('/')).headers.has('X-Robots-Tag'),false)
 console.log('PASS: sitemap, metadata, 404s and',links.size,'internal destinations')
 assert.equal(accepted.size,3)
 for(const message of accepted.values())assert.equal(message.reply_to,'qa@example.invalid')
 console.log('PASS: browser checks at 3 widths; failure retained form fields; email acceptance cleared fields.')
}finally{await browser.close();server.close()}
