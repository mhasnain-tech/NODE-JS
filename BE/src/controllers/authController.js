import User from "../models/userModel.js";
import { successRes } from "../responseHandler/successResHandler.js";
import bcrypt from "bcryptjs";
import { v4 as uuidv4, v7 as uuidv7 } from "uuid";
import { sendEmailOTP } from "../service/sendEmail.js";
import jwt from 'jsonwebtoken'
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

// const login = async (req,res,next) => {
//     try {
//         const {email,password} = req.body;

//         if(!email || !password){
//             throw new Error("All Feilds are Required!")
//         }
//         let token;
//         let user = await User.findOne({email : email});

//      let isMatched =  await bcrypt.compare(password,user.password);

//      if(!isMatched){
//       throw new Error("Invalid Credentials!")
//      }
//      if(isMatched){
//       token =  jwt.sign({id : user._id,email : user.email},process.env.JWT_SECRET,{expiresIn :"1d" })
//      }


//      successRes(res,200,true,"User Login Successfully!",undefined,token)
//     } catch (error) {
//         next(error.message)
//     }
// }

const login = async(req,res,next) => {
  try {
    const {email,password} = req.body;
    let token;

    if(!email || !password){
      throw new Error("All Feilds are Required!")
    }
  
    const user  = await User.findOne({email : email});
    console.log("user --- >",user);
    
   if(!user){
    throw new Error("User Not Found!")
   }
   
   let isMatched =  await bcrypt.compare(password,user.password);
     
    if(!isMatched){
      throw new Error("User not Found!")
    }

    if(isMatched){
     token =  jwt.sign({id: user._id , email : user.email},process.env.JWT_SECRET,{expiresIn : "1d"})
    }

    // console.log("Ponka");
    successRes(res,200,true,"User Login Successfully!",undefined,token)
   
  } catch (error) {
    next(error.message)
  }
}

// const resendOtp = async (req, res, next) => {
//   try {
//     const body = req.body;

//     if (!body.email) {
//       throw new Error("Email is Required!");
//     }

//     const user = await User.findOne({ email: body.email });

//     if (!user) {
//       throw new Error("User Not Found!");
//     }

//     user.otp = null;
//     user.otpExpiry = null;

//     const otp = uuidv4().slice(0, 4);
//     const otpExpiry = Date.now() + 60000;

//     user.otp = otp;
//     user.otpExpiry = otpExpiry;

//     const resendOtp = await sendEmailOTP(body.email, otp);

//     await user.save();

//     return successRes(res, 200, true, `Resend ${resendOtp}`, undefined, null);
//   } catch (error) {
//     next(error.message);
//   }
// };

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

const resendOtp = async (req,res,next) => {
  try {
    const body = req.body;

  if(!body.email){
    throw new Error("Email is required!")
  }

  const user = await User.findOne({email : body.email});

  if(!user){
  throw new Error("User Not Found!")
  }

  user.otp = null;
  user.otpExpiry = null;


  const otp = uuidv4().slice(0,4)
  const otpExpiry = Date.now() + 300000;

  user.otp = otp;
  user.otpExpiry = otpExpiry;


  await user.save();
 const resendOtp = await sendEmailOTP(body.email,otp);


 successRes(res,200,true,`Resend ${resendOtp}`,undefined,null);


  } catch (error) {
    next(error.message)
  }
}

const verifyOtp = async (req,res,next) => {
  try {
    const body = req.body;

    if(!body.email || !body.otp){
      throw new Error("Email and OTP is Required!")
    }

    const user = await User.findOne({email:body.email});

    if(!user){
      throw new Error("User not Found!")
    }

    if(user.otpExpiry < Date.now()){
      throw new Error("OTP has Expires")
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

  successRes(res,200,true,"Email Verified Successfully!");
  

  } 
  catch (error) {
  next(error.message)  
  }
}
// const verifyOtp = async (req, res, next) => {
//   try {
//     const body = req.body;
//     // console.log(body);

//     if (!body.email || !body.otp) {
//       throw new Error("Email and OTP is Required!");
//     }

//     const user = await User.findOne({ email: body.email });

//     if (!user) {
//       throw new Error("User Not Found!");
//     }

//     if (user.otpExpiry < Date.now()) {
//       throw new Error("OTP has Expired!");
//     }

//     if (user.otp != body.otp) {
//       throw new Error("Invalid OTP");
//     }

//     if (user.otp === body.otp) {
//       user.otp = null;
//       user.otpExpiry = null;
//       user.isEmailVerified = true;
//     }

//     await user.save();

//     return successRes(
//       res,
//       200,
//       true,
//       `Email Verified Successfully!`,
//       undefined,
//       null,
//     );
//   } catch (error) {
//     next(error.message);
//   }
// };

// const forgotPassword = async (req, res, next) => {
//   try {
//     const otp = uuidv4().slice(0, 6);
//     const { email, newPassword, confirmPassword } = req.body;

//     if (!email) {
//       throw new Error("Email is Required!");
//     }

//     const user = await User.findOne({ email: email });

//     if (!user) {
//       throw new Error("User Not Found!");
//     }

//     const forgotOtp = await sendEmailOTP(email, otp);

//     user.forgotPassword = otp;

//     await user.save();

//     successRes(res, 200, true, "Hi OK", undefined, null);
//   } catch (error) {
//     next(error.message);
//   }
// };


const forgotPassword = async(req,res,next) => {
try {
  const {email} = req.body

  if(!email){
    throw new Error("Email is Required!")
  }

  const otp = uuidv4().slice(0,6);


  const user = await User.findOne({email : email});

  if(!user){
    throw new Error("User not Found!")
  }


  const forgotOtp = await sendEmailOTP(email,otp);
  user.forgotPassword =  otp;
   
  await user.save();

  successRes(res,200,true,"Send Successfully!",undefined,null)
} 
catch (error) {
  next(error.message)
}
}
// const updatePassword = async(req,res,next) => {
//   try {
//     const {password,newPassword,confirmPassword,email} = req.body;
//      let user;
//     if(!email || !password || !newPassword || !confirmPassword){
//         throw new Error("All Feilds are Required!")
//     }
     
//     if(email){
//         user = await User.findOne({email : email})
//     }
//     console.log(user.forgotPassword);
    
//     if(password != user.forgotPassword){
//         throw new Error("Incorrect Password!")
//     }
    
//     if(newPassword != confirmPassword){
//         throw new Error("New Password Doesn't match!")
//     }else{
//       const hashedPass =  await bcrypt.hash(confirmPassword,12);
//       user.password = hashedPass;
//       user.forgotPassword = null;

//       await user.save()
//     }

//     successRes(res,200,true,"Password Updated Successfully!",undefined,null)
    



//   } catch (error) {
//    next(error.message) 
//   }
// }

const updatePassword = async (req,res,next) => {
  try {
    const {email,password,newPassword,confirmPassword} = req.body;
    
    if(!email || !password || !confirmPassword || !newPassword){
      throw new Error("All Feilds are Required!")
    }
  const user = await User.findOne({email:email});

   if(!user){
  throw new Error("User Not Found!")
   }

   if(password != user.forgotPassword){
    throw new Error("Password/OTP doesnt match!")
   }
  if(newPassword != confirmPassword){
    throw new Error("New Password and Confirm Password must match")
  }

  const hashedPass = await bcrypt.hash(confirmPassword,12);
  user.password = hashedPass
  user.forgotPassword = null;

  await user.save()

  successRes(res,200,true,"Password Updated Successfully!",undefined,null);



  } catch (error) {
    next(error.message)
  }
}

export { resendOtp, verifyOtp, forgotPassword, updatePassword,login };
