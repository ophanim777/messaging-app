const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  sendMessage,
  getMessages,
} = require("../controllers/messageController");

router.post(
  "/:conversationId",
  auth,
  sendMessage
);

router.get(
  "/:conversationId",
  auth,
  getMessages
);

module.exports = router;