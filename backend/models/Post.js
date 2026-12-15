const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    }

}, {
    toJSON: { virtuals: true }
});

const Post = mongoose.model("Post", postSchema);

module.exports = Post;