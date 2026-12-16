const owner='victoria.finney91@gmail.com'
const mailbox=/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i

// A code sent only to the test mailbox unlocks delivery for this sender.
async function receiptCode(env){
 const bytes=new TextEncoder().encode(JSON.stringify([env.RESEND_API_KEY,env.MAIL_FROM,env.TEST_INBOX,env.TEST_INQUIRY_ID]))
 const hash=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(hash).slice(0,10),v=>v.toString(16).padStart(2,'0')).join('')
}

async function notificationMode(env,id){
 if(!env.RESEND_API_KEY||!env.TEST_INQUIRY_ID||!mailbox.test(env.MAIL_FROM)||!mailbox.test(env.TEST_INBOX))return 'off'
 const [local,domain]=env.TEST_INBOX.toLowerCase().split('@')
 if(['gmail.com','googlemail.com'].includes(domain)&&local.split('+')[0].replaceAll('.','')==='victoriafinney91')return 'off'
 if(id===env.TEST_INQUIRY_ID)return 'test'
 if(env.MAIL_RECEIPT_CODE&&env.MAIL_RECEIPT_CODE===await receiptCode(env))return 'pending'
 return 'off'
}

async function sendOne(env,row){
 const test=row.notification_state==='test'
 const ref=row.id.slice(0,8).toUpperCase()
 const message={
  from:'Finch & Folio Events <'+env.MAIL_FROM+'>',
  to:[test?env.TEST_INBOX:owner],
  subject:(test?'[Delivery test] ':'')+'Wedding inquiry '+ref+' · '+row.service,
  text:[
   'Inquiry '+ref,
   'Received '+row.received_at+' UTC',
   'Service: '+row.service,
   'Names: '+row.names,
   'Email: '+row.email,
   'Wedding date: '+(row.wedding_date||'Undecided'),
   'Location: '+(row.location||'Undecided'),
   '',
   'Message from the couple:',
   row.plans||'(No additional notes)',
   ...(test?['','Delivery verification code: '+await receiptCode(env)]:[])
  ].join('\n')
 }
 if(!test)message.reply_to=row.email
 for(let attempt=0;attempt<3;attempt++){
  if(attempt)await new Promise(resolve=>setTimeout(resolve,attempt*1000))
  try{
   const response=await fetch('https://api.resend.com/emails',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(6000),
    headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'inquiry/'+row.id},
    body:JSON.stringify(message)
   })
   if(response.ok){
    const {id}=await response.json()
    if(!id)continue
    await env.DB.prepare("UPDATE inquiries SET notification_state='accepted',notification_id=? WHERE id=?").bind(id,row.id).run()
    return
   }
   if(response.status<500&&![409,429].includes(response.status))break
  }catch{ /* A timeout can follow acceptance. Always retry with the same key. */ }
 }
 console.error('Email unconfirmed for inquiry '+ref)
}

async function notify(env,id,mode){
 // Read saved data, never use a retry payload to compose a different message.
 const current=await env.DB.prepare("SELECT * FROM inquiries WHERE id=? AND notification_state=? AND received_at > datetime('now','-23 hours')").bind(id,mode).first()
 const jobs=current?[sendOne(env,current)]:[]
 if(mode==='pending'){
  const retry=await env.DB.prepare("SELECT * FROM inquiries WHERE notification_state='pending' AND id<>? AND received_at BETWEEN datetime('now','-23 hours') AND datetime('now','-1 minute') ORDER BY received_at LIMIT 1").bind(id).first()
  if(retry)jobs.push(sendOne(env,retry))
 }
 await Promise.all(jobs)
}
