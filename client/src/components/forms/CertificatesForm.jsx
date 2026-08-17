import ArrayForm from "./ArrayForm";

export default function CertificatesForm() {
  const fields = [
    ["name", "Certificate"],
    ["issuer", "Issuer"],
    ["year", "Year"],
  ];
  return <ArrayForm type="certificates" title="Certificates" fields={fields} />;
}
