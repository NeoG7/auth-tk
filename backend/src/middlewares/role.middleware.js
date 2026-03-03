// src/middlewares/role.middleware.js
// үүрэгтэй хандах зөвшөөрөл шалгах middleware factory
module.exports = (...allowedRoles) => {
  return (req, res, next) => { // бодит middleware функц
    if (!req.user?.role) {
      return res.status(401).json({ message: "No role in token" }); // токен дотор роль заагдаагүй
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden (role)" }); // зөвшөөрөгдөөгүй роль бол хориглоно
    }

    next();
  };
};