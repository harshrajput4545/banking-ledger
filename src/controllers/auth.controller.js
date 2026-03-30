const userModel=require('../model/user.model');
const express=require('express');
const jwt=require('jsonwebtoken');

async function userRegisterController(req, res) {
  try {
    const { email, name, password } = req.body;

    const isExist = await userModel.findOne({ email });

    if (isExist) {
      return res.status(400).json({ message: "email already exists" });
    }

    const user = await userModel.create({
      email,
      name,
      password
    });
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });  
res.cookie('token',token);
    return res.status(201).json({
      message: "User registered successfully",
      user,
      token,
      name:user.name 
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}

module.exports = { userRegisterController };