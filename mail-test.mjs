import assert from 'node:assert/strict'
import worker from './dist/server/index.js'

const owner='victoria.finney91@gmail.com'
const env={INQUIRY_LIMIT:{limit:async()=>({success:true})},RESEND_API_KEY:'offline-only',MAIL_FROM:'forms@example.invalid'}
const origin='https://example.invalid'
const fields={Names:'Avery and Morgan',Email:'qa@example.invalid',Location:'Topeka',Date:'2030-05-01',Service:'Planning consultation',Plans:'Please help us set a budget.',Website:''}
const submit=(id=crypto.randomUUID(),changes={},override={})=>worker.fetch(new Request(origin+'/api/inquiries',{method:'POST',
 headers:{origin,'content-type':'application/json','idempotency-key':id},body:JSON.stringify({...fields,...changes})}),{...env,...override})
const accepted=new Map()
const keys=[]
let fail=0, transient=false
globalThis.fetch=async(url,options)=>{
 assert.equal(url,'https://api.resend.com/emails')
 const msg=JSON.parse(options.body)
 const key=options.headers['Idempotency-Key']
 keys.push(key)
 assert.deepEqual(msg.to,[owner])
 if(fail)return new Response(null,{status:fail})
 if(transient){transient=false;return new Response(null,{status:503})}
 if(!accepted.has(key))accepted.set(key,msg)
 return Response.json({id:'mock-'+key})
}
assert.equal((await submit()).status,503)
assert.equal((await submit(undefined,{}, {RESEND_API_KEY:''})).status,503)
assert.equal(keys.length,0)
const testId=crypto.randomUUID()
let r=await submit(testId,{Email:owner})
assert.equal(r.status,201)
assert.deepEqual(await r.json(),{id:testId,test:true})
const test=accepted.get('inquiry/'+testId)
assert.match(test.subject,/Delivery test/)
assert.doesNotMatch(test.text,/Please help us/)
assert.equal(test.reply_to,undefined)
const code=test.text.match(/Delivery verification code: ([a-f0-9]{20})/)[1]
env.MAIL_RECEIPT_CODE='wrong'
assert.equal((await submit()).status,503)
env.MAIL_RECEIPT_CODE=code
const id=crypto.randomUUID()
transient=true
r=await submit(id)
assert.equal(r.status,201)
assert.deepEqual(await r.json(),{id,test:false})
assert.deepEqual(keys.slice(-2),['inquiry/'+id,'inquiry/'+id])
const sent=accepted.get('inquiry/'+id)
assert.equal(sent.reply_to,fields.Email)
assert.ok(sent.text.includes(fields.Plans))
assert.ok(!sent.text.includes(code))
assert.equal((await submit(id)).status,201)
assert.equal(accepted.size,2)
const calls=keys.length
assert.equal((await submit(undefined,{Website:'spam'})).status,400)
assert.equal((await submit(undefined,{Date:'2000-01-01'})).status,422)
assert.equal((await submit(undefined,{}, {INQUIRY_LIMIT:{limit:async()=>({success:false})}})).status,429)
assert.equal(keys.length,calls)
const pending=crypto.randomUUID()
fail=403
assert.equal((await submit(pending)).status,503)
assert.ok(!accepted.has('inquiry/'+pending))
fail=503
assert.equal((await submit(pending)).status,503)
assert.deepEqual(keys.slice(-2),['inquiry/'+pending,'inquiry/'+pending])
fail=0
assert.equal((await submit(pending)).status,201)
assert.ok(accepted.has('inquiry/'+pending))
console.log('PASS: email-only send, fixed owner, reply address, setup test, outage, same-key retry, spam and rate limit. No external messages sent.')
