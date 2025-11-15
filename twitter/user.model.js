import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    
    firstName:{
        type: String,
        required: [true, 'First Name is required']
    },
    lastName:{
       type: String,
       required:[true, 'Last name is required']
    },
    bio:{
        type: String,
        required:[true,'Bio is required'],
        maxLength: 150
    },
    location:{
        type: String
    },
    website:{
        type: String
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
    isPremium:{
        type: Boolean,
        default: false
    },
    isMonitized:{
        type: Boolean,
        default: false
    }
})

const User = mongoose.model('User', userSchema);
export default User;