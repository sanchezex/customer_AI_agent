const express = require('express');
const router = express.Router();

const { createBookingFromLead, listBookings } = require('../controllers/booking.controller');

router.post('/', createBookingFromLead);
router.get('/', listBookings);

module.exports = router;

