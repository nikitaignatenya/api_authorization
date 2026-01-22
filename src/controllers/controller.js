const express = require('express');
const route = express.Router();
const { regApi, authApi } = require('../services/service');
const { checkRequest } = require('../middleware');
route.post('/reg', checkRequest, async (req, res) => {
  const { username, mail, password, created_at } = req.body;
  const result = await regApi(username, mail, password, created_at);
  res.send(result);
});
route.post('/auth', checkRequest, async (req, res) => {
  const { username, mail, password, created_at } = req.body;
  const result = await authApi(mail, password);
  res.send(result);
});

module.exports = route;
