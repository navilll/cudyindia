import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = process.cwd();
const data = JSON.parse(fs.readFileSync(path.join(root, 'lib/catalog.json'), 'utf8'));
const report = JSON.parse(fs.readFileSync(path.join(root, 'lib/import-report.json'), 'utf8'));
const ids = new Set(data.products.map(p => p.slug));
assert.equal(ids.size, data.products.length, 'Duplicate product route');
assert.equal(data.groups.length, 4, 'Incorrect navigation group count');
assert.equal(data.groups[0].categories.length, 5, 'Home categories mismatch');
assert.equal(data.groups[1].categories.length, 2, 'PC categories mismatch');
for (const handle of report.excludedHandles) assert(!ids.has(handle), 'Excluded network adapter: '+handle);
const paths = new Set();
for (const p of data.products) for (const image of p.images) paths.add(image);
for (const g of data.groups) for (const c of g.categories) {
  assert.equal(new Set(c.products).size, c.products.length, 'Duplicate category product: '+c.slug);
  for (const id of c.products) assert(ids.has(id), 'Unknown product: '+id);
  if (c.image) paths.add(c.image);
}
for (const img of paths) assert(fs.existsSync(path.join(root, 'public', img.slice(1))), 'Missing asset: '+img);
assert(fs.existsSync(path.join(root, 'public/images/hero/logo.webp')), 'Missing logo');
console.log('Catalogue validated:', ids.size, 'unique products,', data.groups.reduce((n,g)=>n+g.categories.length,0), 'categories,', paths.size, 'local product and category images.');
console.log('Products without manufacturer photos:', data.products.filter(p=>!p.images.length).length);
