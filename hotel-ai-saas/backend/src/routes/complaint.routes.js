const express = require('express');
const router = express.Router();

const { createComplaint } = require('../controllers/complaint.controller');

router.post('/', createComplaint);

module.exports = router;

