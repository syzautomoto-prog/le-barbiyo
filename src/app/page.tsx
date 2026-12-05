import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Prices } from "@/components/sections/Prices";
import { Skills } from "@/components/sections/Skills";
import { Stats } from "@/components/sections/Stats";
import { Team } from "@/components/sections/Team";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Prices />
      <Skills />
      <Stats />
      <Team />
      <Visit />
    </>
  );
}
