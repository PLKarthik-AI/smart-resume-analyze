import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function ModernTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-modern`} style={{"--accent":data.accent}}><div className="modern-t"><aside><Header p={p}/><Section title="Skills"><Skills data={data}/></Section></aside><main><Section title="Profile"><p>{p.summary}</p></Section><Section title="Experience"><Experience data={data}/></Section><Section title="Projects"><Projects data={data}/></Section><Section title="Education"><Education data={data}/></Section><Section title="Certificates"><Certificates data={data}/></Section></main></div></div>;
}
