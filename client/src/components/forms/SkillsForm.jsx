import {useState} from "react"; import {useResume} from "../../context/ResumeContext";
export default function SkillsForm(){const {resume,update}=useResume(); const [skill,setSkill]=useState("");
const add=()=>{if(skill.trim()&&!resume.skills.includes(skill.trim()))update("skills",[...resume.skills,skill.trim()]);setSkill("")};
return <section className="form-card"><h2>Skills</h2><div className="skill-input"><input value={skill} onChange={e=>setSkill(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Python, React, SQL..."/><button onClick={add}>Add</button></div><div className="chips">{resume.skills.map(s=><button key={s} onClick={()=>update("skills",resume.skills.filter(x=>x!==s))}>{s} ×</button>)}</div></section>}
