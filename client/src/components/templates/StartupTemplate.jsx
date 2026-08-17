import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function StartupTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-startup`} style={{"--accent":data.accent}}><div className="startup-t"><Header p={p}/><div className="startup-intro">{p.summary}</div><div className="two"><div><Section title="Projects"><Projects data={data}/></Section><Section title="Experience"><Experience data={data}/></Section></div><div><Section title="Skills"><Skills data={data}/></Section><Section title="Education"><Education data={data}/></Section></div></div></div></div>;
}
