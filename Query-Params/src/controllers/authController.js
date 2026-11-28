import User from "../models/userModel.js";
import { errRes, successRes } from "../utils/ResponseHandler.js";

const signupController = async (req,res) => {
    try {
       const user = new User(req.body) 
        if(user) {
           await  user.save()
        }

        successRes(res,200,true,"User Signup Successfully!" , user)
    } catch (error) {
        errRes(res,400,false,error.message)
    }
}

const getAllUsersController = async(req,res) => {
    try {
    // const query = req.params
        const users = await User.find()
        console.log(users);
        
        successRes(res,200,true,"All Users Fetched Successfully!",users)
    } catch (error) {
        errRes(res,400,false,error.message)
    }
}


export {signupController,getAllUsersController}