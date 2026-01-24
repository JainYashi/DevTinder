const express = require("express");
const bcrypt = require("bcrypt");
const validator = require("validator");

const { userAuthMiddleware } = require("../middleware/auth");
const { validateProfileEditData } = require("../utils/validate");

const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuthMiddleware, async (req, res) => {
  try {
    const user = req.user;
    res.status(200).json(user);
  } catch (err) {
    res.status(500).send("ERROR " + err.message);
  }
});

profileRouter.patch("/profile/edit", userAuthMiddleware, async (req, res) => {
  try {
    if (!validateProfileEditData(req)) {
      throw new Error("Invalid updates!");
    }
    const user = req.user;
    Object.keys(req.body).forEach((key) => (user[key] = req.body[key]));
    await user.save();
    res.json({
      message: `${user.firstName},Your Profile updated successfully`,
      data: user,
    });
  } catch (err) {
    res.status(500).send("ERROR " + err.message);
  }
});

profileRouter.patch("/profile/password",userAuthMiddleware,async (req, res) => {
    try {
      const user = req.user;
      const { password } = req.body;
      if (!validator.isStrongPassword(password)) {
        throw new Error("Password is not strong enough");
      }
      const passwordHash = await bcrypt.hash(password, 10);
      user.password = passwordHash;
      await user.save();
      res.json({
        message: "Password updated successfully",
      });
    } catch (err) {
      res.status(500).send("ERROR " + err.message);
    }
  }
);

module.exports = { profileRouter };
