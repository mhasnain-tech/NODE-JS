import User from "../models/userModel.js";

const signupController = async(req,res) => {
    try {
        const userData = req.body;
        console.log(userData);
        
        const user = new User(userData); 

        if(!user){
            return res.status(400).json({
                status : "false",
                msg : "Invalid Credentials"
            })
        }
        if(user){
            await user.save()
        }
    res.status(200).json({
        status : "true",
        message : "User Signup Succesfully!",
        data : user
    })

    } catch (error) {
        res.status(400).json({
            status : false,
            message : "User not Created!",
           error :  error.message
        })
    }
}
const loginController = async(req,res) => {
    try {
        const {email,password} = req.body;
        console.log(userData);
        
        if(!email || !password){
            return res.status(400),json({
                status : "false",
                message: "All Feilds are Required!"

            })
        }

        const user = new User.find({email : email , password : password}); 

      
   if(user){
    res.status(200).json({
        status : "true",
        ""
    })
   }

    } catch (error) {
        res.status(400).json({
            status : false,
            message : "User not Created!",
           error :  error.message
        })
    }
}


export {signupController,loginController}