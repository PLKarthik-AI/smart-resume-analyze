import { Router } from "express";
import { login, register, getMe } from "../controllers/authController.js";
import auth from "../middleware/authMiddleware.js";

const r = Router();
r.post("/register", register);
r.post("/login", login);
r.get("/me", auth, getMe);

export default r;
