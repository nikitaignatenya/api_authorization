const express = require('express');
const bodyparser = require('body-parser');
const app = express();
const controller = require('./src/controllers/controller');
const cors = require('cors');

app.use('/', cors());
app.use('/', bodyparser.json());
app.use('/api', controller);
app.use('/', (err, req, res, next) => {
  res.status(400).send(err.message);
});

app.listen(3000, () => {
  console.log('Success');
});
