import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : String,
    email : {
        type : String,
        required :true,
        unique : true
    },
    password : {
        type : String,
        required : true,
        minLength : [6 , "Password must be 6 Chracters long!"]
    }
},{
    timestamps : true
})


const User = mongoose.model("users" , userSchema)
export default User