// import express from "express";


// const authRoutes  = express.Router();



// authRoutes.post("/resend-otp" , resendOtp)
// authRoutes.post("/verify-otp" , verifyOtp)


// export {authRoutes}


import express from 'express';
import { resendOtp, verifyOtp } from "../controllers/authController.js";


const authRoutes = express.Router();


authRoutes.post("/resend-otp" , resendOtp);
authRoutes.post("/verify-otp" , verifyOtp);

export {authRoutes}