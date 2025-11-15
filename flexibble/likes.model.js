import mongoose from "mongoose";

const likeSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    shot:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Shot",
        required: true
    },
    count:{
        type: Number,
        required: true
    }
},{timestamps: true}
);

const Like = mongoose.model("Like", likeSchema);
export default Like;