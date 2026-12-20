import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import {Product,productPath} from '@/lib/catalog';
import ProductImage from './ProductImage';
export default function ProductCard({product:p}:{product:Product}) {
 return <Link className="product-card modern-product-card" href={productPath(p)}>
  <div className="product-media"><ProductImage src={p.images[0]} alt={p.title}/><span className="product-arrow"><ArrowUpRight size={18}/></span></div>
  <div className="product-card-info"><span className="model">{p.model}</span><h3>{p.name}</h3><span className="product-link">View details <ArrowUpRight size={15}/></span></div>
 </Link>
}
