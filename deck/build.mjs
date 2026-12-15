// Joins the slides into index.html. Run from anywhere: node deck/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const at = (p) => new URL(p, import.meta.url);
const deck = JSON.parse(readFileSync(at('deck.json'), 'utf8'));
const slides = deck.order.map((id) => readFileSync(at(`slides/${id}.html`), 'utf8').trim()).join('\n\n');
writeFileSync(at('index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${deck.title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600&family=IBM+Plex+Mono:wght@400;600&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<style>
/* page setup: every slide is 1920 x 1080 */
*{margin:0}
body{font:32px/1.2 Inter,sans-serif;counter-reset:page;background:#D9D3C7}
body>section{width:1920px;height:1080px;overflow:hidden;position:relative;isolation:isolate;margin-bottom:24px}
aside{display:none}
p,li,h1,h2,h3,td,th{overflow-wrap:break-word;text-wrap:pretty}
table{width:100%;border-collapse:separate;border-spacing:0}
th,td{text-align:left}
a{color:inherit}
@page{size:1920px 1080px;margin:0}
@media print{body{zoom:1!important;background:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}body>section{margin:0;break-after:page}body>section:last-of-type{break-after:auto}}
</style>
<link rel="stylesheet" href="deck.css">
</head>
<body>
<!-- Made by build.mjs. Edit the files in slides/, not this one. -->
${slides}
<script>
const fit = () => { document.body.style.zoom = document.documentElement.clientWidth / 1920; };
addEventListener('resize', fit); fit();
</script>
</body>
</html>
`);
console.log(`Built index.html with ${deck.order.length} slides`);
