import mongoose from "mongoose";

const {Schema} = mongoose;

const orderSchema = new Schema ({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    productId:{
        type: Schema.Types.ObjectId,
        ref: 'Product'
    }
})