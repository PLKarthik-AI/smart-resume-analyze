import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function CreativeTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-creative`} style={{"--accent":data.accent}}><div className="creative-t"><Header p={p}/><div className="creative-grid"><div><Section title="About"><p>{p.summary}</p></Section><Section title="Projects"><Projects data={data}/></Section><Section title="Experience"><Experience data={data}/></Section></div><div><Section title="Skills"><Skills data={data}/></Section><Section title="Education"><Education data={data}/></Section><Section title="Achievements"><Achievements data={data}/></Section></div></div></div></div>;
}
