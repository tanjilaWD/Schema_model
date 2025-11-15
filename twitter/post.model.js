import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title:{
        type: String,
        required: [true, 'Title is required']
    },
    content:{
        type: String,
        required: [true, 'Content is required']
    },
    cover:{
        type: String,
        required: [true, "Cover Image is required"]
    }
});

const Post = mongoose.model("Post", postSchema);