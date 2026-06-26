const express = require('express');
const router = express.Router();

const { upsertLead, upsertBooking, updateIntegrationSettings } = require('../controllers/crm.controller');

router.post('/settings', updateIntegrationSettings);
router.post('/lead', upsertLead);
router.post('/booking', upsertBooking);

module.exports = router;

