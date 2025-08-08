const express = require('express')
const app = express()
const port = 3000

const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/')
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  }
})

const upload = multer({ storage: storage, 
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/
    const mimetype = filetypes.test(file.mimetype)
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase()) 
  
      // Si ambos, tipo MIME y extensión del archivo, son permitidos, acepta el archivo.
    if (mimetype && extname) {
    return cb(null, true);
    }

    // Si el archivo no es permitido, devuelve un error.
    cb('Error: Tipo de archivo no soportado')
  },

  // Define límites para el archivo, como el tamaño máximo en bytes.
  limits: { fileSize: 1000000 } // 1MB
})


app.post('/upload', upload.single('archivo'), (req, res) => {
    res.send('Archivo subido con éxito')
});

// Define una ruta POST para subir múltiples archivos. La URL de la ruta es "/uploads".
app.post('/uploads', 

    // Middleware de Multer para manejar la subida de múltiples archivos.
    // upload.array('archivos', 10): Indica que se pueden subir hasta 10 archivos con el nombre de campo 'archivos'
    upload.array('archivos', 10),

    // Callback que se ejecuta después de que Multer procesa los archivos subidos.
    (req, res) => {

        // Envía una respuesta al cliente indicando que los archivos se han subido con éxito.
        res.send('Archivos subidos con éxito')
    }
)

app.listen(port, () => {
  console.log(`Corriendo en puerta ${port}`);
});