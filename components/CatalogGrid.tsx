'use client';
import {useEffect,useMemo,useState} from 'react';
import {Search,ChevronLeft,ChevronRight,SlidersHorizontal,PackageSearch} from 'lucide-react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import type {Group,Product} from '@/lib/catalog';
import {categoryPath,groups} from '@/lib/catalog';
export default function CatalogGrid({items,group,activeCategory,global=false}:{items:Product[];group?:Group;activeCategory?:string;global?:boolean}){
 const [q,setQ]=useState(''),[sort,setSort]=useState('default'),[page,setPage]=useState(1),[filter,setFilter]=useState('all');
 useEffect(()=>{if(global)setQ(new URLSearchParams(window.location.search).get('q')||'')},[global]);
 const filtered=useMemo(()=>{let r=items.filter(p=>(!q||[p.title,p.description,p.model,p.tags.join(' ')].join(' ').toLowerCase().includes(q.toLowerCase().trim()))&&(filter==='all'||p.groups.includes(filter)));if(sort==='az')r=[...r].sort((a,b)=>a.title.localeCompare(b.title));if(sort==='za')r=[...r].sort((a,b)=>b.title.localeCompare(a.title));return r},[items,q,sort,filter]);
 const pageSize=20;const totalPages=Math.max(1,Math.ceil(filtered.length/pageSize));const safePage=Math.min(page,totalPages);const visible=filtered.slice((safePage-1)*pageSize,safePage*pageSize);
 function changePage(n:number){setPage(n);document.getElementById('catalog-grid')?.scrollIntoView({behavior:'smooth',block:'start'})}
 return <div className="container catalogue-layout" id="catalog-grid">
 <aside className="catalogue-sidebar"><div className="side-heading"><SlidersHorizontal size={18}/><strong>Categories</strong></div>{group?<><Link className={!activeCategory?'side-link current':'side-link'} href={'/'+group.slug+'/'}>All {group.name}</Link>{group.categories.map(c=><Link key={c.slug} href={categoryPath(group,c)} className={c.slug===activeCategory?'side-link current':'side-link'}>{c.name}<small>{c.products.length}</small></Link>)}</>:<><button className={filter==='all'?'side-link current':'side-link'} onClick={()=>{setFilter('all');setPage(1)}}>All products</button>{groups.map(g=><button key={g.slug} className={filter===g.slug?'side-link current':'side-link'} onClick={()=>{setFilter(g.slug);setPage(1)}}>{g.name}</button>)}</>}</aside>
 <div className="catalogue-content"><div className="catalogue-toolbar"><div className="catalogue-input"><Search size={19}/><input type="search" aria-label="Filter products" value={q} onChange={e=>{setQ(e.target.value);setPage(1)}} placeholder="Search products or models"/></div><label className="sort-label"><span>Sort by</span><select value={sort} onChange={e=>{setSort(e.target.value);setPage(1)}}><option value="default">Featured</option><option value="az">Name: A–Z</option><option value="za">Name: Z–A</option></select></label></div><p className="results-count">{filtered.length} products {q&&<>matching “{q}”</>}</p>
 {visible.length?<div className="catalog-product-grid">{visible.map(p=><ProductCard key={p.slug} product={p}/>)}</div>:<div className="empty-state"><PackageSearch size={48}/><h2>No products found</h2><p>Try a different search term or clear your filters.</p><button className="button primary" onClick={()=>{setQ('');setFilter('all');setPage(1)}}>Clear filters</button></div>}
 {totalPages>1&&<div className="pagination"><button disabled={safePage===1} onClick={()=>changePage(safePage-1)} aria-label="Previous page"><ChevronLeft size={20}/></button>{Array.from({length:totalPages},(_,i)=>i+1).filter(n=>n===1||n===totalPages||Math.abs(n-safePage)<=2).map((n,i,a)=><span className="page-item" key={n}>{i>0&&n-a[i-1]>1&&<span>…</span>}<button className={n===safePage?'current':''} onClick={()=>changePage(n)}>{n}</button></span>)}<button disabled={safePage===totalPages} onClick={()=>changePage(safePage+1)} aria-label="Next page"><ChevronRight size={20}/></button></div>}
 </div></div>
}
