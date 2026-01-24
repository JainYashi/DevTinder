const express=require("express");
const {userAuthMiddleware}=require("../middleware/auth");
const {ConnectionRequest}=require("../models/connectionRequest");
const User=require("../models/user");

const requestRouter=express.Router();

requestRouter.post("/request/send/:status/:toUserId",userAuthMiddleware,async (req,res)=>{
try{
const fromUserId=req.user._id;
const toUserId=req.params.toUserId;
const status=req.params.status;

const statusValues=["ignored","interested"];
if(!statusValues.includes(status)){
    throw new Error("Invalid status value");
}
const existingRequest=await ConnectionRequest.findOne({
    $or:[
        {fromUserId,toUserId},
        {fromUserId:toUserId,toUserId:fromUserId}    ]
})
if(existingRequest){
    throw new Error("Connection request already exists !!");
}
const newRequest=new ConnectionRequest({
    fromUserId,toUserId,status
})
 const data=await newRequest.save();
 res.status(201).json({
    "message":"Connection request sent successfully",
    "data":data
 })
}
catch(err){
res.status(500).send("ERROR "+err.message);
}
})

requestRouter.post("/request/review/:status/:requestId",userAuthMiddleware,async(req,res)=>{
    try{
 const loggedInUser=req.user;
 const status=req.params.status;
 const requestId=req.params.requestId;
 const allowedStatus=["accepted","rejected"];
 if(!allowedStatus.includes(status)){
    throw new Error("Invalid status value");
 }
 const connectionRequest= await ConnectionRequest.findOne({
_id:requestId,
toUserId:loggedInUser._id,
status:"interested"

 })
 if(!connectionRequest){
    throw new Error("No such connection request found");
 }
 connectionRequest.status=status;
 await connectionRequest.save();
 res.status(200).json({message:`Connection request ${status}`,data:connectionRequest});
    }catch(err){
    res.status(500).send("ERROR "+err.message);
    }
})

module.exports={requestRouter};