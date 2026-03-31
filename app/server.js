const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

let medicamentos = [
  { id: 1, nombre: 'Paracetamol', precio: 150, stock: 100 },
  { id: 2, nombre: 'Ibuprofeno', precio: 200, stock: 50 }
];
let siguienteId = 3;

app.post('/api/login', (req, res) => {
  const { usuario, clave } = req.body;
  if (usuario === 'farmacia_salud' && clave === '20242525') {
    res.json({ ok: true, mensaje: 'Bienvenido' });
  } else {
    res.status(401).json({ ok: false, mensaje: 'Usuario o clave incorrectos' });
  }
});

app.get('/api/medicamentos', (req, res) => {
  res.json(medicamentos);
});

app.post('/api/medicamentos', (req, res) => {
  const { nombre, precio, stock } = req.body;
  
  if (!nombre || nombre.length < 3) {
    return res.status(400).json({ error: 'El nombre debe tener al menos 3 letras' });
  }
  if (nombre.length > 35) {
    return res.status(400).json({ error: 'El nombre es muy largo, maximo 35' });
  }
  if (!precio || precio <= 0) {
    return res.status(400).json({ error: 'El precio debe ser mayor a 0' });
  }
  if (precio > 50000) {
    return res.status(400).json({ error: 'Precio muy alto' });
  }
  if (stock === undefined || stock < 0) {
    return res.status(400).json({ error: 'El stock no puede ser negativo' });
  }
  if (stock > 1000) {
    return res.status(400).json({ error: 'Stock maximo 1000' });
  }
  
  const nuevo = { id: siguienteId++, nombre, precio, stock };
  medicamentos.push(nuevo);
  res.status(201).json(nuevo);
});

app.put('/api/medicamentos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, precio, stock } = req.body;
  const med = medicamentos.find(m => m.id === id);
  
  if (!med) {
    return res.status(404).json({ error: 'Medicamento no encontrado' });
  }
  if (!nombre || nombre.length < 3) {
    return res.status(400).json({ error: 'Nombre muy corto' });
  }
  if (nombre.length > 35) {
    return res.status(400).json({ error: 'Nombre muy largo' });
  }
  if (!precio || precio <= 0) {
    return res.status(400).json({ error: 'Precio invalido' });
  }
  if (stock < 0) {
    return res.status(400).json({ error: 'Stock no negativo' });
  }
  
  med.nombre = nombre;
  med.precio = precio;
  med.stock = stock;
  res.json(med);
});

app.delete('/api/medicamentos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = medicamentos.findIndex(m => m.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'No existe' });
  }
  
  medicamentos.splice(index, 1);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Servidor en http://localhost:${port}`);
});