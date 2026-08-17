import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function AchievementTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-achievement`} style={{"--accent":data.accent}}><div className="achievement-t"><Header p={p}/><div className="achievement-banner"><strong>KEY ACHIEVEMENTS</strong><Achievements data={data}/></div><Section title="Profile"><p>{p.summary}</p></Section><Section title="Projects"><Projects data={data}/></Section><Section title="Skills"><Skills data={data}/></Section><Section title="Education"><Education data={data}/></Section></div></div>;
}
