// import express from "express";


// const authRoutes  = express.Router();



// authRoutes.post("/resend-otp" , resendOtp)
// authRoutes.post("/verify-otp" , verifyOtp)


// export {authRoutes}


import express from 'express';
import { forgotPassword, login, resendOtp, updatePassword, verifyOtp } from "../controllers/authController.js";


const authRoutes = express.Router();


authRoutes.post("/resend-otp" , resendOtp);
authRoutes.post("/verify-otp" , verifyOtp);
authRoutes.post("/forgot-password" , forgotPassword);
authRoutes.post("/update-password" , updatePassword);
authRoutes.post("/login" , login);

export {authRoutes}