const mongoose=require('mongoose');
const connectDB=async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/practice");
        console.log("Mongo DB connected Successfully");
    }
    catch(err){
        console.log(err.message);
    }
}
module.exports=connectDB;