import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {randomUUID} from 'node:crypto'
import {getProduct} from '@/lib/catalog'
export const runtime='nodejs'
const hits=new Map<string,number[]>()
export async function POST(req:Request){
 const fail=(status=400)=>Response.json({error:true},{status})
 if(!req.headers.get('content-type')?.startsWith('application/json'))return fail(415)
 const origin=req.headers.get('origin')
 if(origin && new URL(req.url).host!==origin.slice(origin.indexOf('//')+2) && req.headers.get('host')!==origin.split('/')[2])return fail(403)
 if(Number(req.headers.get('content-length'))>16000)return fail(413)
 const ip=req.headers.get('x-real-ip')||'shared',now=Date.now()
 if(hits.size>5000)hits.clear()
 const recent=(hits.get(ip)||[]).filter(t=>now-t<60000)
 if(recent.length>=10)return fail(429)
 hits.set(ip,[...recent,now])
 const body=await req.json().catch(()=>null)
 const read=(key:string)=>typeof body?.[key]==='string'?body[key].trim():''
 const name=read('name'),email=read('email'),phone=read('phone'),message=read('message'),slug=read('product'),product=getProduct(slug)
 if(!name||name.length>100||!/^\S+@[^@\s]+\.\S+$/.test(email)||email.length>200||phone.length>24||!message||message.length>2500||read('website')||(slug&&!product))return fail()
 const id=randomUUID()
 try{
 const dir=process.env.ENQUIRY_DIR||join(process.cwd(),'.private','enquiries')
 await mkdir(dir,{recursive:true,mode:0o700})
 await writeFile(join(dir,id+'.json'),JSON.stringify({id,created:new Date(),name,email,phone,message,slug,model:product?.title},null,2),{flag:'wx',mode:0o600})
 return Response.json({id},{status:201})
 }catch{return fail(503)}
}
