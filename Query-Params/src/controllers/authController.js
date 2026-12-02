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
    const query = req.query;
    console.log("query" , query);
    const { page, limit, skip, ...filters } = req.query;

    const pageNum = parseInt(req.query.page) || 1;
    const limitNum = parseInt(req.query.limit) || 10;
    const skipNum = (pageNum - 1) * limitNum;

    
        const users = await User.find(filters).sort({createdAt : -1 , _id : -1}).skip(skipNum).limit(limitNum)
        // console.log(users);
        
        successRes(res,200,true,"All Users Fetched Successfully!",users)
    } catch (error) {
        errRes(res,400,false,error.message)
    }
}




export {signupController,getAllUsersController}