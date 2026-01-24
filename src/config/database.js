const mongoose = require('mongoose');

const connectDB=async()=>{
    await mongoose.connect("mongodb+srv://jainy5089_db_user:PZS5cwk9by2caOeF@cluster0.rspmufr.mongodb.net/devTinder");
}
module.exports=connectDB;
// mongodb+srv://jainy5089_db_user:PZS5cwk9by2caOeF@cluster0.rspmufr.mongodb.net/