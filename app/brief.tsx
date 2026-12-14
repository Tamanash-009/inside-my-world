'use client'
import {useState} from 'react'
import {notify} from '../lib/notify'
import {mail} from './data'
const empty={name:'',email:'',service:'',details:'',timing:'',website:''}
export default function Brief(){
 const [d,set]=useState(empty),[step,go]=useState(0),[error,fail]=useState(''),[busy,wait]=useState(false)
 const bind=(key:keyof typeof empty)=>({value:d[key],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>set({...d,[key]:e.target.value})})
 async function submit(e:React.FormEvent){
  e.preventDefault();fail('')
  if(step===1&&d.details.trim().length<10)return fail('Tell me a little more, at least 10 characters.')
  if(step===2&&d.name.trim().length<2)return fail('Please enter your name.')
  if(step<3)return go(step+1)
  if(step!==3||busy)return
  if(navigator.onLine===false)return fail('Reconnect to send. Your answers are still here.')
  wait(true)
  try{const r=await fetch('/api/briefs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),signal:AbortSignal.timeout(30000)})
  const data=await r.json() as {ok?:boolean,error?:string,retry?:boolean}
  if(!r.ok||!data.ok)return fail(data.error||'Unable to confirm. Email me instead.')
  if(data.retry)await notify(d)
  go(4);set(empty)
  }catch{fail('I couldn’t confirm delivery. Email me instead.')}finally{wait(false)}
 }
 return <form onSubmit={submit} className="brief">
 <div className="progress" style={{width:Math.min(4,step+1)*25+'%'}}/>
 <input hidden tabIndex={-1} autoComplete="off" aria-label="Leave blank" {...bind('website')}/>
 <section key={step} className="appear" aria-live="polite">
 {step<4?<><small>Project brief · {step+1} of 4</small><h3>{['What are we making?','Who’s it for?','How can I reach you?','Ready to send?'][step]}</h3></>:<><h3>Brief received.</h3><p>Your message is in my project inbox. I’ll use your email to get in touch.</p><button className="btn" type="button" onClick={()=>go(0)}>Start another brief</button></>}
 {step===0&&<div className="picks">{['Website or store','Product or app','AI prototype','Brand, motion or video','Workshop or community','Something else'].map(v=><button type="button" key={v} onClick={()=>{set({...d,service:v});go(1)}}>{v}</button>)}</div>}
 {step===1&&<><label>What should someone be able to do?<textarea required minLength={10} maxLength={1600} rows={3} placeholder="I run a café and want people to order ahead…" {...bind('details')}/></label><label>Timing or budget, if you know it<input maxLength={120} {...bind('timing')}/></label></>}
 {step===2&&<><label>Your name<input autoComplete="name" maxLength={90} minLength={2} required {...bind('name')}/></label><label>Email<input type="email" required maxLength={180} autoComplete="email" {...bind('email')}/></label></>}
 {step===3&&<><b>{d.service}</b><p>{d.details}</p><p>{d.timing}</p><p>{d.name} · {d.email}</p><small>I’ll save your brief in my private inbox and receive a copy by email. <a href="https://formsubmit.co/documentation" target="_blank" rel="noreferrer">FormSubmit</a> handles email delivery and keeps submissions for 30 days. Please leave out sensitive details.</small></>}
 </section>
 {error&&<p role="alert">{error} <a href={'mailto:'+mail}>Email me</a></p>}
 {!!step&&step<4&&<div className="actions"><button type="button" disabled={busy} onClick={()=>{fail('');go(step-1)}}>Back</button><button className="btn" disabled={busy} type="submit">{busy?'Sending…':step===3?'Send brief':step===2?'Review':'Continue'}</button></div>}
 </form>
}
