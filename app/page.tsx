import { Campuses } from "@/components/campuses";
import { Closing } from "@/components/closing";
import { Graph } from "@/components/graph";
import { Hero } from "@/components/hero";
import { Manifesto } from "@/components/manifesto";
import { Method } from "@/components/method";
import { Nav } from "@/components/nav";
import { Numbers } from "@/components/numbers";
import { Piscine } from "@/components/piscine";
import { StudentVoice } from "@/components/student-voice";
import { Timeline } from "@/components/timeline";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Manifesto />
        <Timeline />
        <Method />
        <Piscine />
        <Numbers />
        <Graph />
        <StudentVoice />
        <Campuses />
        <Closing />
      </main>
    </>
  );
}
