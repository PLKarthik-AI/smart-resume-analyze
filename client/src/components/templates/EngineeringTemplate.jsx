import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function EngineeringTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-engineering`} style={{"--accent":data.accent}}><div className="engineering-t"><Header p={p}/><div className="engineering-code">01 / ENGINEERING PROFILE</div><Section title="Summary"><p>{p.summary}</p></Section><Section title="Technical Competencies"><Skills data={data}/></Section><Section title="Engineering Projects"><Projects data={data}/></Section><div className="two"><Section title="Education"><Education data={data}/></Section><Section title="Experience"><Experience data={data}/></Section></div></div></div>;
}
