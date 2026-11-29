const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('node:path');
const env = require('./config/env');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const { createRequestLogger } = require('./config/requestLogger');

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(createRequestLogger());

// Keep Search Console's ownership verification file available at the service root.
app.use(express.static(path.join(__dirname, '../public'), { index: false }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to Dot API',
    version: '1.0.0',
  });
});

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
