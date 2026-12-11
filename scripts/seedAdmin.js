
require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('../config/database');
const User = require('../model/user');

const seedAdmin = async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error(
        'ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD must be configured'
      );
    }

    if (ADMIN_PASSWORD.length < 6) {
      throw new Error('Admin password must be at least 6 characters');
    }

    await connectDB();

    const email = ADMIN_EMAIL.toLowerCase().trim();

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      existingUser.role = 'admin';
      existingUser.name = ADMIN_NAME;
      await existingUser.save();

      console.log('Existing user successfully promoted to admin!');
    } else {
      await User.create({
        name: ADMIN_NAME,
        email,
        password: ADMIN_PASSWORD,
        role: 'admin'
      });

      console.log('Admin account created successfully!');
    }
  } catch (error) {
    console.error('Admin seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedAdmin();
