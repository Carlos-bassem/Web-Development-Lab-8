
const SERVER_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

// Get all posts
export const getAllPosts = async () => {
    try {
        const response = await fetch(`${SERVER_URL}/posts`);

        if (!response.ok) {
            throw new Error("Failed to get posts");
        }

        return await response.json();

    } catch (err) {
        console.error(err);
        throw err;
    }
};

// Get a specific post and its comments
export const getPostDetails = async (postId) => {
    try {
        const postResponse = await fetch(
            `${SERVER_URL}/posts/${postId}`
        );

        const commentsResponse = await fetch(
            `${SERVER_URL}/posts/${postId}/comments`
        );

        if (!postResponse.ok || !commentsResponse.ok) {
            throw new Error("Failed to get post details");
        }

        const post = await postResponse.json();
        const comments = await commentsResponse.json();

        return { post, comments };

    } catch (err) {
        console.error(err);
        throw err;
    }
};

// Create a new post
export const createNewPost = async (newPostData) => {
    try {
        const response = await fetch(`${SERVER_URL}/posts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPostData)
        });

        if (!response.ok) {
            throw new Error("Failed to create post");
        }

        return await response.json();

    } catch (err) {
        console.error(err);
        throw err;
    }
};

// Create a new comment
export const createNewComment = async (postId, newCommentData) => {
    try {
        const response = await fetch(
            `${SERVER_URL}/posts/${postId}/comments`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newCommentData)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to create comment");
        }

        return await response.json();

    } catch (err) {
        console.error(err);
        throw err;
    }
};
