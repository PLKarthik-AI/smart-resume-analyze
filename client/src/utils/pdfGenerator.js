import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function downloadPDF(element, name="resume") {
  if (!element) return;
  const canvas = await html2canvas(element, {scale: 2, useCORS: true, backgroundColor:"#fff"});
  const img = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p","mm","a4");
  const width = 210, height = canvas.height * width / canvas.width;
  pdf.addImage(img,"PNG",0,0,width,height);
  pdf.save(`${name.replace(/\s+/g,"-").toLowerCase() || "resume"}.pdf`);
}
