const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middlewares');

const app = express();

app.use(express.json());
app.use(cors());

app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
