const templates = [
  ["modern","Modern Pro"],["minimal","Minimal ATS"],["creative","Creative Edge"],["classic","Elegant Classic"],["tech","Tech Stack"],
  ["terminal","Developer Terminal"],["ai","AI Engineer"],["cyber","CyberSec"],["data","Data Scientist"],["startup","Startup"],
  ["academic","Academic"],["achievement","Achievement First"],["internship","Internship Ready"],["executive","Executive"],["engineering","Engineering Pro"]
];

export default function TemplateSelector({selected,onSelect}) {
  return <div className="template-list">
    {templates.map(([id,name])=><button key={id} className={selected===id?"selected":""} onClick={()=>onSelect(id)}>
      <div className={`template-thumb ${id}`}></div><strong>{name}</strong><small>Professional layout</small>
    </button>)}
  </div>;
}
