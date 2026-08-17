import {useResume} from "../../context/ResumeContext";
export default function PersonalForm(){
  const {resume,updatePersonal}=useResume(); const p=resume.personal;
  const fields=[["name","Full Name"],["title","Professional Title"],["email","Email"],["phone","Phone"],["location","Location"],["website","Website"],["linkedin","LinkedIn"],["github","GitHub"]];
  return <section className="form-card"><h2>Personal Information</h2><div className="form-grid">
    {fields.map(([k,l])=><label key={k}>{l}<input value={p[k]||""} onChange={e=>updatePersonal(k,e.target.value)} placeholder={l}/></label>)}
  </div><label>Professional Summary<textarea rows="4" value={p.summary} onChange={e=>updatePersonal("summary",e.target.value)}/></label></section>
}
