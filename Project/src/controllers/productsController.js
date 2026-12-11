import Product from '../models/products.js'
import { successRes } from '../responseHandler/successResHandler.js'

const createProduct = async (req,res,next) =>{
try {
    const body = req.body;

   if(!body.title || !body.description || !body.price){
    throw new Error("Fill all feilds!")
   }

   const product = new Product(body);
   await product.save()

    return successRes(res,200,true,"Product Created Successfully!",null,null)
} catch (error) {
    next(error.message)
}
}

export {createProduct}