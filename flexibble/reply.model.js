import mongoose from "mongoose";

const replySchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    comment:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment',
        required: true
    },
    likes:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
}, {timestamps: true}
);

const Reply = mongoose.model("Reply", replySchema);
export default Reply;