// import model
const Post = require("../models/posts.models");
const Comment = require("../models/comments.models");

//business logic
exports.createComment = async (req,res) => {
    try {
        //fetch data from req body
        const {post,user,body} = req.body;
        //create a comment object
        const comment = new Comment({
            post,user,body
        });

        const savedComment = await comment.save();

        //find the post by id,add the new comment in comment array
        const updatedPost = await Post.findByIdAndUpdate(post,{$push: {comments: savedComment._id}},{new: true})

            .populate("comments")
            .exec();
        res.json({
            post:updatedPost,
            comment: savedComment
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: "Error while creating comment",
            message: error.message
        });
    }
};
