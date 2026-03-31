const { Message } = require('../models/Chat');
const User = require('../models/User');

const getConversationId = (id1, id2) => [id1, id2].sort().join('_');

// @GET /api/chat/conversations
const getConversations = async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const messages = await Message.find({
      conversationId: { $regex: userId }
    }).sort({ createdAt: -1 });

    const convMap = {};
    for (const msg of messages) {
      if (!convMap[msg.conversationId]) convMap[msg.conversationId] = msg;
    }

    const convList = await Promise.all(
      Object.values(convMap).map(async (msg) => {
        const otherId = msg.conversationId.split('_').find(id => id !== userId);
        const other = await User.findById(otherId).select('name role profileImage');
        const unread = await Message.countDocuments({ conversationId: msg.conversationId, sender: otherId, isRead: false });
        return { conversationId: msg.conversationId, lastMessage: msg, contact: other, unread };
      })
    );
    res.json({ success: true, conversations: convList });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/chat/messages/:userId
const getMessages = async (req, res) => {
  try {
    const conversationId = getConversationId(req.user._id.toString(), req.params.userId);
    const messages = await Message.find({ conversationId }).sort({ createdAt: 1 });
    // Mark as read
    await Message.updateMany({ conversationId, sender: req.params.userId, isRead: false }, { isRead: true, readAt: new Date() });
    res.json({ success: true, messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @POST /api/chat/send
const sendMessage = async (req, res) => {
  try {
    const { receiverId, content, type } = req.body;
    const conversationId = getConversationId(req.user._id.toString(), receiverId);
    const message = await Message.create({
      sender: req.user._id,
      receiver: receiverId,
      content,
      type: type || 'text',
      conversationId
    });
    await message.populate('sender', 'name role profileImage');
    res.status(201).json({ success: true, message });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @GET /api/chat/users - Get list of users to chat with
const getChatUsers = async (req, res) => {
  try {
    let query = { isActive: true, _id: { $ne: req.user._id } };
    if (req.user.role === 'student') {
      query.role = { $in: ['staff', 'admin'] };
    } else if (req.user.role === 'staff') {
      query.role = { $in: ['admin', 'staff', 'student'] };
    }
    const users = await User.find(query).select('name role profileImage staffId studentId').sort({ name: 1 });
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getConversations, getMessages, sendMessage, getChatUsers };
