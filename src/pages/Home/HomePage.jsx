import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import WorkflowSection from "./WorkflowSection";
import FeatureCards from "./FeatureCards";

export default function Homepage() {
  return (
    <main >
      <HeroSection />
      <FeatureCards />
      <StatsSection />
      <WorkflowSection />
    </main>
  );
}
