import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { Timeline } from "@/components/Timeline";
import { Proof } from "@/components/Proof";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Navbar />
      <About />
      <Work />
      <Timeline />
      <Proof />
      <Contact />
    </main>
  );
}
