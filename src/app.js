const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middlewares');

const app = express();

app.use(express.json());
app.use(cors());

// Nouvelle architecture (tranche auth)
app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
