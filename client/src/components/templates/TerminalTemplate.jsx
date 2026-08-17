import {Header,Section,Education,Projects,Certificates,Experience,Achievements,Skills} from "./TemplateParts";
export default function TerminalTemplate({data}) {
  const p=data.personal;
  return <div className={`resume-template template-terminal`} style={{"--accent":data.accent}}><div className="terminal-t"><div className="termbar">● ● ● &nbsp; resume@developer:~</div><Header p={p}/><div className="termline">$ cat profile.txt</div><p>{p.summary}</p><div className="termline">$ cat skills.txt</div><Skills data={data}/><div className="termline">$ ls projects/</div><Projects data={data}/><div className="termline">$ cat education.txt</div><Education data={data}/></div></div>;
}
