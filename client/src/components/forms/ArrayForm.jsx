import {useResume} from "../../context/ResumeContext";

export default function ArrayForm({type,title,fields}) {
  const {resume,update}=useResume(); const items=resume[type] || [];
  const add=()=>update(type,[...items,Object.fromEntries(fields.map(([k])=>[k,""]))]);
  const remove=i=>update(type,items.filter((_,x)=>x!==i));
  const change=(i,k,v)=>update(type,items.map((x,n)=>n===i?{...x,[k]:v}:x));
  return <section className="form-card"><div className="form-title"><h2>{title}</h2><button className="secondary" onClick={add}>+ Add</button></div>
    {items.map((item,i)=><div className="repeat-card" key={i}>
      {fields.map(([k,l,area])=><label key={k}>{l}{area?<textarea value={item[k]||""} onChange={e=>change(i,k,e.target.value)}/>:<input value={item[k]||""} onChange={e=>change(i,k,e.target.value)}/>}</label>)}
      <button className="danger" onClick={()=>remove(i)}>Remove</button>
    </div>)}
  </section>
}
