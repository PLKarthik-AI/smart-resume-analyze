export function analyzeATS(resume, jobText="") {
  const text = JSON.stringify(resume).toLowerCase();
  const keywords = jobText.toLowerCase().match(/[a-z][a-z+#.-]{2,}/g) || [];
  const unique = [...new Set(keywords)].filter(k => !["the","and","for","with","from","this","that"].includes(k));
  const matched = unique.filter(k => text.includes(k));
  const completeness = [
    resume.personal.name, resume.personal.email, resume.personal.summary,
    resume.education.length, resume.skills.length, resume.projects.length
  ].filter(Boolean).length;
  const score = Math.min(100, Math.round(completeness/6*45 + (unique.length ? matched.length/unique.length*55 : 45)));
  return {score, matched, missing: unique.filter(k=>!text.includes(k)).slice(0,15)};
}
