module.exports = function isAdmin(req, res, next) {
  if (req.userRole !== "admin") {
    return res.status(403).json({ message: "Solo el administrador puede realizar esta acción" });
  }
  next();
};
