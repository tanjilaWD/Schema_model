import mongoose from "mongoose";

const {Schema} = mongoose;

const shopSchema = new Schema(
    {
        name:{
           type: String,
           required: [true, 'Shop name is required'],
           trim: true 
        },
        ownerId:{
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Shop owner ID is required']
        },
        address: {
            type: String,
            required: [true, 'Shop address is required']
        },
        phone:{
            type: String,
            required: [true, 'Phone number is required']
        },
        category:{
            type: String,
            enum: ['grocery','electronics','fashion','pharmacy','resturant','other'],
            default: 'other'
        },
        isOpen:{
            type: Boolean,
            default: true
        },
        products:[
            {
                type: Schema.Types.ObjectId,
                ref: 'Product'
            }
        ],
        rating:{
            type: Number,
            min: 0,
            max: 5,
            default: 0
        },
        reviews:[
            {
                userId:{
                    type: Schema.Types.ObjectId,
                    ref: "User"
                },
                comment: String,
                stars: Number,
                createAt:{
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    {timestamps: true}
);
const shop = mongoose.model('shop', shopSchema);
export default shop;