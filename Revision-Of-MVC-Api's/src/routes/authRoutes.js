import express from "express";
import { loginController, signupController } from "../controllers/authController.js";

const authRoutes = express.Router();



authRoutes.post("/signup" , signupController)
authRoutes.post("/login" , loginController)



export {authRoutes}