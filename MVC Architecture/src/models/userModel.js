import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : String,
    age : Number,
    email : {
        type : String,
        unique : true ,
        required : true
    },
    password : {
        type : String,
        required : true,
        minLength : [8,"Password must be 8 characters long!"],
        default : "oejinq   p   wem"
    }
})

const User = mongoose.model("users" , userSchema);

export default User;