import {Router} from "express"; import {improve,grammar,ats} from "../controllers/aiController.js";
const r=Router();r.post("/improve",improve);r.post("/grammar",grammar);r.post("/ats",ats);export default r;
