const prisma = require("../prisma/client");

exports.getMe = async (req, res) => {
  const user = await prisma.user.findUnique({
    where: {
      id: req.user.userId,
    },
  });

  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const { username, bio } = req.body;

  const user = await prisma.user.update({
    where: {
      id: req.user.userId,
    },
    data: {
      username,
      bio,
    },
  });

  res.json(user);
};