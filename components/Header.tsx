'use client';

import Link from 'next/link';
import {useState,useEffect} from 'react';
import {ArrowDownRight,ArrowRight,ChevronDown,Menu,Search,X,Globe2,Headphones,LayoutGrid,ArrowUpRight} from 'lucide-react';
import {groups,products,categoryPath,productPath} from '@/lib/catalog';
import ProductImage from './ProductImage';
import {ispGuides} from '@/lib/isp';

export default function Header(){
 const [active,setActive]=useState(''),[mobile,setMobile]=useState(false),[search,setSearch]=useState(false),[q,setQ]=useState('');
 const group=groups.find(g=>g.slug===active);
 const results=q.trim()?products.filter(p=>(p.title+' '+p.model+' '+p.tags.join(' ')).toLowerCase().includes(q.trim().toLowerCase())).slice(0,7):[];
 useEffect(()=>{const fn=(e:KeyboardEvent)=>{if(e.key==='Escape'){setActive('');setSearch(false);setMobile(false)}};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[]);
 function close(){setActive('');setMobile(false);setSearch(false)}
 return <header className="site-header modern-header">
  <div className="topbar"><div className="container topbar-inner"><span>Cudy product catalogue for India</span><div><Globe2 size={14}/><span>India · English</span><Link href="/about-us/">About Us</Link></div></div></div>
  <div className="header-main">
   <div className="container header-inner shop-header-main">
    <Link href="/" className="brand" aria-label="Cudy India home" onClick={close}><img src="/images/hero/logo.webp" alt="Cudy"/><span>INDIA</span></Link>
    <div className="store-search" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setSearch(false)}}>
     <form action="/products/" onSubmit={close} className="store-search-form"><Search size={20}/><input name="q" value={q} onChange={e=>{setQ(e.target.value);setSearch(true);setActive('')}} onFocus={()=>{setSearch(true);setActive('')}} placeholder="Search products, models and technology..." aria-label="Search products"/>{q&&<button type="button" className="search-clear" aria-label="Clear search" onClick={()=>setQ('')}><X size={17}/></button>}<button className="button primary" type="submit">Search</button></form>
     {search&&q.trim()&&<div className="store-search-results"><div className="store-search-result-title">Suggested results</div>{results.length?results.map(p=><Link href={productPath(p)} key={p.slug} onClick={close}><div className="search-result-media"><ProductImage src={p.images[0]} alt=""/></div><span><strong>{p.model}</strong><small>{p.name}</small></span><ArrowUpRight size={17}/></Link>):<p>No models found. Try a different keyword.</p>}<Link href={'/products/?q='+encodeURIComponent(q)} className="search-all" onClick={close}>View all matching products <ArrowRight size={16}/></Link></div>}
    </div>
    <Link className="header-support" href="/contact/" onClick={close}><span className="support-headset"><Headphones size={25} strokeWidth={1.7}/></span><span><small>Need help?</small><strong>Contact us</strong></span><ArrowUpRight size={17}/></Link>
    <div className="header-actions"><button className="icon-button mobile-search-toggle" aria-label="Search products" onClick={()=>{setSearch(!search);setActive('');setMobile(false)}}>{search?<X/>:<Search/>}</button><button className="icon-button mobile-toggle" aria-expanded={mobile} aria-label="Toggle navigation" onClick={()=>{setMobile(!mobile);setSearch(false);setActive('')}}>{mobile?<X/>:<Menu/>}</button></div>
   </div>
   <div className="store-nav-wrap" onMouseLeave={()=>setActive('')}>
    <div className="container store-nav-inner">
     <Link className="all-products-nav" href="/products/" onClick={close}><LayoutGrid size={19}/>All Products<ArrowRight size={15}/></Link>
     <nav className="desktop-nav store-nav" aria-label="Main navigation">
      <Link href="/" onMouseEnter={()=>setActive('')} onClick={close}>Home</Link>
      {groups.map(g=><div className="nav-item" key={g.slug} onMouseEnter={()=>{setActive(g.slug);setSearch(false)}}><button aria-expanded={active===g.slug} className={active===g.slug?'nav-trigger active':'nav-trigger'} onClick={()=>{setActive(v=>v===g.slug?'':g.slug);setSearch(false)}}>{g.name}<ChevronDown size={14}/></button></div>)}
      <Link href="/support/" onMouseEnter={()=>setActive('')} onClick={close}>Support</Link><Link href="/about-us/" onMouseEnter={()=>setActive('')} onClick={close}>About Us</Link><Link href="/contact/" onClick={close}>Contact</Link>
     </nav>
    </div>
    {group&&!mobile&&<div className="mega-menu"><div className="container mega-layout"><div className="mega-intro"><h2>{group.name}</h2><p>Browse Cudy products for your network.</p><Link className="text-link" href={'/'+group.slug+'/'} onClick={close}>View all products <ArrowRight size={17}/></Link></div><div className="mega-grid">{group.categories.map(c=><Link key={c.slug} onClick={close} href={categoryPath(group,c)}><div className="mega-media"><ProductImage src={c.image||products.find(p=>p.slug===c.products[0])?.images[0]} alt=""/></div><span>{c.name}</span><ArrowDownRight size={14}/></Link>)}{group.slug==='isp-network'&&ispGuides.map(c=><Link key={c.slug} onClick={close} href={'/isp-network/'+c.slug+'/'}><Globe2 size={24}/><span>{c.title}</span><ArrowDownRight size={14}/></Link>)}</div></div></div>}
   </div>
   {search&&<div className="search-dropdown mobile-search-panel"><div className="container search-panel"><form action="/products/" onSubmit={close}><Search size={20}/><input name="q" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products or models..." aria-label="Mobile product search"/><button className="button primary" type="submit">Search</button></form>{q.trim()&&<div className="search-results">{results.length?results.map(p=><Link href={productPath(p)} key={p.slug} onClick={close}><ProductImage src={p.images[0]} alt=""/><div><strong>{p.model}</strong><small>{p.name}</small></div><ArrowRight size={17}/></Link>):<p>No products found.</p>}</div>}</div></div>}
   {mobile&&<div className="mobile-menu container"><Link href="/" onClick={close}>Home</Link><Link href="/products/" onClick={close}>All Products</Link>{groups.map(g=><div key={g.slug}><button className="mobile-group" aria-expanded={active===g.slug} onClick={()=>setActive(active===g.slug?'':g.slug)}>{g.name}<ChevronDown size={18}/></button>{active===g.slug&&<div className="mobile-cat"><Link onClick={close} href={'/'+g.slug+'/'}>All {g.name}</Link>{g.categories.map(c=><Link key={c.slug} onClick={close} href={categoryPath(g,c)}>{c.name}</Link>)}{g.slug==='isp-network'&&ispGuides.map(c=><Link key={c.slug} onClick={close} href={'/isp-network/'+c.slug+'/'}>{c.title}</Link>)}</div>}</div>)}<Link onClick={close} href="/support/">Support</Link><Link onClick={close} href="/about-us/">About Us</Link><Link href="/contact/" onClick={close}>Contact</Link></div>}
  </div>
 </header>
}
