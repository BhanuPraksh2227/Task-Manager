const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  console.log('Auth Middleware - Token:', token);
  if (!token){
    console.log("Token checking..")
    return res.status(401).json({ error: 'No token, authorization denied' });
  }
  console.log("decoding...")
  try {
    console.log(process.env.JWT_SECRET)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded:",decoded)
    req.user = decoded.userId;
    next();
  } catch (err) {
    console.log("error",err)
    res.status(401).json({ error: 'Token is not valid' });
  }
};
