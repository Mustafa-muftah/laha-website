// Gold 3D logo behind the doctor: turns with the pointer, scroll, and drag.
import {Scene,PerspectiveCamera,WebGLRenderer,Shape,Path,ExtrudeGeometry,MeshStandardMaterial,Mesh,Group,DirectionalLight,PMREMGenerator,SphereGeometry,InstancedMesh,Object3D,NeutralToneMapping} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import logo from './logo.json';
const box=document.getElementById('stage'),still=matchMedia('(prefers-reduced-motion:reduce)');
let r;try{r=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})}catch{}
if(r){
r.toneMapping=NeutralToneMapping;r.toneMappingExposure=1.12;
const s=new Scene(),cam=new PerspectiveCamera(32,1,10,3000);cam.position.z=900;
const pm=new PMREMGenerator(r);s.environment=pm.fromScene(new RoomEnvironment(),.03).texture;s.environmentIntensity=.7;
const L=new DirectionalLight('#fff3d0',2.4);L.position.set(-300,400,600);s.add(L);
const gold=new MeshStandardMaterial({color:'#fed86f',metalness:.72,roughness:.26,emissive:'#fed86f',emissiveIntensity:.1});
const path=(C,p)=>{const o=new C();p.forEach(([x,y],i)=>i?o.lineTo(x,y):o.moveTo(x,y));return o};
const g=new Group();
for(const [out,...holes] of logo){const h=path(Shape,out);h.holes=holes.map(p=>path(Path,p));g.add(new Mesh(new ExtrudeGeometry(h,{depth:20,bevelThickness:2.2,bevelSize:1.1,bevelSegments:3,curveSegments:1}).translate(0,0,-10),gold))}
s.add(g);
// drops at different depths
const N=16,drops=new InstancedMesh(new SphereGeometry(1,24,16),gold,N),o=new Object3D(),D=[...Array(N)].map((_,i)=>{const a=i*2.4;return{x:Math.cos(a)*(170+i*9),y:Math.sin(a)*(150+i*7),z:-160+(i*97%380),r:3+(i*5%9),p:i}});
s.add(drops);
let w=0,h=0,tx=0,ty=0,rx=0,ry=0,spin=0,v=0,drag=null,on=true,raf=0;
const size=()=>{w=box.clientWidth;h=box.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();kick()};
const draw=t=>{
 const m=still.matches;if(!drag){spin+=v;v*=.94;spin-=(spin-Math.round(spin/6.2832)*6.2832)*.02}
 rx+=(ty-rx)*.07;ry+=(tx-ry)*.07;const sc=m?0:Math.min(scrollY/innerHeight,1.2);
 g.rotation.set(rx*.28,ry*.5+spin+sc*1.1+(m?0:Math.sin(t/2600)*.22)-.2,0);g.position.y=m?0:Math.sin(t/1900)*6;
 D.forEach((d,i)=>{o.position.set(d.x+ry*d.z*.12,d.y+(m?0:Math.sin(t/1500+d.p)*9)-rx*d.z*.12+sc*d.z*.4,d.z);o.scale.setScalar(d.r);o.updateMatrix();drops.setMatrixAt(i,o.matrix)});drops.instanceMatrix.needsUpdate=true;
 r.render(s,cam)};
const loop=t=>{raf=0;draw(t);if(on&&!document.hidden&&(!still.matches||drag||Math.abs(v)>.0005||Math.abs(tx-ry)>.002))raf=requestAnimationFrame(loop)};
const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
box.prepend(r.domElement);new ResizeObserver(size).observe(box);size();
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(box);
document.addEventListener('visibilitychange',kick);
box.closest('.hero').addEventListener('pointermove',e=>{if(drag){const d=(e.clientX-drag)*.009;spin+=d;v=d;drag=e.clientX}else if(e.pointerType==='mouse'&&!still.matches){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}kick()});
box.addEventListener('pointerdown',e=>{drag=e.clientX||1;box.setPointerCapture(e.pointerId);kick()});
for(const n of['pointerup','pointercancel'])box.addEventListener(n,()=>{drag=null;kick()});
box.classList.add('live');
}
