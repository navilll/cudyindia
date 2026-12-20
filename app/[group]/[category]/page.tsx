import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ArrowRight,ArrowUpRight,CheckCircle2} from 'lucide-react';
import {groups,getGroup,getCategory,categoryProducts,getProduct} from '@/lib/catalog';
import {ispGuides} from '@/lib/isp';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductImage from '@/components/ProductImage';
import CatalogGrid from '@/components/CatalogGrid';
export function generateStaticParams(){return [...groups.flatMap(g=>g.categories.map(c=>({group:g.slug,category:c.slug}))),...ispGuides.map(c=>({group:'isp-network',category:c.slug}))]}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{group:string;category:string}>}){const {group,category}=await params;const g=getGroup(group);return {title:(g&&getCategory(g,category)?.name)||ispGuides.find(s=>s.slug===category)?.title||'Products'}}
export default async function CategoryPage({params}:{params:Promise<{group:string;category:string}>}){const par=await params;const g=getGroup(par.group);if(!g)notFound();const c=getCategory(g,par.category);if(!c){const guide=par.group==='isp-network'?ispGuides.find(s=>s.slug===par.category):null;if(!guide)notFound();return <><Breadcrumbs items={[{name:g.name,href:'/isp-network/'},{name:guide.title}]}/><section className="page-hero"><div className="container"><span className="overline">ISP SOLUTIONS</span><h1>{guide.title}</h1><p>{guide.description}</p><Link className="button primary" href={'/isp-network/'+guide.category+'/'}>View compatible product category <ArrowRight size={18}/></Link></div></section><section className="container section"><h2>Explore deployment considerations</h2><div className="guide-grid">{guide.points.map(point=><div key={point}><CheckCircle2 size={26}/><h3>{point}</h3></div>)}</div><Link href="/contact/" className="text-link">Contact our team <ArrowUpRight size={16}/></Link></section></>}
 return <><Breadcrumbs items={[{name:g.name,href:'/'+g.slug+'/'},{name:c.name}]}/><section className="catalog-hero"><div className="container"><div><span className="overline">{g.name.toUpperCase()}</span><h1>{c.name}</h1><p>Discover the Cudy {c.name.toLowerCase()} range. Compare models and find the right device for your network.</p><span className="catalog-hero-count">{c.products.length} products</span></div><ProductImage src={c.image||getProduct(c.products[0])?.images[0]} alt={c.name}/></div></section><CatalogGrid items={categoryProducts(c)} group={g} activeCategory={c.slug}/></>}
