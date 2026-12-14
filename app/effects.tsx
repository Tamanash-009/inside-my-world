'use client'
import {useState,useEffect,useRef} from 'react'
const {sin,cos,PI,hypot,abs,sqrt,exp}=Math,T=PI*2
export function Air({paused}:{paused:boolean}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
 const node=ref.current!,c=node.getContext('2d')
 if(!c||paused)return
 let raf=0,last=0
 const mobile=matchMedia('(max-aspect-ratio:1/1)')
 function frame(ms:number){
  if(!c)return
  raf=requestAnimationFrame(frame)
  if(ms-last<34)return
  last=ms
  const t=ms/1000,portrait=mobile.matches,w=portrait?941:1672,h=portrait?1672:941
  if(node.width!==w){node.width=w;node.height=h}
  const [sx,sy,fx,fy,wx,wy]=portrait?[474,1336,448,1157,409,1002]:[920,678,1219,475,502,507]
  c.clearRect(0,0,w,h)
  for(let i=0;i<4;i++){
   c.beginPath()
   for(let j=0;j<=70;j++){let k=j/70;c.lineTo(sx+i*3+k*12*sin(k*8+2.7*t+i),sy-k*96)}
   const g=c.createLinearGradient(sx,sy,sx,sy-96);g.addColorStop(0,'#fff3de65');g.addColorStop(1,'#fffbe600');c.strokeStyle=g;c.lineWidth=i+1;c.stroke()
  }
  c.globalCompositeOperation='lighter'
  for(let i=0;i<130;i++){
   c.fillStyle=i%3?'#ffd091':'#86c9ff';c.globalAlpha=.6*(.5+.5*sin(6*t+i))**3;c.fillRect(wx+(i*107.8)%342+sin(4*t+i)*6,wy+i*6.8%46,3+i%8,1.4)
   const a=i*2.39+t*2,r=7+21*sin(i+2*t)
   c.fillStyle='#ff4209';c.globalAlpha=.45+.3*sin(a);c.fillRect(fx+cos(a)*r,fy+sin(a)*r,1.65,1.65)
   c.globalAlpha=.21+.2*sin(i+t*2);c.fillStyle='#ffdb94';c.fillRect((1321*i+9*cos(t+i))%w,h-(i*42.12+t*(6+i%9))%h,2.2,2.2)
  }
  c.globalCompositeOperation='source-over'
  for(let i=0;i<5;i++){
   const k=(t*.079+i*.029)%1,x=(portrait?165:368)+k*490,y=(portrait?802:365)+13*sin(i*5)-k*(portrait?96:33),v=4*cos(t*11+i)
   c.beginPath();c.moveTo(x-7,y-v);c.quadraticCurveTo(x-3,y-4,x,y);c.quadraticCurveTo(x+3,y-4,x+7,y-v)
   c.globalAlpha=Math.min(1,k*8,(1-k)*8);c.strokeStyle='#11153f';c.lineWidth=2;c.stroke()
  }
  c.globalAlpha=1
 }
 const io=new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting)raf=requestAnimationFrame(frame)})
 io.observe(node);return()=>{io.disconnect();cancelAnimationFrame(raf);c.clearRect(0,0,node.width,node.height)}
 },[paused])
 return <canvas aria-hidden="true" ref={ref}/>
}
function geometry(){
let seed=2340550
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
type XYZ=[number,number,number]
let pts:XYZ[]=[]
function line(a:XYZ,b:XYZ,d=3){let n=Math.ceil(hypot(...a.map((v,i)=>v-b[i]))/d);for(let i=0;i<n;i++){let k=i/n;pts.push(a.map((v,j)=>v+(b[j]-v)*k+1.4*(rand()-.5)) as XYZ)}}
const height=(x:number)=>{let p=abs(x);return p>368?245-(p-368)*.79:92+153*(p/368)**1.87}
for(let z of [-52,52]){
 for(let n=-30;n<30;n++){
 let x=n*23,X=x+23,top=height(x),next=height(X),low=-17
 line([x,top,z],[X,next,z],2);line([x,top-7,z],[X,next-7,z],3)
 line([x,0,z],[X,0,z],1.8);line([x,-18,z],[X,-18,z],2)
 if(n%2===0){
  line([x,0,z],[x,top,z]);line([x,0,z],[X,next,z],4);line([X,next,z],[x+46,0,z],4)
  line([x,top,z],[x,top,-z],4);line([x,0,z],[X,low,z],3);line([X,low,z],[x+46,0,z],3)
 }
 }
 for(let sign of [-1,1]){
 let u=sign*368;for(let p of [-13,13])line([u+p,-91,z],[u+p,250,z],1.6)
 for(let i=0;i<10;i++){line([u-13,i*24,z],[u+13,i*24+24,z]);line([u-13,i*24+24,z],[u+13,i*24,z])}
 for(let y of [249,214,193,0,-18,-85])line([u-13,y,z],[u+13,y,-z],2)
 for(let i=0;i<450;i++)pts.push([u+(rand()-.5)*54,-20-75*rand(),z])
 }
}
const particles=pts.map(([x,y,z],i)=>{
 const a=rand()*T,v=rand()*2-1,r=(i%10<6)?172:225+rand()**1.4*156
 let X=r*cos(a),Y=0,Z=r*sin(a)
 if(r==172){Y=r*v;X*=sqrt(1-v*v);Z*=sqrt(1-v*v)}else Y=rand()*6
 const h=rand()*T,rs=rand()**.61
 return {x,y,z,X,Y,Z,a:rand()*T,b:rand(),sx:cos(h)*rs*1110,sy:sin(h)*rs*710,sz:(rand()-.5)*840,p:rand(),s:1+rand()**2*1.7,kind:i%10<6}
})
return particles}
const colors=[['#317bf8','#62a6ff','#d5f1ff'],['#ff590e','#ff8b39','#ffda9b']]
export function Lab({paused}:{paused:boolean}){
 const node=useRef<HTMLCanvasElement>(null),mode=useRef(0),[option,choose]=useState(0)
 const ptr=useRef({x:0,y:0,on:false})
 useEffect(()=>{
  let raf=0,old=0,k=0,l=0,force=0
  const el=node.current!,c=el.getContext('2d',{alpha:false})
  if(!c)return
  const small=innerWidth<700,points=geometry().filter((_,i)=>!small||i%2===0)
  const w=small?1040:1650,h=small?1120:760,scale=w/1640
  el.width=w;el.height=h
  const zero=performance.now()
  function frame(n:number){
   if(!c)return
   raf=requestAnimationFrame(frame)
   if(n-old<27||document.hidden)return
   old=n
   const t=paused?1.74:(n-zero)*.001,a=sin(t*.65)*.26,sa=sin(a),ca=cos(a),sr=sin(t*.83),cr=cos(t*.83)
   const p=ptr.current,s=paused?1:.102
   force+=((p.on?1:0)-force)*s;k+=((mode.current===1?1:0)-k)*s;l+=((mode.current===2?1:0)-l)*s
   if(paused&&!p.on&&n-zero>100&&el.dataset.state===String(mode.current))return
   el.dataset.state=p.on?'pressed':String(mode.current)
   c.fillStyle='#030611';c.fillRect(0,0,w,h)
   c.globalCompositeOperation='lighter'
   const intro=Math.max(0,1-t/1.25)**2
   for(const b of points){
    const x=b.x*ca-b.z*sa,y=b.y,z=b.z*ca+b.x*sa,orbit=b.X*cr-b.Z*sr,oz=b.X*sr+b.Z*cr,oy=b.Y*.92-oz*.39
    let u=x+(orbit*.96-oy*.29-x)*k+(b.x-x)*l
    let v=y-94+(orbit*.29+oy*.96-y+94)*k+(sin(b.x*.008+t*2+3*b.p)*138+100*b.p-y+44)*l
    let depth=z+(oz*.92+b.Y*.39-z)*k+(b.sz*.66-z)*l
    const dx=u-p.x,dy=v-p.y,f=force*exp(-.000006*(dx*dx+dy*dy)),amount=intro+.39*f
    u+=amount*(b.sx+165*sin(t+b.a))+dx*f*.43;v+=amount*(b.sy+180*cos(t+b.a))+dy*f*.46;depth+=b.sz*amount
    const fit=1830/(1830-depth),xx=w/2+u*scale*fit,yy=h/2-v*scale*fit+depth*.058,d=b.s*fit*(small?1.18:1)
    c.fillStyle=colors[Number((k>.45&&!b.kind)||f>.42&&b.b>.55)][b.p>.85?2:b.p>.45?1:0]
    c.fillRect(xx,yy,d,d)
    if(k+l<.25&&b.p>.78&&v> -185){
     c.globalAlpha=.26*(1-k-l);c.fillRect(xx+sin(v+t*5)*11,h/2+scale*(206+.39*(v+175)+b.b*22+sin(b.a+t*4)*4),b.b*6+1,1.3);c.globalAlpha=1
    }
   }
   c.globalCompositeOperation='source-over'
  }
  raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)
 },[paused])
 const track=(e:React.PointerEvent<HTMLCanvasElement>)=>{const r=e.currentTarget.getBoundingClientRect(),w=Math.min(r.width,r.height*e.currentTarget.width/e.currentTarget.height);ptr.current={x:1640*(e.clientX-r.left-r.width/2)/w,y:1640*(r.height/2-e.clientY+r.top)/w,on:true}}
 return <div className="lab"><div><h2>Particle Shaper<span>.</span></h2><p>Drag to scatter the lights. Let go to bring them back.</p></div>
 <canvas aria-label="Interactive particles" ref={node} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);track(e)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))track(e)}} onLostPointerCapture={()=>ptr.current.on=false} onPointerUp={()=>ptr.current.on=false}/>
 <div className="tabs">{['Bridge','Orbit','Wave'].map((v,i)=><button key={v} aria-pressed={i===option} onClick={()=>{mode.current=i;choose(i)}}>{v}</button>)}</div>
 <a href="https://particle-shaper-ai.vercel.app" target="_blank" rel="noreferrer">Try the original gesture project</a></div>
}
export function score(){
 const ctx=new AudioContext(),volume=ctx.createGain(),echo=ctx.createDelay(2),feedback=ctx.createGain(),filter=ctx.createBiquadFilter()
 volume.gain.value=.0001;filter.frequency.value=2500
 volume.connect(filter).connect(ctx.destination);echo.delayTime.value=.588;feedback.gain.value=.26
 volume.connect(echo).connect(feedback).connect(echo);feedback.connect(filter)
 const chords=[[38,54,57,61,64],[35,54,57,61,62],[31,50,54,57,59],[33,52,55,59,62],[38,52,57,61,66],[35,50,54,57,64],[31,50,54,59,62],[33,52,57,59,61]]
 const melody=[76,0,78,81,0,73,0,0,0,71,0,74,73,0,69,0,71,0,0,74,0,78,0,81,0,76,0,0,73,0,69,0,78,0,81,0,85,0,81,0,0,78,0,76,74,0,69,0,71,0,74,0,78,0,76,0,73,0,0,69,0,0,64,0]
 function tone(m:number,t:number,v:number,a:number,l:number,pan=0){
 const o=ctx.createOscillator(),gain=ctx.createGain(),p=ctx.createStereoPanner()
 o.frequency.value=440*2**((m-69)/12);p.pan.value=pan;gain.gain.setValueAtTime(.00001,t);gain.gain.exponentialRampToValueAtTime(v,t+a);gain.gain.exponentialRampToValueAtTime(.00001,t+l)
 o.connect(gain).connect(p).connect(volume);o.start(t);o.stop(t+l+.02)
 }
 let i=0,t=0,timer=0,on=false
 function schedule(){t=Math.max(ctx.currentTime,t);while(t<ctx.currentTime+.33){
 const chord=chords[i>>3],n=melody[i]
 if(!(i%8))chord.forEach((m,j)=>{tone(m,t,.10,j?.43:.16,6,(j-2)*.22);if(j)tone(m+.05,t,.034,.54,6,(2-j)*.25)})
 if(n){tone(n,t,.071,.028,2.54,.28*sin(i));tone(n+12,t,.009,.009,1.6)}
 if(i>15&&i%2)tone(chord[1+i%4]+12,t,.022,.05,1.55,-.48)
 i=(i+1)%64;t+=30/76}}
 return {async start(){await ctx.resume();on=true;volume.gain.setTargetAtTime(.53,ctx.currentTime,.14);schedule();clearInterval(timer);timer=window.setInterval(schedule,145)},
 pause(){on=false;clearInterval(timer);volume.gain.setTargetAtTime(.0001,ctx.currentTime,.05);setTimeout(()=>{if(!on&&ctx.state==='running')void ctx.suspend()},340)},
 chime(){if(on)tone([76,81,85,88][i%4],ctx.currentTime,.046,.009,.48)},destroy(){clearInterval(timer);void ctx.close()}}
}
