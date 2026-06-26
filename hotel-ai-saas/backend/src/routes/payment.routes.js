const express = require('express');
const router = express.Router();

const { stkPush, mpesaWebhook } = require('../controllers/payment.controller');

router.post('/stk-push', stkPush);
router.post('/webhook/mpesa', mpesaWebhook);

module.exports = router;

