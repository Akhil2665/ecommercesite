// controllers/authController.js
const jwt = require("jsonwebtoken");
const {
  createUser,
  validateUser,
  findUserByEmail,
} = require("../models/userModel");

const jwtSecret = process.env.JWT_SECRET || "change_this_secret";
const jwtExpiry = process.env.JWT_EXPIRES_IN || "7d";

function signToken(user) {
  return jwt.sign({ userId: user.id, email: user.email }, jwtSecret, {
    expiresIn: jwtExpiry,
  });
}

async function signup(req, res) {
  const { name, email, password } = req.body;
  console.log("userdata", name, email, password);
  if (!name || !email || !password)
    return res.status(400).json({ error: "name, email, password required" });
  try {
    const exists = findUserByEmail(email);
    if (exists)
      return res.status(409).json({ error: "Email already registered" });
    const user = await createUser({ name, email, password });
    const token = signToken(user);
    res.json({
      user: { id: user.id, name: user.name, email: user.email },
      token,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  console.log("userlogindata", email, password);
  if (!email || !password)
    return res.status(400).json({ error: "email and password required" });
  try {
    const user = await validateUser(email, password);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const token = signToken(user);
    res.json({
      user: { id: user.id, name: user.name, email: user.email },
      token,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { signup, login };
