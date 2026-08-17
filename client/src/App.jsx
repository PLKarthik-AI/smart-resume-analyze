import {BrowserRouter,Routes,Route} from "react-router-dom";
import Navbar from "./components/Navbar"; import Home from "./pages/Home"; import ResumeBuilder from "./pages/ResumeBuilder";
import Dashboard from "./pages/Dashboard"; import Templates from "./pages/Templates"; import ATSCheckerPage from "./pages/ATSCheckerPage";
import Login from "./pages/Login"; import Register from "./pages/Register";
export default function App(){return <BrowserRouter><Navbar/><Routes>
<Route path="/" element={<Home/>}/><Route path="/builder" element={<ResumeBuilder/>}/><Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/templates" element={<Templates/>}/><Route path="/ats" element={<ATSCheckerPage/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
</Routes></BrowserRouter>}
