const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage (substituir por banco de dados em produção)
let places = [
  {
    latitude: -23.550520,
    longitude: -46.633308,
    name: "Avenida Paulista",
    description: "Principal avenida de São Paulo",
    image: null
  },
  {
    latitude: -22.906847,
    longitude: -43.172896,
    name: "Cristo Redentor",
    description: "Monumento icônico do Rio de Janeiro",
    image: null
  }
];

// Routes

// GET - Listar todos os lugares
app.get('/api/places', (req, res) => {
  res.json(places);
});

// GET - Buscar um lugar específico
app.get('/api/places/:lat/:lng', (req, res) => {
  const { lat, lng } = req.params;
  const place = places.find(
    p => p.latitude === parseFloat(lat) && p.longitude === parseFloat(lng)
  );
  
  if (place) {
    res.json(place);
  } else {
    res.status(404).json({ error: 'Place not found' });
  }
});

// POST - Criar ou atualizar um lugar
app.post('/api/places', (req, res) => {
  const { latitude, longitude, name, description, image } = req.body;
  
  if (!latitude || !longitude || !name) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const existingIndex = places.findIndex(
    p => p.latitude === latitude && p.longitude === longitude
  );

  if (existingIndex !== -1) {
    // Atualizar lugar existente
    places[existingIndex] = { latitude, longitude, name, description, image };
    res.json({ message: 'Place updated', place: places[existingIndex] });
  } else {
    // Criar novo lugar
    const newPlace = { latitude, longitude, name, description, image };
    places.push(newPlace);
    res.status(201).json({ message: 'Place created', place: newPlace });
  }
});

// DELETE - Remover um lugar
app.delete('/api/places/:lat/:lng', (req, res) => {
  const { lat, lng } = req.params;
  const initialLength = places.length;
  
  places = places.filter(
    p => !(p.latitude === parseFloat(lat) && p.longitude === parseFloat(lng))
  );

  if (places.length < initialLength) {
    res.json({ message: 'Place deleted' });
  } else {
    res.status(404).json({ error: 'Place not found' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📍 API available at http://localhost:${PORT}/api/places`);
});
