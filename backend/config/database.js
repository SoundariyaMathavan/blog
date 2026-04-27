const mongoose = require('mongoose');
const connectDB = async () =>
{
   try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("conected to mongo db");
   }
   catch(err){
     console.log("error in connecting mongoDB",err.message);
   }
};
module.exports = connectDB;
