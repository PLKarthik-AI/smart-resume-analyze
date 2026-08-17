import {forwardRef} from "react";
import ModernTemplate from "./templates/ModernTemplate"; import MinimalTemplate from "./templates/MinimalTemplate";
import CreativeTemplate from "./templates/CreativeTemplate"; import ClassicTemplate from "./templates/ClassicTemplate";
import TechTemplate from "./templates/TechTemplate"; import TerminalTemplate from "./templates/TerminalTemplate";
import AITemplate from "./templates/AITemplate"; import CyberTemplate from "./templates/CyberTemplate";
import DataTemplate from "./templates/DataTemplate"; import StartupTemplate from "./templates/StartupTemplate";
import AcademicTemplate from "./templates/AcademicTemplate"; import AchievementTemplate from "./templates/AchievementTemplate";
import InternshipTemplate from "./templates/InternshipTemplate"; import ExecutiveTemplate from "./templates/ExecutiveTemplate";
import EngineeringTemplate from "./templates/EngineeringTemplate";

const map={modern:ModernTemplate,minimal:MinimalTemplate,creative:CreativeTemplate,classic:ClassicTemplate,tech:TechTemplate,terminal:TerminalTemplate,ai:AITemplate,cyber:CyberTemplate,data:DataTemplate,startup:StartupTemplate,academic:AcademicTemplate,achievement:AchievementTemplate,internship:InternshipTemplate,executive:ExecutiveTemplate,engineering:EngineeringTemplate};
export default forwardRef(function ResumePreview({data},ref){const C=map[data.template]||ModernTemplate;return <div ref={ref} className="paper"><C data={data}/></div>});
