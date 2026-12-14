import {list,put} from '@vercel/blob'
import {createHmac,randomUUID} from 'node:crypto'
import {z} from 'zod'
import {notify} from '../../../lib/notify'
export const maxDuration=30
export const preferredRegion='bom1'
const schema=z.object({name:z.string().trim().min(2).max(90).regex(/^[^\r\n]+$/),email:z.string().trim().email().max(180),service:z.enum(['Website or store','Product or app','AI prototype','Brand, motion or video','Workshop or community','Something else']),details:z.string().trim().min(10).max(1600),timing:z.string().trim().max(120),website:z.literal('')}).strict()
const reply=(status:number,body:unknown)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}})
export async function POST(req:Request){
 if(req.headers.get('sec-fetch-site')==='cross-site'||!req.headers.get('content-type')?.startsWith('application/json'))return reply(403,{error:'Please use the form on this site.'})
 if(Number(req.headers.get('content-length'))>12000)return reply(413,{error:'Please shorten your message.'})
 const data=schema.safeParse(await req.json().catch(()=>null))
 if(!data.success)return reply(400,{error:'Check your name, email and project details.'})
 const {name,email,service,details,timing}=data.data
 const created=Date.now(),id=randomUUID()
 const brief={id,created,name,email,service,details,timing}
 const token=process.env.BLOB_READ_WRITE_TOKEN
 if(!token)return reply(503,{error:'The project inbox is temporarily unavailable.'})
 const ip=req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-forwarded-for')||email.toLowerCase()
 const bucket=createHmac('sha256',token).update(Math.floor(created/3600000)+':'+ip).digest('hex').slice(0,32)
 try{
  const prefix='briefs/'+bucket+'/'
  const previous=await list({prefix,limit:5})
  if(previous.blobs.length>=5)return reply(429,{error:'Please wait an hour or email me directly.'})
  await put(prefix+id+'.json',JSON.stringify(brief),{access:'private',addRandomSuffix:false,contentType:'application/json'})
 }catch(error){
  console.error('Private inbox unavailable',error instanceof Error?error.name:'storage')
  return reply(503,{error:'Unable to save the brief. Please email me directly.'})
 }
 const state=await notify(brief)
 const retry=state==='network'||state==='refused'||state.startsWith('http-')
 return reply(201,{ok:true,retry})
}
