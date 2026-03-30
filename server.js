require('dotenv').config()
const app=require('./src/app');
const express=require('express'); 

const connectDB=require('./src/config/db');
app.listen(4000,()=>{
    console.log("server is running on port 4000");
})
connectDB();