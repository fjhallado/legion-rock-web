process.chdir("dist")
const fs=require('fs'),window={},location={hash:'',href:'https://test/'},scrollTo=()=>{}
let els={},localStorage={},document={getElementById:id=>els[id]??={add(){},append(){}},createElement:()=>({}),querySelectorAll:()=>[]},Option=function(){}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+';'+fs.readFileSync('escuela.js','utf8')+`
for(let j=0;j<30;j++){location.hash='#clase-'+(j+1);route();if(/undefined|NaN/.test($('school').innerHTML))throw Error(j);studio(j)}
for(let j=0;j<28;j++)render(j)
for(let j=0;j<12;j++)for(let f of formulas)if(/NaN|undefined/.test(neck(j,f)))throw Error()
console.log(lessons.length,Object.keys(shapes).length)`)
