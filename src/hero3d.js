// The hero: a solid gold logo whose wing flaps, and gold dust that rebuilds itself
// into a serum drop, a laser beam or strands of hair when a topic is chosen.
import {Scene,PerspectiveCamera,WebGLRenderer,Shape,Path,ExtrudeGeometry,MeshStandardMaterial,MeshBasicMaterial,Mesh,Group,DirectionalLight,PMREMGenerator,BoxGeometry,BufferGeometry,BufferAttribute,Points,ShaderMaterial,Vector2,Vector3,NeutralToneMapping,BackSide} from 'three';
import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {MeshSurfaceSampler} from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import logo from './logo.json';
const hero=document.querySelector('.hero'),spot=document.getElementById('spot'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let r;try{r=new WebGLRenderer({antialias:true,alpha:true})}catch{}
if(r){
r.toneMapping=NeutralToneMapping;
const s=new Scene(),cam=new PerspectiveCamera(30,1,10,4000);cam.position.z=1000;
// a small photo studio for the gold to reflect: dark room, bright strips
{const st=new Scene(),b=new BoxGeometry(),p=(c,i,x,y,z,w,h,d)=>{const m=new Mesh(b,new MeshBasicMaterial({color:c}));m.material.color.multiplyScalar(i);m.position.set(x,y,z);m.scale.set(w,h,d);st.add(m)};
const room=new Mesh(b,new MeshBasicMaterial({color:'#6b5a34',side:BackSide}));room.scale.setScalar(20);st.add(room);
p('#fff4d8',7,-6,5,5,3,6,.2);p('#ffffff',5,6,2,6,1,9,.2);p('#fff0c8',4,0,9,0,9,.2,5);p('#8fd0c6',1.6,8,-4,-3,.2,6,6);p('#ffffff',2.5,-3,1,9.5,7,14,.2);p('#fff3d8',1.5,5,0,9.5,7,14,.2);p('#ffc468',2.2,-9,-3,0,.2,5,8);
s.environment=new PMREMGenerator(r).fromScene(st,.02).texture}
const L=new DirectionalLight('#fff3d6',1.6);L.position.set(-300,500,700);s.add(L);
const cut={value:still?0:1};
const gold=new MeshStandardMaterial({color:'#fed86f',metalness:.8,roughness:.26,emissive:'#fed86f',emissiveIntensity:.1});
gold.onBeforeCompile=m=>{m.uniforms.uCut=cut;m.vertexShader=m.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
m.fragmentShader=m.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform float uCut;float hh(vec3 p){return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5);}float nn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}')
.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(uCut>0.&&nn(vP*.09)*.6+(vP.x+200.)/400.*.4<uCut*1.02)discard;')};
const path=(C,p)=>{const o=new C();o.moveTo(...p[0]);for(const q of p.slice(1))q.length>2?o.bezierCurveTo(...q):o.lineTo(...q);return o};
const mk=(rings,hx=0)=>{const h=path(Shape,rings[0]);h.holes=rings.slice(1).map(p=>path(Path,p));const g=new ExtrudeGeometry(h,{depth:14,bevelThickness:4,bevelSize:1.5,bevelOffset:-1.2,bevelSegments:4,curveSegments:5}).translate(-hx,0,-7);const m=toCreasedNormals(g,.7),P=m.attributes.position,M=m.attributes.normal,a=new Vector3(),b=new Vector3(),c=new Vector3();
 // keep the flat faces truly flat, so reflections have no streaks
 for(let i=0;i<P.count;i+=3){a.fromBufferAttribute(P,i);b.fromBufferAttribute(P,i+1).sub(a);c.fromBufferAttribute(P,i+2).sub(a);b.cross(c).normalize();if(Math.abs(b.z)>.99)for(let j=0;j<3;j++)M.setXYZ(i+j,0,0,Math.sign(b.z))}
 return new Mesh(m,gold)};
const root=new Group(),body=new Group(),HX=40;s.add(root);root.add(body);
const wing=mk(logo[0],HX);wing.position.x=HX;body.add(wing,...logo.slice(1).map(x=>mk(x)));

// dust
const N=innerWidth<800?3600:6500,q=new Vector3(),R=Math.random,TAU=6.2832;
const S={logo:new Float32Array(N*3),skin:new Float32Array(N*3),laser:new Float32Array(N*3),hair:new Float32Array(N*3),far:new Float32Array(N*3)},rnd=new Float32Array(N);
{const ms=body.children.map(m=>({m,k:new MeshSurfaceSampler(m).build()}));
for(let i=0;i<N;i++){const o=i*3,put=(a,x,y,z)=>{a[o]=x;a[o+1]=y;a[o+2]=z};rnd[i]=R();
const {m,k}=ms[i%10<6?0:i%10<9?1:2];k.sample(q);put(S.logo,q.x+m.position.x,q.y,q.z);
const a=R()*TAU;
{ // serum drop: round belly, pointed top, a ripple under it
if(i%5){const t=Math.acos(1-2*R()),rad=128*Math.sin(t)*Math.pow(Math.sin(t/2),1.15);put(S.skin,Math.cos(a)*rad,Math.cos(t)*165+20,Math.sin(a)*rad)}else{const d=[95,150,205][i%3]+R()*7;put(S.skin,Math.cos(a)*d,-185+R()*3,Math.sin(a)*d)}}
{ // laser: a tight beam from the upper corner, target rings and sparks
const b=i%10;if(b<5){const t=R(),w=(1-t)*13+1.5;put(S.laser,170*(1-t)+Math.cos(a)*w,215-t*330,Math.sin(a)*w)}else if(b<9){const d=[34,78,128,186][i%4]+R()*5;put(S.laser,Math.cos(a)*d,-118+R()*2,Math.sin(a)*d)}else{const d=R()*95,e=R()*1.4;put(S.laser,Math.cos(a)*d*Math.cos(e),-115+d*Math.sin(e),Math.sin(a)*d*Math.cos(e))}}
{ // hair: long strands sharing one wave
const n=i%15,u=n/14,v=n*.618%1,t=R()*(.78+v*.22),q2=t*7.2+u*1.1+v*.5,e=R()*TAU,th=1.6*(1-t);put(S.hair,(u-.5)*(250-t*70)+Math.sin(q2)*(10+t*34)+Math.cos(e)*th,218-t*436+Math.sin(u*Math.PI)*14,Math.sin(u*Math.PI)*60+Math.cos(q2)*26+Math.sin(e)*th)}
const f=260+R()*420;put(S.far,Math.cos(a)*f*1.5,(R()-.5)*760,(R()-.5)*600)}}
const geo=new BufferGeometry(),A=new BufferAttribute(S[still?'logo':'far'].slice(),3),B=new BufferAttribute(S.logo.slice(),3);
geo.setAttribute('position',A);geo.setAttribute('b',B);geo.setAttribute('rnd',new BufferAttribute(rnd,1));
const U={t:{value:still?1:0},show:{value:still?0:1},time:{value:0},px:{value:1},mouse:{value:new Vector2(9e3,9e3)},burst:{value:0},far:{value:0}};
const dust=new Points(geo,new ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`attribute vec3 b;attribute float rnd;uniform float t,show,time,px,burst;uniform vec2 mouse;varying float vA;varying float vR;
void main(){float k=clamp(t*1.6-rnd*.6,0.,1.);k=k*k*(3.-2.*k);vec3 p=mix(position,b,k);float m=sin(k*3.1416);float an=rnd*40.+time*.6;
p+=m*vec3(sin(an*1.3+p.y*.02),cos(an+p.x*.02),sin(an*.7))*62.;
bool amb=rnd>.955;if(amb){float d=fract(rnd*913.);p=vec3((fract(rnd*7919.)-.5)*620.,mod(fract(rnd*5381.)*540.+time*(8.+d*16.),540.)-250.,(d-.5)*420.);}
p+=vec3(sin(time*.9+rnd*50.),cos(time*.8+rnd*70.),sin(time+rnd*30.))*1.6;
p+=normalize(p+vec3(.01))*burst*(40.+rnd*230.);
vec4 w=modelMatrix*vec4(p,1.);vec2 d=w.xy-mouse;float l=length(d);w.xy+=d/max(l,1.)*smoothstep(95.,0.,l)*46.;
vec4 v=viewMatrix*w;gl_Position=projectionMatrix*v;gl_PointSize=px*(amb?2.2+fract(rnd*991.)*5.:1.5+fract(rnd*131.)*2.3)*1000./-v.z;vA=amb?.9:max(show,min(burst*2.,1.));vR=fract(rnd*77.);}`,
fragmentShader:`varying float vA;varying float vR;void main(){vec2 c=gl_PointCoord*2.-1.;float l=dot(c,c);if(l>1.||vA<.02)discard;vec3 n=vec3(c.x,-c.y,sqrt(1.-l));float d=max(dot(n,normalize(vec3(-.5,.7,.6))),0.);vec3 g=mix(vec3(.80,.52,.16),vec3(.996,.847,.435),smoothstep(.0,.65,d));g=mix(g,vec3(1.,.97,.86),pow(d,14.)+vR*.12);gl_FragColor=vec4(g,vA*smoothstep(1.,.72,l));}`}));
dust.frustumCulled=false;root.add(dust);

// state
let now='logo',W=0,H=0,k=1,tx=0,ty=0,rx=0,ry=0,spin=0,vel=0,drag=null,moved=0,flap=0,lean=0,on=true,raf=0,last=0;
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const morph=to=>{if(to===now)return;const a=A.array,b=B.array,n=S[to];
 for(let i=0;i<N;i++){let e=smooth(U.t.value*1.6-rnd[i]*.6);for(let c=i*3;c<i*3+3;c++)a[c]+=(b[c]-a[c])*e}
 b.set(n);A.needsUpdate=B.needsUpdate=true;U.t.value=still?1:0;now=to;if(still){cut.value=to==='logo'?0:1.1;U.show.value=to==='logo'?0:1}kick()};
const size=()=>{W=hero.clientWidth;H=hero.clientHeight;if(!W||!H)return;const pr=Math.min(devicePixelRatio,2);r.setPixelRatio(pr);r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
 const h=hero.getBoundingClientRect(),b=spot.getBoundingClientRect(),u=2*cam.position.z*Math.tan(Math.PI/12)/H;
 root.position.set((b.left+b.width/2-h.left-W/2)*u,-(b.top+b.height/2-h.top-H/2)*u,0);k=Math.min(b.width/470,b.height/480)*u;root.scale.setScalar(k);U.px.value=pr/u*k;kick()};
const frame=t=>{raf=0;const dt=Math.min((t-last)/1000||.016,.05);last=t;
 U.time.value=still?0:t/1000;U.t.value=Math.min(1,U.t.value+dt/1.5);const solid=now==='logo'&&U.t.value>.72;
 if(!still){cut.value+=((solid?0:1.1)-cut.value)*Math.min(1,dt*(solid?2.6:7));if(solid&&cut.value<.004)cut.value=0;U.show.value+=((now==='logo'&&cut.value<.25?0:1)-U.show.value)*Math.min(1,dt*4)}
 body.visible=cut.value<1.05;
 if(!drag){spin+=vel;vel*=.95;spin-=(spin-Math.round(spin/TAU)*TAU)*.025}
 flap*=Math.exp(-dt*1.5);U.burst.value*=Math.exp(-dt*3.2);if(U.burst.value<.002)U.burst.value=0;
 rx+=(ty-rx)*.07;ry+=(tx-ry)*.07;const sc=still?0:Math.min(scrollY/innerHeight,1.2);
 lean+=((now==='logo'?0:.2)-lean)*.05;root.rotation.set(rx*.24+lean,ry*.5+spin+sc*.9+(still?0:Math.sin(t/2700)*.12)+(now==='logo'||still?0:Math.sin(t/3800)*.5),0);
 wing.rotation.y=still?0:.16+Math.sin(t/900)*.13+Math.sin(t/75)*flap*.75;
 r.render(s,cam);
 const busy=drag||Math.abs(vel)>.0005||U.t.value<1;if(on&&!document.hidden&&(!still||busy))kick()};
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
hero.prepend(r.domElement);new ResizeObserver(size).observe(hero);document.fonts?.ready.then(size);size();
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(hero);document.addEventListener('visibilitychange',kick);
const world=e=>{const h=hero.getBoundingClientRect(),u=2*1000*Math.tan(Math.PI/12)/H;return[(e.clientX-h.left-W/2)*u,-(e.clientY-h.top-H/2)*u]};
hero.addEventListener('pointermove',e=>{const [x,y]=world(e);if(!still)U.mouse.value.set(x,y);if(drag!==null){const d=(e.clientX-drag)*.009;spin+=d;vel=d;moved+=Math.abs(d);drag=e.clientX}else if(e.pointerType==='mouse'&&!still){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}kick()});
hero.addEventListener('pointerleave',()=>U.mouse.value.set(9e3,9e3));
hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;drag=e.clientX;moved=0});
addEventListener('pointerup',e=>{if(drag===null)return;drag=null;if(e.pointerType!=='mouse')U.mouse.value.set(9e3,9e3);
 const b=spot.getBoundingClientRect();if(moved<.05&&e.clientX>b.left&&e.clientX<b.right&&e.clientY>b.top&&e.clientY<b.bottom&&!still){flap=1;U.burst.value=now==='logo'?.75:.45}kick()});
addEventListener('pointercancel',()=>{drag=null});
hero.addEventListener('shape',e=>morph(e.detail));
hero.classList.add('live');hero.dataset.shape=now;hero.addEventListener('shape',e=>hero.dataset.shape=e.detail);
if(hero.dataset.want)morph(hero.dataset.want);
}
