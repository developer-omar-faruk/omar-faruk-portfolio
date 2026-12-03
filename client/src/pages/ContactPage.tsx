import { Contact } from "../components/sections/Contact";
import { BigCta } from "../components/sections/BigCta";

export default function ContactPage() {
  return (
    <>
      <div className="pt-24 sm:pt-32">
        <BigCta />
      </div>
      <Contact />
    </>
  );
}
