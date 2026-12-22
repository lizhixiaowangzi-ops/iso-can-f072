import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import raw from './model.json' with {type:'json'}
function m(c){return new T.MeshStandardMaterial({color:c,side:T.DoubleSide})}
let body=m('#104d4e'),base=m('#182b32'),dark=m('#101b20'),glass=m('#a3e7df'),rubber=m('#263639'),grey=m('#778484'),accent=m('#f89037'),clr=['#86eeae','#6ccad9','#ffa338'].map(m)
function group(p){let g=new T.Group;p.add(g);return g}
let scene=new T.Scene,root=group(scene);root.rotation.x=-Math.PI/2
let frame=group(root);frame.position.set(-29.5,-14.5,-2.5)
let board=group(frame),lid=group(frame),tray=group(frame)
function mesh(p,g,mat,x=0,y=0,z=0){let q=new T.Mesh(g,mat);q.position.set(x,y,z);p.add(q);return q}
function box(p,mt,x,y,z,w,d,h,r=.12){return mesh(p,r?new RoundedBoxGeometry(w,d,h,3,r):new T.BoxGeometry(w,d,h),mt,x,y,z)}
function cyl(p,mt,x,y,z,r,h){let q=mesh(p,new T.CylinderGeometry(r,r,h,32),mt,x,y,z);q.rotation.x=Math.PI/2;return q}
for(let [id,c,code]of raw){let a=Uint8Array.from(atob(code),s=>s.charCodeAt(0)),v=Float32Array.from(new Int16Array(a.buffer),n=>n/500),g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(v,3));g.computeVertexNormals();let col=({37:'#0b4269',36:'#d8ebea',6:'#1e2427',7:'#838681',18:'#25292c',21:'#fc791e',19:'#d0a54a',14:'#b4bec1',29:'#244fb1'})[id]||c;mesh(board,g,m(col))}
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

export {lid,tray,buttons,optical,body,glass,rubber};
