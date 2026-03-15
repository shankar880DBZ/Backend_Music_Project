const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const userModel = require("../models/User.model.js");

const registerUser = async (req, res) => {
  const { username, email, password, role = "user" } = req.body;

  const isExistUser = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isExistUser) {
    return res.status(409).json({
      message: "user already exist",
    });
  }

  const hash = await bcrypt.hash(password, 12);

  const user = await userModel.create({
    username,
    email,
    password: hash,
    role,
  });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user created successfully",
  });
};

const loginUser = async (req, res) => {
  const { username, email, password } = req.body;

  const user = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid Credential",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Invalid Credential",
    });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "Logged In successfully",
    user: {
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
};

const logoutUser = async (req, res) => {
  res.clearCookie("token");
  res.status(201).json({
    message: "Logout successfully",
  });
};

module.exports = { registerUser, loginUser, logoutUser };
