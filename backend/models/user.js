const mongoose = require('mongoose');

const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
    timeStamp:{type:Date,default:Date.now,index:true},
    userId : {type:String,required:true,unique:true},
    name : {type:String,required:true},
    gmail : {type:String,required:true,lowercase:true},
    password :{type:String,required:true,minlength:8}
});
module.exports = mongoose.model('user',userSchema);