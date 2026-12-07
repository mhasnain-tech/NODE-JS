import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    username : {
        type : String,
        minLength : [3,"Username must be 3 chracters long!"],
        unique : true,
        required : true
    },
    email : {
        type: String,
        required : true,
        unique: true
    },
    password : {
        type: String,
        required : true,
        minLength : [8,"Password must be 8 chracters long!"]
    },
    role : {
        type : String,
        default : "Student"
    },
    otp : String,
    otpExpiry : {
        type : Date
    },
    isEmailVerified : {
        type: Boolean,
        default : "false"
    },
    age : Number,
},{
    timestamps : true
})

const User = mongoose.model("users" , userSchema)

export default User