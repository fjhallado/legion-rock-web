import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
const query=`query{
 repository(owner:"fjhallado",name:"legion-rock-web"){
  issues(first:60,orderBy:{field:UPDATED_AT,direction:DESC},labels:["muro-publicado"],states:OPEN){
   nodes{
    number title body lastEditedAt createdAt author{login}
    timelineItems(last:20,itemTypes:[LABELED_EVENT]){
     nodes{... on LabeledEvent{createdAt actor{login} label{name}}}
    }
   }
  }
 }
}`
export function wall(rows){
 return rows.flatMap(row=>{
  const approval=row.timelineItems.nodes.filter(e=>e.label?.name==='muro-publicado').at(-1)
  if(approval?.actor?.login!=='fjhallado'||!row.title.startsWith('[Muro] ')||!row.body.trim()||!row.author)return []
  if(row.lastEditedAt && row.lastEditedAt>=approval.createdAt)return []
  return [{number:row.number,title:row.title.slice(7,107),body:row.body.slice(0,1200),by:row.author.login,date:row.createdAt}]
 })
}
if(process.argv[1]?.endsWith("/scripts/muro.mjs") && process.argv[2]){
 const response=JSON.parse(execFileSync('gh',['api','graphql','-f','query='+query],{maxBuffer:16e6}))
 writeFileSync(process.argv[2],JSON.stringify(wall(response.data.repository.issues.nodes)))
}
