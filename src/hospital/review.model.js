import mongoose from "mongoose";

const revieweSchema = new mongoose.Schema({
    reviewrId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    doctorId:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'Doctor'
    },
    rating:{
        type: Number,
        required: [true, 'Rating is required'],
        min: 1,
        max: 5
    },
    comment:{
        type: String,
        required:[true, 'Comment is required']
    }
})