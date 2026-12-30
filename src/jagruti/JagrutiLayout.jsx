import { Outlet } from "react-router-dom";
import JagrutiHeader from "./components/JagrutiHeader.jsx";
import JagrutiFooter from "./components/JagrutiFooter.jsx";
import "./jagruti.css";
export default function JagrutiLayout() {
 return <div className="jagruti-site"><JagrutiHeader /><main><Outlet /></main><JagrutiFooter /></div>;
}
