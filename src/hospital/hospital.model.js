import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,'Hospital Name is required']
    },
    address:{
        type: String,
        required:[true, 'Address is required']
    },
    phoneNumber:{
        type: String,
        required: [true, 'Phone number is required'],
        unique:[true, 'Phone number is Already Exists']
    },
    email:{
        type: String,
        required: [true, 'Email is required']
    }
})