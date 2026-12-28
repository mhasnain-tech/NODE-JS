import mongoose from "mongoose";



const ProductSchema = new mongoose.Schema({
    title : String,
    description : String,
    image : {
    type : String
    },
    images : [
        {type : String}
    ]
})

const Product = await mongoose.model("Product", ProductSchema)
export default Product