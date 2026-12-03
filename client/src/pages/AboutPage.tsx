import { About } from "../components/sections/About";
import { WhyHire } from "../components/sections/WhyHire";
import { Logos } from "../components/sections/Logos";
import { BigCta } from "../components/sections/BigCta";

export default function AboutPage() {
  return (
    <>
      <div className="pt-24 sm:pt-32">
        <About />
      </div>
      <WhyHire />
      <Logos />
      <BigCta />
    </>
  );
}
