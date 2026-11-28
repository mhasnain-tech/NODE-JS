// import express from "express";
// import { login, signup } from "../controllers/authController.js";


// const authRoutes = express.Router();



// authRoutes.post("/signup" , signup)
// authRoutes.post("/login" , login)



// export default authRoutes



import express from 'express';

const authRoute = express.Router()

authRoute.post("/signup" , signupController)
authRoute.post("/login" , loginController)