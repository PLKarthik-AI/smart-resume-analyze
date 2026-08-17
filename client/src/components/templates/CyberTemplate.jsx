import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function CyberTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-cyber`} style={{"--accent":data.accent}}><div className="cyber-t"><Header p={p}/><div className="cyber-banner">[ SECURITY PROFILE ]</div><Section title="About"><p>{p.summary}</p></Section><Section title="Security Skills"><Skills data={data}/></Section><Section title="Projects"><Projects data={data}/></Section><Section title="Certifications"><Certificates data={data}/></Section><Section title="Education"><Education data={data}/></Section></div></div>;
}
