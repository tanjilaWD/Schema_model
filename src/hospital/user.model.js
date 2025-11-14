import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    
    fullName:{
        type: String,
        required: [true, 'Full Name is required']
    },
    username:{
        type: String,
        required: [true, 'Username is required'],
        unique: [true, 'Username Already Exists']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: [true, 'Email Already Exists']
    },
    password:{
        type: String,
        required: [true, 'password is required']
    },
    userType:{
        type: String,
        enum: ['user','admin','modarator','doctor','pharmacist','labTechnician'],
        default: 'user'
    }
})

const User = mongoose.model('User', userSchema);
export default User;