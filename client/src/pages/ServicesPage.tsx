import { Services } from "../components/sections/Services";
import { BigCta } from "../components/sections/BigCta";

export default function ServicesPage() {
  return (
    <>
      <div className="pt-24 sm:pt-32">
        <Services />
      </div>
      <BigCta />
    </>
  );
}
