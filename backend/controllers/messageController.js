const prisma = require("../prisma/client");

exports.sendMessage = async (
  req,
  res
) => {
  const { content } = req.body;

  const { conversationId } = req.params;

  const message =
    await prisma.message.create({
      data: {
        content,
        senderId: req.user.userId,
        conversationId: Number(
          conversationId
        ),
      },
    });

  res.status(201).json(message);
};

exports.getMessages = async (
  req,
  res
) => {
  const { conversationId } = req.params;

  const messages =
    await prisma.message.findMany({
      where: {
        conversationId: Number(
          conversationId
        ),
      },
      include: {
        sender: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

  res.json(messages);
};