import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * AW Media-style section header: small pink eyebrow with a dot, then a
 * huge tight headline. Wording is always Omar's own — never AW Media's.
 */
export function SectionHead({
  eyebrow,
  title,
  intro,
  id,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  id?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  const [firstWord, ...restWords] = eyebrow.split(" ");
  return (
    <Reveal className={centered ? "text-center" : undefined}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pink">
        <span className="whitespace-nowrap">
          <span aria-hidden="true" className="mr-2 inline-block h-2 w-2 rounded-full bg-pink" />
          {firstWord}
        </span>{" "}
        {restWords.join(" ")}
      </p>
      <h2 id={id} className={`mt-4 max-w-3xl text-4xl leading-[1.02] sm:text-6xl ${centered ? "mx-auto" : ""}`}>
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed text-muted ${centered ? "mx-auto" : ""}`}>{intro}</p>
      ) : null}
    </Reveal>
  );
}
