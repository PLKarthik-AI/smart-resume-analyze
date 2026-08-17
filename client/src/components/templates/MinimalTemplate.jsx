import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function MinimalTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-minimal`} style={{"--accent":data.accent}}><div className="minimal-t"><Header p={p}/><Section title="Summary"><p>{p.summary}</p></Section><Section title="Skills"><Skills data={data}/></Section><Section title="Experience"><Experience data={data}/></Section><Section title="Projects"><Projects data={data}/></Section><Section title="Education"><Education data={data}/></Section><Section title="Certificates"><Certificates data={data}/></Section></div></div>;
}
