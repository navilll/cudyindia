import type {MetadataRoute} from 'next';
import {groups,products} from '@/lib/catalog';
import {ispGuides} from '@/lib/isp';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{
 const base='https://cudyindia.com';
 const urls=['/','/products/','/support/','/contact/','/about-us/',...groups.flatMap(g=>['/'+g.slug+'/',...g.categories.map(c=>'/'+g.slug+'/'+c.slug+'/')]),...ispGuides.map(c=>'/isp-network/'+c.slug+'/'),...products.map(p=>'/products/'+p.slug+'/')];
 return urls.map(path=>({url:base+path,changeFrequency:path==='/'?'weekly':'monthly',priority: path==='/' ? 1 : path.startsWith('/products/') ? 0.6 : 0.8}));
}
