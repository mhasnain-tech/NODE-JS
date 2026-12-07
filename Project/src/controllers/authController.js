import User from "../models/userModel.js";
import { successRes } from "../responseHandler/successResHandler.js";
import bcrypt from 'bcryptjs'
import { v4 as uuidv4, v7 as uuidv7 } from 'uuid';
import { sendEmailOTP } from "../service/sendEmail.js";




// const resendOtp = async (req,res,next) => {
//     try {
//         const body = req.body;

//         if(!body.email){
//             throw new Error("Email is Required!")
//         }


//         const user = await User.findOne({email : body.email});
    
//         if(!user) {
//             throw new Error("User Not Found!")
//         }
        
//         user.otp = null;
//         user.otpExpiry = null;


//         const otp = uuidv4().slice(0,4);
//         const otpExpiry = Date.now() + 60000;

    
//          user.otp = otp
//          user.otpExpiry = otpExpiry



         
//          const resendOtp = await sendEmailOTP(body.email,otp);
//         //  console.log(otpMilaYaNhi);
//          await user.save()
         
         
//              return  successRes(res,200,true,`${resendOtp}`,undefined,null)


//     } catch (error) {
//         next(error.message)
//     }
// }

// REPEAT 

const resendOtp = async(req,res,next) => {
    try {
        const body = req.body;
    
        if(!body.email){
            throw new Error("Email is Required!")
        }

        const user = await  User.findOne({email : body.email});

        if(!user){
            throw new Error("User Not Found!")
        }

        user.otp = null;
        user.otpExpiry = null;

        const otp = uuidv4().slice(0,4);
        const otpExpiry = Date.now() + 60000;

        user.otp = otp;
        user.otpExpiry = otpExpiry;


        const resendOtp = await sendEmailOTP(body.email,otp);

        await user.save();

        return successRes(res,200,true, `Resend ${resendOtp}`,undefined,null)
    } 
    catch (error) {
        next(error.message)
    }
}


// const verifyOtp = async (req,res,next) => {
//     try {
//         const body = req.body;

//         if(!body.otp || !body.email){
//             throw new Error("OTP and Email is Required!")
//         }


//         const user = await User.findOne({email : body.email});
    
//         if(!user) {
//             throw new Error("User Not Found!")
//         }
        
//         if(user.otpExpiry < Date.now()){
//         throw new Error("OTP has Expired!")
//         }

//         if(user.otp != body.otp){
//             throw new Error("Invalid OTP")
//         }

//         if(user.otp === body.otp){
//             user.otp = null;
//             user.otpExpiry = null;
//             user.isEmailVerified = true;
//         }



//         //  console.log(otpMilaYaNhi);
//          await user.save()
         
         
//              return  successRes(res,200,true,`Email Verified Successfully!`,undefined,null)


//     } catch (error) {
//         next(error.message)
//     }
// }


const verifyOtp = async(req,res,next) => {
    try {
        const body  = req.body;
        // console.log(body);
        
        if(!body.email || !body.otp){
            throw new Error("Email and OTP is Required!")
        }

        const user = await User.findOne({email : body.email});

        if(!user){
            throw new Error("User Not Found!")
        }

        if(user.otpExpiry < Date.now()){
            throw new Error("OTP has Expired!")
        }

        if(user.otp != body.otp){
          throw new Error("Invalid OTP")
        }

        if(user.otp === body.otp){
            user.otp = null;
            user.otpExpiry = null;
            user.isEmailVerified = true
        }

        await user.save()
     
        return  successRes(res,200,true,`Email Verified Successfully!`,undefined,null)

    } catch (error) {
        next(error.message)
    }
}

export {resendOtp,verifyOtp}