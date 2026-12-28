import fs from 'node:fs'
const types={html:'text/html; charset=utf-8',js:'application/javascript',css:'text/css',jpg:'image/jpeg',webp:'image/webp',ttf:'font/ttf',mp4:'video/mp4',mp3:'audio/mpeg',txt:'text/plain'}
const files={}
for(const name of fs.readdirSync('dist')){
 const type=types[name.split('.').pop()]
 if(type)files['/'+name]=[type,fs.readFileSync('dist/'+name,'base64')]
}
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js',fs.readFileSync('worker/index.mjs','utf8')+'\nconst files='+JSON.stringify(files))
