const express = require('express');
const router = express.Router();

const { escalate, listQueue, updateCaseStatus } = require('../controllers/handoff.controller');

router.post('/escalate', escalate);
router.get('/queue', listQueue);
router.post('/status', updateCaseStatus);

module.exports = router;

