import {readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs'
const files={}
for(const name of readdirSync('web',{recursive:true})){
 const path=name.replaceAll('\\','/')
 if(!/\.(html|css|js|webp|png|txt|woff2)$/.test(path))continue
 const route='/'+path.replace(/(^|\/)index\.html$/,'')
 const bytes=readFileSync('web/'+path)
 files[route]=[path.split('.').pop(),bytes.toString('base64')]
}
mkdirSync('dist/server',{recursive:true})
writeFileSync('dist/server/index.js','const files='+JSON.stringify(files)+';\n'+readFileSync('notification.mjs','utf8')+'\n'+readFileSync('worker.mjs','utf8'))
