'use client';

import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Wifi, Check } from 'lucide-react';
import gsap from 'gsap';
import { getProduct, productPath } from '@/lib/catalog';
import ProductImage from './ProductImage';

const slides = [
 { label: 'Wi-Fi 7 · Tri-band mesh', headline: ['Wi-Fi 7.', 'Full speed.'], description: 'Four 2.5G ports and three Wi-Fi bands for gaming, streaming and working from home.', slug: 'wr11000-1-0', model: 'WR11000', color: 'ice', specs: ['Tri-band Wi-Fi 7', '2.5G connectivity', 'Mesh ready'] },
 { label: 'Whole-home mesh', headline: ['One home.', 'One Wi-Fi.'], description: 'A powerful mesh network to keep your home connected, room to room.', slug: 'm11000-1-0', model: 'M11000', color: 'sage', specs: ['Tri-band mesh', '2.5G Ethernet', 'Whole-home coverage'] },
 { label: '5G + Wi-Fi 6', headline: ['Go wireless.', 'Go 5G.'], description: 'Fast mobile broadband and dependable Wi-Fi in one flexible device.', slug: 'p4-1-0', model: 'P4', color: 'sand', specs: ['5G SA/NSA', 'AX3000 Wi-Fi 6', 'Flexible setup'] },
] as const;

export default function HeroCarousel() {
 const [active, setActive] = useState(0);
 const [hovered, setHovered] = useState(false);
 const [focused, setFocused] = useState(false);
 const [autoplay, setAutoplay] = useState(true);
 const [reduced, setReduced] = useState(false);
 const stageRef = useRef<HTMLDivElement>(null);
 const progressRef = useRef<HTMLSpanElement>(null);
 const prevRef = useRef<number>(-1);
 const directionRef = useRef(1);
 const move = useCallback((next: number, direction = 1) => {
   directionRef.current = direction;
   setActive(current => (next === current ? current : (next + slides.length) % slides.length));
 }, []);
 useEffect(() => {
   const media = window.matchMedia('(prefers-reduced-motion: reduce)');
   const change = () => setReduced(media.matches);
   change(); media.addEventListener('change', change);
   return () => media.removeEventListener('change', change);
 }, []);
 useLayoutEffect(() => {
   const stage = stageRef.current;
   if (!stage) return;
   const elements = Array.from(stage.querySelectorAll<HTMLElement>('.shop-slide'));
   const target = elements[active];
   const previous = prevRef.current >= 0 ? elements[prevRef.current] : undefined;
   const direction = directionRef.current;
   prevRef.current = active;
   const context = gsap.context(() => {
     gsap.killTweensOf(elements);
     gsap.set(elements, { autoAlpha: 0, zIndex: 0 });
     gsap.set(target, { zIndex: 2 });
     if (reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
       gsap.set(target, { autoAlpha: 1 });
       return;
     }
     const tl = gsap.timeline({defaults:{ease:'power3.out'}});
     if (previous && previous !== target) {
       gsap.set(previous, { autoAlpha: 1, zIndex: 1 });
       tl.to(previous,{autoAlpha:0,duration:.42},0);
     }
     tl.fromTo(target,{autoAlpha:0},{autoAlpha:1,duration:.65},0)
       .fromTo(target.querySelectorAll('.slide-copy > *'),{y:22,autoAlpha:0},{y:0,autoAlpha:1,stagger:.08,duration:.68},.08)
       .fromTo(target.querySelector('.slide-product'),{x:direction*48,scale:.92,autoAlpha:0},{x:0,scale:1,autoAlpha:1,duration:1},.02)
       .fromTo(target.querySelector('.slide-model-label'),{y:12,autoAlpha:0},{y:0,autoAlpha:1,duration:.6},.28);
   },stage);
   return () => context.revert();
 }, [active,reduced]);
 useEffect(() => {
   const bar = progressRef.current;
   if (!bar) return;
   gsap.set(bar,{scaleX:0});
   if (hovered || focused || !autoplay || reduced) return;
   const tween = gsap.to(bar,{scaleX:1,duration:7,ease:'none',onComplete:()=>move(active+1,1)});
   return () => { tween.kill(); };
 },[active,hovered,focused,autoplay,reduced,move]);
 return <section className="shop-hero" aria-label="Featured Cudy products">
   <div className="hero-store-grid">
     <div className="shop-carousel" role="region" aria-roledescription="carousel" aria-label="Featured product banners" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false)}}>
       <div className="shop-stage" ref={stageRef}>
        {slides.map((s,i)=>{const product=getProduct(s.slug); return <article className={'shop-slide slide-'+s.color} key={s.slug} data-active={i===active} aria-hidden={i!==active} inert={i!==active}>
          <div className="slide-copy">
           <span className="slide-kicker"><span className="live-dot"/>{s.label}</span>
           <h1>{s.headline.map(line=><span key={line}>{line}</span>)}</h1>
           <p>{s.description}</p>
           <div className="slide-cta"><Link href={product?productPath(product):'/products/'} className="button primary">Explore {s.model}<ArrowUpRight size={17}/></Link><Link href="/home-network/" className="slide-text-link">View collection <ArrowRight size={17}/></Link></div>
           <div className="slide-specs">{s.specs.map(spec=><span key={spec}><Check size={14}/>{spec}</span>)}</div>
          </div>
          <div className="slide-visual">
           <div className="slide-aura"/>
           <div className="slide-circle circle-outer"/><div className="slide-circle circle-inner"/>
           <div className="slide-base"/>
           <div className="slide-product"><ProductImage src={product?.images[0]} alt={product?.title||s.model} loading={i===0?'eager':'lazy'}/></div>
           <div className="slide-model-label"><Wifi size={18}/><div><span>{s.label}</span><strong>{s.model}</strong></div></div>
          </div>
        </article>})}
       </div>
       <div className="shop-slider-controls">
         <div className="slider-dots">{slides.map((s,i)=><button key={s.slug} aria-label={'Show '+s.model} aria-current={i===active} className={i===active?'on':''} onClick={()=>move(i,i>active?1:-1)} />)}</div>
         <div className="slider-progress"><span ref={progressRef}/></div>
         <span className="slider-count" aria-live="polite">{String(active+1).padStart(2,'0')} / {String(slides.length).padStart(2,'0')}</span>
         <button aria-label="Previous slide" onClick={()=>move(active-1,-1)} className="slider-control"><ChevronLeft size={19}/></button>
         <button aria-label={autoplay?'Pause autoplay':'Resume autoplay'} onClick={()=>setAutoplay(v=>!v)} className="slider-control">{autoplay?<Pause size={15}/>:<Play size={15}/>}</button>
         <button aria-label="Next slide" onClick={()=>move(active+1,1)} className="slider-control"><ChevronRight size={19}/></button>
       </div>
     </div>
   </div></section>
}
