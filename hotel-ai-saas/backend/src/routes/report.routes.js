const express = require('express');
const router = express.Router();

const { generateManagementReport } = require('../controllers/report.controller');

router.post('/generate', generateManagementReport);

module.exports = router;

