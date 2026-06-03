import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { CustomCursor } from "./components/ui/CustomCursor";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useThreeBackground } from "./hooks/useThreeBackground";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { AcceleratorsPage } from "./pages/AcceleratorsPage";
import { OpenClawPage } from "./pages/OpenClawPage";
import { ResearchPage } from "./pages/ResearchPage";
import { ImplementationPage } from "./pages/ImplementationPage";
import { DiscussPage } from "./pages/DiscussPage";
import { AiForSmbsPage } from "./pages/AiForSmbsPage";
import { AiForEnterprisesPage } from "./pages/AiForEnterprisesPage";
import { ProcessCatalogPage } from "./pages/ProcessCatalogPage";
import { CareersPage } from "./pages/CareersPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Use requestAnimationFrame to ensure scroll resets after React has painted
    // the new route, not mid-animation
    const id = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);
  return null;
}

export default function App() {
  useThreeBackground();
  useScrollReveal();

  return (
    <>
      <CustomCursor />
      <canvas id="bg-canvas" aria-hidden />
      <div id="app-root">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/ai-for-smbs" element={<AiForSmbsPage />} />
            <Route path="/ai-for-enterprises" element={<AiForEnterprisesPage />} />
            <Route path="/accelerators" element={<AcceleratorsPage />} />
            <Route path="/openclaw" element={<OpenClawPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="/implementation" element={<ImplementationPage />} />
            <Route path="/discuss" element={<DiscussPage />} />
            <Route path="/process-catalog" element={<ProcessCatalogPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <ScrollToTop />
    </>
  );
}
