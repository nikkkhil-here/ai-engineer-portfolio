import Capabilities from "@/components/Capabilities";
import Evals from "@/components/Evals";
import Hero from "@/components/Hero";
import ModelIndex from "@/components/ModelIndex";
import Overview from "@/components/Overview";

export default function Home() {
  return (
    <>
      <Hero />
      <Overview />
      <Capabilities />
      <Evals />
      <ModelIndex />
    </>
  );
}
