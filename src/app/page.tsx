import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AboutMe } from "@/components/AboutMe";
import { WorksOverview } from "@/components/WorksOverview";
import { Works } from "@/components/Works";
import { MusicSection } from "@/components/MusicSection";
import { StampsSection } from "@/components/StampsSection";
import { AppDev } from "@/components/AppDev";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <AboutMe />
      <WorksOverview />
      <StampsSection />
      <Works />
      <MusicSection />
      <AppDev />
      <Footer />
    </main>
  );
}
