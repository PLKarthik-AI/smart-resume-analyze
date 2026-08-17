import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { resumeApi } from "../services/api";

const ResumeContext = createContext(null);

export const initialResume = {
  personal: {
    name: "Alex Johnson", title: "Computer Science Student",
    email: "alex@example.com", phone: "+91 98765 43210",
    location: "India", website: "", linkedin: "", github: "",
    summary: "Motivated computer science student seeking an internship to apply programming, problem-solving and software development skills."
  },
  education: [
    { school: "ABC Institute of Technology", degree: "B.Tech in Computer Science", year: "2023 - 2027", score: "8.6 CGPA" }
  ],
  skills: ["Python","Java","JavaScript","React","SQL","Data Structures"],
  projects: [
    { name: "Smart Resume Builder", tech: "React, Node.js", description: "A web application that helps students create professional, ATS-friendly resumes." }
  ],
  certificates: [
    { name: "Python Programming", issuer: "Online Certification", year: "2025" }
  ],
  experience: [
    { role: "Student Developer", company: "College Tech Club", duration: "2025 - Present", description: "Built small web applications and supported student technical activities." }
  ],
  achievements: ["Hackathon Participant", "Solved 150+ coding problems"],
  template: "modern",
  accent: "#4f46e5"
};

export function ResumeProvider({ children }) {
  const { user, token } = useAuth();
  const [resume, setResume] = useState(() => {
    try { return JSON.parse(localStorage.getItem("smartResume")) || initialResume; }
    catch { return initialResume; }
  });
  const [activeResumeId, setActiveResumeId] = useState(null);
  const [resumesList, setResumesList] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    localStorage.setItem("smartResume", JSON.stringify(resume));
  }, [resume]);

  const fetchResumesList = async () => {
    if (!token) {
      setResumesList([]);
      return;
    }
    try {
      const list = await resumeApi.list();
      setResumesList(list);
    } catch (err) {
      console.warn("Could not fetch user resumes:", err.message);
    }
  };

  useEffect(() => {
    fetchResumesList();
  }, [user, token]);

  const update = (key, value) => setResume(r => ({ ...r, [key]: value }));
  const updatePersonal = (key, value) =>
    setResume(r => ({ ...r, personal: { ...r.personal, [key]: value } }));
  const reset = () => {
    setResume(initialResume);
    setActiveResumeId(null);
  };

  const saveToDatabase = async (title) => {
    if (!token) throw new Error("Please log in to save resumes to the cloud database.");
    setSaving(true);
    try {
      const resumeTitle = title || resume.personal.name ? `${resume.personal.name}'s Resume` : "My Resume";
      let saved;
      if (activeResumeId) {
        saved = await resumeApi.update(activeResumeId, resumeTitle, resume);
      } else {
        saved = await resumeApi.create(resumeTitle, resume);
        setActiveResumeId(saved._id);
      }
      await fetchResumesList();
      return saved;
    } finally {
      setSaving(false);
    }
  };

  const loadResume = (item) => {
    if (item && item.data) {
      setResume(item.data);
      setActiveResumeId(item._id);
    }
  };

  const deleteResume = async (id) => {
    if (!token) return;
    try {
      await resumeApi.delete(id);
      if (activeResumeId === id) {
        setActiveResumeId(null);
      }
      await fetchResumesList();
    } catch (err) {
      console.error("Failed to delete resume:", err.message);
      throw err;
    }
  };

  return (
    <ResumeContext.Provider value={{
      resume,
      setResume,
      activeResumeId,
      resumesList,
      saving,
      update,
      updatePersonal,
      reset,
      saveToDatabase,
      loadResume,
      deleteResume,
      fetchResumesList
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export const useResume = () => useContext(ResumeContext);
