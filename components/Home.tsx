'use client';

import Link from 'next/link';
import {useState,useRef,useLayoutEffect} from 'react';
import gsap from 'gsap';
import {ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,Wifi,Network,Headphones,House,Building2,Monitor,Globe,Quote,Radio,Router,Search,Download,Settings2,ShieldCheck} from 'lucide-react';
import {groups, getProduct, products, productPath, categoryPath} from '@/lib/catalog';
import ProductCard from './ProductCard';
import ProductImage from './ProductImage';
import HeroCarousel from './HeroCarousel';

const featuredSets=[
 {label:'Featured',slugs:['wr11000-1-0','m11000-1-0','p4-1-0','ap6500-1-0','cs700-1-0','wr6500h-1-0','wr3000-1-0','m3000-1-0']},
 {label:'Home Network',slugs:['wr21000-1-0','wr11000-1-0','m11000-1-0','p4-1-0','wr6500h-1-0','m3000-1-0','wr3000-1-0','wr3600h-1-0']},
 {label:'Business Network',group:'business-network'},
 {label:'ISP Network',group:'isp-network'},
 {label:'PC Accessories',group:'pc-accessories'},
];
const stories=[
 {quote:'A single mesh network can make switching between rooms feel effortless — whether you are streaming, gaming or working from home.',label:'Connected home',by:'Illustrative home use case',icon:House},
 {quote:'Centralized networking makes it easier to keep a growing office’s access points and connected devices organized.',label:'Smarter workplace',by:'Illustrative business use case',icon:Building2},
 {quote:'Flexible 4G and 5G connectivity can help keep remote locations connected where wired broadband is unavailable.',label:'Always within reach',by:'Illustrative connectivity use case',icon:Radio}
];

function Heading({title,description,href,link='Explore all'}:{title:string;description?:string;href?:string;link?:string}) {
 return <div className="section-heading modern-heading"><div><h2>{title}</h2>{description&&<p>{description}</p>}</div>{href&&<Link href={href} className="shop-view-link">{link}<ArrowUpRight size={17}/></Link>}</div>
}
const categories=[
 ...groups[0].categories.map(c=>({c,g:groups[0]})),
 ...groups[1].categories.map(c=>({c,g:groups[1]})),
];
const technologies=[
 {name:'Wi-Fi 7',subtitle:'Next-generation Wi-Fi',icon:Wifi,query:'Wi-Fi 7',tone:'blue'},
 {name:'Wi-Fi 6',subtitle:'Connected everyday',icon:Router,query:'Wi-Fi 6',tone:'mint'},
 {name:'Mesh Wi-Fi',subtitle:'Seamless roaming',icon:Network,query:'Mesh',tone:'peach'},
 {name:'4G / 5G',subtitle:'Mobile broadband',icon:Radio,href:'/home-network/4g-5g-wi-fi-routers/',tone:'violet'},
];

export default function Home(){
 const [tab,setTab]=useState(0),[story,setStory]=useState(0);
 const track=useRef<HTMLDivElement>(null), storyRef=useRef<HTMLDivElement>(null);
 const categoryTrack=useRef<HTMLDivElement>(null);
 const groupIcons=[House,Monitor,Building2,Globe];
 const selected=featuredSets[tab];
 const currentProducts=selected.slugs?selected.slugs.map(s=>getProduct(s)).filter(p=>p!==undefined):products.filter(p=>p.groups.includes(selected.group!)&&p.images.length).slice(0,12);
 const currentStory=stories[story];const StoryIcon=currentStory.icon;
 useLayoutEffect(()=>{
  const el=track.current;if(!el)return;el.scrollLeft=0;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const context=gsap.context(()=>{gsap.fromTo(el.children,{opacity:0,y:12},{opacity:1,y:0,duration:.45,stagger:.045,ease:'power2.out'});},el);
  return ()=>context.revert();
 },[tab]);
 useLayoutEffect(()=>{
   if(!storyRef.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const context=gsap.context(()=>{gsap.fromTo(storyRef.current,{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:'power2.out'});},storyRef.current);
   return ()=>context.revert();
 },[story]);
 const scrollProducts=(dir:number)=>{const el=track.current;if(!el)return;const card=el.querySelector('.product-card') as HTMLElement|null;const distance=(card?.getBoundingClientRect().width||280)+16;const motion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;el.scrollBy({left:distance*dir,behavior:motion?'auto':'smooth'});};
 return <>
  <HeroCarousel/>
  <section className="container quick-range" aria-label="Product families"><div className="quick-range-grid">{groups.map((g,i)=>{const Icon=groupIcons[i];return <Link key={g.slug} href={'/'+g.slug+'/'}><span className="range-icon"><Icon size={23} strokeWidth={1.7}/></span><div><strong>{g.name}</strong><span>{['Routers, mesh & more','Docks & video capture','Enterprise connectivity','Carrier solutions'][i]}</span></div><ArrowUpRight size={18} className="range-arrow"/></Link>})}</div></section>
  <section className="section container modern-categories"><Heading title="Explore by category" description="Find the right device for your connection." href="/products/" link="View all categories"/>
   <div className="category-round-wrap"><div className="category-round-track" ref={categoryTrack}>{categories.map(({c,g})=><Link className="category-round" key={g.slug+c.slug} href={categoryPath(g,c)}><div className="category-round-media"><ProductImage src={c.image||getProduct(c.products[0])?.images[0]} alt={c.name}/></div><div className="category-round-info"><h3>{c.name}</h3><span>{c.products.length} products</span></div></Link>)}</div></div>
  </section>
  {/* New section 1: collection promotions */}
  <section className="container modern-promos" aria-label="Discover networking collections">
   <Link href="/business-network/" className="promo-collection promo-business"><div className="promo-copy"><span>BUSINESS WI-FI</span><h3>Power your<br/>workplace.</h3><span className="promo-action">Explore business <ArrowUpRight size={16}/></span></div><img src="/images/hero/business.webp" alt="Cudy business network equipment" loading="lazy"/></Link>
   <Link href="/pc-accessories/" className="promo-collection promo-pc"><div className="promo-copy"><span>DESK ESSENTIALS</span><h3>More ports.<br/>More possibilities.</h3><span className="promo-action">Explore accessories <ArrowUpRight size={16}/></span></div><img src="/images/hero/pc.webp" alt="Cudy USB hubs and docks" loading="lazy"/></Link>
   <Link href="/business-network/industrial-routers/" className="promo-collection promo-industrial"><div className="promo-copy"><span>INDUSTRIAL NETWORK</span><h3>Reliable in<br/>tough places.</h3><span className="promo-action">Explore industrial <ArrowUpRight size={16}/></span></div><img src="/images/hero/industrial.webp" alt="Industrial networking routers" loading="lazy"/></Link>
  </section>
  <section className="section modern-featured"><div className="container"><Heading title="Featured hardware" description="Browse selected models from across the Cudy catalogue." href="/products/" link="View all products"/>
   <div className="featured-toolbar"><div className="featured-tabs" role="tablist" aria-label="Featured product families">{featuredSets.map((set,i)=><button role="tab" aria-selected={tab===i} className={tab===i?'active':''} onClick={()=>setTab(i)} key={set.label}>{set.label}</button>)}</div><div className="carousel-arrows"><button className="round-button" aria-label="Previous products" onClick={()=>scrollProducts(-1)}><ChevronLeft size={20}/></button><button className="round-button" aria-label="Next products" onClick={()=>scrollProducts(1)}><ChevronRight size={20}/></button></div></div>
   <div className="modern-product-track" ref={track} role="tabpanel">{currentProducts.map(product=> <ProductCard product={product} key={product.slug}/>)}</div>
  </div></section>
  <section className="section container modern-spotlight"><div className="mesh-showcase"><div className="mesh-showcase-copy"><span className="slide-kicker"><span className="live-dot"/>Whole-home mesh Wi-Fi</span><h2>Connected.<br/>From room to room.</h2><p>One unified mesh network, built to cover the spaces where you work, play and relax.</p><div className="mesh-specs"><div><Wifi size={25}/><strong>Seamless roaming</strong></div><div><Network size={25}/><strong>Expandable network</strong></div></div><Link href="/home-network/mesh-systems/" className="button primary">Discover mesh systems <ArrowUpRight size={18}/></Link></div><div className="mesh-showcase-media"><span className="mesh-orbit mesh-orbit-one"/><span className="mesh-orbit mesh-orbit-two"/><ProductImage src={getProduct('m11000-1-0')?.images[0]} alt="Cudy M11000 mesh system"/><div className="mesh-media-label"><strong>M11000</strong><span>Tri-band Mesh Wi-Fi 7</span></div></div></div></section>
  {/* New section 2: technology-led shopping */}
  <section className="container modern-tech"><Heading title="Choose your connection" description="Explore products by networking technology."/><div className="tech-grid">{technologies.map(t=>{const Icon=t.icon;return <Link key={t.name} href={t.href||'/products/?q='+encodeURIComponent(t.query!)} className={'tech-card tech-'+t.tone}><div className="tech-icon"><Icon size={29} strokeWidth={1.8}/></div><div><h3>{t.name}</h3><p>{t.subtitle}</p></div><ArrowUpRight size={20}/></Link>})}</div></section>
  <section className="section container modern-applications"><Heading title="Solutions for every network" description="Find networking built for your environment."/><div className="solution-tiles">
    {[{title:'Business Network',slug:'business-network',image:getProduct('ap6500-1-0')?.images[0],desc:'Access points, gateways & enterprise switching',color:'business'},{title:'ISP Network',slug:'isp-network',image:getProduct('p4-1-0')?.images[0],desc:'xPON, CPE & service-provider solutions',color:'isp'},{title:'PC Accessories',slug:'pc-accessories',image:getProduct('cs700-1-0')?.images[0],desc:'USB-C docks, hubs & video capture',color:'pc'}].map(t=><Link href={'/'+t.slug+'/'} className={'solution-tile solution-'+t.color} key={t.slug}><div className="solution-tile-copy"><h3>{t.title}</h3><p>{t.desc}</p><span className="shop-view-link">Explore range <ArrowUpRight size={16}/></span></div><div className="solution-tile-media"><ProductImage src={t.image} alt={t.title}/></div></Link>)}
  </div></section>
  {/* New section 3: extended discovery */}
  <section className="section more-products"><div className="container"><Heading title="Complete your setup" description="Upgrade your setup with selected connectivity essentials." href="/products/" link="Explore catalogue"/><div className="more-grid">{['wr21000-1-0','wr3600h-1-0','gs1028ps2-4-0','cs700-1-0','m3000-1-0'].map(s=>{const product=getProduct(s);return product?<ProductCard key={s} product={product}/>:null})}</div></div></section>
  <section className="section modern-stories"><div className="container modern-story-layout"><div><span className="overline">CONNECTED EXPERIENCES</span><h2>Technology that fits real life.</h2><p>Explore how different networking setups can support everyday connections.</p><div className="carousel-arrows"><button className="round-button" aria-label="Previous experience" onClick={()=>setStory((story+stories.length-1)%stories.length)}><ChevronLeft size={20}/></button><button className="round-button" aria-label="Next experience" onClick={()=>setStory((story+1)%stories.length)}><ChevronRight size={20}/></button></div></div><div className="modern-story" ref={storyRef}><Quote size={38} strokeWidth={1.4}/><blockquote>{currentStory.quote}</blockquote><div className="modern-story-person"><span className="story-icon"><StoryIcon size={24}/></span><div><strong>{currentStory.label}</strong><small>{currentStory.by}</small></div><span className="story-index">{story+1} / {stories.length}</span></div></div></div></section>
  <section className="container modern-support"><div className="support-service-grid">{[{icon:Headphones,title:'Product Support',copy:'Find help with your Cudy device',href:'/support/'},{icon:Download,title:'Technical enquiries',copy:'Request a manual or firmware',href:'/contact/'},{icon:Search,title:'Product Finder',copy:'Search by model or technology',href:'/products/'},{icon:ShieldCheck,title:'About Cudy',copy:'Learn about our product catalogue',href:'/about-us/'}].map(({icon:Icon,title,copy,href})=><Link key={title} href={href}><Icon size={28} strokeWidth={1.6}/><div><strong>{title}</strong><span>{copy}</span></div><ArrowUpRight size={17}/></Link>)}</div></section>
 </>
}
