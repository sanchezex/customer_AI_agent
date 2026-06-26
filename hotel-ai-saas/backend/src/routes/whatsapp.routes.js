const express = require('express');
const router = express.Router();

const {
  webhookVerify,
  receiveMessage
} = require('../controllers/whatsapp.controller');

router.get('/webhook', webhookVerify);
router.post('/webhook', receiveMessage);

module.exports = router;

