import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function InternshipTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-internship`} style={{"--accent":data.accent}}><div className="internship-t"><Header p={p}/><div className="internship-summary">{p.summary}</div><Section title="Education"><Education data={data}/></Section><Section title="Projects"><Projects data={data}/></Section><Section title="Experience / Internship"><Experience data={data}/></Section><Section title="Skills"><Skills data={data}/></Section><Section title="Certificates"><Certificates data={data}/></Section></div></div>;
}
