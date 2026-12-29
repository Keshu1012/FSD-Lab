require('node:http').createServer((req,res) => {
  res.writeHead(200, {'Content-Type':'text/plain; charset=utf-8'})
  res.end('Hello World')
}).listen(3003)
