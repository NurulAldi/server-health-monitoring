const nodemailer = require('nodemailer');
require('dotenv').config();

/**
 * Konfigurasi Nodemailer Transport untuk SMTP
 */
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT),
  secure: false, // true untuk 465, false untuk port lain
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

/**
 * Verifikasi koneksi email saat startup
 */
const verifyEmailConnection = async () => {
  try {
    await transporter.verify();
    console.log('Email server is ready to send messages');
  } catch (error) {
    console.error('Email server connection failed:', error.message);
    console.log('Please check your email configuration in .env file');
  }
};

module.exports = {
  transporter,
  verifyEmailConnection,
};
