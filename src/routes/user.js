const express=require("express");
const {userAuthMiddleware}=require("../middleware/auth");
const {ConnectionRequest}=require("../models/connectionRequest");
const User=require("../models/user");

const userRouter=express.Router();

userRouter.get("/user/requests/received",userAuthMiddleware,async(req,res)=>{
try{
    const user=req.user;
    const requests=await ConnectionRequest.find(
        {toUserId:user._id,
            status:"interested"
        }
    ).populate("fromUserId",["firstName","lastName","photoUrl","about","skills","age","gender"]);
    res.status(200).json({data:requests});

}catch(err){
    res.status(500).send("Server Error: " + err.message);
}
});
userRouter.get("/user/connections",userAuthMiddleware,async(req,res)=>{
    try{
        const user=req.user;    
        const connections= await ConnectionRequest.find({
            $or:[
                {fromUserId:user._id, status:"accepted"},
                {toUserId:user._id, status:"accepted"}
            ]
        }).populate("fromUserId toUserId",["firstName","lastName","photoUrl","about","skills","age","gender"]);
        const formattedConnections = connections.map(conn => {
            if(conn.fromUserId._id.equals(user._id)){
                // Current user is sender, return receiver details
                return {
                    _id: conn._id,
                    user: conn.toUserId,
                    status: conn.status
                };
            } else {
                // Current user is receiver, return sender details
                return {
                    _id: conn._id,
                    user: conn.fromUserId,
                    status: conn.status
                };
            }
        });
        
        res.status(200).json({data:formattedConnections});
        // res.status(200).json({data:connections});

    }catch(err){
        res.status(500).send("Server Error: " + err.message);
    }
});
userRouter.get("/user/feed",userAuthMiddleware,async(req,res)=>{
  try{
const user=req.user;
const page=parseInt(req.query.page) || 1;
let limit=parseInt(req.query.limit) || 10;
limit=limit>50?50:limit;
const skip=(page-1)*limit;

const hiddenUser= await ConnectionRequest.find({
    $or:[
        {fromUserId:user._id},
        {toUserId:user._id}
    ]
}).select("fromUserId toUserId");

const hiddenUserIds=new Set();
hiddenUser.forEach(connection=>{
    hiddenUserIds.add(connection.fromUserId.toString());
    hiddenUserIds.add(connection.toUserId.toString());
});

const feedUsers=await User.find({
    _id:{$ne:user._id, $nin:Array.from(hiddenUserIds)}
}).select("firstName lastName photoUrl about skills age gender").skip(skip).limit(limit);

res.status(200).json({data:feedUsers});
  }
  catch(err){
    res.status(500).send("Server Error: " + err.message);
  }
});
module.exports={userRouter};