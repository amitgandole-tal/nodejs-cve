const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');

// Vulnerable packages
const _ = require('lodash');
const moment = require('moment');
const request = require('request');
const axios = require('axios');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const handlebars = require('handlebars');
const minimist = require('minimist');
const serialize = require('serialize-javascript');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
app.use(helmet()); // Using vulnerable version
app.use(cors()); // Using vulnerable version
app.use(morgan('combined'));
app.use(bodyParser.json({ limit: '50mb' })); // Vulnerable to large payloads
app.use(bodyParser.urlencoded({ extended: false, depth: 32 }));
app.use(cookieParser());

// Vulnerable template setup using handlebars
const exphbs = require('express-handlebars');
app.engine('handlebars', exphbs());
app.set('view engine', 'handlebars');

// File upload setup with vulnerable multer
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 10000000 } // 10MB limit
});

// Routes demonstrating vulnerable package usage

// Home route
app.get('/', (req, res) => {
  const data = {
    title: 'CVE Test Application',
    message: 'This application uses vulnerable npm packages for testing CVE detection',
    timestamp: moment().format('YYYY-MM-DD HH:mm:ss'),
    uuid: uuidv4()
  };
  
  // Vulnerable handlebars template rendering
  const template = handlebars.compile('<h1>{{title}}</h1><p>{{message}}</p><p>Time: {{timestamp}}</p><p>UUID: {{uuid}}</p>');
  const html = template(data);
  
  res.send(html);
});

// Route using vulnerable lodash
app.get('/api/merge', (req, res) => {
  const defaultConfig = { admin: false, role: 'user' };
  
  // Vulnerable to prototype pollution via lodash merge
  const userConfig = req.query;
  const mergedConfig = _.merge({}, defaultConfig, userConfig);
  
  res.json({
    message: 'Configuration merged using vulnerable lodash',
    config: mergedConfig,
    vulnerability: 'CVE-2019-10744 - Prototype Pollution'
  });
});

// Route using vulnerable axios
app.get('/api/fetch', async (req, res) => {
  const url = req.query.url || 'https://jsonplaceholder.typicode.com/posts/1';
  
  try {
    // Vulnerable axios version susceptible to SSRF
    const response = await axios.get(url);
    res.json({
      message: 'Data fetched using vulnerable axios',
      data: response.data,
      vulnerability: 'CVE-2020-28168 - SSRF vulnerability'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route using vulnerable request package
app.get('/api/request', (req, res) => {
  const url = req.query.url || 'https://jsonplaceholder.typicode.com/posts/1';
  
  // Vulnerable request package (deprecated with multiple CVEs)
  request(url, (error, response, body) => {
    if (error) {
      return res.status(500).json({ error: error.message });
    }
    
    res.json({
      message: 'Data fetched using vulnerable request package',
      data: JSON.parse(body),
      vulnerability: 'Multiple CVEs - Deprecated package with various vulnerabilities'
    });
  });
});

// Route using vulnerable JWT
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body || {};
  
  if (username === 'admin' && password === 'password') {
    // Using vulnerable jsonwebtoken version
    const token = jwt.sign(
      { username, role: 'admin' },
      'weak-secret', // Weak secret
      { algorithm: 'HS256' } // Vulnerable to key confusion attacks
    );
    
    res.json({
      message: 'Login successful with vulnerable JWT',
      token,
      vulnerability: 'CVE-2022-23529 - Key confusion vulnerability'
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Route using vulnerable bcrypt
app.post('/api/hash', async (req, res) => {
  const { password } = req.body || {};
  
  try {
    // Using vulnerable bcrypt version
    const hash = await bcrypt.hash(password, 10);
    
    res.json({
      message: 'Password hashed using vulnerable bcrypt',
      hash,
      vulnerability: 'CVE-2020-28481 - ReDoS vulnerability'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// File upload route with vulnerable multer
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  
  res.json({
    message: 'File uploaded using vulnerable multer',
    filename: req.file.filename,
    originalname: req.file.originalname,
    vulnerability: 'CVE-2022-24434 - Path traversal vulnerability'
  });
});

// Route using vulnerable minimist
app.get('/api/parse', (req, res) => {
  const args = req.query.args || '--help';
  
  // Vulnerable to prototype pollution
  const parsed = minimist(args.split(' '));
  
  res.json({
    message: 'Arguments parsed using vulnerable minimist',
    parsed,
    vulnerability: 'CVE-2020-7598 - Prototype Pollution'
  });
});

// Route using vulnerable serialize-javascript
app.get('/api/serialize', (req, res) => {
  const data = req.query.data ? JSON.parse(req.query.data) : { test: 'data' };
  
  // Vulnerable to XSS
  const serialized = serialize(data);
  
  res.json({
    message: 'Data serialized using vulnerable serialize-javascript',
    serialized,
    vulnerability: 'CVE-2019-16769 - XSS vulnerability'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Only start server if this file is run directly (not imported for testing)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`CVE Test Server running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to see the application`);
    console.log('This application contains intentionally vulnerable packages for CVE detection testing');
  });
}

module.exports = app;
