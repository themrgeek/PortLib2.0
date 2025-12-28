import { supabase, supabaseAdmin } from '../config/supabase.js';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false, 
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const register = async (req, res) => {
  const { student_id, email, password } = req.body;

  if (!student_id || !email || !password) {
    return res.status(400).json({ error: 'Student ID, email, and password are required' });
  }

  try {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) throw authError;

    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .insert([
        { 
          id: authData.user.id, 
          student_id, 
          email, 
          role: 'student' 
        }
      ]);

    if (profileError) throw profileError;

    const otp = Math.floor(100000 + Math.random() * 900000);
    
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Welcome to PortLib - Your OTP',
      text: `Your registration OTP is ${otp}. Welcome to the Portable Library Management System!`,
    });

    res.status(201).json({ 
      message: 'Student registered successfully. Please check your email for OTP.',
      user: { id: authData.user.id, email: authData.user.email, student_id }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    res.status(200).json({ 
      message: 'Login successful',
      session: data.session
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

export const updatePassword = async (req, res) => {
  const { newPassword } = req.body;
  const accessToken = req.headers.authorization?.split(' ')[1];

  if (!newPassword) {
    return res.status(400).json({ error: 'New password is required' });
  }

  if (!accessToken) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const { data, error } = await supabase.auth.updateUser({
        password: newPassword
    }, { accessToken });

    if (error) throw error;

    res.status(200).json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
