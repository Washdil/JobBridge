const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!role.includes(req.user.role)) {
      return res.status(403).json({ message: "forbidden" });
    }
    next();
  };

module.exports = authorize;
