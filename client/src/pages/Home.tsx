import { Hero } from "../components/sections/Hero";
import { Statement } from "../components/sections/Statement";
import { WorkPreview } from "../components/sections/WorkPreview";
import { Services } from "../components/sections/Services";
import { Skills } from "../components/sections/Skills";
import { Logos } from "../components/sections/Logos";
import { Process } from "../components/sections/Process";
import { Stats } from "../components/sections/Stats";
import { WhyHire } from "../components/sections/WhyHire";
import { Faq } from "../components/sections/Faq";
import { About } from "../components/sections/About";
import { BigCta } from "../components/sections/BigCta";
import { Contact } from "../components/sections/Contact";

/** Home — AW Media's homepage rhythm: hero, statement, work, services,
 *  skills, logos, process, stats, why-hire, FAQ, about, CTA, contact. */
export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <WorkPreview />
      <Services />
      <Skills />
      <Logos />
      <Process />
      <Stats />
      <WhyHire />
      <Faq />
      <About />
      <BigCta />
      <Contact />
    </>
  );
}
