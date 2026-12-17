const owner='victoria.finney91@gmail.com'
const mailbox=/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i

async function receiptCode(env){
 const bytes=new TextEncoder().encode(JSON.stringify([env.RESEND_API_KEY,env.MAIL_FROM,owner]))
 const hash=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(hash).slice(0,10),v=>v.toString(16).padStart(2,'0')).join('')
}

async function emailInquiry(env,id,data){
 if(!env.RESEND_API_KEY||!mailbox.test(env.MAIL_FROM))return null
 const code=await receiptCode(env)
 const test=env.MAIL_RECEIPT_CODE!==code
 if(test&&data.Email.toLowerCase()!==owner)return null
 const ref=id.slice(0,8).toUpperCase()
 const message={
  from:'Finch & Folio Events <'+env.MAIL_FROM+'>',
  to:[owner],
  subject:test?'[Delivery test] Finch & Folio':'Wedding inquiry '+ref+' - '+data.Service,
  text:test?'Delivery verification code: '+code:[
   'Inquiry '+ref,'Service: '+data.Service,'Names: '+data.Names,'Email: '+data.Email,
   'Wedding date: '+(data.Date||'Undecided'),'Location: '+(data.Location||'Undecided'),
   '', 'Message from the couple:',data.Plans||'(No additional notes)'
  ].join('\n')
 }
 if(!test)message.reply_to=data.Email
 for(let attempt=0;attempt<2;attempt++){
  try{
   const response=await fetch('https://api.resend.com/emails',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(5500),
    headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':'inquiry/'+id},
    body:JSON.stringify(message)
   })
   if(response.ok){
    const {id:messageId}=await response.json()
    if(typeof messageId==='string'&&messageId)return {test}
   }else if(response.status<500&&response.status!==409)break
  }catch{ /* The provider may have accepted the first attempt. Retry with the same key. */ }
 }
 return null
}
