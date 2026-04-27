require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const commentRoutes = require("./routes/comment");
const subscribeRoute = require("./routes/Subscribe");

const cors = require('cors');
const bycrpt = require('bcrypt');
const connectDB = require('./config/database');
const addapi = require('./routes/add.js');
const saveapi = require('./routes/save');
const likeapi = require('./routes/like');
const register = require('./routes/register');
const login = require('./routes/login');
const PORT = process.env.PORT||3000;
const app = express();
connectDB();
app.use(express.json());
app.use(cookieParser()); 
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,              
}));
app.use('/add',addapi);
app.use('/save',saveapi);
app.use('/like',likeapi);
app.use('/register',register);
app.use('/login',login);
app.use("/comment", commentRoutes);
app.use("/subscribe", subscribeRoute);
app.listen(PORT,()=>
{
    console.log("backend is running");
});