import {readFile} from 'node:fs/promises'
import {notFound} from 'next/navigation';
import {products,getProduct,getGroup} from '@/lib/catalog';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductDetail from '@/components/ProductDetail';
import ProductCard from '@/components/ProductCard';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export const dynamicParams=false;
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const p=getProduct((await params).slug);return {title:p?.title||'Product',description:p?.description,openGraph:p?{images:p.images.slice(0,1)}:undefined}}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const p=getProduct((await params).slug);if(!p)notFound();const g=getGroup(p.groups[0]);const related=products.filter(x=>x.slug!==p.slug&&x.categories.includes(p.categories[0])&&x.images.length>0).slice(0,4);return <><Breadcrumbs items={[{name:g?.name||'Products',href:g?'/'+g.slug+'/':'/products/'},{name:p.model}]}/><ProductDetail product={p} data={JSON.parse(await readFile(process.cwd()+"/lib/details/"+p.slug+".json","utf8"))}/>{related.length>0&&<section className="container section related"><div className="section-heading"><div><span className="overline">YOU MAY ALSO LIKE</span><h2>Related products</h2></div></div><div className="catalog-product-grid">{related.map(x=><ProductCard key={x.slug} product={x}/>)}</div></section>}</>}
