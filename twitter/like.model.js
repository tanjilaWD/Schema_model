import mongoose from "mongoose";

const likeSchema = new mongoose.Schema({
    postId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required:[true, 'Post ID is required']
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:[true, 'User ID is required']
    },
    count:{
        type: Number,
        default: 0
    }
})