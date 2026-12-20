const page=document.body.dataset.page||'home'
const photos={17:'Newlyweds walking together at sunset',0:'A bouquet caught in evening light',1:'Flowers along a reception table',10:'Garden ceremony pavilion',13:'A couple holding hands',14:'Chandelier over a dance floor',18:'Flowers on a ceremony arch',v:'Victoria Finney, planner and officiant',256:'Ivory and blush roses',261:'A bride embraced by friends',263:'Emerald wedding shoes',264:'Dancing at the reception',265:'A kiss surrounded by the wedding party',266:'Ceremony in a timber hall'}
const pic=(i,c='')=>`<img src="/${i}.webp" class="${c}" alt="${photos[i]}">`
const label=s=>`<small>${s}</small>`
const book=(s='Check your date')=>`<a class="cta" href="${url('inquire')}">${s} <span>↗</span></a>`
const mark='<img class="mark" src="/mark.png" alt="">'
const place='Topeka, Kansas'
const controls='<div class="controls"><button aria-label="Previous photograph">←</button><small aria-live="polite">01 / 05</small><button aria-label="Next photograph">→</button></div>'
const packages=[
['Full wedding planning','From $3,200','The Whole Story','From budget to last dance, I’ll help you choose vendors, plan the floor layout and keep track of deadlines. Includes monthly consultations beginning 12 months out, rehearsal and eight hours of wedding-day coordination.',1],
['Day-of coordination','From $750','The Plot Comes Together','You’ve made the decisions. I’ll build the timeline, share it with vendors, lead a one-hour rehearsal and coordinate your ceremony and reception for six hours on the day.',14],
['Custom ceremony','From $450','The Heart of the Story','We’ll shape your ceremony together, revising the script until it feels right. Includes a one-hour rehearsal, arrival two hours before the ceremony and marriage license signing.',10],
['Micro-officiating','$175','The Short Story','Choose one of five scripts and add personal touches in a virtual consultation. Includes two hours on site, a brief walkthrough and license signing. Up to 100 guests and fewer than eight in the wedding party, including you two.',13],
['Planning consultation','From $150','The First Chapter','In a 30-minute virtual session we’ll talk priorities. You’ll leave with a personalized budget, a planning roadmap and recommendations for vendors who fit your vision.',18]]
const paths=['planning','coordination','ceremony','micro','consultation']
const pages={
 home:['Home'],
 about:['Meet Vicky','Meet <i>Vicky.</i>','Victoria Finney · Owner, planner & officiant','v'],
 services:['Services','Wedding <i>services.</i>','Planning, coordination & officiating',1],
 process:['Process','From yes <i>to vows.</i>','What it’s like to work with me',10],
 gallery:['Gallery','A day <i>in moments.</i>','Wedding gallery',13],
 words:['Kind words','Kind <i>words.</i>','On working with Vicky',256],
 faq:['FAQ','Before <i>you book.</i>','Frequently asked questions',18],
 inquire:['Inquire','Let’s <i>talk.</i>','Date inquiries · Topeka, Kansas',0]
}
packages.forEach(([name,cost,title,,photo],i)=>pages[paths[i]]=[name,name.replace(/ (\S+)$/,' <i>$1.</i>'),title+' · '+cost,photo])
function url(page){return page==='home'?'/':'/'+page}
const hero=`<div class="intro">${label('Victoria Finney &nbsp; / &nbsp; '+place)}<h1>Let’s plan<br>your <i>forever.</i></h1><p>I’m Vicky, your Topeka wedding planner, coordinator and officiant. I’ll keep the day moving so you can enjoy it together.</p>${action('services','Packages & pricing')}</div><div class="portrait">${pic('v')}<b>Vicky Finney</b></div>`
const about=`<section id="about" class="pair"><figure>${pic('v')}${pic(261,'inset')}</figure><article>${label('Your planner & officiant')}<h2>Hi, I’m <i>Vicky.</i></h2><p>I want you holding hands on your wedding day, not holding a clipboard.</p><p>I’m Victoria Finney, the person behind Finch & Folio Events in Topeka. I’ll help you decide where your budget matters most, write a ceremony that sounds like you, or make sure everyone knows where to be when the music starts.</p><p>I welcome couples of all genders and identities across Northeast Kansas.</p><b>Vicky Finney</b>${action('about','More about Vicky')}</article></section>`
const services=`<section id="services"><div>${label('Services & starting prices')}<h2>Where do you<br><i>need a hand?</i></h2>${packages.map(([name,cost,title,copy],i)=>`<details name="package" ${i?'':'open'}><summary>${name}<small>${cost}</small></summary><p><strong>${title}.</strong> ${copy}</p><a class="choose" href="${url(paths[i])}">Package details ↗</a></details>`).join('')}<br>${action('services','Compare services')}</div><figure>${pic(1)}</figure></section>`
const steps=[['Let’s talk','Send your date, location and what you’ve decided so far. I’ll check availability, then we can talk through the help you need and what it costs. Your inquiry doesn’t reserve a date.'],['Make a plan','We’ll agree on my role and walk through the details together, from the words you’ll say to the people who need a cue.'],['Take it all in','When the doors open, you’ll know who’s leading the ceremony, who’s cueing the music and where to look for a familiar face.']]
const processSection=`<section id="process">${label('Working together')}<h2>From hello <i>to “I do.”</i></h2><div>${steps.map(([a,b],i)=>`<article><small>0${i+1}</small><h3>${a}</h3><p>${b}</p></article>`).join('')}</div></section>`
const words=`<section id="words">${label('Kind words')}<blockquote>“Vicky’s commitment to going above and beyond for her clients is consistently evident.”</blockquote>${label('— JH')}${page==='home'?link('words','More kind words ↗','more'):''}</section>`
const gallery=`<section id="gallery">${label("Colligan-Walpole Wedding, 10.10.26 - Photo Credit: Fabian's Focus")}<h2>The little things <i>you remember.</i></h2><div>${[263,265,261,264,266].map(i=>`<button aria-label="Enlarge ${photos[i]}">${pic(i)}</button>`).join('')}</div>${page==='home'?link('gallery','Open gallery ↗','more'):''}</section><dialog aria-label="Wedding photographs"><button aria-label="Close">×</button><div></div>${controls}</dialog>`
const faq=`<section id="faq"><div>${mark}<h2>Good to <i>know.</i></h2></div><article>${[
['Do you travel outside Topeka?','Yes. Topeka and Shawnee County are included. Travel is $50 per day for 30–60 miles and $100 per day for 61–100 miles. Overnight stays are quoted individually. Share the venue address so I can confirm the mileage and any fee before you decide.'],
['Can we include spiritual traditions?','Yes. I lead non-denominational ceremonies and can incorporate spiritual elements you choose.'],
['Can we add time or help with décor?','Additional coordination is $50 per hour. Décor setup and teardown are $150 per hour. An additional coordination assistant is $175.'],
['What if we haven’t chosen a venue?','Tell me the area you’re considering. We can start with priorities, budget and vendor recommendations before you commit to a space.']
].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</article></section>`
const email='victoria.finney91@gmail.com'
const inquiry=`<section id="inquire"><article>${label('Contact Victoria Finney')}<h2>Tell me <i>about you.</i></h2><p>Share your plans and I’ll check availability for your date.</p><a href="mailto:${email}">${email}</a><br><a href="tel:+17852600497">785-260-0497</a></article><p class="notice">This form emails your details directly to Vicky so she can respond to your inquiry. Sending this form doesn’t reserve a date.</p><form method="post" action="/api/inquiries"><label>Your names (required)<input name="Names" pattern=".*\\S.*" maxlength="150" required autocomplete="name"></label><label>Email (required)<input type="email" name="Email" pattern=".+@.+\\..+" maxlength="254" required autocomplete="email"></label><label>Wedding date<input type="date" name="Date"></label><label>Venue or city<input name="Location" maxlength="200"></label><label>What are you looking for?<select name="Service"><option>Help me decide</option>${packages.map(([a])=>'<option>'+a+'</option>').join('')}</select></label><label>What matters most to you?<textarea name="Plans" maxlength="3000"></textarea></label><button class="cta">Send inquiry ↗</button><input hidden name="Website" autocomplete="off"><output tabindex="-1" aria-live="polite"></output></form></section>`
function link(p,text=pages[p][0],cls=''){return `<a class="${cls}" href="${url(p)}" ${page===p?'aria-current="page"':''}>${text}</a>`}
function action(p,text){return link(p,text+' <span>↗</span>','cta')}
const navigation=Object.keys(pages).slice(1,7)
const links=navigation.map(p=>link(p)).join('')
const identity='<img src="/identity.webp" class="identity" alt="Finch & Folio Events">'
const logoFilter='<svg width="0" height="0" aria-hidden="true" style="position:absolute"><filter id="logoInk" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .286 0 0 0 0 .341 0 0 0 0 .122 -.55 -1.85 -.1 2.46 0"/></filter></svg>'
const header=`<header>${logoFilter}${link('home',identity,'brand')}<nav id="navigation">${links}</nav>${action('inquire','Inquire')}<button id="menu" aria-controls="navigation" aria-expanded="false" aria-label="Open navigation">☰</button></header>`
const close=(p,title,cta)=>`<section class="closing">${label(place)}<h2>${title}</h2>${action(p,cta)}</section>`
const contact=close('inquire','Have a date <i>in mind?</i>','Check availability')
const rows=items=>`<section class="rows">${items.map(([title,copy],i)=>`<article><h3 aria-level="2">${title}</h3><p>${copy}</p></article>`).join('')}</section>`
const bundles=[
 ['We’re starting from scratch.','Monthly planning consultations beginning twelve months out, with a budget, deadlines, vendor research and guidance on décor and floor plans.','I lead a one-hour rehearsal, coordinate your vendors and spend eight hours managing the celebration.'],
 ['We have a plan. Who will run it?','I turn your vendor arrangements into one timeline, share it with your team and walk the wedding party through a one-hour rehearsal.','Six hours of coordination cover the ceremony and reception logistics. I bring a wedding-day emergency kit, too.'],
 ['We want our vows to sound like us.','We’ll plan and revise a custom script together. I’ll lead an hour of rehearsal so everyone knows their cue.','I arrive two hours before the ceremony, officiate and sign your marriage license.'],
 ['We’d like something simple.','In a virtual consultation we’ll select one of five scripts and add personal touches. This option fits up to 100 guests and fewer than eight people in the wedding party, including you.','Two hours on site include a brief walkthrough, the ceremony and marriage license completion and signing.'],
 ['We need help getting started.','This paid, 30-minute video call is for building your budget and roadmap. You can ask about availability without booking a session.','You’ll have a personalized budget, a planning roadmap and vendor recommendations. Wedding-day coverage is available separately.']
]
const scope=['Monthly guidance from 12 months out, plus 8 hours on the day.','Vendor handoff, rehearsal and 6 hours on the day.','A personal script, rehearsal and license signing.','Up to 100 guests and a wedding party of 2–7.','A 30-minute video call, budget and planning roadmap.']
const directory=`<section class="directory">${label('Packages & pricing')}${packages.map(([name,cost,title,,photo],i)=>link(paths[i],`<div>${label(title)}<h3 aria-level="2">${name}</h3><p class="scope">${scope[i]}</p></div><span>${cost}</span><em>↗</em>`)).join('')}</section>`
function detail(i){
 const [title,before,day]=bundles[i]
 return `<section class="letter">${label(packages[i][2])}<h2>“${title}”</h2><p>${packages[i][1]}</p><a class="cta" href="${url('inquire')}?service=${paths[i]}">Ask about this package ↗</a></section>`+
 rows([['Before we begin',before],[i===4?'After our call':'On the day',day]])+
 `<div class="related">${link('services','←&nbsp;All services')}${link(paths[(i+1)%5],packages[(i+1)%5][0]+'&nbsp;→')}</div>`
}
const moreFAQ=`<section class="extra">${label('Packages & timing')}${[
 ['What’s the difference between planning and coordination?','Full planning includes help choosing vendors, setting a budget and designing the day. Coordination starts with the decisions you’ve already made and puts them into a timeline.'],
 ['Do we need a rehearsal?','Full planning, custom ceremonies and day-of coordination include a one-hour rehearsal. Micro-officiating includes a brief walkthrough on the wedding day.'],
 ['Can we book on short notice?','Ask about your date. Rush bookings depend on availability and carry a $100 fee.'],
 ['How many guests can we have for a micro ceremony?','Up to 100 guests, with fewer than eight people in your wedding party including you two.']
].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`
const personal=`<section class="letter">${label('A note from Victoria Finney')}<h2>I’m here for <i>both of you.</i></h2><p>I started Finch and Folio Events, LLC in 2026 to create a company that meets couples where they are at in their unique wedding and event planning journey. From planning to event-execution, full coordination or officiant services, each package can be customized to meet your specific needs. I welcome couples of all genders and identities. My ceremonies are non-denominational, with space for spiritual traditions you choose.</p>
<p><strong>What do you really get when you book Vicky with Finch and Folio Events?</strong></p>
<ul>
<li>A presence in the wedding &amp; event industry since 2016 as an event volunteer, workshop planner, and venue employee. I've flipped tables to adjust floor plans mid-event, worked as a bartender, executed design plans, been an event assistant, and coordinated 35 weddings as a venue coordinator for The Brownstone in Topeka, KS.</li>
<li>A competent and confident public speaker with experience presenting at local, state, and national events and conferences.</li>
<li>An active member in the NE Kansas community with connections to incredible vendors and organizations.</li>
<li>A 2013 and 2016 graduate with a Bachelor of Science in Education degree and a Master of Library Science degree, with the ability to craft custom written works without the use of AI assistance.</li>
<li>A local NE Kansas educator ready to use classroom management skills to wrangle even the rowdiest bridal parties.</li>
<li>Bonus: book recommendations and chicken fun facts all day for those who ask.</li>
</ul><p>Before we talk about flowers or seating charts, I want to know what you’re most looking forward to. Maybe it’s a quiet first look. Maybe it’s hearing a loved one read during the ceremony. We’ll make room for that moment when we build your timeline. <a href="${url('inquire')}">Start an inquiry</a> today!</p><b>Vicky Finney</b></section>`
function content(){
 const idx=paths.indexOf(page)
 if(idx>=0)return detail(idx)
 switch(page){
 case 'home':{
 const teasers=[about,services,words,gallery].map(html=>html.replaceAll('<img ', '<img loading="lazy" decoding="async" fetchpriority="low" '))
 return `<div class="hero">${hero}</div>`+'1023'.split('').map(i=>teasers[i]).join('')+contact
 }
 case 'about':return personal+rows([['As your planner','I help you set priorities, choose vendors and decide where to spend your budget.'],['As your coordinator','I keep the timeline moving and answer vendor questions so your family gets to celebrate with you.'],['As your officiant','I help you choose the words and guide you through the ceremony, from the processional to your signatures.']])+close('process','How we <i>work together.</i>','See the process')
 case 'services':return directory+rows([['Extra time','Add coordination at $50 per hour or a planning consultation at $75 per session.'],['An extra pair of hands','Décor setup and teardown are $150 per hour. An additional coordination assistant is $175.']])+contact
 case 'process':return processSection+`<section class="feature">${pic(1)}<article>${label('Behind the scenes')}<h2>One timeline, <i>one point of contact.</i></h2><p>Imagine your photographer needs ten more minutes for portraits. With coordination booked, I can speak to the caterer and DJ, adjust the entrance and keep your family informed while you finish your photos.</p>${action('coordination','Explore coordination')}</article></section>`+contact
 case 'gallery':return gallery+close('words','The people <i>behind the day.</i>','Read kind words')
 case 'words':return words+`<section class="feature">${pic('v')}<article>${label('From CB')}<blockquote>“Vicky is one of the most energetic and supportive people…”</blockquote>${action('about','Meet Vicky')}</article></section>`+contact
 case 'faq':return faq+moreFAQ+contact
 case 'inquire':return inquiry+rows([['Your next step','Keep your confirmation number. If you need to add details or check availability directly, email or call me with that number.'],['Based in Topeka','Travel within Topeka and Shawnee County is included. For celebrations elsewhere, include your venue or town so I can confirm travel costs.']])
 }
}
const footer=`<div class="sitemap">${link('home',identity)}<div>${links}${link('inquire')}</div><div><a href="mailto:${email}">${email}</a><a href="tel:+17852600497">785-260-0497</a></div></div><div class="credits">© 2026 Finch and Folio Events, LLC · Portrait by Faith Valentine Photography · Other images include illustrative photography.  <a href="/credits">Photography credits</a></div>`
const layout=document.createElement('template')
layout.innerHTML='<a class="skip" href="#home">Skip to content</a>'+header+'<main id="home" tabindex="-1">'+content()+'</main><footer>'+footer+'</footer>'

// Use the same verified package details, form and navigation in each composition.
function composeInterior(){
 const main=layout.content.querySelector('main')
 const [,heading,,photo]=pages[page]

 const sequence=[photo,14,10,13,18]
 const title=`<h1>${heading}</h1>`

 const intro='Choose the part you’d like me to take care of.'
 const image=(id,cls='')=>`<div class="shot ${cls}">${pic(id)}</div>`
 const take=selector=>{
  const el=main.querySelector(selector)
  if(!el)return ''
  el.remove()
  return el.outerHTML
 }
 const end=take('.closing')+take('.related')
 const body=take('.directory')+main.innerHTML
 const find=s=>main.querySelector(s)
 main.innerHTML=`<div class="desk"><div class="keepsake">${image(photo)}<div class="snapshot">${pic('v')}<b>Vicky Finney</b></div></div><div class="notes"><div class="salutation">${label('With Vicky Finney')}${title}<p>${intro}</p></div>${body}</div></div>`+end
 const list=s=>[...main.querySelectorAll(s)]
 const shot=find('.shot')
 let current=0
 function switchShot(i){
  current=(i+sequence.length)%sequence.length
  const previous=shot.querySelector('img:last-child')
  if(previous.getAttribute('src')!=='/'+sequence[current]+'.webp'){
   shot.insertAdjacentHTML('beforeend',pic(sequence[current]))
   const incoming=shot.lastElementChild
   const finish=()=>{
    if(shot.lastElementChild===incoming)shot.replaceChildren(incoming)
   }
   if(matchMedia('(prefers-reduced-motion:reduce)').matches)finish()
   else incoming.animate([{opacity:0},{opacity:1}],{duration:720,easing:'ease-out'}).onfinish=finish
  }

 }

  list('.directory a').forEach((a,i)=>{

    const preview=()=>{if(current!==i)switchShot(i)}
    a.onfocus=preview
    a.onpointerenter=e=>{if(e.pointerType==='mouse')preview()}
  })
}
function individualPage(){
 const root=layout.content.querySelector('main')
 const get=s=>root.querySelector(s),many=s=>[...root.querySelectorAll(s)]
 const [,heading,subtitle]=pages[page]
 const index=paths.indexOf(page)
 const photo=(id,cls='')=>`<div class="exposure ${cls}">${pic(id)}</div>`
 const title=`<h1>${heading}</h1>`
 const marker='With love,'
 const sign=`<span class="sign" aria-hidden="true">${marker}</span>`
 const controlsFor=what=>`<div class="turn"><button aria-label="Previous ${what}">← <span>Prev</span></button><small aria-live="polite">01 / 02</small><button aria-label="Next ${what}"><span>Next</span> →</button></div>`
 const end=get('.closing,.related')?.outerHTML||''
 const prefix=index<0?'':label(packages[index][2]+'  /  '+packages[index][1])
 const ask=index<0?'':`<div class="letter"><a class="cta" href="${url('inquire')}?service=${page}">Ask about this package ↗</a></div>`
 function show(html){root.innerHTML=html+end}
 function choices(items){return '<div class="choices">'+items.map((text,i)=>`<button aria-pressed="${!i}">${text}</button>`).join('')+'</div>'}
 function choose(fn){
  const buttons=many('.choices button')
  buttons.forEach((b,i)=>b.onclick=()=>{
   buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
   fn(i)
  })
  fn(0)
 }
 switch(page){
 case 'about':{
  const letter=get('.letter')
  const copy=[...letter.querySelectorAll('p,ul')].map(p=>p.outerHTML).join('')
  const roles=[...get('.rows').children].map(a=>a.outerHTML).join('')
  show(`<div class="bio">${label(subtitle)}${title}${photo('v','portraitPrint')}<article><b>Hi, I’m Vicky.</b>${copy}</article>${photo(261,'friendPrint')}</div><section class="roles">${roles}</section>`)
  break
 }
 case 'process':{
  show(`<div class="pathway"><div>${label(subtitle)}${title}</div>${choices(['01 &nbsp; Connect','02 &nbsp; Plan','03 &nbsp; Celebrate'])}<div class="track"><span></span></div><div class="stepView" aria-live="polite"></div></div>${get('.feature').outerHTML}`)
  choose(i=>{
   get('.track span').style.width=(i+1)*100/3+'%'
   get('.stepView').innerHTML=`${photo([13,1,17][i])}<article>${label('Step 0'+(i+1)+' of 03')}<h2>${steps[i][0]}</h2><p>${steps[i][1]}</p>${i===2?action('inquire','Talk to Vicky'):'<button class="choose">Next step →</button>'}</article>`
   const next=get('.stepView button')
   if(next)next.onclick=()=>{const tab=many('.choices button')[i+1];tab.click();tab.focus({preventScroll:true})}
  })
  break
 }
 case 'gallery':{
  const captions=['The finishing touches','A kiss by the water','A hug before the ceremony','On the dance floor','Vows in the timber hall']
  many('#gallery img').slice(2).forEach(img=>{img.loading='lazy'})
  const prints=many('#gallery button').map((b,i)=>`<button aria-label="Enlarge ${captions[i]}">${b.innerHTML}${label('0'+(i+1)+'  /  '+captions[i])}</button>`).join('')
  show(`<div class="albumTop">${title}${choices(['Album','Contact sheet'])}</div><div id="gallery" class="album">${prints}</div><div class="creditLine">${label("Colligan-Walpole Wedding, 10.10.26 - Photo Credit: Fabian's Focus")}</div>${get('dialog').outerHTML}`)
  choose(i=>{
   const el=get('.album')
   const before=many('.album button').map(b=>b.getBoundingClientRect())
   el.classList.toggle('proofs',!!i)
   if(!matchMedia('(prefers-reduced-motion:reduce)').matches)many('.album button').forEach((b,j)=>{
    const r=b.getBoundingClientRect(),o=before[j]
    b.animate([{transformOrigin:'0 0',transform:`translate(${o.x-r.x}px,${o.y-r.y}px) scale(${o.width/r.width},${o.height/r.height})`},{transformOrigin:'0 0',transform:'none'}],{duration:670,easing:'cubic-bezier(.2,.75,.2,1)'})
   })
  })
  break
 }
 case 'words':{
  const [jh,cb]=many('blockquote')
  const quotes=[
   ['JH',jh.outerHTML],
   ['CB · excerpt',cb.outerHTML],
   ['Tammie M.',"<blockquote>“Anyone getting married, please use my friend Vicky Finney. She just did our wedding at the Brownstone and it was flawless. I have also worked with Vicky and can attest to her attention to detail and knowledge about all things wedding wise!”</blockquote>"],
   ['Ayeisha W',"<blockquote>“I seriously couldn't have gotten through planning a wedding without Finney! Check out Finch and Folio Events! They're a lifesaver.”</blockquote>"]
  ]
  show(`<div class="postcards">${photo(256,'edgeLeft')}${photo(18,'edgeRight')}${title}<article aria-live="polite"></article>${controlsFor('note')}${link('about','Meet Vicky ↗','choose')}</div>`)
  let current=0
  function revealCard(i){
   current=i
   get('.postcards article').innerHTML=`<div>${sign}${quotes[i][1]}${label('— '+quotes[i][0])}</div>`
   get('.turn small').textContent='0'+(i+1)+' / 0'+quotes.length
   get('.postcards').classList.toggle('reverse',!!i)
  }
  many('.turn button').forEach((b,i)=>b.onclick=()=>revealCard((current+(i?1:-1)+quotes.length)%quotes.length))
  revealCard(0)
  break
 }
 case 'faq':{
  const items=many('details')
  show(`<div class="help"><div class="helpTitle">${title}<label>Find a question<input type="search" placeholder="Try travel or rehearsal"></label>${photo(18)}</div><div class="answerList">${choices(['All','Planning','Ceremony','Travel'])}<small role="status"></small>${items.map(d=>d.outerHTML).join('')}${link('inquire','Ask Vicky another question ↗','choose')}</div></div>`)
  const input=get('input')
  let category=0
  function filter(){
   let count=0
   many('details').forEach((d,i)=>{
    d.hidden=(category!==0&&[3,2,1,1,1,2,1,2][i]!==category)||!d.textContent.toLowerCase().includes(input.value.toLowerCase().trim())
    if(!d.hidden)count++
   })
   get('[role=status]').textContent=count?count+' question'+(count===1?'':'s'):'No matches. Try another word or topic.'
  }
  choose(i=>{category=i;filter()})
  input.oninput=filter
  break
 }
 case 'inquire':{
  show(`<div class="correspondence"><div class="sendTitle">${title}${label(subtitle)}</div><div class="letterhead"><div class="stamp">${pic(256)}</div>${label('To Victoria Finney')}<b>Dear Vicky,</b><p>We’d love to talk about <span id="interest"></span><span id="when"></span><span id="where"></span>.</p><b id="who">With love</b></div><div class="request"><div class="direct"><a href="mailto:${email}">${email}</a> · <a href="tel:+17852600497">785-260-0497</a></div>${get('.notice').outerHTML}${get('form').outerHTML}<p>Still choosing a date or venue? You can leave those fields blank.</p></div></div>${get('.rows').outerHTML}`)
  const form=get('form')
  function update(){
   const data=new FormData(form)
   const date=data.get('Date')
   const text={interest:form.querySelector('select').selectedIndex?data.get('Service').toLowerCase():'our wedding',when:date?' on '+new Date(date+'T12:00').toLocaleDateString('en-US',{dateStyle:'long'}):'',where:data.get('Location')?' at '+data.get('Location'):'',who:data.get('Names')||'With love'}
   for(const [id,value] of Object.entries(text)){
    const el=get('#'+id)
    if(el.textContent!==value){el.textContent=value
     if(!matchMedia('(prefers-reduced-motion:reduce)').matches)el.animate([{opacity:.4},{opacity:1}],300)
    }
   }
  }
  form.addEventListener('input',update)
  queueMicrotask(update)
  break
 }
 case 'planning':{
  const steps=[bundles[0][1],'We’ll spend an hour walking through the processional and ceremony cues.',"I'll arrive 4 hours before your scheduled ceremony start time to coordinate vendors, keep your timeline on track and resolve any issues, with an emergency kit close at hand."]
  show(`<div class="planDesk"><div class="fan">${[10,1,17].map(id=>photo(id)).join('')}</div><div>${prefix}${title}<p class="scope">For the couple that values having a planning partner for every step of their event journey. Base service includes monthly meetings starting 12 months out and 8 hours on your wedding day.</p>${choices(['Prepare','Rehearse','Celebrate'])}<p aria-live="polite"></p>${ask}</div></div>`)
  choose(i=>{
   get('.fan').classList.toggle('dealt',!!i)
   get('.planDesk p[aria-live]').textContent=steps[i]
  })
  break
 }
 case 'coordination':{
  const segments=[['Before the ceremony','One shared timeline','You plan the event. Starting 3-6 months before the big day, I step in to help execute the details. I confirm arrangements with vendors and send the final timeline to everyone involved.',1],['Rehearsal','A walk down the aisle','We’ll spend an hour walking through the processional and ceremony cues.',10],['Wedding day','Ceremony and reception','Coverage starts at 6 hours of event-day service. I arrive 2 hours before your scheduled ceremony start time. I coordinate ceremony and reception logistics, with an emergency kit close at hand.',14]]
  show(`<div class="schedule">${prefix}${title}<p class="scope">Six hours of wedding-day coordination are included. Additional time is $50 per hour.</p><div class="run"><div class="agenda">${segments.map(([time,h,p],i)=>`<details name="moment" ${i?'':'open'}><summary>${label('0'+(i+1))}${time}</summary><h3 aria-level="2">${h}</h3><p>${p}</p></details>`).join('')}${ask}</div><div class="clockImage">${photo(1)}</div></div></div>`)
  many('.agenda details').forEach((d,i)=>d.ontoggle=()=>{if(d.open)get('.clockImage').innerHTML=photo(segments[i][3])})
  break
 }
 case 'ceremony':{
  show(`<div class="vows">${prefix}${title}<p class="scope">A custom script, a one-hour rehearsal, arrival two hours before the ceremony and license signing.</p><div class="book"><div class="binding">${photo(10)}</div><div class="leaf"><article aria-live="polite"></article>${controlsFor('page')}</div></div>${ask}</div>`)
  let right=false
  function turn(){
   get('.leaf article').innerHTML=`<div>${label(right?'II  /  The ceremony':'I  /  Your story')}<h3 aria-level="2">${right?'The vows.':'The words.'}</h3><p>${bundles[2][right?2:1]}</p></div>`
   get('.binding').innerHTML=photo(right?13:10)
   get('.turn small').textContent=right?'02 / 02':'01 / 02'
  }
  many('.turn button').forEach(b=>b.onclick=()=>{right=!right;turn()})
  turn()
  break
 }
 case 'micro':{
  show(`<div class="intimate">${photo(13)}<article>${prefix}${title}<p>One virtual consultation, a choice of five scripts and personal touches.</p><label>Guests <output></output><input type="range" min="0" max="120" value="40"></label><label>Wedding party, including you two <output></output><input type="range" min="2" max="12" value="4"></label><p role="status"></p>${ask}</article></div><div class="microNote">${label('Two hours on site')}<p>${bundles[3][2]}</p>Up to 100 guests and fewer than eight in your wedding party, including the couple.</div>`)
  const inputs=many('input')
  function check(){
   inputs.forEach(el=>{el.previousElementSibling.value=el.value})
   const eligible=inputs[0].value<=100&&inputs[1].value<8
   get('.intimate').classList.toggle('outside',!eligible)
   get('.intimate .letter').hidden=!eligible
   get('[role=status]').innerHTML=eligible?'Your group fits the micro ceremony.':'Above the micro ceremony limit. '+link('ceremony','Explore a custom ceremony ↗','choose')
  }
  inputs.forEach(el=>el.oninput=check)
  check()
  break
 }
 case 'consultation':{
  show(`<div class="consult"><div class="callIntro">${prefix}${title}<p>${bundles[4][1]}</p>${photo(18)}</div><div class="pad">${label('Your 30-minute call')}<h3 aria-level="2">What’s on <i>your mind?</i></h3>${['Setting a budget','Choosing a venue','Finding vendors','Setting priorities'].map(topic=>`<label><input type="checkbox" value="${topic}"><span>${topic}</span></label>`).join('')}<p>${bundles[4][2]}</p>${ask}</div></div>`)
  many('input').forEach(el=>el.onchange=()=>{
   const topics=many('input').flatMap((x,i)=>x.checked?[i]:[])
   get('.letter a').href=url('inquire')+'?service=consultation&topics='+topics.join(',')
  })
  break
 }
 }
}

if(page==='services')composeInterior()
else if(page!=='home')individualPage()
document.body.replaceChildren(layout.content)


const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a')){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false);$('#menu').textContent='☰';$('#menu').setAttribute('aria-label','Open navigation')}})
all('#services details').forEach((d,i)=>{
 d.ontoggle=()=>{if(d.open)$('#services figure').innerHTML=pic(packages[i][4]).replace('<img ','<img loading="lazy" ')}

})
function slider(container,items,render){
 let current=0
 const show=i=>{
 current=(i+items.length)%items.length
 render(items[current])
 $(container+' .controls small').textContent='0'+(current+1)+' / 0'+items.length
 }
 all(container+' .controls button').forEach((button,i)=>button.onclick=()=>show(current+(i?1:-1)))
 return show
}
const modal=$('dialog')
if(modal){
let swipe
modal.addEventListener('touchstart',event=>{swipe=event.touches.length===1?event.touches[0]:null},{passive:true})
modal.addEventListener('touchend',event=>{
 if(!swipe)return
 const end=event.changedTouches[0],dx=end.clientX-swipe.clientX
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(end.clientY-swipe.clientY)*1.5)all('dialog .controls button')[+(dx<0)].click()
 swipe=null
})
const showPhoto=slider('dialog',all('#gallery img'),el=>{const image=el.cloneNode();image.loading='eager';$('dialog div').replaceChildren(image)})
all('#gallery button').forEach((btn,i)=>btn.onclick=()=>{showPhoto(i);modal.showModal();$('dialog>button').focus()})
$('dialog>button').onclick=()=>modal.close()
modal.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))all('dialog .controls button')[+(e.key==='ArrowRight')].click()}
 }
if($('form')){
 $('select').selectedIndex=paths.indexOf(new URLSearchParams(location.search).get('service'))+1
 const topics=new URLSearchParams(location.search).get('topics')
 if(page==='inquire'&&topics&&/^[0-3](,[0-3]){0,3}$/.test(topics)){
  $('textarea').value='I’d like to discuss '+topics.split(',').map(x=>['setting a budget','choosing a venue','finding vendors','setting priorities'][x]).join(', ')+'.'
 }
 const form=$('form'),status=$('form output'),submit=$('form button')
 form.elements.Date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date())
 let receipt=crypto.randomUUID()
 form.onsubmit=async event=>{
  event.preventDefault()
  if(submit.disabled)return
  const body=JSON.stringify(Object.fromEntries(new FormData(form)))
  const lock=disabled=>form.querySelectorAll('input,textarea,select,button').forEach(el=>el.disabled=disabled)
  lock(true)
  status.textContent='Sending…'
  try{
   const response=await fetch('/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':receipt},body,signal:AbortSignal.timeout(16000)})
   if(response.ok){
    const {id,test}=await response.json()
    if(id!==receipt)throw Error('Unconfirmed')
    receipt=crypto.randomUUID()
    form.reset()
    lock(false)
    form.dispatchEvent(new Event('input'))
    status.textContent=test?'Test email sent. Check your inbox for the verification code.':'Thank you. Your inquiry was sent. Confirmation '+id.slice(0,8).toUpperCase()+'. Your date is not yet reserved.'
   }else status.textContent=response.status===422?'Choose today or a future wedding date, or leave the date blank.':response.status===429?'Too many attempts. Try again in one minute or call Vicky.':response.status===400?'Check your names, email and date, then try again.':'Send not confirmed. Try again or use the contact details above.'
  }catch{status.textContent='Delivery unconfirmed. Retry with the same details or call Vicky.'}
  finally{lock(false);status.focus()}
 }
 form.addEventListener('input',()=>{receipt=crypto.randomUUID();status.textContent=''})
}
const menu=$('#menu'),nav=$('nav')
menu.addEventListener('click',()=>{
 const open=nav.classList.contains('open')
 menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')
 menu.textContent=open?'×':'☰'
})
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))nav.querySelector('a').focus()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus()}
})
for(const type of ['click','focusin'])document.addEventListener(type,e=>{
 if(nav.classList.contains('open')&&!e.target.closest('nav,#menu'))menu.click()
})
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('shown')}))
all('section').forEach(el=>reveal.observe(el))

// Keep pointer motion local to the artwork. Never shift a click target.
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 all('.hero,.keepsake').forEach(stage=>{
  stage.addEventListener('pointermove',e=>{
   if(reduce.matches)return
   const box=stage.getBoundingClientRect()
   stage.style.setProperty('--px',((e.clientX-box.left)/box.width-.5).toFixed(3))
   stage.style.setProperty('--py',((e.clientY-box.top)/box.height-.5).toFixed(3))
  })
  stage.addEventListener('pointerleave',()=>{
   stage.style.removeProperty('--px')
   stage.style.removeProperty('--py')
  })
 })
}
