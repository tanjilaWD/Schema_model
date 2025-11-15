import mongoose from "mongoose";

const billingSchema = new mongoose.Schema({
    patientId:{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient'  
    },
    amount:{
        type: Number,
        required: [true, 'Amount is required']
    }
})