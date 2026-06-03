import { Hero } from "../components/sections/Hero";
import { LiveSystemStatus } from "../components/sections/LiveSystemStatus";
import { PipguardBar } from "../components/sections/PipguardBar";
import { TrustBar } from "../components/sections/TrustBar";
import { AgenticPipelineSimulator } from "../components/sections/AgenticPipelineSimulator";
import { ArchitectureShift } from "../components/sections/ArchitectureShift";
import { LeverageSlider } from "../components/sections/LeverageSlider";
import { Manifesto } from "../components/sections/Manifesto";
import { ImpactMetrics } from "../components/sections/ImpactMetrics";
import { Capabilities } from "../components/sections/Capabilities";
import { DeveloperTerminal } from "../components/sections/DeveloperTerminal";
import { WhyChoose } from "../components/sections/WhyChoose";
import { TrustSection } from "../components/sections/TrustSection";
import { CTA } from "../components/sections/CTA";

export function HomePage() {
  return (
    <div className="page-enter">
      <Hero />
      <LiveSystemStatus />
      <PipguardBar />
      <TrustBar />
      <AgenticPipelineSimulator />
      <ArchitectureShift />
      <LeverageSlider />
      <Manifesto />
      <div className="gradient-line" style={{ maxWidth: "var(--container)", margin: "0 auto" }} />
      <ImpactMetrics />
      <Capabilities />
      <DeveloperTerminal />
      <WhyChoose />
      <TrustSection />
      <CTA />
    </div>
  );
}
