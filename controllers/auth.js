const User = require("../models/user.js");
const bcrypt = require("bcrypt");

const register = (req, res) => {
  res.render("auth/register.ejs");
};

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

const login = (req, res) => {
  res.render("auth/login.ejs");
};

const loginUser = async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (user && (await bcrypt.compare(req.body.password, user.password))) {
    req.session.user = { username: user.username, _id: user._id };
    res.redirect("/");
  } else {
    res.send("Login failed.");
  }
};

const signOut = (req, res) => {
  req.session.destroy();
  res.redirect("/");
};

module.exports = {
  register,
  registerUser,
  login,
  loginUser,
  signOut,
};
