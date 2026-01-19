import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SecurityInsights from "@/components/SecurityInsights";
import SecurityLifecycle from "@/components/SecurityLifecycle";
import SecurityPrinciples from "@/components/SecurityPrinciples";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      <Hero />
      <SecurityInsights />
      <SecurityLifecycle />
      <SecurityPrinciples />
      <Experience />
      <Projects />
      <Skills />
      <Footer />
    </main>
  );
}
