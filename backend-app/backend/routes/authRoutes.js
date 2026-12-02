import express from "express";
import { loginController, signupController, verifyController } from "../controllers/authController.js";


const authRoutes = express.Router();


authRoutes.post("/signup" , signupController);
authRoutes.post("/login" , loginController);
authRoutes.post("/verify" , verifyController);



export {authRoutes}