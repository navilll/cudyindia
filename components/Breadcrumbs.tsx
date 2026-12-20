import Link from 'next/link';
import {ChevronRight} from 'lucide-react';
export default function Breadcrumbs({items}:{items:{name:string;href?:string}[]}){return <nav className="breadcrumbs container" aria-label="Breadcrumb"><Link href="/">Home</Link>{items.map((x,i)=><span key={i}><ChevronRight size={14}/>{x.href?<Link href={x.href}>{x.name}</Link>:<span aria-current="page">{x.name}</span>}</span>)}</nav>}
