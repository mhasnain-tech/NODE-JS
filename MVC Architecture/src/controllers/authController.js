// // import User from "../models/userModel.js";
// // import { errRes, successRes } from "../utils/responseHandler.js";


// import User from "../models/userModel";
// import { successRes } from "../utils/responseHandler";

// // const signup = async (req,res) => {
// //     try {
// //      const body  = req.body;
// //      console.log("Body mil gyi bhai",body);
     
// //      const user = new User(body);
     
// //      if(user){
// //          await user.save()
// //         }
// //         successRes(res,200,true,"User Signup Succeessfully!")

// //     } 
// //     catch (error) {
// //     errRes(res,400,false,"Bad Request")
// //     console.log(error.message);
    
// //     }
// // }

// // const login = (req,res) => {}





// // export {signup , login}









// const signup = async (req,res) => {
//     try {
//         const userData = req.body;
       
//         const user = new User(userData);
//         if(user) {
//             await user.save()
//         }
    
//         successRes()
     
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }



import User from "../models/userModel.js";
import { errRes, successRes } from "../utils/responseHandler.js";


const signupController = async(req,res) => {
    try {
        const userData = req.body;

    const user = new User(userData);
    if(user){
        await user.save()
    }

    successRes(res,200,true,"User Signup Successfully!",user)
     
    } catch (error) {
        errRes(res,400,false,error.message)
    }
}


const getAllUsersController = async (req,res) => {
    try {
     
        const allUsers = await User.find();
        console.log(allUsers);
        
        successRes(res,200,true,"All Users Retreived Successfully!",allUsers)

    } catch (error) {
        errRes(res,404,false,"Not Found!")
    }
}


const updateUsersController = async (req,res) => {
try {
    const {id} = req.params;
    const {username} = req.body;
    // console.log(username);
    // console.log(id)
    const specificUser = await User.findById(id);
    // console.log(specificUser);

     specificUser.username = username
    //  console.log(specificUser.username);
     
//   console.log("User Updated Successfully!");
  await specificUser.save()
  
    successRes(res,200,true,"User Updated Successfully!",specificUser)

} catch (error) {
    errRes(res,400,false , "Bad Gateway")

}
}


const deleteUserController = (req,res) => {
    try {
        const {id} = req.params;
       console.log(id);
       
        const deleteUser = User.findByIdAndDelete(id);
        console.log(deleteUser);
        

        successRes(res,200,true,"User Deleted Successfully!",deleteUser);


    } catch (error) {
        
        errRes(res,404,false,error.message)
    }
}


export {signupController,getAllUsersController,updateUsersController,deleteUserController}