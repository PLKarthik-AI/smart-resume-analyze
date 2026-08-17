export function Section({title,children}){return <section className="r-section"><h3>{title}</h3>{children}</section>}
export function Header({p}){return <header className="r-header"><h1>{p.name}</h1><h2>{p.title}</h2><div>{[p.email,p.phone,p.location,p.linkedin,p.github].filter(Boolean).join("  •  ")}</div></header>}
export function Education({data}){return <>{data.education.map((e,i)=><article className="r-item" key={i}><strong>{e.degree}</strong><b>{e.school}</b><span>{e.year} {e.score&&`• ${e.score}`}</span></article>)}</>}
export function Projects({data}){return <>{data.projects.map((p,i)=><article className="r-item" key={i}><strong>{p.name}</strong><span>{p.tech}</span><p>{p.description}</p></article>)}</>}
export function Certificates({data}){return <>{data.certificates.map((c,i)=><article className="r-item" key={i}><strong>{c.name}</strong><span>{c.issuer} {c.year&&`• ${c.year}`}</span></article>)}</>}
export function Experience({data}){return <>{data.experience.map((e,i)=><article className="r-item" key={i}><strong>{e.role}</strong><b>{e.company}</b><span>{e.duration}</span><p>{e.description}</p></article>)}</>}
export function Achievements({data}){return <ul>{data.achievements.map((a,i)=><li key={i}>{a}</li>)}</ul>}
export function Skills({data}){return <div className="r-skills">{data.skills.map(s=><span key={s}>{s}</span>)}</div>}
