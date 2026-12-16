;(() => {
 const design = document.currentScript.dataset.design
 const from = document.referrer && new URL(document.referrer)
 if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash ||
     performance.getEntriesByType('navigation')[0]?.type === 'back_forward' ||
     (from && from.origin === location.origin)) return
 let target
 const host = document.createElement('div')
 const root = host.attachShadow({mode:'open'})
 root.innerHTML = `<style>
 dialog{position:fixed;inset:0;margin:0;padding:0;border:0;max-width:none;max-height:none;width:100%;height:100%;overflow:hidden;isolation:isolate;background:#f1f0ee;overscroll-behavior:none;touch-action:none}
 dialog::backdrop{background:transparent}
 .scene,.scene:before,.scene:after{position:absolute;inset:0;pointer-events:none}
 .scene{background:#f1f0ee;overflow:hidden}
 .scene:before,.scene:after{content:''}
 dialog{outline:none;background:transparent;color:#49571f}
 .d1,.d2,.d4{color:#f1f0ee}
 .d1 .scene{background:linear-gradient(#0f10089c,#0f100880),url(/17.webp) center 68%/cover,#0f1008}
 .d1 .welcome img,.d4 .welcome img{filter:url(#ffInk) brightness(0) invert(.98) drop-shadow(0 1px 3px #0f100866)}
 .d2 .scene{background:#49571f}
 .d2 .scene:after{left:55%;background:linear-gradient(#0f10082e,#0f10084a),url(/v.webp) 50% 32%/cover}
 .d2 .welcome:before{content:'';position:absolute;inset:-2% 6%;background:#f1f0ee;box-shadow:0 18px 48px #0f10084d}
 .d3 .scene:before,.d3 .scene:after{inset:6% auto auto 50%;translate:-50%;width:min(78vw,52vh);height:78%;border:1px solid #82925085;border-radius:50%}
 .d3 .scene:after{rotate:5deg;border-color:#a5621a66}
 .d3 .welcome img{width:min(53vh,75vw)}
 .d4 .scene{background:#0f1008;min-height:690px}
 .d4 .scene:before{left:30%;background:linear-gradient(90deg,#0f1008,transparent 68%),linear-gradient(#0f100879,transparent 50%,#0f100851),url(/0.webp) center/cover}
 @media(max-width:720px){.d4 .scene{min-height:610px}.d4 .scene:before{left:0;background:linear-gradient(90deg,#0f1008ac,#0f100828),linear-gradient(transparent,#0f10085e),url(/0.webp) center/cover}}
 .d4 .scene:before{opacity:.74}
 .d4 .scene:after{background:linear-gradient(105deg,transparent 35%,#f1b37245,transparent 65%);animation:light 1.65s ease both}
 @keyframes light{from{translate:-100%}to{translate:100%}}
 .d5 .scene:before{inset:8% 5% 16%;border-block:1px solid #6b5a3e}
 .d5 .scene:after{inset:8% 50% 16% 0;background:linear-gradient(90deg,transparent 94%,#6b5a3e14)}
 .d5 .welcome{background:#f1f0ee;box-shadow:0 8px 40px #6b5a3e1f}
 .d2 .welcome:before,.d5 .welcome{transition:box-shadow .45s,background-color .45s}
 .d2 .landing:before,.d5 .landing{background-color:transparent;box-shadow:none}
 .d5 .welcome img{width:min(61vh,85vw)}
 img{display:block}
 .welcome{position:absolute;top:46%;left:50%;translate:-50% -50%;opacity:0;will-change:transform}
 .welcome img{width:min(68vh,95vw,670px);filter:url(#ffInk);}
 button{position:absolute;left:50%;bottom:5%;transform:translateX(-50%);border:none;background:none;color:inherit;text-shadow:0 1px 4px #0f100819;padding:15px 22px;font:500 12px/1.5 f0,sans-serif;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap;cursor:pointer}
 button:after{content:'';display:block;height:1px;background:#a5621a;margin:6px auto 0;transform:scaleX(.55);transition:transform .4s}
 button:hover:after{transform:scaleX(1)}
 button:focus-visible{outline:1px solid currentColor}
 </style>
 <dialog autofocus class="d${design}" aria-label="Finch & Folio Events introduction">
 <svg width="0" height="0" aria-hidden="true"><defs><filter id="ffInk" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .286 0 0 0 0 .341 0 0 0 0 .122 -.55 -1.85 -.1 2.46 0"/></filter></defs></svg>
 <div class="scene"></div><div class="welcome"><img src="/identity.webp" alt="Finch & Folio Events"></div>
 <button>Skip intro</button></dialog>`
 document.documentElement.append(host)
 const get = s => root.querySelector(s)
 const intro = get('dialog'), logo = get('.welcome img'), card=get('.welcome')
 intro.showModal()
 intro.focus({preventScroll:true})
 const page = document.documentElement, overflow = page.style.overflow
 const gutter=page.style.scrollbarGutter
 if(innerWidth>page.clientWidth) page.style.scrollbarGutter='stable'
 page.style.overflow='hidden'
 let previous, start, frame, boost=0, speed=0, last, closing=false
 function finish(){
  cancelAnimationFrame(frame)
  if(target) target.style.removeProperty('visibility')
  page.style.scrollbarGutter=gutter
  intro.close()
  host.remove()
  page.style.overflow=overflow
 }
 function reveal(complete=false){
  if(closing)return
  closing=true
  cancelAnimationFrame(frame)
  const timing={duration:440,easing:'cubic-bezier(.5,0,.18,1)',fill:'forwards'}
  target=document.querySelector('header .identity')
  if(!complete || !target || scrollY>0){
   target=null
   intro.animate([{opacity:1},{opacity:0}],{duration:320,fill:'forwards'}).onfinish=finish
   return
  }
  target.style.visibility='hidden'
  const a=logo.getBoundingClientRect(), b=target.getBoundingClientRect()
  const x=b.left+b.width/2-a.left-a.width/2, y=b.top+b.height/2-a.top-a.height/2
  const edges=['','inset(50% 0)','inset(0 0 0 100%)','circle(0% at 50% 46%)','','inset(0 50%)']
  const edge=edges[design]
  get('.scene').animate(edge?[{clipPath:design==='3'?'circle(85% at 50% 46%)':'inset(0)'},{clipPath:edge}]:[{opacity:1},{opacity:0}],timing)
  get('button').animate([{opacity:1},{opacity:0}],{duration:170,fill:'forwards'})
  card.classList.add('landing')
  card.animate([{transform:'none'},{transform:`translate(${x}px,${y}px) scale(${b.height/a.height})`}],timing).onfinish=finish

 }
 get('button').onclick=()=>reveal()
 intro.oncancel=e=>{e.preventDefault();reveal()}
 intro.onpointermove=e=>{
  if(previous)speed=Math.min(.5,speed+Math.min(60,Math.hypot(e.clientX-previous.x,e.clientY-previous.y))/1900)
  previous={x:e.clientX,y:e.clientY}
 }
 function grow(now){
  start ??= now
  const elapsed=now-(last??now)
  last=now
  boost+=Math.min(elapsed/1350,speed-boost)
  const t=Math.min(1,(now-start)/[0,1650,1050,1700,1650,1450][design]+boost)
  const u=Math.min(1,t/.74), r=(1-u)**2
  const spin=[
   '',
   `perspective(1300px) rotateY(${-360*r}deg)`,
   `translate(${-35*r}vw,${18*r}vh) rotate(${-105*r+4*Math.sin(u*Math.PI)}deg)`,
   `rotate(${150*r}deg)`,
   `perspective(1400px) rotateZ(${-20*r}deg) rotateX(${360*r}deg)`,
   `perspective(1600px) translateX(${36*r}vw) rotateY(${-175*r}deg)`
  ][design]
  const reverse = (design==='1'||design==='4') && r>.25 && r<.75
  logo.style.transform = reverse ? (design==='4'?'scaleY(-1)':'scaleX(-1)') : design==='5' && r>90/175?'scaleX(-1)':'none'
  card.style.opacity=Math.min(1,t*10)
  card.style.transform=spin+' scale('+(1-.77*r)+')'
  if(t<1)frame=requestAnimationFrame(grow)
  else ready.then(()=>reveal(true))
 }
 const ready=new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}))
 logo.decode().then(()=>{if(!closing)frame=requestAnimationFrame(grow)},finish)
})()
