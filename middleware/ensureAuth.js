module.exports = function ensureAuth(req,res,next){
  if(req.session && req.session.userId) return next();
  req.session.returnTo = req.originalUrl;
  return res.redirect('/login');
};
