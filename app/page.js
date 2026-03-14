import HeroSection from "../components/HeroSection";
import Testimonials from "../components/Testimonials.jsx";
import SkillsAndCerts from "../components/SkillsAndCerts";
import FadeInSection from "../components/FadeInSection";

export const metadata = {
  title: "Beranda | Rifki Hermawan",
  description: "Portofolio profesional Rifki Hermawan — Full Stack Developer & Automation Expert.",
};

export default function Home() {
  return (
    <main className="space-y-4 sm:space-y-8 pb-8 sm:pb-12">
      <HeroSection />

      <FadeInSection>
        <Testimonials />
      </FadeInSection>

      <FadeInSection>
        <SkillsAndCerts />
      </FadeInSection>
    </main>
  );
}
