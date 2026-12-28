import express from "express"
import upload from "../multer/multer.js";
import { multiFileUploadController, singleFileUploadController } from "../controllers/uploadController.js";


const uploadRoutes = express.Router();



uploadRoutes.post("/single" ,upload.single("image") , singleFileUploadController)
uploadRoutes.post("/multi" ,upload.array("images" ,4), multiFileUploadController)


export default uploadRoutes