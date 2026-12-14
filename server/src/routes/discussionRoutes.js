import { Router } from "express";
import protect from "../middleware/auth.js";
import {
  getDiscussions,
  getDiscussion,
  createDiscussion,
  deleteDiscussion,
  toggleLike,
  addComment,
  deleteComment,
} from "../controllers/discussionController.js";
const router = Router();
router.get("/", getDiscussions);
router.get("/:id", getDiscussion);
router.post("/", protect, createDiscussion);
router.delete("/:id", protect, deleteDiscussion);
router.post("/:id/like", protect, toggleLike);
router.post("/:id/comments", protect, addComment);
router.delete("/:id/comments/:commentId", protect, deleteComment);
export default router;
