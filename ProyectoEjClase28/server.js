const express = require('express')
const app = express();
const moviesRouter = require('./routes/movies')



app.use(express.json())


// Rutas
app.use('/movies', moviesRouter);

// Servir archivos estáticos de la carpeta uploads
app.use('/uploads', express.static('uploads'));

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})