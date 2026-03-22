const mongoose=require('mongoose');
const userschema=new mongoose.Schema({
    name:{
        require: true,
        type: String
    },
    email:{
        require: true,
        unique: true,
        type: String
    },
    password:{
        required: true,
        type: String
    }
},{timestamps: true});
module.exports=mongoose.model('User',userschema);