const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcrypt');

router.post('/', async (req, res) => {
  try {
    const { userId, name, gmail, password } = req.body;

    if (!userId || !name || !gmail || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    
    const hashpassword = await bcrypt.hash(password, 10);

   
    const user = new User({
      userId,     
      name,
      gmail,
      password: hashpassword
    });

    await user.save();

    console.log('Registration successful');
    res.status(201).json({ message: 'Registration successful!' });
  } catch (err) {
    console.error('Error in registration:', err);
    if (err.code === 11000) {
      
      return res.status(400).json({ message: 'User ID already exists.' });
    }
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
});

module.exports = router;
