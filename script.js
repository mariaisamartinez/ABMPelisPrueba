// function sumar (a, b){
//     return a+b
// }
// module.exports = sumar

const http = require('http')
const fs = require('fs')
const server = http.createServer((req, res)=>{
    const file = fs.readFileSync( __dirname + '/index.html');
    res.writeHead(200, {
    'Content-Type': 'text/html; charset=UTF-8'
    });
    // res.end('Hola mundo, que lindo estar vivo jeje <p>Que increible poder crear esto!</p>');
    res.end(file);
});
//llamando a la func server
server.listen(3000, () => console.log('Servidor corriendo en puerto http://localhost:3000'
    ));