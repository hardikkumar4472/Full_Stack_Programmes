const User=require('../model/user');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
exports.register=async(req,res)=>{
    try{
        const {name, email, password}=req.body;
        let user=await User.findOne({email});
        if (user){
            return res.status(400).json("User already exist");
        }
        const hashed=await bcrypt.hash(password,10);
        user=await User.create({
            name, email, password:hashed
        })
        const token=jwt.sign({id: user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
        res.json({token, user});
        console.log('User Created successfully');
    }
    catch(err){
        return res.status(500).json(err.message);
    }
}
exports.login=async(req,res)=>{
    try{
        const {email, password}=req.body;
        const user=await User.findOne({email});
        if (!user){
            res.status(500).json("Invalid Credentials");
        }
        const match=await bcrypt.compare(password, user.password);
        if (!match){
            res.status(500).json("Invalid Credentials");
        }
        const token=jwt.sign({id: user._id},process.env.JWT_SECRET,{expiresIn: '7d'});
        return res.status(200).json({token, user});
    }
    catch(err){
        return res.status(400).json("Invalid Credentials");
    }
}