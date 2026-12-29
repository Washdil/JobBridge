const { JsonWebTokenError, TokenExpiredError } = require("jsonwebtoken");

const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR]: ${err.message}`);
  console.error(err.stack);

  if (err.code == 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(400).json({ message: `${field} already exists` });
  }

  if (err.name == "ValidatorError") {
    const messages = Object.values(err.errors).map((e) => e.message);

    return res.status(400).json({ message: message.join(", ") });
  }

  if (err.name == "JsonWebTokenError") {
    return res.status(401).json({ message: "invalid token" });
  }

  if (err.name == "TokenExpiredError") {
    return res.status(401).json({ message: "Token Expired" });
  }

  const status = err.statusCode || 500;
  res.status(500).json({ message: err.message || "Internal server error" });
};

module.exports = errorHandler;
