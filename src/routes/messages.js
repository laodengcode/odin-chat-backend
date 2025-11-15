import express from "express";
import passport from "../middleware/auth.js";
import prisma from "../prisma.js";

const router = express.Router();

// Send message
router.post(
  "/",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const { receiverId, content } = req.body;

    const message = await prisma.message.create({
      data: {
        content,
        receiverId,
        senderId: req.user.id,
      },
    });

    res.json(message);
  }
);

// Get conversation with another user
router.get(
  "/:userId",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const { userId } = req.params;

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: req.user.id, receiverId: userId },
          { senderId: userId, receiverId: req.user.id },
        ],
      },
      orderBy: { createdAt: "asc" },
    });

    res.json(messages);
  }
);

export default router;
