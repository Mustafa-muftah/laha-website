// npm i && node build.js  → writes ../index.html and ../js/hero3d.js
const fs=require('fs'),a=require('@iconify-json/solar/icons.json').icons,b=require('@iconify-json/simple-icons/icons.json').icons,l=require('@iconify-json/lucide/icons.json').icons;
fs.writeFileSync(__dirname+'/../index.html',fs.readFileSync(__dirname+'/page.html','utf8').replace(/\{\{([\w:-]+)\}\}/g,(_,k)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${(k.startsWith('lucide:')?l[k.slice(7)]:a[k]||b[k]).body}</svg>`));
require('esbuild').buildSync({entryPoints:[__dirname+'/hero3d.js'],outfile:__dirname+'/../js/hero3d.js',bundle:true,minify:true,format:'esm',legalComments:'eof'});
