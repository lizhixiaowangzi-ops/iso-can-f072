import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import raw from './model.json'
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),el=$('#scene')
$('#fallback').textContent='请用支持 WebGL 2 的浏览器打开，并开启硬件加速。'
let renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
el.append(renderer.domElement)
let scene=new T.Scene(),cam=new T.OrthographicCamera(-50,50,35,-35,.1,800),control=new OrbitControls(cam,renderer.domElement)
control.enablePan=false;control.minZoom=.55;control.maxZoom=3.6;control.enableDamping=true;control.dampingFactor=.14
scene.environment=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture
scene.environmentIntensity=.43
let sun=new T.DirectionalLight(0xfff9eb,1.36);sun.position.set(-35,75,45);scene.add(sun,new T.HemisphereLight(0xffffff,0xd1e4e8,.64))
let rim=new T.DirectionalLight(0xeeffff,.76);rim.position.set(20,35,-50);scene.add(rim)
function group(p){let g=new T.Group;p.add(g);return g}
let root=group(scene);root.rotation.x=-Math.PI/2
let frame=group(root);frame.position.set(-29.5,-14.5,-2.5)
const board=group(frame),lid=group(frame),tray=group(frame)
function mat(color,roughness=.57,metalness=.05){return new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide})}
let body=mat(0x165655,.48,.19),base=mat(0x1b252b),dark=mat(0x101b20),accent=mat(0xf89037,.4,.25),glass=mat(0xa3e7df,.22,.24),rubber=mat(0x263639),grey=mat(0x778484)
function mesh(p,g,m,x=0,y=0,z=0){let q=new T.Mesh(g,m);q.position.set(x,y,z);p.add(q);return q}
function box(p,m,x,y,z,w,d,h,r=.12){return mesh(p,r?new RoundedBoxGeometry(w,d,h,3,r):new T.BoxGeometry(w,d,h),m,x,y,z)}
function cyl(p,m,x,y,z,r,h){let q=mesh(p,new T.CylinderGeometry(r,r,h,40),m,x,y,z);q.rotation.x=Math.PI/2;return q}
for(let [id,color,code]of raw){
 let arr=Uint8Array.from(atob(code),s=>s.charCodeAt(0)),xyz=Float32Array.from(new Int16Array(arr.buffer),n=>n/500)
 let g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(xyz,3));g.computeVertexNormals()
 let c=({37:'#0b4269',36:'#d8ebea',6:'#1e2427',7:'#838681',18:'#25292c',21:'#fc791e',19:'#d0a54a',14:'#b4bec1',29:'#244fb1'})[id]||color
 mesh(board,g,mat(c,.52,[14,16,19,20].includes(id)?.55:.09))
}
function rect(x,y,w,h,r){let s=new T.Shape();s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function extr(p,m,s,z,h,b=0){return mesh(p,new T.ExtrudeGeometry(s,{depth:h-2*b,bevelEnabled:!!b,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:12}),m,0,0,z+b)}
function ring(p,m,z,h){let s=rect(-2,-2,63,33,3);s.holes.push(rect(-.45,-.45,59.9,29.9,1.45));extr(p,m,s,z,h)}
extr(tray,base,rect(-1.54,-1.54,62.08,32.08,2.54),-6,1.5,.46)
ring(tray,base,-4.96,2.74);ring(tray,dark,-2.22,.32)
for(let x of [2,21,35,57])for(let y of [.45,28.55])box(tray,base,x,y,-3.1,2.5,1.65,2.8,.14)
for(let x of [18,46])for(let y of [-.37,29.37]){
 box(tray,base,x,y,-2,4,.58,4.9,.08)
 box(tray,base,x,y+(y<0?-.25:.25),.4,4,.88,.65,.12)}
for(let x of [3,56])for(let y of [3,26])cyl(tray,dark,x,y,-5.92,2,.16)
function wall(x,y,w,d,z=-1.9,h=10.95){box(lid,body,x,y,z+h/2,w,d,h,.12)}
// Side walls, rounded returns, clearance for plugs and terminal.
for(let y of [-1.225,30.225]){
 let a=rect(1,y-.775,57,1.55,.05)
 for(let x of [18,46])a.holes.push(rect(x-2.15,y-.5,4.3,1,.12))
 extr(lid,body,a,-1.9,2.9);wall(29.5,y,57,1.55,1,8.05)
}
for(let [x,y,start] of [[1,1,Math.PI],[58,1,-Math.PI/2],[58,28,0],[1,28,Math.PI/2]]){
 let s=new T.Shape();s.absarc(x,y,3,start,start+Math.PI/2,false);s.absarc(x,y,1.45,start+Math.PI/2,start,true);s.closePath();extr(lid,body,s,-1.9,10.95)
}
wall(-1.225,4.25,1.55,6.5);wall(-1.225,24.75,1.55,6.5);wall(-1.225,14.5,1.55,14,5.3,3.75)
wall(60.225,6.02,1.55,10.04);wall(60.225,26.2,1.55,3.6);wall(60.225,17.72,1.55,13.4,-1.9,1.68)
let top=rect(-1.54,-1.54,62.08,32.08,2.54)
// Replace the right edge with a full-depth U-shaped opening.
top=new T.Shape();top.moveTo(1,-1.54);top.lineTo(58,-1.54);top.absarc(58,1,2.54,-Math.PI/2,0,false);top.lineTo(60.54,10.55);top.lineTo(41.9,10.55);top.quadraticCurveTo(41,10.55,41,11.45);top.lineTo(41,24.05);top.quadraticCurveTo(41,24.95,41.9,24.95);top.lineTo(60.54,24.95);top.lineTo(60.54,28);top.absarc(58,28,2.54,0,Math.PI/2);top.lineTo(1,30.54);top.absarc(1,28,2.54,Math.PI/2,Math.PI);top.lineTo(-1.54,1);top.absarc(1,1,2.54,Math.PI,1.5*Math.PI)
function hole(x,y,r){let s=new T.Path();s.absarc(x,y,r,0,2*Math.PI);top.holes.push(s)}
top.holes.push(rect(51.75,.55,6.5,9.2,1.35))
const optical=group(lid),buttons=[]
function sleeve(x,y,outer,inner,z,h){let p=new T.Shape();p.absarc(x,y,outer,0,Math.PI*2);let hole=new T.Path();hole.absarc(x,y,inner,0,Math.PI*2,true);p.holes.push(hole);return extr(lid,body,p,z,h)}
for(let x of [3,6.2,9.4]){
 hole(x,25,1.15);sleeve(x,25,1.5,1.15,1.05,7.55)
 cyl(optical,glass,x,25,5.7,1,8.5)
}
function cap(x,y){let p=new T.Shape();p.moveTo(.0,2.15);p.lineTo(1.1,2.15);p.lineTo(1.1,7);p.lineTo(2.15,7);p.lineTo(2.15,7.45);p.lineTo(1.6,8);p.lineTo(1.55,8);p.lineTo(1.55,10.25);p.lineTo(0,10.25);p.closePath();let pts=p.getPoints();let q=mesh(lid,new T.LatheGeometry(pts,48),rubber,x,y,0);q.rotation.x=Math.PI/2;buttons.push(q)}
for(let x of [16.5,23.5]){
 hole(x,26,1.85);sleeve(x,26,2.55,1.85,8.05,.55);cap(x,26)
}
extr(lid,body,top,8.35,1.65,0)
for(let [x,y] of [[1,6],[1,23],[20,28.55],[33,.45],[58,26]])box(lid,body,x,y,4.27,1.2,.75,8.52)
// Flat top surface for face-down printing.
for(let y of [-2.01,31.01])for(let i=0;i<5;i++)box(lid,body,29.1+i*2.15,y,4,.95,.4,6,.18)
let well=rect(51.16,.04,7.68,10.23,1.35)
well.holes.push(rect(52.27,1.22,5.46,7.9,.94))
extr(lid,body,well,5.82,2.62,.12)
let ledge=rect(51.97,.84,6.06,8.8,1.25);ledge.holes.push(rect(53.39,2.77,3.22,5.86,.66))
extr(lid,body,ledge,5.76,.46,.10)
box(lid,body,60.13,17.73,.06,1.65,13.32,.62,.12)
let decal=document.createElement('canvas');decal.width=2520;decal.height=1320;let ctx=decal.getContext('2d'),tex=new T.CanvasTexture(decal);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
let paint=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false})
let print=mesh(lid,new T.PlaneGeometry(63,33),paint,29.5,14.5,10.016);print.renderOrder=5
function lettering(light){
ctx.clearRect(0,0,2520,1320)
let ink=light?'#1c343c':'#ecf5ef',muted=light?'#355459':'#bbd3d0',orange=light?'#b94612':'#ff9c48'
function label(str,x,y,size,col=ink,align='center',rot=0,weight=650,font='Arial'){
ctx.save();ctx.translate((x+2)*40,(31-y)*40);ctx.rotate(rot);ctx.fillStyle=col;ctx.textAlign=align;ctx.textBaseline='middle';ctx.font=weight+' '+size*40+'px '+font;ctx.fillText(str,0,0);ctx.restore()}
for(let [x,t] of [[3,'PWR'],[6.2,'RX'],[9.4,'TX'],[16.5,'RST'],[23.5,'BOOT']])label(t,x,22.34,1.08)
label('ISO',2.5,14.2,5.15,ink,'left',0,800);label('CAN',13.3,14.2,5.15,ink,'left',0,800)
ctx.fillStyle=orange;ctx.fillRect(13.9*40,14.75*40,18,154)
label('USB  2.0     /     CAN  2.0     /     1 Mbps',2.7,9.9,1.24,muted,'left')
label('F072    —    01',2.7,2.6,1.4,ink,'left',0,700,'Consolas')
label('120 Ω',47.9,5.6,1.65);label('ON',49,2.45,1.18,orange)
for(let [y,t]of [[21.15,'GND'],[17.65,'L'],[14.15,'H']]){label(t,38.55,y,1.4);ctx.fillStyle=orange;ctx.fillRect(42*40,(31-y)*40-5,30,10)}
ctx.fillStyle=muted;for(let i=0;i<20;i++)ctx.fillRect(36.8*40,(8.9+i)*40,6,19)
ctx.fillStyle=orange;ctx.fillRect(43*40,28*40,130,19)
tex.needsUpdate=true
}
function shadowMap(){let c=document.createElement('canvas');c.width=1024;c.height=640;let t=c.getContext('2d');t.filter='blur(43px)';t.fillStyle='#142b2c';t.beginPath();t.roundRect(145,130,734,380,62);t.fill();return new T.CanvasTexture(c)}
let shadow=mesh(frame,new T.PlaneGeometry(84,52),new T.MeshBasicMaterial({map:shadowMap(),transparent:true,opacity:.28,depthWrite:false}),30,13,-6.35)
let colors=[['深海青','#104d4e','#182b32'],['石墨黑','#30383f','#191f25'],['云雾白','#cccac0','#666f72'],['工业橙','#ed7325','#303337']]
colors.forEach(([name,c,b],i)=>{let btn=document.createElement('button');btn.style.setProperty('--c',c);btn.title=name;btn.setAttribute('aria-label',name);$('.swatches').append(btn);btn.onclick=()=>{$$('.swatches button').forEach(q=>q.setAttribute('aria-pressed',q===btn));body.color.set(c);base.color.set(b);$('#colorname').textContent=name;lettering(i>=2);dirty=true}})
let fraction=0,goal=0,mode=0,dirty=true,view=0,dir=null
const tips=['LED 改用 Ø2 mm 透明棒，裁长约 8.5 mm。遮光筒与上盖一体打印，按键从内侧装入，肩部防止脱出。','半透明上盖显示元件位置。底壳支撑板边，SWD 排针位于盖内，拆盖后可接调试器。','上盖外表面朝下打印，底壳平放。两枚按键顶面朝下单独打印，三根透明棒裁切后插入。导光棒用少量胶固定。']
function activate(sel,i){$$(sel+' button').forEach((q,j)=>q.classList.toggle('active',i===j))}
function setMode(i,a=i==2?1:0){
mode=i;goal=a;$('#spread').value=Math.round(a*100);$('#pct').textContent=Math.round(a*100)+'%';activate('.modes',i)
$('#caption').textContent=['接口与操作','内部净空','装配结构'][i];$('#desc').textContent=tips[i]
for(let m of [body,base,dark,rubber,grey,glass]){m.transparent=i==1;m.opacity=i==1?.22:1;m.depthWrite=i!=1;m.needsUpdate=true}
print.visible=i!=1;dirty=true
}
let directions=[[-.47,.82,1],[0,1,.0001],[-1,0,0],[1,0,0],[0,-1,.0001]]
function setView(i){view=i;dir=new T.Vector3(...directions[i]).normalize().multiplyScalar(140);activate('nav',i);cam.zoom=1;dirty=true}
control.addEventListener('start',()=>{dir=null;activate('nav',-1)})
control.addEventListener('change',()=>dirty=true)
$$('.modes button').forEach((q,i)=>q.onclick=()=>{setMode(i);if(i==2)setView(0)})
$$('nav button').forEach((q,i)=>q.onclick=()=>setView(i))
$$('.tools button').forEach((q,i)=>q.onclick=()=>{if(i==2)setView(0);else cam.zoom=T.MathUtils.clamp(cam.zoom*(i?1.18:1/1.18),.55,3.6);dirty=true})
$('#spread').oninput=e=>{let n=e.target.value/100;if(n&&view!==0)setView(0);setMode(n?2:0,n)}
function resize(){renderer.setSize(el.clientWidth,el.clientHeight);dirty=true}
new ResizeObserver(resize).observe(el);resize()
cam.position.set(...directions[0]).normalize().multiplyScalar(140);setMode(0);setView(0);$('.swatches button').click()
let last=performance.now();function tick(){let t=performance.now(),dt=Math.min(.28,(t-last)/1000);last=t
 requestAnimationFrame(tick)
 if(dir){cam.position.lerp(dir,1-Math.exp(-dt*8));if(cam.position.distanceTo(dir)<.01){cam.position.copy(dir);dir=null}dirty=true}
 if(Math.abs(goal-fraction)>.0005){fraction+=(goal-fraction)*(1-Math.exp(-dt*7));dirty=true}else fraction=goal
 control.update()
 if(!dirty)return
 lid.position.z=fraction*22;optical.position.z=fraction*6;for(let q of buttons)q.position.z=-fraction*5;tray.position.z=-fraction*19;lid.position.y=fraction*9;tray.position.y=-fraction*6;shadow.position.y=13+tray.position.y;shadow.position.z=-6.42+tray.position.z;shadow.material.opacity=.31*Math.max(0,Math.min(1,cam.position.y/32))*(1-fraction*.62)
 let ratio=el.clientWidth/el.clientHeight,side=view==2||view==3,flat=view==1||view==4
 let a=Math.abs(cam.position.x)/140,b=Math.abs(cam.position.y)/140,sv=Math.max(0,(a-.78)/.22),fv=Math.max(0,(b-.92)/.08);let h=Math.max((86-40*sv-10*fv)/ratio,64-26*sv-12*fv+(53-45*fv+12*sv)*fraction);if(el.clientHeight<560)h*=1.11
 cam.top=h/2;cam.bottom=-h/2;cam.left=-h*ratio/2;cam.right=-cam.left;cam.updateProjectionMatrix()
 renderer.render(scene,cam);dirty=false
}
$('#fallback').remove();tick()
