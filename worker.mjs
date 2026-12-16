const mime={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',webp:'image/webp',png:'image/png',woff2:'font/woff2',txt:'text/plain; charset=utf-8'}
const services=['Help me decide','Full wedding planning','Day-of coordination','Custom ceremony','Micro-officiating','Planning consultation']
const lengths={Names:150,Email:254,Location:200,Date:10,Service:60,Plans:3000,Website:0}
const reply=(status,data={})=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})

async function receive(request,env,url,ctx){
 const db=env.DB
 if(request.method!=='POST')return reply(405)
 if(request.headers.get('origin')!==url.origin||request.headers.get('content-type')!=='application/json')return reply(403)
 const id=request.headers.get('idempotency-key')
 if(!/^[a-f0-9-]{36}$/.test(id))return reply(400)
 const length=Number(request.headers.get('content-length'))
 if(length>22000)return reply(413)
 let data
 try{
  const reader=request.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true})
  let json='',size=0
  while(true){
   const {value,done}=await reader.read()
   if(done)break
   if((size+=value.length)>22000){await reader.cancel();return reply(413)}
   json+=decoder.decode(value,{stream:true})
  }
  data=JSON.parse(json+decoder.decode())
  if(Object.keys(data).length!==7)return reply(400)
  for(const [field,max] of Object.entries(lengths)){
   const value=data[field]
   if(typeof value!=='string'||value.length>max||/[\x00-\x08\x0b-\x1f\x7f]/.test(value)||field!=='Plans'&&value.includes('\n'))return reply(400)
   data[field]=value.trim()
  }
  if(!data.Names||!services.includes(data.Service)||!/^[-a-z0-9.!#$%&'*+/=?^_`{|}~]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(data.Email))return reply(400)
  if(data.Date){
   if(!/^\d{4}-\d\d-\d\d$/.test(data.Date)||new Date(data.Date).toISOString().slice(0,10)!==data.Date)return reply(400)
   if(data.Date<new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date()))return reply(422)
  }
 }catch{return reply(400)}
 const now=Math.floor(Date.now()/1000)
 const ip=request.headers.get('CF-Connecting-IP')||data.Email.toLowerCase()
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ip+':'+Math.floor(now/600)))
 const bucket=btoa(String.fromCharCode(...new Uint8Array(digest)))
 const [,limit]=await db.batch([
  db.prepare('DELETE FROM inquiry_limits WHERE expires < ?').bind(now),
  db.prepare('INSERT INTO inquiry_limits VALUES(?,?,1) ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1 RETURNING attempts').bind(bucket,now+600)
 ])
 if(limit.results[0].attempts>8)return reply(429)
 const {Names,Email,Date:date,Location,Service,Plans}=data
 const mode=await notificationMode(env,Email)
 const result=await db.prepare('INSERT INTO inquiries(id,names,email,wedding_date,location,service,plans,notification_state) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(id,Names,Email,date,Location,Service,Plans,mode).run()
 if(!result.success)return reply(503)
 if(mode!=='off'){
  const task=notify(env,id,mode).catch(()=>console.error('Inquiry notification pending'))
  if(ctx?.waitUntil)ctx.waitUntil(task)
  else await task
 }
 return reply(201,{id})
}

export default {
 async fetch(request,env,ctx){
  const url=new URL(request.url)
  const path=url.pathname.replace(/\/$/,'')||'/'
  // Preserve bookmarks from all five review options.
  const legacy=path.match(/^\/[1-5](?:-(about|services|process|gallery|words|faq|inquire|planning|coordination|ceremony|micro|consultation))?(?:\.html)?$/)
  if(legacy||path==='/index.html'){
   url.pathname='/'+(legacy?.[1]||'')
   return Response.redirect(url.href,302)
  }
  if(path==='/api/inquiries'){
   try{return await receive(request,env,url,ctx)}catch{return reply(503)}
  }
  if(!['GET','HEAD'].includes(request.method))return reply(405)
  const file=files[path]
  const [type,base64]=file||files['/404.html']
  const headers={'Content-Type':mime[type],'X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin',
   'Cache-Control':['webp','png','woff2'].includes(type)?'public,max-age=86400':'no-cache',
   'Content-Security-Policy':"img-src 'self' data:; font-src 'self'; frame-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'self'"}
  return new Response(request.method==='HEAD'?null:Uint8Array.from(atob(base64),c=>c.charCodeAt(0)),{status:file?200:404,headers})
 }
}
