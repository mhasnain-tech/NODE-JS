import jwt from 'jsonwebtoken'
import User from '../models/userModel.js';
const errorMiddleWare = (err,req,res,next) => {

    console.log(err);

    const statusCode = err.statusCode || 500;
    const message = err || err.message || "Bad Request";
    return res.status(statusCode).json({
        status : "false",
        message : message
    })
    
}


const validateUser = (req,res,next) => {
      const token = req.headers.authorization.split(" ")[1];
            // console.log(token)
           
            if(!token){
                throw new Error("Update Something or add bro!")
            }
      
            const decodedUser = jwt.verify(token,process.env.JWT_SECRET);
           
   if(decodedUser){
    req.user = decodedUser
    next()
   }

}

const adminAuthority = async (req,res,next) => {
    try {
        const currentUser = req.user;
        const userDetails = await User.findOne({email : currentUser.email});

        if(userDetails){

            if(userDetails.role !== "admin"){
           throw new Error("Only Admin can Create Products!")
            }else(
                next()
            )
        }
        
    } catch (error) {
     next(error.message)   
    }
}

export {errorMiddleWare,validateUser,adminAuthority}