const express = require("express");
const router = express.Router();

//import controller
const {createComment} = require("../controllers/commentController");
const {createPost,getAllPosts} = require("../controllers/postController");
const {loginUser,registerUser} = require("../controllers/userController");
const {likePost,unLikePost} = require("../controllers/likeController");
//mapping create
router.post("/comments/create",createComment);
router.post("/posts/create",createPost);
router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/posts,",getAllPosts);
router.post("/likes/like",likePost);
router.post("/likes/unlike",unLikePost);

module.exports = router;
