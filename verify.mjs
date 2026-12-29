import fs from 'node:fs'
import path from 'node:path'
const root = path.resolve('dist')
const files=fs.readdirSync(root,{recursive:true})
const pages=files.filter(f=>f.endsWith('index.html'))
let count=0
for(const page of pages){
 const content=fs.readFileSync(path.join(root,page),'utf8')
 for (const [,href] of content.matchAll(/(?:src|href)="(\/[^"]*)"/g)){
  const file=path.join(root,decodeURIComponent(href.split('?')[0]))
  if(!fs.existsSync(file))throw Error(page+' references missing '+file)
  count++
 }
}
const panels=JSON.parse(fs.readFileSync('panels.json'))
const catalog=JSON.parse(fs.readFileSync('catalog.json'))
for(const id of [...panels.flat(),...catalog.items.map(x=>x[2])]){
 if(!files.includes('assets/'+id+'.webp')&&!fs.existsSync(path.join(root,'assets',id+'.webp')))throw Error(id)
}
console.log(pages.length,'index pages including 404,',count,'local references,',panels.flat().length,'category tile images verified')
