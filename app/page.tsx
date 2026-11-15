import { Hero } from "@/components/hero/hero";
import { About } from "@/components/about/about";
import { FIRST_STOP, SelectedWork, WORK_STOPS } from "@/components/projects/selected-work";
import { Capabilities } from "@/components/capabilities/capabilities";
import { Experience } from "@/components/experience/experience";
import { Contact } from "@/components/contact/contact";

// The homepage is one numbered trace: the start, who, the projects, how I build, the path, next step.
const after = FIRST_STOP + WORK_STOPS;

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SelectedWork />
      <Capabilities stop={after} />
      <Experience stop={after + 1} />
      <Contact stop={after + 2} />
    </>
  );
}
