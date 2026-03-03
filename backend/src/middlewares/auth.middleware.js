// src/middlewares/auth.middleware.js
const jwt = require("jsonwebtoken"); // JWT-ийг шалгах сан

module.exports = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) return res.status(401).json({ message: "No token provided" });

  const [type, token] = header.split(" ");
  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "Invalid authorization format" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // { userId, role, email, iat, exp }
    next();
  } catch {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};