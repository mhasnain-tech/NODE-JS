import mongoose from "mongoose";


const ProductSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        required : true
    },
    description : {
        type : String,
        required : true
    }
},{
    timestamps : true
})

const Product = mongoose.model("Products" , ProductSchema)

export default Product