import ArrayForm from "./ArrayForm";

export default function ExperienceForm() {
  const fields = [
    ["role", "Role"],
    ["company", "Company"],
    ["duration", "Duration"],
    ["description", "Description", true],
  ];
  return <ArrayForm type="experience" title="Experience" fields={fields} />;
}
