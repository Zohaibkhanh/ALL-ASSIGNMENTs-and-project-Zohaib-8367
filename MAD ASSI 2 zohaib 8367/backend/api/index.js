// backend/api/index.js
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const serverless = require('serverless-http');

// If your routes are in backend/routes/..., these relative imports will work
const productRoutes = require('../routes/productRoutes');
const userRoutes = require('../routes/userRoutes');

const app = express();

// ===== Middleware =====
app.use(cors());
app.use(express.json());

// ===== MongoDB Connection =====
// IMPORTANT: use environment variable on Vercel instead of hard-coded credentials
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.warn('⚠️  MONGO_URI is not set. Set it in Vercel Environment Variables.');
}

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => console.error('❌ MongoDB connection failed:', err));

// ===== Routes =====
app.get('/', (req, res) => {
  res.send('Welcome to E-Commerce Backend (serverless)!');
});

// Serve images/static: point to the public/images folder (see notes below)
app.use("/images", express.static(path.join(__dirname, '..', 'public', 'images')));

// Register your API route handlers (these paths are relative to backend/)
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

// Export for serverless
module.exports = app;

// This is what Vercel will invoke
module.exports.handler = serverless(app);
