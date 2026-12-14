import asyncHandler from "express-async-handler";
import Discussion from "../models/Discussion.js";

const populate = (query) =>
  query
    .populate("author", "name")
    .populate("comments.author", "name")
    .sort({ createdAt: -1 });

export const getDiscussions = asyncHandler(async (req, res) => {
  const { q, category } = req.query;
  const filter = {};
  if (category && category !== "All") filter.category = category;
  if (q?.trim()) filter.$text = { $search: q.trim() };
  const discussions = await populate(Discussion.find(filter));
  res.json({ discussions });
});

export const getDiscussion = asyncHandler(async (req, res) => {
  const discussion = await Discussion.findById(req.params.id)
    .populate("author", "name")
    .populate("comments.author", "name");
  if (!discussion) {
    res.status(404);
    throw new Error("Discussion not found.");
  }
  res.json({ discussion });
});

export const createDiscussion = asyncHandler(async (req, res) => {
  const { title, body, category } = req.body;
  if (!title?.trim() || !body?.trim()) {
    res.status(400);
    throw new Error("Title and message are required.");
  }
  const discussion = await Discussion.create({
    title,
    body,
    category,
    author: req.user._id,
  });
  await discussion.populate("author", "name");
  res.status(201).json({ discussion });
});

export const deleteDiscussion = asyncHandler(async (req, res) => {
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) {
    res.status(404);
    throw new Error("Discussion not found.");
  }
  if (String(discussion.author) !== String(req.user._id)) {
    res.status(403);
    throw new Error("You can only delete your own discussions.");
  }
  await discussion.deleteOne();
  res.json({ message: "Discussion deleted." });
});

export const toggleLike = asyncHandler(async (req, res) => {
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) {
    res.status(404);
    throw new Error("Discussion not found.");
  }
  const index = discussion.likes.findIndex(
    (id) => String(id) === String(req.user._id),
  );
  if (index >= 0) discussion.likes.splice(index, 1);
  else discussion.likes.push(req.user._id);
  await discussion.save();
  res.json({ likes: discussion.likes, liked: index < 0 });
});

export const addComment = asyncHandler(async (req, res) => {
  const body = req.body.body?.trim();
  if (!body) {
    res.status(400);
    throw new Error("Comment cannot be empty.");
  }
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) {
    res.status(404);
    throw new Error("Discussion not found.");
  }
  discussion.comments.push({ body, author: req.user._id });
  await discussion.save();
  await discussion.populate("comments.author", "name");
  res.status(201).json({ comments: discussion.comments });
});

export const deleteComment = asyncHandler(async (req, res) => {
  const discussion = await Discussion.findById(req.params.id);
  if (!discussion) {
    res.status(404);
    throw new Error("Discussion not found.");
  }
  const comment = discussion.comments.id(req.params.commentId);
  if (!comment) {
    res.status(404);
    throw new Error("Comment not found.");
  }
  if (String(comment.author._id || comment.author) !== String(req.user._id)) {
    res.status(403);
    throw new Error("You can only delete your own comments.");
  }
  comment.deleteOne();
  await discussion.save();
  res.json({ comments: discussion.comments });
});
