const express = require("express");
const router = express.Router();

// Signup route
router.post("/signup", (req, res) => {
  const { username, email, password } = req.body;

  console.log("User Data:", username, email, password);

  res.json({
    message: "Signup successful ✅",
    user: { username, email }
  });
});

// Login route
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  res.json({
    message: "Login successful ✅"
  });
});

module.exports = router;
