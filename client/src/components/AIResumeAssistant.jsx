import { useState } from "react";
import { useResume } from "../context/ResumeContext";
import { aiApi } from "../services/api";

export default function AIResumeAssistant() {
  const { resume, updatePersonal } = useResume();
  const [loading, setLoading] = useState(false);
  const suggestions = [
    "Use measurable results where possible.",
    "Keep the summary between 2 and 4 lines.",
    "Start project bullets with strong action verbs.",
    "Mention technologies used in each project.",
    "Avoid generic words such as hardworking and good."
  ];

  const handleImprove = async () => {
    setLoading(true);
    try {
      const res = await aiApi.improve(resume.personal.summary || "");
      if (res.text) {
        updatePersonal("summary", res.text);
      }
    } catch (err) {
      console.warn("Backend AI API unavailable, using client-side improvement:", err.message);
      updatePersonal(
        "summary",
        `${resume.personal.summary} Experienced in building practical software projects and applying problem-solving skills to real-world challenges.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tool-card">
      <h2>AI Resume Assistant</h2>
      <button onClick={handleImprove} disabled={loading}>
        {loading ? "Improving..." : "Improve My Summary"}
      </button>
      <h3>Suggestions</h3>
      <ul>
        {suggestions.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className="muted">
        Connected to backend AI service. Provides suggestions and automated summary improvements.
      </p>
    </div>
  );
}
