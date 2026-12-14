export const recipient='Chakrabortytamanash@gmail.com'
const origin='https://tamanash-chakraborty.vercel.app'
export type BriefData={name:string,email:string,service:string,details:string,timing:string}
export type MailStatus='accepted'|'activation'|'unconfirmed'|'network'|'timeout'|'refused'|`http-${number}`
export async function notify(brief:BriefData):Promise<MailStatus>{
 const payload={
  _subject:'New project brief · Tamanash',
  _template:'table',_captcha:'false',_url:origin+'/',
  name:brief.name,email:brief.email,_replyto:brief.email,service:brief.service,
  message:brief.details,timing:brief.timing||'Not specified'
 }
 const client=typeof window!=='undefined'
 const ctl=new AbortController()
 const timer=setTimeout(()=>ctl.abort(),client?12000:16500)
 try{
  const response=await fetch('https://formsubmit.co/ajax/'+recipient,{
   method:'POST',redirect:'manual',signal:ctl.signal,
   headers:{Accept:'application/json','Content-Type':'application/json',...(!client?{Origin:origin,Referer:origin+'/'}:{})},
   body:JSON.stringify(payload)
  })
  if(!response.ok)return `http-${response.status}`
  const result=await response.json().catch(()=>null) as {success?:boolean|string,message?:string}|null
  if(!result)return 'unconfirmed'
  if(/activat|confirm your email/i.test(result.message||''))return 'activation'
  return String(result.success)==='true'?'accepted':'refused'
 }catch(error){if(!client)console.error('Mail request failed',error instanceof Error?error.message.replace(/[^ ]*@[^ ]*/g,'[address]').slice(0,150):'unknown');return ctl.signal.aborted?'timeout':'network'}
 finally{clearTimeout(timer)}
}
