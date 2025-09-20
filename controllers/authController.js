const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.showRegister = (req,res)=> res.render('auth/register',{ title:'Register' });

exports.register = async (req,res)=>{
  try{
    const { username, email, phone, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, phone, passwordHash });
    req.session.userId = user._id;
    req.session.username = user.username;
    res.redirect('/');
  }catch(err){
    res.render('auth/register',{ error: err.message });
  }
};

exports.showLogin = (req,res)=> res.render('auth/login',{ title:'Login' });

exports.login = async (req,res)=>{
  try{
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if(!user) return res.render('auth/login',{ error:'User not found' });
    const ok = await user.comparePassword(password);
    if(!ok) return res.render('auth/login',{ error:'Invalid password' });
    req.session.userId = user._id;
    req.session.username = user.username;
    const redirectTo = req.session.returnTo || '/';
    delete req.session.returnTo;
    res.redirect(redirectTo);
  }catch(err){
    res.render('auth/login',{ error: err.message });
  }
};

exports.logout = (req,res)=>{
  req.session.destroy(err=>{
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
};

exports.showForgot = (req,res)=> res.render('auth/forgot',{ title:'Forgot Password' });
exports.forgot = (req,res)=>{
  // Demo only: not sending email
  res.render('auth/forgot',{ message:'If this email exists, a reset link would be sent (demo)' });
};
