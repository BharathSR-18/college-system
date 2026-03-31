const express = require('express');
const router = express.Router();
const { getConversations, getMessages, sendMessage, getChatUsers } = require('../controllers/chatController');
const { protect } = require('../middleware/auth');
router.get('/users', protect, getChatUsers);
router.get('/conversations', protect, getConversations);
router.get('/messages/:userId', protect, getMessages);
router.post('/send', protect, sendMessage);
module.exports = router;
