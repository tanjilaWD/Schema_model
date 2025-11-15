import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
    postId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Post',
        required: [true, 'Post ID is required']
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId
    },
    comment:{
        type: String,
        required: [true, 'Comment is required']
    }
})