import {notFound} from 'next/navigation';
import Link from 'next/link';
import {ArrowRight,ArrowUpRight} from 'lucide-react';
import {groups,getGroup,groupProducts,categoryPath,getProduct} from '@/lib/catalog';
import {ispGuides} from '@/lib/isp';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductImage from '@/components/ProductImage';
import CatalogGrid from '@/components/CatalogGrid';
export function generateStaticParams(){return groups.map(g=>({group:g.slug}))}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{group:string}>}){const g=getGroup((await params).group);return {title:g?.name||'Products'}}
const descriptions:Record<string,string>={'home-network':'Power every room with faster, more reliable connectivity.','pc-accessories':'Make every port and every connection count.','business-network':'Reliable network infrastructure for organizations of every size.','isp-network':'Flexible connectivity solutions for broadband service providers.'};
export default async function GroupPage({params}:{params:Promise<{group:string}>}){const g=getGroup((await params).group);if(!g)notFound();const items=groupProducts(g);return <><Breadcrumbs items={[{name:g.name}]}/><section className="catalog-hero"><div className="container"><div><span className="overline">CUDY INDIA</span><h1>{g.name}</h1><p>{descriptions[g.slug]}</p><span className="catalog-hero-count">{items.length} products · {g.categories.length} categories</span></div><ProductImage src={g.categories[0].image||getProduct(g.categories[0].products[0])?.images[0]} alt={g.name}/></div></section><section className="container group-categories"><h2>Browse categories</h2><div className="group-category-grid">{g.categories.map(c=><Link className="category-card" href={categoryPath(g,c)} key={c.slug}><div className="category-image"><ProductImage src={c.image||getProduct(c.products[0])?.images[0]} alt={c.name}/></div><div><h3>{c.name}</h3><span>{c.products.length} products</span></div><span className="category-arrow"><ArrowRight size={17}/></span></Link>)}</div></section>{g.slug==='isp-network'&&<section className="container isp-guides"><h2>ISP solutions</h2><div className="guide-grid">{ispGuides.map(s=><Link href={'/isp-network/'+s.slug+'/'} key={s.slug}><h3>{s.title}</h3><p>{s.description}</p><span className="text-link">Explore solution <ArrowUpRight size={15}/></span></Link>)}</div></section>}<CatalogGrid items={items} group={g}/></>}
