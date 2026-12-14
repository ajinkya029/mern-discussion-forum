import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import { createToken } from "../utils/token.js";

const safeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  bio: user.bio,
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password) {
    res.status(400);
    throw new Error("Name, email, and password are required.");
  }
  if (password.length < 8) {
    res.status(400);
    throw new Error("Password must be at least 8 characters.");
  }
  if (await User.findOne({ email: email.toLowerCase().trim() })) {
    res.status(409);
    throw new Error("An account with this email already exists.");
  }
  const user = await User.create({ name, email, password });
  res.status(201).json({ user: safeUser(user), token: createToken(user._id) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({
    email: email?.toLowerCase().trim(),
  }).select("+password");
  if (!user || !(await user.comparePassword(password || ""))) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }
  res.json({ user: safeUser(user), token: createToken(user._id) });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: safeUser(req.user) });
});
