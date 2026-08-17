import bcrypt from "bcryptjs"; 
import User from "../models/User.js"; 
import generateToken from "../utils/generateToken.js";

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already registered" });
    const passwordHash = await bcrypt.hash(password, 10);
    const u = await User.create({ name, email, passwordHash });
    res.status(201).json({ token: generateToken(u._id), user: { id: u._id, name: u.name, email: u.email } });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });
    const u = await User.findOne({ email });
    if (!u || !(await bcrypt.compare(password, u.passwordHash))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json({ token: generateToken(u._id), user: { id: u._id, name: u.name, email: u.email } });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res, next) {
  try {
    const u = await User.findById(req.user.id).select("-passwordHash");
    if (!u) return res.status(404).json({ message: "User not found" });
    res.json({ id: u._id, name: u.name, email: u.email });
  } catch (err) {
    next(err);
  }
}
