import {useState} from "react"; import {useResume} from "../../context/ResumeContext";
export default function AchievementsForm(){const {resume,update}=useResume(); const [v,setV]=useState("");
const add=()=>{if(v.trim())update("achievements",[...resume.achievements,v.trim()]);setV("")};
return <section className="form-card"><h2>Achievements</h2><div className="skill-input"><input value={v} onChange={e=>setV(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Hackathon winner..."/><button onClick={add}>Add</button></div><div className="chips">{resume.achievements.map((s,i)=><button key={i} onClick={()=>update("achievements",resume.achievements.filter((_,x)=>x!==i))}>{s} ×</button>)}</div></section>}
