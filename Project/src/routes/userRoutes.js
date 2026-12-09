// import express from "express";
// import { userController } from "../controllers/userContoller.js";


// const userRoutes  = express.Router();



// userRoutes.post("/signup" , userController)


// export {userRoutes}



import express from 'express';
import {updateUser, userController} from '../controllers/userContoller.js'

const userRoutes = express.Router();


userRoutes.post("/signup" , userController)
userRoutes.post("/" , updateUser)


export {userRoutes}