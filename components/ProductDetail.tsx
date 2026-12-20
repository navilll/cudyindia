'use client';
import Link from 'next/link';
import {useState} from 'react';
import {ArrowRight,ArrowUpRight,Download,Globe2,Headphones,CheckCircle,ChevronLeft,ChevronRight} from 'lucide-react';
import {type Product} from '@/lib/catalog';
import ProductImage from './ProductImage';
export default function ProductDetail({product:p,data}:{product:Product;data:{features:string[];sections:Record<string,string[][]>}}){
 const [image,setImage]=useState(0),[tab,setTab]=useState('overview');
 const tags=p.tags.filter(t=>!['Wi-Fi Routers','Mesh Systems'].includes(t));
 return <><section className="container product-detail"><div className="gallery"><div className="gallery-main"><ProductImage key={image} src={p.images[image]} alt={p.title+' — view '+(image+1)} loading="eager"/>{p.images.length>1&&<><button className="gallery-prev" aria-label="Previous image" onClick={()=>setImage((image+p.images.length-1)%p.images.length)}><ChevronLeft/></button><button className="gallery-next" aria-label="Next image" onClick={()=>setImage((image+1)%p.images.length)}><ChevronRight/></button></>}</div>{p.images.length>1&&<div className="gallery-thumbs">{p.images.map((src,i)=><button key={src} onClick={()=>setImage(i)} className={image===i?'selected':''} aria-label={'Product image '+(i+1)}><ProductImage src={src} alt={p.model+' view '+(i+1)}/></button>)}</div>}</div><div className="detail-copy"><span className="overline">CUDY PRODUCT</span><span className="model detail-model">{p.model}</span><h1>{p.name}</h1>{p.description&&<p>{p.description}</p>}
 <ul className="highlights">{(data.features.length?data.features:tags).map((t,i)=><li key={i}><CheckCircle size={16}/>{t}</li>)}</ul>
 <div className="detail-actions"><Link className="button primary" href={'/contact/?product='+p.slug}>Enquire about {p.model} <ArrowRight size={17}/></Link><a className="button secondary" href="#specs">Specifications</a></div></div></section>
 <section className="container techsheet" id="specs"><div className="section-heading"><h2>Technical specifications</h2><button className="button secondary" onClick={()=>window.print()}>Print / Save PDF</button></div>
 <div className="sheet-layout"><aside><strong>{p.model}</strong><p>{p.name}</p><Link className="text-link" href={'/contact/?product='+p.slug}>Ask a technical question <ArrowRight size={16}/></Link></aside><div>
 {Object.entries(data.sections).map(([title,rows])=><details key={title} open><summary>{title}</summary><dl>{rows.map(([k,v],i)=><div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></details>)}
 {!Object.keys(data.sections).length&&<p>Detailed specifications for this revision are unavailable. Send an enquiry to confirm compatibility.</p>}</div></div></section></>
}
