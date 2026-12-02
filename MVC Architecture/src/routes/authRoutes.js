// // import express from "express";
// // import { login, signup } from "../controllers/authController.js";


// // const authRoutes = express.Router();



// // authRoutes.post("/signup" , signup)
// // authRoutes.post("/login" , login)



// // export default authRoutes



// import express from 'express';

// const authRoute = express.Router()

// authRoute.post("/signup" , signupController)
// authRoute.post("/login" , loginController)




import express from "express";
import { deleteUserController, getAllUsersController, signupController, updateUsersController } from "../controllers/authController.js";


const authRoutes = express.Router();


authRoutes.post("/signup" , signupController)
authRoutes.get("/getAllUsers" , getAllUsersController)
authRoutes.put("/:id" , updateUsersController)
authRoutes.delete("/:id" , deleteUserController)


export {authRoutes}