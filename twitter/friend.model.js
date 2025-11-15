import mongoose from "mongoose";

const friendSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    friendId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Friend ID is required']
    },
    status:{
        type: String,
        enum: ['pending','accepted','canceled'],
        default: 'pending'
    }
})