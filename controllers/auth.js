const User = require("../models/user.js");
const bcrypt = require("bcrypt");

// 1. Render Register Form
const register = (req, res) => {
  res.render("auth/register.ejs");
};

// 2. Process Registration
const registerUser = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    await User.create({
      username: req.body.username,
      password: hashedPassword,
    });
    res.redirect("/auth/login");
  } catch (error) {
    res.redirect("/auth/register");
  }
};

// 3. Render Login Form
const login = (req, res) => {
  res.render("auth/login.ejs");
};

// 4. Process Login
const loginUser = async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (user && (await bcrypt.compare(req.body.password, user.password))) {
    req.session.user = { username: user.username, _id: user._id };
    res.redirect("/");
  } else {
    res.send("Login failed.");
  }
};

// 5. Sign Out
const signOut = (req, res) => {
  req.session.destroy();
  res.redirect("/");
};

// IMPORTANT: Make sure these names match your routes/auth.js exactly!
module.exports = {
  register,
  registerUser,
  login,
  loginUser,
  signOut,
};
