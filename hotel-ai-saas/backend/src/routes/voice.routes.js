const express = require('express');
const router = express.Router();

const { ingestVoice } = require('../controllers/voice.controller');

router.post('/', ingestVoice);

module.exports = router;

