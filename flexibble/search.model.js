import mongoose, { trusted } from "mongoose";

const searchSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    query:{
        type: String,
        required: true 
    },
    filters:{
        tags: String,
        category: String,
        color: String
    },
    resultsCount:{
        type: Number,
        default: 0
    }
}, {timestamps: true}
);

const Search = mongoose.model("Search", searchSchema);
export default Search;