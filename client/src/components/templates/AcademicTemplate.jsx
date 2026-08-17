import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function AcademicTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-academic`} style={{"--accent":data.accent}}><div className="academic-t"><Header p={p}/><Section title="Academic Profile"><p>{p.summary}</p></Section><Section title="Education"><Education data={data}/></Section><Section title="Research / Projects"><Projects data={data}/></Section><Section title="Technical Skills"><Skills data={data}/></Section><Section title="Certifications"><Certificates data={data}/></Section><Section title="Achievements"><Achievements data={data}/></Section></div></div>;
}
