// import express from "express";
// import { userController } from "../controllers/userContoller.js";


// const userRoutes  = express.Router();



// userRoutes.post("/signup" , userController)


// export {userRoutes}



import express from 'express';
import {updateUser, userController , deleteUser,getMe} from '../controllers/userContoller.js'
import {validateUser} from '../middleware/middleware.js'

const userRoutes = express.Router();


userRoutes.post("/signup" , userController)
userRoutes.put("/" ,validateUser, updateUser)
userRoutes.delete("/" ,validateUser, deleteUser)
userRoutes.get("/me" ,validateUser, getMe)


export {userRoutes}