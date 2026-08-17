import ArrayForm from "./ArrayForm";

export default function EducationForm() {
  const fields = [
    ["school", "Institution"],
    ["degree", "Degree"],
    ["year", "Year"],
    ["score", "CGPA / Score"],
  ];
  return <ArrayForm type="education" title="Education" fields={fields} />;
}
