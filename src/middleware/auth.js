const jwt=require('jsonwebtoken');
const User=require('../models/user');
const userAuthMiddleware=async (req,res,next)=>{
    try{
const token=req.cookies.token;
if(!token){
    throw new Error("Unauthorized access");
}
const decodedObject=jwt.verify(token,"devTinder342@project");
const user=await User.findById(decodedObject._id);
if(!user){
    throw new Error("User not found");
}
req.user=user;
next();
    }
    catch(err){
        res.status(401).send("Unauthorized: " + err.message);
    }
    
    
}
module.exports={userAuthMiddleware};