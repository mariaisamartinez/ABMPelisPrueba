//express es una función que contiene un objeto
const express = require('express');
//Instanciación o inicializacion de la funcion express()
//dentro de la variable app
const app = express();
const port = 3000;
const fs = require('fs')

app.use(express.static('public'));

app.get("/inicio", (req, res) => {
    res.send('Hola Mundo! que onda');
});

app.get('/nosotros', (req, res) => {
    res.sendFile(__dirname + '/public/nosotros.html');
})

// app.get("/items", (req, res) => {
//     const getItems = fs.readFileSync( __dirname + '/package.json');
//     res.send(JSON.parse(getItems));
// })
// app.get("/items/:id", (req, res) => {
//     const id = req.params.id;
//     // lógica
// })

app.get('/inicio/:id', (req, res) => {
    const id = req.params.id
    res.send(`Su número de usuario es ${id}`)
})

app.get('/inicio/:id/nombre/:nombre', (req, res) => {
    const nombre = req.params.nombre
    res.send(`Bienvenido ${nombre}`)
})

app.get('/busqueda', (req, res) => {
    const nombre = req.query.nombre
    const apellido = req.query.apellido
    const edad = req.query.edad
    
    if (nombre && apellido && edad) {
        res.send(`Nombre: ${nombre}, Apellido: ${apellido}, Edad: ${edad}`)
    }else{
        res.send(`Por favor, proporciona un nombre, apellido y edad en la query string`)
    }
})
app.listen(port, () => {
console.log(`Example app listening`+`at http://localhost:${port}`);
});
