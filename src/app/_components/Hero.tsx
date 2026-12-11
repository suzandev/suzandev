import { heroLines } from "./data";

export default function Hero() {
  return (
    <section id="hero" className="bg-gradient-to-b from-white to-violet-50/50">
      <div className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
          Full Stack Developer | Software Engineer
        </p>
        <h1 className="mt-4 text-5xl font-bold tracking-tight text-zinc-900 sm:text-6xl">
          Suzan Chandra
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-zinc-600">
          I build modern web applications with clean architecture, scalable
          backend systems, and thoughtful user experiences.
        </p>
        <ul className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-2 text-sm text-zinc-500">
          {heroLines.map((line) => (
            <li key={line} className="font-mono">
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
