const bcrypt = require("bcryptjs");
const User = require("../models/User");

const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, Email and password are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exist" });
    }

    const hashedPass = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPass,
      role: role || "jobseeker",
    });

    res
      .status(200)
      .json({ message: "registration successful", userId: user._id });
  } catch (error) {
    next(error);
  }
};

module.exports = { register };
