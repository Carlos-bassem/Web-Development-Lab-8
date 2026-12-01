const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const posts = [];
const comments = [];

let nextPostId = 1;

app.get("/", (req, res) => {
    res.send("Mini Twitter Server is running!");
});

app.post("/posts", (req, res) => {

    const body = req.body;

    const post = {
        id: nextPostId,
        name: body.name || body.title,
        content: body.content
    };

    if (!post.name || !post.content) {
        return res.status(400).json({
            message: "Name and content are required"
        });
    }

    nextPostId++;

    posts.push(post);

    res.status(201).json(post);
});

app.get("/posts", (req, res) => {
    res.json(posts);
});

app.get("/posts/:id", (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post);
});

app.get("/posts/:id/comments", (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    const postComments = comments.filter(
        c => c.postId === id
    );

    res.json(postComments);
});

app.post("/posts/:id/comments", (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    const body = req.body;

    if (!body.comment) {
        return res.status(400).json({
            message: "Comment is required"
        });
    }

    const newComment = {
        postId: id,
        comment: body.comment
    };

    comments.push(newComment);

    res.status(201).json(newComment);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
