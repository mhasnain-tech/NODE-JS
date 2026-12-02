import express from "express"
import { signupController } from "../controllers/authController.js";

const authRoutes = express.Router();


authRoutes.post("/signup" , signupController)


export default authRoutes