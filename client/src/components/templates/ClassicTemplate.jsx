import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function ClassicTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-classic`} style={{"--accent":data.accent}}><div className="classic-t"><Header p={p}/><Section title="Professional Profile"><p>{p.summary}</p></Section><Section title="Experience"><Experience data={data}/></Section><Section title="Education"><Education data={data}/></Section><Section title="Projects"><Projects data={data}/></Section><Section title="Skills"><Skills data={data}/></Section><Section title="Certificates"><Certificates data={data}/></Section></div></div>;
}
