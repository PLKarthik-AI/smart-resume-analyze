import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function DataTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-data`} style={{"--accent":data.accent}}><div className="data-t"><Header p={p}/><Section title="Professional Summary"><p>{p.summary}</p></Section><Section title="Technical Stack"><Skills data={data}/></Section><Section title="Data Projects"><Projects data={data}/></Section><div className="two"><Section title="Education"><Education data={data}/></Section><Section title="Certificates"><Certificates data={data}/></Section></div><Section title="Experience"><Experience data={data}/></Section></div></div>;
}
