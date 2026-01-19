const express=require('express');
const app=express();    

app.use("/hello",(req,res)=>{
    res.send('Hello from Express server hello');
})
app.use("/",(req,res)=>{
    res.send('Hello from Express server');
})
app.use("/data",(req,res)=>{
    res.send('Hello from Express server data');
})
app.listen(7777,()=>{
    console.log('Server is running on port 7777');  
})