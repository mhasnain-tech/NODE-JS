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


const userController = async(req,res,next) => {
    try {
        const body = req.body;
        
        if(!body.email || !body.password || !body.username) {
            throw new Error("All Feilds are Required!")
        }

    const query = {
        $or : [
            {email : body.email},
            {password: body.password}
        ]
    }

    const isExistUser = await User.findOne(query);

    if(isExistUser) {
        throw new Error("User Already Exist Please Try another Email or Password")
    }
         
        const user = new User(body);
        const otp = uuidv4().slice(0,4);
        const otpExpiry = Date.now() + 60000

    // const hashedOTP =    await bcrypt.hash(otp,12)
    const hashedPass =   await  bcrypt.hash(body.password,12);
        user.password = hashedPass;
        user.otp = otp;
        user.otpExpiry = otpExpiry

        await user.save();


        const otpExistOrNot = await sendEmailOTP(body.email,otp);

        return successRes(res,200,true,`User Signup Successfully! and ${otpExistOrNot}`,undefined,null)

    } 
    catch (error) {
        next(error.message)
    }
}


export {userController}