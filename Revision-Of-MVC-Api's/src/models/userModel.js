import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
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
        minLength : [8 , "Password must be 8 characters Long!"]
    },
    
},{
    timestamps : true
})



const User = mongoose.model("users",userSchema);
export default User