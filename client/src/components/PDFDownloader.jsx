import {downloadPDF} from "../utils/pdfGenerator";
import {useResume} from "../context/ResumeContext";
export default function PDFDownloader({targetRef}){const {resume}=useResume();return <button className="primary" onClick={()=>downloadPDF(targetRef.current,resume.personal.name||"resume")}>Download PDF</button>}
