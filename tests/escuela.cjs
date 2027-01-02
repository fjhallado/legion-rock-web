process.chdir("dist")
const fs=require('fs'),window={},location={hash:'',href:'https://test/'},scrollTo=()=>{}
let els={},localStorage={},document={getElementById:id=>els[id]??={add(){},append(){},querySelectorAll:()=>[]},createElement:()=>({}),querySelectorAll:()=>[]},Option=function(){}
eval(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]+';'+fs.readFileSync('escuela.js','utf8')+`
for(let n=0;n<rootChoices.length;n++)for(const minor of [true,false]){
 const list=makeLadder(n,minor)
 if(list[0].name!==list[7].name||list[7].midi-list[0].midi!==12)throw Error('Octava')
 for(const {midi,name} of list){
 const pc={Do:0,Re:2,Mi:4,Fa:5,Sol:7,La:9,Si:11}[name.replace(/[♯♭]/g,'')]+(name.includes('♯')?1:name.includes('♭')?-1:0)
 if(midi%12!==(pc+12)%12)throw Error(name)
 }
}
for(let n=0;n<5;n++)if(/NaN|undefined/.test(foundationPage(n)))throw Error(n)
for(let j=0;j<60;j++){location.hash='#clase-'+(j+1);route();if(/undefined|NaN/.test($('school').innerHTML))throw Error(j);if(/youtube/i.test($('school').innerHTML))throw Error(j)}
workshops.forEach((w,i)=>{
 if(w.length!==9||showLesson(i).split('data-demo=').length!==3)throw Error('Taller '+i)
 for(const score of [w[4],w[6]])for(const x of score.split(' ')){
 if(!['-','~'].includes(x)&&!studyNotes(x).length)throw Error(x)
 for(const [r,n] of studyNotes(x))if(!Number.isInteger(n)||r<0||r>5||n>22)throw Error(x)
 }
})
if(workshops.length!==60)throw Error('Faltan talleres')
if(showLesson(0).split("data-string=").length!==7||showLesson(0).split("<img ").length!==4||!showLesson(1).includes("Ahora toca tú"))throw Error("Clase inicial")
for(let i=30;i<60;i++){
 if(!showLesson(i).includes('id=mapArea')||!fs.existsSync(studyPhotos[i]+'.jpg'))throw Error('Mapa '+i)
 for(let j=0;j<(i===35?5:2);j++)if(/undefined|NaN/.test(atlas(i,j)))throw Error('Mapa inválido '+i)
}
for(const box of boxFrets)box.forEach((pair,k)=>pair.forEach(n=>{if(![0,3,5,7,10].includes((openMidi[k]+n-33)%12))throw Error('Pentatónica '+k+' '+n)}))
for(let j=0;j<28;j++)render(j)
for(let r=0;r<12;r++){
 for(let k=0;k<8;k++){
  lab('acordes',r,k)
  for(let b=0;b<2;b++){
   const p=shapeAt(r,k,b)
   const got=p.frets.flatMap((f,j)=>f===null?[]:[(openMidi[j]+f-45-r+24)%12])
   if(got.some(t=>!tones[k].includes(t))||tones[k].some(t=>!got.includes(t)))throw Error([r,k,b,got])
  }
 }
 for(let q=0;q<13;q++)lab('escalas',r,q)
 for(let q=0;q<2;q++)lab('armonia',r,q)
}
for(let j=0;j<12;j++)for(let f of formulas)if(/NaN|undefined/.test(neck(j,f)))throw Error()
console.log(lessons.length,Object.keys(shapes).length)`)
