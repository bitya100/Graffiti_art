
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({
  origin: [
    'http://localhost:5173',
    process.env.FRONTEND_URL
  ].filter(Boolean)
}));

app.use(express.json({ limit: '10mb' }));

// חיבור MongoDB עם שימוש חוזר בחיבור קיים
let connectionPromise = null;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing');
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI)
      .catch(error => {
        connectionPromise = null;
        throw error;
      });
  }

  await connectionPromise;
}

// בדיקת תקינות השרת
app.get('/api/health', async (req, res) => {
  try {
    await connectDB();

    res.json({
      status: 'ok',
      database: 'connected'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: 'error',
      message: 'Server or database connection failed'
    });
  }
});

// נתיב ברירת מחדל
app.get('/', (req, res) => {
  res.json({ message: 'Graffiti website API is running' });
});

module.exports = app;
