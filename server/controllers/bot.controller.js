import { botModel } from "../models/bot.model.js";
import { chatSessionModel } from "../models/chatSession.model.js";

export const listBots = async (req, res) => {
  return res.status(200).json({
    bots: await botModel
      .find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .lean(),
  });
};

export const getBot = async (req, res) => {
  const bot = await botModel
    .findOne({ _id: req.params.id, userId: req.user._id })
    .lean();

  if (!bot) {
    return res.status(404).json({
      error: "Bot not found",
    });
  }

  return res.status(200).json({
    bot,
  });
};

export const createBot = async (req, res) => {
  const { userId, ...body } = req.body;

  const bot = await botModel.create({
    userId: req.user._id,
    ...body,
  });

  return res.status(200).json({
    bot,
  });
};

export const deleteBot = async (req, res) => {
  await chatSessionModel.deleteMany({
    botId: req.params.id,
    userId: req.user._id,
  });

  const deletedBot = await botModel.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!deletedBot) {
    return res.status(401).json({
      error: "Bot not found",
    });
  }

  return res.status(200).json({
    deletedBot,
    ok: true,
  });
};
