import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function AITemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-ai`} style={{"--accent":data.accent}}><div className="ai-t"><Header p={p}/><div className="ai-chip">AI / MACHINE LEARNING</div><Section title="Profile"><p>{p.summary}</p></Section><div className="two"><Section title="Technical Skills"><Skills data={data}/></Section><Section title="Education"><Education data={data}/></Section></div><Section title="AI & ML Projects"><Projects data={data}/></Section><Section title="Experience"><Experience data={data}/></Section><Section title="Certificates"><Certificates data={data}/></Section></div></div>;
}
