import Breadcrumbs from '@/components/Breadcrumbs';
import CatalogGrid from '@/components/CatalogGrid';
import {products} from '@/lib/catalog';
export const metadata={title:'All Products'};
export default function ProductsPage(){return <><Breadcrumbs items={[{name:'All Products'}]}/><section className="page-hero"><div className="container"><span className="overline">PRODUCT CATALOGUE</span><h1>Find your connection.</h1><p>Explore {products.length} Cudy product listings across home, business, ISP and PC accessories.</p></div></section><CatalogGrid items={products} global/></>}
