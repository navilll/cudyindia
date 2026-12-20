import Link from 'next/link';
export default function NotFound(){return <section className="container section empty-state"><h1>Page not found</h1><p>The product or page may have moved.</p><Link href="/products/" className="button primary">Browse all products</Link></section>}
