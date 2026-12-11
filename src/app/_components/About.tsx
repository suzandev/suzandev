import { focusAreas, mindsetItems } from "./data";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
          About
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-900">About Me</h2>
        <p className="mt-6 text-lg leading-8 text-zinc-700">
          Hello! I&apos;m{" "}
          <span className="font-medium text-zinc-900">Suzan Chandra</span>,
          a Full Stack Developer passionate about creating reliable,
          scalable, and user-friendly applications.
        </p>
        <blockquote className="mt-8 border-l-4 border-violet-600 pl-4 text-lg italic text-zinc-600">
          &ldquo;Great software is not only about making things work — it&apos;s
          about building solutions that are maintainable, scalable, and
          meaningful.&rdquo;
        </blockquote>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">
              Currently, I focus on:
            </h3>
            <ul className="mt-4 space-y-2 text-zinc-600">
              {focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">Engineering Mindset</h3>
            <ul className="mt-4 space-y-2 text-zinc-600">
              {mindsetItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
