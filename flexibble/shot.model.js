import mongoose from "mongoose";

const shotSchema = new mongoose.Schema({
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true
    },
    title:{
        type: String,
        required: [true, 'Title is required'],
        maxLength: 130
    },
    description:{
        type: String,
        maxLength: 500
    },
    image:{
        type: String,
        required: true
    },
    tags:{
       type: String
    },
    likes:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    comments:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
    
}, {timestamps: true}
);

export default mongoose.model('Shot', shotSchema);