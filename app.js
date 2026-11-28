
require('dotenv').config();

const express = require('express');
const path = require('path');
const connectDB = require('./config/db');

// Import route files
const indexRoutes = require('./routes/index');
const directoryRoutes = require('./routes/directory');

const app = express();

// Connect to MongoDB Atlas via dedicated config module
connectDB();

// Set EJS as the templating engine and define the views folder
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse URL-encoded form data and JSON payloads
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (CSS, images) from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Mount route handlers
app.use('/', indexRoutes);
app.use('/directory', directoryRoutes);

// 404 Fallback handler for unrecognized routes
app.use((req, res) => {
  res.status(404).render('index', {
    title: 'Page Not Found',
    activePage: ''
  });
});

// Start the server on the cloud host's assigned port or 3000 locally
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});