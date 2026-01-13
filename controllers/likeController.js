const Post = require("../models/posts.models");
const Like = require("../models/likes.models");

exports.likePost = async (req,res) => {
    try {
        const {post,user} = req.body
        const like = new Like({
            post,user,
        });
        const savedLike = await like.save();

        const updatedPost = await Post.findByIdAndUpdate(post,{$push: {likes: savedLike._id}},{new: true})
        .populate("likes").exec();
        res.json({
            post:updatedPost,
        })
    } catch (error) {
        return res.status(400).json({
            error:"Error while fetchig post"
        });
    }
};

exports.unLikePost = async (req,res)=> {
    try {
        const {post,user} = req.body;
        const deletedLike = await Like.findOneAndDelete({post:post,user:user}); 

        if(!deletedLike) {
            return res.status(404).json({
                error:"Like not found"
            });
        }

        const updatedPost = await Post.findByIdAndUpdate(post,{$pull:{likes:deletedLike._id}},{new: true})
        .populate("likes").exec();
        
        res.json({
            post:updatedPost,
        });
    } catch (error) {
        return res.status(500).json({
            error:"Error while unliking post",
            message: error.message
        });
    }
}