const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  createConversation,
  getConversations,
} = require("../controllers/conversationController");

router.post("/", auth, createConversation);

router.get("/", auth, getConversations);

module.exports = router;