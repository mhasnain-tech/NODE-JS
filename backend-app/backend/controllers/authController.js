import User from "../models/userModel.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { sendEmailOTP } from "../service/email.js";
import { v4 as uuidv4 } from 'uuid';
import dotenv from "dotenv"


dotenv.config()

const signupController = async(req, res) => {
  try {
    const userData = req.body;
    if(!userData.email  || !userData.password || !userData.username){
        return res.status(400).json({
            status : "false",
            message :"All Fields are Required!"
        })
    }

    bcrypt.genSalt(12, function(err, salt) {
      bcrypt.hash(userData.password, salt, async function(err, hash) {
          // Store hash in your password DB.
          const user = new User(userData);
          if(user){
            user.password = hash
         await user.save()

        const otp = uuidv4().slice(0,4);
        console.log("otp" , otp);
        


        sendEmailOTP(userData.email,otp)

           res.status(200).json({
            status : "true",
            message : "User Signup Successfully!"
           })
          }

          // console.log("hash", hash )
      });
  });
  

    
    // const token = jwt.sign(
    //   {
    //     id: user._id,
    //     email: user.email,
    //   },
    //   process.env.JWT_SECRET_KEY
    // );
    
    // 2. Response mein token bhi bhejo
    // res.status(200).json({
    //   status: "true",
    //   message: "User Signup Successfully!",
    //   token: token, // <-- Yeh add karo
    // });

  } catch (error) {
   

    res.status(400).json({
        status : "false",
        message : error.message
    })
  }
};



const loginController = async(req,res) => {
 try {
  const {email , password} = req.body;
  // console.log(email);
  
     const user = await User.findOne({email : email});
    //  console.log("User ---->",user);

     if (!user) {
      return res.status(404).json({
        status: "false",
        message: "user not found",
      });
    }

    // if (user.password !== password) {
    //   return res.status(400).json({
    //     status: "false",
    //     message: "invalid credientials password!",
    //   });
    // }

    // if (user.email !== email) {
    //   return res.status(400).json({
    //     status: "false",
    //     message: "invalid credientials",
    //   });
    // }

    bcrypt.compare(password, user.password, function(err, result) {
      // result == true
      if(result){
        console.log("Chal gya.. ")
        res.status(400).json({
          status: "true",
          message: "User Login Successfully",
        });
      }else{
        console.log("Else chala bcrypt nhi ");
         res.status(400).json({
              status: "false",
              message: "invalid credientials password!",
            });
      }
  });

    // const token = jwt.sign(
    //   {
    //    id: user._id,
    //    email : user.email
    //   },
    //  process.env.JWT_SECRET_KEY,
    //   // { expiresIn: 60 * 60 }
    // );

    // res.status(200).json({
    //   status: "true",
    //   message: "user logged in successfully",
    //   token : token
    // });

    
    // res.status(200).send("User Loggedin Successfully!");
    
 } catch (error) {
  console.log(error.message);
  
 }
} 


const verifyController = async(req,res) => {
try {
    const {token} = req.body;
  console.log(token);
  
    if(!token){
     return res.status(401).json({
      status : "false",
      message : "Token Not Found || Expired!"
     })
    }

  //  verify my token 

  const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
  const user = await User.findById(decoded.id);

  if(!user){
    return res.status(404).json({ status: "false", message: "User not found" });
  }

  res.status(200).json({ status: "true", message: "Verified", user });
  console.log(decoded);
  

} catch (error) {
  res.status(403).json({ status: "false", message: "Invalid token" });
  console.log(error.message);
  
}
}

export {signupController , loginController , verifyController}