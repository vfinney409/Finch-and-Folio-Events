import {DatabaseSync} from 'node:sqlite'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import nodemailer from 'nodemailer'
import worker from './dist/server/index.js'

const db=new DatabaseSync(':memory:')
for(const name of ['0000_inbox','0001_notifications'])db.exec(readFileSync('drizzle/'+name+'.sql','utf8'))
const DB={
 prepare(sql){return {bind(...args){const stmt=db.prepare(sql);return {
  all:()=>({results:stmt.all(...args)}),first:()=>stmt.get(...args),run:()=>({success:true,...stmt.run(...args)})
 }}}},
 batch:stmts=>stmts.map(s=>s.all())
}
const env={DB,RESEND_API_KEY:'offline-only',MAIL_FROM:'forms@example.invalid',TEST_INBOX:'sink@example.invalid',TEST_INQUIRY_ID:crypto.randomUUID()}
const fields={Names:'Avery and Morgan',Email:'qa@example.invalid',Location:'Topeka',Date:'2030-05-01',Service:'Planning consultation',Plans:'Please help us set a budget.',Website:''}
const origin='https://example.invalid'
const submit=(id,changes={})=>worker.fetch(new Request(origin+'/api/inquiries',{method:'POST',
 headers:{origin,'content-type':'application/json','idempotency-key':id},body:JSON.stringify({...fields,...changes})}),env)
const folder='.test-inbox'
mkdirSync(folder,{recursive:true})
const sink=nodemailer.createTransport({streamTransport:true,buffer:true})
const captured=[]
let attempts=0,fail=false
// Replace the entire external transport before any request. Never forward mail.
globalThis.fetch=async(url,options)=>{
 assert.equal(url,'https://api.resend.com/emails')
 const msg=JSON.parse(options.body)
 attempts++
 if(fail)return new Response(null,{status:403})
 if(attempts===1)return new Response(null,{status:503})
 const file=await sink.sendMail({from:msg.from,to:env.TEST_INBOX,replyTo:msg.reply_to,subject:msg.subject,text:msg.text})
 writeFileSync(folder+'/'+captured.length+'.eml',file.message)
 captured.push(msg)
 return Response.json({id:'mock-'+attempts})
}
assert.equal((await submit(crypto.randomUUID())).status,201)
assert.equal(attempts,0)
assert.equal((await submit(env.TEST_INQUIRY_ID)).status,201)
assert.equal(attempts,2)
assert.deepEqual(captured[0].to,['sink@example.invalid'])
const mail=readFileSync(folder+'/0.eml','utf8')
assert.match(mail,/Please help us set a budget/)
const code=mail.match(/Delivery verification code: ([a-f0-9]{20})/)[1]
env.MAIL_RECEIPT_CODE='wrong'
await submit(crypto.randomUUID())
assert.equal(captured.length,1)
env.MAIL_RECEIPT_CODE=code
const id=crypto.randomUUID()
await submit(id)
assert.equal(captured.length,2)
assert.equal(captured[1].reply_to,fields.Email)
assert.equal(captured[1].to[0],'victoria.finney91@gmail.com')
assert(!captured[1].text.includes(code))
await submit(id)
assert.equal(captured.length,2)
assert.equal((await submit(crypto.randomUUID(),{Website:'spam'})).status,400)
assert.equal(captured.length,2)
fail=true
const pending=crypto.randomUUID()
assert.equal((await submit(pending)).status,201)
assert.equal(db.prepare('SELECT notification_state FROM inquiries WHERE id=?').get(pending).notification_state,'pending')
fail=false
await submit(pending)
assert.equal(captured.length,3)
assert.equal(db.prepare('SELECT notification_state FROM inquiries WHERE id=?').get(pending).notification_state,'accepted')
console.log('PASS: local inbox, live gate, invalid code, reply address, transient retry, duplicate, spam, outage recovery. No external sends.')
