import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 pt-40 text-center sm:px-6 sm:pt-48">
      <p className="text-7xl font-extrabold text-pink sm:text-8xl">404</p>
      <h1 className="mt-4 text-4xl sm:text-6xl">That page doesn&rsquo;t exist.</h1>
      <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted">
        The link you followed may be broken, or the page may have moved. The work is still here —
        start from the home page.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-pink px-7 py-3.5 text-base font-semibold text-white hover:bg-pink-dark"
        >
          Go home
        </Link>
        <Link
          to="/work"
          className="rounded-full border border-line px-7 py-3.5 text-base font-semibold text-white hover:border-neutral-500"
        >
          See the work
        </Link>
      </div>
    </section>
  );
}
