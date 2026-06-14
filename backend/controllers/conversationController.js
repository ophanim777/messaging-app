const prisma = require("../prisma/client");

exports.createConversation = async (
  req,
  res
) => {
  const { userId } = req.body;

  const conversation =
    await prisma.conversation.create({
      data: {
        users: {
          create: [
            {
              userId: req.user.userId,
            },
            {
              userId,
            },
          ],
        },
      },
      include: {
        users: true,
      },
    });

  res.status(201).json(conversation);
};

exports.getConversations = async (
  req,
  res
) => {
  const conversations =
    await prisma.conversation.findMany({
      where: {
        users: {
          some: {
            userId: req.user.userId,
          },
        },
      },
      include: {
        users: {
          include: {
            user: true,
          },
        },
      },
    });

  res.json(conversations);
};