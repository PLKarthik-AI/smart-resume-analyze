import ArrayForm from "./ArrayForm";

export default function ProjectsForm() {
  const fields = [
    ["name", "Project Name"],
    ["tech", "Technologies"],
    ["description", "Description", true],
  ];
  return <ArrayForm type="projects" title="Projects" fields={fields} />;
}
