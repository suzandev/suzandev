import { projects } from "./data";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
          Projects
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-zinc-900">
          Featured Projects
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.name}
              className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-zinc-900">{project.name}</h3>
              <p className="mt-3 flex-1 text-zinc-600">{project.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-violet-50 px-3 py-1 text-xs text-violet-700"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
