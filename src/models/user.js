const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const userSchema =  mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        minlength:4,
        maxlength:50,
        trim:true
    },
    lastName:{
        type:String,
    },
    emailId:{
        type:String,
        lowercase:true,
        unique:true,
        index:true,
        required:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:6,
    },
    age:{
        type:Number,   
        min:18, 
    },
    gender:{
        type:String,
        validate(value){
            if(!['male', 'female', 'other'].includes(value.toLowerCase())){
                throw new Error("Invalid gender");
            }
        }
    },
    photoUrl:{
        type:String,
        default:"https://i.pinimg.com/736x/cd/4b/d9/cd4bd9b0ea2807611ba3a67c331bff0b.jpg",
    },
    about:{
        type:String,
        default:"Hey there! I am using DevTinder."
    },
    skills:{
        type:[String],
    }
},{
    timestamps:true
});
userSchema.methods.getJWTToken =async function(){
    const token=await jwt.sign({_id:this._id},"devTinder342@project",{expiresIn:'1d'});
    return token;
}
userSchema.methods.validatePassword =async function(password){
    const passwordHash =this.password;
    const isPasswordMatch=await bcrypt.compare(password,passwordHash);
    return isPasswordMatch;
}
    const User=mongoose.model('User',userSchema);
    module.exports=User;
