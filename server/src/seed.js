import "dotenv/config";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Discussion from "./models/Discussion.js";

await connectDB();
try {
  await Discussion.deleteMany({});
  await User.deleteMany({});

  const [alex, sam] = await User.create([
    {
      name: "Alex Morgan",
      email: "alex@example.com",
      password: "Password123!",
      bio: "Full-stack developer who enjoys building useful things.",
    },
    {
      name: "Sam Rivera",
      email: "sam@example.com",
      password: "Password123!",
      bio: "Learning in public. Always happy to help.",
    },
  ]);

  await Discussion.create([
    {
      title: "What helped you get comfortable with React hooks?",
      body: "I understand useState, but useEffect still feels confusing in larger components. What mental model or practice exercises helped you understand hooks and dependencies?",
      category: "Learning",
      author: alex._id,
      comments: [
        {
          author: sam._id,
          body: "Start by thinking of effects as synchronization with something outside React. Also try extracting repeated logic into custom hooks.",
        },
      ],
      likes: [sam._id],
    },
    {
      title: "Show us what you're building this week",
      body: "Share a side project, a feature you're working on, or even a small experiment. What are you trying to learn and what has been the biggest challenge?",
      category: "Projects",
      author: sam._id,
      comments: [
        {
          author: alex._id,
          body: "I'm building a small issue tracker with Express and MongoDB. Getting the data model right has been the most interesting part.",
        },
      ],
      likes: [alex._id],
    },
    {
      title: "How do you structure authentication in a MERN app?",
      body: "For a small production app, would you choose JWT in an httpOnly cookie or an Authorization header? Interested in the trade-offs around XSS, CSRF, and refresh tokens.",
      category: "Technology",
      author: alex._id,
    },
    {
      title: "Tips for landing a first freelance web development client",
      body: "I'm preparing a portfolio and reaching out to potential clients. What helped you build trust when you had little or no client history?",
      category: "Career",
      author: sam._id,
    },
  ]);
  console.log(
    "Seed complete. Demo users: alex@example.com and sam@example.com (Password123!)",
  );
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  const mongoose = await import("mongoose");
  await mongoose.default.connection.close();
}
