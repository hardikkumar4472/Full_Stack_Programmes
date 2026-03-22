const { Timestamp } = require('bson');
const mongoose=require('mongoose');
const issueSchema=new mongoose.Schema({
    title:{
        type: String,
        require: true
    },
    description:{
        type: String,
        require: true
    },
    priority:{
        type: String,
        enum: ['low','medium','sever'],
        default: 'medium',
        require: true
    },
    status:{
        type: String,
        enum: ['open','in progress','closed'],
        default: 'open',
        require: true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }
},{timestamps:true});
module.exports=mongoose.model('Issue',issueSchema);