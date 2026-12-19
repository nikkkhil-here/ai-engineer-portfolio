import Capabilities from "@/components/Capabilities";
import Evals from "@/components/Evals";
import Hero from "@/components/Hero";
import ModelIndex from "@/components/ModelIndex";
import Overview from "@/components/Overview";
import ScrollTicker from "@/components/ScrollTicker";

export default function Home() {
  return (
    <>
      <Hero />
      <ScrollTicker
        items={[
          "Still in training",
          "Already shipping",
          "Evidence over adjectives",
          "Open to internships",
          "Vadodara, IN",
        ]}
        speed={0.5}
        tone="ink"
      />
      <Overview />
      <Capabilities />
      <Evals />
      <ModelIndex />
    </>
  );
}
