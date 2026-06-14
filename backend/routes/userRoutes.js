const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  getMe,
  updateProfile,
} = require("../controllers/userController");

router.get("/me", auth, getMe);

router.put("/me", auth, updateProfile);

module.exports = router;