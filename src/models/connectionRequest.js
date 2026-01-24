const mongoose=require('mongoose');
const User=require('./user');

const connectionRequest=mongoose.Schema({
    fromUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'
    },
    toUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'
    },
    status:{
        type:String,
        enum:{
            values:["ignored","interested","accepted","rejected"],
            message:"Invalid status value"
        },
        required:true,
    }
},{timestamps:true});

connectionRequest.pre("save",async function (next){
    if(this.fromUserId.equals(this.toUserId)){
        throw new Error("Cannot send connection request to yourself");
    }
})

connectionRequest.index({fromUserId:1,toUserId:1});

const ConnectionRequest=mongoose.model('ConnectionRequest',connectionRequest);
module.exports={ConnectionRequest};