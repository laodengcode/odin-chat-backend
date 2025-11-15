import express from "express";
import passport from "../middleware/auth.js";
import prisma from "../prisma.js";

const router = express.Router();

// Update profile
router.put(
  "/me",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const { avatarUrl, bio } = req.body;

    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: { avatarUrl, bio },
    });

    res.json(updated);
  }
);

// Get all users (for sidebar)
router.get(
  "/",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const users = await prisma.user.findMany({
      select: { id: true, username: true, avatarUrl: true },
      orderBy: { createdAt: "asc" },
    });

    res.json(users);
  }
);

export default router;
