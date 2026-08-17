import React from "react"; import {createRoot} from "react-dom/client"; import App from "./App";
import {ResumeProvider} from "./context/ResumeContext"; import {AuthProvider} from "./context/AuthContext"; import "./styles/global.css";
createRoot(document.getElementById("root")).render(<React.StrictMode><AuthProvider><ResumeProvider><App/></ResumeProvider></AuthProvider></React.StrictMode>);
