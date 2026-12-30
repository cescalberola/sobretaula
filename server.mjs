import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {networkInterfaces} from 'node:os'
const server=http.createServer(async(req,res)=>{
 const send=(status,body,type='text/plain')=>{res.writeHead(status,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(body)}
 try{
 if(!['/','/index.html'].includes(req.url))return send(404,'')
 send(200,await readFile(new URL('index.html',import.meta.url)),'text/html')
 }catch{send(500,'No s’ha pogut obrir Sobretaula')}
})
server.listen(8787,process.argv.includes('--local')?'127.0.0.1':'0.0.0.0',()=>{
 console.log('Sobretaula · http://localhost:8787 · Ctrl+C per a parar')
 if(!process.argv.includes('--local'))for(const n of Object.values(networkInterfaces()).flat())if(!n.internal&&n.family==='IPv4')console.log('Tauleta · http://'+n.address+':8787')
})
