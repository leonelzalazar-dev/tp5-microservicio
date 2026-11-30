// ms-catalogo/app.js
const express = require('express');
const app = express();
const PORT = 3000;

// Base de datos simulada (Consigna 2.2)
const libros = [
    { id: "1", titulo: "El Señor de los Anillos", stock: 5 },
    { id: "2", titulo: "Cien años de soledad", stock: 0 }, // Sin stock para probar errores
    { id: "3", titulo: "1984", stock: 2 }
];

// Ruta GET /api/libros/:id (Consigna 2.3 y 2.4)
app.get('/api/libros/:id', (req, res) => {
    const idBuscado = req.params.id;
    const libro = libros.find(l => l.id === idBuscado);

    if (libro && libro.stock > 0) {
        // El libro existe y tiene stock
        res.status(200).json(libro);
    } else {
        // No existe o no tiene stock
        res.status(404).json({ mensaje: "El libro no existe o no tiene stock disponible." });
    }
});

app.listen(PORT, () => {
    console.log(`Microservicio de CATÁLOGO escuchando en el puerto ${PORT}`);
});