require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const connectDB = require("./db");
const Post = require("./models/Post");
const Comment = require("./models/Comment");

const app = express();

app.use(cors(process.env.CLIENT_URL ? { origin: process.env.CLIENT_URL } : {}));
app.use(express.json());

// Health endpoint (also used by CI and Railway)
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

// Test endpoint
app.get("/", (req, res) => {
    res.send("Mini Twitter Server is running!");
});

// 1. Get all posts
app.get("/posts", async (req, res) => {

    try {
        const posts = await Post.find();

        res.json(posts);

    } catch (error) {
        res.status(500).json({
            message: "Failed to get posts"
        });
    }
});

// 2. Create a new post
app.post("/posts", async (req, res) => {

    try {
        const body = req.body || {};

        const name = body.name || body.title;
        const content = body.content;

        if (!name || !content) {
            return res.status(400).json({
                message: "Name and content are required"
            });
        }

        const post = await Post.create({
            name: name,
            content: content
        });

        res.status(201).json(post);

    } catch (error) {
        res.status(500).json({
            message: "Failed to create post"
        });
    }
});

// 3. Get a specific post
app.get("/posts/:id", async (req, res) => {

    try {
        const id = req.params.id;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid post ID"
            });
        }

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json(post);

    } catch (error) {
        res.status(500).json({
            message: "Failed to get post"
        });
    }
});

// 4. Get comments of a specific post
app.get("/posts/:id/comments", async (req, res) => {

    try {
        const id = req.params.id;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid post ID"
            });
        }

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const comments = await Comment.find({
            postId: id
        });

        res.json(comments);

    } catch (error) {
        res.status(500).json({
            message: "Failed to get comments"
        });
    }
});

// 5. Create a new comment
app.post("/posts/:id/comments", async (req, res) => {

    try {
        const id = req.params.id;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid post ID"
            });
        }

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const body = req.body || {};

        if (!body.comment) {
            return res.status(400).json({
                message: "Comment is required"
            });
        }

        const newComment = await Comment.create({
            postId: id,
            comment: body.comment
        });

        res.status(201).json(newComment);

    } catch (error) {
        res.status(500).json({
            message: "Failed to create comment"
        });
    }
});

// Connect to MongoDB before starting the server
async function startServer() {

    try {
        if (!process.env.MONGO_URI) throw new Error("MONGO_URI is required");
        await connectDB();

        const port = Number(process.env.PORT || 5000);

        app.listen(port, "0.0.0.0", () => {
            console.log(`Server running on port ${port}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

// Tests can import the app without starting the database or server.
if (require.main === module) {
    startServer();
}

module.exports = app;
