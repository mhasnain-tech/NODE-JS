import express from "express"
import { getAllUsersController, signupController } from "../controllers/authController.js";

const authRoutes = express.Router();


authRoutes.post("/signup" , signupController)
authRoutes.get("/getAllUsers" , getAllUsersController)
// authRoutes.post("/login" , loginController)


export default authRoutes