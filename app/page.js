import Hero from "@/components/Hero";
import About from "@/components/About";
import Schedule from "@/components/Schedule";
import Prizes from "@/components/Prizes";
import Sponsors from "@/components/Sponsors";
import Gallery from "@/components/Gallery";
import Registration from "@/components/Registration";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Schedule />
      <Prizes />
      <Sponsors />
      <Gallery />
      <Registration />
      <FAQ />
    </div>
  );
}
