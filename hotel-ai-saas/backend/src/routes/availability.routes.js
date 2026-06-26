const express = require('express');
const router = express.Router();

const { checkAvailability } = require('../controllers/availability.controller');

router.post('/', checkAvailability);

module.exports = router;

