const mongoose = require('mongoose');
const likeSchema = new mongoose.Schema({
    blogId :{
        type : mongoose.Schema.Types.ObjectId,
         ref:'blogs',
         required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
       ref :'user',
       required:true
        }
});
likeSchema.index({blogId:1,userId:1},{unique:true});
module.exports = mongoose.model('like',likeSchema);