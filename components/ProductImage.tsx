import { Package } from 'lucide-react';
export default function ProductImage({src,alt,className='',loading='lazy'}:{src?:string;alt:string;className?:string;loading?:'eager'|'lazy'}) {
 return src ? <img className={className} src={src} alt={alt} loading={loading} decoding="async"/> : <div className={'image-placeholder '+className}><Package size={42} strokeWidth={1.25}/><span>Image unavailable</span></div>
}
