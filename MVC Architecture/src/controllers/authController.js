// import User from "../models/userModel.js";
// import { errRes, successRes } from "../utils/responseHandler.js";

import User from "../models/userModel";
import { successRes } from "../utils/responseHandler";

// const signup = async (req,res) => {
//     try {
//      const body  = req.body;
//      console.log("Body mil gyi bhai",body);
     
//      const user = new User(body);
     
//      if(user){
//          await user.save()
//         }
//         successRes(res,200,true,"User Signup Succeessfully!")

//     } 
//     catch (error) {
//     errRes(res,400,false,"Bad Request")
//     console.log(error.message);
    
//     }
// }

// const login = (req,res) => {}





// export {signup , login}









const signup = async (req,res) => {
    try {
        const userData = req.body;
       
        const user = new User(userData);
        if(user) {
            await user.save()
        }
    
        successRes()
     
    } catch (error) {
        console.log(error.message);
        
    }
}