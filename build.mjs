import {readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs'
const origin='https://www.finchandfolioevents.com'
const files={}
const urls=[]
function page(html,route){
 const url=origin+route
 const title=html.match(/<title>(.*?)<\/title>/)[1]
 const description=html.match(/<meta name="description" content="([^"]+)"/)[1]
 urls.push(url)
 return html.replace('</head>',`<link rel="canonical" href="${url}">
 ${route==='/'?'<script type="application/ld+json">'+JSON.stringify({
  '@context':'https://schema.org','@type':'Organization',name:'Finch and Folio Events, LLC',
  url,logo:origin+'/identity.webp',telephone:'+17852600497',areaServed:['Topeka','Shawnee County','Northeast Kansas']
 })+'</script>':''}
 <meta property="og:type" content="website">
 <meta property="og:site_name" content="Finch &amp; Folio Events">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${description}">
 <meta property="og:url" content="${url}">
 <meta property="og:image" content="${origin}/17.webp">
 <meta property="og:image:alt" content="Newlyweds walking together at sunset">
 <meta name="twitter:card" content="summary_large_image">
 </head>`)
}
for(const name of readdirSync('web',{recursive:true})){
 const path=name.replaceAll('\\','/')
 if(!/\.(html|css|js|webp|png|txt|woff2)$/.test(path))continue
 const route='/'+path.replace(/(^|\/)index\.html$/,'')
 let bytes=readFileSync('web/'+path)
 if(path.endsWith('.html')&&!bytes.includes('noindex'))bytes=Buffer.from(page(bytes.toString(),route))
 files[route]=[path.split('.').pop(),bytes.toString('base64')]
}
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.sort().map(url=>'<url><loc>'+url+'</loc></url>').join('\n')}
</urlset>`
files['/sitemap.xml']=['xml',Buffer.from(sitemap).toString('base64')]
mkdirSync('dist/server',{recursive:true})
writeFileSync('dist/server/index.js','const files='+JSON.stringify(files)+';\n'+readFileSync('notification.mjs','utf8')+'\n'+readFileSync('worker.mjs','utf8'))
