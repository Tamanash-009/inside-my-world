'use client'
import {useState} from 'react'
import {projects,Project,socials,post} from './data'
import {Plus,Minus,Search,Orbit,ChartNoAxesCombined,Store,CodeXml,BrainCircuit,PencilRuler} from 'lucide-react'
export function Out({url,children,btn=false}:{url:string,children:React.ReactNode,btn?:boolean}){return <a href={url} className={btn?'btn':'out'} target="_blank" rel="noreferrer">{children}</a>}
type Show=(key:string)=>void
export function Scenes({open}:{open:Show}){
 const [stage,setStage]=useState(0),[part,setPart]=useState(0)
 const garage=[['My friend had a bike shop','He wanted a home for his brand. I started by sketching what a rider might need on the first visit.'],['Two ways in','Someone with a worn brake pad and someone booking a routine check have different questions. I put service booking and spare parts side by side.'],['Make a request','I built a booking flow around a service, a date and a final review. The workshop can manage requests from its own dashboard.']]
 const chapters=[['Who else can come?','I connected more than 100 Brainware students with the opportunity to register for Future Builders Connect in Kolkata. Getting my classmates through that door mattered more to me than attending alone.','My event story',post('7522603907055837184')],['A first cloud demo','As an AWS Student Builder Campus Leader, I introduced Builder Center through classroom visits, presentations and short demos. I coordinated with faculty and volunteers so students could join in.','Season one',post('7528181729396842496')],['A seat at the table','I’m leading the AWS Student Builders Group at Brainware University. For our planned labs, I want students who can’t set up an account to follow a guided example with a peer and explain the result.','Student group',socials['AWS student group']]]
 return <><section className="scene garage" id="bike"><div className="story reveal">
 <small>R.M Bike Point · Kolkata</small><div key={stage} className="appear" aria-live="polite"><h2>{garage[stage][0]}<span>.</span></h2><p>{garage[stage][1]}</p></div>
 <div className="tabs">{['The sketch','The decision','The site'].map((v,i)=><button key={v} aria-pressed={stage===i} onClick={()=>setStage(i)}>{v}</button>)}</div>
 <button className="btn" onClick={()=>open('rm-bike-point')}>Explore R.M Bike Point</button></div></section>
 <section className="scene school" id="community"><div className="story reveal"><small>Brainware University · AWS</small><div key={part} aria-live="polite" className="appear"><h2>{chapters[part][0]}</h2><p>{chapters[part][1]}</p></div><div className="tabs">{['Outreach','On stage','Next up'].map((v,i)=><button key={v} aria-pressed={part===i} onClick={()=>setPart(i)}>{v}</button>)}</div>
 <Out btn url={chapters[part][3]}>{chapters[part][2]}</Out></div></section></>
}
const icons:Record<string,typeof Orbit>={Business:Store,AI:BrainCircuit,Tools:CodeXml,Play:Orbit,Data:ChartNoAxesCombined,Practice:PencilRuler}
export function Work({open}:{open:Show}){
 const [category,cat]=useState('Featured'),[search,query]=useState('')
 const list=projects.filter((p,i)=>(category==='All'||category==='Live apps'&&!!p.url||category===p.group||category==='Featured'&&i<8)&&[p.title,p.why,p.how,p.id].join(' ').toLowerCase().includes(search.toLowerCase().trim()))
 return <section id="work" className="wrap section">
 <div className="spread reveal"><div><small>Design, code & experiments</small><h2>What I build<span>.</span></h2></div><label className="search"><Search size={20}/><input value={search} type="search" placeholder="Find a project" aria-label="Search projects" onChange={e=>{query(e.target.value);cat('All')}}/></label></div>
 <div className="filter">{['Featured','Live apps','All',...Object.keys(icons)].map(n=><button key={n} aria-pressed={category===n} onClick={()=>{cat(n);query('')}}>{n}</button>)}</div>
 <div key={category} className="appear">{list.map(p=>{const Icon=icons[p.group];return <div className="projectRow" key={p.id}><button className="project" onClick={()=>open(p.id)}><Icon aria-hidden="true"/><strong>{p.title}</strong><span>{p.group}</span><Plus/></button>{(p.url||p.repo)&&<a className="live" href={p.url||p.repo} target="_blank" rel="noreferrer" aria-label={(p.url?'Live app':'Source code')+' · '+p.title}>{p.url?'Live app':'Code'} ↗</a>}</div>})}</div>
 {!list.length&&<p>No match for “{search}”.</p>}
 <div className="actions"><button className="btn" onClick={()=>{cat(category==='Featured'||search?'All':'Featured');query('');document.getElementById('work')?.scrollIntoView()}}>{category==='Featured'||search?'Browse everything ('+projects.length+')':'Back to featured'}</button><Out url={socials.GitHub}>GitHub</Out></div></section>
}
function Sample({id}:{id:string}){
 const [value,set]=useState(0),[on,toggle]=useState(true),[pending,queue]=useState(0)
 if(id==='quickdrop-pwa')return <div className="sample"><small>Sample cart · no order placed</small><div className="spread"><b>Kathi roll · ₹90</b><div className="tabs"><button disabled={!value} aria-label="Remove one" onClick={()=>set(value-1)}><Minus/></button>{value}<button aria-label="Add one" onClick={()=>set(value+1)}><Plus/></button></div></div><h3 key={value} className="appear">₹{value*90}</h3></div>
 if(id==='pulse-ledger')return <div className="sample"><small>Sync simulation</small><p>{value} expenses · {on?'Up to date':pending+' waiting on this device'}</p><div className="actions"><button className="btn" onClick={()=>{toggle(!on);queue(0)}}>{on?'Go offline':'Reconnect'}</button><button onClick={()=>{set(value+1);if(!on)queue(pending+1)}}>Add an expense</button></div></div>
 if(id==='GlyphParts')return <div className="sample"><small>Illustrative prices · labour and tax excluded</small><div className="tabs">{['Battery','Display','Camera'].map((v,i)=><button key={v} aria-pressed={value===i} onClick={()=>set(i)}>{v}</button>)}</div><p className="appear" key={value}>Phone A · ₹{[1400,6990,2500][value]} &nbsp; Phone B · ₹{[1600,6400,3250][value]}</p></div>
 if(id==='rm-bike-point')return <div className="sample"><small>Rider’s view · walkthrough</small><div className="tabs">{['Book a service','Find a part'].map((v,i)=><button key={v} aria-pressed={value===i} onClick={()=>set(i)}>{v}</button>)}</div><p key={value} className="appear">{value?'Browse parts → Check details → Add to cart':'Pick a service → Choose a date → Sign in to request'}</p></div>
 return null
}
export function Details({p,open}:{p:Project,open:Show}){
 return <div className="projectview appear"><small>{p.group} · Project notes</small><h2>{p.title}<span>.</span></h2><p>{p.why}</p><h3>My contribution</h3><p>{p.how}</p><Sample id={p.id}/><div className="actions">
 {p.id==='particle-shaper-ai'&&<button className="btn" onClick={()=>open('lab')}>Play here</button>}
 {p.url&&<Out url={p.url} btn>Open live app</Out>}{p.repo&&<Out url={p.repo}>Source code</Out>}{p.article&&<Out url={p.article}>Read on Medium</Out>}{p.post&&<Out url={p.post}>Project post</Out>}
 {!p.repo&&!p.url&&<Out url={socials.LinkedIn}>My LinkedIn</Out>}
 </div></div>
}
