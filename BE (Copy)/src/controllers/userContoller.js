// import User from "../models/userModel.js";
// import { successRes } from "../responseHandler/successResHandler.js";
// import bcrypt from 'bcryptjs'
// import { v4 as uuidv4, v7 as uuidv7 } from 'uuid';
// import { sendEmailOTP } from "../service/sendEmail.js";



// const userController = async (req,res,next) => {
    //     try {
        //     //    throw new Error("User Not Found!")
        //     const body = req.body;
        
        //     if(!body.email || !body.password || !body.username){
            //         throw new Error("All Feilds are Required!")
            //     }
            
            //     const query = {
                //         $or : [
                    //             {email : body.email},
                    //             {username: body.username}
                    //         ]
//     }

//     const isExistUser = await User.findOne(query);
    
//     if(isExistUser) {
//         throw new Error("User Already Exist! Please Try another Email | Password")
//     }

     
//      const user = new User(body);

//      const otp = uuidv4().slice(0,4);
//      const otpExpiry = Date.now() + 60000


//    const hashedPass =  await bcrypt.hash(body.password,12)
//   user.password = hashedPass;
//   user.otp = otp;
//   user.otpExpiry = otpExpiry
//   await user.save()

//    const otpMilaYaNhi = await sendEmailOTP(body.email,otp);
//    console.log(otpMilaYaNhi);
   
   
//        return  successRes(res,200,true,`User Signup Successfully! and ${otpMilaYaNhi}`,undefined,null)
//     } catch (error) {
//      next(error.message)   
//     }
// }


// export {userController}

import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import { v4 as uuidv4, v7 as uuidv7 } from 'uuid';
import { sendEmailOTP } from "../service/sendEmail.js";
import { successRes } from "../responseHandler/successResHandler.js";
import jwt from 'jsonwebtoken' 

// const userController = async(req,res,next) => {
//     try {
//         const body = req.body;
        
//         if(!body.email || !body.password || !body.username) {
//             throw new Error("All Feilds are Required!")
//         }

//     const query = {
//         $or : [
//             {email : body.email},
//             {password: body.password}
//         ]
//     }

//     const isExistUser = await User.findOne(query);

//     if(isExistUser) {
//         throw new Error("User Already Exist Please Try another Email or Password")
//     }
         
//         const user = new User(body);
//         const otp = uuidv4().slice(0,4);
//         const otpExpiry = Date.now() + 60000

//     // const hashedOTP =    await bcrypt.hash(otp,12)
//     const hashedPass =   await  bcrypt.hash(body.password,12);
//         user.password = hashedPass;
//         user.otp = otp;
//         user.otpExpiry = otpExpiry

//         await user.save();


//         const otpExistOrNot = await sendEmailOTP(body.email,otp);

//         return successRes(res,200,true,`User Signup Successfully! and ${otpExistOrNot}`,undefined,null)

//     } 
//     catch (error) {
//         next(error.message)
//     }
// }


const userController = async (req,res,next) => {
    try {
        const body = req.body;

        if(!body.email || !body.password || !body.username){
            throw new Error("All feilds are Required!")
        }
     
        const query = {
            $or : [
                {email : body.email},
                {password : body.password}
            ]
        }

    const Existuser = await User.findOne(query);

    if(Existuser){
        throw new Error("User Already Exist!")
    }

    const user = new User(body);
    const otp = uuidv4().slice(0,4);
    const otpExpiry = Date.now() + 60000;

    const hashedPass = await bcrypt.hash(body.password,12);
    user.password = hashedPass;
    user.otp = otp;
    user.otpExpiry = otpExpiry
    
    await user.save()
   const sendEmail =  await sendEmailOTP(body.email,otp);

  return successRes(res,200,true,`User Signup Successfully! and ${sendEmail}`,undefined,null)

   
         
    } 
    catch (error) {
        next(error.message)
    }
}
// const updateUser = async(req,res,next) => {
//  try {
//     const body = req.body;
//     const token = req.headers.authorization &&  req.headers.authorization.split(" ")[1];


//     const decodedUser = jwt.verify(token,process.env.JWT_SECRET);

//     if(decodedUser){
//      console.log(decodedUser);
     
//     }

//     const updateUser = await User.findByIdAndUpdate(decodedUser.id,body);

//     await updateUser.save()
//     successRes(res,200,true,"User Updated Successfully!",undefined,null)



//  } catch (error) {
//     next(error.message)
//  }
// }

// const updateUser = async (req,res,next) => {
//     try {
//         const body = req.body;
//         const token = req.headers.authorization.split(" ")[1];
//         // console.log(token)
       
//         if(!body){
//             throw new Error("Update Something or add bro!")
//         }
  
//         const decodedUser = jwt.verify(token,process.env.JWT_SECRET);
       
//         const user = await User.findByIdAndUpdate(decodedUser.id,body);
//      user.password = await bcrypt.hash(body.password,12)
//         await user.save()

//         successRes(res,200,true,"User Updated Successfully!",undefined,null)

//     } catch (error) {
//         next(error.message)
//     }
// }

const updateUser = async (req,res,next) => {
    try {
        const body = req.body;
        
       if(!body){
        throw new Error("Not Found !")
       }
        const user = await User.findByIdAndUpdate(req.user.id,body);
     user.password = await bcrypt.hash(body.password,12)
        await user.save()

        successRes(res,200,true,"User Updated Successfully!",undefined,null)

    } catch (error) {
        next(error.message)
    }
}


const deleteUser = async(req,res,next) => {
    try {
        const currentUser = req.user;
        console.log(currentUser);
        
        await User.findByIdAndDelete(currentUser.id)

        successRes(res,200,true,"User Deleted Successfully!",undefined,null)
    } catch (error) {
        next(error.message)
    }
}
const getMe = async(req,res,next) => {
    try {
        const currentUser = req.user;
        console.log(currentUser);
        
        const me = await User.findOne({email : currentUser.email});
    if(!me){
        throw new Error("User Not Found!")
    }
         
        successRes(res,200,true,"User Deleted Successfully!",me,null)
    } catch (error) {
        next(error.message)
    }
}

export {userController,updateUser,deleteUser,getMe}