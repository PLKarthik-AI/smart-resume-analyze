import "dotenv/config"; import express from "express"; import cors from "cors"; import {connectDB} from "./config/database.js";
import authRoutes from "./routes/authRoutes.js"; import resumeRoutes from "./routes/resumeRoutes.js"; import aiRoutes from "./routes/aiRoutes.js"; import {errorHandler} from "./middleware/errorMiddleware.js";
const app=express();app.use(cors({origin:process.env.CLIENT_URL||"http://localhost:5173"}));app.use(express.json({limit:"2mb"}));
app.get("/api/health",(req,res)=>res.json({status:"ok",service:"smart-resume-builder"}));
app.use("/api/auth",authRoutes);app.use("/api/resumes",resumeRoutes);app.use("/api/ai",aiRoutes);app.use(errorHandler);
const port=process.env.PORT||5000;connectDB().finally(()=>app.listen(port,()=>console.log(`Server running on http://localhost:${port}`)));
