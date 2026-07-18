const bycrpt = require("bcryptjs"); //bcrpt package use garera password hash garna ko lagi
const jwt = require("jsonwebtoken"); //json web token use garera user lai authenticate garna ko lagi
const user = require("../data/user"); //user model import gareko
//register garna ko lagi
const register = async (request, response) => {
  try {
    //
    const email = request.body.email;
    const password = request.body.password;
    const emailInlowerCase = email.toLowerCase();
    //empty email and password check garna ko lagi
    if (!email || !password) {
      return response
        .status(400)
        .json({ message: " email and password are required" });
    }
    //existing user check garna ko lagi
    const existingUser = await user.find(user.email == emailInlowerCase);
    if (existingUser) {
      return response.status(400).json({ message: "User already exists" });
    }
    //password hash garna ko lagi
    const hashedPassword = await bycrpt.hash(password, 10); //salt rounds 10 times
    //after hashing password, new user create garna ko lagi
    //objetct banaera user create garna ko lagi
    const newUser = await user.create({
      email: emailInlowerCase,
      password: hashedPassword,
    });
    response
      .status(201)
      .json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    return response.status(500).json({ message: "Internal server error" });
  }
};
const login = async (request, response) => {
    try{
        const email = request.body.email;
        const password = request.body.password;
        const emailInlowerCase = email.toLowerCase();
        if (!email || !password) {
            return response.status(400).json({ message: "email and password are required" });
        }
        const existingUser = await user.find(user.email == emailInlowerCase);
        if (!existingUser) {
            return response.status(400).json({ message: "User not found" });
        }
        const isMatch = await bycrpt.compare(password, existingUser.password);
        if (!isMatch) {
            return response.status(400).json({ message: "Invalid Password" });
        }
        const token = jwt.sign(
            { id: existingUser._id },
            {email: existingUser.email},
             process.env.JWT_SECRET,
              { expiresIn: "1d" });
        return response.status(200).json({ message: "Login successful", token });
    } catch (error) {
        return response.status(500).json({ message: "Internal server error" });
    }

const authController = {
  register,
  login,
};
module.exports = authController;

