import { readFileSync, writeFileSync, existsSync } from 'node:fs';

for (const file of ['dist/sitemap-index.xml', 'dist/sitemap-0.xml']) {
  if (!existsSync(file)) continue;
  let xml = readFileSync(file, 'utf8');
  if (!xml.includes('xml-stylesheet')) {
    xml = xml.replace(
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<?xml version="1.0" encoding="UTF-8"?><?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>'
    );
    writeFileSync(file, xml, 'utf8');
  }
}
console.log('Injected sitemap.xsl stylesheet into dist sitemaps.');
