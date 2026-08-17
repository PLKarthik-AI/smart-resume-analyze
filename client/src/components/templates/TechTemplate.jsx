import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function TechTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-tech`} style={{"--accent":data.accent}}><div className="tech-t"><Header p={p}/><div className="tech-banner">TECHNICAL PORTFOLIO</div><Section title="Profile"><p>{p.summary}</p></Section><Section title="Technical Skills"><Skills data={data}/></Section><Section title="Projects"><Projects data={data}/></Section><Section title="Education"><Education data={data}/></Section><Section title="Experience"><Experience data={data}/></Section></div></div>;
}
