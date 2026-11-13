const fs=require('node:fs'),assert=require('node:assert/strict');
const rows=JSON.parse(fs.readFileSync('site/collection/collection.json'));
const audit=JSON.parse(fs.readFileSync('tests/collection-reference-audit.json'));
assert.equal(rows.length,194);assert.equal(rows.filter(x=>x.Maker==='Alden').length,42);
const linked=rows.filter(x=>x['Model reference'].startsWith('https:'));assert.equal(linked.length,36);
for(const row of linked){const hit=audit.find(x=>x.url===row['Model reference']);assert(hit);assert.equal(hit.status,'200');assert(hit.title.startsWith('Alden '+hit.model+' '));assert(row['Model / style'].includes(hit.model));assert.match(row['Reference note'],/not the Study in Shell owner/);}
assert.deepEqual(rows,JSON.parse(fs.readFileSync('docs/collection/collection.json')));
assert(fs.readFileSync('site/collection/index.html','utf8').includes('Photos on those linked pages are not the Study in Shell owner'));
console.log('PASS:194 entries;42 Alden;36 verified exact-model links; clear disclaimer; generated data consistent');
