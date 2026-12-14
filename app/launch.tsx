'use client'
import {useEffect,useState,useRef} from 'react'
import {ArrowUpRight,Download,Check,RotateCcw} from 'lucide-react'
import {projects,tree,socials,mail} from './data'

const towers='M0 132L85 121L205 48L320 106L480 106L595 48L715 121L800 132 M0 149L85 137L205 82L320 126H480L595 82L715 137L800 149 M0 149H800M0 155H800'
const trusses='M0 132L42 143L85 121L107 127L125 97L150 107L167 72L188 90L205 48L224 90L243 67L260 103L278 85L300 119L320 106L340 126L360 106L380 126L400 106L420 126L440 106L460 126L480 106L500 119L522 85L540 103L557 67L576 90L595 48L612 90L633 72L650 107L675 97L693 127L715 121L758 143L800 132'
export function Intro({done}:{done:(v:boolean)=>void}){
 const [out,exit]=useState(false)
 useEffect(()=>{
  let active=true
  const finish=()=>{if(active)exit(true)}
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape')done(false)}
  window.addEventListener('keydown',key)
  const guard=setTimeout(finish,4600)
  const pic=document.querySelector<HTMLImageElement>('.art img')
  let timer=0
  const delay=new Promise<void>(resolve=>{timer=window.setTimeout(resolve,matchMedia('(prefers-reduced-motion: reduce)').matches?350:2450)})
  Promise.allSettled([delay,pic?.decode?.(),document.fonts?.ready]).then(finish)
  return()=>{active=false;clearTimeout(timer);clearTimeout(guard);window.removeEventListener('keydown',key)}
 },[done])
 useEffect(()=>{if(out){const t=setTimeout(()=>done(false),380);return()=>clearTimeout(t)}},[out,done])
 return <div className={'welcome'+(out?' fadeAway':'')}>
 <div className="identity"><b>TC</b><i/></div>
 <div className="crossing">
 <svg viewBox="0 0 800 230" aria-hidden="true">
 <defs><linearGradient id="dusk" x2="0" y2="1"><stop stopColor="#ffdf86"/><stop offset="1" stopColor="#ff5215"/></linearGradient></defs>
 <circle className="sunrise" cx="400" cy="111" r="61" fill="url(#dusk)"/>
 <path d="M329 115H471M330 124H470M330 133H470M330 142H470M330 151H470" stroke="#0b2b80" strokeWidth="2"/>
 <path d="M0 155H800V230H0Z" fill="#080f29"/>
 <g className="steel" fill="none" stroke="#fff3dc" strokeWidth="1.45" strokeLinejoin="round">
 <path pathLength="1" d={towers}/><path pathLength="1" d={trusses}/>
 {[205,595].map(x=><path key={x} pathLength="1" transform={'translate('+x+' 0)'} d="M-11 165L-4 43H4L11 165Z M-10 147L8 115L-6 85L4 53 M10 147L-8 115L6 85L-4 53 M-16 165H16"/>)}
 {[85,125,167,243,278,320,360,400,440,480,522,557,633,675,715].map((x,i)=><path pathLength="1" key={x} d={'M'+x+' 149V'+[137,119,100,97,110,126,126,126,126,126,110,97,100,119,137][i]}/>)}
 </g>
 <path stroke="#aec6ff" opacity=".45" d="M5 165H795M47 173H206M601 172H745M132 183H272M527 190H649"/>
 <g className="glints" stroke="#ff964b" strokeWidth="2"><path d="M340 166H454M371 173H441M356 180H420M388 187H424M372 193H412M398 201H419"/></g>
 <circle className="cab" cy="146" cx="0" r="4" fill="#ff7828"/>
 </svg>
 <h2>Tamanash Chakraborty<span>.</span></h2><p role="status">Loading my world…</p>
 </div>
 <button type="button" onClick={()=>done(false)}>Skip intro →</button>
 </div>
}
export function Directory({apps}:{apps:boolean}){
 const links=apps?projects.filter(p=>!!p.url).map(p=>[p.title,p.url!]):[["Linktree",tree],["Email me","mailto:"+mail],...Object.entries(socials)]
 return <div className="projectview directory appear"><small>{apps?links.length+' projects · Open in a new tab':'Kolkata · Around the web'}</small><h2>{apps?'Live apps':'Socials'}<span>.</span></h2>
 {links.map(([title,url])=><a href={url} key={title} target="_blank" rel="noreferrer"><div><b>{title}</b><span>{url.startsWith('mailto:')?mail:new URL(url).hostname}</span></div><ArrowUpRight/></a>)}</div>
}
type InstallEvent=Event&{prompt:()=>Promise<void>,userChoice:Promise<{outcome:string}>}
export function useInstaller(){
 const pending=useRef<InstallEvent|null>(null)
 const [available,ready]=useState(false),[installed,setInstalled]=useState(false),[cache,status]=useState('Preparing offline access…')
 useEffect(()=>{
  let mounted=true
  const onPrompt=(e:Event)=>{e.preventDefault();pending.current=e as InstallEvent;ready(true)}
  const complete=()=>{pending.current=null;ready(false);setInstalled(true)}
  if(matchMedia('(display-mode: standalone)').matches||(navigator as Navigator&{standalone?:boolean}).standalone)complete()
  window.addEventListener('beforeinstallprompt',onPrompt)
  window.addEventListener('appinstalled',complete)
  const offline=()=>{if(mounted)status('Offline access is unavailable in this browser.')}
  if('serviceWorker' in navigator){
   navigator.serviceWorker.register('/sw.js',{scope:'/',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{if(mounted)status('Portfolio saved for offline reading. Links and enquiries need a connection.')}).catch(offline)
  }else offline()
  return()=>{mounted=false;window.removeEventListener('beforeinstallprompt',onPrompt);window.removeEventListener('appinstalled',complete)}
 },[])
 async function install(){
  const e=pending.current;if(!e)return
  pending.current=null;ready(false)
  try{await e.prompt();if((await e.userChoice).outcome==='accepted')setInstalled(true)}catch{}
 }
 return {install,available,installed,cache}
}
export function Install({state,replay}:{state:ReturnType<typeof useInstaller>,replay:()=>void}){
 return <div className="projectview appear install"><img width="78" height="78" src="/icon-192.png" alt="TC"/><small>Inside My World</small><h2>Tamanash<span>.</span></h2>
 {state.installed?<p><Check/> You’re using the installed app.</p>:state.available?<button className="btn" onClick={state.install}><Download size={18}/>Install Tamanash</button>:<>
 <p><b>iPhone or iPad</b><br/>Open in Safari. Tap Share, then Add to Home Screen and Add.</p>
 <p><b>Android or desktop</b><br/>Open in Chrome or Edge. Choose Install app or Add to Home screen in the browser menu if available.</p></>}
 <p aria-live="polite">{state.cache}</p><button className="btn" onClick={replay}><RotateCcw size={17}/>Replay intro</button></div>
}
