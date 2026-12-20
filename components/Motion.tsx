'use client'
import {useEffect} from 'react'
import {usePathname} from 'next/navigation'
import gsap from 'gsap'
export default function Motion(){
 const path=usePathname()
 useEffect(()=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 io.unobserve(e.target)
 gsap.fromTo(e.target,{y:24,opacity:0},{y:0,opacity:1,duration:.65,ease:'power3.out',clearProps:'transform,opacity'})
 }),{threshold:.04})
 document.querySelectorAll('.modern-heading,.mesh-showcase,.promo-collection,.tech-card,.solution-tile,.detail-copy,.inquiry form').forEach(el=>io.observe(el))
 return ()=>io.disconnect()
 },[path])
 return null
}
