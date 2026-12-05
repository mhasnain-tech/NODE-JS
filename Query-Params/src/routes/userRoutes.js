import express from "express"
import { getAllUsersController, signupController} from "../controllers/authController.js";

const userRoutes = express.Router();


userRoutes.post("/" , signupController)


export default userRoutes