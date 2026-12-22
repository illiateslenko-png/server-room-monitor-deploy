require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const sensorRoutes = require('./routes/sensors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Тестовий маршрут
app.get('/', (req, res) => {
  res.json({ message: 'Server Room Monitor API is running!' });
});

// Маршрути API
app.use('/api/auth', authRoutes);
app.use('/api/sensors', sensorRoutes);

// Підключення до MongoDB та запуск сервера
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Підключено до MongoDB (serverRoom)');
    app.listen(PORT, () => {
      console.log(`Сервер запущено на http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Помилка підключення до MongoDB:', err.message);
  });