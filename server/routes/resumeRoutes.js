import {Router} from "express"; import auth from "../middleware/authMiddleware.js"; import {listResumes,createResume,getResume,updateResume,deleteResume} from "../controllers/resumeController.js";
const r=Router();r.use(auth);r.get("/",listResumes);r.post("/",createResume);r.get("/:id",getResume);r.put("/:id",updateResume);r.delete("/:id",deleteResume);export default r;
