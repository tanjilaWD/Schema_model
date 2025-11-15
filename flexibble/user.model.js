import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: [true, 'First name is required']
    },
    lastName:{
        type: String,
        required: [true, 'Last name is required']
    },
    userName:{
        type: String,
        required: [true, 'User name is required'],
        unique:[true, 'username already exists']
    },
    email:{
        type: String,
        required: [true, 'password is required'],
        unique:[true, 'email is already exists']
    },
    password:{
        type: String,
        required: [true, 'Password is required']
    },
    profileImage:{
        type: String
    },
    bio:{
        type: String,
        maxLength: 200
    },
    website:{
        type: String
    },
    social:{
        linkedin: String,
        twitter: String,
        behance: String,
        dribble: String,
        facebook: String
    },
    role: {
        type: String,
        enum:['user', 'admin'],
        default: 'user',
    },
    followers:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    following:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    shots:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Shot'
    }
   
}, {timestamps: true}
);

const User = mongoose.model("User", userSchema);
export default User;
