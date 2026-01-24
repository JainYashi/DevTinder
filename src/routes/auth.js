const express = require("express");
const { validateSignupData } = require("../utils/validate");
const bcrypt = require("bcrypt");
const User = require("../models/user");

const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
  try {
    //validate request body
    validateSignupData(req);

    //hash password before saving to database
    const { firstName, lastName, emailId, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      emailId,
      password: hashedPassword,
    });
    await user.save();
    res.status(201).send("User registered successfully");
  } catch (err) {
    res.status(500).send("Error registering user" + err.message);
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    const existingUser = await User.findOne({ emailId: emailId });

    if (!existingUser) {
      throw new Error("Invalid email or password");
    }
    const isPasswordMatch = await existingUser.validatePassword(password);
    if (isPasswordMatch) {
      const token = await existingUser.getJWTToken();
      //  const token=jwt.sign({_id:existingUser._id},"devTinder342@project",{expiresIn:'1d'});
      res.cookie("token", token, {
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
        httpOnly: true,
      });
      res.status(201).send("User logged in successfully");
    } else {
      throw new Error("Invalid email or password");
    }
  } catch (err) {
    res.status(500).send("ERROR " + err.message);
  }
});
authRouter.post("/logout", (req, res) => {
  res.cookie("token", null, { expires: new Date(Date.now()) });
  res.send("User logged out successfully");
});
module.exports = { authRouter };
