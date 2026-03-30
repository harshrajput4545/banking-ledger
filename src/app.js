const express=require('express');
const app=express();
const cookieParser=require('cookie-parser');
const authRoutes=require('./routes/auth.routes'); 
app.use("/api/auth", authRoutes);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

module.exports=app;