import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import PhilosophyPage from "./pages/PhilosophyPage.jsx";
import ApproachPage from "./pages/ApproachPage.jsx";
import InitiativesPage from "./pages/InitiativesPage.jsx";
import LeadershipPage from "./pages/LeadershipPage.jsx";
import KnowledgePage from "./pages/KnowledgePage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import JagrutiLayout from "./jagruti/JagrutiLayout.jsx";
import JagrutiHomePage from "./jagruti/pages/JagrutiHomePage.jsx";
import AboutJagrutiPage from "./jagruti/pages/AboutJagrutiPage.jsx";
import DoctorPage from "./jagruti/pages/DoctorPage.jsx";
import ServicesPage from "./jagruti/pages/ServicesPage.jsx";
import JagrutiApproachPage from "./jagruti/pages/ApproachPage.jsx";
import PatientJourneyPage from "./jagruti/pages/PatientJourneyPage.jsx";
import KnowledgeCentrePage from "./jagruti/pages/KnowledgeCentrePage.jsx";
import FaqPage from "./jagruti/pages/FaqPage.jsx";
import AppointmentsPage from "./jagruti/pages/AppointmentsPage.jsx";
import "./styles.css";
import "./redesign.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return null;
}

function CorporateLayout() {
  return <><SiteHeader /><main><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/philosophy" element={<PhilosophyPage />} />
    <Route path="/approach" element={<ApproachPage />} />
    <Route path="/initiatives" element={<InitiativesPage />} />
    <Route path="/leadership" element={<LeadershipPage />} />
    <Route path="/knowledge" element={<KnowledgePage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></main><SiteFooter /></>;
}

function JagrutiRoutes() {
  return <Routes><Route path="/Jagruti" element={<JagrutiLayout />}>
    <Route index element={<JagrutiHomePage />} />
    <Route path="about" element={<AboutJagrutiPage />} />
    <Route path="doctor" element={<DoctorPage />} />
    <Route path="services" element={<ServicesPage />} />
    <Route path="approach" element={<JagrutiApproachPage />} />
    <Route path="patient-journey" element={<PatientJourneyPage />} />
    <Route path="knowledge-centre" element={<KnowledgeCentrePage />} />
    <Route path="faqs" element={<FaqPage />} />
    <Route path="appointments" element={<AppointmentsPage />} />
    <Route path="*" element={<Navigate to="/Jagruti" replace />} />
  </Route></Routes>;
}

function AppRouter() {
  const { pathname } = useLocation();
  const isJagruti = pathname.toLowerCase().startsWith("/jagruti");
  return <><ScrollToTop />{isJagruti ? <JagrutiRoutes /> : <CorporateLayout />}</>;
}

export default function App() {
  return <BrowserRouter><AppRouter /></BrowserRouter>;
}
