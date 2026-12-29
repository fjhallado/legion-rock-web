from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
import zipfile,json
srv=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory='dist'))
Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page()
 p.goto(f'http://127.0.0.1:{srv.server_port}/')
 p.add_style_tag(content="""@page{size:A4;margin:0}body{padding:0!important;margin:0!important;background:white!important;color:#221f1c!important;font:15px/1.43 Arial!important}
 .leaf{height:296mm;padding:16mm 17mm 17mm;break-after:page;position:relative}
 .leaf:last-child{break-after:auto}.leaf>div{transform-origin:top left;position:absolute;top:15mm;left:17mm;width:176mm}.leaf p,.leaf li,.leaf figcaption,.leaf label,.leaf .pairs div{color:#262626!important}.coverbook p{color:white!important}.leaf .first img{max-height:115px}.leaf .first{font-size:16px}.leaf .first figure:first-of-type img{display:none}.leaf .first h3{margin:10px 0}.leaf .first li{margin:3px 0}.leaf .pairs div{padding:1px 0}.leaf .maps .wood svg{max-height:155px}.leaf .maps h3{margin-top:5px}.leaf .wood{overflow:hidden}.leaf .first details{display:none}
 .leaf>address{position:absolute;bottom:8mm;left:17mm;right:17mm;border-top:1px solid #ccc;padding-top:5px;font:12px Arial;display:flex;justify-content:space-between}
 .leaf h1,.leaf h2{color:#171717;font:36px/1.2 Anton;margin:12px 0}
 .leaf h3{margin:18px 0 6px;font-size:19px;color:#8e4007}.leaf p{margin:9px 0}.leaf small,.leaf a,.leaf strong,.leaf b{color:#92400c}
 .leaf img{width:100%;height:220px;object-fit:cover;border-radius:6px}.leaf.coverbook{background:#121313;color:white}
 .leaf.coverbook h1{font-size:76px;color:#ffb250;margin:38px 0}.leaf.coverbook img{height:400px}.leaf.coverbook address{display:none}
 .leaf article,.leaf details{border:none;background:none;padding:0;color:#222}
 .leaf svg{max-height:210px;width:100%;display:block}.leaf .wood{background:#242222}
 .leaf .maps .filters,.leaf .maps p,.leaf button:not(.score button),.leaf .try input,.leaf .first article:has(button),.leaf .practice label:not(.try){display:none}
 .leaf .score{display:flex;overflow:visible;background:#202021;color:white;margin:3px 0;padding:6px}
 .leaf .score button{color:white;display:block;min-width:0}.leaf .score span,.leaf .score em{line-height:20px}
 .leaf .practice{margin:0}.leaf .practice>p,.leaf .practice>h2,.leaf .practice>small,.leaf .practice img,.leaf .practice article p,.leaf .practice article small{display:none}
 .leaf .try{border-color:#ccc;padding:9px 0}.leaf .hands{display:flex;gap:12px}.leaf figure{margin:0}.leaf .first img{height:180px}.leaf .first figcaption{font-size:13px}
 .leaf .indexline{display:flex;justify-content:space-between;border-bottom:1px solid #ddd;padding:5px 0;color:#222}.leaf .chords{background:#252525;border-radius:8px;display:flex}
 .leaf .chords svg{max-width:145px}.leaf .pairs div{color:#222}.leaf .pairs strong{color:#92400c}
 .leaf .maps{margin-top:8px}.leaf .wood svg{min-width:0!important}.leaf .wood{overflow:hidden}
 .leaf pre{background:#222;color:white}.leaf ol{padding-left:20px}
 """)
 p.evaluate(r"""kit=>{
 const url='https://fjhallado.github.io/legion-rock-web/#',pages=[]
 const page=(heading,body,href='cursos')=>pages.push('<div class="leaf '+(!pages.length?'coverbook':'')+'" id="p'+(pages.length+1)+'"><div><small>'+heading+'</small>'+body+'</div><address><a href="'+url+href+'">Legión Rock · Abrir en la web ↗</a><span>'+ (pages.length+1)+'</span></address></div>')
 page('','<p>LEGIÓN ROCK　 /　 GUITARRA ELÉCTRICA</p><h1>Aprende a tocar<br>rock y blues</h1><img src="portada.jpg"><h2 style="color:white">El libro de práctica</h2><p>12 cursos　 ·　 60 clases　 ·　 28 días de práctica</p>')
 for(let g=0;g<3;g++)page('LEGIÓN ROCK　 /　 ÍNDICE','<h2>Tu recorrido · '+(g+1)+'/3</h2>'+courses.slice(4*g,4*g+4).map((c,k)=>{let a=(g*4+k)*5;return '<h3>'+c+'</h3>'+lessons.slice(a,a+5).map(([t],j)=>'<a class="indexline" href="#p'+(5+2*(a+j))+'">'+num(a+j)+'　'+t+'<span>'+(5+2*(a+j))+'</span></a>').join('')}).join('')+'<p><a href="#p125">Primera semana · 125</a>　 <a href="#p126">Plan de 28 días · 126</a></p>')
 lessons.forEach(([t,intro,x,q,a,s],i)=>{
 const w=workshops[i],label=courses[group(i)]+'　 /　 CLASE '+num(i),href='clase-'+(i+1)
 let fig=i===0?firstLesson():s==='atlas'?gearPicture(i)+Array.from({length:i===35?5:2},(_,j)=>atlas(i,j)).join(''):visual(s)
 page(label,'<h2>'+t+'</h2>'+(i?'<p>'+intro+'</p>':'')+fig+(i?'<h3>'+w[0]+'</h3><p>'+w[1]+'</p><p>'+w[2]+'</p>':''),href)
 page(label+'　 /　 PRÁCTICA','<h2>'+t+'</h2>'+(i?'':'<p>'+w[1]+'</p><p>'+w[2]+'</p>')+'<p>'+x+'</p><p>Lee de izquierda a derecha. La cuerda fina está arriba. Las cifras de una columna suenan juntas. El 0 indica cuerda al aire, una columna vacía indica silencio y ~ prolonga el sonido.</p>'+study(i)+'<h3>'+q+'</h3><p>'+a+'</p><a href="'+url+href+'">Escucha los dos ejemplos y ajusta la velocidad ↗</a>',href)
 })
 page('LEGIÓN ROCK　 /　 INICIACIÓN','<h2>Tu primera semana</h2>'+kit.slice(kit.indexOf('DÍA 1')).split('DÍA ').slice(1).map(l=>'<h3>'+l.split('\n')[0]+'</h3><p>'+l.split('\n').slice(1).join(' ')+'</p>').join(''),'semana')
 for(let i=0;i<28;i++){
 render(i);page('PLAN DE 28 DÍAS　 /　 '+$('sub').textContent,'<h2>'+$('focusTitle').textContent+'</h2><p>'+$('goal').textContent+'</p>'+Array.from($('list').querySelectorAll('details')).map(el=>'<h3>'+el.querySelector('b').textContent+' · '+el.querySelector('em').textContent+'</h3><p>'+el.querySelector('p').textContent+'</p>').join('')+'<h3>Registro de práctica</h3><p>Tempo ______　Vueltas limpias ______　Fecha __________</p><p>Para mañana _____________________________________________</p>','plan')
 }
 document.body.innerHTML=pages.join('');document.title='Legión Rock · Aprende a tocar rock y blues'
 document.querySelectorAll('.leaf a[href^="#"]:not([href^="#p1"]):not([href^="#p2"]):not([href^="#p3"]):not([href^="#p4"]):not([href^="#p5"]):not([href^="#p6"]):not([href^="#p7"]):not([href^="#p8"]):not([href^="#p9"])').forEach(e=>e.href=url+e.hash.slice(1))
 document.querySelectorAll('.first article:has(button)').forEach(e=>e.outerHTML='<p><b>6ª Mi · 5ª La · 4ª Re · 3ª Sol · 2ª Si · 1ª Mi</b></p>')
 document.querySelectorAll('img').forEach(e=>e.loading='eager')
 }""",zipfile.ZipFile('downloads/primera-semana.zip').read('Kit/Empieza-aqui.txt').decode())
 p.emulate_media(media='print')
 p.evaluate('Promise.all([document.fonts.ready,...Array.from(document.images,e=>e.decode())])')
 print(p.evaluate("""()=>Array.from(document.querySelectorAll('.leaf>div')).map((el,i)=>{let z=1;while(el.offsetHeight*z>966&&z>.45){z-=.025;el.style.width=(176/z)+'mm';el.style.zoom=z;el.style.top=(15/z)+'mm';el.style.left=(17/z)+'mm'}return [i+1,z]}).filter(x=>x[1]<.79)"""))
 p.pdf(path='downloads/Legion-Rock.pdf',print_background=True,prefer_css_page_size=True)
