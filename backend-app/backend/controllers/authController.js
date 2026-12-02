import User from "../models/userModel.js";
import jwt from 'jsonwebtoken'
const signupController = async(req, res) => {
  try {
    const userData = req.body;
    if(!userData.email  || !userData.password || !userData.username){
        return res.status(400).json({
            status : "false",
            message :"All Fields are Required!"
        })
    }
    const user = new User(userData);
    if(user){
   await user.save()
    }
    
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET_KEY
    );
    
    // 2. Response mein token bhi bhejo
    res.status(200).json({
      status: "true",
      message: "User Signup Successfully!",
      token: token, // <-- Yeh add karo
    });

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
  console.log(email);
  
     const user = await User.findOne({email : email});
     console.log("User ---->",user);

     if (!user) {
      return res.status(404).json({
        status: "false",
        message: "user not found",
      });
    }

    if (user.password !== password) {
      return res.status(400).json({
        status: "false",
        message: "invalid credientials",
      });
    }

    if (user.email !== email) {
      return res.status(400).json({
        status: "false",
        message: "invalid credientials",
      });
    }

    const token = jwt.sign(
      {
       id: user._id,
       email : user.email
      },
     process.env.JWT_SECRET_KEY,
      // { expiresIn: 60 * 60 }
    );

    res.status(200).json({
      status: "true",
      message: "user logged in successfully",
      token : token
    });
     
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