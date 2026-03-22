const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const connectDB=require('./config/db')
connectDB();
require("dotenv").config()
const authRoutes=require('./routes/auth.routes');
const app=express();
app.use(cors());
app.use(express.json());
app.use("/api/auth",authRoutes);
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});