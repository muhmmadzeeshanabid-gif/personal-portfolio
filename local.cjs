const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.webp':'image/webp','.pdf':'application/pdf','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.ico':'image/x-icon'}
const server=http.createServer((req,res)=>{
 const route=req.url.split('?')[0]
 if(!/^\/(assets\/)?[a-zA-Z0-9_.-]*$/.test(route))return res.writeHead(404).end()
 const f=path.join(__dirname,'dist',route==='/'?'index.html':route)
 const type=types[path.extname(f)]
 if(!type)return res.writeHead(404).end()
 fs.readFile(f,(err,data)=>err?res.writeHead(404).end():res.writeHead(200,{'Content-Type':type}).end(data))
})
server.listen(4173,'127.0.0.1',()=>{
 console.log('http://127.0.0.1:4173/  -  Press Ctrl+C to stop')
 if(process.platform==='win32')require('node:child_process').exec('start http://127.0.0.1:4173/')
})
