import mongoose from "mongoose";

const userSchema  = new mongoose.Schema({
    username : String,
    age : Number,
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true,
        minLength : [6 , "Password must be 6 chracters long!"]
    },
    about : String,
},{
    timestamps : true
})

const User = mongoose.model("users" , userSchema)

export default User