import {writeFileSync} from 'node:fs'
import config from './wrangler.json' with {type:'json'}

const id=process.env.D1_DATABASE_ID?.trim()
if(!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id||'')){
  throw new Error('Set D1_DATABASE_ID to the finch-inquiries database UUID in Workers Builds settings.')
}
config.d1_databases[0].database_id=id
writeFileSync('wrangler.production.json',JSON.stringify(config))
