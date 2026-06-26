const express = require('express');
const router = express.Router();

const { createChatSession, postChatMessage } = require('../controllers/chat.controller');

router.post('/session', createChatSession);
router.post('/message', postChatMessage);

module.exports = router;

