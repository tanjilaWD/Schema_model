import mongoose from "mongoose";

const pageSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'Page name is required']
    },
    description:{
        type: String,
    },
    logo :{
        type: String,

    },
    coverImage:{
        type: String,
    }
})