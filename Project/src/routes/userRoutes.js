import express from "express";


const userRoutes  = express.Router();



userRoutes.post("/signup" , signupController)