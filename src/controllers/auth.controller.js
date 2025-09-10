const authUserModel = require("../models/auth.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerController(req, res) {
  try {
    const { username, password } = req.body;

    const IsUserExist = await authUserModel.findOne({ username });

    if (IsUserExist) {
      return res.status(409).json({
        message: "user is already register",
      });
    }

    const hashPassword =await bcrypt.hash(password, 10);

    const user = await authUserModel.create({
        username,
        password:hashPassword,
    });

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET
    );

    res.cookie("token", token);

    res.status(201).json({
      message: "user register succesfully",
      user,
    });
  } catch (error) {
    res.status(400).json({
      message: "somthing went wrong in register",
      error,
    });
  }
}

async function loginController(req, res) {
  try {
    const { username, password } = req.body;

    const user = await authUserModel.findOne({ username });

    if (!user) {
      return res.status(401).json({
        message: "unauthorize user",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return  res.status(401).json({
        message: "invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET
    );

    res.cookie("token", token);

    res.status(200).json({
      message: "user logged in succesfully",
    });
  } catch (error) {
    res.status(401).json({
      message: "somthing went wqrong in login",
      error,
    });
  }
}

async function logoutController(req, res) {
  try {
    res.clearCookie("token");
    res.status(200).json({
      message: "User logged out successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Something went wrong in logout",
      error: error.message,
    });
  }
}

module.exports = {
  registerController,
  loginController,
  logoutController
};
