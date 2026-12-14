'use client'
import {useState,useRef,useEffect} from 'react'
import {AudioLines,Menu,Pause,Play,Plus,Sun,X,Download,Mail,Copy,Check,ChevronDown} from 'lucide-react'
import {roles,projects,socials,mail,tree,cv} from './data'
import {Scenes,Details,Work,Out} from './work'
import {score,Air,Lab} from './effects'
import {Intro,Directory,Install,useInstaller} from './launch'
import Brief from './brief'
function About(){
 return <section className="wrap section" id="about"><div className="about reveal"><div><small>Kolkata, India · My story</small><h2>Behind<br/>the desk<span>.</span></h2><div className="actions"><a className="btn" href={cv} download><Download size={18}/>My CV</a><Out url={socials.LinkedIn}>LinkedIn</Out></div></div>
 <div><h3>I learned to listen across a counter.</h3><p>At our family business, I’ve watched someone come in with a stack of papers and one question. What do I need to do next? That’s the question I keep coming back to when I design a screen.</p>
 <p>I’m Tamanash, a BCA student at Brainware University in Kolkata. I studied AI and data science at Intellipaat. I love making motion feel natural, editing video to music and teaching a computer to recognise a gesture.</p>
 <h3>On my desk right now</h3><p>I’m developing SmartSphere and a career workspace for comparing CVs. I’m also helping students plan their first cloud projects through our AWS group.</p>
 <details><summary>How I work and what I use <Plus/></summary><p>I start by asking who needs help. I sketch the shortest useful path, prototype it, then check where someone gets stuck on a phone. I use React, Next.js and TypeScript for interfaces, Python and MediaPipe for vision, Supabase and PostgreSQL for data, and GitHub and Vercel for delivery.</p></details></div></div>
 <div className="roles"><h3>People I’ve worked with</h3>{roles.map(([title,subtitle,body])=><details key={title}><summary>{title}<Plus/></summary><small>{subtitle}</small><p>{body}</p></details>)}</div></section>
}
const sections=[['work','Work'],['community','Community'],['about','About'],['contact','Contact']]
export default function Home(){
 const [loading,setLoading]=useState(true),installer=useInstaller()
 const [panel,setPanel]=useState(''),[playing,play]=useState(false),[still,pause]=useState(false),[scrolled,scroll]=useState(false),[copied,copy]=useState(false),[audioErr,setError]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null),player=useRef<ReturnType<typeof score>|null>(null)
 const choose=(key:string)=>{const hash='#project/'+encodeURIComponent(key);if(location.hash!==hash){if(panel)history.replaceState(history.state,'',hash);else history.pushState({room:true},'',hash)}setPanel(key)}
 const close=()=>{if(history.state?.room)history.back();else{history.replaceState(null,'',location.pathname);setPanel('')}}
 function jump(id:string){setPanel('');dialog.current?.close();history.replaceState(null,'','#'+id);requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView())}
 useEffect(()=>{
  const onScroll=()=>scroll(scrollY>68), sync=()=>{let h=location.hash.slice(9);if(!location.hash.startsWith('#project/')){setPanel('');return}let k='';try{k=decodeURIComponent(h)}catch{}setPanel(['lab','menu','creative','guide','apps','socials','install'].includes(k)||projects.some(p=>p.id===k)?k:'')}
  onScroll();sync();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('popstate',sync);window.addEventListener('hashchange',sync)
  pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.06})
  document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('waiting');io.observe(el)})
  const click=(e:MouseEvent)=>{if((e.target as HTMLElement)?.closest('a, button, summary'))player.current?.chime()}
  document.addEventListener('click',click)
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('popstate',sync);window.removeEventListener('hashchange',sync);io.disconnect();player.current?.destroy();player.current=null;document.removeEventListener('click',click)}
 },[])
 useEffect(()=>{const d=dialog.current!;if(panel&&!loading){if(!d.open)d.showModal();d.scrollTop=0}else if(d.open)d.close()},[panel,loading])
 useEffect(()=>{const visibility=()=>{if(document.hidden)player.current?.pause();else if(playing)void player.current?.start()};document.addEventListener('visibilitychange',visibility);return()=>document.removeEventListener('visibilitychange',visibility)},[playing])
 async function toggle(){try{if(playing)player.current?.pause();else{player.current??=score();await player.current.start()}play(!playing);setError(false)}catch{setError(true)}}
 const p=projects.find(p=>p.id===panel)
 return <>{loading&&<Intro done={setLoading}/>}<main inert={loading} className={still?'still':''}>
 <a href="#work" className="skip">Skip to projects</a>
 <header className={scrolled?'dark':''}><a href="#room" className="identity" aria-label="Tamanash, home"><b>TC</b><span><Sun/> Kolkata, IN</span></a>
 <nav>{sections.map(([s,label])=><a key={s} href={'#'+s}>{label}</a>)}<a href={cv} download>CV <Download size={16}/></a></nav>
 <div className="quick"><button onClick={()=>choose('apps')}>Live apps</button><button onClick={()=>choose('socials')}>Socials</button><button aria-label="Install app" title="Install app" onClick={()=>choose('install')}><Download size={17}/><span>{installer.installed?'App':'Install app'}</span></button></div>
 <button className="hamb" aria-label="Open menu" onClick={()=>choose('menu')}><Menu/></button></header>
 <section className="hero" id="room">
 <div className="art"><picture><source media="(max-aspect-ratio:1/1)" srcSet="/portrait.webp"/><img fetchPriority="high" src="/room.webp" alt="My illustrated desk overlooking Howrah Bridge at sunset."/></picture><Air paused={loading||still||!!panel}/>
 <div className="heroCopy"><h1>Tamanash<br/>Chakraborty<span>.</span></h1><p>I design interfaces, build apps<br/>and help students build their own.</p></div>
 <button className="pin monitor" aria-label="Play with particles" onClick={()=>choose('lab')}><Plus/><span>Play with particles</span></button>
 <a className="pin keys" href="#bike" aria-label="Visit R.M Bike Point"><Plus/><span>My friend’s shop</span></a>
 <a className="pin badges" href="#community" aria-label="Explore campus leadership"><Plus/><span>On campus</span></a>
 <button className="pin camera" aria-label="Explore design and video" onClick={()=>choose('creative')}><Plus/><span>Design & video</span></button>
 <a className="pin book" aria-label="Browse projects" href="#work"><Plus/><span>Project book</span></a>
 </div>
 <button className="tour" onClick={()=>choose('guide')}>Explore the room <ChevronDown size={20}/></button>
 </section>
 <div className={'sound '+(scrolled?'floating':'')}><button aria-pressed={playing} onClick={toggle}><AudioLines size={24}/>{audioErr?'Retry audio':playing?'Sound on':'Sound off'}</button><button title={still?'Resume motion':'Pause motion'} aria-label={still?'Resume motion':'Pause motion'} onClick={()=>pause(!still)}>{still?<Play size={16}/>:<Pause size={16}/>}</button></div>
 <Scenes open={choose}/><Work open={choose}/><About/>
 <section className="writing"><div className="wrap section reveal"><small>From my notebook</small><h2>Why I built it<span>.</span></h2>
 {projects.filter(item=>item.article).slice(0,3).map(item=><a className="note" href={item.article} key={item.id} target="_blank" rel="noreferrer"><h3>{item.title}</h3><p>{item.why.split('? ')[0]+(item.why.includes('? ')?'?':'')}</p><em>Read on Medium</em></a>)}<Out url={socials.Medium} btn>More writing</Out></div></section>
 <section id="contact" className="wrap section"><div className="contact"><div className="reveal"><small>Chakraborty Enterprise · Contact</small><h2>Pull up<br/>a chair<span>.</span></h2><p>Tell me what you’re trying to make easier for someone. I can help shape an idea, build the first working version, design a campaign or plan a student workshop.</p>
 <div className="email"><a href={'mailto:'+mail}><Mail size={18}/>{mail}</a><button aria-label={copied?'Copied':'Copy email'} onClick={async()=>{try{await navigator.clipboard.writeText(mail);copy(true);setTimeout(()=>copy(false),2000)}catch{location.href='mailto:'+mail}}}>{copied?<Check size={18}/>:<Copy size={18}/>}</button></div></div><Brief/></div>
 <footer id="links"><div className="spread"><h3>Find me online</h3><Out url={tree} btn>All links on Linktree</Out></div>
 <div className="social">{Object.entries(socials).map(([label,url])=><Out key={label} url={url}>{label}</Out>)}<Out url={tree}>AWS benefits & WhatsApp</Out><Out url={tree}>Reddit via Linktree</Out></div>
 <div className="spread"><small>Made in Kolkata · Tamanash Chakraborty</small><a href="#room">Back to my room</a></div></footer></section>
 <dialog ref={dialog} aria-label={p?.title||panel||'Explore'} className={panel==='lab'?'experiment':''} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
 <button className="close" aria-label="Close" onClick={close}><X/></button>
 {(panel==='apps'||panel==='socials')&&<Directory apps={panel==='apps'}/>}
 {panel==='install'&&<Install state={installer} replay={()=>{history.replaceState(null,'',location.pathname);setPanel('');setLoading(true);window.scrollTo({top:0,behavior:'instant'})}}/>}
 {panel==='lab'&&<Lab paused={still}/>}
 {panel==='creative'&&<div className="projectview"><small>Camera · Sketchbook · Timeline</small><h2>Off the clock<span>.</span></h2><p>I love cutting video to the beat and drawing the first few screens of an app on paper. I also make posters, carousels and social edits for campus campaigns.</p><p>When I make an event poster, I start with what a student needs to know before tapping “register”. When I edit a reel, I start with the moment I want them to remember.</p><div className="actions">{['Behance','Instagram','YouTube'].map(n=><Out key={n} url={socials[n]} btn>{n}</Out>)}</div></div>}
 {(panel==='guide'||panel==='menu')&&<div className="projectview guide"><small>Tamanash Chakraborty</small><h2>{panel==='menu'?'Menu':'My room'}<span>.</span></h2>{[['apps','Live apps'],['socials','Socials'],['install','Install app & replay intro'],['lab','Play with particles'],['bike','The bike shop'],['community','Community'],['work','Projects'],['creative','Design & video'],['about','About me'],['contact','Start a project'],['links','Find me online']].map(([id,label])=><button key={id} onClick={()=>['lab','creative','socials','apps','install'].includes(id)?choose(id):jump(id)}>{label}<Plus size={18}/></button>)}<a href={cv} download>Download my CV <Download size={18}/></a></div>}
 {p&&<Details p={p} open={choose}/>}</dialog>
 </main></>
}
