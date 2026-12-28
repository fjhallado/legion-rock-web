import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import worker from '../dist/server/index.js'
const db=new DatabaseSync(':memory:')
db.exec(fs.readFileSync('drizzle/0000_visitas.sql','utf8'))
const env={DB:{prepare:q=>({first:()=>db.prepare(q).get()})}}
const call=(path,method='GET',headers={})=>worker.fetch(new Request('https://test.local/'+path,{method,headers}),env)
for(const [method,total] of [['GET',0],['POST',1],['GET',1],['POST',2]]){
 const res=await call('api/visitas',method,{'X-Visita':'1'})
 assert.equal((await res.json()).total,total)
}
assert.equal((await call('api/visitas','POST')).status,403)
assert.match(await (await call('')).text(),/UChasio4NDqxAZmie3Itm-oA/)
assert.equal((await call('calentamiento.mp4','GET',{Range:'bytes=0-9'})).status,206)
