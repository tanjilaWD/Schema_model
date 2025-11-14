import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    specialization:{
        type: String,
        required:[true, 'Specialization is required'],
        default: 'Medicine'
    },
    licenserNumber:{
        type: String,
        required:[true, 'License Number is required'],
        unique: [true, 'License Number Already Exists']
    },
    education:{
        type: String,
        required: [true, 'Education is required']
    },
    patientReviews:{
        type: [String],
        default: []
    }
})