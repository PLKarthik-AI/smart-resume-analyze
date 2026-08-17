import { useState, useRef } from "react";
import { useResume } from "../context/ResumeContext";
import { useAuth } from "../context/AuthContext";
import PersonalForm from "../components/forms/PersonalForm";
import EducationForm from "../components/forms/EducationForm";
import ProjectsForm from "../components/forms/ProjectsForm";
import CertificatesForm from "../components/forms/CertificatesForm";
import ExperienceForm from "../components/forms/ExperienceForm";
import SkillsForm from "../components/forms/SkillsForm";
import AchievementsForm from "../components/forms/AchievementsForm";
import ResumePreview from "../components/ResumePreview";
import PDFDownloader from "../components/PDFDownloader";
import AIResumeAssistant from "../components/AIResumeAssistant";

export default function ResumeBuilder() {
  const { resume, reset, saveToDatabase, saving } = useResume();
  const { user } = useAuth();
  const [saveStatus, setSaveStatus] = useState("");
  const ref = useRef();

  const handleSave = async () => {
    if (!user) {
      setSaveStatus("Please log in to save to cloud.");
      setTimeout(() => setSaveStatus(""), 3000);
      return;
    }
    try {
      await saveToDatabase();
      setSaveStatus("Saved to Cloud!");
      setTimeout(() => setSaveStatus(""), 3000);
    } catch (err) {
      setSaveStatus(`Save error: ${err.message}`);
    }
  };

  return (
    <div className="builder">
      <aside className="builder-side">
        <div className="builder-head">
          <div>
            <span className="eyebrow">RESUME STUDIO</span>
            <h1>Build your resume</h1>
          </div>
          <button className="secondary" onClick={reset}>
            Reset
          </button>
        </div>
        <PersonalForm />
        <EducationForm />
        <SkillsForm />
        <ProjectsForm />
        <CertificatesForm />
        <ExperienceForm />
        <AchievementsForm />
        <AIResumeAssistant />
      </aside>
      <main className="preview-area">
        <div className="preview-toolbar">
          <div>
            <b>Live Preview</b>
            <span className="muted"> • {resume.template}</span>
            {saveStatus && (
              <span style={{ marginLeft: "1rem", color: "#4f46e5", fontWeight: 600, fontSize: "0.875rem" }}>
                {saveStatus}
              </span>
            )}
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button className="secondary" onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save to Cloud"}
            </button>
            <PDFDownloader targetRef={ref} />
          </div>
        </div>
        <ResumePreview ref={ref} data={resume} />
      </main>
    </div>
  );
}
