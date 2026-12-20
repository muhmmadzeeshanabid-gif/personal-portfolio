import fs from 'node:fs';
const links=JSON.parse(fs.readFileSync('src/cvLinks.json','utf8'));
const svg=fs.readFileSync('public/cv-preview.svg').toString('base64');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const markup=links.map(({url,name,style})=>{
  if(new URL(url).protocol!=='https:') throw Error('Expected HTTPS');
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name)} (new tab)" style="${Object.entries(style).map(([k,v])=>k+':'+v).join(';')}"></a>`;
}).join('\n');
fs.writeFileSync('public/Zeeshan-Abid-CV.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Muhammad Zeeshan Abid — Frontend Web Developer</title>
<style>body{margin:0;background:#eee}main{position:relative;max-width:920px;background:white;margin:0 auto}img{width:100%;display:block}a{position:absolute}a:hover,a:focus-visible{outline:2px solid #444;background:#0001}@page{size:letter;margin:0}@media print{body{background:white}main{width:100%}}</style>
</head><body><main><img alt="Muhammad Zeeshan Abid — Frontend Web Developer CV" src="data:image/svg+xml;base64,${svg}">${markup}</main></body></html>`);
