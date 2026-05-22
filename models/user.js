import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:true,// Mandatory
        unique:true // No duplicate emails,Primary Key
    },
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true,
        default:"user" // Default role is "user"
    },
    password:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true,
        default:"Not given"
    },
    isDisabled:{
        type:Boolean,
        required:true,
        default:false // Default is not disabled
    },
    isEmailVerified:{
        type:Boolean,
        required:true,
        default:false // Default is not verified
    }
})

const User = mongoose.model("users",userSchema);

export default User;