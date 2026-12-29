const express = require("express");
const router = express.Router();
const protected = require("../middleware/auth");

router.get("/me", protected, (req, res) => {
  res.json({
    message: "profile fetched",
    user: {
      id: req.user.id,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

module.exports = router;
