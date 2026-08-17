import { useState } from "react";
import { useResume } from "../context/ResumeContext";
import { analyzeATS } from "../utils/atsAnalyzer";
import { aiApi } from "../services/api";

export default function ATSChecker() {
  const { resume } = useResume();
  const [job, setJob] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const res = await aiApi.ats(resume, job);
      setResult(res);
    } catch (err) {
      console.warn("Backend ATS API unavailable, using client-side analyzer:", err.message);
      setResult(analyzeATS(resume, job));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tool-card">
      <h2>ATS Resume Checker</h2>
      <p>Paste a job description to compare your resume keywords.</p>
      <textarea
        rows="10"
        value={job}
        onChange={(e) => setJob(e.target.value)}
        placeholder="Paste job description here..."
      />
      <button onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>
      {result && (
        <div className="ats-result">
          <div className="score">{result.score}</div>
          <div>
            <h3>ATS Score</h3>
            <p><b>Matched:</b> {result.matched?.join(", ") || "None"}</p>
            <p><b>Missing:</b> {result.missing?.join(", ") || "None"}</p>
          </div>
        </div>
      )}
    </div>
  );
}
