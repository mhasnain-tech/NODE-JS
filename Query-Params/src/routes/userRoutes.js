import express from "express"
import { getAllUsersController} from "../controllers/authController.js";

const userRoutes = express.Router();


userRoutes.get("/" , getAllUsersController)


export default userRoutes