const Post = require("../models/posts.models");

exports.createPost = async (req,res) => {
    try {
        const {title,body,user} = req.body;
        const post = new Post({
            title,body,user
        });
        const savedPost = await post.save();

        res.json({
            post:savedPost,
        })
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            error: "Error while posting",
            message: error.message
        });
    }
};

exports.getAllPosts = async (req,res) => {
    try {
        const posts = await Post.find().populate("comments").exec();
        res.json({
            posts,
        })
    } catch (error) {
        return res.status(400).json({
            error: "Error while fetching posting",
            message: error.message
        });
    }
}