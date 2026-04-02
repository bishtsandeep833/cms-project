const jwt = require('jsonwebtoken');

const isLoggedIn = async (req,res, next) =>{
  
  try {

    console.log("req.cookies",req.cookies)  
    const token = req.cookies.jwt;
    console.log("token",token)
    if(!token) return res.redirect('/admin/')

    const tokenData = jwt.verify(token, process.env.JWT_SECRET);
    console.log("tokenData",tokenData)
    req.role = tokenData.role;
    req.fullname = tokenData.fullname;
    next();
  } catch (error) {
    res.status(401).send('Unauthorized: Invalid Token');
  }
}

module.exports = isLoggedIn