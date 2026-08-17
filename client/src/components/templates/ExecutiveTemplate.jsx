import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function ExecutiveTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-executive`} style={{"--accent":data.accent}}><div className="executive-t"><Header p={p}/><Section title="Executive Profile"><p>{p.summary}</p></Section><Section title="Professional Experience"><Experience data={data}/></Section><Section title="Selected Projects"><Projects data={data}/></Section><div className="two"><Section title="Education"><Education data={data}/></Section><Section title="Skills"><Skills data={data}/></Section></div><Section title="Certifications"><Certificates data={data}/></Section></div></div>;
}
