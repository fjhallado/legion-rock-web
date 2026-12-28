export default {
 async fetch(req,env){
  const url=new URL(req.url)
  if(url.pathname==='/api/visitas'){
   const write=req.method==='POST'
   if(write && (req.headers.get('X-Visita')!=='1'||req.headers.get('Sec-Fetch-Site')==='cross-site'))return new Response(null,{status:403})
   if(!write&&req.method!=='GET')return new Response(null,{status:405})
   const sql=write?'INSERT INTO visitas(id,total) VALUES(1,1) ON CONFLICT(id) DO UPDATE SET total=total+1 RETURNING total':'SELECT total FROM visitas WHERE id=1'
   const row=await env.DB.prepare(sql).first()
   return Response.json({total:row?.total??0},{headers:{'Cache-Control':'no-store'}})
  }
  const file=files[url.pathname==='/'?'/index.html':url.pathname]
  if(!file)return new Response('No encontrado',{status:404})
  const bytes=Uint8Array.fromBase64 ? Uint8Array.fromBase64(file[1]) : Uint8Array.from(atob(file[1]),c=>c.charCodeAt(0))
  const headers={'Content-Type':file[0],'Cache-Control':'private, no-cache','Accept-Ranges':'bytes'}
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('Range'))
  let start=0,end=bytes.length-1
  if(range){
   start=Number(range[1]);if(range[2])end=Math.min(end,Number(range[2]))
   if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.length}})
   headers['Content-Range']='bytes '+start+'-'+end+'/'+bytes.length
  }
  headers['Content-Length']=String(end-start+1)
  return new Response(req.method==='HEAD'?null:bytes.subarray(start,end+1),{status:range?206:200,headers})
 }
}
