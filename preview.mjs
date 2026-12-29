import http from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
const root=resolve('dist')
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.woff2':'font/woff2'}
http.createServer(async(req,res)=>{
 try{
   let name=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname))
   if(name!==root&&!name.startsWith(root+sep))throw Error()
   if((await stat(name)).isDirectory())name=resolve(name,'index.html')
   let bytes=await readFile(name)
   res.writeHead(200,{'Content-Type':types[extname(name)]||'application/octet-stream'})
   res.end(bytes)
 }catch{res.writeHead(404);res.end('Page not found')}
}).listen(3000,'127.0.0.1',()=>console.log('Open http://127.0.0.1:3000'))
