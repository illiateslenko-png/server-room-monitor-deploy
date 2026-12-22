const express = require('express');
const SensorData = require('../models/SensorData');

const router = express.Router();

// Отримати історію показників: GET /api/sensors
router.get('/', async (req, res) => {
  try {
    const data = await SensorData.find().sort({ createdAt: -1 }).limit(50);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Помилка отримання даних', error: err.message });
  }
});

// Отримати останній показник: GET /api/sensors/latest
router.get('/latest', async (req, res) => {
  try {
    const latest = await SensorData.findOne().sort({ createdAt: -1 });
    if (!latest) {
      return res.status(404).json({ message: 'Даних ще немає' });
    }
    res.json(latest);
  } catch (err) {
    res.status(500).json({ message: 'Помилка отримання даних', error: err.message });
  }
});

// Додати новий показник з датчика: POST /api/sensors
router.post('/', async (req, res) => {
  try {
    const { temperature, humidity, coolingActive } = req.body;

    if (temperature === undefined || humidity === undefined) {
      return res.status(400).json({ message: 'Вкажіть temperature та humidity' });
    }

    let status = 'normal';
    if (temperature >= 30 || humidity >= 70) {
      status = 'critical';
    } else if (temperature >= 25 || humidity >= 60) {
      status = 'warning';
    }

    const newRecord = new SensorData({
      temperature,
      humidity,
      coolingActive: Boolean(coolingActive),
      status,
    });

    await newRecord.save();
    res.status(201).json(newRecord);
  } catch (err) {
    res.status(500).json({ message: 'Помилка збереження даних', error: err.message });
  }
});

// Перемкнути стан охолодження: PATCH /api/sensors/cooling
router.patch('/cooling', async (req, res) => {
  try {
    const { coolingActive } = req.body;

    if (typeof coolingActive !== 'boolean') {
      return res.status(400).json({ message: 'coolingActive має бути true або false' });
    }

    const latest = await SensorData.findOne().sort({ createdAt: -1 });
    if (!latest) {
      return res.status(404).json({ message: 'Немає записів для оновлення' });
    }

    latest.coolingActive = coolingActive;
    await latest.save();

    res.json({
      message: `Охолодження ${coolingActive ? 'увімкнено' : 'вимкнено'}`,
      data: latest,
    });
  } catch (err) {
    res.status(500).json({ message: 'Помилка оновлення охолодження', error: err.message });
  }
});

module.exports = router;