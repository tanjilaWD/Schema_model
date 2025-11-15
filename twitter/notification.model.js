import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:[true, 'User ID is required']
    },
    title:{
        type: String,
        required: [true, 'Title is required']
    },
    message:{
        type: String,
        required: [true, 'Message is required']
    },
  
});

const Notification = mongoose.model('Notification', notificationSchema)