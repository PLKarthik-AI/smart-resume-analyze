import mongoose from "mongoose";
const resumeSchema=new mongoose.Schema({
  userId:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
  title:{type:String,default:"My Resume"}, data:{type:Object,required:true}
},{timestamps:true});
export default mongoose.model("Resume",resumeSchema);
