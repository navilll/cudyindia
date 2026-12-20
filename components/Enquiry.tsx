'use client'
import {useState,useEffect} from 'react'
import {products,getProduct} from '@/lib/catalog'
import {ArrowUpRight} from 'lucide-react'
export default function Enquiry(){
 const [slug,set]=useState(''),[status,update]=useState(''),[id,done]=useState('')
 useEffect(()=>{const s=new URLSearchParams(location.search).get('product')||'';if(getProduct(s))set(s)},[])
 const p=getProduct(slug)
 return <section className="container inquiry"><div><span className="overline">Cudy India / Contact</span><h1>Talk to us.</h1><p>Ask about pricing, availability, compatibility or setup.</p>{p&&<div className="selection">{p.images[0]&&<img src={p.images[0]} alt=""/>}<strong>{p.title}</strong></div>}</div>
 {id?<div role="status"><h2>Enquiry received</h2><p>Reference {id}</p><button className="button primary" onClick={()=>{done('');update('')}}>Send another enquiry</button></div>:
 <form onSubmit={async e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));update('Sending…')
 try{const res=await fetch('/api/enquiries/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
 if(!res.ok){update(res.status===429?'Please wait a minute before retrying.':'Please check the details and try again.');return}
 done((await res.json()).id)}catch{update('Unable to send. Check your connection and retry.')}
 }}>
 <label>Product<select name="product" value={slug} onChange={e=>set(e.target.value)}><option value="">General enquiry</option>{products.map(x=><option key={x.slug} value={x.slug}>{x.model} — {x.name}</option>)}</select></label>
 <label>Your name<input name="name" required maxLength={100} autoComplete="name"/></label>
 <label>Email address<input name="email" type="email" required maxLength={200} autoComplete="email"/></label>
 <label>Phone (optional)<input name="phone" type="tel" maxLength={24} autoComplete="tel"/></label>
 <input hidden name="website" autoComplete="off"/>
 <label>How can we help?<textarea name="message" rows={5} required maxLength={2500}/></label>
 <small>We store your contact details and message to respond to this enquiry.</small>
 <button disabled={status==='Sending…'} className="button primary">Send enquiry <ArrowUpRight size={18}/></button><span role="status">{status}</span></form>}</section>
}
