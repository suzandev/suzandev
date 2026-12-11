import { exploring } from "./data";

export default function Exploring() {
  return (
    <section id="exploring" className="scroll-mt-24 bg-zinc-50">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
          Exploring
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-900">
          Currently Exploring
        </h2>
        <ul className="mt-10 flex flex-wrap gap-3">
          {exploring.map((item) => (
            <li
              key={item}
              className="rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-700"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
