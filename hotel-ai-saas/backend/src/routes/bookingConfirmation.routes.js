const express = require('express');
const router = express.Router();

const { sendBookingConfirmation } = require('../controllers/bookingConfirmation.controller');

router.post('/send', sendBookingConfirmation);

module.exports = router;

