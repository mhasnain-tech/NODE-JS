// import express from "express";
// import { userController } from "../controllers/userContoller.js";


// const 
// productRoutes  = express.Router();



// 
// productRoutes.post("/signup" , userController)


// export {
// productRoutes}



import express from 'express';
import {updateUser, userController , deleteUser,getMe} from '../controllers/userContoller.js'
import {adminAuthority, validateUser} from '../middleware/middleware.js'
import { createProduct } from '../controllers/productsController.js';

const productRoutes = express.Router();



productRoutes.post("/" ,validateUser ,adminAuthority, createProduct)

export {productRoutes}