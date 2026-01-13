const mongoose = require("mongoose");

const postsSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            required: true,
            trime: true
        },
        body:{
            type: String,
            required: true 
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true
        },
        likes:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Like"
        }],
        comments:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Comment"
        }]
    },
    {timestamps: true}
);

module.exports = mongoose.model("Post",postsSchema);